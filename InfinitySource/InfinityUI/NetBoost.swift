import Foundation
#if canImport(FoundationNetworking)
import FoundationNetworking
#endif

/// No delay queue. iOS treats responsiveData as a hint on interactive requests.
struct NetBoost {
    enum Source { case publicIP, manualWeather, automaticWeather }
    static let shared = NetBoost()
    typealias Transport = (URLRequest) async throws -> (Data,URLResponse)

    func data(for original:URLRequest, source:Source,
              transport:Transport = { try await URLSession.shared.data(for:$0) }) async throws -> (Data,URLResponse) {
        try Task.checkCancellation()
        var request = original
        #if canImport(Darwin)
        if source != .automaticWeather { request.networkServiceType = .responsiveData }
        #endif
        return try await transport(request)
    }
}
