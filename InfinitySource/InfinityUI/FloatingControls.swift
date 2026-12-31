import Foundation

enum FloatingAction: String, Codable, CaseIterable, Identifiable {
    case panel, boost, wifi, pause, delay, manager
    var opensPanel:Bool { self == .panel || self == .boost || self == .wifi }
    var id: String { rawValue }
    var title: String {
        switch self {
        case .panel: return "Bảng FL"
        case .boost: return "NetBoost"
        case .wifi: return "Wi-Fi"
        case .pause: return "Tạm dừng yêu cầu"
        case .delay: return "Độ trễ có hẹn giờ"
        case .manager: return "Quản lý nút"
        }
    }
    var symbol: String {
        switch self {
        case .panel: return "waveform.path.ecg"
        case .boost: return "bolt.circle.fill"
        case .wifi: return "wifi"
        case .pause: return "pause.fill"
        case .delay: return "timer"
        case .manager: return "slider.horizontal.3"
        }
    }
    var defaultLabel: String {
        switch self {
        case .panel: return "FL"
        case .boost: return "NB"
        case .wifi: return "WF"
        case .pause: return "Tạm dừng"
        case .delay: return "Độ trễ"
        case .manager: return "Sửa nút"
        }
    }
    static func bounded(_ ticks:Int) -> Int { min(50,max(0,ticks)) }
    static func display(_ ticks:Int) -> String {
        let t = bounded(ticks)
        return "\(t / 10),\(t % 10)"
    }
}

struct LocalDelay: Equatable {
    let base: Int
    let jitter: Int

    init(_ milliseconds:Int, jitter:Int = 0) {
        base = min(5000,max(0,milliseconds))
        self.jitter = min(500,max(0,jitter))
    }
    func sample(offset:Int) -> Int {
        min(5000,max(0,base + min(jitter,max(-jitter,offset))))
    }
    func sample() -> Int { sample(offset:Int.random(in:(-jitter)...jitter)) }
}

struct FloatingControl: Codable, Identifiable, Equatable {
    static let colors = [0x56E6CE,0x6FC5FF,0xB9A1FF,0xFF94C7,0xFFB46A,0xFCE479,0xA7E779,0xF5F7FF]
    static let symbols = FloatingAction.allCases.map(\.symbol) +
        ["bolt.fill","dot.radiowaves.left.and.right","sparkles","arrow.triangle.2.circlepath","star.fill"]
    var id = UUID()
    var action: FloatingAction
    var name = ""
    var icon = ""
    var color = FloatingControl.colors[0]
    var diameter = 60.0
    var opacity = 0.95
    var visible = true
    var showText = true
    var ticks = 8
    var jitterMS = 50
    var delayMS = 200
    var duration = 30
    var x = 1.0
    var y = 0.58

    var title: String { name.isEmpty ? action.title : name }
    var symbol: String { icon.isEmpty ? action.symbol : icon }
    var caption: String {
        if !name.isEmpty { return name }
        if action == .pause { return FloatingAction.display(ticks) + "s" }
        if action == .delay { return "\(delayMS)ms" }
        return action.defaultLabel
    }
    var detail: String {
        switch action {
        case .pause: return ticks == 0 ? "Tiếp tục ngay" : "Chờ " + FloatingAction.display(ticks) + " giây"
        case .panel: return "\(delayMS) ms · ±\(jitterMS) ms"
        case .delay: return "\(delayMS) ms trong \(duration) giây"
        case .boost: return "Ưu tiên yêu cầu trong Infinity"
        case .wifi: return "Xem kết nối và mở Cài đặt"
        case .manager: return action.title
        }
    }
    init(_ action:FloatingAction = .panel) {
        self.action = action
        if action.opensPanel {
            diameter = 56
            y = 0.14
            if action == .boost {
                x = 0
                color = Self.colors[1]
            } else if action == .wifi {
                x = 0
                y = 0.27
                color = Self.colors[0]
            }
        } else if action == .delay {
            delayMS = 300
        }
    }
    mutating func normalize() {
        name = String(name.trimmingCharacters(in:.whitespacesAndNewlines).prefix(16))
        if !Self.symbols.contains(icon) { icon = "" }
        if !Self.colors.contains(color) { color = Self.colors[0] }
        diameter = min(84,max(44,diameter))
        opacity = min(1,max(0.35,opacity))
        ticks = FloatingAction.bounded(ticks)
        delayMS = min(action == .panel ? 1000 : 5000,max(0,delayMS))
        jitterMS = min(300,max(0,jitterMS))
        duration = min(300,max(1,duration))
        x = min(1,max(0,x))
        y = min(1,max(0,y))
    }
}

