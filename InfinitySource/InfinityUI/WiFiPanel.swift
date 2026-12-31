// A path is the route available to this app, not the state of the Wi-Fi radio.
enum InfinityRoute: Equatable {
    case checking, offline, waiting, wifi, cellular, mixed, wired, other

    static func current(satisfied:Bool, requiresConnection:Bool, wifi:Bool,
                        cellular:Bool, wired:Bool) -> Self {
        guard satisfied else { return requiresConnection ? .waiting : .offline }
        if wifi && cellular { return .mixed }
        if wifi { return .wifi }
        if cellular { return .cellular }
        if wired { return .wired }
        return .other
    }
    var usesWiFi:Bool { self == .wifi || self == .mixed }
    var label:String {
        switch self {
        case .checking: return "Đang kiểm tra kết nối…"
        case .offline: return "Chưa có mạng khả dụng"
        case .waiting: return "Đang chờ kết nối"
        case .wifi: return "Đang dùng Wi-Fi"
        case .cellular: return "Đang dùng mạng di động"
        case .mixed: return "Wi-Fi và mạng di động"
        case .wired: return "Đang dùng mạng có dây"
        case .other: return "Đang dùng mạng khác"
        }
    }
    var symbol:String {
        switch self {
        case .wifi, .mixed: return "wifi"
        case .cellular: return "antenna.radiowaves.left.and.right"
        case .offline: return "exclamationmark.triangle"
        case .checking, .waiting: return "clock"
        default: return "network"
        }
    }
}

#if os(iOS)
import SwiftUI
import UIKit
import Network
#if compiler(>=6.2) && canImport(Accessibility)
import Accessibility
#endif

// One monitor per workspace, shared by the tab and every WF button.
@MainActor
final class ConnectionPath: ObservableObject {
    @Published private(set) var route:InfinityRoute = .checking
    private let monitor = NWPathMonitor()

    init() {
        monitor.pathUpdateHandler = { [weak self] path in
            let value = InfinityRoute.current(
                satisfied:path.status == .satisfied,
                requiresConnection:path.status == .requiresConnection,
                wifi:path.usesInterfaceType(.wifi),
                cellular:path.usesInterfaceType(.cellular),
                wired:path.usesInterfaceType(.wiredEthernet))
            DispatchQueue.main.async { [weak self] in
                guard let self, self.route != value else { return }
                self.route = value
            }
        }
        monitor.start(queue:DispatchQueue(label:"Infinity.activePath"))
    }
    deinit { monitor.cancel() }
}

private struct SettingsLinkButton: View {
    @Environment(\.openURL) private var openURL
    @State private var failed = false

    var body:some View {
        VStack(alignment:.leading,spacing:6) {
            Button {
                guard let url = URL(string:UIApplication.openSettingsURLString) else {
                    failed = true
                    return
                }
                openURL(url) { accepted in failed = !accepted }
            } label: {
                Label("Mở Cài đặt của Infinity",systemImage:"gearshape")
                    .font(.subheadline.bold()).frame(maxWidth:.infinity,minHeight:44)
            }.buttonStyle(.bordered)
            if failed {
                Text("Không mở được Cài đặt. Trên iPhone, vào Cài đặt → Wi-Fi.").hint()
            }
        }
    }
}

private struct OutsideWiFiGuide: View {
    @Environment(\.dismiss) private var dismiss
    @State private var failed = false
    @State private var opening = false

