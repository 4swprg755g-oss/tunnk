import SwiftUI

struct MailDraft:Identifiable {
    let id=UUID()
    let device:DeviceRecord?
    var group:AdminSummary.Cohort?=nil
    var initial:String=""
    var nonce:String {id.uuidString.replacingOccurrences(of:"-",with:"")}
    var name:String {group.map{"Nhóm · "+$0.cohort} ?? device?.displayName ?? "Tất cả thiết bị"}
}
private struct MailResult:Decodable {let seq:Int}
private struct MailPage:Decodable {
    struct Item:Decodable,Identifiable {
        let seq,sent,readers:Int
        let body:String
        let target,nickname,audience:String?
        let audience_size:Int?
        var id:Int {seq}
        var name:String {
            if let group=audience,!group.isEmpty {return "Nhóm · "+group}
            guard let target else{return "Tất cả thiết bị"}
            if let nickname,!nickname.isEmpty {return nickname+" · "+String(target.suffix(6))}
            return "Máy · "+String(target.suffix(6))
        }
        var receipt:String {
            if let n=audience_size,n>0 {return String(readers)+"/"+String(n)+" máy xác nhận"}
            if target==nil {return "\(readers) máy xác nhận"}
            return readers>0 ? "Đã xác nhận đọc":"Chưa xác nhận"
        }
    }
    let items:[Item]
    let more:Bool
}
@MainActor struct MailCenter:View {
    @ObservedObject var admin:AdminSession
    @Binding var draft:MailDraft?
    let refresh:Int
    @State private var query=""
    @State private var unread=false
    @State private var picking=false
    @State private var choosingGroup=false
    @State private var items=[MailPage.Item]()
    @State private var more=false
    @State private var loading=false
    @State private var warning=""
    @State private var remove:MailPage.Item?
    @State private var recipient:DeviceRecord?
    var body:some View {
        VStack(alignment:.leading,spacing:17) {
            VStack(spacing:0) {
                ActionLine(icon:"person.fill",tint:Studio.mint,title:"Gửi tin riêng",subtitle:"Tìm người nhận theo tên hoặc UUID"){picking=true}
                Divider()
                ActionLine(icon:"person.3.fill",tint:Studio.iris,title:"Gửi theo nhóm",subtitle:"Chọn một nhóm khách hàng"){choosingGroup=true}
                Divider()
                ActionLine(icon:"megaphone.fill",tint:Studio.sky,title:"Thông báo chung",subtitle:"Gồm cả máy chưa được cấp quyền"){draft=MailDraft(device:nil)}
            }.tile(14)
            HStack {
                Text("Đã gửi").font(.headline)
                Spacer()
                if loading {ProgressView()}
                Button {Task{await load()}} label:{Image(systemName:"arrow.clockwise").frame(width:42,height:42)}
                    .accessibilityLabel("Tải lại tin đã gửi").disabled(loading)
            }
            if !warning.isEmpty { Text(warning).foregroundColor(Studio.gold).font(.callout) }
            if !loading && warning.isEmpty && items.isEmpty {
                VStack(spacing:10) {
                    Image(systemName:"tray").font(.largeTitle).foregroundColor(Studio.sky)
                    Text("Chưa có tin đã gửi").font(.headline)
                    Text("Chọn người nhận ở trên để soạn tin.").font(.footnote).foregroundColor(Studio.sub)
                }.frame(maxWidth:.infinity).padding(.vertical,20).tile()
            }
            TextField("Tìm người nhận hoặc nội dung đã tải",text:$query).studioField()
            Toggle("Chưa có máy xác nhận",isOn:$unread)
            ForEach(filteredItems) {item in card(item)}
            if more {Button("Xem tin cũ hơn"){Task{await load(append:true)}}.disabled(loading)}
            Text("Hộp thư hiển thị tối đa 30 tin gần nhất. Số xác nhận chỉ tính máy đã đăng ký dùng Infinity 133 trở lên và bấm Đã đọc.")
                .font(.footnote).foregroundColor(Studio.sub)
        }
        .confirmationDialog("Gửi tin cho nhóm",isPresented:$choosingGroup,titleVisibility:.visible){
            ForEach(admin.summary?.groups ?? []) {group in
                Button(group.cohort+" · "+String(group.size)+" máy"){draft=MailDraft(device:nil,group:group)}
            }
            Button("Hủy",role:.cancel){}
        } message:{
            Text(admin.summary?.groups.isEmpty==false ? "Chỉ máy thuộc nhóm khi gửi mới nhận được tin.":"Chưa có nhóm. Mở Thiết bị, chọn Quản lý rồi đặt tên nhóm.")
        }
        .sheet(isPresented:$picking,onDismiss:{
            if let device=recipient {recipient=nil;draft=MailDraft(device:device)}
        }){ RecipientPicker(admin:admin,recipient:$recipient) }
        .task(id:refresh){if items.count<=30 {await load()} else {await load(keepPages:true)}}
        .alert("Thu hồi tin?",isPresented:Binding(get:{remove != nil},set:{if !$0 {remove=nil}}),presenting:remove){ item in
            Button("Hủy",role:.cancel){}
            Button("Thu hồi",role:.destructive){Task {await withdraw(item)}}
        } message:{item in
            Text("Tin gửi đến "+item.name+" sẽ biến mất khi máy kết nối lại. Người nhận có thể đã xem nội dung.")
        }
    }
    private var filteredItems:[MailPage.Item] {
        items.filter {e in
            let found=(e.name+" "+e.body).localizedCaseInsensitiveContains(query)
            return (query.isEmpty || found) && (!unread || e.readers==0)
        }
    }
    private func again(_ item:MailPage.Item) async {
        do {
            if let audience=item.audience,!audience.isEmpty {
                guard let g=admin.summary?.groups.first(where:{$0.cohort==audience}) else{throw AccessFailure("Nhóm không còn máy.")}
                draft=MailDraft(device:nil,group:g,initial:item.body)
            } else if let id=item.target {
                let r:RecordResult=try await admin.api("find",["id":id])
                guard let d=r.device else {throw AccessFailure("Máy đã bị xóa.")}
                draft=MailDraft(device:d,initial:item.body)
            } else {draft=MailDraft(device:nil,initial:item.body)}
        } catch {warning=error.localizedDescription}
    }
    private func card(_ item:MailPage.Item)->some View {
        VStack(alignment:.leading,spacing:12) {
            HStack(spacing:12) {
                StudioIcon(name:item.target==nil ? "megaphone.fill":"person.fill",tint:item.target==nil ? Studio.sky:Studio.mint)
                VStack(alignment:.leading,spacing:3) {
                    Text(verbatim:item.name).font(.subheadline.bold()).lineLimit(2)
                    Text(Date(timeIntervalSince1970:Double(item.sent)).formatted(date:.abbreviated,time:.standard))
                        .font(.caption).foregroundColor(Studio.sub)
                }
            }
            Text(verbatim:item.body).font(.callout).textSelection(.enabled).privacySensitive().fixedSize(horizontal:false,vertical:true)
            Divider()
            HStack {
                Label(item.receipt,systemImage:item.readers==0 ? "clock":"checkmark.circle.fill")
                    .foregroundColor(item.readers==0 ? Studio.sub:Studio.mint)
                Spacer()
                Button("Soạn lại"){Task {await again(item)}}
                Button("Thu hồi",role:.destructive){remove=item}.disabled(loading)
            }.font(.footnote.weight(.medium)).frame(minHeight:32)
        }.tile()
    }
    private func load(append:Bool=false,keepPages:Bool=false) async {
        guard !loading else{return}
        loading=true
        defer {loading=false}
        do {
            let args:[String:Any]=append ? ["before":items.last?.seq ?? 0]:[:]
            let page:MailPage=try await admin.api("sent",args)
            if keepPages && page.more && page.items.first?.seq==items.first?.seq {
                items=page.items+items.filter{$0.seq < (page.items.last?.seq ?? 0)}
            } else {
                if !append {items=[]}
                let ids=Set(items.map(\.id))
                items+=page.items.filter{!ids.contains($0.id)}
                more=page.more
            }
            warning=""
        } catch {if !Task.isCancelled {warning=error.localizedDescription}}
    }
    private func withdraw(_ item:MailPage.Item) async {
        guard !loading else{return}
        loading=true
        defer {loading=false}
        do {
            let reply:MailResult=try await admin.api("withdraw",["seq":item.seq])
            items.removeAll{$0.seq==reply.seq}
            admin.lastAction="Đã thu hồi tin gửi đến "+item.name
            warning=""
        } catch {warning=error.localizedDescription}
    }
}

