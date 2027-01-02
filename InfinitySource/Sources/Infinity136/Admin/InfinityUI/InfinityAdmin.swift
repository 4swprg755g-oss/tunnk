import SwiftUI
import WidgetKit

@main
@MainActor
struct InfinityAdminApp: App {
    var body: some Scene {
        WindowGroup {
            AdminGate()
                .preferredColorScheme(.dark)
                .tint(Studio.mint)
        }
    }
}

struct DeviceRecord: Decodable, Identifiable {
    let id: String
    let tags,hours,memo:String
    let beta,star,registered:Int
    let nickname,cohort,private_note:String
    let seen,build,creates,exports:Int
    let undo_until,undo_expires,undo_quota:Int?
    let undo_mode:String?
    func online(_ now:Int)->Bool {seen>0 && seen>now-45}
    let mode:String
    let can_create:Int
    let locks:[String]
    var uuid:String { InstallationID.uuid(id) }
    let banned, expires, quota, used, revision, changed: Int

    func status(at now: Int) -> String {
        if banned == 1 { return "Đã cấm" }
        if expires > 0 && expires <= now { return "Hết hạn" }
        if mode=="pending" {return "Yêu cầu mới"}
        if mode=="waiting" {return "Đang khóa"}
        if mode=="preview" {return "Xem thử"}
        return "Đã cấp"
    }
    func color(at now: Int) -> Color {
        if banned == 1 { return .red }
        if expires > 0 && expires <= now { return .orange }
        return mode=="full" ? .mint : .orange
    }
    var limit: String {
        if banned==1 {return "Đã khóa ứng dụng"}
        if mode=="pending" {return "Theo mặc định"}
        if mode != "full" {return "Đã khóa tạo và tải"}
        if quota == 0 { return "Đã khóa xuất tệp" }
        if quota < 0 { return "Không giới hạn lượt" }
        return "Còn \(max(0,quota-used))/\(quota) lượt"
    }
    var end: String {
        expires == 0 ? "Không thời hạn" : Date(timeIntervalSince1970:Double(expires)).formatted(date:.abbreviated,time:.shortened)
    }
}
private struct DeleteReceipt:Decodable {
    let now:Int
    let deleted:String
}
struct RecordResult: Decodable {
    let now: Int
    let device: DeviceRecord?
}
struct RecordPage: Decodable {
    let now: Int
    let devices: [DeviceRecord]
    let more: Bool
}
struct SelectionID: Identifiable {
    let id: String
    let result: RecordResult
}

@MainActor
final class AdminSession: ObservableObject {
    @Published var code=""
    @Published var signedIn = false
    @Published var busy = false
    @Published var warning = ""
    @Published var now = 0
    @Published var records: [DeviceRecord] = []
    @Published var more = false
    @Published var selected: SelectionID?
    @Published var lastAction = ""
    @Published var summary:AdminSummary?
    @Published var trends:TrendPage?
    @Published var soon=0
    @Published var group=""
    @Published var term=""
    @Published var statusFilter=""
    @Published var sort="normal"
    func api<T:Decodable>(_ route:String,_ payload:[String:Any]=[:]) async throws -> T {
        guard signedIn else {throw AccessFailure("Vui lòng đăng nhập lại.")}
        if ["delete","ban","bulk","save","undo","publish","recover","purge","restore","rotate","enroll","unenroll","logout","copy","credit","convert","design","issue","revoke","profile"].contains(route) {
            try await confirmSensitive()
        }
        return try await AccessAPI.shared.post("admin/"+route,key:key,body:payload)
    }
    private struct Login:Decodable {let session:String}
    private var key = ""
    private let account = "administrator"
    private var restored = false

