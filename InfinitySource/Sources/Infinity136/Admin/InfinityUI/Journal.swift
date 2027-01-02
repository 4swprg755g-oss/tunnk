import SwiftUI

@MainActor struct JournalPanel:View {
    @ObservedObject var admin:AdminSession
    let page:ProPage
    @State private var items=[JournalEntry]()
    @State private var matches=[DeviceRecord]()
    @State private var files=[SharedCopy]()
    @State private var busy=false
    @State private var create=false
    @State private var confirm=false
    @State private var openOnly=false
    @State private var q=""
    @State private var title=""
    @State private var detail=""
    @State private var owner=""
    @State private var amount=""
    @State private var extra=""
    @State private var url=""
    @State private var warning=""
    @State private var days=0
    @State private var closing:JournalEntry?
    @State private var mail:MailDraft?
    @State private var receipt:URL?
    private var kind:String {page.id}
    private var publicItem:Bool {page == .news || page == .poll}
    private var financial:Bool {[ProPage.order,.plan,.coupon,.debt].contains(page)}
    var body:some View {
        List {
            Section {
                TextField("Tìm kiếm",text:$q).onSubmit {Task {await load()}}
                Button("Tìm"){Task {await load()}}
                Toggle("Chỉ hiện mục đang mở",isOn:$openOnly)
                if busy {ProgressView()}
                if !warning.isEmpty {Text(warning).foregroundColor(.orange)}
                if let receipt {ShareLink(item:receipt){Label("Chia sẻ biên nhận PDF",systemImage:"square.and.arrow.up")}}
            }
            if page == .search {results}
            else if page != .support {editor}
            if items.isEmpty && !busy {Text("Chưa có dữ liệu.")}
            ForEach(items.filter{!openOnly || $0.closed==0}){e in entry(e)}
            if !items.isEmpty && items.count%100==0 {Button("Xem thêm"){Task {await load(true)}}}
        }.adminCanvas().disabled(busy).task {await load()}.refreshable {await load()}
            .sheet(item:$mail){MailComposer(admin:admin,draft:$0)}
            .alert(publicItem ? "Đăng cho người dùng?":"Lưu mục mới?",isPresented:$confirm){
                Button("Hủy",role:.cancel){}
                Button("Xác nhận"){Task {await save()}}
            } message:{Text(title+"\n"+detail)}
            .alert("Đổi trạng thái?",isPresented:Binding(get:{closing != nil},set:{if !$0 {closing=nil}}),presenting:closing){e in
                Button("Hủy",role:.cancel){}
                Button(closeText(e)){Task {await save(e)}}
            } message:{e in Text(e.title)}
    }
    private var pages:[ProPage] {
        let candidates:[ProPage]=ProPage.kinds+[.analytics,.security,.appearance,.design,.trash]
        return candidates.filter{q.isEmpty || ($0.title+" "+$0.hint).localizedCaseInsensitiveContains(q)}
    }
    private var results:some View {
        Group {
            Section("Thiết bị"){
                ForEach(matches){r in
                    NavigationLink(destination:ProfilePanel(admin:admin,initial:r)){Text(r.displayName)}
                }
            }
            Section("Tệp gửi Admin"){
                ForEach(files){r in Text(r.name+" · "+r.size)}
            }
            Section("Chức năng"){
                ForEach(pages){p in
                    NavigationLink(destination:AnyView(ProCenter(admin:admin,page:p))){Text(p.title)}
                }
            }
        }
    }
    private var editor:some View {
        DisclosureGroup("Thêm "+page.title.lowercased(),isExpanded:$create){
            TextField(page == .coupon ? "Mã giảm giá":"Tên hoặc tiêu đề",text:$title)
            if publicItem {
                TextField("Nhóm · để trống cho mọi máy đã đăng ký",text:$owner)
                GroupChoices(admin:admin,value:$owner)
                TextField("Liên kết nút HTTPS",text:$url).keyboardType(.URL).textInputAutocapitalization(.never)
                TextField("Ảnh HTTPS",text:$extra).keyboardType(.URL).textInputAutocapitalization(.never)
            } else {TextField("Khách hàng, đại lý hoặc ID",text:$owner)}
            if financial {
                TextField(page == .coupon ? "Giảm từ 1 đến 100%":"Số tiền VND",text:$amount).keyboardType(.numberPad)
                if page == .order {TextField("Mã giảm giá nếu có",text:$extra).textInputAutocapitalization(.never)}
            }
            TextField("Nội dung",text:$detail,axis:.vertical).lineLimit(2...6)
            Stepper(days==0 ? "Không có hạn":"Hạn \(days) ngày",value:$days,in:0...3650)
            Button(publicItem ? "Xem trước và đăng":"Lưu"){confirm=true}
                .disabled(title.isEmpty || (financial && Int(amount)==nil))
        }
    }
    private func closeText(_ e:JournalEntry)->String {
        if e.closed==1 {return "Mở lại"}
        switch e.kind {
        case "order":return "Đánh dấu đã thanh toán"
        case "debt":return "Đã thu đủ"
        case "task","support":return "Đã xử lý"
        default:return "Đóng mục này"
        }
    }
    private func entry(_ e:JournalEntry)->some View {
        Section {
            Text(verbatim:e.title).font(.headline)
            if !e.owner.isEmpty {Text(e.owner).textSelection(.enabled).foregroundColor(Studio.sky)}
            if !e.detail.isEmpty {Text(verbatim:e.detail).textSelection(.enabled)}
            if e.amount>0 {Text(e.amount.formatted()+(e.kind=="coupon" ? "%":" đ")).monospacedDigit()}
            if !e.extra.isEmpty {Text(e.extra).font(.caption).textSelection(.enabled)}
            if let link=e.link {Link(link.host ?? e.url,destination:link)}
            if e.deadline>0 {Text("Đến "+Date(timeIntervalSince1970:Double(e.deadline)).formatted()).font(.footnote)}
            if e.kind=="poll" {Text("Đồng ý \(e.yes) · Không đồng ý \(e.no)")}
            Group {
            if e.kind=="support" {Button("Trả lời riêng"){Task {await reply(e)}}}
            if e.kind=="order" && e.closed==1 {
                Button("Tạo biên nhận PDF"){
                    do {
                        receipt=try Documents.pdf("Biên nhận • IN-\(e.id)",[e.date,e.owner,e.title,e.detail,"Đã thanh toán "+e.amount.formatted()+" VND","Chứng từ nội bộ"])
                    } catch {warning=error.localizedDescription}
                }
            }
            if e.kind=="template" {Button("Soạn tin chung từ mẫu"){mail=MailDraft(device:nil,initial:e.detail)}}
            if e.kind != "support" && page != .search {Button("Nhân bản thành nháp"){
                title=e.title;owner=e.owner;detail=e.detail;url=e.url;extra=e.kind=="order" ? "":e.extra;amount=String(e.amount);create=true
            }}
            Button(closeText(e)){closing=e}
            }
        } header:{Text((ProPage.kinds.first{$0.id==e.kind}?.title ?? e.kind)+" · "+e.date+(e.closed==1 ? " · Đã đóng":""))}
    }
    private func reply(_ e:JournalEntry) async {
        do {
            let record:RecordResult=try await admin.api("find",["id":e.owner])
            guard let r=record.device else {throw AccessFailure("Máy đã bị gỡ.")}
            mail=MailDraft(device:r)
        } catch {warning=error.localizedDescription}
    }
    private func save(_ row:JournalEntry?=nil) async {
        guard !busy else{return}
        busy=true
        do {
            if let row {
                let _:SharedReceipt=try await admin.api("close",["seq":row.id,"closed":row.closed==0])
            } else {
                let args:[String:Any]=["kind":kind,"title":title,"detail":detail,"owner":owner,"amount":Int(amount) ?? 0,"url":url,"days":days,"extra":extra]
                let _:SharedReceipt=try await admin.api("entry",args)
                title="";detail="";owner="";amount="";url="";extra="";days=0;create=false
            }
            q="";busy=false
            await load()
        } catch {busy=false;warning=error.localizedDescription}
    }
    private func load(_ append:Bool=false) async {
        guard !busy else{return}
        busy=true;warning=""
        defer {busy=false}
        do {
            var args:[String:Any]=["kind":page == .search ? "":kind,"q":InstallationID.parse(q) ?? q]
            if append,let last=items.last {args["before"]=last.seq}
            let list:JournalPage=try await admin.api("entries",args)
            items=(append ? items:[])+list.items
            if page == .search {
                let d:RecordPage=try await admin.api("list",["term":InstallationID.parse(q) ?? q])
                matches=d.devices
                let f:SharedPage=try await admin.api("shared",["q":q])
                files=f.items
            }
        } catch {warning=error.localizedDescription}
    }
}
enum Documents {
    static func file(_ name:String,_ data:Data)throws->URL {
        let folder=FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString)
        try FileManager.default.createDirectory(at:folder,withIntermediateDirectories:true)
        let u=folder.appendingPathComponent(name)
        try data.write(to:u,options:[.atomic,.completeFileProtection])
        return u
    }
    static func pdf(_ title:String,_ rows:[String])throws->URL {
        let canvas=UIGraphicsPDFRenderer(bounds:CGRect(x:0,y:0,width:595,height:842))
        let data=canvas.pdfData{ctx in
            var y:CGFloat=900
            for text in rows {
                let attrs:[NSAttributedString.Key:Any]=[.font:UIFont.systemFont(ofSize:12),.foregroundColor:UIColor.black]
                let h=min(CGFloat(680),ceil((text as NSString).boundingRect(with:CGSize(width:500,height:700),options:.usesLineFragmentOrigin,attributes:attrs,context:nil).height)+12)
                if y+h>800 {
                    ctx.beginPage()
                    (title as NSString).draw(at:CGPoint(x:44,y:50),withAttributes:[.font:UIFont.boldSystemFont(ofSize:21),.foregroundColor:UIColor.black])
                    y=105
                }
                (text as NSString).draw(in:CGRect(x:44,y:y,width:500,height:h),withAttributes:attrs)
                y+=h
            }
        }
        return try file("Infinity.pdf",data)
    }
}
private struct Analytics:Decodable {
    struct Item:Decodable {let build,total:Int;let kind:String}
    let fresh,users,repeaters,debt,sales:Int
    let items:[Item]
    var rate:String {users==0 ? "Chưa có mã dùng":String(format:"%.1f%%",Double(repeaters)*100/Double(users))}
}
@MainActor struct AnalyticsPanel:View {
    @ObservedObject var admin:AdminSession
    @State private var result:Analytics?
    @State private var share:URL?
    @State private var warning=""
    var body:some View {
        List {
            if !warning.isEmpty {Text(warning).foregroundColor(.orange)}
            if let a=result {
                Section("Chỉ số"){
                    LabeledContent("Máy mới · 30 ngày",value:String(a.fresh))
                    LabeledContent("Dùng mã lần nữa",value:a.rate)
                    LabeledContent("Đơn đã thu",value:a.sales.formatted()+" đ")
                    LabeledContent("Chưa thu",value:a.debt.formatted()+" đ")
                    Text("Tỷ lệ tính trên số máy từng dùng mã. Máy mới tính từ lần ghi nhận đầu tiên của dịch vụ 135.").font(.caption)
                }
                Section("Thống kê tự nguyện · 30 ngày"){
                    ForEach(a.items.indices,id:\.self){i in
                        let item=a.items[i]
                        LabeledContent("v\(item.build) · "+item.kind,value:String(item.total))
                    }
                    if a.items.isEmpty {Text("Chưa nhận dữ liệu.")}
                }
                Section("Xuất báo cáo"){
                    Button("Tạo PDF"){report(a,"pdf")}
                    Button("Tạo CSV"){report(a,"csv")}
                    Button("Tạo bảng tính Excel XML"){report(a,"xml")}
                    if let share {ShareLink(item:share){Label("Lưu hoặc chia sẻ",systemImage:"square.and.arrow.up")}}
                }
            }
            if let report=admin.trends {UsageChart(report:report)}
        }.adminCanvas().task {
            do {result=try await admin.api("analytics")} catch {warning=error.localizedDescription}
        }
    }
    private func report(_ a:Analytics,_ format:String){
        let fixed=[["Chỉ số","Giá trị","Lượt xuất"],["Máy mới",String(a.fresh),""],["Dùng mã lần nữa",a.rate,""],["Đã thu",String(a.sales),""],["Công nợ",String(a.debt),""]]
        let series=((admin.trends?.days ?? [])+(admin.trends?.months ?? [])).map{[$0.key,String($0.creates),String($0.exports)]}
        let rows=fixed+a.items.map{["v\($0.build) "+$0.kind,String($0.total),""]}+[["Kỳ","Lượt tạo","Lượt xuất"]]+series
        do {
            if format=="pdf" {share=try Documents.pdf("Infinity · Báo cáo",rows.map{$0.joined(separator:"    ")});return}
            let text:String
            if format=="csv" {text="\u{feff}"+rows.map{$0.joined(separator:",")}.joined(separator:"\r\n")}
            else {
                let content=rows.map{row in "<Row>"+row.map{v in "<Cell><Data ss:Type=\"String\">"+v+"</Data></Cell>"}.joined()+"</Row>"}.joined()
                text="<?xml version=\"1.0\"?><?mso-application progid=\"Excel.Sheet\"?><Workbook xmlns=\"urn:schemas-microsoft-com:office:spreadsheet\" xmlns:ss=\"urn:schemas-microsoft-com:office:spreadsheet\"><Worksheet ss:Name=\"Infinity\"><Table>"+content+"</Table></Worksheet></Workbook>"
            }
            share=try Documents.file("Infinity."+format,Data(text.utf8))
        } catch {warning=error.localizedDescription}
    }
}
