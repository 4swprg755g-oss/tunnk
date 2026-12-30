import Foundation

// A command is only a hand-off to the system Shortcuts app. The completion
// of openURL never tells us whether a shortcut exists or changed the radio.
enum WiFiCommand: String, CaseIterable, Identifiable {
    case timer, timerVPN, on, off, vpn
    var id: String { rawValue }
    var standard: String {
        switch self {
        case .timer: return "Infinity WiFi"
        case .timerVPN: return "Infinity WiFi VPN"
        case .on: return "Infinity WiFi On"
        case .off: return "Infinity WiFi Off"
        case .vpn: return "Infinity VPN"
        }
    }
    var timed: Bool { self == .timer || self == .timerVPN }
    var title: String {
        switch self {
        case .timer: return "Tắt theo giờ hẹn"
        case .timerVPN: return "Hẹn giờ và kết nối VPN"
        case .on: return "Bật Wi-Fi ngay"
        case .off: return "Tắt không hẹn giờ"
        case .vpn: return "Kết nối VPN"
        }
    }
    var storageKey: String { "Infinity.wifi.name." + rawValue }
    func resolvedName(_ custom: String?) -> String {
        let name = (custom ?? "").trimmingCharacters(in:.whitespacesAndNewlines)
        return name.isEmpty ? standard : name
    }
    static func bounded(_ ticks: Int) -> Int { min(50,max(0,ticks)) }
    static func display(_ ticks: Int) -> String {
        let value = bounded(ticks)
        return String(value / 10) + "," + String(value % 10)
    }
    func url(_ custom: String?, ticks: Int) -> URL? {
        var link = URLComponents()
        link.scheme = "shortcuts"
        link.host = "run-shortcut"
        var fields = [URLQueryItem(name:"name",value:resolvedName(custom))]
        if timed {
            fields.append(URLQueryItem(name:"input", value:"text"))
            fields.append(URLQueryItem(name:"text",value:String(Self.bounded(ticks))))
        }
        link.queryItems = fields
        link.percentEncodedQuery = link.percentEncodedQuery?.replacingOccurrences(of:"+",with:"%2B")
        return link.url
    }
}

// Assign distinct touch targets even when a rotation makes two saved points
// coincide. Positions are normalized to the usable area above the tab bar.
enum FloatingKey: Int, CaseIterable, Identifiable {
    case controls, timer, on, off, vpn
    var id: Int { rawValue }
    var bit: Int { 1 << rawValue }
    var label: String { ["Bảng điều khiển","Tắt theo hẹn giờ","Bật Wi-Fi","Tắt không hẹn giờ","Kết nối VPN"][rawValue] }
    var symbol: String { ["slider.horizontal.3","timer","wifi","wifi.slash","lock.shield.fill"][rawValue] }
    var caption: String { ["Mở","","Bật","Tắt","VPN"][rawValue] }
    var preferred: CGPoint {
        [CGPoint(x:1,y:0.72),CGPoint(x:1,y:0.48),CGPoint(x:0,y:0.48),
         CGPoint(x:0,y:0.72),CGPoint(x:1,y:0.24)][rawValue]
    }
    static func positions(mask: Int, saved: Data, size: CGSize, diameter: CGFloat) -> [Int:CGPoint] {
        let targets = (try? JSONDecoder().decode([Int:CGPoint].self,from:saved)) ?? [:]
        let pad = diameter/2+6, height = max(0,size.height-2*pad)
        let rows = max(3,Int(height/(diameter+4))+1)
        var slots: [CGPoint] = []
        for row in 0..<rows {
            let y = pad + height * CGFloat(row)/CGFloat(rows-1)
            slots.append(CGPoint(x:pad,y:y))
            slots.append(CGPoint(x:size.width-pad,y:y))
        }
        var result: [Int:CGPoint] = [:]
        for key in allCases where mask & key.bit != 0 {
            let target = targets[key.id] ?? key.preferred
            func cost(_ p:CGPoint) -> CGFloat {
                let side = (p.x < size.width/2) == (target.x < 0.5)
                return abs(p.y-pad-target.y*height) + (side ? 0 : diameter*2)
            }
            if let i = slots.indices.min(by:{cost(slots[$0]) < cost(slots[$1])}) {
                result[key.id] = slots.remove(at:i)
            }
        }
        return result
    }
    func moved(to point: CGPoint, in size: CGSize, diameter: CGFloat, saved: Data) -> Data {
        var targets = (try? JSONDecoder().decode([Int:CGPoint].self,from:saved)) ?? [:]
        let pad = diameter/2+6
        let y = min(1,max(0,(point.y-pad)/max(1,size.height-2*pad)))
        targets[id] = CGPoint(x:point.x<size.width/2 ? 0 : 1,y:y)
        return (try? JSONEncoder().encode(targets)) ?? saved
    }
}

