import SwiftUI
import NetworkExtension
import UniformTypeIdentifiers

@MainActor
struct WiFiPage:View {
    @ObservedObject private var access = DeviceAccess.shared
    @ObservedObject var service:WiFiService
    @State private var setup=false
    @Environment(\.scenePhase) private var phase
    private var online:Bool { service.route == .wifi }

    var body:some View {
        ScrollView(showsIndicators:false) {
            VStack(alignment:.leading,spacing:16) {
                HStack {
                    Text("Wi-Fi").font(.system(size:30,weight:.bold,design:.rounded))
                    Spacer()
                    Label(service.route.label,systemImage:online ? "wifi" : "network")
                        .font(.caption.weight(.semibold)).foregroundColor(online ? Color.accentColor : Ink.muted)
                        .padding(.vertical,8).padding(.horizontal,11)
                        .background(Color.accentColor.opacity(0.09),in:Capsule())
                }
                if access.allows("vpn") { automatic }
                if access.allows("measure") { metrics; measurement }
            }.padding(16)
        }
        .task { await service.refresh() }
        .onDisappear { service.cancelTest() }
        .onChange(of:phase) { if $0 == .active { Task { await service.refresh() } } }
        .onReceive(NotificationCenter.default.publisher(for:.NEVPNConfigurationChange)) { _ in
            Task { await service.refresh() }
        }
        .sheet(isPresented:$setup) { WiFiSetup(service:service) }
    }

    private var automatic:some View {
        VStack(alignment:.leading,spacing:15) {
            HStack(spacing:12) {
                RoundIcon(name:service.connected ? "checkmark.shield.fill" : "shield",size:46)
                VStack(alignment:.leading,spacing:4) {
                    Text("VPN tự động").font(.headline)
                    Text(service.status).font(.footnote)
                        .foregroundColor(service.connected ? Color.accentColor : Ink.muted)
                }
                Spacer()
                Text("IKEv2").smallTitle()
            }
            if let server=service.endpoint {
                Label(server.host,systemImage:"server.rack").font(.subheadline.monospaced())
                    .lineLimit(2).privacySensitive()
            }
            if let count=service.endpoint?.directNetworks.count, count>0 {
                Label("\(count) mạng Wi-Fi sẽ đi trực tiếp",systemImage:"list.bullet").font(.footnote)
            }
            if let issue=service.loadError {
                Text(issue).hint()
            } else {
                Text(service.configured ?
                    "iOS tự kết nối khi dùng Wi-Fi ngoài danh sách đi trực tiếp. Khi rời Wi-Fi, cấu hình này sẽ ngắt." :
                    "Cài một lần với tài khoản VPN của bạn. Chọn máy chủ gần để thử giảm thời gian phản hồi.").hint()
            }
            Button { setup=true } label: {
                HStack {
                    Label(service.endpoint == nil ? "Thiết lập VPN" : "Sửa cấu hình",systemImage:"slider.horizontal.3")
                    Spacer()
                    Image(systemName:"chevron.right").font(.caption.bold())
                }.font(.subheadline.bold()).frame(minHeight:34)
            }.disabled(service.saving)
        }.surface()
    }
    private func value(_ name:String,_ n:Double?,_ unit:String) -> some View {
        VStack(alignment:.leading,spacing:6) {
            Text(name).font(.caption.weight(.medium)).foregroundColor(Ink.muted)
            HStack(alignment:.firstTextBaseline,spacing:4) {
                Text(n.map(WiFiSample.display) ?? "—").font(.system(size:29,weight:.bold,design:.rounded))
                    .foregroundColor(.white).monospacedDigit()
                Text(unit).font(.caption.weight(.medium)).foregroundColor(Ink.muted)
            }.lineLimit(1).minimumScaleFactor(0.6)
        }.frame(maxWidth:.infinity,alignment:.leading)
    }
    private var metrics:some View {
        VStack(alignment:.leading,spacing:15) {
            HStack {
                Label("Trễ do app thêm",systemImage:"bolt.fill").font(.subheadline.weight(.medium))
                Spacer()
                Text("0 ms").monospacedDigit().font(.headline).foregroundColor(.accentColor)
            }
            Divider()
            HStack(spacing:14) {
                value("Phản hồi HTTPS",service.sample?.responseMS,"ms")
                Divider()
                value("Tốc độ tải về",service.sample?.rateMbps,"Mbps")
            }
            if let last=service.sample {
                HStack {
                    Text("Lần đo gần nhất")
                    Spacer()
                    Text(last.date,style:.time).monospacedDigit()
                }.font(.caption).foregroundColor(Ink.muted)
            }
            if let prev=service.previous {
                Text("Lần trước · \(WiFiSample.display(prev.responseMS)) ms · \(WiFiSample.display(prev.rateMbps)) Mbps")
                    .font(.caption).monospacedDigit().foregroundColor(.accentColor)
                if let current=service.sample {
                    Text(current.comparison(to:prev)).hint()
                }
            }
        }.surface()
    }
    private var measurement:some View {
        VStack(alignment:.leading,spacing:12) {
            if let p=service.progress {
                ProgressView(value:Double(p),total:Double(WiFiMeasurement.sizes.count))
                HStack {
                    Text(p<6 ? "Đang đo phản hồi…" : "Đang đo tốc độ tải…").font(.subheadline)
                    Spacer()
                    Button("Hủy đo") { service.cancelTest() }.frame(minHeight:44)
                }
            } else {
                Button { service.measure() } label: {
                    Label(service.sample == nil ? "Đo Wi-Fi" : "Đo lại",systemImage:"speedometer")
                }.buttonStyle(AccentButton()).disabled(!online || service.saving)
                    .opacity(online ? 1 : 0.5)
            }
            if let error=service.measurementError { Text(error).font(.footnote).foregroundColor(.orange) }
            if !online { Text("Kết nối Wi-Fi để bắt đầu đo.").hint() }
            Text("Đo trước và sau khi cài VPN trên cùng Wi-Fi để so sánh. Mỗi lần đo tải khoảng 4 MB từ Cloudflare và lấy trung vị 5 lượt HTTPS. Ping trong game có thể khác.").hint()
        }
    }
}

