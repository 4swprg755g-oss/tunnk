import SwiftUI

@MainActor struct SharedLibrary:View {
    @ObservedObject var admin:AdminSession
    @Environment(\.dismiss) private var dismiss
    private struct OverviewFiles:Decodable {let total,bytes,hits:Int}
    @State private var stats:OverviewFiles?
    @State private var query=""
    @State private var onlySecure=false
    @State private var own=false
    @State private var opening:SharedCopy?
    @State private var password=""
    @State private var progress=0.0
    @State private var incoming=[SharedCopy]()
    @State private var published=[ManagedText]()
    @State private var sample:FileSample?
    @State private var remove:SharedCopy?
    @State private var busy=false
    @State private var more=false
    @State private var error=""
    var body:some View {
        NavigationStack {
            List {
                Picker("Nguồn tệp",selection:$own) {
                    Text("Được chia sẻ").tag(false)
                    Text("Admin đã tạo").tag(true)
                }.pickerStyle(.segmented)
                if busy {ProgressView(value:progress)}
                if !error.isEmpty {Text(error).foregroundColor(Studio.gold)}
                if own {
                    Section {
                        if published.isEmpty && !busy {Text("Chưa có tệp đã phát hành.")}
                        ForEach(published) {file in
                            Button {sample=FileSample(name:file.name,bytes:Data(file.text.utf8))} label:{
                                Label(file.name,systemImage:"doc.text.fill")
                            }
                        }
                    } footer:{Text("Tạo và sửa các tệp này trong Quản lý chung → Kho dữ liệu.")}
                } else {
                    Section {
                        if incoming.isEmpty && !busy {Text("Chưa có tệp được chia sẻ.")}
                        if let stats {
                            Text("Toàn kho · \(stats.total) tệp · \(stats.hits) lượt mở · "+ByteCountFormatter.string(fromByteCount:Int64(stats.bytes),countStyle:.file)).font(.caption)
                        }
                        TextField("Tên tệp, người gửi hoặc ID",text:$query).onSubmit{Task {await load()}}
                        Toggle("Chỉ tệp có mật khẩu",isOn:$onlySecure)
                        ForEach(incoming.filter{!onlySecure || $0.protected==1}){file in
                            item(file)
                        }
                        if more {Button("Xem thêm"){Task{await load(true)}}}
                    } footer:{Text("Chỉ gồm các bản sao người dùng đã chọn gửi trong 7 ngày gần nhất. Vuốt để gỡ.")}
                }
            }.adminCanvas().disabled(busy).task{await load()}.refreshable{await load()}
                .navigationTitle("Thư viện tệp").navigationBarTitleDisplayMode(.inline)
                .toolbar {ToolbarItem(placement:.confirmationAction){Button("Xong"){dismiss()}}}
                .sheet(item:$sample){AdminFileView(sample:$0)}
                .alert("Mở tệp chia sẻ?",isPresented:Binding(get:{opening != nil},set:{if !$0 {opening=nil}}),presenting:opening){file in
                    if file.protected==1 {SecureField("Mật khẩu tệp",text:$password)}
                    Button("Hủy",role:.cancel){password=""}
                    Button("Mở"){Task {await preview(file)}}
                } message:{_ in Text("Máy chủ tính một lượt khi cấp quyền mở tệp, kể cả khi tải bị gián đoạn.")}
                .alert("Gỡ bản sao trên máy chủ?",isPresented:Binding(get:{remove != nil},set:{if !$0 {remove=nil}}),presenting:remove){file in
                    Button("Hủy",role:.cancel){}
                    Button("Gỡ",role:.destructive){Task {await delete(file)}}
                } message:{file in Text(verbatim:file.name+"\nTệp trên máy người gửi vẫn giữ nguyên.")}
        }
    }
    private func openLabel(_ file:SharedCopy)->String {
        let prefix=file.protected==1 ? "Có mật khẩu · ":""
        let limit=file.limit_count ?? 0
        let suffix=limit>0 ? "/"+String(limit):" lần"
        return prefix+"Đã mở "+String(file.hits ?? 0)+suffix
    }
    private func item(_ file:SharedCopy)->some View {
                            Button {if file.segmented==1 {opening=file} else {Task {await preview(file)}}} label:{
                                VStack(alignment:.leading,spacing:8) {
                                    HStack {
                                        StudioIcon(name:"doc.fill")
                                        Text(verbatim:file.name).font(.headline).lineLimit(3)
                                        Spacer()
                                        Image(systemName:"chevron.right").foregroundColor(Studio.sub)
                                    }
                                    Text(verbatim:file.label+" · "+String(file.owner.suffix(8))).font(.subheadline)
                                    if file.segmented==1 {
                                        Text(openLabel(file)).font(.caption).foregroundColor(Studio.mint)
                                    }
                                    Text(file.size+" · Đến "+file.until).font(.footnote).foregroundColor(Studio.sub)
                                }.padding(.vertical,5).contentShape(Rectangle())
                            }.buttonStyle(.plain).swipeActions(allowsFullSwipe:false){
                                Button("Gỡ",role:.destructive){remove=file}
                            }
    }
    private func load(_ append:Bool=false) async {
        guard !busy else{return}
        busy=true;error=""
        defer {busy=false}
        do {
            var payload:[String:Any]=["q":query]
            if !append {stats=try await admin.api("overview-files")}
            if append,let last=incoming.last {payload["before"]=last.seq}
            let page:SharedPage=try await admin.api("shared",payload)
            if !append {incoming=[]}
            incoming+=page.items
            more=page.more
            if !append {published=try await admin.service().files}
        } catch {self.error=error.localizedDescription}
    }
    private func delete(_ file:SharedCopy) async {
        guard !busy else{return}
        busy=true;error=""
        defer {busy=false}
        do {
            let receipt:SharedReceipt=try await admin.api("remove-file",["seq":file.seq])
            incoming.removeAll{$0.seq==receipt.seq}
        } catch {self.error=error.localizedDescription}
    }
    private struct CopyData:Decodable {let name:String;let payload:Data;let seq,bytes:Int}
    private func preview(_ file:SharedCopy) async {
        guard !busy else{return}
        busy=true;error=""
        defer {busy=false}
        do {
            if file.segmented==1 {
                progress=0
                defer {password=""}
                let receipt:CopyTicket=try await admin.api("open-copy",["seq":file.seq,"pass":password])
                var output=Data()
                for offset in stride(from:0,to:file.bytes,by:1048576) {
                    let part:CopyPart=try await admin.api("read-copy",["ticket":receipt.ticket,"part":offset/1048576])
                    guard part.data.count==min(1048576,file.bytes-offset) else {throw AccessFailure("Sai kích thước phần tệp.")}
                    output.append(part.data)
                    progress=Double(output.count)/Double(file.bytes)
                }
                sample=FileSample(name:file.name,bytes:output)
                return
            }
            let reply:CopyData=try await admin.api("file",["seq":file.seq])
            guard reply.seq==file.seq,reply.name==file.name,reply.payload.count==file.bytes,reply.bytes==file.bytes else {
                throw AccessFailure("Tệp đã thay đổi. Hãy tải lại danh sách.")
            }
            sample=FileSample(name:file.name,bytes:reply.payload)
        } catch {self.error=error.localizedDescription}
    }
}

