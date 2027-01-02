import SwiftUI
import CryptoKit
import Security
import UniformTypeIdentifiers

struct AccessState:Decodable {
    let id,state:String
    let expires,quota,used,now:Int
    let granted,canCreate,requested:Bool
    let inherited:Bool?
    let private_note:String?
    let messages:[InboxItem]?
    let ui:StudioData?
    let reason:String?
    let locks:[String]
    let service:ServiceNotice
    let file:ManagedText?
    var remaining:String {
        if quota==0 { return "Đã khóa tải tệp" }
        return quota<0 ? "Tải không giới hạn" : "Còn \(max(0,quota-used))/\(quota) lượt"
    }
    var until:String { expires==0 ? "Không thời hạn" : Date(timeIntervalSince1970:Double(expires)).formatted(date:.abbreviated,time:.shortened) }
}

@MainActor final class DeviceAccess:ObservableObject {
    static let shared=DeviceAccess()
    let inbox=Inbox()
    @Published private(set) var id=""
    @Published private(set) var state:AccessState?
    @Published private(set) var error=""
    @Published private(set) var checking=false
    @Published private(set) var working=false
    private var token=""
    private var generation=0
    private var createdWith:[String]=[]
    func endExport(){ createdWith=[] }
    private var validUntil=ContinuousClock.now
    private var expiration:Task<Void,Never>?
    var uuid:String { InstallationID.uuid(id) }
    var active:Bool { ["active","pending","preview"].contains(state?.state ?? "") && ContinuousClock.now<validUntil }
    var full:Bool { active && state?.state=="active" }
    var ui:StudioData {state?.ui ?? StudioData()}
    var dock:[Destination] {
        ui.order.compactMap {key in Destination.allCases.first {$0.permission==key && !ui.hidden.contains(key)}}
    }
    func community<T:Decodable>(_ route:String,_ body:[String:Any]=[:]) async throws -> T {
        try await AccessAPI.shared.post(route,key:token,body:body)
    }
    private var loggedOpen=false
    func metric(_ kind:String){
        guard UserDefaults.standard.bool(forKey:"Infinity.optInMetrics") else{return}
        if kind=="open" {
            guard !loggedOpen,state?.inherited==false || state?.requested==true else{return}
            loggedOpen=true
        }
        Task { let _:StudioOK?=try? await community("metric",["consent":true,"kind":kind]) }
    }
    var background:String { state?.service.background ?? "" }
    var canCreate:Bool { full && state?.canCreate==true }
    var canDownload:Bool {
        guard full,let s=state else {return false}
        return s.quota<0 || s.used<s.quota
    }
    func allows(_ code:String)->Bool { active && state?.locks.contains(code)==false }
    var magicVersion:Int {state?.service.magic_layout ?? 135}
    func rows(_ item:AvatarPreset)->[[Float]]? {
        guard preset(item.id) else{return nil}
        return state?.service.avatar?[String(item.id)]
    }
    func preset(_ n:Int)->Bool { allows("avatar") && allows("preset.\(n)") }
    var scope:String { (state?.locks ?? []).sorted().joined(separator:",") }
    var title:String {
        switch state?.state {
        case "update":return "Cần cập nhật Infinity"
        case "paused":return "Infinity đang tạm dừng"
        case "banned":return "Đã bị cấm sử dụng"
        case "expired":return "Quyền đã hết hạn"
        case "preview":return "Chế độ xem thử"
        case "active":return active ? (state?.inherited==true ? "Quyền mặc định" : "Đã cấp quyền") : "Cần xác minh lại"
        case "pending","waiting":return "Chờ Admin cấp quyền"
        default:return error.isEmpty ? "Đang xác minh" : "Chưa kết nối"
        }
    }
    private func loadID() throws {
        if !token.isEmpty { return }
        let account="device"
        var saved=try InfinitySecrets.read(account)
        if saved == nil {
            var bytes=[UInt8](repeating:0,count:32)
            guard SecRandomCopyBytes(kSecRandomDefault,bytes.count,&bytes)==errSecSuccess else {
                throw AccessFailure("Không thể tạo ID máy.")
            }
            let value=bytes.map{String(format:"%02x",$0)}.joined()
            try InfinitySecrets.set(value,account:account)
            saved=try InfinitySecrets.read(account)
        }
        guard let saved,saved.count==64 else { throw AccessFailure("Khóa máy không hợp lệ.") }
        token=saved
        id=SHA256.hash(data:Data(("Infinity-v1:"+saved).utf8)).prefix(10).map{String(format:"%02X",$0)}.joined()
    }
    private func accept(_ response:AccessState,start:ContinuousClock.Instant) throws {
        guard response.id==id else { throw AccessFailure("ID máy không khớp.") }
        expiration?.cancel()
        error=""
        let remaining=response.expires==0 ? 30 : max(0,min(30,response.expires-response.now))
        validUntil=start.advanced(by:.seconds(remaining))
        if response.locks != state?.locks || !response.canCreate { endExport() }
        metric("open")
        if let messages=response.messages {
            inbox.receive(messages,id:id,key:token,registered:response.requested || response.inherited==false)
        }
        let upcoming=response.state=="active" && response.expires>response.now
        ExpiryAlerts.shared.update(upcoming ? [ExpiryEntry(id:id,expires:response.expires)]:[],now:response.now)
        state=response
        guard ["active","pending","preview"].contains(response.state) else { return }
        let deadline=validUntil
        expiration=Task { [weak self] in
            do { try await Task.sleep(until:deadline,clock:.continuous) } catch { return }
            guard let self,!Task.isCancelled,self.validUntil==deadline else { return }
            self.state=nil
            await self.refresh()
        }
    }
    func refresh() async {
        guard !checking,!working else { return }
        checking=true
        defer { checking=false }
        let serial=generation,start=ContinuousClock.now
        do {
            try loadID()
            let response:AccessState=try await AccessAPI.shared.post("status",key:token)
            guard generation==serial,!Task.isCancelled else {return}
            try accept(response,start:start)
        } catch {
            guard generation==serial,!Task.isCancelled else {return}
            self.error=error.localizedDescription
            if !active { state=nil }
        }
    }
    private func authorize(_ route:String,body:[String:Any]) async throws -> AccessState {
        guard !working else {throw AccessFailure("Đang xác nhận một yêu cầu khác.")}
        try loadID()
        working=true
        generation+=1
        defer { working=false }
        let start=ContinuousClock.now
        let response:AccessState=try await AccessAPI.shared.post(route,key:token,body:body)
        try accept(response,start:start)
        return response
    }
    func sendCopy(_ file:FileSample,features:[String],pass:String,hits:Int,days:Int,progress:(Double)->Void) async throws {
        guard !working,canDownload,allows("history"),state?.inherited==false,
              createdWith.allSatisfy(allows),file.safeName,file.bytes.count<=50*1048576 else {
            throw AccessFailure("Kiểm tra quyền xuất tệp và dung lượng bản sao.")
        }
        working=true;generation+=1
        defer {working=false;Task {await refresh()}}
        let tags=Array(Set(features+createdWith))
        let start:CopyStart=try await community("start-copy",["name":file.name,"bytes":file.bytes.count,"days":days,"hits":hits,"pass":pass,"features":tags])
        for offset in stride(from:0,to:file.bytes.count,by:1048576) {
            let end=min(offset+1048576,file.bytes.count)
            let value=file.bytes[offset..<end].base64EncodedString()
            let _:StudioOK=try await community("segment",["id":start.id,"part":offset/1048576,"data":value])
            progress(Double(end)/Double(file.bytes.count))
        }
        let ack:SharedReceipt=try await community("finish-copy",["id":start.id])
        guard ack.seq>0 else {throw AccessFailure("Chưa nhận được xác nhận.")}
    }
    func sentCopies(removing:Int?) async throws -> [SharedCopy] {
        try loadID()
        if let seq=removing {
            let _:SharedReceipt=try await AccessAPI.shared.post("remove-file",key:token,body:["seq":seq])
        }
        let page:SharedPage=try await AccessAPI.shared.post("shared",key:token)
        return page.items
    }
    func activate(_ code:String) async throws {
        let response=try await authorize("redeem",body:["code":code])
        guard response.state=="active" else {throw AccessFailure(title)}
    }
    func requestAccess() async {
        do {
            let reply=try await authorize("request",body:[:])
            if reply.state=="waiting" && !reply.requested { error="Admin đã đặt máy ở chế độ chờ. Gửi UUID cho Admin để mở lại." }
        }
        catch { self.error=error.localizedDescription }
    }
    func authorizeExport(features:[String]=[]) async throws {
        guard full else { throw AccessFailure("Cần Admin cấp quyền tải tệp.") }
        let tags=Array(Set(features+createdWith))
        let response=try await authorize("export",body:["features":tags])
        guard full && response.granted else {
            metric("exportError")
            throw AccessFailure(!full ? title : (response.quota==0 ? "Admin đã khóa tải tệp." : "Đã hết lượt hoặc chức năng vừa bị khóa."))
        }
    }
    func create(_ features:[String],session:FormaSession,action:@escaping @MainActor ()->Void) {
        guard canCreate,features.allSatisfy(allows) else { session.notice="Admin chưa mở quyền tạo tệp này.";return }
        let opened=session.opened,revision=session.editRevision,permissions=scope
        Task {
            do {
                let answer=try await authorize("create",body:["features":features])
                guard answer.granted,canCreate,scope==permissions else {throw AccessFailure("Admin đã khóa chức năng này.")}
                guard opened==session.opened,revision==session.editRevision else {throw AccessFailure("Tệp vừa thay đổi. Hãy tạo lại.")}
                action()
                createdWith=session.output==nil ? [] : features
            } catch {metric("createError");session.notice=error.localizedDescription}
        }
    }
    struct Catalog:Decodable { let names:[String];let revision:Int }
    func catalog() async throws -> Catalog {
        guard full,allows("resources"),allows("settings") else {throw AccessFailure("Chưa mở kho tệp.")}
        return try await AccessAPI.shared.post("resources",key:token)
    }
    func download(_ name:String,revision:Int) async throws -> ManagedText {
        guard canDownload else {throw AccessFailure("Chưa được phép tải tệp.")}
        let result=try await authorize("export",body:["resource":name,"catalogRevision":revision,"features":["settings","resources"]])
        guard full,result.granted,let file=result.file,file.name==name else {throw AccessFailure("Không được cấp lượt tải.")}
        return file
    }
}
extension Destination {
    var permission:String { ["home","avatar","body","wifi","settings"][rawValue] }
}
@MainActor struct LockHint:View {
    let text:String
    var body:some View {
        Label(text,systemImage:"lock.fill").font(.footnote.weight(.medium)).foregroundColor(.orange)
            .fixedSize(horizontal:false,vertical:true)
    }
}
struct AccessExportButton<Content:View>:View {
    let action:()->Void
    @ObservedObject private var access = DeviceAccess.shared
    @ViewBuilder let label:()->Content
    @State private var busy=false
    @State private var problem=""
    var body:some View {
        Button {
            guard !busy else { return }
            busy=true
            Task { @MainActor in
                defer { busy=false }
                do { try await DeviceAccess.shared.authorizeExport(); action() }
                catch { problem=error.localizedDescription }
            }
        } label: { if busy { ProgressView() } else { label() } }
        .disabled(busy || !access.canDownload)
        .alert("Quyền xuất tệp",isPresented:Binding(get:{!problem.isEmpty},set:{if !$0 {problem=""}})) {
            Button("Đóng",role:.cancel) {}
        } message:{Text(problem)}
    }
}

