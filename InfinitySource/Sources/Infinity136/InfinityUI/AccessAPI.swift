import Foundation
import Security

struct AccessFailure: LocalizedError {
    let text: String
    init(_ text: String) { self.text = text }
    var errorDescription: String? { text }
}

enum InfinitySecrets {
    static func query(_ account: String) -> [String:Any] {
        [kSecClass as String:kSecClassGenericPassword,
         kSecAttrService as String:(Bundle.main.bundleIdentifier ?? "Infinity") + ".access.v1",
         kSecAttrAccount as String:account]
    }
    static func read(_ account:String) throws -> String? {
        var q=query(account)
        q[kSecReturnData as String] = true
        q[kSecMatchLimit as String] = kSecMatchLimitOne
        var result:CFTypeRef?
        let code=SecItemCopyMatching(q as CFDictionary,&result)
        if code == errSecItemNotFound { return nil }
        guard code == errSecSuccess, let data=result as? Data,
              let value=String(data:data,encoding:.utf8),!value.isEmpty else {
            throw AccessFailure("Không đọc được Keychain. Kiểm tra chữ ký ứng dụng và mở khóa máy.")
        }
        return value
    }
    static func set(_ value:String?,account:String) throws {
        let q=query(account)
        if let value {
            let attrs:[String:Any] = [kSecValueData as String:Data(value.utf8),
                                     kSecAttrAccessible as String:kSecAttrAccessibleWhenUnlockedThisDeviceOnly]
            var status=SecItemUpdate(q as CFDictionary,attrs as CFDictionary)
            if status == errSecItemNotFound {
                status=SecItemAdd(q.merging(attrs){ _,new in new } as CFDictionary,nil)
            }
            guard status==errSecSuccess else { throw AccessFailure("Không lưu được khóa trên thiết bị này. Kiểm tra chữ ký IPA.") }
        } else {
            let status=SecItemDelete(q as CFDictionary)
            guard status==errSecSuccess || status==errSecItemNotFound else { throw AccessFailure("Không xóa được khóa.") }
        }
    }
}

final class AccessAPI: NSObject, URLSessionTaskDelegate, @unchecked Sendable {
    static let shared=AccessAPI()
    private static let url="https://infinity-access-tuan2319v.steven-thoma-3632.chatgpt.site/v1/"
    private struct Failure:Decodable { let message:String }
    func urlSession(_ session:URLSession,task:URLSessionTask,willPerformHTTPRedirection response:HTTPURLResponse,
                    newRequest request:URLRequest,completionHandler:@escaping (URLRequest?)->Void) {
        completionHandler(nil)
    }
    private lazy var session:URLSession = {
        let c=URLSessionConfiguration.ephemeral
        c.httpShouldSetCookies=false
        c.urlCache=nil
        c.timeoutIntervalForRequest=10
        c.timeoutIntervalForResource=12
        return URLSession(configuration:c,delegate:self,delegateQueue:nil)
    }()
    @MainActor func post<T:Decodable>(_ route:String,key:String,body:[String:Any]=[:]) async throws -> T {
        guard let url=URL(string:Self.url+route), !key.isEmpty else { throw AccessFailure("Thiếu khóa truy cập.") }
        var request=URLRequest(url:url)
        request.httpMethod="POST"
        request.setValue("136",forHTTPHeaderField:"X-Infinity-Build")
        request.setValue("application/json",forHTTPHeaderField:"Content-Type")
        request.setValue(key,forHTTPHeaderField:route.hasPrefix("admin/") ? "X-Infinity-Admin" : "X-Infinity-Device")
        request.httpBody=try JSONSerialization.data(withJSONObject:body,options:[.withoutEscapingSlashes])
        let (data,res)=try await session.data(for:request)
        guard let http=res as? HTTPURLResponse, http.statusCode==200,
              let payload=try? JSONDecoder().decode(T.self,from:data) else {
            if let failure=try? JSONDecoder().decode(Failure.self,from:data) {
                throw AccessFailure(failure.message)
            }
            if let code=(res as? HTTPURLResponse)?.statusCode,
               code == 401 || code == 403 || (300..<400).contains(code) {
                throw AccessFailure("Máy chủ chưa cho phép ứng dụng kết nối (HTTP \(code)). Chủ máy chủ cần kiểm tra quyền truy cập API.")
            }
            throw AccessFailure("Không truy cập được dịch vụ cấp quyền. Hãy kiểm tra kết nối rồi thử lại.")
        }
        return payload
    }
}

import CryptoKit

// UUIDv8 carries the existing 80-bit installation ID and a 40-bit check suffix.
// The Keychain secret, never this displayed value, authenticates the device.
enum InstallationID {
    static func uuid(_ id:String) -> String {
        guard id.utf8.count==20, id.allSatisfy({$0.isHexDigit}) else { return "" }
        let check=SHA256.hash(data:Data(("Infinity-UUID:"+id).utf8)).prefix(5).map{String(format:"%02X",$0)}.joined()
        var digits=Array(id+check)
        digits.insert("8",at:12)
        digits.insert("8",at:16)
        for n in [20,16,12,8] { digits.insert("-",at:n) }
        return String(digits)
    }
    static func parse(_ text:String) -> String? {
        let value=text.uppercased().filter { !$0.isWhitespace && $0 != "-" }
        guard value.allSatisfy({$0.isHexDigit}) else { return nil }
        if value.utf8.count==20 { return value }
        guard value.utf8.count==32 else { return nil }
        var digits=Array(value)
        digits.remove(at:16)
        digits.remove(at:12)
        let id=String(digits.prefix(20))
        return uuid(id).replacingOccurrences(of:"-",with:"")==value ? id:nil
    }
}
struct ServiceNotice:Decodable {
    let revision,paused,waiting:Int
    let notice,update_url:String
    let background:String?
    let min_build:Int?
    let avatar:[String:[[Float]]]?
    let magic_layout:Int?
    let maintenance_theme:String?
    var url:URL? {
        guard let u=URL(string:update_url), u.scheme?.lowercased()=="https", u.host != nil else { return nil }
        return u
    }
}
struct ManagedText:Codable,Identifiable,Equatable {
    var name,text:String
    var id:String { name }
}

import SwiftUI
import UIKit

/// The same sRGB rendering is used in the admin preview and on the device.
struct InfinityFill: View {
    let code:String
    static func color(_ code:String) -> Color {
        let rgb=UInt32(code.dropFirst(),radix:16) ?? 0x104B60
        return Color(.sRGB,red:Double((rgb >> 16) & 255)/255,
                     green:Double((rgb >> 8) & 255)/255,blue:Double(rgb & 255)/255)
    }
    static func code(_ color:Color) -> String? {
        var r:CGFloat=0,g:CGFloat=0,b:CGFloat=0,a:CGFloat=0
        guard UIColor(color).getRed(&r,green:&g,blue:&b,alpha:&a) else {return nil}
        func byte(_ x:CGFloat)->Int {Int((max(0,min(1,x))*255).rounded())}
        return String(format:"#%02X%02X%02X",byte(r),byte(g),byte(b))
    }
    var body:some View {
        ZStack {
            Self.color(code)
            LinearGradient(colors:[Color.black.opacity(0.52),Color.black.opacity(0.76)],
                           startPoint:.topLeading,endPoint:.bottomTrailing)
        }.allowsHitTesting(false).accessibilityHidden(true)
    }
}