private struct AdminFileView:View {
    let sample:FileSample
    @Environment(\.dismiss) private var dismiss
    @State private var url:URL?
    @State private var problem=""
    var body:some View {
        NavigationStack {
            List {
                Section {
                    if let url {
                        ShareLink(item:url) {Label("Lưu hoặc chia sẻ bản sao",systemImage:"square.and.arrow.up")}
                    }
                    if !problem.isEmpty {Text(problem).foregroundColor(Studio.gold)}
                } footer:{Text("Chỉ chia sẻ khi có sự đồng ý của chủ tệp. Không mở tệp không rõ nguồn gốc.")}
                FileFacts(file:sample)
            }.adminCanvas().navigationTitle("Xem tệp").navigationBarTitleDisplayMode(.inline)
                .toolbar {ToolbarItem(placement:.confirmationAction){Button("Xong"){dismiss()}}}
                .task {
                    if url != nil {return}
                    do {
                        guard sample.safeName else {throw AccessFailure("Tên tệp không an toàn để lưu.")}
                        let dir=FileManager.default.temporaryDirectory.appendingPathComponent("Infinity-"+UUID().uuidString,isDirectory:true)
                        try FileManager.default.createDirectory(at:dir,withIntermediateDirectories:true)
                        let out=dir.appendingPathComponent(sample.name)
                        try sample.bytes.write(to:out,options:[.atomic,.completeFileProtection])
                        url=out
                    } catch {problem=error.localizedDescription}
                }
                .onDisappear {
                    if let saved=url {try? FileManager.default.removeItem(at:saved.deletingLastPathComponent());url=nil}
                }
        }
    }
}