private struct WiFiProfileDocument:FileDocument {
    static let type = UTType(filenameExtension:"mobileconfig") ?? .data
    static var readableContentTypes:[UTType] { [type] }
    let data:Data
    init(data:Data) { self.data=data }
    init(configuration:ReadConfiguration) throws { throw CocoaError(.fileReadUnsupportedScheme) }
    func fileWrapper(configuration:WriteConfiguration) throws -> FileWrapper {
        FileWrapper(regularFileWithContents:data)
    }
}

@MainActor
private struct WiFiSetup:View {
    @ObservedObject var service:WiFiService
    @Environment(\.dismiss) private var dismiss
    @State private var host=""
    @State private var username=""
    @State private var password=""
    @State private var remoteID=""
    @State private var localID=""
    @State private var directNetworks=[String]()
    @State private var message=""
    @State private var document:WiFiProfileDocument?
    @State private var exporting=false
    @State private var confirm=false
    @State private var prepared=false

    private var account:some View {
        Section {
            TextField("Máy chủ · vpn.example.com",text:$host).keyboardType(.URL)
                .textContentType(.URL).privacySensitive()
            TextField("Tài khoản IKEv2",text:$username).textContentType(.username).privacySensitive()
            SecureField("Mật khẩu VPN",text:$password).textContentType(.password).privacySensitive()
            DisclosureGroup("Định danh nâng cao") {
                TextField("ID máy chủ",text:$remoteID).privacySensitive()
                TextField("ID máy khách",text:$localID).privacySensitive()
                Text("Để trống để dùng tên máy chủ và tài khoản. Nếu dùng địa chỉ IP, nhập ID máy chủ khớp chứng chỉ.").hint()
            }
        } header: { Text("IKEv2 · Tài khoản của bạn") }
        footer: {
            Text("Nhập thông tin từ nhà cung cấp VPN tin cậy. Mật khẩu được lưu trong Chuỗi khóa trên iPhone khi cài trực tiếp.")
        }
    }

