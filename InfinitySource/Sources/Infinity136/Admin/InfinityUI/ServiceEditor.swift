import SwiftUI
import UniformTypeIdentifiers

struct ServiceConfig:Decodable {
    var revision=0
    var paused=0
    var min_build=0
    var waiting=0
    var default_create=0
    var default_export=0
    var background=""
    var avatar:[String:[[Float]]]=[:]
    var magic_layout:Int?
    var download_limit:Int?
    var create_locked:Bool?
    var catalog_locked:Bool?
    var maintenance_theme:String?
    var locked_files:[String]?
    var cap:Int {download_limit ?? -1}
    var limitText:String {
        if cap==0 {return "Đã khóa tải, lưu và chia sẻ."}
        return cap<0 ? "Theo quyền từng máy." : "Tối đa \(cap) lượt mỗi UUID, tính cả lượt đã dùng."
    }
    var notice=""
    var update_url=""
    var files:[ManagedText]=[]
    var summary:String {
        if waiting==1 {return "Máy chưa duyệt chỉ thấy màn hình chờ."}
        if default_create==0 && default_export==0 {return "Máy chưa duyệt có thể xem và chỉnh thử. Tạo và tải tệp đều bị khóa."}
        let make=default_create==1 ? "được tạo" : "không được tạo"
        let download=default_export==1 ? "được tải và lưu theo giới hạn chung" : "không được tải hoặc lưu"
        return "Máy chưa duyệt \(make) tệp và \(download)."
    }
    var payload:[String:Any] {
        ["revision":revision,"min_build":min_build,"paused":paused==1,"waiting":waiting==1,
         "default_create":waiting==0 && default_create==1,"default_export":waiting==0 && default_export==1,
         "background":background,"avatar":avatar,"magic_layout":magic_layout ?? 135,
         "download_limit":cap,"create_locked":create_locked ?? false,"catalog_locked":catalog_locked ?? false,
         "maintenance_theme":maintenance_theme ?? "stars","locked_files":locked_files ?? [],"notice":notice,"update_url":update_url.trimmingCharacters(in:.whitespacesAndNewlines),
         "files":files.map{["name":$0.name,"text":$0.text]}]
    }
}
private struct EditableResource:Identifiable {
    let id=UUID()
    var index:Int?
    var file:ManagedText
}
@MainActor struct ServiceEditor:View {
    @ObservedObject var admin:AdminSession
    @Environment(\.dismiss) private var dismiss
    @State private var config=ServiceConfig()
    @State private var loaded=false
    @State private var busy=false
    @State private var message=""
    @State private var confirm=false
    @State private var dirty=false
    @State private var discard=false
    @State private var pick=false
    @State private var limitInput=""
    @State private var editing:EditableResource?
    private var confirmation:String {
        var lines=[String]()
        if config.paused==1 {lines.append("Infinity sẽ tạm dừng trên mọi máy. Khi mở lại, quyền sau sẽ áp dụng.")}
        lines.append(config.summary)
        if config.min_build>0 {lines.append("Chặn bản dưới \(config.min_build).")}
        lines.append(config.limitText)
        if config.create_locked==true {lines.append("Khóa tạo tệp trên mọi máy.")}
        if config.catalog_locked==true {lines.append("Đóng kho tệp.")}
        else if let names=config.locked_files,!names.isEmpty {lines.append("Tệp khóa · "+names.joined(separator:", "))}
        return lines.joined(separator:"\n")
    }
    private var content:some View {
            Form {
                if busy {ProgressView("Đang đồng bộ…")}
                if loaded {
                    controlSection
                    exportSection
                    defaultsSection
                    Section {
                        NavigationLink {
                            AdminPresetList(tables:$config.avatar,dirty:$dirty,magicVersion:$config.magic_layout)
                        } label:{
                            Label("Mẫu Avatar · Float32",systemImage:"slider.horizontal.3")
                        }
                    }
                    backgroundSection
                    announcement
                    versionSection
                    files
                } else if !busy { Button("Tải lại") {Task {await load()}} }
                if !message.isEmpty { Text(message).foregroundColor(.orange) }
            }
    }
    var body:some View {
        NavigationStack {
            content
            .adminCanvas().environment(\.defaultMinListRowHeight,44)
            .disabled(busy).navigationTitle("Quản lý chung").navigationBarTitleDisplayMode(.inline)
            .interactiveDismissDisabled(dirty || busy)
            .toolbar {
                ToolbarItem(placement:.cancellationAction) {
                    Button("Đóng"){if dirty {discard=true} else {dismiss()}}.disabled(busy)
                }
                ToolbarItem(placement:.confirmationAction) {
                    Button("Cập nhật"){confirm=true}.disabled(!loaded || !dirty || busy || !limitValid)
                }
            }
            .task { if !loaded { await load() } }
            .alert("Cập nhật tất cả thiết bị?",isPresented:$confirm) {
                Button("Hủy",role:.cancel){}
                Button("Xác nhận",role:(config.paused==1 || config.default_export==1) ? .destructive:nil) {Task {await save()}}
            } message: {
                Text(confirmation)
            }
            .alert("Bỏ các thay đổi chưa gửi?",isPresented:$discard) {
                Button("Giữ lại",role:.cancel){}
                Button("Bỏ thay đổi",role:.destructive){dismiss()}
            }
            .fileImporter(isPresented:$pick,allowedContentTypes:[.plainText,.commaSeparatedText,.json]) { result in
                do {try open(result.get())} catch {message=error.localizedDescription}
            }
            .sheet(item:$editing){ item in
                FileEditor(file:item.file,existing:config.files.enumerated().filter{$0.offset != item.index}.map{$0.element.name.lowercased()}) { file in
                    if let i=item.index {
                        let previous=config.files[i].name
                        config.locked_files=config.locked_files?.map{$0==previous ? file.name:$0}
                        config.files[i]=file
                    } else {config.files.append(file)}
                    dirty=true
                }
            }
        }
    }
    private var controlSection:some View {
        Section {
            Toggle("Tạm dừng Infinity",isOn:Binding(get:{config.paused==1},set:{config.paused=$0 ? 1:0;dirty=true}))
                .tint(.orange)
            Picker("Nền bảo trì",selection:Binding(get:{config.maintenance_theme ?? "stars"},set:{
                config.maintenance_theme=$0;dirty=true
            })) {
                Text("Dải Ngân Hà").tag("stars")
                Text("Màu chung").tag("color")
            }
        } header:{Text("Bảo trì")}
    }
    private var limitValid:Bool {
        if config.cap<=0 {return true}
        guard let n=Int(limitInput), (1...1000000).contains(n) else {return false}
        return n==config.cap
    }
    private var exportSection:some View {
        Section {
            Toggle("Khóa tạo tệp",isOn:Binding(get:{config.create_locked==true},set:{
                config.create_locked=$0;dirty=true
            }))
            Picker("Tải và lưu",selection:Binding(get:{min(1,config.cap)},set:{ mode in
                if mode==1 {limitInput="10";config.download_limit=10}
                else {config.download_limit=mode}
                dirty=true
            })) {
                Text("Theo máy").tag(-1)
                Text("Giới hạn").tag(1)
                Text("Khóa").tag(0)
            }.pickerStyle(.segmented)
            if config.cap>0 {
                HStack {
                    Text("Lượt mỗi UUID")
                    Spacer()
                    TextField("1–1000000",text:$limitInput).multilineTextAlignment(.trailing)
                        .keyboardType(.numberPad).monospacedDigit()
                        .onChange(of:limitInput){ text in
                            if let n=Int(text),(1...1000000).contains(n) {config.download_limit=n}
                            dirty=true
                        }
                }
                if !limitValid {Text("Nhập từ 1 đến 1.000.000 lượt.").font(.footnote).foregroundColor(.orange)}
            }
            Toggle("Khóa kho tệp",isOn:Binding(get:{config.catalog_locked==true},set:{
                config.catalog_locked=$0;dirty=true
            }))
        } header:{Text("Tệp · Toàn hệ thống")} footer:{
            Text(config.limitText + (config.cap>0 ? " Giữ mức thấp hơn nếu máy có hạn mức riêng." : ""))
        }
    }
    private var defaultsSection:some View {
        Section {
            Toggle("Phải chờ duyệt mới vào",isOn:Binding(get:{config.waiting==1},set:{value in
                config.waiting=value ? 1:0
                if value {config.default_create=0;config.default_export=0}
                dirty=true
            }))
            if config.waiting==0 {
                Toggle("Cho phép tạo tệp",isOn:Binding(get:{config.default_create==1},set:{
                    config.default_create=$0 ? 1:0;dirty=true
                }))
                Toggle("Cho tải và lưu",isOn:Binding(get:{config.default_export==1},set:{
                    config.default_export=$0 ? 1:0;dirty=true
                }))
            }
        } header:{Text("Quyền mặc định")} footer:{
            Text("Áp dụng cho máy mới và máy đang chờ.")
        }
    }
    private var backgroundSection:some View {
        Section {
            Toggle("Dùng màu chung cho Infinity",isOn:Binding(get:{!config.background.isEmpty},set:{
                config.background=$0 ? "#104B60":"";dirty=true
            }))
            if !config.background.isEmpty {
                BackgroundChooser(code:Binding(get:{config.background},set:{config.background=$0;dirty=true}))
            }
        } header:{Text("Màu nền của người dùng")} footer:{
            Text("Tắt để dùng nền riêng của từng máy.")
        }
    }
    private var versionSection:some View {
        Section {
            Toggle("Bắt buộc cập nhật",isOn:Binding(get:{config.min_build>0},set:{
                config.min_build=$0 ? 136:0;dirty=true
            }))
            if config.min_build>0 {
                Stepper("Bản tối thiểu \(config.min_build)",value:$config.min_build,in:129...999999)
                    .onChange(of:config.min_build){_ in dirty=true}
                if config.min_build>136 {Text("Bản 136 cũng sẽ bị chặn.").foregroundColor(.orange)}
                if config.update_url.isEmpty {Text("Nhập liên kết HTTPS của bản mới ở trên.").foregroundColor(.orange)}
            }
        } header:{Text("Phiên bản Infinity")} footer:{
            Text("Cần liên kết HTTPS khi bắt buộc cập nhật.")
        }
    }
    private var announcement:some View {
        Section {
            TextField("Ghi chú cố định trong UUID",text:$config.notice,axis:.vertical)
                .lineLimit(3...7).onChange(of:config.notice){_ in dirty=true}
            TextField("https://…  Link bản cập nhật",text:$config.update_url)
                .keyboardType(.URL).textInputAutocapitalization(.never).autocorrectionDisabled()
                .onChange(of:config.update_url){_ in dirty=true}
        } header:{Text("Ghi chú và cập nhật")} footer:{
            Text("Hiện trên màn hình chờ và bảo trì. Tối đa 800 ký tự.")
        }
    }
    private var files:some View {
        Section {
            ForEach(config.files.indices,id:\.self) { i in
                let name=config.files[i].name
                let locked=config.locked_files?.contains(name)==true
                HStack {
                    Button {editing=EditableResource(index:i,file:config.files[i])} label:{
                        Label(name,systemImage:"doc.text").lineLimit(2)
                    }.buttonStyle(.borderless)
                    Spacer()
                    Button {
                        var names=config.locked_files ?? []
                        if locked {names.removeAll{$0==name}} else {names.append(name)}
                        config.locked_files=names
                        dirty=true
                    } label:{
                        Image(systemName:locked ? "lock.fill":"lock.open").frame(width:44,height:44)
                            .foregroundColor(locked ? .orange:Studio.mint)
                    }.buttonStyle(.borderless).accessibilityLabel((locked ? "Mở khóa " : "Khóa ")+name)
                }
            }.onDelete {set in
                let dropped=Set(set.map{config.files[$0].name})
                config.locked_files?.removeAll{dropped.contains($0)}
                config.files.remove(atOffsets:set);dirty=true
            }
            if config.files.count<8 {
                Button {editing=EditableResource(index:nil,file:ManagedText(name:"",text:""))} label:{Label("Tạo tệp",systemImage:"doc.badge.plus")}
                Button {pick=true} label:{Label("Thêm từ Tệp",systemImage:"folder")}
            }
        } header:{ Text("Kho dữ liệu · \(config.files.count)/8") } footer:{
            Text("Chạm ổ khóa để ẩn từng tệp. TXT, CSV, JSON · 48 KiB/tệp.")
        }
    }
    private func load() async {
        busy=true
        defer {busy=false}
        do {config=try await admin.service();limitInput=String(config.cap);loaded=true;message=""}
        catch {message=error.localizedDescription}
    }
    private func save() async {
        guard !busy,loaded,limitValid else {return}
        busy=true
        defer {busy=false}
        do {
            config=try await admin.publish(config)
            dirty=false
            admin.lastAction=config.paused==1 ? "Đã tạm dừng Infinity" : "Đã cập nhật toàn hệ thống"
            dismiss()
        } catch {message=error.localizedDescription}
    }
    private func open(_ url:URL) throws {
        let scoped=url.startAccessingSecurityScopedResource()
        defer {if scoped {url.stopAccessingSecurityScopedResource()}}
        let file=try FileHandle(forReadingFrom:url)
        defer {try? file.close()}
        let data=try file.read(upToCount:49153) ?? Data()
        guard data.count<=49152,let text=String(data:data,encoding:.utf8) else {throw AccessFailure("Chọn tệp UTF-8 tối đa 48 KiB.")}
        editing=EditableResource(index:nil,file:ManagedText(name:url.lastPathComponent.precomposedStringWithCanonicalMapping,text:text))
    }
}
private struct FileEditor:View {
    @State var file:ManagedText
    let existing:[String]
    let save:(ManagedText)->Void
    @Environment(\.dismiss) private var dismiss
    @State private var problem=""
    var body:some View {
        NavigationStack {
            Form {
                Section("Tên tệp") {TextField("Ghi chú.txt",text:$file.name).autocorrectionDisabled().textInputAutocapitalization(.never)}
                Section("Nội dung · \(file.text.utf8.count) byte") {
                    TextEditor(text:$file.text).font(.system(.body,design:.monospaced)).frame(minHeight:245)
                        .autocorrectionDisabled().textInputAutocapitalization(.never)
                }
                if !problem.isEmpty {Text(problem).foregroundColor(.orange)}
            }.adminCanvas().navigationTitle("Sửa tệp dữ liệu").navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement:.cancellationAction){Button("Hủy"){dismiss()}}
                    ToolbarItem(placement:.confirmationAction){Button("Lưu"){commit()}}
                }
        }
    }
    private func commit(){
        file.name=file.name.trimmingCharacters(in:.whitespacesAndNewlines).precomposedStringWithCanonicalMapping
        guard file.name.range(of:#"^[\p{L}\p{N}_ -]{1,60}\.(txt|json|csv)$"#,options:[.regularExpression,.caseInsensitive]) != nil,
              !existing.contains(file.name.lowercased()) else {problem="Tên cần khác tệp đã có và có đuôi .txt, .csv hoặc .json.";return}
        guard file.text.utf8.count<=49152,!file.text.utf8.contains(0) else {problem="Tệp quá lớn hoặc có dữ liệu nhị phân.";return}
        if file.name.lowercased().hasSuffix(".json"), (try? JSONSerialization.jsonObject(with:Data(file.text.utf8),options:.fragmentsAllowed))==nil {
            problem="Cú pháp JSON chưa hợp lệ.";return
        }
        save(file)
        dismiss()
    }
}