struct FloatingBoard: Codable, Equatable {
    static let key = "Infinity.floating.controls.v4"
    private static let v3Key = "Infinity.floating.controls.v3"
    private static let v2Key = "Infinity.floating.controls.v2"
    private static let previousKey = "Infinity.floating.controls.v1"
    var buttons: [FloatingControl] = []
    var shown = true

    // Keep the previous preferences untouched for people reverting the app.
    // Retired actions cannot be executed. Preserve the supported controls,
    // including the choice to hide the board or to delete all buttons.
    private static func migrate(_ data:Data) -> Self? {
        guard let json = try? JSONSerialization.jsonObject(with:data) as? [String:Any],
              let rows = json["buttons"] as? [[String:Any]] else { return nil }
        var result = Self(shown:json["shown"] as? Bool ?? true)
        var hadVisible = false
        for var row in rows {
            guard let action = row["action"] as? String, action == "delay" || action == "manager" else {
                hadVisible = hadVisible || row["visible"] as? Bool == true
                continue
            }
            row["jitterMS"] = 0
            if let bytes = try? JSONSerialization.data(withJSONObject:row),
               let item = try? JSONDecoder().decode(FloatingControl.self,from:bytes) {
                result.upsert(item)
            }
        }
        if !rows.isEmpty && (hadVisible || result.buttons.isEmpty) {
            var fl = FloatingControl()
            fl.visible = hadVisible
            result.buttons.insert(fl,at:0)
        }
        result.shown = json["shown"] as? Bool ?? true
        return result
    }
    private mutating func addOnUpgrade(_ action:FloatingAction) {
        guard !buttons.isEmpty, !buttons.contains(where: { $0.action == action }) else { return }
        var button = FloatingControl(action)
        button.visible = buttons.contains(where: { $0.visible })
        buttons.append(button)
    }
    static func load(_ prefs:UserDefaults) -> Self {
        for version in [key,v3Key,v2Key] {
            guard let bytes = prefs.data(forKey:version),
                  var board = try? JSONDecoder().decode(Self.self,from:bytes) else { continue }
            var seen = Set<UUID>()
            board.buttons = board.buttons.filter { seen.insert($0.id).inserted }
            for i in board.buttons.indices { board.buttons[i].normalize() }
            if version == v2Key { board.addOnUpgrade(.boost) }
            if version != key { board.addOnUpgrade(.wifi) }
            return board
        }
        if let old = prefs.data(forKey:previousKey), var board = migrate(old) {
            board.addOnUpgrade(.boost)
            board.addOnUpgrade(.wifi)
            return board
        }
        let visible = prefs.object(forKey:"Infinity.wifi.show") as? Bool ?? true
        let deletedAll = (prefs.object(forKey:"Infinity.wifi.mask") as? Int) == 0
        return Self(buttons:deletedAll ? [] : [FloatingControl(),FloatingControl(.boost),FloatingControl(.wifi)],shown:visible)
    }
    func save(_ prefs:UserDefaults) {
        if let data = try? JSONEncoder().encode(self) { prefs.set(data,forKey:Self.key) }
    }
    mutating func upsert(_ item:FloatingControl) {
        var edited = item
        edited.normalize()
        if let index = buttons.firstIndex(where: { $0.id == item.id }) {
            buttons[index] = edited
        } else {
            buttons.append(edited)
            if edited.visible { shown = true }
        }
    }
    mutating func remove(_ id:UUID) { buttons.removeAll { $0.id == id } }
    func duplicate(_ item:FloatingControl) -> FloatingControl {
        var copy = item
        copy.id = UUID()
        copy.visible = true
        copy.y = item.y > 0.80 ? item.y - 0.16 : item.y + 0.16
        return copy
    }
    mutating func move(_ id:UUID, to point:CGPoint, in size:CGSize) {
        guard let i = buttons.firstIndex(where: { $0.id == id }) else { return }
        let pad = CGFloat(buttons[i].diameter / 2) + 5
        buttons[i].x = Double(min(1,max(0,(point.x-pad)/max(1,size.width-2*pad))))
        buttons[i].y = Double(min(1,max(0,(point.y-pad)/max(1,size.height-2*pad))))
    }
    // Keep the requested position when possible. For collisions, search the
    // closest free point and never stack two touch targets on top of one another.
    func positions(_ size:CGSize) -> [UUID:CGPoint] {
        guard shown else { return [:] }
        var placed: [(CGPoint,CGFloat)] = []
        var output: [UUID:CGPoint] = [:]
        for item in buttons where item.visible {
            let radius = CGFloat(item.diameter/2), pad = radius + 5
            let width = size.width - 2*pad, height = size.height - 2*pad
            guard width >= 0 && height >= 0 else { continue }
            let target = CGPoint(x:pad+width*CGFloat(item.x),y:pad+height*CGFloat(item.y))
            func free(_ point:CGPoint) -> Bool {
                placed.allSatisfy { p,r in hypot(p.x-point.x,p.y-point.y) >= radius+r+4 }
            }
            var best:CGPoint?
            if free(target) { best = target }
            else {
                var distance = CGFloat.greatestFiniteMagnitude
                let cols = max(1,Int(ceil(width/18))), rows = max(1,Int(ceil(height/18)))
                for ix in 0...cols {
                    for iy in 0...rows {
                        let p = CGPoint(x:pad+width*CGFloat(ix)/CGFloat(cols),y:pad+height*CGFloat(iy)/CGFloat(rows))
                        let d = hypot(p.x-target.x,p.y-target.y)
                        if d < distance && free(p) { distance = d; best = p }
                    }
                }
            }
            if let p = best { placed.append((p,radius)); output[item.id] = p }
        }
        return output
    }
}

