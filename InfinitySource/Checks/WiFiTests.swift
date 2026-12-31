import Foundation
#if canImport(FoundationNetworking)
import FoundationNetworking
#endif

@main
struct WiFiTests {
    static func main() async throws {
        try testProfile()
        try testWiFiDirect()
        try await testMeasurement()
        try await testTransport()
    }

    static func testProfile() throws {
        let base = try WiFiEndpoint(host:"  VPN.Example.ORG\n",username:" account ")
        precondition(base.host=="vpn.example.org" && base.remoteID==base.host)
        precondition(base.username=="account" && base.localID==base.username)
        for name in ["", "https://test.example", "a..example", "name.example:443",
                     "a@b.example", "a.b/c", "bad-.org", "256.1.1.1", "1.2.3.4\0a"] {
            do {
                _ = try WiFiEndpoint(host:name,username:"test")
                fatalError("Bad host accepted")
            } catch WiFiError.host {}
        }
        for user in [" ", "a\nb", String(repeating:"A",count:256)] {
            do {
                _ = try WiFiEndpoint(host:"192.0.2.1",username:user)
                fatalError("Bad user accepted")
            } catch WiFiError.login {}
        }
        do {
            _ = try WiFiEndpoint(host:"vpn.example.net",remoteID:"https://a.b",username:"test")
            fatalError("Bad identity accepted")
        } catch WiFiError.identity {}
        let dst = try WiFiEndpoint(host:"2001:db8::2", remoteID:"id.example.net", localID:"local@example.org",
                                   username:"test&demo")
        let bytes=try dst.profile()
        let xml=String(decoding:bytes,as:UTF8.self)
        for key in ["Password","SharedSecret","CertificateUUID","PayloadCertificateUUID","DNS","PrivateKey"] {
            precondition(!xml.contains(key))
        }
        typealias Map = [String:Any]
        let p = try PropertyListSerialization.propertyList(from:bytes,format:nil) as! Map
        precondition(p["PayloadType"] as? String=="Configuration")
        precondition(p["PayloadRemovalDisallowed"] as? Bool==false)
        let payload=p["PayloadContent"] as! [Map]
        precondition(payload.count==1)
        let vpn=payload[0]
        precondition(vpn["PayloadType"] as? String=="com.apple.vpn.managed" && vpn["VPNType"] as? String=="IKEv2")
        precondition((vpn["IPv4"] as! Map)["OverridePrimary"] as? Int==1)
        let ike=vpn["IKEv2"] as! Map
        precondition(ike["AuthName"] as? String==dst.username)
        precondition(ike["RemoteAddress"] as? String==dst.host && ike["RemoteIdentifier"] as? String==dst.remoteID)
        precondition(ike["LocalIdentifier"] as? String==dst.localID && ike["AuthenticationMethod"] as? String=="None")
        precondition(ike["ExtendedAuthEnabled"] as? Int==1 && ike["OnDemandEnabled"] as? Int==1)
        precondition(ike["OnDemandRules"] as? [[String:String]] == [
            ["Action":"Connect","InterfaceTypeMatch":"WiFi"], ["Action":"Disconnect"]
        ])
        let entitlements=try Data(contentsOf:URL(fileURLWithPath:"Infinity.entitlements"))
        let e=try PropertyListSerialization.propertyList(from:entitlements,format:nil) as! Map
        precondition(e["com.apple.developer.networking.vpn.api"] as? [String]==["allow-vpn"])
        print("PASS IKEv2 credentials, network rules and profile export without a password")
    }

