import SwiftUI
import UniformTypeIdentifiers

private enum Overlay: String, Identifiable {
    case sources, peers
    var id: String { rawValue }
}

@MainActor
struct InfinityWorkspace: View {
    @ObservedObject private var access = DeviceAccess.shared
    let visible: Bool
    @Binding var launchDocuments:[DocumentIntake]
    @EnvironmentObject private var music: InfintyMusic
    @EnvironmentObject private var destination: AvatarDestination
    @EnvironmentObject private var store: StorageManager
    @StateObject private var session = FormaSession()
    @StateObject private var wifi = WiFiService()
    @StateObject private var wallpaper = WallpaperStore()
    @StateObject private var meter = FrameMeter()
    @StateObject private var weather = WeatherFeed()
    @State private var selected = Destination.home
    @State private var draft = CustomAvatarProfile.start
    @State private var page: Overlay?
    @State private var batch:ImportBatch?
    @State private var incoming:[DocumentIntake] = []
    @State private var importTask: Task<Void,Never>?
    @State private var importID = UUID()
    @State private var request: ImportAction?
    @State private var picker: ImportRequest?
    @State private var pickerVisible = false
    private var picking: Bool { picker != nil || pickerVisible }
    @AppStorage("Infinity.saveIncoming") private var saveIncoming = true
    @State private var comparing = false
    @State private var importToBody = false
    @State private var pickedFromFiles = false
    @State private var poseImport = false
    @State private var busy = false
    @State private var transfer: FormaOutput?
    @State private var queuedProfile: CustomAvatarProfile?
    @State private var includeAvatar = false
    @State private var outputMesh = false
    @AppStorage("Infinity.avatar.meshExport") private var preferMesh = false
    @State private var toast = ""
    @State private var ticket = UUID()
    @Environment(\.scenePhase) private var phase
    @AppStorage("InfinityTab.showFPS") private var showFPS = true
    @AppStorage("InfinityTab.showWeather") private var showWeather = false
    @AppStorage("InfinityTab.weatherCity") private var city = "Hà Nội"
    @AppStorage("InfinityTab.color") private var tone = Ink.tones[0]

