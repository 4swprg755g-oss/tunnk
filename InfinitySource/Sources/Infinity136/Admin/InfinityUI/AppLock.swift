import SwiftUI
import LocalAuthentication

@MainActor final class AdminLock:ObservableObject {
    private let key="Infinity.admin.appLock"
    @Published private(set) var enabled=UserDefaults.standard.bool(forKey:"Infinity.admin.appLock")
    @Published private(set) var locked=UserDefaults.standard.bool(forKey:"Infinity.admin.appLock")
    @Published private(set) var busy=false
    @Published private(set) var error=""
    private var attempt:LAContext?
    func authenticate(change:Bool=false) async {
        guard !busy else{return}
        let ctx=LAContext()
        attempt=ctx
        busy=true;error=""
        defer {if attempt===ctx {attempt=nil;busy=false}}
        var issue:NSError?
        guard ctx.canEvaluatePolicy(.deviceOwnerAuthentication,error:&issue) else {
            error=issue?.localizedDescription ?? "Hãy cài mật mã cho thiết bị."
            return
        }
        let reason=change ? (enabled ? "Tắt khóa Infinity Admin":"Bật khóa Infinity Admin"):"Mở khóa Infinity Admin"
        do {
            let ok=try await ctx.evaluatePolicy(.deviceOwnerAuthentication,localizedReason:reason)
            guard ok,attempt===ctx else{return}
            if change {enabled.toggle();UserDefaults.standard.set(enabled,forKey:key)}
            locked=false
        } catch {
            if attempt===ctx {self.error="Chưa xác thực được. Hãy thử lại bằng sinh trắc học hoặc mật mã của máy."}
        }
    }
    func secure() {
        attempt?.invalidate();attempt=nil;busy=false;error=""
        if enabled {locked=true}
    }
}

@MainActor struct AdminGate:View {
    @StateObject private var lock=AdminLock()
    @Environment(\.scenePhase) private var phase
    var body:some View {
        ZStack {
            if lock.locked {
                StudioBackdrop()
                VStack(spacing:20) {
                    BrandMark(size:80)
                    Text("Infinity Admin").font(.largeTitle.bold())
                    Text("Ứng dụng đã khóa").foregroundColor(Studio.sub)
                    if !lock.error.isEmpty {Text(lock.error).font(.callout).foregroundColor(Studio.gold)}
                    Button {Task {await lock.authenticate()}} label:{
                        Label("Mở khóa",systemImage:"faceid")
                    }.buttonStyle(StudioPrimary()).disabled(lock.busy)
                }.padding(26).frame(maxWidth:450)
            } else {
                AdminHome().environmentObject(lock)
            }
        }
        .onChange(of:phase) {value in if value == .background {lock.secure()}}
        .onReceive(NotificationCenter.default.publisher(for:UIApplication.willResignActiveNotification)){_ in
            guard lock.enabled else{return}
            for scene in UIApplication.shared.connectedScenes.compactMap({$0 as? UIWindowScene}) {
                for win in scene.windows where win.isKeyWindow && win.viewWithTag(1347701)==nil {
                    let cover=UIView(frame:win.bounds)
                    cover.tag=1347701;cover.autoresizingMask=[.flexibleWidth,.flexibleHeight]
                    cover.backgroundColor=UIColor(Studio.base)
                    win.addSubview(cover)
                }
            }
        }
        .onReceive(NotificationCenter.default.publisher(for:UIApplication.didBecomeActiveNotification)){_ in
            for scene in UIApplication.shared.connectedScenes.compactMap({$0 as? UIWindowScene}) {
                for win in scene.windows {win.viewWithTag(1347701)?.removeFromSuperview()}
            }
        }
    }
}
struct LockOptions:View {
    @EnvironmentObject var lock:AdminLock
    var body:some View {
        VStack(alignment:.leading,spacing:10) {
            Toggle(isOn:Binding(get:{lock.enabled},set:{_ in Task{await lock.authenticate(change:true)}})){
                Label("Khóa Admin bằng Face ID",systemImage:"faceid").font(.subheadline.bold())
            }.disabled(lock.busy)
            Text("Khóa khi rời ứng dụng. iOS có thể dùng Touch ID hoặc mật mã máy. Hãy lưu bản nháp trước khi chuyển ứng dụng.")
                .font(.footnote).foregroundColor(Studio.sub)
            if !lock.error.isEmpty {Text(lock.error).font(.footnote).foregroundColor(Studio.gold)}
            if lock.enabled {Button("Khóa ngay"){lock.secure()}}
        }.tile()
    }
}
