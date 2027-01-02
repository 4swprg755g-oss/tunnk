import Foundation
#if canImport(FoundationNetworking)
import FoundationNetworking
#endif

enum WiFiMeasurement {
    // The first request warms up HTTPS. It isn't included in the median.
    static let sizes = [0,0,0,0,0,0,WiFiSample.bytes]
    typealias Fetch = (_ request:URLRequest) async throws -> (Int,Int,Double)

    static func measure(fetch:Fetch, progress:(Int) async -> Void) async throws -> WiFiSample {
        var times=[Double]()
        var downloadSeconds=0.0
        for (index,size) in sizes.enumerated() {
            try Task.checkCancellation()
            guard let url=URL(string:"https://speed.cloudflare.com/__down?bytes=\(size)") else {
                throw WiFiError.sample
            }
            var request=URLRequest(url:url,cachePolicy:.reloadIgnoringLocalCacheData,timeoutInterval:12)
            request.allowsCellularAccess=false
            request.setValue("no-cache",forHTTPHeaderField:"Cache-Control")
            request.setValue("identity",forHTTPHeaderField:"Accept-Encoding")
            let (status,bytes,seconds)=try await fetch(request)
            try Task.checkCancellation()
            guard status==200,bytes==size,seconds.isFinite,seconds>0 else { throw WiFiError.sample }
            if index>0 && size==0 { times.append(seconds*1000) }
            if size>0 { downloadSeconds=seconds }
            await progress(index+1)
        }
        return try WiFiSample(delays:times,bytes:WiFiSample.bytes,seconds:downloadSeconds)
    }

    static func run(progress:@escaping (Int) async -> Void) async throws -> WiFiSample {
        let config=URLSessionConfiguration.ephemeral
        config.allowsCellularAccess=false
        config.httpShouldSetCookies=false
        config.httpCookieStorage=nil
        config.urlCache=nil
        config.timeoutIntervalForResource=18
        let session=URLSession(configuration:config)
        defer { session.invalidateAndCancel() }
        return try await measure(fetch:{ request in
            let start=ContinuousClock.now
            let (data,response)=try await session.data(for:request)
            let interval=start.duration(to:.now).components
            guard let http=response as? HTTPURLResponse, http.url?.host==request.url?.host,
                  http.url?.scheme=="https" else { throw WiFiError.sample }
            let secs=Double(interval.seconds)+Double(interval.attoseconds)/1e18
            return (http.statusCode,data.count,secs)
        },progress:progress)
    }
}