@MainActor private struct RecipientPicker:View {
    @ObservedObject var admin:AdminSession
    @Binding var recipient:DeviceRecord?
    @Environment(\.dismiss) private var dismiss
    @State private var term=""
    @State private var records=[DeviceRecord]()
    @State private var warning=""
    @State private var more=false
    @State private var busy=false
    @State private var applied=""
    var body:some View {
        NavigationStack {
            List {
                HStack {
                    TextField("Tên, nhóm hoặc UUID",text:$term).autocorrectionDisabled().submitLabel(.search)
                        .onSubmit{Task{await load()}}
                    Button("Tìm"){Task{await load()}}.buttonStyle(.borderless)
                }
                if busy {ProgressView()}
                if !warning.isEmpty {Text(warning).foregroundColor(Studio.gold)}
                if !busy && records.isEmpty {Text("Không tìm thấy thiết bị.").foregroundColor(Studio.sub)}
                ForEach(records) {r in
                    Button {
                        recipient=r;dismiss()
                    } label:{
                        VStack(alignment:.leading,spacing:7) {
                            Text(verbatim:r.displayName).font(.headline)
                            Text(r.uuid).font(.caption.monospaced()).foregroundColor(Studio.sub)
                        }.padding(.vertical,6)
                    }.buttonStyle(.plain)
                }
                if more {Button("Xem thêm"){Task{await load(true)}}}
            }.adminCanvas().disabled(busy).navigationTitle("Chọn người nhận").navigationBarTitleDisplayMode(.inline)
                .toolbar {ToolbarItem(placement:.cancellationAction){Button("Hủy"){dismiss()}}}
                .task {await load()}
        }
    }
    private func load(_ append:Bool=false) async {
        guard !busy else{return}
        busy=true
        defer {busy=false}
        if !append {records=[];more=false;applied=InstallationID.parse(term) ?? term}
        do {
            let page:RecordPage=try await admin.api("list",["term":applied,"skip":records.count])
            let existing=Set(records.map(\.id))
            records+=page.devices.filter{!existing.contains($0.id)}
            more=page.more
            warning=""
        } catch {warning=error.localizedDescription}
    }
}

