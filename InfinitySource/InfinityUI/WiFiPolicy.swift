import Foundation
#if canImport(Darwin)
import Darwin
#else
import Glibc
#endif

enum WiFiError: LocalizedError {
    case host, identity, login, password, keychain, unsupported, busy, foreign, verification, sample
    case networkName, networkList
    var errorDescription:String? {
        switch self {
        case .host: return "Nhập tên máy chủ hoặc địa chỉ IP, không kèm giao thức hay cổng."
        case .identity: return "Kiểm tra ID máy chủ trên chứng chỉ và ID máy khách từ nhà cung cấp."
        case .login: return "Cần tên tài khoản IKEv2 của bạn."
        case .password: return "Cần mật khẩu IKEv2 để lưu cấu hình trên iPhone."
        case .keychain: return "iOS không lưu được mật khẩu vào Chuỗi khóa. Hãy mở khóa máy và thử lại."
        case .unsupported: return "iOS chưa cho phép lưu VPN trong ứng dụng. Kiểm tra quyền Personal VPN khi ký hoặc xuất tệp cấu hình."
        case .busy: return "Đang cập nhật cấu hình VPN."
        case .foreign: return "Đã có cấu hình khác. Infinity sẽ không ghi đè cấu hình này."
        case .verification: return "iOS đã nhận yêu cầu nhưng chưa xác nhận được cấu hình. Kiểm tra trong Cài đặt → VPN."
        case .sample: return "Phép đo chưa hoàn tất. Kiểm tra Wi-Fi, trang đăng nhập mạng và máy chủ VPN."
        case .networkName: return "Tên Wi-Fi cần từ 1 đến 32 byte UTF-8, không chứa ký tự điều khiển."
        case .networkList: return "Cần tệp config.json của WiFi Proxy Pilot có danh sách Whitelist, tối đa 1 MiB."
        }
    }
}

// Only import SSID names. Gateway addresses, proxy ports and probe URLs are never used.
enum WiFiDirect {
    private struct Pilot:Decodable {
        let SchemaVersion:Int?
        let Whitelist:[String]
    }
    static let byteLimit=1_048_576
    static func parse(_ data:Data) throws -> [String] {
        guard data.count <= byteLimit,
              let file=try? JSONDecoder().decode(Pilot.self,from:data),
              (1...2).contains(file.SchemaVersion ?? 1) else { throw WiFiError.networkList }
        return try validated(file.Whitelist)
    }
    static func validated(_ names:[String]) throws -> [String] {
        var seen=Set<Data>()
        return try names.filter { name in
            guard (1...32).contains(name.utf8.count),
                  !name.unicodeScalars.contains(where:CharacterSet.controlCharacters.contains)
            else { throw WiFiError.networkName }
            return seen.insert(Data(name.utf8)).inserted
        }
    }
}

struct WiFiEndpoint: Equatable {
    let host:String
    let remoteID:String
    let localID:String
    let username:String
    let directNetworks:[String]
    static let name = "Infinity Wi-Fi"
    static let profileID = "com.tuan2319v.infinity.wifi.ikev2"

    init(host:String,remoteID:String="",localID:String="",username:String,directNetworks:[String]=[]) throws {
        let trim = CharacterSet.whitespacesAndNewlines
        let server=host.trimmingCharacters(in:trim).lowercased()
        let account=username.trimmingCharacters(in:trim)
        let remote=remoteID.trimmingCharacters(in:trim)
        let local=localID.trimmingCharacters(in:trim)
        guard Self.validHost(server) else { throw WiFiError.host }
        guard Self.validText(account) else { throw WiFiError.login }
        guard remote.isEmpty || Self.validHost(remote),
              local.isEmpty || Self.validText(local) else { throw WiFiError.identity }
        self.host=server
        self.username=account
        self.remoteID=remote.isEmpty ? server : remote
        self.localID=local.isEmpty ? account : local
        self.directNetworks=try WiFiDirect.validated(directNetworks)
    }

