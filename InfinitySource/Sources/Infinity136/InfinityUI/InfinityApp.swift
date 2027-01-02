import SwiftUI
import UIKit

@main
@MainActor
struct InfinityApp: App {
    @Environment(\.scenePhase) private var phase
    @StateObject private var music = InfintyMusic()
    @StateObject private var files = StorageManager()
    @StateObject private var target = AvatarDestination()
    @StateObject private var access = DeviceAccess.shared
    @State private var launchDocuments:[DocumentIntake] = []
    private func syncAudio() {
        if !access.allows("video") && music.videoID != nil { music.videoID=nil }
        music.scene(phase == .active && access.allows("music"))
    }
    var body:some Scene {
        WindowGroup {
            ZStack {
                if access.active {
                    InfinityWorkspace(visible:true,launchDocuments:$launchDocuments)
                        .environmentObject(files)
                        .environmentObject(target)
                        .environmentObject(music)
                        .id(access.scope)
                        .onAppear { files.refreshFiles() }
                } else {
                    InfinityLock(access:access)
                        .onOpenURL { url in
                            // Hold the security-scoped URL until the first online check completes.
                            guard url.isFileURL, launchDocuments.count < 10 else { return }
                            let request = ImportRequest(compare:false,body:false,folder:false)
                            launchDocuments.append(DocumentIntake([url],request:request))
                        }
                }
            }
            .preferredColorScheme(.dark)
            .overlay(alignment:.top) {
                InboxEntry(inbox:access.inbox,banner:true)
            }
            .onDisappear { music.scene(false) }
            .onChange(of:access.active) { _ in syncAudio() }
            .onChange(of:access.scope) { _ in syncAudio() }
            .onChange(of:phase) { value in if value != .inactive { syncAudio() } }
            .task(id:phase) {
                guard phase == .active else { return }
                while !Task.isCancelled {
                    await access.refresh()
                    if Task.isCancelled { return }
                    syncAudio()
                    do { try await Task.sleep(nanoseconds:10_000_000_000) }
                    catch { return }
                }
            }
        }
    }
}