    static func testWiFiDirect() throws {
        let json = #"{"SchemaVersion":2,"Whitelist":["Nhà 1","Nhà 1"," Work ","work"],"Port":7890,"HttpProbeUrl":"https://example.invalid"}"#
        let names=try WiFiDirect.parse(Data(json.utf8))
        precondition(names==["Nhà 1"," Work ","work"])
        let endpoint=try WiFiEndpoint(host:"vpn.example.org",username:"account",directNetworks:names)
        let data=try endpoint.profile()
        let text=String(decoding:data,as:UTF8.self)
        precondition(!text.contains("example.invalid") && !text.contains("7890"))
        typealias Map=[String:Any]
        let p=try PropertyListSerialization.propertyList(from:data,format:nil) as! Map
        let ike=(p["PayloadContent"] as! [Map])[0]["IKEv2"] as! Map
        let rules=ike["OnDemandRules"] as! [Map]
        precondition(rules.count==3 && rules[0]["SSIDMatch"] as? [String]==names)
        precondition(rules[0]["Action"] as? String=="Disconnect" && rules[0]["InterfaceTypeMatch"] as? String=="WiFi")
        precondition(rules[1] as? [String:String]==["Action":"Connect","InterfaceTypeMatch":"WiFi"])
        precondition(rules[2] as? [String:String]==["Action":"Disconnect"])
        for bad in [#"{"SchemaVersion":3,"Whitelist":[]}"#, #"{"Whitelist":["a",""]}"#,
                    #"{"Whitelist":["a\nb"]}"#, #"{"Whitelist":[10]}"#, "[]",
                    #"{"Whitelist":["12345678901234567890123456789012é"]}"#] {
            do {
                _ = try WiFiDirect.parse(Data(bad.utf8))
                fatalError("Invalid Wi-Fi list accepted")
            } catch WiFiError.networkList {} catch WiFiError.networkName {}
        }
        let empty=try WiFiDirect.parse(Data(#"{"SchemaVersion":2,"Whitelist":[]}"#.utf8))
        precondition(empty.isEmpty)
        if let file=CommandLine.arguments.dropFirst().first {
            let imported=try WiFiDirect.parse(Data(contentsOf:URL(fileURLWithPath:file)))
            print("Pilot config.json · \(imported.count) names")
        }
        print("PASS SSID exclusions, priority, empty list, malformed imports and no proxy settings")
    }

    static func testMeasurement() async throws {
        var call=0
        var steps=[Int]()
        let expected=[0,0,0,0,0,0,4_000_000]
        let timing=[1.0,0.05,0.01,0.02,0.04,0.03,0.5]
        let result=try await WiFiMeasurement.measure(fetch:{ request in
            precondition(!request.allowsCellularAccess)
            precondition(request.cachePolicy == .reloadIgnoringLocalCacheData)
            precondition(request.url?.absoluteString=="https://speed.cloudflare.com/__down?bytes=\(expected[call])")
            defer { call+=1 }
            return (200,expected[call],timing[call])
        },progress:{ steps.append($0) })
        precondition(call==7 && steps==Array(1...7))
        precondition(result.responseMS==30 && result.rateMbps==64)
        precondition(result.samples==[50,10,20,40,30])
        let previous=try WiFiSample(delays:[31,36,45,50,51],bytes:4_000_000,seconds:1)
        let comparison=result.comparison(to:previous)
        precondition(comparison.contains("phản hồi giảm") && comparison.contains("tải tăng"))
        precondition(result.comparison(to:result).contains("gần như cũ"))
        precondition(WiFiSample.display(0.01)=="<0,1")
        for bad in [(302,0,0.01),(200,500,0.02),(200,0,0.0),(200,0,Double.infinity)] {
            do {
                _ = try await WiFiMeasurement.measure(fetch:{ _ in bad },progress:{ _ in fatalError() })
                fatalError("Unusable sample accepted")
            } catch WiFiError.sample {}
        }
        do {
            _ = try await WiFiMeasurement.measure(fetch:{ _ in (200,0,0.1) },progress:{ _ in })
            fatalError("Truncated download accepted")
        } catch WiFiError.sample {}
        let cancelled = Task {
            try await WiFiMeasurement.measure(fetch:{ _ in (200,0,0.1) },progress:{ step in
                precondition(step==1)
                withUnsafeCurrentTask { $0?.cancel() }
            })
        }
        do {
            _ = try await cancelled.value
            fatalError("Cancellation ignored")
        } catch is CancellationError {}
        print("PASS Wi-Fi only, HTTPS median, Mbps, validation and cancellation on simulated responses")
    }

    static func testTransport() async throws {
        let url=URL(string:"https://example.org/")!
        let input=URLRequest(url:url)
        var count=0
        for source in [NetBoost.Source.publicIP,.manualWeather,.automaticWeather] {
            let (out,_)=try await NetBoost.shared.data(for:input,source:source,transport:{ request in
                precondition(request.url==url)
                #if canImport(Darwin)
                precondition(request.networkServiceType == (source == .automaticWeather ? .default : .responsiveData))
                #endif
                count+=1
                return (Data([42]),URLResponse(url:url,mimeType:nil,expectedContentLength:1,textEncodingName:nil))
            })
            precondition(out==Data([42]))
        }
        precondition(count==3)
        print("PASS direct transport with no added delay queue")
    }
}
