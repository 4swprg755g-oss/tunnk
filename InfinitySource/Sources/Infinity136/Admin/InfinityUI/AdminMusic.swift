import SwiftUI
import AVFoundation

@MainActor final class AdminMusic:NSObject,ObservableObject {
    @Published private(set) var enabled=UserDefaults.standard.bool(forKey:"Infinity.admin.sound")
    @Published private(set) var playing=false
    @Published private(set) var problem=""
    @Published var level:Double=(UserDefaults.standard.object(forKey:"Infinity.admin.volume") as? Double) ?? 0.24 {
        didSet {
            player?.volume=Float(level)
            UserDefaults.standard.set(level,forKey:"Infinity.admin.volume")
        }
    }
    @Published var song=UserDefaults.standard.bool(forKey:"Infinity.admin.secondMix") {
        didSet {
            UserDefaults.standard.set(song,forKey:"Infinity.admin.secondMix")
            player?.stop()
            player=nil
            playing=false
            problem=""
            update()
        }
    }
    private var player:AVAudioPlayer?
    private var active=false
    private var ownsSession=false
    private var interrupted=false
    override init() {
        super.init()
        let notifications=NotificationCenter.default
        notifications.addObserver(self,selector:#selector(interruption(_:)),name:AVAudioSession.interruptionNotification,object:nil)
        notifications.addObserver(self,selector:#selector(route(_:)),name:AVAudioSession.routeChangeNotification,object:nil)
        notifications.addObserver(self,selector:#selector(reset),name:AVAudioSession.mediaServicesWereResetNotification,object:nil)
    }
    @objc nonisolated private func interruption(_ note:Notification) {
        let value=(note.userInfo?[AVAudioSessionInterruptionTypeKey] as? NSNumber)?.uintValue
        let options=(note.userInfo?[AVAudioSessionInterruptionOptionKey] as? NSNumber)?.uintValue ?? 0
        Task { @MainActor [weak self] in
            guard let self else {return}
            if value==AVAudioSession.InterruptionType.began.rawValue {
                self.interrupted=true
                self.player?.pause()
                self.ownsSession=false
                self.playing=false
            } else if value==AVAudioSession.InterruptionType.ended.rawValue {
                self.interrupted=false
                if AVAudioSession.InterruptionOptions(rawValue:options).contains(.shouldResume) {
                    self.update()
                } else if self.enabled {self.problem="Nhấn Phát để nghe tiếp."}
            }
        }
    }
    @objc nonisolated private func route(_ note:Notification) {
        let value=(note.userInfo?[AVAudioSessionRouteChangeReasonKey] as? NSNumber)?.uintValue
        guard value==AVAudioSession.RouteChangeReason.oldDeviceUnavailable.rawValue else {return}
        Task { @MainActor [weak self] in
            if let self,self.enabled {self.set(false);self.problem="Đã tắt khi ngắt tai nghe."}
        }
    }
    @objc nonisolated private func reset() {
        Task { @MainActor [weak self] in
            self?.player=nil;self?.ownsSession=false;self?.interrupted=false;self?.update()
        }
    }
    func set(_ on:Bool) {
        enabled=on
        UserDefaults.standard.set(on,forKey:"Infinity.admin.sound")
        if on {interrupted=false;if level==0 {level=0.24}}
        problem=""
        update()
    }
    func scene(_ allowed:Bool) {
        active=allowed
        update()
    }
    private func pause() {
        player?.pause()
        playing=false
        if ownsSession {try? AVAudioSession.sharedInstance().setActive(false,options:.notifyOthersOnDeactivation)}
        ownsSession=false
    }
    private func update() {
        guard active,enabled,!interrupted else {pause();return}
        if player?.isPlaying==true {return}
        do {
            let audio=AVAudioSession.sharedInstance()
            try audio.setCategory(.playback,mode:.default,options:[.mixWithOthers])
            try audio.setActive(true)
            ownsSession=true
            if player==nil {
                guard let url=Bundle.main.url(forResource:song ? "InfinityMix2":"InfinityMix",withExtension:"mp3") else {
                    throw AccessFailure("Thiếu bài Infinity Mix trong ứng dụng.")
                }
                let track=try AVAudioPlayer(contentsOf:url)
                track.numberOfLoops = -1
                player=track
            }
            player?.volume=Float(level)
            guard player?.play()==true else {throw AccessFailure("Chưa thể phát nhạc.")}
            playing=true;problem=""
        } catch {pause();problem=error.localizedDescription}
    }
}
struct AdminMusicPanel:View {
    @ObservedObject var music:AdminMusic
    var body:some View {
        VStack(alignment:.leading,spacing:12) {
            Toggle(isOn:Binding(get:{music.enabled},set:{music.set($0)})) {
                HStack(spacing:13) {
                    StudioIcon(name:music.playing ? "waveform":"music.note",tint:Studio.iris)
                    VStack(alignment:.leading,spacing:4) {
                        Text(music.song ? "Infinity Mix 2":"Infinity Mix").font(.subheadline.bold())
                        Text(music.playing ? "Đang phát · Lặp lại":"Nhạc nền Admin").font(.footnote).foregroundColor(Studio.sub)
                    }
                }
            }.tint(Studio.mint)
            Picker("Bài hát",selection:$music.song) {
                Text("Infinity Mix").tag(false)
                Text("Infinity Mix 2").tag(true)
            }.pickerStyle(.segmented)
            if music.enabled {
                HStack {
                    Image(systemName:"speaker.wave.1.fill").font(.footnote)
                    Slider(value:$music.level,in:0...1).accessibilityLabel("Âm lượng Admin")
                    Text("\(Int((music.level*100).rounded()))%").font(.footnote.monospacedDigit()).frame(width:44)
                }
                if !music.playing {
                    Button("Phát"){music.set(true)}
                }
            }
            if !music.problem.isEmpty {Text(music.problem).font(.footnote).foregroundColor(Studio.gold)}
        }.tile()
    }
}