#if canImport(SwiftUI) && canImport(UIKit)
import SwiftUI
import UIKit
import Network

private final class WiFiPath: ObservableObject {
    @Published private(set) var label = "Đang kiểm tra đường mạng…"
    private let monitor = NWPathMonitor()
    init() {
        monitor.pathUpdateHandler = { [weak self] path in
            let text: String
            if path.status != .satisfied { text = "Chưa có đường mạng khả dụng" }
            else if path.usesInterfaceType(.wifi) { text = "Đang dùng Wi-Fi" }
            else if path.usesInterfaceType(.cellular) { text = "Đang dùng dữ liệu di động" }
            else { text = "Đang dùng đường mạng khác" }
            DispatchQueue.main.async { [weak self] in self?.label = text }
        }
        monitor.start(queue:DispatchQueue(label:"Infinity.activePath"))
    }
    deinit { monitor.cancel() }
}

@MainActor
private enum WiFiLauncher {
    static func run(_ command: WiFiCommand, ticks: Int, open: OpenURLAction,
                    result: @escaping (Bool,String) -> Void) {
        let sameShortcut = UserDefaults.standard.object(forKey:"Infinity.wifi.combined") as? Bool ?? true
        let selected:WiFiCommand = command == .timerVPN && sameShortcut ? .timer : command
        let name = selected.resolvedName(UserDefaults.standard.string(forKey:selected.storageKey))
        guard let url = selected.url(name,ticks:ticks) else {
            result(false,"Tên phím tắt không hợp lệ.")
            return
        }
        open(url) { accepted in
            if accepted {
                result(true,"Đã gửi yêu cầu “" + name + "”. Kiểm tra kết quả trong Phím tắt.")
            } else {
                result(false,"Không mở được Phím tắt. Hãy kiểm tra ứng dụng Phím tắt của Apple trên máy.")
            }
        }
    }
}

struct WiFiSettingsEntry: View {
    @AppStorage("Infinity.wifi.show") private var shown = true
    @State private var panel = false
    var body: some View {
        VStack(alignment:.leading,spacing:12) {
            Toggle(isOn:$shown) { Label("Nút nổi Wi-Fi",systemImage:"wifi").font(.headline) }
            Button { panel = true } label: {
                HStack {
                    Text("Hẹn giờ, VPN và kiểu nút")
                    Spacer()
                    Image(systemName:"chevron.right")
                }.frame(minHeight:36)
            }
        }.surface().sheet(isPresented:$panel) { WiFiPanel() }
    }
}

struct WiFiBubble: View {
    @AppStorage("Infinity.wifi.show") private var shown = true
    @AppStorage("Infinity.wifi.mask") private var mask = 1
    @AppStorage("Infinity.wifi.positions") private var saved = Data()
    @AppStorage("Infinity.wifi.diameter") private var diameter = 56.0
    @AppStorage("Infinity.wifi.opacity") private var opacity = 0.9
    @AppStorage("Infinity.wifi.ticks") private var ticks = 10
    @AppStorage("Infinity.wifi.vpn") private var vpn = false
    @Environment(\.openURL) private var open
    @State private var panel = false
    @State private var failure = false
    @State private var confirmOff = false
    @State private var message = ""
    private func run(_ action: WiFiCommand) {
        WiFiLauncher.run(action,ticks:ticks,open:open) { accepted,response in
            message = response
            if !accepted { failure = true }
        }
    }
    private func activate(_ key: FloatingKey) {
        switch key {
        case .controls: panel = true
        case .timer: run(vpn ? .timerVPN : .timer)
        case .on: run(.on)
        case .off: confirmOff = true
        case .vpn: run(.vpn)
        }
    }
    private func board(_ bounds: CGSize) -> some View {
        let size = min(max(CGFloat(diameter),44),76,max(44,(bounds.height-20)/3))
        let positions = FloatingKey.positions(mask:mask,saved:saved,size:bounds,diameter:size)
        return ZStack(alignment:.topLeading) {
            ForEach(FloatingKey.allCases) { key in
                if let point = positions[key.id] {
                    WiFiKeyView(key:key,point:point,bounds:bounds,size:size,opacity:opacity,ticks:ticks,
                        action:{ activate(key) },menu:{ panel = true },hide:{
                            mask &= ~key.bit
                            if mask == 0 { shown = false; mask = 1 }
                        },moved:{ newPoint in
                            saved = key.moved(to:newPoint,in:bounds,diameter:size,saved:saved)
                        })
                }
            }
        }
    }
    var body: some View {
        GeometryReader { proxy in
            if shown { board(proxy.size) }
        }
        .sheet(isPresented:$panel) { WiFiPanel() }
        .alert("Wi-Fi",isPresented:$failure) { Button("Đóng",role:.cancel) {} } message: { Text(message) }
        .confirmationDialog("Tắt Wi-Fi không hẹn giờ?",isPresented:$confirmOff,titleVisibility:.visible) {
            Button("Tắt Wi-Fi",role:.destructive) { run(.off) }
            Button("Huỷ",role:.cancel) {}
        }
    }
}