    func restore() async {
        guard !restored else { return }
        restored = true
        do {
            if let saved = try InfinitySecrets.read(account) {
                await load(login:saved)
            }
        } catch { warning = error.localizedDescription }
    }
    func signOut() {
        guard !busy else { return }
        warning = ""
        do { try InfinitySecrets.set(nil,account:account) }
        catch { warning = error.localizedDescription }
        let old=key
        if !old.isEmpty {Task {let _:Receipt?=try? await AccessAPI.shared.post("admin/logout",key:old)}}
        key = ""
        signedIn = false
        ExpiryAlerts.shared.clear()
        SnapshotBridge.clear()
        trends=nil;soon=0;sort="normal"
        summary=nil;term="";group="";statusFilter=""
        records = []
        lastAction = ""
        selected = nil
        more = false
    }
    func load(login:String? = nil, append:Bool = false) async {
        guard !busy else { return }
        busy = true
        warning = ""
        defer { busy = false }
        do {
            var value = (login ?? key).trimmingCharacters(in:.whitespacesAndNewlines)
            if !value.hasPrefix("s.") {
                guard value.utf8.count == 64, value.allSatisfy({$0.isHexDigit}) else {throw AccessFailure("Nhập đủ 64 ký tự khóa Admin.")}
                let name=UserDefaults.standard.string(forKey:"admin.label") ?? "Infinity Admin"
                let auth:Login=try await AccessAPI.shared.post("admin/login",key:value,body:["code":code,"label":name.isEmpty ? "Infinity Admin":name])
                value=auth.session
                code=""
            }
            let skip = append ? records.count : 0
            let page:RecordPage = try await AccessAPI.shared.post("admin/list",key:value,body:["skip":skip,"term":InstallationID.parse(term) ?? term,"group":group,"status":statusFilter,"order":sort])
            if login != nil {
                try InfinitySecrets.set(value,account:account)
                key = value
                signedIn = true
            }
            now = page.now
            more = page.more
            if append {
                let ids = Set(records.map(\.id))
                records += page.devices.filter { !ids.contains($0.id) }
            } else { records = page.devices }
            let report:AdminSummary=try await api("summary")
            summary=report
            SnapshotBridge.save(report)
            now=report.now
            let deadlines:ExpiryPage=try await api("upcoming")
            soon=deadlines.items.filter{$0.expires<=deadlines.now+604800}.count
            ExpiryAlerts.shared.update(deadlines.items,now:deadlines.now,admin:true)
            trends=try await api("trends")
        } catch {
            if !Task.isCancelled {
                warning = error.localizedDescription
                if warning.contains("phiên đã hết hiệu lực") {signedIn=false;records=[];selected=nil;summary=nil;key=""}
            }
        }
    }
    func find(_ input:String) async {
        guard !busy else { return }
        busy = true
        warning = ""
        lastAction = ""
        defer { busy = false }
        guard let id=InstallationID.parse(input) else {
            warning = "Dán UUID Infinity hoặc ID 20 ký tự ở bản 129. Hãy kiểm tra lại mã."
            return
        }
        do {
            let response:RecordResult = try await AccessAPI.shared.post("admin/find",key:key,body:["id":id])
            selected = SelectionID(id:id,result:response)
        } catch { warning = error.localizedDescription }
    }
    func service() async throws -> ServiceConfig {
        try await AccessAPI.shared.post("admin/service",key:key)
    }
    func publish(_ configuration:ServiceConfig) async throws -> ServiceConfig {
        try await api("publish",configuration.payload)
    }
    func remove(_ device:DeviceRecord) async throws {
        let receipt:DeleteReceipt=try await api("delete",["id":device.id,"revision":device.revision])
        guard receipt.deleted==device.id else {
            throw AccessFailure("Không xác nhận được ID đã xóa. Tải lại danh sách.")
        }
        now=receipt.now
        records.removeAll{$0.id==receipt.deleted}
        lastAction="Đã xóa thiết bị · "+(device.nickname.isEmpty ? device.id:device.nickname)
    }
    func change(_ route:String,body:[String:Any],success:String) async throws {
        let response:RecordResult = try await api(route,body)
        guard let device = response.device, device.id == (body["id"] as? String) else {
            throw AccessFailure("Không xác nhận được ID. Hãy kiểm tra lại danh sách.")
        }
        now = response.now
        records.removeAll { $0.id == device.id }
        records.insert(device,at:0)
        lastAction = success+" · "+device.id
    }
}