// Layout is local to the current scene. Only the controls themselves receive touches.
enum QuickPanelLayout {
    static func frame(around anchor:CGPoint, diameter:Double, in size:CGSize, compact:Bool = false) -> CGRect {
        let gap = CGFloat(diameter/2) + 8
        let sideRoom = max(anchor.x,size.width-anchor.x) - gap - 8
        let verticalRoom = max(anchor.y,size.height-anchor.y) - gap - 8
        let preferredHeight:CGFloat = compact ? 220 : 300
        let beside = sideRoom >= 238 && (sideRoom >= 280 || verticalRoom < preferredHeight)
        var w = max(0,min(280,size.width - 16))
        var h = max(0,min(preferredHeight,size.height - 16))
        if beside { w = min(w,sideRoom) }
        else if verticalRoom >= 140 { h = min(h,verticalRoom) }
        let x:CGFloat
        let y:CGFloat
        if beside {
            x = anchor.x > size.width / 2 ? anchor.x - gap - w : anchor.x + gap
            y = anchor.y - h/2
        } else {
            x = anchor.x - w/2
            y = anchor.y > size.height/2 ? anchor.y - gap - h : anchor.y + gap
        }
        return CGRect(x:max(8,min(x,size.width-w-8)),y:max(8,min(y,size.height-h-8)),width:w,height:h)
    }
}

// A cooperative wait before Infinity's weather and public IP requests.
// Each request samples its own delay once. Changing the sliders only affects new waits.
@MainActor
final class InfinityRequestDelay {
    static let shared = InfinityRequestDelay()
    private struct Waiting {
        let deadline: Task<Void,Never>
        let reply: CheckedContinuation<Void,Error>
    }
    private var waiting: [UUID:Waiting] = [:]
    private var profile: LocalDelay?
    private var stopTime: ContinuousClock.Instant?
    var count: Int { waiting.count }

    func start(milliseconds:Int,seconds:Int) {
        flush()
        profile = LocalDelay(milliseconds)
        stopTime = ContinuousClock.now.advanced(by:.seconds(min(300,max(1,seconds))))
    }
    func setLive(_ value:LocalDelay) {
        if stopTime != nil || value == LocalDelay(0) { flush() }
        profile = value
    }
    func pause(ticks:Int) {
        flush()
        let ms = FloatingAction.bounded(ticks) * 100
        guard ms > 0 else { return }
        profile = LocalDelay(ms)
        stopTime = ContinuousClock.now.advanced(by:.milliseconds(ms))
    }
    func flush() {
        stopTime = nil
        profile = nil
        for id in Array(waiting.keys) { finish(id) }
    }
    private func finish(_ id:UUID, cancelled:Bool = false) {
        guard let value = waiting.removeValue(forKey:id) else { return }
        value.deadline.cancel()
        if cancelled { value.reply.resume(throwing:CancellationError()) }
        else { value.reply.resume() }
    }
    func beforeRequest() async throws {
        try Task.checkCancellation()
        guard let profile else { return }
        let now = ContinuousClock.now
        if let stopTime, now >= stopTime { flush(); return }
        let ms = profile.sample()
        guard ms > 0 else { return }
        let target = now.advanced(by:.milliseconds(ms))
        let due = min(stopTime ?? target,target)
        let id = UUID()
        try await withTaskCancellationHandler(operation:{
            try await withCheckedThrowingContinuation { (reply:CheckedContinuation<Void,Error>) in
                let timer = Task { @MainActor in
                    do { try await Task.sleep(until:due,clock:.continuous) }
                    catch { return }
                    self.finish(id)
                }
                waiting[id] = Waiting(deadline:timer,reply:reply)
            }
        },onCancel:{
            Task { @MainActor in self.finish(id,cancelled:true) }
        })
        try Task.checkCancellation()
    }
}