    @ViewBuilder private var openSetup:some View {
        #if compiler(>=6.2) && canImport(Accessibility)
        if #available(iOS 26.0, *) {
            Button {
                opening = true
                failed = false
                Task { @MainActor in
                    defer { opening = false }
                    do {
                        try await AccessibilitySettings.openSettings(for:.assistiveTouch)
                    } catch {
                        failed = true
                    }
                }
            } label: {
                Label("Mở AssistiveTouch",systemImage:"arrow.up.forward.app")
            }.buttonStyle(AccentButton()).disabled(opening)
            if failed {
                Text("iOS chưa mở được mục này. Hãy dùng đường dẫn ở trên.").hint()
            }
        }
        #endif
    }

    var body:some View {
        NavigationStack {
            ScrollView {
                VStack(alignment:.leading,spacing:16) {
                    VStack(alignment:.leading,spacing:11) {
                        Label("Infinity Wi-Fi",systemImage:"wifi.circle.fill").font(.headline)
                        Text("Máy jailbreak rootless cần cài riêng gói Infinity Wi-Fi (.deb). WF của hệ thống có viền màu, kéo để di chuyển và giữ để sửa.").hint()
                        Text("Chọn Mở bảng, Bật / tắt hoặc Hẹn giờ. Chọn + Nút để đặt nhiều mốc riêng từ 0,0 đến 5,0 giây.").hint()
                        Text("Nếu thấy WF ? hoặc không bật lại được, kiểm tra Cài đặt → Wi-Fi. Mạng di động có thể tiếp tục truyền dữ liệu.").hint()
                    }.surface()
                    Text("Tùy chọn có sẵn trên iOS").font(.headline)
                    VStack(alignment:.leading,spacing:11) {
                        Label("1. Bật nút của iOS",systemImage:"hand.tap.fill").font(.headline)
                        Text("Vào Cài đặt → Trợ năng → Cảm ứng → AssistiveTouch. Bật AssistiveTouch để dùng nút nổi khi chuyển ứng dụng.").hint()
                        openSetup
                    }.surface()
                    VStack(alignment:.leading,spacing:10) {
                        Label("2. Bật hoặc tắt bằng Siri",systemImage:"mic.fill").font(.headline)
                        Text("Nếu máy đã bật Siri, trong AssistiveTouch hãy gán Nhấn giữ → Siri. Khi ở ứng dụng khác, nhấn giữ nút nổi của iOS rồi nói “Tắt Wi-Fi” hoặc “Bật Wi-Fi” theo ngôn ngữ Siri trên máy.").hint()
                        Text("Làm theo yêu cầu xác nhận của Siri. Khả năng nhận lệnh tùy thiết bị, ngôn ngữ và kết nối. Kiểm tra công tắc Wi-Fi trong Cài đặt.").hint()
                    }.surface()
                    VStack(alignment:.leading,spacing:10) {
                        Label("Ngắt kết nối nhanh",systemImage:"switch.2").font(.headline)
                        Text("Trong AssistiveTouch, chọn Chạm một lần → Trung tâm điều khiển. Nếu muốn giữ menu hiện tại, hãy gán cho Chạm hai lần.").hint()
                        Text("Khi dùng ứng dụng khác, chạm nút AssistiveTouch rồi chạm Wi-Fi để ngắt hoặc kết nối lại. iPhone có thể chuyển sang dữ liệu di động.").hint()
                    }.surface()
                    VStack(alignment:.leading,spacing:10) {
                        Label("Dùng công tắc Wi-Fi",systemImage:"wifi").font(.headline)
                        Text("Dùng công tắc trong Cài đặt → Wi-Fi. Nếu mở trang Infinity bên dưới, hãy quay lại màn hình chính của Cài đặt rồi chọn Wi-Fi.").hint()
                        SettingsLinkButton()
                    }.surface()
                    Text("Các nút trong Infinity được quản lý riêng với nút WF của hệ thống.").hint()
                }.padding(16)
            }
            .background(Ink.canvas.ignoresSafeArea())
            .navigationTitle("Nút nổi ngoài ứng dụng")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement:.confirmationAction) { Button("Xong") { dismiss() } } }
        }
    }
}

struct WiFiSetupEntry: View {
    @State private var show = false
    var body:some View {
        Button { show = true } label: {
            HStack(spacing:12) {
                RoundIcon(name:"hand.tap.fill")
                VStack(alignment:.leading,spacing:4) {
                    Text("Nút nổi ngoài ứng dụng").font(.headline).foregroundColor(.white)
                    Text("Infinity Wi-Fi · Gói riêng cho máy jailbreak").hint()
                }
                Spacer()
                Image(systemName:"chevron.right")
            }.multilineTextAlignment(.leading).surface(13)
        }.buttonStyle(.plain).sheet(isPresented:$show) { OutsideWiFiGuide() }
    }
}

struct QuickWiFiPanel: View {
    let item:FloatingControl
    @EnvironmentObject private var path:ConnectionPath
    @EnvironmentObject private var model:FloatingControlsStore
    @State private var showGuide = false
    private var tint:Color { Ink.rgb(item.color) }
    var body:some View {
        VStack(spacing:0) {
            HStack {
                Text(item.title).font(.headline).lineLimit(1)
                Spacer()
                Button { model.panelID = nil } label: {
                    Image(systemName:"xmark.circle.fill").font(.title2).frame(width:44,height:44)
                }.buttonStyle(.plain).accessibilityLabel("Đóng bảng Wi-Fi")
            }.padding(.leading,16).padding(.trailing,4)
            ScrollView(showsIndicators:false) {
                VStack(alignment:.leading,spacing:10) {
                    Label(path.route.label,systemImage:path.route.symbol)
                        .font(.subheadline.bold()).foregroundColor(path.route.usesWiFi ? tint : .white)
                    Text("WF hiển thị mạng Infinity đang dùng. Để bật hoặc tắt Wi-Fi, vào Cài đặt → Wi-Fi.").hint()
                    Button { showGuide = true } label: {
                        Label("Nút nổi ngoài ứng dụng",systemImage:"hand.tap")
                    }.buttonStyle(AccentButton())
                    SettingsLinkButton()
                    Text("Từ trang Infinity, quay lại màn hình chính của Cài đặt rồi chọn Wi-Fi.").font(.caption).foregroundColor(Ink.muted)
                }.padding(.horizontal,14).padding(.bottom,12)
            }
        }
        .padding(.top,4).foregroundColor(.white)
        .background(Ink.panel,in:RoundedRectangle(cornerRadius:22,style:.continuous))
        .overlay(RoundedRectangle(cornerRadius:22,style:.continuous)
            .stroke(path.route.usesWiFi ? tint.opacity(0.72) : Ink.stroke,lineWidth:1))
        .shadow(color:.black.opacity(0.42),radius:14,y:6)
        .sheet(isPresented:$showGuide) { OutsideWiFiGuide() }
    }
}
#endif
