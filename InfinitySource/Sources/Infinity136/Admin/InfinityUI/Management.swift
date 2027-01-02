import SwiftUI
import UniformTypeIdentifiers

struct AdminSummary:Decodable {
    struct Cohort:Decodable,Identifiable {
        let cohort:String
        let size:Int
        var id:String {cohort}
    }
    let now,total,online,pending,expired,creates,exports:Int
    let groups:[Cohort]
}
struct Receipt:Decodable {let count:Int}
private func timeText(_ seconds:Int)->String {
    seconds>0 ? Date(timeIntervalSince1970:Double(seconds)).formatted(date:.abbreviated,time:.shortened):"Chưa ghi nhận"
}

enum ManagementPage:String,CaseIterable,Identifiable {
    case bulk="Cấp quyền, gia hạn và nhóm"
    case codes="Mã kích hoạt"
    case backup="Sao lưu và khôi phục"
    var id:String {rawValue}
    var icon:String {
        switch self {
        case .bulk:return "person.3.fill"
        case .codes:return "ticket"
        case .backup:return "externaldrive"
        }
    }
}
@MainActor struct ManagementHub:View {
    @ObservedObject var admin:AdminSession
    let page:ManagementPage
    @Environment(\.dismiss) private var dismiss
    @State private var busy=false
    var body:some View {
        NavigationStack {
            Group {
                switch page {
                case .bulk:BulkForm(admin:admin,busy:$busy)
                case .codes:CodeForm(admin:admin,busy:$busy)
                case .backup:BackupForm(admin:admin,busy:$busy)
                }
            }.navigationTitle(page.rawValue).navigationBarTitleDisplayMode(.inline)
                .interactiveDismissDisabled(busy)
                .toolbar {ToolbarItem(placement:.cancellationAction){Button("Xong"){dismiss()}.disabled(busy)}}
        }
    }
}

