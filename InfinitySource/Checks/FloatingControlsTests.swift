import Foundation
#if canImport(FoundationNetworking)
import FoundationNetworking
#endif

#if !canImport(Combine)
// Stand-ins for observation only, so the same store logic can be tested on Linux.
protocol ObservableObject: AnyObject {}
@propertyWrapper struct Published<Value> {
    var wrappedValue:Value
}
#endif

@main
struct FloatingControlsTests {
    static func configuration(_ prefs:UserDefaults) throws {
        var board = FloatingBoard.load(prefs)
        precondition(board.buttons.map(\.action) == [.panel,.boost,.wifi])
        precondition(board.buttons[0].x == 1 && board.buttons[1].x == 0 && board.buttons[1].caption == "NB")
        let wf = board.buttons[2]
        precondition(wf.x == 0 && wf.y > board.buttons[1].y && wf.caption == "WF")
        for size in [CGSize(width:320,height:475), CGSize(width:390,height:664)] {
            let positions = board.positions(size)
            let nb = positions[board.buttons[1].id]!
            let pt = positions[wf.id]!
            precondition(pt.y - nb.y >= 60 && pt.x < size.width/2)
        }
        board.remove(wf.id)
        board.remove(board.buttons[1].id)
        board.remove(board.buttons[0].id)
        board.save(prefs)
        precondition(FloatingBoard.load(prefs).buttons.isEmpty)
        var first = FloatingControl(.pause)
        first.name = "  Chậm  "
        first.ticks = 8
        board.upsert(first)
        var second = board.duplicate(board.buttons[0])
        second.name = "Tiếp tục"
        second.ticks = 20
        second.color = FloatingControl.colors[3]
        second.jitterMS = 123
        second.diameter = 76
        board.upsert(second)
        precondition(board.buttons.count == 2 && second.id != first.id)
        precondition(board.buttons.first?.name == "Chậm" && board.buttons.first?.ticks == 8)
        board.move(second.id,to:CGPoint(x:90,y:162),in:CGSize(width:360,height:600))
        board.save(prefs)
        let restored = FloatingBoard.load(prefs)
        precondition(restored == board)
        precondition(restored.buttons[1].ticks == 20 && restored.buttons[1].jitterMS == 123)
        board.remove(first.id)
        board.save(prefs)
        precondition(FloatingBoard.load(prefs).buttons.map(\.id) == [second.id])
        board.remove(second.id)
        board.save(prefs)
        precondition(FloatingBoard.load(prefs).buttons.isEmpty)
        prefs.removeObject(forKey:FloatingBoard.key)
        let oldKey = "Infinity.floating.controls.v1"
        var kept = FloatingControl(.delay)
        kept.delayMS = 4700
        kept.visible = false
        kept.name = "Mẫu 1"
        var legacy = try JSONSerialization.jsonObject(with:JSONEncoder().encode(kept)) as! [String:Any]
        legacy.removeValue(forKey:"jitterMS")
        var retired = legacy
        retired["action"] = "toggle"
        retired["visible"] = true
        retired["id"] = UUID().uuidString
        let oldData = try JSONSerialization.data(withJSONObject:["shown":false,"buttons":[legacy,retired]])
        prefs.set(oldData,forKey:oldKey)
        let old = FloatingBoard.load(prefs)
        precondition(!old.shown && old.buttons.map(\.action) == [.panel,.delay,.boost,.wifi])
        precondition(old.buttons[1].id == kept.id && old.buttons[1].name == kept.name)
        precondition(!old.buttons[1].visible && old.buttons[1].delayMS == 4700)
        old.save(prefs)
        precondition(FloatingBoard.load(prefs) == old && prefs.data(forKey:oldKey) == oldData)
        prefs.removeObject(forKey:FloatingBoard.key)
        prefs.set(Data(#"{"shown":true,"buttons":[]}"#.utf8),forKey:oldKey)
        precondition(FloatingBoard.load(prefs).buttons.isEmpty)
        prefs.removeObject(forKey:oldKey)
        let prev = "Infinity.floating.controls.v2"
        var board121 = FloatingBoard(buttons:[FloatingControl(.panel),kept],shown:false)
        prefs.set(try JSONEncoder().encode(board121),forKey:prev)
        var migrated = FloatingBoard.load(prefs)
        precondition(migrated.buttons.map(\.action) == [.panel,.delay,.boost,.wifi] && !migrated.shown)
        precondition(Array(migrated.buttons.prefix(2)) == board121.buttons)
        migrated.remove(migrated.buttons.last!.id)
        migrated.remove(migrated.buttons.last!.id)
        migrated.save(prefs)
        precondition(FloatingBoard.load(prefs) == board121)
        prefs.removeObject(forKey:FloatingBoard.key)
        board121.buttons = []
        prefs.set(try JSONEncoder().encode(board121),forKey:prev)
        precondition(FloatingBoard.load(prefs).buttons.isEmpty)
        prefs.removeObject(forKey:prev)
        let v3Key = "Infinity.floating.controls.v3"
        let board122 = FloatingBoard(buttons:[kept],shown:true)
        let bytes = try JSONEncoder().encode(board122)
        prefs.set(bytes,forKey:v3Key)
        var upgraded = FloatingBoard.load(prefs)
        precondition(upgraded.buttons[0] == kept && upgraded.buttons.map(\.action) == [.delay,.wifi])
        precondition(!upgraded.buttons[1].visible && prefs.data(forKey:v3Key) == bytes)
        upgraded.remove(upgraded.buttons[1].id)
        upgraded.save(prefs)
        precondition(FloatingBoard.load(prefs) == board122)
        prefs.removeObject(forKey:FloatingBoard.key)
        prefs.set(try JSONEncoder().encode(FloatingBoard()),forKey:v3Key)
        precondition(FloatingBoard.load(prefs).buttons.isEmpty)
        prefs.removeObject(forKey:v3Key)
        print("PASS add, duplicate, edit, delete to zero, relaunch and v1/v2/v3 migration")
    }
    static func routes() {
        var combinations = 0
        for mask in 0..<32 {
            let satisfied = mask & 1 == 1, requires = mask & 2 == 2
            let wifi = mask & 4 == 4, cell = mask & 8 == 8, cable = mask & 16 == 16
            let route = InfinityRoute.current(satisfied:satisfied,requiresConnection:requires,
                                              wifi:wifi,cellular:cell,wired:cable)
            precondition(route.usesWiFi == (satisfied && wifi))
            precondition(!route.label.isEmpty && !route.symbol.isEmpty && !route.label.contains("tắt"))
            if !satisfied { precondition(route == (requires ? .waiting : .offline)) }
            if satisfied && wifi && cell { precondition(route == .mixed) }
            if satisfied && !wifi && cell { precondition(route == .cellular) }
            if satisfied && !wifi && !cell { precondition(route == (cable ? .wired : .other)) }
            combinations += 1
        }
        precondition(!InfinityRoute.checking.usesWiFi)
        print("PASS route labels for",combinations,"combinations, no radio state assumption")
    }
    static func geometry() {
        for size in [CGSize(width:320,height:475),CGSize(width:650,height:198),CGSize(width:390,height:720)] {
            var board = FloatingBoard()
            for i in 0..<8 {
                var item = FloatingControl()
                item.diameter = Double(44+5*i)
                item.x = 0.35
                item.y = 0.6
                board.upsert(item)
            }
            let layout = board.positions(size)
            precondition(layout.count == board.buttons.count)
            for a in board.buttons {
                let p = layout[a.id]!,r = CGFloat(a.diameter/2)
                precondition(p.x-r >= 0 && p.y-r >= 0 && p.x+r <= size.width && p.y+r <= size.height)
                for b in board.buttons where a.id != b.id {
                    let q = layout[b.id]!
                    precondition(hypot(p.x-q.x,p.y-q.y) >= r + CGFloat(b.diameter/2) + 4)
                }
            }
            for x in [0.0,size.width/2,size.width] {
                for y in [0.0,size.height/2,size.height] {
                    let rect = QuickPanelLayout.frame(around:CGPoint(x:x,y:y),diameter:84,in:size)
                    let compact = QuickPanelLayout.frame(around:CGPoint(x:x,y:y),diameter:84,in:size,compact:true)
                    precondition(compact.height <= 220 && compact.width <= 280)
                    precondition(CGRect(origin:.zero,size:size).contains(compact))
                    let button = CGRect(x:x-42,y:y-42,width:84,height:84)
                    precondition(!button.intersects(compact))
                    precondition(!button.intersects(rect))
                    precondition(rect.minX >= 8 && rect.maxX <= size.width-8)
                    precondition(rect.minY >= 8 && rect.maxY <= size.height-8)
                }
            }
            board.buttons[0].visible = false
            precondition(board.positions(size).count == 7)
            board.shown = false
            precondition(board.positions(size).isEmpty)
        }
        print("PASS eight freely positioned buttons, safe bounds, no overlap, hide")
    }
    static func limits() {
        for n in -1...51 {
            var item = FloatingControl(.pause)
            item.ticks = n
            item.normalize()
            let t = min(50,max(0,n))
            precondition(item.ticks == t && FloatingAction.display(n) == "\(t/10),\(t%10)")
        }
        var panel = FloatingControl()
        precondition(panel.caption == "FL" && panel.delayMS == 200 && panel.jitterMS == 50)
        panel.delayMS = Int.max
        panel.jitterMS = Int.max
        panel.normalize()
        precondition(panel.delayMS == 1000 && panel.jitterMS == 300)
        let p = LocalDelay(200,jitter:50)
        precondition(p.sample(offset:-200) == 150 && p.sample(offset:50) == 250)
        precondition(LocalDelay(0,jitter:50).sample(offset:-45) == 0)
        precondition(LocalDelay(1000,jitter:300).sample(offset:300) == 1300)
        precondition(LocalDelay(-1,jitter:-10).sample() == 0)
        for _ in 0..<1000 { precondition((150...250).contains(p.sample())) }
        print("PASS 51 pause values, FL defaults, delay bounds and jitter")
    }
    @MainActor
    static func storeTests(_ prefs:UserDefaults) async throws {
        let store = FloatingControlsStore(prefs)
        let gate = InfinityRequestDelay.shared
        let fl = store.board.buttons[0]
        let wf = store.board.buttons[2]
        store.activate(wf) { preconditionFailure("WF should open a panel") }
        precondition(store.panelID == wf.id && store.running == nil && !store.boost.enabled)
        store.enablePanel(fl.id,true)
        store.background()
        precondition(store.panelID == wf.id && store.running == nil)
        store.setShown(false)
        precondition(store.panelID == nil)
        store.setShown(true)
        store.activate(wf) {}
        store.visibility(wf)
        precondition(store.panelID == nil)
        store.activate(wf) {}
        precondition(store.panelID == nil)
        store.delete(wf)
        store.delete(store.board.buttons[1])
        let copy = store.board.duplicate(fl)
        store.save(copy)
        store.activate(fl) {}
        precondition(store.panelID == fl.id && store.running == nil)
        store.adjust(fl.id,delay:80,jitter:0)
        store.enablePanel(fl.id,true)
        store.activate(fl) {}
        precondition(store.panelID == nil && store.running == fl.id)
        let start = ContinuousClock.now
        try await gate.beforeRequest()
        precondition(start.duration(to:.now) >= .milliseconds(75))
        store.adjust(fl.id,delay:1000)
        let wait = Task { try await gate.beforeRequest() }
        for _ in 0..<100 where gate.count < 1 { try await Task.sleep(nanoseconds:1_000_000) }
        precondition(gate.count == 1)
        store.enablePanel(copy.id,true)
        try await wait.value
        precondition(gate.count == 0 && store.running == copy.id)
        store.enablePanel(fl.id,false)
        precondition(store.running == copy.id)
        store.enablePanel(copy.id,false)
        precondition(store.running == nil)
        store.enablePanel(copy.id,true)
        store.visibility(copy)
        precondition(store.running == nil)
        store.enablePanel(copy.id,true)
        precondition(store.running == nil)
        let saved = FloatingBoard.load(prefs)
        precondition(saved.buttons[0].delayMS == 1000 && saved.buttons[0].jitterMS == 0)
        precondition(saved.buttons[1].delayMS == 200 && saved.buttons[1].jitterMS == 50)
        store.activate(fl) {}
        store.enablePanel(fl.id,true)
        store.background()
        precondition(store.panelID == nil && store.running == nil)
        store.enablePanel(fl.id,true)
        store.delete(fl)
        precondition(store.running == nil)
        store.enablePanel(fl.id,true)
        precondition(store.running == nil)
        var pause = FloatingControl(.pause)
        pause.ticks = 2
        store.save(pause)
        store.activate(pause) {}
        precondition(store.running == pause.id && store.ends != nil)
        try await Task.sleep(nanoseconds:260_000_000)
        precondition(store.running == nil && store.ends == nil)
        store.activate(pause) {}
        store.activate(pause) {}
        precondition(store.running == nil)
        var timed = FloatingControl(.delay)
        timed.duration = 5
        store.save(timed)
        store.activate(timed) {}
        try await Task.sleep(nanoseconds:260_000_000)
        precondition(store.running == timed.id)
        store.setShown(false)
        precondition(store.running == nil && store.panelID == nil)
        store.setShown(true)
        pause.ticks = 0
        store.save(pause)
        store.activate(timed) {}
        store.activate(pause) {}
        precondition(store.running == nil && gate.count == 0)
        print("PASS FL open, toggle, live parameters, switching, visibility, deletion, timed stop, stale timers and background")
    }
    @MainActor
    static func netBoostTests(_ prefs:UserDefaults) async throws {
        prefs.removeObject(forKey:FloatingBoard.key)
        let store = FloatingControlsStore(prefs)
        let fl = store.board.buttons[0], nb = store.board.buttons[1]
        let service = store.boost
        precondition(!service.enabled && service.latest == nil)
        store.activate(nb) {}
        precondition(store.panelID == nb.id && !service.enabled)
        store.enableBoost(fl.id,true)
        precondition(!service.enabled)
        store.enableBoost(nb.id,true)
        precondition(service.enabled && service.requestsPriority(.manualWeather))
        precondition(service.requestsPriority(.publicIP) && !service.requestsPriority(.automaticWeather))
        precondition(FloatingControlsStore(prefs).boost.enabled)
        store.activate(nb) {}
        precondition(store.panelID == nil && service.enabled)
        store.enablePanel(fl.id,true)
        precondition(service.enabled && store.running == fl.id)
        store.background()
        precondition(service.enabled && store.running == nil)
        let other = store.board.duplicate(nb)
        store.save(other)
        store.visibility(nb)
        precondition(service.enabled)
        store.delete(other)
        precondition(!service.enabled)
        store.enableBoost(nb.id,true)
        precondition(!service.enabled)
        store.visibility(store.board.buttons[1])
        store.enableBoost(nb.id,true)
        store.setShown(false)
        precondition(!service.enabled)
        store.setShown(true)
        precondition(!service.enabled && !service.requestsPriority(.publicIP))
        print("PASS mirrored NB buttons, independent FL, persisted option and last-button shutdown")

        let url = URL(string:"https://example.invalid/test")!
        let base = URLRequest(url:url,cachePolicy:.reloadIgnoringLocalCacheData,timeoutInterval:10)
        let ok = HTTPURLResponse(url:url,statusCode:200,httpVersion:nil,headerFields:nil)!
        let response = Data("{}".utf8)
        _ = try await service.data(for:base,source:.publicIP) { request in
            precondition(request.networkServiceType == .default)
            return (response,ok)
        }
        precondition(service.latest?.priorityRequested == false && service.latest?.success == true)
        service.setEnabled(true)
        let normal = service.latest
        _ = try await service.data(for:base,source:.automaticWeather) { request in
            precondition(request.networkServiceType == .default)
            return (response,ok)
        }
        precondition(service.latest == normal)
        let gate = InfinityRequestDelay.shared
        gate.start(milliseconds:350,seconds:1)
        let begin = ContinuousClock.now
        let result = try await service.data(for:base,source:.manualWeather) { request in
            precondition(request.url == url && request.timeoutInterval == 10)
            precondition(request.cachePolicy == base.cachePolicy)
            #if canImport(Darwin)
            precondition(request.networkServiceType == .responsiveData)
            #endif
            try await Task.sleep(nanoseconds:30_000_000)
            return (response,ok)
        }
        precondition(result.0 == response && begin.duration(to:.now) >= .milliseconds(365))
        precondition(service.latest?.source == .manualWeather && service.latest?.priorityRequested == true)
        precondition((20..<300).contains(service.latest!.milliseconds))
        let previous = service.latest
        let cancelled = Task {
            try await service.data(for:base,source:.publicIP) { _ in fatalError("cancelled request sent") }
        }
        for _ in 0..<100 where gate.count < 1 { try await Task.sleep(nanoseconds:1_000_000) }
        precondition(gate.count == 1)
        cancelled.cancel()
        do { _ = try await cancelled.value; fatalError("expected cancellation") } catch is CancellationError {}
        precondition(service.latest == previous)
        let pending = Task {
            try await service.data(for:base,source:.publicIP) { request in
                precondition(request.networkServiceType == .default)
                return (response,ok)
            }
        }
        for _ in 0..<100 where gate.count < 1 { try await Task.sleep(nanoseconds:1_000_000) }
        precondition(gate.count == 1)
        service.setEnabled(false)
        gate.flush()
        _ = try await pending.value
        precondition(service.latest?.priorityRequested == false)
        do {
            _ = try await service.data(for:base,source:.publicIP) { _ in throw URLError(.timedOut) }
            fatalError("timeout was swallowed")
        } catch let error as URLError { precondition(error.code == .timedOut) }
        precondition(service.latest?.success == false && NetBoost(prefs).latest == nil)
        print("PASS offline transport, manual vs automatic, FL excluded from timing, late toggle, cancellation and failure")
    }
    @MainActor
    static func waitTests() async throws {
        let gate = InfinityRequestDelay.shared
        let clock = ContinuousClock()
        let first = clock.now
        gate.pause(ticks:4)
        let earlyRequest = Task { try await gate.beforeRequest() }
        try await Task.sleep(nanoseconds:210_000_000)
        try await gate.beforeRequest()
        try await earlyRequest.value
        let total = first.duration(to:clock.now)
        precondition(total >= .milliseconds(390) && total < .milliseconds(575))
        gate.pause(ticks:0)
        try await gate.beforeRequest()
        precondition(gate.count == 0)
        print("PASS shared pause deadline for early and late requests",total)
        gate.start(milliseconds:300,seconds:30)
        let start = clock.now
        try await gate.beforeRequest()
        let elapsed = start.duration(to:clock.now)
        precondition(elapsed >= .milliseconds(290))
        print("PASS local delay",elapsed)
        gate.start(milliseconds:5000,seconds:30)
        let a = Task { try await gate.beforeRequest() }
        let b = Task { try await gate.beforeRequest() }
        let c = Task { try await gate.beforeRequest() }
        for _ in 0..<100 where gate.count < 3 { try await Task.sleep(nanoseconds:1_000_000) }
        precondition(gate.count == 3)
        c.cancel()
        do { try await c.value; fatalError("cancelled request resumed") } catch is CancellationError {}
        precondition(gate.count == 2)
        let early = clock.now
        gate.flush()
        try await a.value
        try await b.value
        precondition(early.duration(to:clock.now) < .seconds(1) && gate.count == 0)
        gate.start(milliseconds:5000,seconds:1)
        let limit = clock.now
        try await gate.beforeRequest()
        let end = limit.duration(to:clock.now)
        precondition(end >= .milliseconds(980) && end < .seconds(3))
        try await gate.beforeRequest()
        precondition(gate.count == 0)
        gate.flush()
        print("PASS cancel, simultaneous wait, early release and timed stop")
    }
    @MainActor
    static func ob56Tests(_ prefs:UserDefaults) async throws {
        let domain=UserDefaults(suiteName:UUID().uuidString)!
        let defaults=SharedConfig.load(domain)
        precondition(defaults.delayMs == 200 && defaults.pingMs == 500 && defaults.jitterMs == 50)
        var c=defaults
        c.delayMs = 2100
        c.jitterMs = 650
        c.pingMs = 4200
        c.save(prefs)
        let store=FloatingControlsStore(prefs)
        precondition(store.ob56.delay.sample(offset:500)==2500 && store.ob56State == .stopped)
        precondition(store.ob56.delay.sample(offset:-500)==1500)
        c.mode = .fixed
        store.updateOB56(c)
        precondition(store.ob56.delay.sample(offset:-500)==3000)
        precondition(SharedConfig.load(prefs)==store.ob56)
        store.startOB56()
        let gate=InfinityRequestDelay.shared
        let wait=Task { try await gate.beforeRequest() }
        for _ in 0..<100 where gate.count<1 { try await Task.sleep(nanoseconds:1_000_000) }
        precondition(gate.count == 1)
        store.resetOB56()
        try await wait.value
        precondition(gate.count==0 && store.ob56State == .resetting)
        store.stopDelay()
        let second=FloatingControlsStore(prefs)
        second.startOB56()
        second.resetOB56()
        c.pingMs=30
        second.updateOB56(c)
        try await Task.sleep(nanoseconds:3_120_000_000)
        precondition(store.ob56State == .stopped && second.ob56State == .running)
        let start=ContinuousClock.now
        try await gate.beforeRequest()
        let elapsed=start.duration(to:.now)
        precondition(elapsed >= .milliseconds(27) && elapsed < .seconds(1))
        let button=FloatingControl(.panel)
        second.save(button)
        second.setShown(true)
        second.enablePanel(button.id,true)
        precondition(second.ob56State == .stopped && second.running == button.id)
        second.startOB56()
        precondition(second.running==nil && second.ob56State == .running)
        second.resetOB56()
        second.background()
        precondition(second.ob56State == .stopped && gate.count==0)
        print("PASS OB56 defaults, clamping, exclusivity, persistence, release, 3 s reset, cancellation, FL and background")
    }
    @MainActor
    static func main() async throws {
        let domain = "InfinityTests." + UUID().uuidString
        let prefs = UserDefaults(suiteName:domain)!
        defer { prefs.removePersistentDomain(forName:domain) }
        try configuration(prefs)
        routes()
        geometry()
        limits()
        try await storeTests(prefs)
        try await netBoostTests(prefs)
        try await waitTests()
        try await ob56Tests(prefs)
    }
}
