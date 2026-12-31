import Foundation
import NetworkExtension
import Security

/// Keep only a persistent reference in the VPN configuration. A fresh item is
/// staged for each edit so that cancelling the system prompt preserves the old one.
private enum WiFiSecret {
    private static let service = (Bundle.main.bundleIdentifier ?? WiFiEndpoint.profileID) + ".ikev2"
    static func add(_ password:String) throws -> Data {
        guard !password.isEmpty else { throw WiFiError.password }
        let query:[String:Any] = [
            kSecClass as String:kSecClassGenericPassword,
            kSecAttrService as String:service,
            kSecAttrAccount as String:UUID().uuidString,
            kSecAttrAccessible as String:kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly,
            kSecValueData as String:Data(password.utf8),
            kSecReturnPersistentRef as String:true
        ]
        var result:CFTypeRef?
        guard SecItemAdd(query as CFDictionary,&result) == errSecSuccess, let ref=result as? Data
        else { throw WiFiError.keychain }
        return ref
    }
    static func eraseOwned(_ ref:Data?) {
        guard let ref else { return }
        let match:[String:Any] = [kSecValuePersistentRef as String:ref,
                                  kSecReturnAttributes as String:true]
        var attrs:CFTypeRef?
        guard SecItemCopyMatching(match as CFDictionary,&attrs) == errSecSuccess,
              let row=attrs as? [String:Any],row[kSecAttrService as String] as? String == service
        else { return }
        SecItemDelete([kSecValuePersistentRef as String:ref] as CFDictionary)
    }
}

@MainActor
final class AutomaticVPN {
    private let manager=NEVPNManager.shared()

    private var existing:NEVPNProtocolIKEv2? {
        guard manager.localizedDescription == WiFiEndpoint.name else { return nil }
        return manager.protocolConfiguration as? NEVPNProtocolIKEv2
    }
    var endpoint:WiFiEndpoint? {
        guard let cfg=existing, let host=cfg.serverAddress,let account=cfg.username else { return nil }
        return try? WiFiEndpoint(host:host,remoteID:cfg.remoteIdentifier ?? "",
                                 localID:cfg.localIdentifier ?? "",username:account,
                                 directNetworks:directNetworks)
    }
    private var directNetworks:[String] {
        guard let first=manager.onDemandRules?.first as? NEOnDemandRuleDisconnect,
              first.interfaceTypeMatch == .wiFi else { return [] }
        return first.ssidMatch ?? []
    }
    private var wifiOnly:Bool {
        let i=directNetworks.isEmpty ? 0 : 1
        guard let rules=manager.onDemandRules,rules.count == i+2 else { return false }
        return rules[i] is NEOnDemandRuleConnect && rules[i].interfaceTypeMatch == .wiFi &&
            rules[i].ssidMatch?.isEmpty != false &&
            rules[i+1] is NEOnDemandRuleDisconnect && rules[i+1].interfaceTypeMatch == .any &&
            rules[i+1].ssidMatch?.isEmpty != false
    }
    var status:NEVPNStatus { manager.connection.status }
    var connection:NEVPNConnection { manager.connection }
    var configured:Bool { existing != nil && manager.isEnabled && manager.isOnDemandEnabled && wifiOnly }

    func load() async throws {
        do { try await manager.loadFromPreferences() }
        catch { throw WiFiError.unsupported }
        if manager.protocolConfiguration != nil && existing == nil { throw WiFiError.foreign }
    }

    func install(_ endpoint:WiFiEndpoint,password:String) async throws {
        try await load()
        let previous = existing?.passwordReference
        let ref = try WiFiSecret.add(password)
        let config=NEVPNProtocolIKEv2()
        config.serverAddress=endpoint.host
        config.remoteIdentifier=endpoint.remoteID
        config.localIdentifier=endpoint.localID
        config.username=endpoint.username
        config.authenticationMethod = .none
        config.useExtendedAuthentication=true
        config.passwordReference=ref
        config.disconnectOnSleep=false
        config.disableMOBIKE=false

        let connect=NEOnDemandRuleConnect()
        connect.interfaceTypeMatch = .wiFi
        let otherwise=NEOnDemandRuleDisconnect()
        otherwise.interfaceTypeMatch = .any

        manager.localizedDescription=WiFiEndpoint.name
        manager.protocolConfiguration=config
        var rules=[NEOnDemandRule]()
        if !endpoint.directNetworks.isEmpty {
            let direct=NEOnDemandRuleDisconnect()
            direct.interfaceTypeMatch = .wiFi
            direct.ssidMatch=endpoint.directNetworks
            rules.append(direct)
        }
        rules.append(connect)
        rules.append(otherwise)
        manager.onDemandRules=rules
        manager.isOnDemandEnabled=true
        manager.isEnabled=true
        do {
            try await manager.saveToPreferences()
        } catch {
            WiFiSecret.eraseOwned(ref)
            try? await manager.loadFromPreferences()
            throw WiFiError.unsupported
        }
        // iOS may need its own approval step. Never report a live connection
        // just because the settings were saved, or start it on cellular.
        do { try await load() } catch { throw WiFiError.verification }
        guard configured, self.endpoint == endpoint, existing?.passwordReference == ref else {
            throw WiFiError.verification
        }
        if previous != ref { WiFiSecret.eraseOwned(previous) }
    }
}