@MainActor struct DeviceActivity:View {
    @ObservedObject var admin:AdminSession
    let record:DeviceRecord
    let now:Int
    @Environment(\.dismiss) private var dismiss
    @State private var showNote=false
    @State private var draft:MailDraft?
    @State private var showGroup=false
    @State private var history=false
    var body:some View {
        Section {
            LabeledContent("Kết nối gần nhất",value:timeText(record.seen))
            Button {history=true} label:{Label("Lịch sử hoạt động",systemImage:"clock.arrow.circlepath")}
            Button {draft=MailDraft(device:record)} label:{ Label("Gửi tin riêng",systemImage:"paperplane") }
            if !record.private_note.isEmpty {
                Button {showNote=true} label:{Label("Sửa ghi chú cố định cũ",systemImage:"pin")}
            }
            Button {showGroup=true} label:{Label("Nhóm · "+(record.cohort.isEmpty ? "Chưa phân nhóm":record.cohort),systemImage:"person.2")}
        } footer:{Text("Lưu nhóm hoặc ghi chú cũ sẽ đóng màn hình này. Hãy lưu các thay đổi quyền trước.")}
        .sheet(item:$draft){MailComposer(admin:admin,draft:$0)}
        .sheet(isPresented:$history){HistoryView(admin:admin,record:record)}
        .sheet(isPresented:$showNote){DeviceTextEditor(admin:admin,record:record,group:false){dismiss()}}
        .sheet(isPresented:$showGroup){DeviceTextEditor(admin:admin,record:record,group:true){dismiss()}}
    }
}
@MainActor private struct DeviceTextEditor:View {
    @ObservedObject var admin:AdminSession
    let record:DeviceRecord
    let group:Bool
    let done:()->Void
    @Environment(\.dismiss) private var dismiss
    @State private var text=""
    @State private var busy=false
    @State private var error=""
    var body:some View {
        NavigationStack {
            Form {
                Section {
                    Text(record.uuid).font(.caption.monospaced())
                    TextField(group ? "Tên nhóm":"Nội dung",text:$text,axis:.vertical)
                        .lineLimit(group ? 1...2:3...8)
                    if group { GroupChoices(admin:admin,value:$text) }
                    if !error.isEmpty {Text(error).foregroundColor(.orange)}
                    Button(text.isEmpty ? (group ? "Gỡ nhóm":"Gỡ ghi chú") : (group ? "Lưu nhóm":"Lưu ghi chú")) {
                        Task {await send()}
                    }
                } footer:{
                    Text(group ? "Tên nhóm tối đa 60 ký tự. Để trống để gỡ khỏi nhóm." : "Ghi chú trong mục UUID của máy này. Để trống để gỡ.")
                }
            }.adminCanvas().disabled(busy).interactiveDismissDisabled(busy)
                .navigationTitle(group ? "Nhóm khách hàng":"Ghi chú cố định").navigationBarTitleDisplayMode(.inline)
                .toolbar {ToolbarItem(placement:.cancellationAction){Button("Hủy"){dismiss()}.disabled(busy)}}
                .onAppear {text=group ? record.cohort:record.private_note}
        }
    }
    private func send() async {
        guard !busy else{return}
        busy=true
        defer {busy=false}
        do {
            let device:[String:Any]=["id":record.id,"revision":record.revision]
            if group {
                let _:Receipt=try await admin.api("bulk",["items":[device],"operation":"group","group":text])
                admin.lastAction="Đã cập nhật nhóm"
            } else {
                var data=device;data["note"]=text
                try await admin.change("message",body:data,success:text.isEmpty ? "Đã gỡ thông báo":"Đã gửi thông báo")
            }
            dismiss()
            done()
        } catch {self.error=error.localizedDescription}
    }
}
private struct HistoryPage:Decodable {
    struct Event:Decodable,Identifiable {
        let seq,at:Int
        let action:String
        var id:Int {seq}
    }
    let events:[Event]
}
@MainActor private struct HistoryView:View {
    @ObservedObject var admin:AdminSession
    let record:DeviceRecord
    @State private var page:HistoryPage?
    @State private var error=""
    @Environment(\.dismiss) private var dismiss
    var body:some View {
        NavigationStack {
            List {
                Text(record.nickname.isEmpty ? record.uuid:record.nickname).font(.headline)
                if !error.isEmpty {Text(error).foregroundColor(.orange)}
                else if let page {
                    if page.events.isEmpty {Text("Chưa có hoạt động.")}
                    ForEach(page.events){ event in
                        VStack(alignment:.leading,spacing:4) {
                            Text(event.action)
                            Text(timeText(event.at)).font(.caption).foregroundColor(.secondary)
                        }
                    }
                } else {ProgressView()}
            }.adminCanvas().navigationTitle("100 hoạt động gần nhất").navigationBarTitleDisplayMode(.inline)
                .toolbar {ToolbarItem(placement:.confirmationAction){Button("Xong"){dismiss()}}}
                .task {await load()}.refreshable {await load()}
        }
    }
    private func load() async {
        do {page=try await admin.api("activity",["id":record.id]);error=""}
        catch {self.error=error.localizedDescription}
    }
}

@MainActor struct GroupChoices:View {
    @ObservedObject var admin:AdminSession
    @Binding var value:String
    var body:some View {
        if let groups=admin.summary?.groups,!groups.isEmpty {
            Menu("Chọn nhóm có sẵn") {
                ForEach(groups){ g in Button(g.cohort){value=g.cohort} }
                Button("Gỡ nhóm"){value=""}
            }
        }
    }
}

