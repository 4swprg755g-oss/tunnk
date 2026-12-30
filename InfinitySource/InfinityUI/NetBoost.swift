import Foundation
#if canImport(Combine)
import Combine
#endif
#if canImport(FoundationNetworking)
import FoundationNetworking
#endif

/// Applies a request-level scheduling hint to interactive work in this app.
/// Stores only the preference. Timing data is transient and contains no URL or IP.
@MainActor
final class NetBoost: ObservableObject {
    enum Source { case publicIP, manualWeather, automaticWeather }
    struct Reading: Equatable {
        let source: Source
        let priorityRequested: Bool
        let milliseconds: Int
        let success: Bool
    }

    static let shared = NetBoost(.standard)
    private static let key = "Infinity.netboost.interactive"
    private let prefs:UserDefaults
    @Published private(set) var enabled:Bool
    @Published private(set) var latest:Reading?

    init(_ prefs:UserDefaults) {
        self.prefs = prefs
        enabled = prefs.bool(forKey:Self.key)
    }

    func setEnabled(_ value:Bool) {
        guard value != enabled else { return }
        enabled = value
        prefs.set(value,forKey:Self.key)
    }

    // Automatic weather updates should never ask for interactive scheduling.
    func requestsPriority(_ source:Source) -> Bool {
        enabled && source != .automaticWeather
    }

    typealias Transport = (URLRequest) async throws -> (Data,URLResponse)

    func data(for original:URLRequest, source:Source,
              transport:Transport = { try await URLSession.shared.data(for:$0) }) async throws -> (Data,URLResponse) {
        try await InfinityRequestDelay.shared.beforeRequest()
        try Task.checkCancellation()
        let priority = requestsPriority(source)
        var request = original
        #if canImport(Darwin)
        if priority { request.networkServiceType = .responsiveData }
        #endif
        // Use the preference in effect at dispatch time, even if the user
        // toggles NB again while the request is in flight.
        let start = ContinuousClock.now
        func record(_ success:Bool) {
            guard source != .automaticWeather, !Task.isCancelled else { return }
            let dt = start.duration(to:.now).components
            let ms = dt.seconds * 1000 + dt.attoseconds / 1_000_000_000_000_000
            latest = Reading(source:source,priorityRequested:priority,milliseconds:Int(ms),success:success)
        }
        do {
            let result = try await transport(request)
            try Task.checkCancellation()
            let code = (result.1 as? HTTPURLResponse)?.statusCode ?? 0
            record((200..<300).contains(code))
            return result
        } catch {
            if !(error is CancellationError) && (error as? URLError)?.code != .cancelled {
                record(false)
            }
            throw error
        }
    }
}
