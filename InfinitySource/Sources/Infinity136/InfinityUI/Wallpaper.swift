import Foundation
import SwiftUI
import PhotosUI
import ImageIO
import UIKit
import AVFoundation

@MainActor
final class WallpaperStore: ObservableObject {
    enum Mode: String { case horizon, galaxy, photo, dark }
    @Published var mode: Mode {
        didSet { UserDefaults.standard.set(mode.rawValue, forKey:"Infinity.wallpaper.mode") }
    }
    @Published private(set) var photo: UIImage?
    @Published private(set) var loading = false
    @Published var problem: String?
    let movie = Bundle.main.url(forResource:"Horizon",withExtension:"mp4")
    @Published private(set) var poster: UIImage?
    private var preparing = false

    // The preview in Settings uses a still, so the app needs one video decoder.
    func preparePoster() async {
        guard let movie, poster == nil, !preparing else { return }
        preparing = true
        defer { preparing = false }
        let generator = AVAssetImageGenerator(asset:AVURLAsset(url:movie))
        generator.appliesPreferredTrackTransform = true
        if let frame = try? await generator.image(at:.zero) {
            poster = UIImage(cgImage:frame.image)
        }
    }
    private static func destination() throws -> URL {
        let root = try FileManager.default.url(for:.applicationSupportDirectory,in:.userDomainMask,appropriateFor:nil,create:true)
        return root.appendingPathComponent("Infinity-Wallpaper.jpg")
    }
    init() {
        let saved = UserDefaults.standard.string(forKey:"Infinity.wallpaper.mode") ?? ""
        let url = try? Self.destination()
        let image = url.flatMap { UIImage(contentsOfFile:$0.path) }
        photo = image
        let preferred = Mode(rawValue:saved) ?? .horizon
        mode = preferred == .photo && image == nil ? .horizon : preferred
    }
    private nonisolated static func thumbnail(_ bytes: Data) throws -> Data {
        guard bytes.count <= 48*1024*1024,
              let source = CGImageSourceCreateWithData(bytes as CFData,nil) else { throw CocoaError(.fileReadCorruptFile) }
        let options: [CFString:Any] = [
            kCGImageSourceCreateThumbnailFromImageAlways:true,
            kCGImageSourceCreateThumbnailWithTransform:true,
            kCGImageSourceThumbnailMaxPixelSize:2400
        ]
        guard let thumb = CGImageSourceCreateThumbnailAtIndex(source,0,options as CFDictionary),
              let result = UIImage(cgImage:thumb).jpegData(compressionQuality:0.91)
        else { throw CocoaError(.fileReadCorruptFile) }
        return result
    }
    func usePhoto(_ item: PhotosPickerItem) async {
        guard !loading else { return }
        loading = true
        problem = nil
        defer { loading = false }
        do {
            guard let original = try await item.loadTransferable(type:Data.self) else { throw CocoaError(.fileReadUnknown) }
            let data = try await Task.detached(priority:.userInitiated) { try Self.thumbnail(original) }.value
            try Task.checkCancellation()
            guard let image = UIImage(data:data) else { throw CocoaError(.fileReadCorruptFile) }
            try data.write(to:Self.destination(),options:.atomic)
            photo = image
            mode = .photo
        } catch is CancellationError {
            return
        } catch {
            problem = "Không mở được ảnh. Chọn ảnh khác tối đa 48 MiB hoặc tải ảnh từ iCloud trước."
        }
    }
    func removePhoto() {
        do {
            let file = try Self.destination()
            if FileManager.default.fileExists(atPath:file.path) { try FileManager.default.removeItem(at:file) }
            if mode == .photo { mode = .horizon }
            photo = nil
            problem = nil
        } catch { problem = "Chưa xóa được bản sao trong ứng dụng." }
    }
}

@MainActor
private final class HorizonSurface: UIView {
    override class var layerClass: AnyClass { AVPlayerLayer.self }
    private var queue: AVQueuePlayer?
    private var looper: AVPlayerLooper?