private struct WiFiKeyView: View {
    let key: FloatingKey
    let point: CGPoint
    let bounds: CGSize
    let size: CGFloat
    let opacity: Double
    let ticks: Int
    let action: () -> Void
    let menu: () -> Void
    let hide: () -> Void
    let moved: (CGPoint) -> Void
    @GestureState private var delta = CGSize.zero
    private var tone: Color {
        switch key {
        case .controls: return Color.accentColor
        case .timer: return Color.cyan
        case .on: return Color.green
        case .off: return Color.orange
        case .vpn: return Color.purple
        }
    }
    private var caption: String { key == .timer ? WiFiCommand.display(ticks)+"s" : key.caption }
    private var drag: some Gesture {
        DragGesture(minimumDistance:8,coordinateSpace:.global)
            .updating($delta) { value,shift,_ in shift = value.translation }
            .onEnded { value in
                moved(CGPoint(x:point.x+value.translation.width,y:point.y+value.translation.height))
            }
            .exclusively(before:TapGesture())
            .onEnded { event in if case .second = event { action() } }
    }
    var body: some View {
        VStack(spacing:1) {
            Image(systemName:key.symbol).font(.system(size:size*0.32,weight:.semibold))
            Text(caption).font(.system(size:size*0.2,weight:.bold,design:.rounded)).monospacedDigit()
        }
        .foregroundColor(.white).frame(width:size,height:size)
        .background(LinearGradient(colors:[tone.opacity(0.74),Ink.canvas],startPoint:.topLeading,endPoint:.bottomTrailing),in:Circle())
        .background(Ink.canvas,in:Circle())
        .overlay(Circle().stroke(tone.opacity(0.88),lineWidth:1.4))
        .shadow(color:.black.opacity(0.28),radius:7,y:3)
        .opacity(delta == .zero ? opacity : 1)
        .contentShape(Circle()).gesture(drag)
        .contextMenu {
            Button(action:menu) { Label("Bảng điều khiển",systemImage:"slider.horizontal.3") }
            Button(action:hide) { Label("Ẩn nút này",systemImage:"eye.slash") }
        }
        .accessibilityElement(children:.ignore)
        .accessibilityLabel(key == .timer ? "Tắt Wi-Fi " + WiFiCommand.display(ticks) + " giây" : key.label)
        .accessibilityAddTraits(.isButton)
        .accessibilityAction { action() }
        .accessibilityAction(named:Text("Mở bảng điều khiển")) { menu() }
        .position(x:min(bounds.width-size/2,max(size/2,point.x+delta.width)),
                  y:min(bounds.height-size/2,max(size/2,point.y+delta.height)))
        .zIndex(delta == .zero ? 0 : 1)
    }
}

private struct ShortcutName: View {
    let command: WiFiCommand
    @AppStorage private var custom: String
    @State private var copied = false
    init(_ command: WiFiCommand) {
        self.command = command
        _custom = AppStorage(wrappedValue:"",command.storageKey)
    }
    var body: some View {
        HStack {
            VStack(alignment:.leading,spacing:5) {
                Text(command.title).font(.caption).foregroundStyle(.secondary)
                TextField(command.standard,text:$custom)
                    .textInputAutocapitalization(.never).autocorrectionDisabled()
                    .onChange(of:custom) { _ in copied = false }
            }
            Button {
                UIPasteboard.general.string = command.resolvedName(custom)
                copied = true
            } label: { Image(systemName:copied ? "checkmark" : "doc.on.doc").frame(width:42,height:42) }
                .buttonStyle(.borderless).accessibilityLabel("Sao chép tên " + command.title)
        }
    }
}