struct BackgroundChooser:View {
    @Binding var code:String
    private let colors=["#104B60","#005F46","#27479D","#6339A5","#9B354E","#202630"]
    var body:some View {
        InfinityFill(code:code.isEmpty ? "#000000":code).frame(height:80)
            .overlay(alignment:.leading) {
                VStack(alignment:.leading,spacing:3) {
                    Label("Infinity",systemImage:"infinity").font(.headline)
                    Text(code.isEmpty ? "Nền gốc" : code).font(.system(.footnote,design:.monospaced))
                }.foregroundColor(.white).padding(.horizontal,16)
            }.clipShape(RoundedRectangle(cornerRadius:14))
        LazyVGrid(columns:[GridItem(.adaptive(minimum:39),spacing:4)],spacing:5) {
            ForEach(colors,id:\.self) { value in
                Button {code=value} label:{
                    Circle().fill(InfinityFill.color(value)).frame(width:32,height:32)
                        .overlay(Circle().stroke(.white.opacity(0.25)))
                        .overlay {if value==code {Image(systemName:"checkmark").foregroundColor(.white).bold()}}
                        .frame(minWidth:40,minHeight:44)
                }.buttonStyle(.borderless).accessibilityLabel("Màu "+value)
                    .accessibilityAddTraits(value==code ? .isSelected:[])
            }
        }
        ColorPicker("Chọn màu khác",selection:Binding(get:{InfinityFill.color(code)},set:{
            if let value=InfinityFill.code($0) {code=value}
        }),supportsOpacity:false)
    }
}
private struct AdminCanvas:ViewModifier {
    @AppStorage("Infinity.admin.background") var code=""
    func body(content:Content)->some View {
        content.scrollContentBackground(.hidden)
            .background { StudioBackdrop().overlay(Studio.base.opacity(0.32).ignoresSafeArea()) }
    }
}
extension View {
    func adminCanvas()->some View {modifier(AdminCanvas())}
}
struct AdminPalette: View {
    @AppStorage("Infinity.admin.background") private var code=""
    @Environment(\.dismiss) private var dismiss
    var body:some View {
        NavigationStack {
            Form {
                Section {
                    BackgroundChooser(code:$code)
                    Button("Khôi phục nền gốc"){code=""}.disabled(code.isEmpty)
                } footer:{
                    Text("Chỉ thay đổi Infinity Admin trên máy này. Màu được lưu ngay. Để đổi màu cho người dùng hãy vào Quản lý chung.")
                }
            }.adminCanvas().navigationTitle("Màu nền Admin").navigationBarTitleDisplayMode(.inline)
                .toolbar {ToolbarItem(placement:.confirmationAction){Button("Xong"){dismiss()}}}
        }
    }
}