@MainActor struct DeviceBadge:View {
    @ObservedObject var access:DeviceAccess
    @State private var copied=false
    var body:some View {
        VStack(alignment:.leading,spacing:12) {
            HStack {
                Label("UUID Infinity",systemImage:"iphone").font(.subheadline.bold())
                Spacer()
                Button {
                    UIPasteboard.general.setItems([["public.utf8-plain-text":access.uuid]],options:[.localOnly:true,.expirationDate:Date().addingTimeInterval(180)])
                    copied=true
                } label: { Label(copied ? "Đã chép" : "Sao chép",systemImage:"doc.on.doc").font(.caption.bold()) }
                    .disabled(access.uuid.isEmpty)
            }
            Text(access.uuid.isEmpty ? "…" : access.uuid).font(.system(.subheadline,design:.monospaced))
                .lineLimit(1).minimumScaleFactor(0.52).textSelection(.enabled).privacySensitive()
            Divider()
            HStack {
                Text(access.title).font(.subheadline.bold()).foregroundColor(access.full ? .mint : .orange)
                Spacer()
                Button { Task { await access.refresh() } } label: {
                    Image(systemName:"arrow.clockwise").frame(width:32,height:30)
                }.disabled(access.checking || access.working).accessibilityLabel("Kiểm tra quyền")
            }
            if let s=access.state {
                InboxEntry(inbox:access.inbox,banner:false)
                Group {
                if let reason=s.reason,!reason.isEmpty {Text(reason).foregroundColor(.orange)}
                if s.inherited==false || s.requested {CommunityButton(access:access)}
                }
                if s.inherited==false {SentCopies(access:access)}
                if let note=s.private_note,!note.isEmpty {
                    VStack(alignment:.leading,spacing:6) {
                        Label("Tin riêng từ Admin",systemImage:"envelope.badge.fill").bold()
                        Text(verbatim:note).textSelection(.enabled).fixedSize(horizontal:false,vertical:true)
                    }.padding(12).frame(maxWidth:.infinity,alignment:.leading)
                        .background(.mint.opacity(0.12),in:RoundedRectangle(cornerRadius:12))
                        .privacySensitive()
                }
                if s.state=="update" {
                    Text("Bản hiện tại 136 · Cần bản \(s.service.min_build ?? 136) trở lên. Chọn Bản cập nhật để tải bản mới.").hint()
                }
                if access.active {
                    if access.full {
                        Text(s.until).font(.footnote)
                        if s.expires>0 {
                            if s.expires-s.now<=604800 {
                                Label("Sắp hết hạn · "+s.until,systemImage:"clock.badge.exclamationmark").foregroundColor(.orange)
                            }
                            ReminderOptions()
                        }
                        Label(access.canCreate ? "Tạo tệp" : "Đã khóa tạo tệp",systemImage:access.canCreate ? "checkmark.circle" : "lock.fill")
                        Label(s.remaining,systemImage:access.canDownload ? "arrow.down.circle" : "lock.fill")
                        Text("Mỗi lần duyệt lưu, ghi hoặc chia sẻ tệp tính một lượt, kể cả khi hủy sau đó.").hint()
                    } else {
                        LockHint(text:"Bạn có thể xem và chỉnh thử. Cần Admin mở quyền tạo và tải tệp.")
                    }
                }
                if ["pending","waiting"].contains(s.state) || (s.state=="active" && s.inherited==true) {
                    if s.requested {
                        Label("Đã gửi yêu cầu cho Admin",systemImage:"clock").font(.footnote)
                    } else {
                        Button {
                            Task {await access.requestAccess()}
                        } label:{Label("Gửi yêu cầu cấp quyền",systemImage:"paperplane").frame(maxWidth:.infinity,minHeight:34)}
                            .buttonStyle(.borderedProminent).disabled(access.working)
                        Text(s.state=="active" ? "Gửi UUID để xin quyền riêng. Quyền mặc định vẫn giữ trong lúc chờ." : "Admin sẽ nhận mã thiết bị của bạn.").hint()
                    }
                }
                if (access.full && s.expires>0) || s.state=="expired" || (s.inherited==true && ["pending","waiting","active"].contains(s.state)) {
                    RedeemCard(access:access)
                }
                if !s.service.notice.isEmpty {Text(verbatim:s.service.notice).font(.callout).fixedSize(horizontal:false,vertical:true)}
                if let url=s.service.url {
                    Link(destination:url){ Label("Bản cập nhật · "+(url.host ?? ""),systemImage:"arrow.up.right.square").font(.footnote.bold()) }
                }
            }
            if !access.error.isEmpty { Text(access.error).font(.footnote).foregroundColor(.orange) }
            if access.active {Text("Admin thấy lần kết nối gần nhất và số lượt tạo, xuất đã duyệt.").hint()}
        }.font(.footnote).padding(17).background(Ink.canvas.opacity(0.80),in:RoundedRectangle(cornerRadius:20))
            .overlay(RoundedRectangle(cornerRadius:20).stroke(.white.opacity(0.12)))
    }
}
@MainActor struct InfinityLock:View {
    @ObservedObject var access:DeviceAccess
    @State private var copied=false
    private var paused:Bool {access.state?.state=="paused"}
    private var backdrop:some View {
        GeometryReader { area in
            if paused && access.state?.service.maintenance_theme != "color" {
                Image("MilkyWay").resizable().scaledToFill()
                    .frame(width:area.size.width,height:area.size.height).clipped()
                    .overlay(LinearGradient(colors:[.black.opacity(0.20),Ink.canvas.opacity(0.30),Ink.canvas.opacity(0.93)],startPoint:.top,endPoint:.bottom))
            } else if !access.background.isEmpty {
                InfinityFill(code:access.background).overlay(Ink.canvas.opacity(0.25))
            } else {
                LinearGradient(colors:[Color(red:0.05,green:0.15,blue:0.21),Ink.canvas],startPoint:.topLeading,endPoint:.bottomTrailing)
            }
        }.ignoresSafeArea().allowsHitTesting(false)
    }
    private var refreshButton:some View {
        Button {Task {await access.refresh()}} label:{
            HStack {
                if access.checking {ProgressView().tint(.black)}
                else {Image(systemName:"arrow.clockwise")}
                Text(access.checking ? "Đang kiểm tra" : "Kiểm tra lại")
            }.font(.headline).frame(maxWidth:.infinity,minHeight:48)
                .foregroundColor(Ink.canvas).background(Color.mint,in:RoundedRectangle(cornerRadius:15))
        }.buttonStyle(.plain).disabled(access.checking || access.working)
    }
    private var maintenance:some View {
        VStack(alignment:.leading,spacing:16) {
            Label("Infinity",systemImage:"infinity").font(.headline.bold()).foregroundColor(.mint)
            Text("Đang bảo trì").font(.largeTitle.bold())
            if let s=access.state {
                if !s.service.notice.isEmpty {Text(verbatim:s.service.notice).fixedSize(horizontal:false,vertical:true)}
                if let url=s.service.url {
                    Link(destination:url){Label("Bản cập nhật · "+(url.host ?? ""),systemImage:"arrow.up.right.square").font(.subheadline.bold())}
                }
            }
            if !access.error.isEmpty {Text(access.error).foregroundColor(.orange).font(.footnote)}
            refreshButton
            Button {
                UIPasteboard.general.setItems([["public.utf8-plain-text":access.uuid]],options:[.localOnly:true,.expirationDate:Date().addingTimeInterval(180)])
                copied=true
            } label:{
                HStack {
                    Text(access.uuid).lineLimit(1).minimumScaleFactor(0.52).privacySensitive()
                    Image(systemName:copied ? "checkmark":"doc.on.doc")
                }.font(.system(.footnote,design:.monospaced)).frame(maxWidth:.infinity,minHeight:38)
            }.accessibilityLabel(copied ? "Đã chép UUID":"Sao chép UUID").disabled(access.uuid.isEmpty)
        }.padding(22).background(Ink.canvas.opacity(0.90),in:RoundedRectangle(cornerRadius:25))
            .overlay(RoundedRectangle(cornerRadius:25).stroke(.white.opacity(0.13)))
    }
    var body:some View {
        ZStack {
            backdrop
            GeometryReader { geo in
                ScrollView {
                    VStack(alignment:.leading,spacing:18) {
                        if paused {maintenance}
                        else {
                            Label("Infinity",systemImage:"infinity").font(.largeTitle.bold()).foregroundColor(.mint)
                            DeviceBadge(access:access)
                            if access.state==nil {refreshButton}
                        }
                    }.frame(maxWidth:490,alignment:.leading).padding(20)
                        .frame(maxWidth:.infinity,minHeight:geo.size.height,alignment:paused ? .bottom:.center)
                }
            }
        }.tint(.mint)
    }
}
@MainActor struct ResourceCard:View {
    @ObservedObject var access:DeviceAccess
    @State private var catalog:DeviceAccess.Catalog?
    @State private var message=""
    @State private var busy=false
    @State private var file:ManagedText?
    @State private var saving=false
    var body:some View {
        VStack(alignment:.leading,spacing:12) {
            Label("Tệp từ Admin",systemImage:"tray.and.arrow.down").font(.headline)
            if !access.canDownload { LockHint(text:"Cần quyền tải và còn lượt để lưu tệp.") }
            if let list=catalog {
                if list.names.isEmpty { Text("Chưa có tệp được phát hành.").hint() }
                ForEach(list.names,id:\.self) { name in
                    Button {
                        busy=true
                        Task {
                            defer {busy=false}
                            do {
                                file=try await access.download(name,revision:list.revision)
                                saving=true
                            } catch { message=error.localizedDescription }
                        }
                    } label: { Label(name,systemImage:"arrow.down.doc").frame(minHeight:34) }
                        .disabled(!access.canDownload || busy)
                }
            }
            if busy { ProgressView() }
            if !message.isEmpty { Text(message).hint() }
        }.surface().task(id:access.state?.service.revision) {
            do {catalog=try await access.catalog();message=""} catch{message=error.localizedDescription}
        }
        .fileExporter(isPresented:$saving,document:BinaryExportDocument(data:Data((file?.text ?? "").utf8)),contentType:.data,defaultFilename:file?.name ?? "Infinity.txt") { result in
            switch result {
            case .success:message="Đã lưu tệp."
            case .failure(let error):message=error.localizedDescription
            }
            file=nil
        }
    }
}

@MainActor private struct RedeemCard:View {
    @ObservedObject var access:DeviceAccess
    @State private var code=""
    @State private var problem=""
    @State private var busy=false
    var body:some View {
        DisclosureGroup("Nhập mã kích hoạt") {
            VStack(alignment:.leading,spacing:10) {
                TextField("Mã dùng một lần",text:$code)
                    .font(.system(.footnote,design:.monospaced)).textInputAutocapitalization(.characters)
                    .autocorrectionDisabled().textFieldStyle(.roundedBorder).privacySensitive()
                if !problem.isEmpty {Text(problem).foregroundColor(.orange)}
                Button(busy ? "Đang xác minh…" : "Kích hoạt") {
                    let value=code.trimmingCharacters(in:.whitespacesAndNewlines)
                    busy=true
                    problem=""
                    Task {
                        defer {busy=false}
                        do {try await access.activate(value);code=""}
                        catch {problem=error.localizedDescription}
                    }
                }.disabled(busy || access.working || code.isEmpty).buttonStyle(.borderedProminent)
                Text("Mỗi mã chỉ dùng cho một UUID. Thời hạn được tính từ lúc kích hoạt thành công.").hint()
            }.padding(.top,10)
        }
    }
}