    var body:some View {
        NavigationStack {
            Form {
                account
                WiFiDirectSection(names:$directNetworks)
                Section {
                    Button {
                        do {
                            _ = try validated()
                            guard !password.isEmpty else { throw WiFiError.password }
                            message=""
                            confirm=true
                        } catch { message=error.localizedDescription }
                    } label: {
                        HStack {
                            Text(service.endpoint == nil ? "Cài VPN tự động" : "Cập nhật cấu hình")
                            Spacer()
                            if service.saving { ProgressView() }
                        }
                    }.disabled(service.saving)
                    if !message.isEmpty { Text(message).font(.footnote).foregroundColor(.orange) }
                } footer: {
                    Text("Sau khi bạn đồng ý, lưu lượng qua Wi-Fi có thể đi qua máy chủ VPN. Có thể gỡ trong Cài đặt → Cài đặt chung → VPN & Quản lý thiết bị.")
                }
                Section {
                    Button("Xuất tệp cấu hình cho iOS") { export() }.disabled(!DeviceAccess.shared.canCreate || !DeviceAccess.shared.canDownload)
                } header: { Text("ESign thiếu quyền Personal VPN") }
                footer: {
                    Text("Chỉ dùng khi không cài trực tiếp được. Tệp chứa tên tài khoản, máy chủ và danh sách Wi-Fi, không chứa mật khẩu. Lưu trong Tệp trên iPhone, mở tệp rồi xác nhận trong Cài đặt. Nhập mật khẩu khi iOS yêu cầu. Kiểm tra trạng thái của cấu hình đã xuất trong Cài đặt.")
                }
            }
            .textInputAutocapitalization(.never).autocorrectionDisabled()
            .disabled(service.saving)
            .navigationTitle("Thiết lập VPN").navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement:.cancellationAction) {
                    Button("Đóng") { dismiss() }.disabled(service.saving)
                }
            }
            .interactiveDismissDisabled(service.saving)
            .onAppear {
                guard !prepared else { return }
                prepared=true
                if let current=service.endpoint {
                    host=current.host
                    username=current.username
                    directNetworks=current.directNetworks
                    remoteID=current.remoteID == current.host ? "" : current.remoteID
                    localID=current.localID == current.username ? "" : current.localID
                }
            }
            .onDisappear { password="" }
            .confirmationDialog("Tự kết nối qua \(host) trên Wi-Fi?",isPresented:$confirm,titleVisibility:.visible) {
                Button("Lưu trên iPhone") { save() }
                Button("Hủy",role:.cancel) {}
            } message: {
                Text("Chỉ xác nhận nếu bạn tin cậy máy chủ này. Có \(directNetworks.count) tên Wi-Fi đi trực tiếp. Kết nối VPN không đảm bảo giảm độ trễ.")
            }
            .fileExporter(isPresented:$exporting,document:document,contentType:WiFiProfileDocument.type,
                          defaultFilename:"Infinity-WiFi.mobileconfig") { result in
                document=nil
                switch result {
                case .success: message="Đã xuất tệp. Mở trong Tệp và xác nhận trong Cài đặt để cài VPN."
                case .failure: message="Không xuất được tệp cấu hình. Hãy chọn lại nơi lưu."
                }
            }
        }
    }
    private func validated() throws -> WiFiEndpoint {
        try WiFiEndpoint(host:host,remoteID:remoteID,localID:localID,username:username,directNetworks:directNetworks)
    }
    private func save() {
        Task { @MainActor in
            do {
                let e=try validated()
                try await service.install(e,password:password)
                password=""
                dismiss()
            } catch {
                password=""
                message=error.localizedDescription
            }
        }
    }
    private func export() {
        do {
            document=try WiFiProfileDocument(data:validated().profile())
            password=""
            Task {
                do {
                    try await DeviceAccess.shared.authorizeExport(features:["wifi","vpn"])
                    exporting=true
                } catch { message=error.localizedDescription }
            }
        } catch { message=error.localizedDescription }
    }
}

