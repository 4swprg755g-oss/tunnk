import SwiftUI
import UserNotifications

struct ExpiryEntry:Identifiable,Decodable,Equatable {
    let id:String
    let expires:Int
}
@MainActor final class ExpiryAlerts:ObservableObject {
    static let shared=ExpiryAlerts()
    private let center=UNUserNotificationCenter.current()
    private let prefix="infinity.expiry."
    private let key="Infinity.Reminder.days"
    @Published private(set) var days=UserDefaults.standard.integer(forKey:"Infinity.Reminder.days")
    @Published private(set) var warning=""
    @Published private(set) var busy=false
    private var entries=[ExpiryEntry]()
    private var offset:Double=0
    private var changed=false
    private var running=false
    private var lastCheck=Date.distantPast
    private var group=false

    func update(_ rows:[ExpiryEntry],now:Int,admin:Bool=false) {
        offset=Double(now)-Date().timeIntervalSince1970
        group=admin
        guard entries != rows || Date().timeIntervalSince(lastCheck)>300 else{return}
        entries=rows
        if days>0 {reconcile()}
    }
    func choose(_ value:Int) async {
        guard !busy else{return}
        busy=true;warning=""
        defer {busy=false}
        if value>0 {
            do {
                guard try await center.requestAuthorization(options:[.alert,.sound]) else {
                    warning="Cho phép thông báo trong Cài đặt iOS để nhận lời nhắc."
                    return
                }
            } catch {warning=error.localizedDescription;return}
        }
        days=value
        UserDefaults.standard.set(value,forKey:key)
        reconcile()
    }
    func clear() {
        entries=[]
        reconcile()
    }
    private func reconcile() {
        changed=true
        guard !running else{return}
        running=true
        Task {
            defer {running=false}
            while changed {
                changed=false
                lastCheck=Date()
                let existing=await center.pendingNotificationRequests()
                let now=Date().timeIntervalSince1970+offset
                let lead=days*86400
                var desired=[String:Int]()
                if lead>0 {
                    for item in entries.prefix(40) {
                        let fire=item.expires-lead
                        guard Double(fire)>now+1 else {continue}
                        desired[prefix+item.id+"."+String(fire)]=fire
                    }
                }
                var orphan=[String]()
                for n in existing where n.identifier.hasPrefix(prefix) {
                    if desired.removeValue(forKey:n.identifier)==nil {orphan.append(n.identifier)}
                }
                if !orphan.isEmpty {center.removePendingNotificationRequests(withIdentifiers:orphan)}
                if days==0 {continue}
                let auth=await center.notificationSettings()
                if auth.authorizationStatus == .denied {
                    warning="iOS đang chặn thông báo. Mở Cài đặt để bật lại."
                    continue
                }
                warning=""
                for (identifier,fire) in desired {
                    if changed {break}
                    let content=UNMutableNotificationContent()
                    content.title=group ? "Infinity Admin":"Infinity"
                    content.body=group ? "Có thiết bị sắp hết hạn. Mở Admin để xem chi tiết." : "Quyền sử dụng sắp hết hạn. Hãy kiểm tra hạn trong mục UUID Infinity."
                    content.sound = .default
                    let countdown=max(1,Double(fire)-now)
                    let trigger=UNTimeIntervalNotificationTrigger(timeInterval:countdown,repeats:false)
                    do {try await center.add(UNNotificationRequest(identifier:identifier,content:content,trigger:trigger))}
                    catch {warning=error.localizedDescription}
                }
            }
        }
    }
}

@MainActor struct ReminderOptions:View {
    @ObservedObject private var alerts=ExpiryAlerts.shared
    var admin=false
    var body:some View {
        VStack(alignment:.leading,spacing:9) {
            Label("Nhắc trước khi hết hạn",systemImage:"bell.badge").font(.subheadline.bold())
            Picker("Nhắc trước",selection:Binding(get:{alerts.days},set:{d in Task{await alerts.choose(d)}})) {
                Text("Tắt").tag(0)
                ForEach([1,3,7],id:\.self){d in Text("\(d) ngày").tag(d)}
            }.pickerStyle(.segmented).disabled(alerts.busy)
            Text(admin ? "Lên lịch trên máy này cho 40 hạn gần nhất khi đồng bộ. Mở lại Admin sau khi đổi quyền trên máy khác." : "iOS nhắc khi đến mốc đã chọn. Mở Infinity để cập nhật lịch sau khi gia hạn.")
                .font(.footnote).foregroundColor(.secondary)
            if !alerts.warning.isEmpty {Text(alerts.warning).font(.footnote).foregroundColor(.orange)}
        }
    }
}