    private var url:URL?
    private var wantsPlay=false
    private var monitor:Task<Void,Never>?
    private var repairs=0
    func show(_ source:URL,active:Bool) {
        if url != source || queue == nil {
            releaseMovie()
            url=source
            repairs=0
            setup(source)
        }
        if wantsPlay != active {
            wantsPlay=active
            if active { repairs=0; queue?.play(); watch() }
            else { monitor?.cancel(); queue?.pause() }
        }
    }
    private func setup(_ url:URL) {
        guard let layer = layer as? AVPlayerLayer else { return }
        let player = AVQueuePlayer()
        player.isMuted=true
        player.volume=0
        player.allowsExternalPlayback=false
        player.preventsDisplaySleepDuringVideoPlayback=false
        player.automaticallyWaitsToMinimizeStalling=false
        layer.videoGravity = .resizeAspectFill
        layer.player=player
        queue=player
        looper=AVPlayerLooper(player:player,templateItem:AVPlayerItem(url:url))
    }
    private func watch() {
        monitor?.cancel()
        monitor=Task { @MainActor [weak self] in
            var last:Double = -1
            var stalls=0
            while !Task.isCancelled {
                do {try await Task.sleep(nanoseconds:2_500_000_000)} catch {return}
                guard let self,self.wantsPlay,let queue=self.queue,let source=self.url else { return }
                guard self.window != nil else { continue }
                let position=queue.currentTime().seconds
                if queue.status != .failed && self.looper?.status != .failed && position.isFinite && abs(position-last)>0.025 {
                    stalls=0
                    if last>=0 {self.repairs=0}
                    last=position
                    continue
                }
                stalls+=1
                if stalls==1 {queue.play();continue}
                if self.repairs>=2 {
                    // Leave the still poster visible instead of a black or stalled layer.
                    queue.pause()
                    (self.layer as? AVPlayerLayer)?.player=nil
                    self.looper?.disableLooping()
                    self.looper=nil
                    self.queue=nil
                    self.wantsPlay=false
                    self.url=nil
                    return
                }
                self.repairs+=1
                queue.pause()
                self.looper?.disableLooping()
                queue.removeAllItems()
                self.setup(source)
                self.queue?.play()
                stalls=0
                last = -1
            }
        }
    }
    func releaseMovie() {
        monitor?.cancel()
        monitor=nil
        wantsPlay=false
        url=nil
        queue?.pause()
        looper?.disableLooping()
        (layer as? AVPlayerLayer)?.player = nil
        queue?.removeAllItems()
        looper = nil
        queue = nil
    }
}

@MainActor
private struct HorizonVideo: UIViewRepresentable {
    let url: URL
    let active:Bool
    func makeUIView(context: Context) -> HorizonSurface {
        let view = HorizonSurface(frame:.zero)
        view.isUserInteractionEnabled = false
        view.isOpaque = false
        view.show(url,active:active)
        return view
    }
    func updateUIView(_ view:HorizonSurface,context:Context) {view.show(url,active:active)}
    static func dismantleUIView(_ view:HorizonSurface,coordinator:()) { view.releaseMovie() }
}

@MainActor
struct InfinityBackdrop: View {
    var preview = false
    @Environment(\.scenePhase) private var phase
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @AppStorage("Infinity.wallpaper.play") private var play = true
    @EnvironmentObject private var store: WallpaperStore
    @AppStorage("Infinity.wallpaper.dimming") private var dim = 0.37
    var body: some View {
        GeometryReader { frame in
            ZStack {
                Ink.canvas
                if store.mode != .dark {
                    Group {
                        if store.mode == .horizon, let image = store.poster {
                            Image(uiImage:image).resizable()
                        } else if store.mode == .horizon && store.movie != nil {
                            Ink.canvas
                        } else if store.mode == .photo, let image = store.photo {
                            Image(uiImage:image).resizable()
                        } else {
                            Image("MilkyWay").resizable()
                        }
                    }
                    .scaledToFill()
                    .frame(width:frame.size.width,height:frame.size.height)
                    .clipped()
                    if store.mode == .horizon, !preview, play, !reduceMotion,
                       let url = store.movie {
                        HorizonVideo(url:url,active:phase == .active).frame(width:frame.size.width,height:frame.size.height)
                    }
                    Color.black.opacity(min(0.85,max(0.1,dim)))
                    LinearGradient(colors:[Ink.canvas.opacity(0.46),.clear,Ink.canvas.opacity(0.62)],
                                   startPoint:.top,endPoint:.bottom)
                }
            }.frame(width:frame.size.width,height:frame.size.height).clipped()
        }.allowsHitTesting(false).accessibilityHidden(true)
        .task(id:store.mode) {
            if store.mode == .horizon { await store.preparePoster() }
        }
    }
}