private struct GrantOptions:View {
    @Binding var duration:Int
    @Binding var create:Bool
    @Binding var quota:Int
    let extend:Bool
    var body:some View {
        if !extend {
            VIPPlans {seconds in duration=seconds;create=true;quota = -1}
        }
        Picker(extend ? "Cộng thêm":"Thời hạn sử dụng",selection:$duration) {
            Text("1 giờ").tag(3600)
            Text("1 ngày").tag(86400)
            Text("7 ngày").tag(604800)
            Text("30 ngày").tag(2592000)
            Text("90 ngày").tag(7776000)
            if !extend {Text("Vô thời hạn").tag(0)}
        }
        if !extend {
            Toggle("Cho phép tạo tệp",isOn:$create)
            Picker("Tải và lưu",selection:$quota) {
                Text("Khóa").tag(0)
                ForEach([1,5,10,20,50,100,500],id:\.self){q in Text("\(q) lượt").tag(q)}
                Text("Không giới hạn").tag(-1)
            }
        }
    }
}
@MainActor private struct BulkForm:View {
    @ObservedObject var admin:AdminSession
    @Binding var busy:Bool
    @State private var ids=Set<String>()
    @State private var compensate=60
    @State private var operation="extend"
    @State private var duration=86400
    @State private var create=true
    @State private var quota=0
    @State private var group=""
    @State private var confirm=false
    @State private var message=""
    @State private var filter=""
    @State private var cohort=""
    @State private var rows:[DeviceRecord]=[]
    @State private var more=false
    private var selected:[DeviceRecord] {rows.filter{ids.contains($0.id)}}
    private var explanation:String {
        switch operation {
        case "compensate":return "Cộng thời gian bảo trì cho máy đã cấp có hạn. Máy hết hạn tính từ hiện tại."
        case "grant":return "Cấp lại quyền, thay thời hạn và hạn mức, đưa lượt đã dùng về 0. Giữ các mục bị khóa. Không áp dụng cho máy bị cấm."
        case "extend":return "Cộng từ ngày hết hạn, hoặc từ hôm nay nếu đã hết hạn. Chỉ chọn máy đã cấp có thời hạn và chưa bị cấm."
        default:return group.isEmpty ? "Đưa các máy đã chọn ra khỏi nhóm hiện tại.":"Đổi sang nhóm "+group+"."
        }
    }
    var body:some View {
        Form {
            Section {
                Picker("Thao tác",selection:$operation) {
                    Text("Gia hạn").tag("extend")
                    Text("Cấp lại").tag("grant")
                    Text("Nhóm").tag("group")
                    Text("Bù giờ").tag("compensate")
                }.pickerStyle(.segmented).onChange(of:operation){_ in if duration==0 {duration=86400}}
                if operation=="group" {
                    TextField("Tên nhóm",text:$group);GroupChoices(admin:admin,value:$group)
                } else if operation=="compensate" {
                    Stepper("Bù "+String(compensate)+" phút",value:$compensate,in:15...10080,step:15)
                } else {GrantOptions(duration:$duration,create:$create,quota:$quota,extend:operation=="extend")}
                if !selected.isEmpty {
                    DisclosureGroup("Xem trước · "+String(selected.count)+" máy"){
                        ForEach(selected){r in
                            VStack(alignment:.leading){
                                Text(r.nickname.isEmpty ? r.id:r.nickname).bold()
                                Text(r.limit+" · "+r.end).font(.caption)
                                if operation=="extend" || operation=="compensate" {
                                    Text(r.mode=="full" && r.expires>0 && r.banned==0 ? "→ "+timeText(max(admin.now,r.expires)+(operation=="extend" ? duration:compensate*60)):"Không đủ điều kiện")
                                } else if operation=="grant" {Text(r.banned==1 ? "Đã cấm":"→ "+(duration==0 ? "Vô hạn":timeText(admin.now+duration)))}
                                else {Text("→ "+group)}
                            }
                        }
                    }
                }
                Button("Áp dụng cho \(ids.count) máy"){confirm=true}.disabled(ids.isEmpty)
                if busy {ProgressView()}
                if !message.isEmpty {Text(message).font(.footnote).foregroundColor(.orange)}
            } footer:{Text(explanation)}
            Section {
                Picker("Lọc nhóm",selection:$cohort) {
                    Text("Tất cả").tag("")
                    ForEach(admin.summary?.groups ?? []){g in Text(g.cohort).tag(g.cohort)}
                }.onChange(of:cohort){_ in Task {await load(false)}}
                TextField("Tìm tên hoặc UUID",text:$filter).onSubmit {Task {await load(false)}}
                Button("Tìm và bỏ lựa chọn cũ"){Task {await load(false)}}
                Button(ids.isEmpty ? "Chọn 100 máy đầu hoặc ít hơn":"Bỏ chọn tất cả") {
                    ids=ids.isEmpty ? Set(rows.prefix(100).map(\.id)) : []
                }
                ForEach(rows){ row in
                    Button {
                        if ids.contains(row.id){ids.remove(row.id)}
                        else if ids.count<100 {ids.insert(row.id)}
                        else {message="Mỗi lần tối đa 100 máy."}
                    } label:{
                        HStack {
                            Image(systemName:ids.contains(row.id) ? "checkmark.circle.fill":"circle").foregroundColor(.mint)
                            DeviceRow(record:row,now:admin.now)
                        }
                    }.buttonStyle(.plain)
                }
                if more {Button("Xem thêm"){Task {await load(true)}}}
            } header:{Text("Thiết bị · Tối đa 100 máy mỗi lần")}
        }.adminCanvas().disabled(busy).task{await load(false)}
        .alert("Xác nhận thay đổi cho \(ids.count) máy?",isPresented:$confirm) {
            Button("Hủy",role:.cancel){}
            Button("Áp dụng",role:.destructive){Task {await commit()}}
        } message:{Text(explanation)}
    }
    private func load(_ append:Bool) async {
        guard !busy else{return}
        busy=true
        defer {busy=false}
        if !append {ids=[];rows=[];more=false}
        do {
            let page:RecordPage=try await admin.api("list",["skip":rows.count,"group":cohort,"term":InstallationID.parse(filter) ?? filter])
            let known=Set(rows.map(\.id))
            rows+=page.devices.filter{!known.contains($0.id)}
            more=page.more
        } catch {message=error.localizedDescription}
    }
    private func commit() async {
        guard !busy,!ids.isEmpty else{return}
        let devices:[[String:Any]]=selected.map{["id":$0.id,"revision":$0.revision]}
        busy=true
        do {
            let result:Receipt=try await admin.api("bulk",["items":devices,"operation":operation=="compensate" ? "extend":operation,"seconds":operation=="compensate" ? compensate*60:duration,"create":create,"quota":quota,"group":group])
            message="Đã cập nhật \(result.count) máy."
            admin.lastAction=message
            busy=false
            await load(false)
        } catch {message=error.localizedDescription;busy=false}
    }
}

