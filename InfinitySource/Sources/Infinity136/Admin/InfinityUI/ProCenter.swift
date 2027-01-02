import SwiftUI

struct ProPage:Identifiable,Equatable {
    let id,title,hint,icon:String
    let color:Color
    var record:DeviceRecord?
    static func ==(a:Self,b:Self)->Bool {a.id==b.id}
    init(_ id:String,_ title:String,_ hint:String,_ icon:String,_ color:Color=Studio.mint,_ r:DeviceRecord?=nil){
        self.id=id;self.title=title;self.hint=hint;self.icon=icon;self.color=color;record=r
    }
    static func device(_ r:DeviceRecord)->Self {Self("device","Hồ sơ thiết bị","","iphone",Studio.sky,r)}
    static let security=Self("security","Bảo mật","Xác thực hai bước, phiên và khóa","lock.shield.fill",Studio.gold)
    static let design=Self("design","Giao diện Infinity","Thẻ, mẫu, trang chủ và nhóm Beta","square.grid.2x2.fill",Studio.sky)
    static let appearance=Self("appearance","Giao diện Admin","Nền video, kính và thứ tự Tổng quan","paintbrush.fill",Studio.iris)
    static let analytics=Self("analytics","Báo cáo","Thiết bị, doanh thu, gia hạn và lỗi","chart.bar.fill",Studio.sky)
    static let trash=Self("trash","Thùng rác","Khôi phục hồ sơ trong 30 ngày","trash",Studio.gold)
    static let order=Self("order","Đơn hàng","Thanh toán và biên nhận PDF","bag.fill")
    static let coupon=Self("coupon","Mã giảm giá","Chiết khấu theo phần trăm","percent",Studio.iris)
    static let dealer=Self("dealer","Đại lý","Danh bạ và ghi chú đối tác","person.2.fill",Studio.sky)
    static let debt=Self("debt","Công nợ","Khoản phải thu và đã tất toán","banknote.fill",Studio.gold)
    static let plan=Self("plan","Bảng giá VIP","Giá và kỳ hạn tham khảo khi lên đơn","crown.fill")
    static let news=Self("news","Bảng tin","Ảnh, liên kết và tin theo nhóm","newspaper.fill")
    static let poll=Self("poll","Khảo sát","Mỗi máy có một phiếu","chart.pie.fill",Studio.iris)
    static let support=Self("support","Hỗ trợ","Tiếp nhận, trả lời và đánh dấu đã xử lý","bubble.left.fill",Studio.sky)
    static let template=Self("template","Mẫu thông báo","Lưu nội dung để dùng lại","text.bubble.fill",Studio.gold)
    static let task=Self("task","Việc cần làm","Theo dõi hạn xử lý và hoàn thành","checkmark.circle.fill",Studio.iris)
    static let search=Self("search","Tìm toàn bộ","Thiết bị, đơn hàng, tin và tệp","magnifyingglass")
    static let kinds=[order,coupon,dealer,debt,plan,news,poll,support,template,task]
}
@MainActor struct ProCenter:View {
    @ObservedObject var admin:AdminSession
    let page:ProPage
    @Environment(\.dismiss) private var dismiss
    var body:some View {
        NavigationStack {
            Group {
                switch page.id {
                case "security":SecurityPanel(admin:admin)
                case "design":DesignPanel(admin:admin)
                case "appearance":AppearancePanel()
                case "analytics":AnalyticsPanel(admin:admin)
                case "trash":TrashPanel(admin:admin)
                case "device":if let d=page.record {ProfilePanel(admin:admin,initial:d)}
                default:JournalPanel(admin:admin,page:page)
                }
            }.navigationTitle(page.title).navigationBarTitleDisplayMode(.inline)
                .toolbar {ToolbarItem(placement:.confirmationAction){Button("Xong"){dismiss()}}}
        }
    }
}