    private static func validText(_ s:String) -> Bool {
        !s.isEmpty && s.utf8.count <= 255 && !s.unicodeScalars.contains { CharacterSet.controlCharacters.contains($0) }
    }
    private static func validHost(_ host:String) -> Bool {
        guard validText(host), host.utf8.count <= 253 else { return false }
        var ip4=in_addr()
        var ip6=in6_addr()
        if host.withCString({ inet_pton(AF_INET,$0,&ip4)==1 || inet_pton(AF_INET6,$0,&ip6)==1 }) { return true }
        let parts=host.split(separator:".",omittingEmptySubsequences:false)
        guard parts.count>1, parts.last?.contains(where:{ $0.isLetter })==true else { return false }
        return parts.allSatisfy { s in
            (1...63).contains(s.utf8.count) && s.first != "-" && s.last != "-" &&
                s.allSatisfy { $0.isASCII && ($0.isLetter || $0.isNumber || $0 == "-") }
        }
    }

    // iOS installs this alternative only after explicit approval in Settings.
    // There is deliberately no password input in the export path.
    func profile() throws -> Data {
        var rules=[[String:Any]]()
        if !directNetworks.isEmpty {
            rules.append(["Action":"Disconnect","InterfaceTypeMatch":"WiFi","SSIDMatch":directNetworks])
        }
        rules.append(["Action":"Connect","InterfaceTypeMatch":"WiFi"])
        rules.append(["Action":"Disconnect"])
        let ike:[String:Any]=[
            "RemoteAddress":host,"RemoteIdentifier":remoteID,"LocalIdentifier":localID,
            "AuthenticationMethod":"None","ExtendedAuthEnabled":1,"AuthName":username,
            "OnDemandEnabled":1,
            "OnDemandRules":rules
        ]
        let vpn:[String:Any]=[
            "PayloadType":"com.apple.vpn.managed","PayloadVersion":1,
            "PayloadUUID":"AB29E998-B5B4-4C96-A43D-34181361F23C",
            "PayloadIdentifier":Self.profileID+".vpn","PayloadDisplayName":Self.name,
            "UserDefinedName":Self.name,"VPNType":"IKEv2","IKEv2":ike,
            "IPv4":["OverridePrimary":1]
        ]
        let obj:[String:Any]=[
            "PayloadType":"Configuration","PayloadVersion":1,"PayloadIdentifier":Self.profileID,
            "PayloadUUID":"1DDAF60F-C777-40B9-A7CA-23D3071370BC",
            "PayloadDisplayName":Self.name,
            "PayloadDescription":"VPN IKEv2 qua \(host). Số Wi-Fi đi trực tiếp: \(directNetworks.count). Bạn có thể gỡ trong Cài đặt.",
            "PayloadRemovalDisallowed":false,"PayloadContent":[vpn]
        ]
        return try PropertyListSerialization.data(fromPropertyList:obj,format:.xml,options:0)
    }
}

struct WiFiSample:Equatable {
    static let bytes = 4_000_000
    let responseMS:Double
    let rateMbps:Double
    let samples:[Double]
    let date:Date

    init(delays:[Double], bytes:Int, seconds:Double) throws {
        guard delays.count == 5, delays.allSatisfy({$0.isFinite && $0>0}),
              bytes == Self.bytes, seconds.isFinite, seconds>0 else { throw WiFiError.sample }
        let speed = Double(bytes)*8/seconds/1_000_000
        guard speed.isFinite else { throw WiFiError.sample }
        samples=delays
        responseMS=delays.sorted()[2]
        rateMbps=speed
        date=Date()
    }
    static func display(_ v:Double) -> String {
        if v < 0.1 { return "<0,1" }
        return String(format:"%.1f",locale:Locale(identifier:"vi_VN"),v)
    }
    func comparison(to old:WiFiSample) -> String {
        let diffMS = responseMS - old.responseMS
        let diffSpeed = rateMbps - old.rateMbps
        func change(_ delta:Double,_ unit:String) -> String {
            if abs(delta) < 0.1 { return "gần như cũ" }
            let direction = delta > 0 ? "tăng " : "giảm "
            return direction + Self.display(abs(delta)) + " " + unit
        }
        return "So với lần trước, thời gian phản hồi " + change(diffMS,"ms") +
            ", tốc độ tải " + change(diffSpeed,"Mbps") + "."
    }
}
