import WidgetKit
import SwiftUI

struct Snapshot:TimelineEntry {
    let date:Date
    let total,online,pending:Int?
}
struct Provider:TimelineProvider {
    func placeholder(in context:Context)->Snapshot {
        Snapshot(date:Date(),total:20,online:4,pending:3)
    }
    func current()->Snapshot {
        let prefs=UserDefaults(suiteName:"group.com.tuan2319v.midnight.infinity.admin")
        let data=prefs?.dictionary(forKey:"summary") as? [String:Int] ?? [:]
        return Snapshot(date:data["now"].map{Date(timeIntervalSince1970:Double($0))} ?? Date(),total:data["total"],online:data["online"],pending:data["pending"])
    }
    func getSnapshot(in context:Context,completion:@escaping(Snapshot)->Void){completion(current())}
    func getTimeline(in context:Context,completion:@escaping(Timeline<Snapshot>)->Void){
        completion(Timeline(entries:[current()],policy:.after(Date().addingTimeInterval(1800))))
    }
}
@main
struct InfinityOverview:Widget {
    var body:some WidgetConfiguration {
        StaticConfiguration(kind:"InfinityOverview",provider:Provider()){entry in
            VStack(alignment:.leading,spacing:7){
                Label("Infinity",systemImage:"infinity").foregroundColor(.mint).font(.headline)
                if let total=entry.total,let pending=entry.pending,let online=entry.online {
                    Text(String(pending)+" chờ").font(.title2.bold())
                    Text(String(online)+"/"+String(total)+" online").font(.caption)
                    Text(entry.date,style:.time).font(.caption2).foregroundColor(.secondary)
                } else {Text("Mở Admin để cập nhật").font(.caption)}
            }.padding().frame(maxWidth:.infinity,maxHeight:.infinity,alignment:.leading)
                .background(Color(red:0.045,green:0.08,blue:0.15)).foregroundColor(.white).privacySensitive()
        }.configurationDisplayName("Infinity Admin").description("Thống kê lần đồng bộ gần nhất.").supportedFamilies([.systemSmall,.systemMedium])
    }
}
