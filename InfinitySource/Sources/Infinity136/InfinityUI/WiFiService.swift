import Foundation
import Combine
import Network
import NetworkExtension

@MainActor
final class WiFiService:ObservableObject {
    private let monitor=NWPathMonitor()
    private let vpn=AutomaticVPN()
    enum Route:Equatable {
        case checking, wifi, mobile, other, offline
        var label:String {
            switch self {
            case .checking: return "Đang kiểm tra"
            case .wifi: return "Đang dùng Wi-Fi"
            case .mobile: return "Dữ liệu di động"
            case .other: return "Mạng khác"
            case .offline: return "Ngoại tuyến"
            }
        }
        init(_ path:Network.NWPath) {
            if path.status != .satisfied { self = .offline }
            else if path.usesInterfaceType(.wifi) { self = .wifi }
            else if path.usesInterfaceType(.cellular) { self = .mobile }
            else { self = .other }
        }
    }

    @Published private(set) var route:Route = .checking
    @Published private(set) var endpoint:WiFiEndpoint?
    @Published private(set) var configured=false
    @Published private(set) var connected=false
    @Published private(set) var status="Đang kiểm tra cấu hình"
    @Published private(set) var saving=false
    @Published private(set) var loadError:String?
    @Published private(set) var sample:WiFiSample?
    @Published private(set) var previous:WiFiSample?
    @Published private(set) var measurementError:String?
    @Published private(set) var progress:Int?
    private var checking=false
    private var test:Task<Void,Never>?
    private var generation=UUID()
    private var lastStatus:NEVPNStatus?
    private var observation:AnyCancellable?

    init() {
        monitor.pathUpdateHandler = { [weak self] path in
            let newRoute=Route(path)
            Task { @MainActor in self?.receive(newRoute) }
        }
        monitor.start(queue:DispatchQueue(label:"Infinity.WiFi.Route"))
        observation=NotificationCenter.default.publisher(for:.NEVPNStatusDidChange,object:vpn.connection)
            .sink { [weak self] _ in Task { @MainActor in self?.readStatus() } }
    }
    deinit { monitor.cancel(); test?.cancel() }

    private func receive(_ value:Route) {
        if route != value {
            let measuring = progress != nil
            cancelTest()
            measurementError=measuring ? "Mạng vừa thay đổi. Hãy đo lại khi Wi-Fi ổn định." : nil
            sample=nil
            previous=nil
        }
        route=value
        if endpoint != nil { readStatus() }
    }

    func refresh() async {
        guard !saving, !checking else { return }
        checking=true
        defer { checking=false }
        do {
            try await vpn.load()
            update()
        } catch {
            loadError=error.localizedDescription
            endpoint=nil
            configured=false
            connected=false
            status="Chưa đọc được VPN của Infinity"
        }
    }
    func install(_ settings:WiFiEndpoint, password:String) async throws {
        guard !saving, !checking else { throw WiFiError.busy }
        cancelTest()
        saving=true
        defer { saving=false }
        do {
            try await vpn.install(settings,password:password)
            update()
        } catch {
            if let err=error as? WiFiError, case .unsupported=err { loadError=err.localizedDescription }
            throw error
        }
    }
    private func update() {
        loadError=nil
        endpoint=vpn.endpoint
        configured=vpn.configured
        readStatus()
    }
    private func readStatus() {
        guard loadError == nil else { return }
        let state=vpn.status
        if lastStatus != state {
            if lastStatus != nil {
                if progress != nil {
                    measurementError="Trạng thái VPN vừa thay đổi. Hãy đo lại khi kết nối ổn định."
                }
                cancelTest()
                if let sample { previous=sample }
                sample=nil
            }
            lastStatus=state
        }
        connected=false
        guard endpoint != nil else { status="Chưa cấu hình trong app"; return }
        guard configured else { status="Kiểm tra cấu hình trong Cài đặt"; return }
        switch state {
        case .connected: status="VPN đã kết nối"; connected=true
        case .connecting: status="Đang kết nối"
        case .disconnecting: status="Đang ngắt kết nối"
        case .reasserting: status="Đang khôi phục"
        case .invalid: status="Cấu hình không khả dụng"
        case .disconnected:
            status=route == .wifi ? "VPN chưa kết nối" : "Chờ Wi-Fi"
        @unknown default: status="Chưa rõ trạng thái"
        }
    }
    func cancelTest() {
        test?.cancel()
        test=nil
        generation=UUID()
        progress=nil
    }
    func measure() {
        guard route == .wifi, !saving, progress == nil else { return }
        let id=UUID()
        generation=id
        measurementError=nil
        progress=0
        test=Task { @MainActor [weak self] in
            defer {
                if let self, self.generation == id {
                    self.progress=nil
                    self.test=nil
                }
            }
            do {
                let result=try await WiFiMeasurement.run { [weak self] completed in
                    self?.advance(id,completed)
                }
                guard let self, self.generation==id, !Task.isCancelled else { return }
                self.readStatus()
                guard self.generation==id else { return }
                if let sample=self.sample { self.previous=sample }
                self.sample=result
            } catch {
                guard let self,self.generation==id,!Task.isCancelled else { return }
                self.measurementError=WiFiError.sample.localizedDescription
            }
        }
    }
    private func advance(_ id:UUID,_ step:Int) {
        if generation == id { progress=step }
    }
}
