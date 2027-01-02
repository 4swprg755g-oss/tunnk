import SwiftUI

struct SourceFileEntry: Codable, Hashable {
    let path: String
    let size: Int
}

struct SourceSectionManifest: Codable {
    let title: String
    let root: String
    let count: Int
    let files: [SourceFileEntry]
}

struct UnifiedManifest: Codable {
    let version: Int
    let wq: SourceSectionManifest
    let infinity: SourceSectionManifest
}

enum SourceTab: String, CaseIterable, Identifiable {
    case wq = "WQ"
    case infinity = "Infinity"

    var id: String { rawValue }

    var title: String {
        switch self {
        case .wq: return "WQ Files"
        case .infinity: return "Infinity 136"
        }
    }

    var subtitle: String {
        switch self {
        case .wq: return "File browser, container & cache tools (Obj-C/Swift)"
        case .infinity: return "Host, InfinityUI, Admin, Backend & 136 modules"
        }
    }

    var icon: String {
        switch self {
        case .wq: return "folder.fill.badge.gearshape"
        case .infinity: return "sparkles.rectangle.stack.fill"
        }
    }

    var accentColor: Color {
        switch self {
        case .wq: return .cyan
        case .infinity: return .purple
        }
    }
}

struct UnifiedSourceRootView: View {
    @State private var selectedTab: SourceTab = .wq
    @State private var manifest: UnifiedManifest?

    var body: some View {
        TabView(selection: $selectedTab) {
            NavigationStack {
                SourceModuleBrowserView(
                    tab: .wq,
                    rootRelativePath: "Sources/WQFiles/WQFiles-main",
                    manifestSection: manifest?.wq
                )
                .navigationTitle("WQ Files")
            }
            .tabItem {
                Label(SourceTab.wq.rawValue, systemImage: SourceTab.wq.icon)
            }
            .tag(SourceTab.wq)

            NavigationStack {
                SourceModuleBrowserView(
                    tab: .infinity,
                    rootRelativePath: "Sources/Infinity136",
                    manifestSection: manifest?.infinity
                )
                .navigationTitle("Infinity 136")
            }
            .tabItem {
                Label(SourceTab.infinity.rawValue, systemImage: SourceTab.infinity.icon)
            }
            .tag(SourceTab.infinity)
        }
        .tint(selectedTab.accentColor)
        .onAppear(perform: loadManifestJSON)
    }

    private func loadManifestJSON() {
        guard manifest == nil,
              let url = Bundle.main.url(forResource: "manifest", withExtension: "json"),
              let data = try? Data(contentsOf: url),
              let decoded = try? JSONDecoder().decode(UnifiedManifest.self, from: data) else {
            return
        }
        manifest = decoded
    }
}

struct SourceModuleBrowserView: View {
    let tab: SourceTab
    let rootRelativePath: String
    let manifestSection: SourceSectionManifest?

    @State private var searchText = ""
    @State private var entries: [SourceFileEntry] = []
    @State private var sourceMode = "Đang tải..."

    private var filteredEntries: [SourceFileEntry] {
        let query = searchText.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !query.isEmpty else { return entries }
        return entries.filter { $0.path.localizedCaseInsensitiveContains(query) }
    }

    var body: some View {
        List {
            Section {
                VStack(alignment: .leading, spacing: 6) {
                    HStack {
                        Image(systemName: tab.icon)
                            .foregroundStyle(tab.accentColor)
                            .font(.title3)
                        Text(tab.title)
                            .font(.headline)
                    }
                    Text(tab.subtitle)
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                    Divider()
                    Text("Path: \(rootRelativePath)")
                        .font(.caption.monospaced())
                        .foregroundStyle(.secondary)
                    HStack(spacing: 12) {
                        Label("\(manifestSection?.count ?? entries.count) files", systemImage: "doc.on.doc")
                            .font(.caption2)
                            .foregroundStyle(tab.accentColor)
                        Label(sourceMode, systemImage: "checkmark.circle.fill")
                            .font(.caption2)
                            .foregroundStyle(.green)
                    }
                }
                .padding(.vertical, 4)
            }

            Section("Files & Modules (\(filteredEntries.count))") {
                if filteredEntries.isEmpty {
                    Text("Không có file khớp từ khoá tìm kiếm.")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                } else {
                    ForEach(filteredEntries, id: \.path) { item in
                        HStack {
                            Image(systemName: iconForFile(item.path))
                                .foregroundStyle(tab.accentColor)
                                .font(.caption)
                                .frame(width: 18)
                            Text(item.path)
                                .font(.system(.caption, design: .monospaced))
                                .lineLimit(1)
                            Spacer()
                            Text(ByteCountFormatter.string(fromByteCount: Int64(item.size), countStyle: .file))
                                .font(.caption2.monospaced())
                                .foregroundStyle(.secondary)
                        }
                    }
                }
            }
        }
        .searchable(text: $searchText, prompt: "Lọc file \(tab.title)...")
        .onAppear(perform: populateEntries)
        .onChange(of: manifestSection?.count) { _, _ in
            populateEntries()
        }
    }

    private func populateEntries() {
        let baseURL = Bundle.main.bundleURL.appendingPathComponent(rootRelativePath)
        if let enumerator = FileManager.default.enumerator(
            at: baseURL,
            includingPropertiesForKeys: [.isRegularFileKey, .fileSizeKey],
            options: [.skipsHiddenFiles]
        ) {
            var collected: [SourceFileEntry] = []
            for case let fileURL as URL in enumerator {
                if let values = try? fileURL.resourceValues(forKeys: [.isRegularFileKey, .fileSizeKey]),
                   values.isRegularFile == true {
                    let rel = fileURL.path.replacingOccurrences(of: baseURL.path + "/", with: "")
                    collected.append(SourceFileEntry(path: rel, size: values.fileSize ?? 0))
                }
            }
            if !collected.isEmpty {
                entries = Array(collected.sorted { $0.path < $1.path }.prefix(500))
                sourceMode = "Bundle trực tiếp"
                return
            }
        }

        if let section = manifestSection {
            entries = Array(section.files.prefix(500))
            sourceMode = "Manifest tích hợp"
        } else {
            sourceMode = "Chờ manifest"
        }
    }

    private func iconForFile(_ path: String) -> String {
        let lower = path.lowercased()
        if lower.hasSuffix(".swift") || lower.hasSuffix(".m") || lower.hasSuffix(".h") {
            return "swift"
        } else if lower.hasSuffix(".plist") || lower.hasSuffix(".json") || lower.hasSuffix(".yml") || lower.hasSuffix(".sql") {
            return "doc.badge.gearshape"
        } else if lower.hasSuffix(".png") || lower.hasSuffix(".jpg") || lower.hasSuffix(".webp") {
            return "photo"
        } else if lower.hasSuffix(".mp3") || lower.hasSuffix(".mp4") {
            return "waveform"
        }
        return "doc"
    }
}
