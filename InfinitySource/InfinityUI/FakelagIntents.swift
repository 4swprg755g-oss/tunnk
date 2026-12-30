import AppIntents
import Foundation

// The system button can invoke these in a shortcut without opening the editor.
struct FakelagDelayIntent: AppIntent {
    static var title: LocalizedStringResource = "Lấy thời gian fakelag"
    static var description = IntentDescription("Trả về số giây đã chọn trong Infinity, từ 0 đến 5.")
    static var openAppWhenRun: Bool = false

    func perform() async throws -> some IntentResult & ReturnsValue<Double> {
        let value = UserDefaults.standard.object(forKey:"Infinity.wifi.ticks") as? Int ?? 10
        return .result(value: Double(WiFiCommand.bounded(value)) / 10.0)
    }
}

struct FakelagVPNIntent: AppIntent {
    static var title: LocalizedStringResource = "Đọc tùy chọn VPN của fakelag"
    static var description = IntentDescription("Cho biết bạn có chọn kết nối VPN sau hẹn giờ hay không.")
    static var openAppWhenRun: Bool = false

    func perform() async throws -> some IntentResult & ReturnsValue<Bool> {
        return .result(value: UserDefaults.standard.bool(forKey:"Infinity.wifi.vpn"))
    }
}
