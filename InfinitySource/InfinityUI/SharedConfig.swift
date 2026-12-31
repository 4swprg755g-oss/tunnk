import Foundation

// Same scalar names as the OB56 profile. This build has no App Group entitlement.
// The caller supplies its own preference domain. Never force unwrap a shared suite.
struct SharedConfig: Equatable {
    enum Mode: Int { case dynamic, fixed }

    var mode:Mode = .dynamic
    var delayMs = 200
    var jitterMs = 50
    var pingMs = 500

    mutating func normalize() {
        delayMs = min(2000,max(0,delayMs))
        jitterMs = min(500,max(0,jitterMs))
        pingMs = min(3000,max(0,pingMs))
    }
    static func load(_ store:UserDefaults) -> Self {
        let row = store.dictionary(forKey:"OB56.profile.v1") ?? [:]
        var c = Self()
        c.mode = Mode(rawValue:row["mode"] as? Int ?? 0) ?? .dynamic
        c.delayMs = row["delayMs"] as? Int ?? c.delayMs
        c.jitterMs = row["jitterMs"] as? Int ?? c.jitterMs
        c.pingMs = row["pingMs"] as? Int ?? c.pingMs
        c.normalize()
        return c
    }
    func save(_ store:UserDefaults) {
        var c = self
        c.normalize()
        store.set(["mode":c.mode.rawValue, "delayMs":c.delayMs,
                   "jitterMs":c.jitterMs, "pingMs":c.pingMs],forKey:"OB56.profile.v1")
    }
    var delay:LocalDelay {
        var c = self
        c.normalize()
        return c.mode == .fixed ? LocalDelay(c.pingMs) : LocalDelay(c.delayMs,jitter:c.jitterMs)
    }
    var label:String {
        mode == .fixed ? "\(pingMs) ms cố định" : "\(delayMs) ms  ±\(jitterMs) ms"
    }
}
