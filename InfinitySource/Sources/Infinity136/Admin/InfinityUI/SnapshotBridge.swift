import Foundation
import WidgetKit

enum SnapshotBridge {
    private static let group="group.com.tuan2319v.midnight.infinity.admin"
    private static var shared:UserDefaults? {
        guard FileManager.default.containerURL(forSecurityApplicationGroupIdentifier:group) != nil else{return nil}
        return UserDefaults(suiteName:group)
    }
    static func clear(){
        guard let store=shared else{return}
        store.removeObject(forKey:"summary")
        WidgetCenter.shared.reloadAllTimelines()
    }
    static func save(_ stats:AdminSummary) {
        guard let store=shared else{return}
        let last=(store.dictionary(forKey:"summary")?["now"] as? Int) ?? 0
        guard stats.now-last>=60 else{return}
        store.set(["now":stats.now,"total":stats.total,"online":stats.online,"pending":stats.pending],forKey:"summary")
        WidgetCenter.shared.reloadAllTimelines()
    }
}