@MainActor
private struct WiFiDirectSection:View {
    @Binding var names:[String]
    @State private var newName=""
    @State private var picking=false
    @State private var reading=false
    @State private var note=""

    var body:some View {
        Section {
            DisclosureGroup("Wi-Fi đi trực tiếp (\(names.count))") {
                HStack {
                    TextField("Tên Wi-Fi chính xác",text:$newName)
                        .privacySensitive()
                    Button("Thêm") {
                        merge([newName])
                    }.buttonStyle(.borderless).disabled(newName.isEmpty)
                }
                Button {
                    picking=true
                } label: {
                    Label("Nhập config.json",systemImage:"doc.badge.plus")
                }
                if reading { ProgressView() }
                if !note.isEmpty { Text(note).font(.footnote).foregroundColor(.secondary) }
                ForEach(Array(names.enumerated()),id:\.offset) { i,name in
                    HStack {
                        Text(verbatim:name).privacySensitive()
                        Spacer()
                        Button(role:.destructive) {
                            guard names.indices.contains(i) && names[i]==name else { return }
                            names.remove(at:i)
                            note=""
                        } label: {
                            Image(systemName:"minus.circle").frame(width:44,height:44)
                        }.buttonStyle(.borderless).accessibilityLabel("Xóa tên Wi-Fi")
                    }
                }
            }
        } footer: {
            Text("Để trống để dùng VPN trên mọi Wi-Fi. Các mạng trùng tên trong danh sách sẽ bỏ qua VPN này. Chỉ thêm mạng tin cậy vì tên Wi-Fi có thể bị giả mạo.")
        }
        .disabled(reading)
        .fileImporter(isPresented:$picking,allowedContentTypes:[.json]) { choice in
            guard case let .success(url)=choice else {
                if case let .failure(error)=choice { note=error.localizedDescription }
                return
            }
            reading=true
            Task { @MainActor in
                defer { reading=false }
                do {
                    let imported=try await Self.load(url)
                    merge(imported)
                } catch { note=error.localizedDescription }
            }
        }
    }

    private func merge(_ extra:[String]) {
        do {
            let count=names.count
            names=try WiFiDirect.validated(names+extra)
            let added=names.count-count
            if extra.isEmpty { note="Danh sách Whitelist trống. Đã giữ nguyên danh sách hiện tại." }
            else if added==0 { note="Các tên Wi-Fi này đã có trong danh sách." }
            else { note="Đã thêm \(added) tên. Kiểm tra danh sách trước khi lưu hoặc xuất." }
            if extra == [newName] { newName="" }
        } catch { note=error.localizedDescription }
    }

    nonisolated private static func load(_ url:URL) async throws -> [String] {
        let scoped=url.startAccessingSecurityScopedResource()
        defer { if scoped { url.stopAccessingSecurityScopedResource() } }
        var result:Result<[String],Error>?
        var failure:NSError?
        NSFileCoordinator().coordinate(readingItemAt:url,options:[],error:&failure) { source in
            result=Result {
                let input=try FileHandle(forReadingFrom:source)
                defer { try? input.close() }
                let bytes=try input.read(upToCount:WiFiDirect.byteLimit+1) ?? Data()
                return try WiFiDirect.parse(bytes)
            }
        }
        if let failure { throw failure }
        guard let result else { throw WiFiError.networkList }
        return try result.get()
    }
}
