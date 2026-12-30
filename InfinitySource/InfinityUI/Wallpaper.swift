import Foundation
import SwiftUI
import PhotosUI
import ImageIO
import UIKit

@MainActor
final class WallpaperStore: ObservableObject {
    enum Mode: String { case galaxy, photo, dark }
    @Published var mode: Mode {
        didSet { UserDefaults.standard.set(mode.rawValue, forKey:"Infinity.wallpaper.mode") }
    }
    @Published private(set) var photo: UIImage?
    @Published private(set) var loading = false
    @Published var problem: String?
    private static func destination() throws -> URL {
        let root = try FileManager.default.url(for:.applicationSupportDirectory,in:.userDomainMask,appropriateFor:nil,create:true)
        return root.appendingPathComponent("Infinity-Wallpaper.jpg")
    }
    init() {
        let saved = UserDefaults.standard.string(forKey:"Infinity.wallpaper.mode") ?? ""
        let url = try? Self.destination()
        let image = url.flatMap { UIImage(contentsOfFile:$0.path) }
        photo = image
        let preferred = Mode(rawValue:saved) ?? .galaxy
        mode = preferred == .photo && image == nil ? .galaxy : preferred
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
            if mode == .photo { mode = .galaxy }
            photo = nil
            problem = nil
        } catch { problem = "Chưa xóa được bản sao trong ứng dụng." }
    }
}

struct InfinityBackdrop: View {
    @EnvironmentObject private var store: WallpaperStore
    @AppStorage("Infinity.wallpaper.dimming") private var dim = 0.37
    var body: some View {
        GeometryReader { frame in
            ZStack {
                Ink.canvas
                if store.mode != .dark {
                    Group {
                        if store.mode == .photo, let image = store.photo {
                            Image(uiImage:image).resizable()
                        } else {
                            Image("MilkyWay").resizable()
                        }
                    }
                    .scaledToFill()
                    .frame(width:frame.size.width,height:frame.size.height)
                    .clipped()
                    Color.black.opacity(dim)
                    LinearGradient(colors:[Ink.canvas.opacity(0.46),.clear,Ink.canvas.opacity(0.62)],
                                   startPoint:.top,endPoint:.bottom)
                }
            }.frame(width:frame.size.width,height:frame.size.height).clipped()
        }.allowsHitTesting(false).accessibilityHidden(true)
    }
}

@MainActor
struct WallpaperCard: View {
    @EnvironmentObject private var store: WallpaperStore
    @AppStorage("Infinity.wallpaper.dimming") private var dim = 0.37
    @State private var selection: PhotosPickerItem?
    var body: some View {
        VStack(alignment:.leading,spacing:12) {
            Label("Nền trong ứng dụng",systemImage:"photo.on.rectangle").font(.headline)
            InfinityBackdrop().frame(height:98).clipShape(RoundedRectangle(cornerRadius:14))
                .overlay(RoundedRectangle(cornerRadius:14).stroke(Ink.stroke))
            Picker("Chọn nền",selection:$store.mode) {
                Text("Ngân Hà").tag(WallpaperStore.Mode.galaxy)
                if store.photo != nil { Text("Ảnh riêng").tag(WallpaperStore.Mode.photo) }
                Text("Tối").tag(WallpaperStore.Mode.dark)
            }.pickerStyle(.segmented)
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
        }.surface()
        .onChange(of:selection) { item in
            guard let item else { return }
            Task { await store.usePhoto(item); selection = nil }
        }
    }
}
