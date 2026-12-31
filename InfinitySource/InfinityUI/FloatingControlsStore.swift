import Foundation
#if canImport(Combine)
import Combine
#endif

@MainActor
final class FloatingControlsStore: ObservableObject {
    private let prefs:UserDefaults
    let boost:NetBoost
    @Published private(set) var board:FloatingBoard {
        didSet {
            board.save(prefs)
            reconcileBoost()
        }
    }
    @Published private(set) var running:UUID?
    @Published private(set) var ends:Date?
    @Published var panelID:UUID?
    @Published var edit:FloatingControl?
    @Published var removal:FloatingControl?
    enum OB56State:Equatable {
        case stopped, running, resetting
        var label:String {
            switch self {
            case .stopped: return "Đã dừng"
            case .running: return "Đang chạy"
            case .resetting: return "Đặt lại…"
            }
        }
    }
    @Published private(set) var ob56:SharedConfig
    @Published private(set) var ob56State:OB56State = .stopped
    private var expiration:Task<Void,Never>?

    init(_ prefs:UserDefaults = .standard, boost:NetBoost? = nil) {
        self.prefs = prefs
        ob56 = .load(prefs)
        self.boost = boost ?? NetBoost(prefs)
        board = FloatingBoard.load(prefs)
        board.save(prefs)
        reconcileBoost()
    }
    private func reconcileBoost() {
        // Multiple NB buttons mirror one preference. Never leave priority
        // enabled if the user removes or hides the last way to turn it off.
        if !board.shown || !board.buttons.contains(where:{ $0.visible && $0.action == .boost }) {
            boost.setEnabled(false)
        }
    }
    func enableBoost(_ id:UUID, _ enabled:Bool) {
        guard visibleButton(id)?.action == .boost else { return }
        boost.setEnabled(enabled)
    }
    func setShown(_ on:Bool) {
        if !on { panelID = nil; stopDelay() }
        board.shown = on
    }
    func save(_ button:FloatingControl) {
        if panelID == button.id { panelID = nil }
        if running == button.id { stopDelay() }
        board.upsert(button)
    }
    func delete(_ button:FloatingControl) {
        if panelID == button.id { panelID = nil }
        if running == button.id { stopDelay() }
        board.remove(button.id)
    }
    func visibility(_ button:FloatingControl) {
        var copy = button
        copy.visible.toggle()
        save(copy)
        if copy.visible { setShown(true) }
    }
    func move(_ id:UUID,_ point:CGPoint,in bounds:CGSize) {
        board.move(id,to:point,in:bounds)
    }
    func background() {
        // Keep the connection readout available on return from Settings.
        if panelID.flatMap({ visibleButton($0)?.action }) != .wifi { panelID = nil }
        stopDelay()
    }
    func updateOB56(_ value:SharedConfig) {
        var c=value
        c.normalize()
        ob56 = c
        c.save(prefs)
        if ob56State == .running { InfinityRequestDelay.shared.setLive(c.delay) }
    }
    func startOB56() {
        stopDelay()
        ob56State = .running
        InfinityRequestDelay.shared.setLive(ob56.delay)
    }
    func resetOB56() {
        guard ob56State == .running else { return }
        stopDelay()
        ob56State = .resetting
        let until = ContinuousClock.now.advanced(by:.seconds(3))
        expiration = Task { @MainActor [weak self] in
            do { try await Task.sleep(until:until,clock:.continuous) }
            catch { return }
            guard let self, !Task.isCancelled, self.ob56State == .resetting else { return }
            self.expiration = nil
            self.ob56State = .running
            InfinityRequestDelay.shared.setLive(self.ob56.delay)
        }
    }
    func stopDelay() {
        ob56State = .stopped
        expiration?.cancel()
        expiration = nil
        running = nil
        ends = nil
        InfinityRequestDelay.shared.flush()
    }
    private func visibleButton(_ id:UUID) -> FloatingControl? {
        guard board.shown else { return nil }
        return board.buttons.first { $0.id == id && $0.visible }
    }
    func adjust(_ id:UUID, delay:Int? = nil, jitter:Int? = nil) {
        guard var item = visibleButton(id), item.action == .panel else { return }
        if let delay { item.delayMS = delay }
        if let jitter { item.jitterMS = jitter }
        item.normalize()
        board.upsert(item)
        if running == id {
            InfinityRequestDelay.shared.setLive(LocalDelay(item.delayMS,jitter:item.jitterMS))
        }
    }
    func enablePanel(_ id:UUID, _ enabled:Bool) {
        guard let item = visibleButton(id), item.action == .panel else { return }
        if !enabled {
            if running == id { stopDelay() }
            return
        }
        if running != id { stopDelay() }
        InfinityRequestDelay.shared.setLive(LocalDelay(item.delayMS,jitter:item.jitterMS))
        running = id
    }
    func activate(_ button:FloatingControl,manage:()->Void) {
        guard let item = visibleButton(button.id) else { return }
        if item.action.opensPanel {
            panelID = panelID == item.id ? nil : item.id
            return
        }
        panelID = nil
        if item.action == .manager { manage(); return }
        let stopOnly = running == item.id
        stopDelay()
        guard !stopOnly else { return }
        let ms:Int
        if item.action == .pause {
            ms = item.ticks * 100
            guard ms > 0 else { return }
            InfinityRequestDelay.shared.pause(ticks:item.ticks)
        } else {
            guard item.delayMS > 0 else { return }
            ms = item.duration * 1000
            InfinityRequestDelay.shared.start(milliseconds:item.delayMS,seconds:item.duration)
        }
        running = item.id
        ends = Date().addingTimeInterval(Double(ms) / 1000)
        let deadline = ContinuousClock.now.advanced(by:.milliseconds(ms))
        expiration = Task { @MainActor [weak self] in
            do { try await Task.sleep(until:deadline,clock:.continuous) }
            catch { return }
            guard !Task.isCancelled, self?.running == item.id else { return }
            self?.stopDelay()
        }
    }
}