struct WiFiPanel: View {
    let inTab: Bool
    init(inTab: Bool = false) { self.inTab = inTab }
    @AppStorage("Infinity.wifi.show") private var shown = true
    @Environment(\.dismiss) private var dismiss
    @Environment(\.openURL) private var open
    @StateObject private var path = WiFiPath()
    @AppStorage("Infinity.wifi.ticks") private var ticks = 10
    @AppStorage("Infinity.wifi.mask") private var mask = 1
    @AppStorage("Infinity.wifi.positions") private var saved = Data()
    @AppStorage("Infinity.wifi.vpn") private var vpn = false
    @AppStorage("Infinity.wifi.diameter") private var diameter = 56.0
    @AppStorage("Infinity.wifi.opacity") private var opacity = 0.9
    @State private var status = ""
    @AppStorage("Infinity.wifi.combined") private var combined = true
    @State private var confirmOff = false
    private var time: String { WiFiCommand.display(ticks) }
    private func run(_ command: WiFiCommand) {
        WiFiLauncher.run(command,ticks:ticks,open:open) { _,text in status = text }
    }
    private var timer: some View {
        Section {
            HStack {
                Image(systemName:"timer").foregroundStyle(Color.accentColor)
                Text(time + " s").font(.system(size:36,weight:.semibold,design:.rounded)).monospacedDigit()
                Spacer()
                Stepper("Chỉnh từng 0,1 giây",value:$ticks,in:0...50).labelsHidden()
            }
            Slider(value:Binding(get:{ Double(WiFiCommand.bounded(ticks)) },set:{ ticks = Int($0.rounded()) }),
                   in:0...50,step:1).accessibilityLabel("Thời gian chờ").accessibilityValue(time+" giây")
            HStack {
                ForEach([0,5,10,20,50],id:\.self) { value in
                    Button(WiFiCommand.display(value)) { ticks = value }
                        .font(.subheadline.bold()).frame(maxWidth:.infinity,minHeight:34)
                        .background(Color.accentColor.opacity(ticks == value ? 0.28 : 0.07),in:Capsule())
                }
            }.buttonStyle(.borderless)
            Toggle("Kết nối VPN sau khi bật lại",isOn:$vpn)
            if vpn {
                Text(combined ? "Cần có điều kiện VPN trong phím tắt hẹn giờ." : "Cần thiết lập phím tắt hẹn giờ kèm VPN riêng.").font(.footnote).foregroundStyle(.secondary)
            }
            Button { run(vpn ? .timerVPN : .timer) } label: {
                Label(ticks == 0 ? "Tắt rồi bật lại ngay" : "Tắt Wi-Fi trong " + time + " giây",systemImage:"wifi")
                    .font(.headline).frame(maxWidth:.infinity,minHeight:38)
            }.buttonStyle(.borderedProminent)
            if !status.isEmpty { Text(status).font(.footnote).foregroundStyle(.secondary) }
        } header: {
            VStack(alignment:.leading,spacing:12) {
                if inTab { PageTitle("fakelag","wifi").foregroundColor(.white) }
                Label(path.label,systemImage:"network").font(.footnote.bold()).foregroundColor(Color.accentColor)
            }.textCase(nil)
        } footer: {
            Text("Cần thiết lập Phím tắt một lần. 0,0 s bỏ qua bước chờ. iOS có thể làm tròn thời gian. Kết nối lại có thể chậm hơn hoặc dùng dữ liệu di động. Nếu bị ngắt giữa chừng, bật lại Wi-Fi trong Cài đặt.")
        }
    }
    private var commands: some View {
        Section("Kết nối nhanh") {
            Button { run(.on) } label: { Label("Bật Wi-Fi ngay",systemImage:"wifi") }
            Button { run(.vpn) } label: { Label("Kết nối VPN",systemImage:"lock.shield") }
            Button(role:.destructive) { confirmOff = true } label: { Label("Tắt không hẹn giờ",systemImage:"wifi.slash") }
                .confirmationDialog("Wi-Fi sẽ tắt cho đến khi bạn bật lại.",isPresented:$confirmOff,titleVisibility:.visible) {
                    Button("Tắt Wi-Fi",role:.destructive) { run(.off) }
                    Button("Huỷ",role:.cancel) {}
                }
        }
    }
    private func keyBinding(_ key:FloatingKey) -> Binding<Bool> {
        Binding(get:{ mask & key.bit != 0 },set:{ enabled in
            if enabled { mask |= key.bit } else { mask &= ~key.bit }
            if mask == 0 { shown = false; mask = 1 }
        })
    }
    private var appearance: some View {
        Section("Nút nổi của Infinity") {
            Toggle("Hiện nút nổi trong Infinity",isOn:$shown)
            if shown {
                ForEach(FloatingKey.allCases) { key in
                    Toggle(isOn:keyBinding(key)) {
                        Label(key.label,systemImage:key.symbol)
                    }
                }
                Text("Kéo từng nút đến mép màn hình. Nhấn giữ để ẩn hoặc điều chỉnh. Nút hẹn giờ chạy khi chạm một lần.").font(.footnote).foregroundStyle(.secondary)
                Button("Đặt lại vị trí các nút") { saved = Data() }
            }
            HStack { Text("Kích thước"); Slider(value:$diameter,in:44...76,step:2) }
            HStack { Text("Độ rõ"); Slider(value:$opacity,in:0.4...1,step:0.05) }
        }
    }
    private var guide: some View {
        Section("Thiết lập lần đầu") {
            DisclosureGroup("Nút nổi trên ứng dụng khác") {
                Text("1. Mở Phím tắt, tạo Infinity WiFi và thêm tác vụ Lấy thời gian fakelag của Infinity. Tác vụ trả về số giây đã chọn ở đây.")
                Text("2. Thêm Đặt Wi-Fi → Tắt. Thêm Nếu thời gian lớn hơn 0. Bên trong Nếu, thêm Chờ và nhấn giữ số giây để chọn kết quả Lấy thời gian fakelag. Đặt Wi-Fi → Bật sau Kết thúc nếu để mức 0,0 giây vẫn bật lại.")
                Text("3. Chạy thử trong Phím tắt trước. Mở Cài đặt iPhone → Trợ năng → Cảm ứng → AssistiveTouch. Bật nút rồi gán Chạm một lần cho Infinity WiFi trong danh sách Phím tắt.")
                Text("4. Có thể gán Chạm hai lần cho Infinity WiFi On và Nhấn giữ cho Infinity VPN. iOS dùng một nút chung bên ngoài Infinity. Bạn có thể tắt các nút trong app để tránh trùng.")
                Button("Mở trình tạo Phím tắt") {
                    if let url = URL(string:"shortcuts://create-shortcut") { open(url) }
                }
            }
            DisclosureGroup("Nút bật, tắt và mẫu dự phòng") {
                Text("Tạo Infinity WiFi On và Infinity WiFi Off. Mỗi phím tắt chỉ có một tác vụ Đặt Wi-Fi → Bật hoặc Tắt tương ứng.")
                Text("Nếu iOS chưa hiện tác vụ của Infinity, dùng Số → Đầu vào phím tắt, sau đó Tính toán chia 10 thay bước 1. Dùng kết quả làm thời gian ở bước 2. Khi chạy từ AssistiveTouch, đặt Số cố định từ 0 đến 50 trước phép chia.")
            }
            DisclosureGroup("Thiết lập VPN cá nhân") {
                Text("Tạo Infinity VPN. Thêm Đặt VPN → Kết nối và chọn cấu hình đã cài trên máy. Nếu không có tác vụ này, dùng tác vụ kết nối của nhà cung cấp VPN.")
                Text("Trong Infinity WiFi, sau khi bật Wi-Fi, thêm Đọc tùy chọn VPN của fakelag. Nếu kết quả đúng, thêm Chạy phím tắt → Infinity VPN. Nếu cần, chờ mạng sẵn sàng trước khi kết nối.")
                Toggle("Dùng chung phím tắt hẹn giờ cho VPN",isOn:$combined)
                Text("Bật khi đã thêm điều kiện VPN bên trên. Nếu dùng 2 phím tắt riêng, tạo Infinity WiFi VPN với bước kết nối ở cuối.").font(.footnote)
                Text("Infinity không lưu mật khẩu hay cung cấp máy chủ VPN. Tốc độ tùy mạng và nhà cung cấp.")
            }
            DisclosureGroup("Tên phím tắt") {
                Text("Sao chép tên khi tạo, hoặc nhập đúng tên đã đặt. Để trống để dùng tên mặc định.").font(.footnote)
                ForEach(WiFiCommand.allCases) { command in ShortcutName(command) }
            }
        }
    }
    private var controls: some View {
        List {
            timer.listRowBackground(Ink.panel.opacity(0.90))
            guide.listRowBackground(Ink.panel.opacity(0.90))
            commands.listRowBackground(Ink.panel.opacity(0.90))
            appearance.listRowBackground(Ink.panel.opacity(0.90))
        }
        .listStyle(.insetGrouped)
        .scrollContentBackground(.hidden)
        .background(Ink.canvas.opacity(inTab ? 0.48 : 1))
    }
    var body: some View {
        if inTab { controls }
        else {
            NavigationStack {
                controls
                    .navigationTitle("Wi-Fi và VPN").navigationBarTitleDisplayMode(.inline)
                    .toolbar { ToolbarItem(placement:.confirmationAction) { Button("Xong") { dismiss() } } }
            }
        }
    }
}
#endif