@MainActor struct AdminHome:View {
    @StateObject private var admin=AdminSession()
    @StateObject private var music=AdminMusic()
    @State private var pass=""
    @State private var filter=""
    @State private var exportURL:URL?
    @State private var tab=0
    @State private var manageService=false
    @State private var showFiles=false
    @State private var palette=false
    @State private var tool:ManagementPage?
    @State private var draft:MailDraft?
    @State private var signOut=false
    @State private var mailRefresh=0
    @State private var panel:ProPage?
    @AppStorage("admin.label") private var label="Infinity Admin"
    @AppStorage("admin.order") private var order="0123"
    @AppStorage("admin.seen") private var lastLogin=""
    @State private var alertLogin=""
    @Environment(\.scenePhase) private var phase
    var body:some View {
        Group {
            if admin.signedIn {dashboard} else {login}
        }
        .task {await admin.restore()}
        .onChange(of:phase) {music.scene($0 == .active && admin.signedIn)}
        .onChange(of:admin.signedIn) {music.scene($0 && phase == .active)}
        .task(id:admin.signedIn) {
            guard admin.signedIn else {return}
            while !Task.isCancelled {
                do {try await Task.sleep(nanoseconds:20_000_000_000)} catch {return}
                if phase == .active && panel==nil && admin.selected==nil && tool==nil && draft==nil && !manageService && !showFiles && !palette && !signOut {
                    if tab==3 {mailRefresh+=1}
                    else if admin.records.count<=100 {await admin.load()}
                    await loginAlert()
                }
            }
        }
        .sheet(item:$panel,onDismiss:{Task {await admin.load()}}){ ProCenter(admin:admin,page:$0) }
        .sheet(item:$tool,onDismiss:{Task {await admin.load()}}){ManagementHub(admin:admin,page:$0)}
        .sheet(isPresented:$palette){AdminPalette()}
        .sheet(isPresented:$manageService){ServiceEditor(admin:admin)}
        .sheet(isPresented:$showFiles){SharedLibrary(admin:admin)}
        .sheet(item:$draft,onDismiss:{mailRefresh+=1}){ MailComposer(admin:admin,draft:$0) }
        .sheet(item:$admin.selected,onDismiss:{Task {await admin.load()}}){PermissionEditor(admin:admin,selection:$0)}
        .alert("Đăng xuất Infinity Admin?",isPresented:$signOut) {
            Button("Hủy",role:.cancel){}
            Button("Đăng xuất",role:.destructive){exportURL=nil;filter="";tab=0;admin.signOut()}
        } message:{Text("Phiên đăng nhập trên máy này sẽ được gỡ.")}
    }
    private var login:some View {
        ZStack {
            StudioBackdrop()
            ScrollView {
                VStack(alignment:.leading,spacing:25) {
                    BrandMark(size:76)
                    VStack(alignment:.leading,spacing:7) {
                        Text("Infinity Admin").font(.system(size:34,weight:.bold,design:.rounded))
                        Text("Quản lý thiết bị và quyền truy cập").foregroundColor(Studio.sub)
                    }
                    VStack(alignment:.leading,spacing:16) {
                        Text("Khóa quản trị").font(.headline)
                        SecureField("Nhập khóa Admin",text:$pass).textContentType(.password)
                            .textInputAutocapitalization(.never).autocorrectionDisabled().studioField()
                        SecureField("Mã 6 số nếu đã bật",text:$admin.code).keyboardType(.numberPad).textContentType(.oneTimeCode).studioField()
                        TextField("Đặt tên phiên",text:$label).studioField()
                        if !admin.warning.isEmpty {Text(admin.warning).font(.footnote).foregroundColor(Studio.gold)}
                        Button {
                            let value=pass
                            Task {await admin.load(login:value);if admin.signedIn {pass=""}}
                        } label:{
                            if admin.busy {ProgressView().tint(Studio.base)}
                            else {Text("Đăng nhập")}
                        }.buttonStyle(StudioPrimary()).disabled(admin.busy || pass.isEmpty)
                        if !admin.warning.isEmpty {
                            Button("Xóa khóa đã lưu"){admin.signOut()}.disabled(admin.busy)
                        }
                    }.tile(20)
                    Label("Phiên đăng nhập được lưu trong Keychain tối đa 30 ngày.",systemImage:"lock.fill")
                        .font(.footnote).foregroundColor(Studio.sub)
                }.padding(24).padding(.top,54).frame(maxWidth:490).frame(maxWidth:.infinity)
            }
        }
    }
    private var dashboard:some View {
        TabView(selection:$tab) {
            page("Tổng quan"){summary}
                .tabItem{Label("Tổng quan",systemImage:"square.grid.2x2.fill")}.tag(0)
            page("Thiết bị"){directory}
                .tabItem{Label("Thiết bị",systemImage:"iphone")}.tag(1)
                .badge(admin.summary?.pending ?? 0)
            page("VIP"){
                VStack(spacing:0){
                    ActionLine(icon:"ticket.fill",tint:Studio.iris,title:"Mã kích hoạt",subtitle:"Cấp mã riêng cho nhóm hoặc cộng dồn"){tool = .codes}
                    Divider()
                    ActionLine(icon:"clock.arrow.circlepath",tint:Studio.gold,title:"Gia hạn và bù giờ",subtitle:"Xem trước khi đổi hàng loạt"){tool = .bulk}
                }.tile()
                links([.order,.coupon,.dealer,.debt,.plan])
            }.tabItem{Label("VIP",systemImage:"crown.fill")}.tag(2)
            page("Trung tâm"){
                links([.news,.poll,.support,.template])
                ActionLine(icon:"folder.fill",tint:Studio.sky,title:"Thư viện tệp",subtitle:"Bản sao người dùng gửi và tệp Admin"){showFiles=true}.tile()
                MailCenter(admin:admin,draft:$draft,refresh:mailRefresh)
            }.tabItem{Label("Trung tâm",systemImage:"bell.fill")}.tag(3)
            page("Hệ thống"){settings}
                .tabItem{Label("Hệ thống",systemImage:"slider.horizontal.3")}.tag(4)
        }
    }
    private func page<C:View>(_ title:String,@ViewBuilder content:()->C)->some View {
        ZStack {
            StudioBackdrop()
            ScrollView {
                LazyVStack(alignment:.leading,spacing:18) {
                    HStack(spacing:12) {
                        BrandMark()
                        VStack(alignment:.leading,spacing:3) {
                            Text("INFINITY  /  PRO").font(.caption2.bold()).tracking(1.6).foregroundColor(Studio.mint)
                            Text(title).font(.title.bold())
                        }
                        Spacer()
                        Button {panel = .search} label:{Image(systemName:"magnifyingglass").frame(width:40,height:44)}.accessibilityLabel("Tìm toàn bộ")
                        Button {
                            if tab==3 {mailRefresh+=1}
                            Task {await admin.load()}
                        } label:{
                            ZStack {
                                if admin.busy {ProgressView()} else {Image(systemName:"arrow.clockwise").font(.body.bold())}
                            }.frame(width:44,height:44).background(.white.opacity(0.07),in:Circle())
                        }.disabled(admin.busy).accessibilityLabel("Làm mới")
                    }.padding(.vertical,6)
                    if !admin.warning.isEmpty {Text(admin.warning).font(.footnote).foregroundColor(Studio.gold).tile(13)}
                    if !admin.lastAction.isEmpty {
                        HStack {
                            Label(admin.lastAction,systemImage:"checkmark.circle.fill").font(.footnote.weight(.medium))
                            Spacer()
                            Button {admin.lastAction=""} label:{Image(systemName:"xmark").frame(width:40,height:40)}
                                .accessibilityLabel("Đóng")
                        }.padding(.horizontal,12).foregroundColor(Studio.mint)
                            .background(Studio.mint.opacity(0.1),in:RoundedRectangle(cornerRadius:15))
                    }
                    if !alertLogin.isEmpty {
                        Button {panel = .security;alertLogin=""} label:{Label(alertLogin,systemImage:"lock.shield.fill").foregroundColor(Studio.gold)}.tile()
                    }
                    content()
                }.padding(.horizontal,18).padding(.top,12).padding(.bottom,30)
                    .frame(maxWidth:680).frame(maxWidth:.infinity)
            }.scrollDismissesKeyboard(.interactively)
                .refreshable {if tab==3 {mailRefresh+=1};await admin.load()}
        }
    }
    private func loginAlert() async {
        guard let sessions:LoginPage=try? await admin.api("sessions") else{return}
        if let other=sessions.items.first(where:{$0.revoked==0 && $0.id != sessions.current}), other.id != lastLogin {
            lastLogin=other.id
            alertLogin="Phiên khác đang hoạt động · "+other.label
        }
    }
    private func links(_ list:[ProPage])->some View {
        VStack(spacing:0){
            ForEach(list){p in
                ActionLine(icon:p.icon,tint:p.color,title:p.title,subtitle:p.hint){panel=p}
                if p != list.last {Divider()}
            }
        }.tile(14)
    }
    private func devices(_ status:String) {
        guard !admin.busy else {return}
        exportURL=nil;filter="";admin.term="";admin.group="";admin.statusFilter=status
        tab=1
        Task {await admin.load()}
    }
    private var summary:some View {
        ForEach(Array(order),id:\.self) {i in
            switch i {
            case "0": highlights
            case "1": if let report=admin.trends {UsageChart(report:report)}
            case "2": shortcuts
            default: followUp
            }
        }
    }
    @ViewBuilder private var highlights:some View {
        Group {
            if let report=admin.summary {
                Overview(report:report)
                Button {devices("pending")} label:{
                    HStack(spacing:12) {
                        StudioIcon(name:"clock.badge.checkmark",tint:Studio.gold)
                        Text("Chờ duyệt").font(.headline)
                        Spacer()
                        Text(String(report.pending)).font(.title3.bold().monospacedDigit()).foregroundColor(Studio.gold)
                        Image(systemName:"chevron.right").font(.caption.bold()).foregroundColor(Studio.sub)
                    }.tile(14)
                }.buttonStyle(.plain).disabled(admin.busy)
            }
        }
    }
    @ViewBuilder private var shortcuts:some View {
            Text("Truy cập nhanh").font(.headline)
            HStack(alignment:.top,spacing:10) {
                quick("Cấp quyền","person.badge.plus",Studio.mint){devices("")}
                quick("Tạo mã","ticket.fill",Studio.iris){tool = .codes}
                quick("Gửi tin","paperplane.fill",Studio.sky){tab=3}
            }.disabled(admin.busy)
            links([.analytics,.task])
    }
    private var followUp:some View {
        Group {
            if let report=admin.summary {
                VStack(spacing:0) {
                    ActionLine(icon:"antenna.radiowaves.left.and.right",tint:Studio.mint,title:"Đang online",subtitle:"Liên lạc trong 45 giây gần nhất"){devices("online")}
                    Divider()
                    ActionLine(icon:"bell.badge",tint:Studio.gold,title:"Sắp hết hạn",subtitle:"Trong 7 ngày tới · "+String(admin.soon)+(admin.soon==40 ? "+ máy":" máy")){devices("expiring")}
                    Divider()
                    ActionLine(icon:"calendar.badge.clock",tint:Studio.gold,title:"Cần gia hạn",subtitle:"\(report.expired) thiết bị đã hết hạn"){devices("expired")}
                }.tile(12).disabled(admin.busy)
                Text("Cập nhật "+Date(timeIntervalSince1970:Double(report.now)).formatted(date:.omitted,time:.standard)+" · Lượt tạo và tải tính khi máy chủ duyệt.")
                    .font(.footnote).foregroundColor(Studio.sub)
            }
        }
    }
    private func quick(_ label:String,_ icon:String,_ color:Color,_ action:@escaping ()->Void)->some View {
        Button(action:action) {
            VStack(spacing:10) {
                StudioIcon(name:icon,tint:color)
                Text(label).font(.footnote.bold()).lineLimit(1).minimumScaleFactor(0.72)
            }.frame(maxWidth:.infinity,minHeight:98)
                .background(Studio.surface,in:Studio.panel).overlay(Studio.panel.stroke(Studio.line))
        }.buttonStyle(.plain)
    }
    private func search() {
        guard !admin.busy else{return}
        exportURL=nil;admin.term=filter.trimmingCharacters(in:.whitespacesAndNewlines)
        Task {await admin.load()}
    }
    private var filterItems:[(String,String)] { [
        ("Tất cả",""), ("Chờ duyệt","pending"), ("Online","online"), ("Sắp hết hạn","expiring"),
        ("Hết hạn","expired"), ("Đã cấm","banned"), ("Ghim","stars"), ("Beta","beta"),
        ("Hết lượt","empty"), ("Vĩnh viễn","forever"), ("Vắng 7 ngày","off7"),
        ("Vắng 30 ngày","off30"), ("Vắng 60 ngày","off60")
    ] }
    private var filtering:Bool { !admin.statusFilter.isEmpty || !admin.term.isEmpty || !admin.group.isEmpty }
    private var statusRow:some View {
        let items=filterItems
        return HStack(spacing:6) {
            ScrollViewReader { proxy in
                ScrollView(.horizontal,showsIndicators:false) {
                    HStack(spacing:8) {
                        ForEach(items.indices,id:\.self) { i in
                            chip(items[i].0,items[i].1).id("filter."+items[i].1)
                        }
                    }
                }
                .onAppear { proxy.scrollTo("filter."+admin.statusFilter,anchor:.leading) }
                .onChange(of:admin.statusFilter) { value in
                    withAnimation { proxy.scrollTo("filter."+value,anchor:.center) }
                }
            }
            Menu {
                ForEach(items.indices,id:\.self) { i in
                    Button {admin.statusFilter=items[i].1;search()} label:{
                        if admin.statusFilter==items[i].1 {Label(items[i].0,systemImage:"checkmark")}
                        else {Text(items[i].0)}
                    }
                }
            } label:{
                Image(systemName:"line.3.horizontal.decrease.circle").font(.title2).frame(width:44,height:44)
            }.accessibilityLabel("Chọn trạng thái thiết bị")
        }
    }
    private var filters:some View {
        VStack(alignment:.leading,spacing:12) {
            HStack {
                Image(systemName:"magnifyingglass").foregroundColor(Studio.sub)
                TextField("Tên, nhóm, thẻ, ghi chú hoặc UUID",text:$filter).autocorrectionDisabled()
                    .textInputAutocapitalization(.never).submitLabel(.search).onSubmit{search()}
                if !filter.isEmpty {
                    Button {filter="";search()} label:{Image(systemName:"xmark.circle.fill").foregroundColor(Studio.sub)}
                        .accessibilityLabel("Xóa từ khóa")
                }
                Button("Tìm"){search()}.font(.subheadline.bold())
            }.studioField()
            if InstallationID.parse(filter) != nil {
                Button("Tra cứu hoặc cấp quyền cho UUID này"){Task {await admin.find(filter)}}
                    .buttonStyle(StudioPrimary())
            }
            statusRow
            if !admin.group.isEmpty || admin.summary?.groups.isEmpty==false {
                Menu {
                    Button("Tất cả nhóm"){admin.group="";search()}
                    ForEach(admin.summary?.groups ?? []) {g in
                        Button(g.cohort+" ("+String(g.size)+")"){admin.group=g.cohort;search()}
                    }
                } label:{
                    Label(admin.group.isEmpty ? "Tất cả nhóm":admin.group,systemImage:"line.3.horizontal.decrease.circle")
                        .font(.subheadline.bold())
                }
            }
        }.disabled(admin.busy)
    }
    private func chip(_ label:String,_ value:String)->some View {
        let active=admin.statusFilter==value
        return Button(label){admin.statusFilter=value;search()}.font(.subheadline.weight(.semibold))
            .lineLimit(1).fixedSize(horizontal:true,vertical:true)
            .padding(.horizontal,14).frame(minHeight:44).foregroundColor(active ? Studio.base:Studio.sub)
            .accessibilityAddTraits(active ? .isSelected:[])
            .background(active ? Studio.mint:Studio.surface,in:Capsule())
    }
    private var ordering:some View {
        Picker("Sắp xếp",selection:Binding(get:{admin.sort},set:{ value in
            guard admin.sort != value else {return}
            admin.sort=value
            search()
        })){
            Text("Mặc định").tag("normal")
            Text("Gần hết hạn").tag("deadline")
            Text("Vừa truy cập").tag("recent")
            Text("Tải nhiều").tag("used")
            Text("Theo tên").tag("name")
        }.pickerStyle(.menu).labelsHidden().fixedSize().frame(minHeight:44)
    }
    private var filterActions:some View {
        HStack(spacing:16) {
            Button("Bỏ lọc"){admin.sort="normal";devices("")}
                .disabled(!filtering && filter.isEmpty && admin.sort=="normal").frame(minHeight:44)
            Button("Xuất CSV"){exportDevices()}.disabled(admin.records.isEmpty).frame(minHeight:44)
        }.fixedSize(horizontal:true,vertical:false)
    }
    private var utilities:some View {
        VStack(alignment:.leading,spacing:4) {
            ViewThatFits(in:.horizontal) {
                HStack {ordering;Spacer(minLength:10);filterActions}
                VStack(alignment:.leading,spacing:0) {ordering;filterActions}
            }
            if let url=exportURL {ShareLink(item:url){Label("Chia sẻ danh sách đã tải",systemImage:"square.and.arrow.up")}}
        }.font(.footnote.weight(.semibold)).disabled(admin.busy)
    }
    private func exportDevices(){
        let fields=["UUID","Tên","Nhóm","Tạo","Xuất","Hạn","Trạng thái"]
        func escape(_ input:String)->String {
            let first=input.trimmingCharacters(in:.whitespacesAndNewlines).first ?? " "
            let safe=("=+-@".contains(first) ? "'":"")+input
            return "\""+safe.replacingOccurrences(of:"\"",with:"\"\"")+"\""
        }
        var lines=[fields.joined(separator:",")]
        for r in admin.records {
            let row=[r.uuid,r.nickname,r.cohort,String(r.creates),String(r.exports),r.end,r.status(at:admin.now)]
            lines.append(row.map(escape).joined(separator:","))
        }
        do {exportURL=try Documents.file("Infinity-\(admin.records.count).csv",Data(("\u{feff}"+lines.joined(separator:"\r\n")).utf8))}
        catch {admin.warning=error.localizedDescription}
    }
    private var directory:some View {
        Group {
            VStack(alignment:.leading,spacing:8) {
                filters
                Divider()
                utilities
            }.padding(12).background(Studio.base.opacity(0.90),in:Studio.panel).overlay(Studio.panel.stroke(Studio.line))
            Button {panel = .trash} label:{Label("Thùng rác · 30 ngày",systemImage:"trash")}.font(.subheadline)
            if admin.records.isEmpty && !admin.busy {
                VStack(alignment:.leading,spacing:12) {
                    Label(filtering ? "Không có thiết bị khớp bộ lọc." : "Chưa có thiết bị. Dán UUID vào ô tìm kiếm để cấp quyền cho máy mới.",systemImage:"iphone")
                        .font(.callout).foregroundColor(Studio.sub)
                    if filtering {Button("Xem tất cả thiết bị"){devices("")}}
                    if let count=admin.summary?.pending, count>0 {
                        Button("Xem \(count) thiết bị chờ duyệt"){devices("pending")}
                    }
                }.tile()
            }
            ForEach(admin.records){ record in
                VStack(spacing:11) {
                    Button {Task {await admin.find(record.id)}} label:{DeviceRow(record:record,now:admin.now)}
                        .disabled(admin.busy).buttonStyle(.plain)
                    Divider()
                    HStack {
                        Button {panel = .device(record)} label:{Label("Chi tiết",systemImage:"person.text.rectangle")}
                        Spacer()
                        Button {draft=MailDraft(device:record)} label:{Label("Gửi tin",systemImage:"paperplane")}
                        Spacer()
                        Button {Task {await admin.find(record.id)}} label:{Label("Quản lý",systemImage:"slider.horizontal.3")}
                            .disabled(admin.busy)
                    }.font(.subheadline.bold()).frame(minHeight:32)
                }.tile(16)
            }
            if admin.more { Button("Xem thêm"){Task{await admin.load(append:true)}}.disabled(admin.busy) }
        }
    }
    private var settings:some View {
        Group {
            links([.design,.security,.appearance,.analytics,.trash])
            LockOptions()
            ReminderOptions(admin:true).tile()
            AdminMusicPanel(music:music)
            VStack(spacing:0) {
                ActionLine(icon:"folder.fill",tint:Studio.sky,title:"Thư viện tệp",subtitle:"Xem và chia sẻ tệp người dùng gửi hoặc Admin tạo"){showFiles=true}
                Divider()
                ActionLine(icon:"slider.horizontal.3",tint:Studio.mint,title:"Quản lý chung",subtitle:"Quyền mặc định, cập nhật và tệp"){manageService=true}
                Divider()
                ActionLine(icon:"person.2.fill",tint:Studio.sky,title:"Cấp quyền hàng loạt",subtitle:"Gia hạn, cấp quyền và phân nhóm"){tool = .bulk}
                Divider()
                ActionLine(icon:"ticket.fill",tint:Studio.iris,title:"Mã kích hoạt",subtitle:"Tạo và thu hồi mã dùng một lần"){tool = .codes}
                Divider()
                ActionLine(icon:"externaldrive.fill",tint:Studio.gold,title:"Sao lưu và khôi phục",subtitle:"Lưu danh sách thiết bị vào Tệp"){tool = .backup}
            }.tile(14)
            VStack(spacing:0) {
                ActionLine(icon:"paintpalette.fill",tint:Studio.iris,title:"Màu nền Admin",subtitle:"Chỉ thay đổi trên máy này"){palette=true}
                Divider()
                ActionLine(icon:"rectangle.portrait.and.arrow.right",tint:.red,title:"Đăng xuất",subtitle:"Kết thúc phiên trên máy"){signOut=true}
            }.tile(14).disabled(admin.busy)
            Text("Infinity Admin   ·   10.0 (136)").font(.footnote).foregroundColor(Studio.sub)
        }
    }
}
