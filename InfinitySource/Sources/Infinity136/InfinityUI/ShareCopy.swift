import SwiftUI

@MainActor struct InspectCopy:View {
    let sample:FileSample
    var features:[String]=[]
    @Environment(\.dismiss) private var dismiss
    @EnvironmentObject private var store:StorageManager
    @ObservedObject private var access=DeviceAccess.shared
    @State private var notice=""
    @State private var confirm=false
    @State private var sending=false
    @State private var sent=false
    @State private var pass=""
    @State private var hits=0
    @State private var days=7
    @State private var progress=0.0
    @State private var shared:URL?
    var body:some View {
        NavigationStack {
            List {
                Section {
                    Button {
                        Task {
                            sending=true
                            defer {sending=false}
                            do {
                                try await access.authorizeExport(features:features)
                                shared=try store.createTempShareURL(data:sample.bytes,fileName:sample.name)
                            } catch {access.metric("fileError");notice=error.localizedDescription}
                        }
                    } label:{Label("Chia sẻ qua iOS",systemImage:"square.and.arrow.up")}
                        .disabled(sending || !sample.safeName || !access.canDownload)
                    SecureField("Mật khẩu tùy chọn · từ 8 ký tự",text:$pass)
                    Stepper("Giữ bản sao "+String(days)+" ngày",value:$days,in:1...7)
                    Stepper(hits==0 ? "Không giới hạn lượt mở":"Tối đa "+String(hits)+" lượt mở",value:$hits,in:0...100)
                    Button {confirm=true} label:{
                        Label(sent ? "Đã gửi cho Admin":"Gửi bản sao cho Admin",systemImage:sent ? "checkmark.circle":"paperplane")
                    }.disabled(sent || sending || !eligible)
                    if sending {ProgressView(value:progress)}
                    if !notice.isEmpty {Text(notice).font(.footnote).foregroundColor(.mint)}
                } footer:{
                    Text("Mỗi lần duyệt chia sẻ tính một lượt xuất. Gửi Admin cần máy được cấp quyền riêng, mở Thư viện và tệp tối đa 50 MiB. Gửi mật khẩu riêng cho Admin nếu có. Có thể gỡ bản sao trong UUID Infinity.")
                }
                FileFacts(file:sample)
            }.navigationTitle("Tệp đã tạo").navigationBarTitleDisplayMode(.inline)
                .toolbar {ToolbarItem(placement:.confirmationAction){Button("Đóng"){dismiss()}.disabled(sending)}}
                .sheet(isPresented:Binding(get:{shared != nil},set:{if !$0 {shared=nil}})){
                    if let url=shared {ActivityShareSheet(items:[url])}
                }
                .alert("Chia sẻ bản sao với Admin?",isPresented:$confirm){
                    Button("Hủy",role:.cancel){}
                    Button("Gửi một tệp"){upload()}
                } message:{
                    Text(verbatim:sample.name+" · "+String(sample.bytes.count)+" byte\nAdmin sẽ thấy UUID và có thể tải, chia sẻ lại bản sao trong thời gian bạn đã chọn. Tính 1 lượt xuất. Tệp nguồn và tệp khác không được gửi.")
                }
        }.interactiveDismissDisabled(sending)
    }
    private var eligible:Bool {
        sample.safeName && (pass.isEmpty || pass.count>=8) && sample.bytes.count<=50*1048576 && sample.bytes.count>0 && access.canDownload &&
        access.state?.inherited==false && access.allows("history")
    }
    private func upload(){
        guard eligible,!sent,!sending else{return}
        sending=true
        Task {
            defer {sending=false}
            do {
                progress=0
                try await access.sendCopy(sample,features:features,pass:pass,hits:hits,days:days){progress=$0}
                pass=""
                sent=true
                notice="Đã gửi bản sao. Mở UUID Infinity để xem hoặc gỡ."
            } catch {access.metric("fileError");notice=error.localizedDescription}
        }
    }
}

@MainActor struct SentCopies:View {
    @ObservedObject var access:DeviceAccess
    @State private var show=false
    @State private var items=[SharedCopy]()
    @State private var error=""
    @State private var busy=false
    @State private var remove:SharedCopy?
    var body:some View {
        Button {show=true} label:{
            Label("Tệp đã chia sẻ với Admin",systemImage:"paperplane").frame(minHeight:40)
        }.sheet(isPresented:$show){
            NavigationStack {
                List {
                    if !error.isEmpty {Text(error).foregroundColor(.orange)}
                    if busy {ProgressView()}
                    if !busy && items.isEmpty {Text("Không có bản sao đang chia sẻ.")}
                    ForEach(items) {file in
                        VStack(alignment:.leading,spacing:6) {
                            Text(verbatim:file.name).bold()
                            Text(file.size+" · Đến "+file.until).font(.footnote).foregroundColor(.secondary)
                            Button("Gỡ chia sẻ",role:.destructive){remove=file}
                        }
                    }
                }.disabled(busy).task {await load()}.refreshable{await load()}
                    .navigationTitle("Tệp đã chia sẻ").navigationBarTitleDisplayMode(.inline)
                    .toolbar{ToolbarItem(placement:.confirmationAction){Button("Xong"){show=false}}}
                    .alert("Gỡ bản sao khỏi máy chủ?",isPresented:Binding(get:{remove != nil},set:{if !$0 {remove=nil}}),presenting:remove){f in
                        Button("Hủy",role:.cancel){}
                        Button("Gỡ",role:.destructive){Task {await load(f.seq)}}
                    } message:{_ in Text("Bản Admin đã tải trước đó vẫn còn.")}
            }
        }
    }
    private func load(_ delete:Int?=nil) async {
        guard !busy else{return}
        busy=true;error=""
        defer{busy=false}
        do {items=try await access.sentCopies(removing:delete)}
        catch {self.error=error.localizedDescription}
    }
}