private struct TicketPage:Decodable {
    struct Ticket:Decodable,Identifiable {
        let id,suffix,owner,cohort:String
        let stack:Int
        let issued,deadline,duration,quota,can_create,redeemed,revoked:Int
        func state(_ now:Int)->String {
            if revoked==1 {return "Đã thu hồi"}
            if redeemed>0 {return "Đã dùng"}
            return deadline<=now ? "Hết hạn":"Chưa dùng"
        }
    }
    let now:Int
    let items:[Ticket]
    let more:Bool
}
private struct IssuedTicket:Decodable {let code:String;let codes:[String]?}
@MainActor private struct CodeForm:View {
    @ObservedObject var admin:AdminSession
    @Binding var busy:Bool
    @State private var valid=86400
    @State private var duration=604800
    @State private var create=true
    @State private var quota=0
    @State private var latest=""
    @State private var quantity=1
    @State private var stack=false
    @State private var group=""
    @State private var ticketFilter=""
    @State private var error=""
    @State private var copied=false
    @State private var tickets:[TicketPage.Ticket]=[]
    @State private var more=false
    @State private var now=0
    @State private var revoke:TicketPage.Ticket?
    @State private var issue=false
    private func detail(_ item:TicketPage.Ticket)->String {
        let durationText=item.duration==0 ? "Vô thời hạn" : (item.duration%86400==0 ? String(item.duration/86400)+" ngày":String(item.duration/3600)+" giờ")
        let make=item.can_create==1 ? "Cho tạo":"Khóa tạo"
        let save=item.quota<0 ? "Tải vô hạn":"Tải "+String(item.quota)+" lượt"
        return [durationText,make,save].joined(separator:" · ")
    }
    private var options:some View {
            Section {
                Picker("Hạn nhập mã",selection:$valid){
                    Text("15 phút").tag(900)
                    Text("1 giờ").tag(3600)
                    Text("1 ngày").tag(86400)
                    Text("7 ngày").tag(604800)
                    Text("30 ngày").tag(2592000)
                }
                GrantOptions(duration:$duration,create:$create,quota:$quota,extend:false)
                Toggle("Cộng dồn ngày và lượt còn lại",isOn:$stack)
                TextField("Chỉ nhóm này · trống cho mọi máy",text:$group)
                GroupChoices(admin:admin,value:$group)
                Stepper("Số mã · "+String(quantity),value:$quantity,in:1...20)
                Button("Tạo mã dùng một lần"){issue=true}
                if busy {ProgressView()}
                if !error.isEmpty {Text(error).foregroundColor(.orange)}
            } footer:{
                Text("Mã cộng dồn dùng được khi gói có thời hạn còn hiệu lực. Hạn mức cộng dồn tối đa một triệu lượt. Mã không mở khóa máy bị cấm.")
            }
    }
    @ViewBuilder private var result:some View {
            if !latest.isEmpty {
                Section {
                    Text(latest).font(.body.monospaced()).textSelection(.enabled).privacySensitive()
                    Button(copied ? "Đã sao chép":"Sao chép mã") {
                        UIPasteboard.general.setItems([["public.utf8-plain-text":latest]],options:[.localOnly:true,.expirationDate:Date().addingTimeInterval(300)])
                        copied=true
                    }
                } header:{Text("Mã vừa tạo")} footer:{Text("Lưu mã trước khi thoát hoặc tạo mã mới. Sau đó chỉ xem được 6 ký tự cuối.")}
            }
    }
    private var issued:some View {
            Section("Mã đã tạo") {
                TextField("Tìm mã, trạng thái, nhóm hoặc ID",text:$ticketFilter)
                ForEach(tickets.filter{ticketFilter.isEmpty || ($0.suffix+" "+$0.state(now)+" "+$0.cohort+" "+$0.owner).localizedCaseInsensitiveContains(ticketFilter)}){ t in
                    VStack(alignment:.leading,spacing:6) {
                        HStack {
                            Text("•••• "+t.suffix).font(.headline.monospaced())
                            Spacer()
                            Text(t.state(now)).foregroundColor(.secondary)
                        }
                        Text("Hạn nhập · "+timeText(t.deadline))
                        Text(detail(t))
                        if t.stack==1 {Text("Cộng dồn").foregroundColor(Studio.mint)}
                        if !t.cohort.isEmpty {Text("Nhóm · "+t.cohort)}
                        if t.redeemed>0 {
                            Text(InstallationID.uuid(t.owner)).textSelection(.enabled)
                        } else if t.revoked==0 && t.deadline>now {
                            Button("Thu hồi mã",role:.destructive){revoke=t}.buttonStyle(.borderless)
                        }
                    }.font(.caption).padding(.vertical,4)
                }
                if more {Button("Xem thêm"){Task{await load(true)}}}
                Button("Làm mới"){Task {await load(false)}}
            }
    }
    var body:some View {
        Form {
            options
            result
            issued
        }.adminCanvas().disabled(busy).task {await load(false)}
        .alert("Tạo \(quantity) mã mới?",isPresented:$issue){
            Button("Hủy",role:.cancel){}
            Button("Tạo mã"){Task {await update(nil)}}
        } message:{Text("Hãy lưu mã vừa tạo trước khi tạo mã khác. Chỉ cung cấp mã cho người được phép sử dụng.")}
        .alert("Thu hồi mã chưa dùng?",isPresented:Binding(get:{revoke != nil},set:{if !$0 {revoke=nil}}),presenting:revoke){ item in
            Button("Hủy",role:.cancel){}
            Button("Thu hồi",role:.destructive){Task {await update(item)}}
        }
    }
    private func update(_ item:TicketPage.Ticket?) async {
        guard !busy else{return}
        busy=true;error=""
        do {
            if let item {
                let _:Receipt=try await admin.api("revoke",["id":item.id])
                latest=latest.components(separatedBy:"\n").filter{!$0.replacingOccurrences(of:"-",with:"").hasSuffix(item.suffix)}.joined(separator:"\n")
            } else {
                let new:IssuedTicket=try await admin.api("issue",["quantity":quantity,"stack":stack,"group":group,"valid":valid,"duration":duration,"create":create,"quota":quota])
                latest=(new.codes ?? [new.code]).joined(separator:"\n");copied=false
            }
            busy=false
            await load(false)
        } catch {self.error=error.localizedDescription;busy=false}
    }
    private func load(_ append:Bool) async {
        guard !busy else{return}
        busy=true;error=""
        defer {busy=false}
        do {
            let page:TicketPage=try await admin.api("codes",["skip":append ? tickets.count:0])
            now=page.now
            if !append {tickets=[]}
            let known=Set(tickets.map(\.id))
            tickets+=page.items.filter{!known.contains($0.id)}
            more=page.more
        } catch {self.error=error.localizedDescription}
    }
}