@MainActor
struct WallpaperCard: View {
    @ObservedObject private var access=DeviceAccess.shared
    @EnvironmentObject private var store: WallpaperStore
    @AppStorage("Infinity.wallpaper.dimming") private var dim = 0.37
    @State private var selection: PhotosPickerItem?
    @AppStorage("Infinity.wallpaper.play") private var play = true
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    var body: some View {
        VStack(alignment:.leading,spacing:12) {
            Label("Nền trong ứng dụng",systemImage:"photo.on.rectangle").font(.headline)
            if !access.background.isEmpty {
                InfinityFill(code:access.background).frame(height:90)
                    .clipShape(RoundedRectangle(cornerRadius:14))
                Label("Admin đang đặt màu nền chung. Ảnh và video riêng vẫn được giữ và sẽ hiện lại khi Admin bỏ màu chung.",systemImage:"paintpalette")
                    .font(.footnote).foregroundColor(.secondary)
            } else {
                personalControls
            }
        }.surface()
        .onChange(of:selection) { item in
            guard let item else { return }
            Task { await store.usePhoto(item); selection = nil }
        }
    }
    @ViewBuilder private var personalControls:some View {
            InfinityBackdrop(preview:true).frame(height:110).clipShape(RoundedRectangle(cornerRadius:14))
                .overlay(RoundedRectangle(cornerRadius:14).stroke(Ink.stroke))
            Picker("Chọn nền",selection:$store.mode) {
                Text("Hố đen").tag(WallpaperStore.Mode.horizon)
                Text("Ngân Hà").tag(WallpaperStore.Mode.galaxy)
                if store.photo != nil { Text("Ảnh riêng").tag(WallpaperStore.Mode.photo) }
                Text("Tối").tag(WallpaperStore.Mode.dark)
            }.pickerStyle(.segmented)
            if store.mode == .horizon {
                Toggle("Phát nền động",isOn:$play).disabled(reduceMotion || store.movie == nil)
                if store.movie == nil {
                    Text("Thiếu Horizon.mp4 trong ứng dụng. Đang dùng nền Ngân Hà.").hint()
                } else if reduceMotion {
                    Text("iOS đang bật Giảm chuyển động. Nền sẽ hiển thị ảnh tĩnh.").hint()
                } else {
                    Text("Video 15 giây phát lặp, không có tiếng. Ô trên hiển thị ảnh tĩnh.").hint()
                }
            }
            if store.mode != .dark {
                HStack {
                    Text("Độ tối").font(.subheadline)
                    Slider(value:$dim,in:0.15...0.85,step:0.01).accessibilityLabel("Độ tối của ảnh nền")
                    Text("\(Int((dim*100).rounded()))%").font(.caption.monospacedDigit())
                }
            }
            PhotosPicker(selection:$selection,matching:.images) {
                Label("Chọn ảnh riêng",systemImage:"photo.badge.plus").frame(maxWidth:.infinity)
            }.buttonStyle(.bordered).disabled(store.loading)
            if store.loading { ProgressView("Đang mở ảnh…") }
            if let problem = store.problem { Text(problem).font(.footnote).foregroundColor(.orange) }
            if store.photo != nil {
                Button("Xóa bản sao ảnh nền trong app",role:.destructive) { store.removePhoto() }
                    .font(.footnote).disabled(store.loading)
            }
    }
}