    var body: some View {
        workspace.environmentObject(wallpaper)
            .environmentObject(session).environmentObject(destination).environmentObject(music).environmentObject(store)
            .onChange(of:session.output?.id) { _ in
                guard let file = session.output, !file.isModel, !file.localOnly else { return }
                guard access.allows("target"),access.canCreate else {return}
                destination.exported(name:file.name,data:file.bytes,source:session.source)
            }
    }
    private var canvas: some View {
        ZStack(alignment:.top) {
            if !access.background.isEmpty {
                InfinityFill(code:access.background).ignoresSafeArea()
            } else if access.allows("wallpaper") { InfinityBackdrop().ignoresSafeArea() } else { Ink.canvas.ignoresSafeArea() }
            LinearGradient(colors:[Ink.rgb(tone).opacity(0.055),Color.clear],startPoint:.topLeading,endPoint:.bottom)
                .ignoresSafeArea().allowsHitTesting(false)
            infinityWorkspace
                .frame(maxWidth:.infinity,maxHeight:.infinity)
            if busy {
                Color.black.opacity(0.52).ignoresSafeArea()
                VStack(spacing:14) {
                    ProgressView("Đang đọc tệp…")
                    Text("iCloud có thể cần thời gian để tải bản sao.").font(.caption)
                    Button("Hủy",role:.cancel) { cancelRead() }.buttonStyle(.bordered)
                }.padding(24).background(.ultraThinMaterial,in:RoundedRectangle(cornerRadius:20))
                    .frame(maxWidth:.infinity,maxHeight:.infinity)
            }
            if !toast.isEmpty {
                Label(toast,systemImage:"checkmark.circle.fill").font(.subheadline.bold())
                    .padding(13).background(.regularMaterial,in:Capsule()).padding(.top,8).allowsHitTesting(false)
            }
        }.accentColor(Ink.rgb(tone)).tint(Ink.rgb(tone))
    }
    private var observingScene: some View {
        canvas
        .onAppear {
            start()
            if !access.allows("import") {launchDocuments.removeAll()}
            if !launchDocuments.isEmpty {
                incoming.append(contentsOf:launchDocuments)
                launchDocuments.removeAll()
                drainInbox()
            }
        }
        .onOpenURL(perform:receive)
        .onChange(of:access.canDownload) { allowed in if !allowed { destination.setAuto(false) } }
        .onChange(of:access.canCreate) { can in
            if !can { session.output=nil; transfer=nil; includeAvatar=false; destination.setAuto(false);destination.clearPending() }
        }
        .onChange(of:visible) { _ in sensors() }
        .onDisappear { meter.enable(false); weather.stop() }
        .onChange(of:phase) { next in
            if next == .background { wifi.cancelTest() }
            sensors()
        }
        .onChange(of:music.importing) { active in if !active { drainInbox() } }
        .onChange(of:includeAvatar) { shown in if !shown { DispatchQueue.main.async { drainInbox() } } }
        .onChange(of:showFPS) { _ in sensors() }
        .onChange(of:showWeather) { _ in sensors() }
    }
    private var observingSession: some View {
        observingScene
        .onChange(of:session.opened) { number in
            if number > 1 && !session.externalReady { confirm("Đã nạp \(session.source?.count ?? 0) byte") }
        }
        .onChange(of:destination.selectedInput?.id) { _ in drainInbox() }
        .onChange(of:session.editRevision) { _ in
            if selected == .bodyTab { reconcileBodyDraft() }
        }
        .onChange(of:session.openModel) { _ in
            reconcileBodyDraft()
            openInfinity(.bodyTab)
            confirm("Đã nạp mẫu 3D")
        }
    }
    private var presentingPanels: some View {
        observingSession
        .sheet(item:$page,onDismiss:afterPanel) { item in panel(item).accentColor(Ink.rgb(tone)).tint(Ink.rgb(tone)) }
        .sheet(item:$session.output,onDismiss:adoptOutput) { file in
            FormaExportSheet(file:file,store:store,source:session.importedOriginal ?? session.source,sourceName:session.state?.filename ?? "assetindexer") { transfer = file }.accentColor(Ink.rgb(tone))
        }
    }
    private var presentingImports: some View {
        presentingPanels
        .sheet(item:$picker,onDismiss:{
            pickerVisible = false
            drainInbox()
        }) { request in
            AssetDocumentPicker(request:request) { intake in
                if let intake { incoming.append(intake) }
                picker = nil
                // Wait for dismissal before presenting the review or any error.
                // Some providers send the result after dismissal instead.
                if !pickerVisible { DispatchQueue.main.async { drainInbox() } }
            }.ignoresSafeArea().onAppear { pickerVisible = true }
        }
        .onChange(of:session.notice) { message in
            if message == nil { DispatchQueue.main.async { drainInbox() } }
        }
        .allowsHitTesting(batch == nil)
        .accessibilityHidden(batch != nil)
        .overlay {
            if let review = batch {
                ImportReview(batch:review,compare:comparing,hasEdits:hasEdits,activeDigest:session.sourceDigest,
                    cancel:{
                        batch = nil
                        DispatchQueue.main.async { drainInbox() }
                    },choose:{ item,keep,save,extra in
                        batch = nil
                        commitSelection(item,keepEdits:keep,preserveInput:save,extra:extra)
                    })
                    .id(review.id)
                    .background(Ink.canvas.ignoresSafeArea())
                    .tint(Ink.rgb(tone))
            }
        }
    }
    private var workspace: some View {
        presentingImports
        .confirmationDialog("Xuất cùng các chỉnh sửa Avatar?",isPresented:$includeAvatar,titleVisibility:.visible) {
            Button("Cơ thể và Avatar") { exportTogether() }
            Button("Chỉ Cơ thể") { exportBody(mesh:outputMesh) }
            Button("Hủy",role:.cancel) {}
        } message: {
            Text("Mẫu " + draft.preset.title + " đang được chỉnh. Bản kết hợp sẽ dùng các thông số của cả hai tab.")
        }
        .alert("Infinity",isPresented:Binding(get:{session.notice != nil},set:{ if !$0 {session.notice = nil} })) {
            Button("Đóng",role:.cancel) {}
        } message: { Text(session.notice ?? "") }
        .confirmationDialog("Bạn muốn nạp tệp mới thế nào?",isPresented:Binding(
            get:{session.pending != nil},set:{ if !$0 {session.pending = nil} }),titleVisibility:.visible,presenting:session.pending) { file in
            Button("Dùng thông số trong tệp mới"){ session.resolve(file,keep:false) }
            Button("Áp dụng thêm các thay đổi hiện tại"){ session.resolve(file,keep:true) }
            Button("Hủy",role:.cancel){ session.pending = nil }
        } message: { file in Text(file.name) }
    }
    private var hasEdits:Bool {
        (session.state?.dirty ?? 0) > 0 || draft.hasAvatarDraft
    }
    private func exportAsset(mesh:Bool) {
        guard access.canCreate else {session.notice="Admin chưa cho tạo tệp.";return}
        guard draft.hasAvatarDraft && access.preset(draft.preset.id) && (!draft.preset.needsExternalAsset || session.externalReady) else { exportBody(mesh:mesh); return }
        outputMesh = mesh
        includeAvatar = true
    }
    private func exportBody(mesh:Bool) {
        access.create(["body"],session:session) {
            if mesh { session.exportSurface(allowUnchanged:true) }
            else { session.exportFile(model:false) }
        }
    }
    private func exportTogether() {
        let preset=draft.preset.id
        access.create(["body","avatar","preset."+String(preset)],session:session) {
            guard draft.preset.id==preset else { return }
            renderTogether()
        }
    }
    private func renderTogether() {
        if selected == .bodyTab { reconcileBodyDraft() }
        do {
            let writer = AvatarWriter(session:session,draft:draft)
            let rendered = try writer.render(gender:session.state?.g ?? "M",bakeToMesh:outputMesh)
            session.output = rendered.file
        } catch { session.notice = error.localizedDescription }
    }
    private func isMusic(_ url:URL) -> Bool {
        guard let type = UTType(filenameExtension:url.pathExtension) else { return false }
        return type.conforms(to:.audio) && !url.lastPathComponent.lowercased().hasPrefix("assetindexer")
    }
    private func receive(_ url:URL) {
        guard access.allows("import"),url.isFileURL else { return }
        incoming.append(DocumentIntake([url],request:ImportRequest(compare:false,body:selected == .bodyTab,folder:false)))
        drainInbox()
    }
    private func drainInbox() {
        guard !music.importing, !busy, !picking, batch == nil,
              page == nil, session.output == nil, session.notice == nil, !includeAvatar else { return }
        if access.allows("target"),access.allows("import"),let source = destination.selectedInput {
            destination.selectedInput = nil
            stage(compare:false,body:selected == .bodyTab,fromFiles:true,pose:editingPose) {
                var batch = ImportBatch()
                batch.include(source.bytes,name:source.name)
                return batch
            }
            return
        }
        guard !incoming.isEmpty else { return }
        let next = incoming.removeFirst()
        guard let url = next.urls.first else {
            session.notice = "Chưa nhận được tệp nào. Bạn có thể thử chọn thư mục chứa tệp."
            return
        }
        if !next.request.folder && !next.request.compare && next.urls.count == 1 && isMusic(url) {
            guard access.allows("music"),access.allows("settings") else {session.notice="Đã khóa nhập nhạc.";return}
            switchTo(.settings)
            music.choose(url)
            return
        }
        read(next)
    }
    private func openInfinity(_ next:Destination) {
        switchTo(next)
    }
    private var infinityWorkspace: some View {
        VStack(spacing:0) {
            screen.frame(maxWidth:.infinity,maxHeight:.infinity)
                .overlay {
                    if access.allows("video"),let video = music.videoID { VideoWindow(videoID:video).id(video) }
                }
            Dock(active:selected,select:switchTo)
        }.frame(maxWidth:780)
    }
    @ViewBuilder private var screen: some View {
        if !access.allows(selected.permission) {
            ScrollView {
                VStack(alignment:.leading,spacing:16) {
                    LockHint(text:"Admin đã khóa tab " + selected.name)
                    DeviceBadge(access:access)
                }.padding(20)
            }
        } else { allowedScreen }
    }
    @ViewBuilder private var allowedScreen:some View {
        switch selected {
        case .home:
            InfintyHome(session:session,weather:weather,meter:meter,load:sources,pickExternal:{ chooseExternal(false,false) },historyLoad:reviewHistory,navigate:switchTo,link:peers,
                        hasAvatarDraft:draft.hasAvatarDraft,export:{ exportAsset(mesh:preferMesh) })
        case .avatar:
            AvatarPage(session:session,store:store,draft:$draft,load:sources,importAvatar:importAvatar,importFolder:{ chooseExternal(false,false,folder:true) },link:peers,
                       goBody:{switchTo(.bodyTab)})
        case .bodyTab:
            FormaBodyTab(session:session,openFile:bodyImport,more:sources,
                         compare:{chooseExternal(true,false)},exportAsset:exportAsset)
        case .wifi:
            WiFiPage(service:wifi)
        case .settings:
            PreferencesPage(meter:meter,weather:weather,store:store,connect:peers,copies:sources,importFile:bodyImport,
                            notify:{session.notice = $0})
        }
    }
    @ViewBuilder private func panel(_ item:Overlay) -> some View {
        switch item {
        case .sources: ImportPanel(store:store,hasSource:session.source != nil) { action in request = action; page = nil }
        case .peers: ConnectionPage(draft:draft) { queuedProfile = $0 }
        }
    }
    private func sources() {
        guard access.allows("import") else {session.notice="Admin đã khóa nạp tệp.";return}
        page = .sources
    }
    private func peers() {
        guard access.allows("peers"),access.preset(draft.preset.id) else {session.notice="Admin đã khóa chia sẻ cấu hình này.";return}
        let info = Bundle.main.infoDictionary
        guard let usage = info?["NSLocalNetworkUsageDescription"] as? String, !usage.isEmpty,
              let types = info?["NSBonjourServices"] as? [String], types.contains("_infinty-share._tcp") else {
            session.notice = "Bản ứng dụng này chưa khai báo quyền kết nối mạng cục bộ cho Infinity."
            return
        }
        page = .peers
    }
    private func importAvatar() {
        switchTo(.avatar)
        DispatchQueue.main.async { chooseExternal(false,false) }
    }
    private func confirm(_ text:String) {
        let id = UUID()
        ticket = id
        toast = text
        DispatchQueue.main.asyncAfter(deadline:.now()+1.8) {
            if ticket == id { toast = "" }
        }
    }
    private func reconcileBodyDraft() {
        guard let values = session.state, let rig = values.avatarByRig,
              let m = rig["M"], let f = rig["F"] else { return }
        var updated = draft
        updated.reconcileBody(male:m.dimensions,female:f.dimensions)
        updated.reconcilePose(male:m.group,female:f.group,special:values.headSpecial)
        if updated.fingerprint != draft.fingerprint { draft = updated }
    }
    private func switchTo(_ next:Destination) {
        guard access.allows(next.permission) else {session.notice="Admin đã khóa tab " + next.name; return}
        if selected == .bodyTab && next != .bodyTab { reconcileBodyDraft() }
        if next == .bodyTab && selected != .bodyTab && access.preset(draft.preset.id) {
            do { try session.applyBodyDraft(draft) }
            catch { session.notice = error.localizedDescription; return }
        }
        if next == .bodyTab && (session.state?.tab == "aim" || session.state?.tab == "float") {
            session.send("tab","head")
        }
        selected = next
    }
    private func sensors() {
        meter.enable(showFPS && visible && phase == .active)
        if access.allows("weather") && showWeather && visible && phase == .active { weather.refresh(city) } else { weather.stop() }
    }
    private func start() {
        if !access.allows(selected.permission),let next=Destination.allCases.first(where:{access.allows($0.permission)}) {selected=next}
        access.endExport()
        destination.clearPending()
        if !access.allows("target") || !access.canCreate { destination.setAuto(false) }
        if Province.resolve(city) == nil { city = "Hà Nội" }
        sensors()
        if session.state == nil {
            draft.useDefaults(access.rows(draft.preset),magicVersion:access.magicVersion)
            let sample = UnityFSEngine.loadBundledAvatarDefault()
            session.start(sample?.data,name:sample?.name ?? BundledInfo.defaultAvatarFileName)
            if sample == nil { session.notice = "Không xác minh được bản gốc tích hợp. Bạn vẫn có thể nhập tệp từ ngoài." }
        }
    }
    private func adoptOutput() {
        access.endExport()
        defer { DispatchQueue.main.async { drainInbox() } }
        if let next = transfer {
            transfer = nil
            let revision = session.opened
            session.adopt(next.editable ?? next.bytes,name:next.name,userSelected:true)
            if revision != session.opened { draft = .start }
        }
    }
    private func afterPanel() {
        store.refreshFiles()
        defer { DispatchQueue.main.async { drainInbox() } }
        if let profile = queuedProfile {
            queuedProfile = nil
            guard access.preset(profile.preset.id) else {session.notice="Admin đã khóa mẫu này.";return}
            openInfinity(.avatar)
            draft = profile
            if profile.preset.needsExternalAsset && !session.externalReady { importAvatar() }
            else { confirm("Đã nhận cấu hình") }
        }
        guard let action = request else { return }
        request = nil
        switch action {
        case .choose: DispatchQueue.main.async { chooseExternal(false,selected == .bodyTab) }
        case .folder: DispatchQueue.main.async { chooseExternal(false,selected == .bodyTab,folder:true) }
        case .compare: DispatchQueue.main.async { chooseExternal(true,false) }
        case .original(let size):
            guard let sample = BundledInfo.reference(size:size) else {
                session.notice = "Không xác minh được mẫu gốc. Đã giữ nguyên phiên đang mở."
                return
            }
            let previous = session.opened
            session.adopt(sample,name:BundledInfo.fileName(size))
            if session.opened != previous { draft = .start }
        case .stored(let item): receive(item.url)
        case .previousPin:
            guard let url = BundledInfo.previousPin else { session.notice = "Không tìm thấy bản ghim cũ."; return }
            receive(url)
        }
    }
    private func cancelRead() {
        importID = UUID()
        importTask?.cancel()
        importTask = nil
        busy = false
        drainInbox()
    }
    private func chooseExternal(_ compare: Bool, _ body: Bool, folder: Bool = false) {
        guard access.allows("import"),!compare || access.allows("compare") else {session.notice="Admin đã khóa nạp hoặc so sánh.";return}
        guard !busy && !picking && batch == nil else { return }
        picker = ImportRequest(compare:compare,body:body,folder:folder)
    }
    private func bodyImport() { chooseExternal(false,true) }
    private func reviewHistory(_ file:DeviceSpace.File) {
        guard access.allows("history"),access.allows("import") else {session.notice="Admin đã khóa tính năng này.";return}
        stage(compare:false,body:true,fromFiles:true) {
            var result = ImportBatch()
            result.include(file.bytes,name:file.name)
            return result
        }
    }
    private var editingPose: Bool { selected == .avatar && draft.preset.needsExternalAsset }
    private func read(_ intake:DocumentIntake) {
        let request = intake.request
        let pose = !request.compare && !request.body && editingPose
        stage(compare:request.compare,body:request.body,fromFiles:true,pose:pose) {
            intake.load()
        }
    }
    private func stage(compare:Bool,body:Bool,fromFiles:Bool = false,pose:Bool = false,scan:@escaping @Sendable () -> ImportBatch) {
        guard !busy, !picking, batch == nil else {
            session.notice = "Hãy hoàn tất lượt nhập đang mở trước khi chọn thêm tệp."
            return
        }
        busy = true
        pickedFromFiles = fromFiles
        poseImport = pose
        comparing = compare
        importToBody = body
        let id = UUID()
        importID = id
        importTask = Task { @MainActor in
            let worker: Task<ImportBatch, Never> = Task.detached(priority:.userInitiated) { scan() }
            let result = await withTaskCancellationHandler(operation:{ await worker.value },onCancel:{ worker.cancel() })
            guard !Task.isCancelled, id == importID else { return }
            importTask = nil
            busy = false
            if pose && !result.items.isEmpty {
                // Keep paired CSV imports available in the regular Avatar editor.
                if !result.items.contains(where:{ !$0.isModel && $0.headRows == nil }) {
                    poseImport = false
                }
            }
            if result.items.isEmpty {
                session.notice = result.problems.isEmpty ? "Không đọc được tệp đã chọn." : result.problems.prefix(4).joined(separator:"\n")
                return
            }
            if let only = result.items.first, result.items.count == 1, result.problems.isEmpty,
               (!hasEdits || (poseImport && !session.externalReady && (session.state?.dirty ?? 0) == 0)), !compare, !only.isModel {
                commitSelection(only,keepEdits:false,preserveInput:saveIncoming && only.headRows == nil)
            } else { batch = result }
        }
    }
    private func commitSelection(_ chosen:ImportCandidate,keepEdits:Bool,preserveInput:Bool,extra:[[Float]]? = nil) {
        defer { DispatchQueue.main.async { drainInbox() } }
        guard access.allows("import") else {return}
        if (chosen.headRows != nil || extra != nil) && !access.preset(14) {session.notice="Admin đã khóa mẫu này.";return}
        if comparing && !access.allows("compare") {session.notice="Admin đã khóa so sánh.";return}
        if comparing { session.compare(chosen.working, normalized:chosen.working != chosen.bytes); return }
        if let rows = chosen.headRows {
            guard session.source != nil else {
                session.notice = "Cần mở assetindexer có đủ khung nam và nữ trước khi nạp CSV."
                return
            }
            draft = .start
            draft.choose(.aimHead)
            draft.headRows = rows
            switchTo(.avatar)
            confirm("AIMHEAD · Đã nạp 10 Float32 cho mỗi bộ khung")
            return
        }
        let activePreset = draft.preset
        // Opening an asset from Avatar must not silently switch the selected preset.
        let retainPreset = selected == .avatar && !chosen.isModel && !importToBody
        let retainPose = poseImport && activePreset.needsExternalAsset && !chosen.isModel
        let firstPoseFile = retainPose && !session.externalReady
        guard session.importReviewed(chosen,keep:keepEdits,fromPicker:pickedFromFiles) else { return }
        if !keepEdits && !chosen.isModel && !firstPoseFile {
            draft = .start
            if retainPreset || retainPose { draft.selectPreset(activePreset,keepPosition:false,defaults:access.rows(activePreset),magicVersion:access.magicVersion) }
        }
        if chosen.isModel { reconcileBodyDraft(); confirm("Đã áp dụng cấu hình 3D") }
        else if chosen.bytes != chosen.working { confirm("Đang chỉnh trên bản giải nén") }
        else { confirm("Đã mở " + chosen.name) }
        if let rows = extra {
            draft.choose(.aimHead)
            draft.headRows = rows
            switchTo(.avatar)
            confirm("Đã nạp tệp và áp dụng AIMHEAD")
        } else { switchTo(importToBody || chosen.isModel ? .bodyTab : .avatar) }
        if preserveInput && access.allows("history") && access.canDownload {
            Task {
                do {
                    _ = try await Task.detached(priority:.utility) {
                        try DeviceSpace.current.saveInput(chosen.bytes,name:chosen.name)
                    }.value
                    if !chosen.isModel && session.sourceDigest == chosen.digest { confirm("Đã mở và lưu " + chosen.name) }
                } catch { session.notice = "Đã mở tệp nhưng chưa lưu được bản nhập. " + error.localizedDescription }
            }
        }
    }
}