private struct BackupDevice:Codable {
    let id,nickname,cohort,mode:String
    let banned,expires,quota,used,can_create,creates,exports:Int
    let locks:[String]
    var valid:Bool {
        let names=AccessOptions.tabs+AccessOptions.presets+AccessOptions.features
        return InstallationID.parse(id)==id && id.utf8.count==20 &&
            ["full","preview","waiting","pending"].contains(mode) &&
            [banned,can_create].allSatisfy{[0,1].contains($0)} &&
            [nickname,cohort].allSatisfy{$0.unicodeScalars.count<=60 && $0.rangeOfCharacter(from:.controlCharacters)==nil} &&
            (0...4102444800).contains(expires) && (-1...1000000).contains(quota) &&
            [used,creates,exports].allSatisfy{(0...2147483647).contains($0)} &&
            Set(locks).count==locks.count && Set(locks).isSubset(of:Set(names.map{$0.0}))
    }
}
private struct BackupPage:Decodable {let items:[BackupDevice];let more:Bool;let now:Int}
private struct DeviceBackup:Codable {let format:Int;let now:Int;let items:[BackupDevice]}
private struct BackupDocument:FileDocument {
    static var readableContentTypes:[UTType]{[.json]}
    let data:Data
    init(data:Data){self.data=data}
    init(configuration:ReadConfiguration)throws {data=configuration.file.regularFileContents ?? Data()}
    func fileWrapper(configuration:WriteConfiguration)throws->FileWrapper {FileWrapper(regularFileWithContents:data)}
}
@MainActor private struct BackupForm:View {
    @ObservedObject var admin:AdminSession
    @Binding var busy:Bool
    @State private var data=Data()
    @State private var saving=false
    @State private var picking=false
    @State private var pending:DeviceBackup?
    @State private var message=""
    @State private var confirm=false
    private let limit=16*1024*1024
    var body:some View {
        Form {
            Section {
                Button {Task {await backup()}} label:{Label("Lưu danh sách vào Tệp",systemImage:"square.and.arrow.up")}
                Button {picking=true} label:{Label("Chọn bản sao JSON",systemImage:"folder")}
                if busy {ProgressView()}
                if !message.isEmpty {Text(message).font(.footnote)}
            } footer:{
                Text("Lưu UUID Infinity, tên, nhóm, quyền, hạn và lượt của tất cả thiết bị. Không chứa khóa, tin riêng, mã kích hoạt hay lịch sử. Hãy giữ tệp JSON ở nơi riêng tư.")
            }
            if let pending {
                Section {
                    LabeledContent("Ngày sao lưu",value:timeText(pending.now))
                    LabeledContent("Thiết bị",value:String(pending.items.count))
                    LabeledContent("Đang bị cấm",value:String(pending.items.filter{$0.banned==1}.count))
                    Button("Khôi phục thiết bị còn thiếu"){confirm=true}.disabled(pending.items.isEmpty)
                } footer:{Text("Chỉ thêm UUID chưa có trên máy chủ. Giữ nguyên mọi máy hiện có. Không tự gia hạn quyền đã hết hạn.")}
            }
        }.adminCanvas().disabled(busy)
        .fileExporter(isPresented:$saving,document:BackupDocument(data:data),contentType:.json,defaultFilename:"Infinity-Devices-"+String(Int(Date().timeIntervalSince1970))+".json"){result in
            switch result {case .success:message="Đã lưu bản sao.";case .failure(let err):message=err.localizedDescription}
            data=Data()
        }
        .fileImporter(isPresented:$picking,allowedContentTypes:[.json]){ result in
            pending=nil
            do {
                let url=try result.get()
                let scoped=url.startAccessingSecurityScopedResource()
                defer {if scoped {url.stopAccessingSecurityScopedResource()}}
                let file=try FileHandle(forReadingFrom:url)
                defer {try? file.close()}
                guard let input=try file.read(upToCount:limit+1),input.count<=limit else {throw AccessFailure("Bản sao vượt 16 MiB.")}
                let snapshot=try JSONDecoder().decode(DeviceBackup.self,from:input)
                guard snapshot.format==132,snapshot.items.allSatisfy({$0.valid}),
                      Set(snapshot.items.map(\.id)).count==snapshot.items.count else {throw AccessFailure("Sai phiên bản hoặc dữ liệu thiết bị.")}
                pending=snapshot;message="Đã kiểm tra tệp. Chưa thay đổi máy chủ."
            } catch {message=error.localizedDescription}
        }
        .alert("Khôi phục các UUID còn thiếu?",isPresented:$confirm){
            Button("Hủy",role:.cancel){}
            Button("Khôi phục"){Task {await restore()}}
        } message:{Text("Chỉ dùng tệp do bạn lưu. Các UUID đã xóa có thể nhận lại quyền từ bản sao.")}
    }
    private func backup() async {
        guard !busy else{return}
        busy=true;pending=nil;message=""
        defer {busy=false}
        do {
            var all=[BackupDevice]()
            var timestamp=0
            while true {
                let page:BackupPage=try await admin.api("backup",["after":all.last?.id ?? ""])
                if timestamp==0 {timestamp=page.now}
                all+=page.items
                if !page.more {break}
                guard !page.items.isEmpty,all.count<=100000 else {throw AccessFailure("Danh sách vượt giới hạn.")}
            }
            let encoded=try JSONEncoder().encode(DeviceBackup(format:132,now:timestamp,items:all))
            guard encoded.count<=limit else {throw AccessFailure("Bản sao vượt 16 MiB.")}
            data=encoded;saving=true
        } catch {message=error.localizedDescription}
    }
    private func restore() async {
        guard !busy,let input=pending else{return}
        var total=0
        busy=true
        defer {busy=false}
        do {
            for i in stride(from:0,to:input.items.count,by:50) {
                let batch=Array(input.items.dropFirst(i).prefix(50))
                let records=try JSONSerialization.jsonObject(with:JSONEncoder().encode(batch))
                let receipt:Receipt=try await admin.api("restore",["format":132,"items":records])
                total+=receipt.count
                message="Đã thêm \(total) máy…"
            }
            pending=nil
            message="Thêm \(total) máy. Giữ nguyên \(input.items.count-total) máy đã có."
            admin.lastAction=message
        } catch {message="Đã xác nhận \(total) máy. Có thể thử lại. "+error.localizedDescription}
    }
}