@MainActor struct MailComposer:View {
    @ObservedObject var admin:AdminSession
    let draft:MailDraft
    @Environment(\.dismiss) private var dismiss
    @State private var text=""
    @State private var error=""
    @State private var busy=false
    @State private var preview=false
    @State private var discard=false
    @State private var nonce=""
    @State private var attempted=""
    @FocusState private var typing:Bool
    private var trimmed:String {text.trimmingCharacters(in:.whitespacesAndNewlines)}
    private var count:Int {trimmed.unicodeScalars.count}
    private var global:Bool {draft.device==nil && draft.group==nil}
    private var subject:String {draft.group != nil ? "Tin theo nhóm" : (global ? "Thông báo chung":"Tin riêng từ Admin")}
    private var sendTitle:String {draft.group != nil ? "Gửi cho nhóm" : (global ? "Gửi cho tất cả":"Gửi tin riêng")}
    private var receiver:some View {
        HStack(spacing:12) {
            StudioIcon(name:global ? "megaphone.fill":"person.fill",tint:global ? Studio.sky:Studio.mint)
            VStack(alignment:.leading,spacing:4) {
                Text(verbatim:draft.name).font(.headline)
                if let r=draft.device {Text(r.uuid).font(.caption.monospaced()).foregroundColor(Studio.sub)}
                else if let g=draft.group {Text(String(g.size)+" máy trong nhóm khi gửi").font(.footnote).foregroundColor(Studio.iris)}
                else {Text("Hiện cả trên màn hình chờ").font(.footnote).foregroundColor(Studio.gold)}
            }
        }.tile()
    }
    private var compose:some View {
        VStack(alignment:.leading,spacing:12) {
            HStack {
                Text("Nội dung").font(.headline)
                Spacer()
                Text("\(count) / 800").monospacedDigit().font(.footnote)
                    .foregroundColor(count>800 ? .red:Studio.sub)
            }
            TextEditor(text:$text).scrollContentBackground(.hidden).frame(minHeight:164)
                .focused($typing).padding(7)
                .background(.black.opacity(0.18),in:RoundedRectangle(cornerRadius:13))
            Button("Xem trước"){typing=false;preview=true}
                .buttonStyle(StudioPrimary()).disabled(count==0 || count>800)
        }.tile()
    }
    private var confirmation:some View {
        VStack(alignment:.leading,spacing:16) {
            VStack(alignment:.leading,spacing:12) {
                Label(subject,systemImage:global ? "megaphone.fill":"envelope.fill")
                    .font(.headline).foregroundColor(Studio.mint)
                Text(verbatim:trimmed).fixedSize(horizontal:false,vertical:true).privacySensitive()
            }.tile(20)
            if !error.isEmpty {Text(error).foregroundColor(Studio.gold).font(.callout)}
            Button {Task {await send()}} label:{
                if busy {ProgressView()} else {Label(sendTitle,systemImage:"paperplane.fill")}
            }.buttonStyle(StudioPrimary())
            Button("Sửa nội dung"){preview=false}.frame(maxWidth:.infinity,minHeight:44)
        }
    }
    var body:some View {
        NavigationStack {
            ScrollView {
                VStack(alignment:.leading,spacing:18) {
                    receiver
                    if preview {confirmation} else {compose}
                    Text("Tin xuất hiện khi người nhận mở Infinity và có mạng. Dùng bản 134 để xem hộp thư và xác nhận đã đọc.")
                        .font(.footnote).foregroundColor(Studio.sub)
                }.padding(18).frame(maxWidth:600)
            }.scrollDismissesKeyboard(.interactively).background{StudioBackdrop()}
                .disabled(busy).interactiveDismissDisabled(busy || !text.isEmpty)
                .onAppear{if text.isEmpty {text=draft.initial}}
                .navigationTitle(preview ? "Xác nhận gửi":"Soạn thông báo").navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement:.cancellationAction) {
                        Button("Đóng"){if text.isEmpty {dismiss()} else {discard=true}}.disabled(busy)
                    }
                    ToolbarItem(placement:.keyboard){Button("Xong"){typing=false}}
                }
                .alert("Bỏ tin chưa gửi?",isPresented:$discard) {
                    Button("Giữ lại",role:.cancel){}
                    Button("Bỏ tin",role:.destructive){dismiss()}
                }
        }
    }
    private func send() async {
        guard !busy,preview,count>0,count<=800 else{return}
        if attempted != trimmed {
            nonce=attempted.isEmpty ? draft.nonce:UUID().uuidString.replacingOccurrences(of:"-",with:"")
            attempted=trimmed
        }
        busy=true;error=""
        defer {busy=false}
        var args:[String:Any]=["target":NSNull(),"text":trimmed,"nonce":nonce]
        if let device=draft.device {args["target"]=device.id;args["revision"]=device.revision}
        do {
            if let group=draft.group {args["group"]=group.cohort;args["size"]=group.size}
            let result:MailResult=try await admin.api(draft.group==nil ? "notify":"notify-group",args)
            guard result.seq>0 else {throw AccessFailure("Chưa nhận được xác nhận.")}
            admin.lastAction="Đã gửi · "+draft.name
            dismiss()
        } catch {self.error=error.localizedDescription}
    }
}