struct PreviewState:Decodable {
    let device:DeviceRecord
    let minimum,quota:Int
    let canCreate:Bool
    let state,reason:String
    let locks:[String]
    let ui:StudioData?
}
@MainActor struct ProfilePanel:View {
    @ObservedObject var admin:AdminSession
    let initial:DeviceRecord
    @State private var view:PreviewState?
    @State private var other:DeviceRecord?
    @State private var target=""
    @State private var tags=""
    @State private var memo=""
    @State private var hours=""
    @State private var problem=""
    @State private var confirm=""
    @State private var beta=false
    @State private var star=false
    @State private var busy=false
    @State private var amount=10
    @State private var days=30
    var body:some View {
        Form {
            if busy {ProgressView()}
            if !problem.isEmpty {Text(problem).foregroundColor(Studio.gold)}
            if let v=view {
                let d=v.device
                Section(d.nickname.isEmpty ? d.id:d.nickname){
                    ShareLink(item:[d.uuid,d.nickname,d.cohort,d.end,d.limit].joined(separator:"\n")){Label("Chia sẻ tóm tắt quyền",systemImage:"square.and.arrow.up")}
                    Text(d.uuid).textSelection(.enabled).font(.footnote.monospaced())
                    Toggle("Ghim lên đầu",isOn:$star)
                    Toggle("Nhận giao diện Beta",isOn:$beta)
                    TextField("Thẻ, phân cách bằng dấu phẩy",text:$tags)
                    TextField("Ghi chú nội bộ",text:$memo,axis:.vertical)
                    TextField("Giờ mở · 08:00-22:00",text:$hours)
                    Text("Giờ Việt Nam, hỗ trợ qua đêm. Để trống để mở cả ngày.").font(.caption)
                    Button("Lưu hồ sơ"){confirm="profile"}
                }
                preview(v)
                if d.mode=="full" {
                    Section("Gói hiện tại · "+d.end) {
                        Text(d.limit)
                        if d.quota>=0 {
                            TextField("Lượt cộng",value:$amount,format:.number).keyboardType(.numberPad)
                            Button("Cộng \(amount) lượt, giữ lượt đã dùng"){confirm="credit"}.disabled(amount<1)
                        }
                        Picker("Đổi thời hạn",selection:$days){ForEach([7,30,90],id:\.self){Text("\($0) ngày").tag($0)}}
                        Button("Tính lại từ hôm nay"){confirm="convert"}
                    }
                }
                comparison(d)
            }
        }.adminCanvas().disabled(busy).task {await run("preview")}
        .alert("Áp dụng thay đổi?",isPresented:Binding(get:{!confirm.isEmpty},set:{if !$0 {confirm=""}}),presenting:confirm){op in
            Button("Hủy",role:.cancel){}
            Button("Áp dụng"){Task {await run(op)}}
        } message:{op in Text(op=="copy" ? "Thay quyền, hạn, khóa và tổng số lượt bằng máy nguồn. Giữ lượt đã dùng, lịch, nhóm, ghi chú và lệnh cấm.":op=="convert" ? "Ghi đè hạn cũ, kể cả gói vĩnh viễn.":"Lưu vào "+initial.uuid)}
    }
    private func preview(_ v:PreviewState)->some View {
        Section("Xem trước quyền người dùng"){
            if v.device.build<v.minimum {Text("Cần nâng cấp lên bản \(v.minimum)").foregroundColor(.orange)}
            if let layout=v.ui {
                if !layout.headline.isEmpty {Text(layout.headline).bold()}
                if !layout.banner.isEmpty {Text(layout.banner)}
                ForEach(layout.order.filter{!layout.hidden.contains($0)},id:\.self){key in
                    Label(layout.name(key,AccessOptions.tabs.first{$0.0==key}?.1 ?? key),systemImage:v.locks.contains(key) ? "lock":"checkmark.circle")
                }
            }
            if !v.reason.isEmpty {Text(v.reason).foregroundColor(Studio.gold)}
            LabeledContent("Tạo tệp",value:v.canCreate ? "Mở":"Khóa")
            let valid=v.state=="active" && (v.quota<0 || v.device.used<v.quota)
            LabeledContent("Tải tệp",value:valid ? "Mở":"Khóa")
            if !v.locks.isEmpty {Text("Đã khóa · "+v.locks.joined(separator:", ")).font(.footnote)}
        }
    }
    private func comparison(_ d:DeviceRecord)->some View {
        Section("Đối chiếu và sao chép"){
            TextField("UUID máy nguồn",text:$target).onChange(of:target){_ in other=nil}
            Menu("Chọn từ danh sách"){ForEach(admin.records.filter{$0.id != d.id}){r in
                Button(r.nickname.isEmpty ? r.id:r.nickname){target=r.uuid}
            }}
            Button("So sánh"){Task {await run("compare")}}
            if let o=other {
                Text("Máy đích → Máy nguồn").font(.caption)
                Text(d.status(at:admin.now)+" → "+o.status(at:admin.now))
                Text(d.end+" → "+o.end)
                Text(d.limit+" → "+o.limit)
                Text("Khóa khác nhau · "+Set(d.locks).symmetricDifference(o.locks).sorted().joined(separator:", "))
                Button("Chép từ "+o.id+" vào máy này"){confirm="copy"}.disabled(o.banned==1 || o.mode=="pending")
            }
        }
    }
    private func run(_ op:String) async {
        guard !busy else{return}
        busy=true;problem=""
        defer {busy=false}
        do {
            if op=="compare" {
                guard let key=InstallationID.parse(target),key != initial.id else {throw AccessFailure("Chọn UUID khác máy đích.")}
                let record:RecordResult=try await admin.api("find",["id":key])
                guard let found=record.device else {throw AccessFailure("Không có máy này.")}
                other=found;return
            }
            if op != "preview",let v=view {
                var args:[String:Any]=["id":initial.id,"revision":v.device.revision,"tags":tags,"memo":memo,"hours":hours,"star":star,"beta":beta,"amount":amount,"days":days]
                if let o=other {args["source"]=o.id;args["sourceRevision"]=o.revision}
                let _:RecordResult=try await admin.api(op,args)
                problem="Đã lưu."
            }
            let fresh:PreviewState=try await admin.api("preview",["id":initial.id])
            view=fresh
            let r=fresh.device
            tags=r.tags;memo=r.memo;hours=r.hours;beta=r.beta==1;star=r.star==1
        } catch {problem=error.localizedDescription}
    }
}
private struct DeletedPage:Decodable {
    struct Item:Identifiable,Decodable {let id,nickname:String;let removed:Int}
    let items:[Item]
}
@MainActor struct TrashPanel:View {
    @ObservedObject var admin:AdminSession
    @State private var list=[DeletedPage.Item]()
    @State private var selected:DeletedPage.Item?
    @State private var warning=""
    var body:some View {
        List {
            Text("Chỉ khôi phục hồ sơ, quyền và số lượt. Không ghi đè ID đã đăng ký lại.").font(.footnote)
            if !warning.isEmpty {Text(warning).foregroundColor(.orange)}
            ForEach(list){r in
                Button {selected=r} label:{
                    VStack(alignment:.leading){
                        Text(r.nickname.isEmpty ? r.id:r.nickname)
                        Text(r.id+" · Đến "+Date(timeIntervalSince1970:Double(r.removed+2592000)).formatted()).font(.caption).foregroundColor(.secondary)
                    }
                }
            }
            if list.isEmpty {Text("Thùng rác trống.")}
        }.adminCanvas().task{await load()}
        .confirmationDialog("Chọn thao tác",isPresented:Binding(get:{selected != nil},set:{if !$0 {selected=nil}}),presenting:selected){r in
            Button("Khôi phục"){Task {await load(r,"recover")}}
            Button("Xóa vĩnh viễn",role:.destructive){Task {await load(r,"purge")}}
        }
    }
    private func load(_ r:DeletedPage.Item?=nil,_ op:String="") async {
        do {
            if let r {let _:Receipt=try await admin.api(op,["id":r.id,"removed":r.removed])}
            let page:DeletedPage=try await admin.api("trash")
            list=page.items;warning=""
        } catch {warning=error.localizedDescription}
    }
}
