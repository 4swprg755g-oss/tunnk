import SwiftUI
import AVFoundation
import WebKit
import UniformTypeIdentifiers

struct InfinityTrack:Identifiable {
    let id:String
    let title:String
    static let list = [
        InfinityTrack(id:"InfinityMix",title:"Infinity Mix"),
        InfinityTrack(id:"InfinityMix2",title:"Infinity Mix 2"),
        InfinityTrack(id:"NTPVinahouse",title:"NTP VINAHOUSE · ntpzum"),
        InfinityTrack(id:"KhongBangLuaDoi",title:"Không bằng lừa dối"),
        InfinityTrack(id:"DauDauCungLaEm",title:"Đâu đâu cũng là em · Ver 3")
    ]
}

@MainActor
final class InfintyMusic: NSObject, ObservableObject, AVAudioPlayerDelegate {
    @Published private(set) var enabled = true
    @Published private(set) var title = ""
    @Published private(set) var current = ""
    @Published private(set) var playingLocal = false
    @Published private(set) var importing = false
    @Published private(set) var hasLocalTrack = false
    @Published private(set) var duration: TimeInterval = 0
    @Published var message = ""
    @Published var volume: Double = 0.28 {
        didSet {
            player?.volume = Float(volume)
            defaults.set(volume,forKey:"InfinityTab.music.level")
        }
    }
    @Published private(set) var recentVideo: String?
    @Published var videoID: String? = nil {
        didSet {
            if let current = videoID { recentVideo = current }
            update()
        }
    }
    @Published var quietVideo = true {
        didSet {
            defaults.set(quietVideo,forKey:"InfinityTab.video.pauseMusic")
            update()
        }
    }
    private let defaults = UserDefaults.standard
    private var player:AVAudioPlayer?
    // The first launch of this release starts on the new bundled track.
    // Thereafter the saved switch, level and manual selection take precedence.
    private static let autoplayKey = "Infinity.autoplay.v113"
    private var startupCheck: Task<Void,Never>?
    private var resumeBlocked = false
    private var retry: Task<Void,Never>?
    private var rejected = Set<String>()
    private var canPlay: Bool {
        active && enabled && !resumeBlocked && !interrupted && (videoID == nil || !quietVideo)
    }
    private var active = false
    private var ownsSession = false
    private var interrupted = false
    private var delayedRoute:Task<Void,Never>?
    private var verifyPlayback:Task<Void,Never>?
    private var automaticRepairs=0
    private var customTitle: String { defaults.string(forKey:"InfinityTab.music.title") ?? "Nhạc đã nhập" }
    var tracks:[InfinityTrack] {
        var list = InfinityTrack.list
        if hasLocalTrack { list.append(InfinityTrack(id:"local",title:customTitle)) }
        return list
    }
    var timeLabel:String { String(format:"%d:%02d",Int(duration)/60,Int(duration)%60) }
    private static func location() throws -> URL {
        let folder = try FileManager.default.url(for:.applicationSupportDirectory,in:.userDomainMask,appropriateFor:nil,create:true)
        return folder.appendingPathComponent("InfintyTrack.bin")
    }
    override init() {
        super.init()
        quietVideo = defaults.object(forKey:"InfinityTab.video.pauseMusic") as? Bool ?? true
        if let v = defaults.object(forKey:"InfinityTab.music.level") as? Double { volume = max(0,min(1,v)) }
        if let url = try? Self.location() { hasLocalTrack = FileManager.default.fileExists(atPath:url.path) }
        if let autoplay = defaults.object(forKey:Self.autoplayKey) as? Bool { enabled = autoplay }
        else {
            enabled = true
            defaults.set(InfinityTrack.list[0].id,forKey:"Infinity.music.selection")
            if volume == 0 { volume = 0.28 }
            defaults.set(enabled,forKey:Self.autoplayKey)
            defaults.set(volume,forKey:"InfinityTab.music.level")
        }
        let saved = defaults.string(forKey:"Infinity.music.selection") ?? (defaults.bool(forKey:"Infinity.music.preferLocal") ? "local" : "")
        current = tracks.first(where: { $0.id == saved })?.id ?? InfinityTrack.list[0].id
        if current != saved { defaults.set(current,forKey:"Infinity.music.selection") }
        title = tracks.first(where: { $0.id == current })?.title ?? ""
        let center = NotificationCenter.default
        center.addObserver(self,selector:#selector(interruption(_:)),name:AVAudioSession.interruptionNotification,object:nil)
        center.addObserver(self,selector:#selector(routeChanged(_:)),name:AVAudioSession.routeChangeNotification,object:nil)
        center.addObserver(self,selector:#selector(mediaReset(_:)),name:AVAudioSession.mediaServicesWereResetNotification,object:nil)
    }
    @objc private nonisolated func routeChanged(_ note:Notification) {
        guard let why=(note.userInfo?[AVAudioSessionRouteChangeReasonKey] as? NSNumber)?.uintValue else {return}
        Task { @MainActor [weak self] in
            guard let self,self.enabled else {return}
            if why == AVAudioSession.RouteChangeReason.oldDeviceUnavailable.rawValue {
                // Never move music from headphones to the loudspeaker automatically.
                self.resumeBlocked=true
                self.message="Đã ngắt thiết bị âm thanh. Nhấn Phát để nghe tiếp."
                self.update()
            } else if why == AVAudioSession.RouteChangeReason.newDeviceAvailable.rawValue
                        || why == AVAudioSession.RouteChangeReason.routeConfigurationChange.rawValue {
                self.delayedRoute?.cancel()
                self.delayedRoute=Task { @MainActor [weak self] in
                    do {try await Task.sleep(nanoseconds:450_000_000)} catch {return}
                    guard let self,self.canPlay,self.player?.isPlaying != true else {return}
                    self.ownsSession=false
                    self.update()
                }
            }
        }
    }
    private func watch(_ audio:AVAudioPlayer) {
        verifyPlayback?.cancel()
        verifyPlayback=Task { @MainActor [weak self,weak audio] in
            var previous:TimeInterval = -1
            var stalls=0
            while !Task.isCancelled {
                do {try await Task.sleep(nanoseconds:2_000_000_000)} catch {return}
                guard let self, let audio,self.player === audio,self.canPlay else {return}
                let position=audio.currentTime
                if audio.isPlaying && position>previous+0.02 {
                    if previous>0 {self.automaticRepairs=0}
                    stalls=0
                } else { stalls+=1 }
                previous=position
                if stalls<2 {continue}
                if audio.duration>0 && position>=audio.duration-0.05 {
                    self.step(1,manual:false)
                    return
                }
                self.pause()
                if self.automaticRepairs>=2 {
                    self.resumeBlocked=true
                    self.message="Âm thanh bị gián đoạn. Nhấn Phát để thử lại."
                    return
                }
                self.automaticRepairs+=1
                self.player=nil
                self.update()
                return
            }
        }
    }
    @objc private nonisolated func interruption(_ note:Notification) {
        guard let type = (note.userInfo?[AVAudioSessionInterruptionTypeKey] as? NSNumber)?.uintValue else { return }
        let options = (note.userInfo?[AVAudioSessionInterruptionOptionKey] as? NSNumber)?.uintValue ?? 0
        Task { @MainActor [weak self] in
            guard let self else { return }
            if type == AVAudioSession.InterruptionType.began.rawValue {
                self.retry?.cancel()
                self.retry = nil
                self.startupCheck?.cancel()
                self.verifyPlayback?.cancel()
                self.interrupted = true
                self.player?.pause()
                self.ownsSession = false
                self.playingLocal = false
            } else {
                self.interrupted = false
                if !AVAudioSession.InterruptionOptions(rawValue:options).contains(.shouldResume) {
                    self.resumeBlocked = self.enabled
                    if self.enabled { self.message = "Nhấn Phát để tiếp tục sau khi gián đoạn." }
                }
                self.update()
            }
        }
    }
    @objc private nonisolated func mediaReset(_ note:Notification) {
        Task { @MainActor [weak self] in
            guard let self else { return }
            self.ownsSession = false
            self.interrupted = false
            self.startupCheck?.cancel()
            self.rejected.removeAll()
            self.player = nil
            self.update()
        }
    }
    private func prepare(_ id:String) throws -> AVAudioPlayer {
        let audio:AVAudioPlayer
        if id == "local" {
            let url = try Self.location()
            let bytes = try Data(contentsOf:url,options:.mappedIfSafe)
            audio = try AVAudioPlayer(data:bytes)
        } else {
            guard let url = Bundle.main.url(forResource:id,withExtension:"mp3") else {
                throw AvatarVault.Failure("Thiếu tệp nhạc trong bản cài.")
            }
            do { audio = try AVAudioPlayer(contentsOf:url) }
            catch { audio = try AVAudioPlayer(data:Data(contentsOf:url,options:.mappedIfSafe)) }
        }
        guard audio.duration.isFinite,audio.duration > 0 else { throw AvatarVault.Failure("Âm thanh không đọc được.") }
        audio.delegate = self
        audio.numberOfLoops = 0
        audio.volume = Float(volume)
        return audio
    }
    // A single persisted switch drives Home, Settings, the player and foreground changes.
    var waitingForPlay: Bool { enabled && (interrupted || resumeBlocked || (quietVideo && videoID != nil)) }
    var switchTitle: String {
        if waitingForPlay { return "Phát nhạc" }
        return enabled ? "Tắt nhạc" : "Bật nhạc"
    }
    func setEnabled(_ on:Bool) {
        defaults.set(on,forKey:Self.autoplayKey)
        enabled = on
        resumeBlocked = false
        automaticRepairs=0
        message = ""
        rejected.removeAll()
        guard on else { update(); return }
        if volume == 0 { volume = 0.28 }
        // A manual retry may follow an interruption with no matching end event.
        if interrupted && active { interrupted=false; ownsSession=false }
        if videoID != nil && quietVideo { videoID = nil } else { update() }
    }
    func togglePlayback() { setEnabled(!enabled || waitingForPlay) }
    func scene(_ inForeground:Bool) {
        if active == inForeground {
            // SwiftUI and UIKit can report the same foreground transition.
            if inForeground && canPlay && retry == nil && player?.isPlaying != true { update() }
            return
        }
        active = inForeground
        if inForeground {
            rejected.removeAll()
            if interrupted && enabled {
                interrupted=false
                ownsSession=false
                resumeBlocked=true
                message="Nhấn Phát để tiếp tục sau gián đoạn."
            }
        }
        update()
    }
    private func pause() {
        verifyPlayback?.cancel()
        verifyPlayback=nil
        delayedRoute?.cancel()
        delayedRoute=nil
        startupCheck?.cancel()
        startupCheck = nil
        player?.pause()
        playingLocal = false
        if ownsSession {
            try? AVAudioSession.sharedInstance().setActive(false,options:.notifyOthersOnDeactivation)
            ownsSession = false
        }
    }
    func select(_ id:String) { changeTrack(id,manual:true) }
    private func changeTrack(_ id:String,manual:Bool) {
        guard let song = tracks.first(where: { $0.id == id }) else { return }
        player?.stop()
        player = nil
        duration = 0
        title = song.title
        current = id
        if manual { defaults.set(id,forKey:"Infinity.music.selection") }
        if manual {
            rejected.removeAll()
            message = ""
            setEnabled(true); return
        }
        update()
    }
    func step(_ amount:Int,manual:Bool = true) {
        let list = tracks
        let i = list.firstIndex(where: { $0.id == current }) ?? 0
        changeTrack(list[(i+amount+list.count)%list.count].id,manual:manual)
    }
    private func update(attempt:Int = 0) {
        retry?.cancel()
        retry = nil
        guard canPlay else { pause(); return }
        if player?.isPlaying == true { playingLocal = true; return }
        do {
            let session = AVAudioSession.sharedInstance()
            if !ownsSession {
                try session.setCategory(.playback,mode:.default,options:[.mixWithOthers])
                try session.setActive(true)
                ownsSession = true
            }
            if player == nil {
                let songs = tracks
                let i = songs.firstIndex(where:{ $0.id == current }) ?? 0
                for j in 0..<songs.count {
                    let candidate = songs[(i+j)%songs.count]
                    if rejected.contains(candidate.id) { continue }
                    do {
                        player = try prepare(candidate.id)
                        current = candidate.id
                        title = candidate.title
                        break
                    } catch { rejected.insert(candidate.id) }
                }
            }
            guard let audio = player else { throw AvatarVault.Failure("Không mở được nhạc. Hãy kiểm tra bản cài hoặc nhập MP3, M4A, WAV.") }
            audio.volume = Float(volume)
            duration = audio.duration
            if audio.currentTime >= audio.duration { audio.currentTime = 0 }
            let initialTime = audio.currentTime
            guard audio.prepareToPlay(),audio.play() else {
                throw AvatarVault.Failure("Không phát được bài đang chọn.")
            }
            playingLocal = true
            checkStartup(audio,from:initialTime,attempt:attempt)
            watch(audio)
            message = rejected.isEmpty ? "" : "Đã bỏ qua bài không đọc được. Chạm vào tên bài để thử lại."
        } catch {
            pause()
            player = nil
            let delay:[UInt64] = [300_000_000,900_000_000,2_000_000_000]
            guard attempt < delay.count else {
                resumeBlocked = true
                let cause = error as NSError
                message = error.localizedDescription+" (\(cause.domain) \(cause.code)). Nhấn Phát để thử lại."
                return
            }
            message = "Đang thử phát lại…"
            retry = Task { @MainActor [weak self] in
                do { try await Task.sleep(nanoseconds:delay[attempt]) } catch { return }
                guard let self, !Task.isCancelled, self.canPlay else { return }
                self.retry = nil
                if self.rejected.count >= self.tracks.count { self.rejected.removeAll() }
                self.update(attempt:attempt+1)
            }
        }
    }
    // play() can return true before an active output route exists. Verify
    // actual progress once per start, never restart a paused or replaced player.
    private func checkStartup(_ audio:AVAudioPlayer,from start:TimeInterval,attempt:Int) {
        startupCheck?.cancel()
        startupCheck = Task { @MainActor [weak self, weak audio] in
            do { try await Task.sleep(nanoseconds:1_200_000_000) } catch { return }
            guard let self, let audio, !Task.isCancelled, self.canPlay, self.player === audio else { return }
            self.startupCheck = nil
            if audio.isPlaying && audio.currentTime > start { return }
            if audio.currentTime >= audio.duration && audio.duration > 0 {
                self.step(1,manual:false)
                return
            }
            self.pause()
            self.player = nil
            guard attempt < 3 else {
                self.resumeBlocked = true
                self.message = "Nhạc chưa chạy. Kiểm tra thiết bị phát âm thanh và nhấn Phát."
                return
            }
            self.message = "Đang kết nối lại âm thanh…"
            self.update(attempt:attempt+1)
        }
    }
    private func skipDamagedTrack() {
        rejected.insert(current)
        player?.stop()
        player = nil
        playingLocal = false
        if rejected.count >= tracks.count {
            pause()
            resumeBlocked = true
            message = "Không giải mã được danh sách nhạc. Hãy nhập lại tệp."
        } else { update() }
    }
    nonisolated func audioPlayerDidFinishPlaying(_ player:AVAudioPlayer,successfully flag:Bool) {
        let key = ObjectIdentifier(player)
        Task { @MainActor [weak self] in
            guard let self, let current = self.player,ObjectIdentifier(current) == key else { return }
            self.playingLocal = false
            guard flag else { self.skipDamagedTrack();return }
            guard self.canPlay else { return }
            self.step(1,manual:false)
        }
    }
    nonisolated func audioPlayerDecodeErrorDidOccur(_ player:AVAudioPlayer,error:Error?) {
        let key = ObjectIdentifier(player)
        Task { @MainActor [weak self] in
            guard let self,let current = self.player,ObjectIdentifier(current) == key else { return }
            guard self.canPlay else { self.player = nil; return }
            self.skipDamagedTrack()
        }
    }
    func choose(_ url:URL) {
        guard !importing,DeviceAccess.shared.allows("music") else { return }
        importing = true
        message = ""
        Task {
            defer { importing = false }
            do {
                let bytes = try await Task.detached(priority:.userInitiated) {
                    try AssetRead.read(url,limit:64*1024*1024)
                }.value
                let test = try AVAudioPlayer(data:bytes)
                guard test.duration.isFinite,test.duration > 0, test.prepareToPlay() else { throw AvatarVault.Failure("Bản nhạc không có âm thanh đọc được.") }
                test.stop()
                guard DeviceAccess.shared.allows("music") else {return}
                let file = try Self.location()
                try await Task.detached(priority:.userInitiated) { try bytes.write(to:file,options:.atomic) }.value
                guard DeviceAccess.shared.allows("music") else {return}
                defaults.set(url.lastPathComponent,forKey:"InfinityTab.music.title")
                hasLocalTrack = true
                select("local")
            } catch { message = error.localizedDescription }
        }
    }
}

@MainActor
struct MusicCard:View {
    @EnvironmentObject private var music:InfintyMusic
    @State private var picker = false
    private var player:some View {
        HStack(spacing:12) {
            Button { music.step(-1) } label: { Image(systemName:"backward.fill").frame(width:34,height:44) }.accessibilityLabel("Bài trước")
            Button { music.togglePlayback() } label: {
                Image(systemName:music.enabled && !music.waitingForPlay ? "pause.circle.fill" : "play.circle.fill")
                    .font(.system(size:37)).frame(width:46,height:46)
            }.accessibilityLabel(music.switchTitle)
            Button { music.step(1) } label: { Image(systemName:"forward.fill").frame(width:34,height:44) }.accessibilityLabel("Bài tiếp")
            Spacer()
            Text(music.timeLabel).font(.caption.monospacedDigit()).foregroundColor(.secondary)
        }.buttonStyle(.borderless)
    }
    private var songList: some View {
        VStack(spacing:2) {
            ForEach(music.tracks) { song in
                Button { music.select(song.id) } label: {
                    HStack(spacing:12) {
                        Image(systemName:song.id == music.current ? "waveform" : "music.note").frame(width:20)
                        Text(song.title).font(.subheadline.weight(.medium)).lineLimit(2).multilineTextAlignment(.leading)
                        Spacer()
                        if song.id == music.current { Image(systemName:"checkmark.circle.fill") }
                    }.padding(.horizontal,10).frame(minHeight:44).contentShape(Rectangle())
                }.buttonStyle(.plain)
                .foregroundColor(song.id == music.current ? Color.accentColor : Color.primary)
                .background(song.id == music.current ? Color.accentColor.opacity(0.12) : Color.clear,in:RoundedRectangle(cornerRadius:11))
            }
        }
    }
    var body:some View {
        VStack(alignment:.leading,spacing:12) {
            Toggle(isOn:Binding(get:{music.enabled},set:{music.setEnabled($0)})) {
                Label("Nhạc nền",systemImage:"music.note").font(.headline)
            }
            songList
            player
            HStack {
                Image(systemName:"speaker.wave.1")
                Slider(value:$music.volume,in:0...1).accessibilityLabel("Âm lượng")
                Text("\(Int((music.volume*100).rounded()))%").font(.footnote.monospacedDigit())
            }
            if music.volume == 0 {
                Button("Đang tắt tiếng · Khôi phục 28%") { music.volume = 0.28 }.font(.footnote)
            }
            if music.importing { ProgressView("Đang đọc bản nhạc…") }
            Button { picker = true } label: {
                Label(music.hasLocalTrack ? "Đổi tệp nhạc riêng" : "Nhập nhạc từ Tệp",systemImage:"plus.circle")
            }.buttonStyle(AccentButton(filled:false)).disabled(music.importing)
            Text("Chọn bài để phát. Ứng dụng ghi nhớ bài và trạng thái bật hoặc tắt khi mở lại.").hint()
            if music.videoID != nil && music.quietVideo { Text("Nhạc tạm dừng khi xem video. Nhấn Phát để quay lại nghe nhạc.").hint() }
            if !music.message.isEmpty { Text(music.message).font(.footnote).foregroundColor(.orange) }
        }.surface()
        .fileImporter(isPresented:$picker,allowedContentTypes:[.audio,.data]) { result in
            switch result {
            case .success(let url): music.choose(url)
            case .failure(let error):
                if (error as NSError).code != NSUserCancelledError { music.message = error.localizedDescription }
            }
        }
    }
}

enum VideoLink {
    static func identifier(_ input: String) -> String? {
        let text = input.trimmingCharacters(in: .whitespacesAndNewlines)
        func checked(_ value: String?) -> String? {
            guard let id = value, id.utf8.count == 11,
                  id.utf8.allSatisfy({ (65...90).contains($0) || (97...122).contains($0) ||
                                     (48...57).contains($0) || $0 == 45 || $0 == 95 }) else { return nil }
            return id
        }
        if let id = checked(text) { return id }
        guard !text.isEmpty, text.utf8.count < 2048 else { return nil }
        let link = text.contains("://") ? text : "https://" + text
        guard let parts = URLComponents(string:link), let host = parts.host?.lowercased(),
              parts.user == nil, parts.password == nil, parts.port == nil,
              ["http","https"].contains(parts.scheme?.lowercased() ?? "") else { return nil }
        let path = parts.path.split(separator:"/").map(String.init)
        if host == "youtu.be" && path.count == 1 { return checked(path.first) }
        let hosts = ["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","www.youtube-nocookie.com","youtube-nocookie.com"]
        guard hosts.contains(host) else { return nil }
        if path == ["watch"] { return checked(parts.queryItems?.first(where: { $0.name == "v" })?.value) }
        if path.count == 2 && ["shorts","live","embed"].contains(path[0]) { return checked(path[1]) }
        return nil
    }
}

@MainActor
struct VideoSettings: View {
    @EnvironmentObject private var music: InfintyMusic
    @AppStorage("Infinity.video.compactWhenPlaying") private var compactWhenPlaying = true
    @State private var link = ""
    @State private var error = ""
    @FocusState private var focused: Bool

    private func show() {
        guard let id = VideoLink.identifier(link) else {
            error = "Dán liên kết YouTube của một video hoặc mã gồm 11 ký tự."
            return
        }
        error = ""
        focused = false
        music.videoID = id
    }
    var body: some View {
        VStack(alignment:.leading,spacing:12) {
            HStack(spacing:10) {
                Image(systemName:"play.rectangle.fill").foregroundColor(.red).font(.title2)
                Text("YouTube").font(.headline)
                Spacer()
                Text("Cửa sổ nhỏ").font(.caption.bold()).foregroundColor(.accentColor)
            }
            TextField("Dán liên kết video YouTube",text:$link)
                .keyboardType(.URL).autocorrectionDisabled().textInputAutocapitalization(.never)
                .textFieldStyle(.roundedBorder).focused($focused).onSubmit { show() }
            if !error.isEmpty { Text(error).font(.footnote).foregroundColor(.orange) }
            Button(action:show) {
                Label(music.videoID == nil ? "Mở video" : "Đổi video",systemImage:"pip.enter")
            }.buttonStyle(AccentButton()).disabled(link.trimmingCharacters(in:.whitespacesAndNewlines).isEmpty)
            if music.videoID != nil {
                Button("Đóng video") { music.videoID = nil }.buttonStyle(.borderless)
            } else if let previous = music.recentVideo {
                Button("Mở lại video gần nhất") { music.videoID = previous }.buttonStyle(.borderless)
            }
            Toggle("Tự thu gọn YouTube khi phát",isOn:$compactWhenPlaying).font(.subheadline)
            Toggle("Tạm dừng nhạc nền khi mở video",isOn:$music.quietVideo)
                .font(.subheadline)
            Text("Chạm nút YouTube để mở lại cửa sổ. Bật nhạc nền sẽ đóng video. iOS hoặc YouTube có thể tạm dừng khi thu gọn.").hint()
        }.surface()
    }
}

@MainActor
private struct VideoWebView: UIViewRepresentable {
    let videoID: String
    let active: Bool
    let onPlaying: () -> Void
    @MainActor final class Coordinator: NSObject, @preconcurrency WKScriptMessageHandler {
        let onPlaying: () -> Void
        init(_ callback:@escaping () -> Void) { onPlaying = callback }
        func userContentController(_ userContentController:WKUserContentController, didReceive message:WKScriptMessage) {
            guard message.name == "infinityPlayback", message.frameInfo.isMainFrame,
                  message.frameInfo.securityOrigin.host == "www.youtube-nocookie.com",
                  (message.body as? String) == "playing" else { return }
            onPlaying()
        }
    }
    func makeCoordinator() -> Coordinator { Coordinator(onPlaying) }
    func makeUIView(context:Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = .nonPersistent()
        let controller = configuration.userContentController
        controller.add(context.coordinator,contentWorld:.defaultClient,name:"infinityPlayback")
        let listen = """
        document.addEventListener('playing', function(event) {
            if (event.target instanceof HTMLMediaElement) {
                window.webkit.messageHandlers.infinityPlayback.postMessage('playing');
            }
        }, true);
        """
        controller.addUserScript(WKUserScript(source:listen,injectionTime:.atDocumentStart,forMainFrameOnly:true,in:.defaultClient))
        configuration.allowsInlineMediaPlayback = true
        configuration.mediaTypesRequiringUserActionForPlayback = .all
        let view = WKWebView(frame:.zero,configuration:configuration)
        view.scrollView.isScrollEnabled = false
        view.isOpaque = false
        view.backgroundColor = .black
        guard let id = VideoLink.identifier(videoID),
              let url = URL(string:"https://www.youtube-nocookie.com/embed/\(id)?playsinline=1&controls=1&autoplay=0") else { return view }
        var request = URLRequest(url:url)
        if let bundle = Bundle.main.bundleIdentifier {
            request.setValue("https://\(bundle.lowercased())/",forHTTPHeaderField:"Referer")
        }
        view.load(request)
        return view
    }
    func updateUIView(_ view: WKWebView, context:Context) {
        if !active { view.pauseAllMediaPlayback(completionHandler:nil) }
    }
    static func dismantleUIView(_ view:WKWebView,coordinator:Coordinator) {
        let controller = view.configuration.userContentController
        controller.removeScriptMessageHandler(forName:"infinityPlayback",contentWorld:.defaultClient)
        controller.removeAllUserScripts()
        view.pauseAllMediaPlayback(completionHandler:nil)
        view.stopLoading()
        view.loadHTMLString("",baseURL:nil)
    }
}

@MainActor
struct VideoWindow: View {
    @EnvironmentObject private var music: InfintyMusic
    @Environment(\.scenePhase) private var phase
    @AppStorage("Infinity.video.compactWhenPlaying") private var compactWhenPlaying = true
    @State private var bottom = true
    @State private var compact = false
    @State private var receivedPlay = false
    @State private var restored = false
    let videoID: String
    var body: some View {
        GeometryReader { geometry in
            let width = min(356, max(200, geometry.size.width-24))
            VStack(spacing:0) {
                HStack(spacing:10) {
                    Button {
                        if compact { restored = true }
                        compact.toggle()
                    } label: {
                        HStack(spacing:5) {
                            Image(systemName:"play.rectangle.fill").foregroundColor(.red)
                            if !compact { Text("YouTube").font(.caption.bold()) }
                            Image(systemName:compact ? "arrow.up.left.and.arrow.down.right" : "arrow.down.right.and.arrow.up.left")
                                .font(.caption)
                        }.frame(height:42)
                    }.accessibilityLabel(compact ? "Hiện YouTube" : "Thu gọn YouTube")
                    if !compact { Spacer(minLength:0) }
                    if !compact, let url = URL(string:"https://www.youtube.com/watch?v="+videoID) {
                        Link(destination:url) { Image(systemName:"arrow.up.right.square").frame(width:35,height:40) }
                            .accessibilityLabel("Mở trên YouTube")
                    }
                    Button { bottom.toggle() } label: {
                        Image(systemName:bottom ? "arrow.up.to.line" : "arrow.down.to.line").frame(width:35,height:40)
                    }.accessibilityLabel("Chuyển vị trí video")
                    Button { music.videoID = nil } label: {
                        Image(systemName:"xmark.circle.fill").frame(width:35,height:40)
                    }.accessibilityLabel("Đóng video")
                }.padding(.horizontal,10).foregroundColor(.white)
                VideoWebView(videoID:videoID, active:phase == .active) {
                    receivedPlay = true
                }
                .id(videoID).frame(width:width,height:max(200,width*9/16))
                .frame(width:compact ? 0 : width,height:compact ? 0 : max(200,width*9/16))
                .clipped().allowsHitTesting(!compact).accessibilityHidden(compact)
            }
            .task(id:receivedPlay && compactWhenPlaying && !restored) {
                guard receivedPlay && compactWhenPlaying && !restored else { return }
                try? await Task.sleep(nanoseconds:1_600_000_000)
                guard !Task.isCancelled, !restored else { return }
                withAnimation(.easeInOut(duration:0.22)) { compact = true }
            }
            .onChange(of:compactWhenPlaying) { on in
                if !on { compact = false; restored = false }
            }
            .frame(width:compact ? 164 : width)
            .background(Ink.panel)
            .clipShape(RoundedRectangle(cornerRadius:14,style:.continuous))
            .overlay(RoundedRectangle(cornerRadius:14).stroke(Ink.stroke))
            .shadow(color:.black.opacity(0.45),radius:12,y:5)
            .padding(.horizontal,12).padding(.vertical,8)
            .frame(maxWidth:.infinity,maxHeight:.infinity,alignment:bottom ? .bottomTrailing : .topTrailing)
        }
    }
}
