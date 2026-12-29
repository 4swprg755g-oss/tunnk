import SwiftUI
import UIKit

@main
@MainActor
struct InfinityApp: App {
    @Environment(\.scenePhase) private var phase
    @StateObject private var music = InfintyMusic()
    @StateObject private var files = StorageManager()
    @StateObject private var target = AvatarDestination()
    var body:some Scene {
        WindowGroup {
            InfinityWorkspace(visible:true)
                .environmentObject(files)
                .environmentObject(target)
                .environmentObject(music)
                .preferredColorScheme(.dark)
                .onAppear {
                    if phase == .active || UIApplication.shared.applicationState == .active { music.scene(true) }
                    files.refreshFiles()
                }
                .task {
                    // Cover a cold launch when the scene connects before the
                    // didBecomeActive observer is installed.
                    for _ in 0..<12 {
                        if Task.isCancelled { return }
                        if UIApplication.shared.applicationState == .active {
                            music.scene(true)
                            return
                        }
                        do { try await Task.sleep(nanoseconds:150_000_000) } catch { return }
                    }
                }
                .onChange(of:phase) { value in
                    if value == .active { music.scene(true) }
                    if value == .background { music.scene(false) }
                }
                .onReceive(NotificationCenter.default.publisher(for:UIApplication.didBecomeActiveNotification)) { _ in
                    music.scene(true)
                }
                .onReceive(NotificationCenter.default.publisher(for:UIApplication.didEnterBackgroundNotification)) { _ in
                    music.scene(false)
                }
        }
    }
}
