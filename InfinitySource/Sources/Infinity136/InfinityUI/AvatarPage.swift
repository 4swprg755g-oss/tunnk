import SwiftUI

extension CustomAvatarProfile {
    static var start: CustomAvatarProfile {
        let original: [Float] = [0,0,0,0,0,0,1,1,1,1]
        return CustomAvatarProfile(name:AvatarPreset.headGroup.title,posX:original[0],posY:original[1],posZ:original[2],
              scaleX:original[7],scaleY:original[8],scaleZ:original[9],
              atena:false,handPillar:false,armLength:1.85,armThickness:1.45,bodyMultiplier:1,hitboxMultiplier:1,
              presetID:AvatarPreset.headGroup.rawValue,useAvatarHead:false)
    }
    var preset: AvatarPreset { AvatarPreset(rawValue:presetID ?? -1) ?? .aimR8 }
    var supported: Bool { presetID.flatMap { AvatarPreset(rawValue:$0) } != nil }
    mutating func choose(_ new: AvatarPreset) {
        managedRows=nil
        magicLayout=nil
        name = new.title
        presetID = new.id
        let pos: [Float]
        switch new {
        case .headGroup, .diTat, .botDiTat: pos = [0,0,0]
        case .aimDrag: pos = AvatarNumbers.drag
        case .canCheck: pos = AvatarNumbers.checkAsset[0]
        case .aimBody: pos = AvatarNumbers.bodyAsset[0]
        case .aimR8: pos = AvatarNumbers.r8
        case .aimHead: pos = AvatarNumbers.aimHead[0]
        case .neckOne, .abdomen, .aimLock, .aimMagic:
            pos = new.attachmentTemplate?.prefix(3).map { $0 ?? 0 } ?? [0,0,0]
        }
        posX = pos[0]; posY = pos[1]; posZ = pos[2]
        editedPositionAxes = nil
        dragY = nil
        dragValues = nil
        r8Edits = nil
        linkR8 = nil
        useReferenceAsset = nil
        onlyFloats = nil
        mirrorR8 = nil
        applyNeckSample = nil
        headRows = nil
        headAttachment = new == .aimHead ? true : nil
        headPose = nil
        useAvatarHead = false
    }
    // Older profiles stored [male X, female X, female Z, scale].
    // Use X, Y, Z, scale throughout the editor and writer. Keep reading old codes.
    var sharedDrag: [Float] {
        get {
            guard let previous = dragValues, previous.count == 4 else { return AvatarNumbers.drag }
            let femaleOnly = previous[0] == AvatarNumbers.drag[0] && previous[1] != -0.23
            return [femaleOnly ? previous[1] : previous[0],dragY ?? AvatarNumbers.drag[1],previous[2],previous[3]]
        }
        set {
            guard newValue.count == 4 else { return }
            dragValues = [newValue[0],newValue[0],newValue[2],newValue[3]]
            dragY = newValue[1]
        }
    }
    var synchronizedProfile: Self {
        var copy = self
        if preset == .headGroup && name == "Đầu và cổ" { copy.name = preset.title }
        if preset == .neckOne && name == "5 · AIM Neck 1" { copy.name = preset.title }
        if preset == .aimLock && name == "7 · AIM Neck 2" { copy.name = preset.title }
        if preset == .aimDrag && !sampleSlot && safeToImport { copy.sharedDrag = sharedDrag }
        return copy
    }

    var activeTransform: [Float] {
        if sampleSlot { return sampleValues(0) }
        switch preset {
        case .aimHead: return headValues(0)
        case .aimBody, .canCheck: return sampleValues(0)
        case .neckOne, .abdomen, .aimLock, .aimMagic:
            // Only used to stage edits. UI and export resolve missing values from their own rig.
            return attachmentValues(0,original:AvatarNumbers.r8)
        case .aimR8:
            var values = linkR8 == true ? AvatarNumbers.r8Linked : AvatarNumbers.r8
            for (i,v) in r8Edits ?? [:] where values.indices.contains(i) { values[i] = v }
            return values
        case .aimDrag:
            let d = sharedDrag
            return [d[0],d[1],d[2],0,0,0,1,d[3],d[3],1]
        case .headGroup, .diTat, .botDiTat: return [posX,posY,posZ,0,0,0,1,1,1,1]
        }
    }
    static let groupLimits:[Float] = [80,45,55]
    var groupMove:[String:Float] {
        if preset != .headGroup {
            return (headPose ?? [:]).filter { $0.key != "pitch" }.mapValues { $0/100 }
        }
        var values:[String:Float] = [:]
        for index in editedPositionAxes ?? [] where (0...2).contains(index) {
            values[["drop","front","shift"][index]] = activeTransform[index]/100
        }
        return values
    }
    mutating func edit(_ index:Int, _ value:Float) {
        if preset == .headGroup {
            guard (0...2).contains(index), value.isFinite, abs(value) <= Self.groupLimits[index] else { return }
        } else {
            guard (0..<10).contains(index), value.isFinite, abs(value) <= transformLimit(index) else { return }
        }
        if index >= 7 && value == 0 { return }
        if (usesHeadAttachment || sampleSlot) && index >= 7 && !(0.1...transformLimit(index)).contains(value) { return }
        if index >= 3 && !sampleSlot && !preset.isSlot && !usesHeadAttachment && !(preset == .aimDrag && index == 7 && value > 0) { return }
        var t = activeTransform
        t[index] = value
        if index < 3 {
            let axes = editedPositionAxes ?? []
            if !axes.contains(index) { editedPositionAxes = (axes + [index]).sorted() }
            posX = t[0]; posY = t[1]; posZ = t[2]
        }
        if sampleSlot {
            var changes = r8Edits ?? [:]
            changes[index] = value
            r8Edits = changes
            return
        }
        switch preset {
        case .aimDrag:
            sharedDrag = [t[0],t[1],t[2],t[7]]
        case .aimR8, .aimHead, .neckOne, .abdomen, .aimLock, .aimMagic:
            var values = r8Edits ?? [:]
            values[index] = value
            r8Edits = values
        case .diTat, .headGroup, .botDiTat, .aimBody, .canCheck: break
        }
    }
    mutating func useReference(_ item: AvatarPreset, magicVersion:Int=136) {
        choose(item)
        if item == .aimMagic {
            useReferenceAsset = true
            magicLayout=magicVersion
            let row = (latestMagic ? AvatarNumbers.magic136 : AvatarNumbers.magicAsset)[0]
            posX = row[0]; posY = row[1]; posZ = row[2]
        }
        if item == .aimLock {
            useReferenceAsset=true
            let row=AvatarNumbers.lock136[0]
            posX=row[0];posY=row[1];posZ=row[2]
        }
        if item == .aimR8 || item == .aimDrag || item == .neckOne || item == .aimBody {
            useReferenceAsset = true
            let row = sampleValues(0)
            posX = row[0]; posY = row[1]; posZ = row[2]
        }
    }
    mutating func useDefaults(_ rows:[[Float]]?,magicVersion:Int=135) {
        guard let rows else {return}
        if [.diTat,.botDiTat,.headGroup].contains(preset) {
            let limits:[Float]=[80,45,55,85]
            guard rows.count==1,rows[0].count==4,rows[0].enumerated().allSatisfy({$0.element.isFinite && abs($0.element)<=limits[$0.offset]}) else {return}
            let row=rows[0]
            if preset == .headGroup {
                for i in 0..<3 { edit(i,row[i]) }
                headPose=["pitch":row[3]]
            } else {headPose=["drop":row[0],"front":row[1],"shift":row[2],"pitch":row[3]]}
        } else {
            var candidate=self
            if preset == .aimMagic {
                guard [135,136].contains(magicVersion) else {return}
                candidate.magicLayout=magicVersion
                candidate.useReferenceAsset=true
            }
            candidate.managedRows=rows
            guard candidate.verifiedRows != nil else {return}
            self=candidate
            if preset == .neckOne { applyNeckSample=true }
            let row=activeTransform
            posX=row[0];posY=row[1];posZ=row[2]
        }
    }
    mutating func selectPreset(_ next:AvatarPreset, keepPosition:Bool, defaults:[[Float]]?=nil,magicVersion:Int=135) {
        if next == .headGroup {
            // The pose editor starts from the selected file, not previous dimensions or axes.
            self = .start
            choose(next)
            useDefaults(defaults,magicVersion:magicVersion)
            return
        }
        let old = activeTransform
        var common = keepPosition ? headPose ?? [:] : [:]
        if keepPosition && preset == .headGroup {
            for (key,value) in groupMove { common[key] = value*100 }
        }
        let transferringSlot = (preset == .aimDrag || preset == .aimR8) && (next == .aimDrag || next == .aimR8)
        let axes = keepPosition && transferringSlot ? (editedPositionAxes ?? []) : []
        useReference(next)
        useDefaults(defaults,magicVersion:magicVersion)
        if next == .aimHead || next.attachmentTemplate != nil {
            // Previous size overrides must not silently mask the chosen preset.
            for key in ["head","wide","depth"] { dimensions?.removeValue(forKey:key) }
        }
        for i in axes where (0...2).contains(i) { edit(i,old[i]) }
        if !common.isEmpty { headPose = common }
    }
    // Older CSV rows describe an attachment. Its local position and rotation
    // cannot be transferred to a neck-parented head. Scale is dimensionless.
    func headScales(_ sex:Int) -> [String:Float] {
        let values = headValues(sex)
        return ["head":dimensions?["head"] ?? values[7],
                "depth":dimensions?["depth"] ?? values[8],
                "wide":dimensions?["wide"] ?? values[9]]
    }
    var explicitDimensions: [String:Float] {
        var dims = dimensions ?? [:]
        if dims["size"] == nil && bodyMultiplier != 1 { dims["size"] = bodyMultiplier }
        if let old = neckScale, old != 1 && dims["neck"] == nil { dims["neck"] = old }
        return dims
    }
    // Synchronize only explicitly shared dimensions. Other channels keep the
    // source values for each rig, even when they are different after an undo.
    mutating func reconcileBody(male:[String:Float],female:[String:Float]) {
        let old = explicitDimensions
        guard !old.isEmpty else { return }
        var shared = old
        for key in old.keys {
            if let v = male[key], v == female[key], v.isFinite, (0.1...10).contains(v) {
                shared[key] = v
            } else { shared.removeValue(forKey:key) }
        }
        guard old != shared else { return }
        dimensions = shared.isEmpty ? nil : shared
        bodyMultiplier = 1
        neckScale = 1
    }
    var hasExplicitPose:Bool { !groupMove.isEmpty || headPose?["pitch"] != nil }

    // A body edit or an undo can invalidate a previous Avatar override. Track
    // only explicitly shared axes and let per-rig values pass through otherwise.
    mutating func reconcilePose(male:[Float],female:[Float],special:Bool) {
        guard hasExplicitPose, male.count == 4, female.count == 4 else { return }
        let axes = ["drop","front","shift","pitch"]
        let limits = Self.groupLimits + [85]
        let active = groupMove
        var next = headPose ?? [:]
        for i in axes.indices {
            let key = axes[i]
            guard i == 3 ? next[key] != nil : active[key] != nil else { continue }
            let v = male[i]
            let shared = !special && v.isFinite && abs(v) <= limits[i] && abs(v - female[i]) <= 0.00051
            if preset == .headGroup && i < 3 {
                if shared {
                    if abs(activeTransform[i] - v) > 0.00051 { edit(i,v) }
                } else {
                    editedPositionAxes?.removeAll { $0 == i }
                    if editedPositionAxes?.isEmpty == true { editedPositionAxes = nil }
                    if i == 0 { posX = 0 } else if i == 1 { posY = 0 } else { posZ = 0 }
                }
            } else if shared {
                if abs((next[key] ?? 0) - v) > 0.00051 { next[key] = v }
            } else { next.removeValue(forKey:key) }
        }
        headPose = next.isEmpty ? nil : next
    }

    var dimensionsOnly:Self {
        var copy=Self.start
        copy.dimensions=explicitDimensions
        return copy
    }
    var bodyRequest: [String:Any] {
        let dims = explicitDimensions
        let fraction: Float = preset == .diTat ? 1 : 0.5
        var message: [String:Any] = ["op":"prepareAvatar","keep":true,"groupMove":groupMove,
            "dimensions":dims,"columns":resolvedColumns,"magic":false,"neckShare":fraction]
        if let pitch = headPose?["pitch"] { message["pitch"] = pitch }
        return message
    }
    var avatarRequest: [String:Any] {
        var message = bodyRequest
        if let key = sampleKey {
            message["sample"] = key
            message["onlyFloats"] = onlyFloats == true
            if key == "neck" { message["sourceSlot"] = neckFromSource }
            message["mirrorR8"] = preset == .aimR8 && mirrorR8 != false
            if sampleSlot,let rows=verifiedRows {message["slotRows"]=rows}
            else if referenceBody {message["slotRows"]=AvatarNumbers.body136}
            if sampleSlot, let edits = r8Edits {
                message["slotEdits"] = Dictionary(uniqueKeysWithValues: edits.map { (String($0.key),$0.value) })
            }
        }
        if preset == .aimHead && !usesHeadAttachment {
            message["headScales"] = ["M":headScales(0), "F":headScales(1)]
        }
        return message
    }
    var safeToImport: Bool {
        if managedRows != nil && (verifiedRows == nil || !(sampleSlot || usesHeadAttachment || preset == .aimHead)) {return false}
        if let y = dragY, !y.isFinite || abs(y) > 10 { return false }
        if let axes = editedPositionAxes, axes.count > 3 || Set(axes).count != axes.count || !axes.allSatisfy({ (0...2).contains($0) }) { return false }
        if let d = dragValues, !AvatarNumbers.valid(d,count:4) || d[3] <= 0 { return false }
        guard supported, linkR8 != true || preset.isSlot || preset == .aimHead else { return false }
        if useReferenceAsset == true && !sampleSlot && !referenceMagic && !referenceLock { return false }
        if sampleSlot && (linkR8 == true || !(0...1).allSatisfy({ AvatarNumbers.validHeadRow(sampleValues($0)) })) { return false }
        if headAttachment == true && preset != .aimHead { return false }
        if let rows = headRows, preset != .aimHead || !AvatarNumbers.validHeadRows(rows) { return false }
        if preset == .aimHead && !AvatarNumbers.validHeadRows([headValues(0),headValues(1)]) { return false }
        if let layout=magicLayout, !referenceMagic || ![135,136].contains(layout) {return false}
        if selectedAttachment != nil {
            for sex in 0...1 where !validTransform(attachmentValues(sex,original:AvatarNumbers.r8)) {return false}
        }
        let bounds: [String:Float] = ["drop":80,"front":45,"shift":55,"pitch":85]
        for (key,v) in headPose ?? [:] {
            guard let maxValue = bounds[key], v.isFinite, abs(v) <= maxValue else { return false }
        }
        if preset == .headGroup && (0...2).contains(where: { abs(activeTransform[$0]) > Self.groupLimits[$0] }) { return false }
        if let edits = r8Edits {
            guard (sampleSlot || preset.isSlot || preset == .aimHead || usesHeadAttachment), edits.count <= 10,
                  edits.allSatisfy({ (0..<10).contains($0.key) && $0.value.isFinite && abs($0.value) <= transformLimit($0.key) && ($0.key < 7 || $0.value != 0) }),
                  !(3...6).allSatisfy({ edits[$0] == 0 }) else { return false }
        }
        let primary = [posX,posY,posZ,scaleX,scaleY,scaleZ,armLength,armThickness,bodyMultiplier,hitboxMultiplier]
        let extra = [chestPosX,chestPosY,chestScaleX,chestScaleY,chestScaleZ,hipsScale,headShiftVertical,headShiftHorizontal,headShiftDepth,neckScale,legScale]
        let validColumns: Set<String> = ["Lpole","Rpole","LlegPole","RlegPole","LshoulderPole","RshoulderPole"]
        let validDimensions: Set<String> = ["head","wide","depth","size","stature","breadth","bodyDepth","height","chest","thick","neck","neckW"]
        guard resolvedColumns.keys.allSatisfy({ validColumns.contains($0) }),
              (dimensions ?? [:]).allSatisfy({ validDimensions.contains($0.key) && $0.value.isFinite && $0.value >= 0.1 && $0.value <= 10 })
        else { return false }
        return name.utf8.count <= 512 && (primary + extra.compactMap { $0 }).allSatisfy { $0.isFinite && abs($0) <= 100 }
    }
}
@MainActor
struct AvatarPage: View {
    @ObservedObject private var access = DeviceAccess.shared
    @ObservedObject var session: FormaSession
    @ObservedObject var store: StorageManager
    @Binding var draft: CustomAvatarProfile
    let load: () -> Void
    let importAvatar: () -> Void
    let importFolder: () -> Void
    let link: () -> Void
    let goBody: () -> Void
    @State private var saving = false
    @State private var title = ""
    @State private var result: PatchResult?
    @State private var current: FormaFrame?
    @State private var options = StageSettings()
    @State private var gender = "M"
    @State private var showSource = false
    @State private var previewError = ""
    @State private var pending = false
    @State private var collapse = false
    @AppStorage("Infinity.avatar.meshExport") private var bakeToMesh = false
    private var swap:Bool { draft.preset == .diTat }
    private var needsFile: Bool { draft.preset.needsExternalAsset && !session.externalReady }
    private var displayedRig: FormaValues.RigValues? { session.state?.avatarByRig?[gender] }
    private var selectedPair: AvatarNumbers.Pair? { session.r8Pair }
    private var attachment: Bool { draft.sampleSlot || draft.preset.isSlot || draft.usesHeadAttachment || draft.preset == .aimDrag }

    @AppStorage("Infinity.avatar.keepPosition") private var keepPosition = false
    @State private var restoreBody = false
    private var previewID:String {
        return "\(needsFile)-\(session.opened)-\(session.editRevision)-\(gender)-\(showSource)-\(collapse)-" + draft.fingerprint.base64EncodedString()
    }
    var body:some View {
        GeometryReader { bounds in
            VStack(spacing:0) {
                if access.preset(draft.preset.id) && (!needsFile || access.allows("body")) && session.source != nil {
                    preview
                        .frame(height:collapse ? 44 : min(bounds.size.height * 0.35,300))
                }
                controls
            }
        }
        .task(id:previewID) {
            guard access.preset(draft.preset.id), (!needsFile || access.allows("body")), session.source != nil, !collapse else { current = nil; pending = false; return }
            pending = true
            try? await Task.sleep(nanoseconds:95_000_000)
            guard !Task.isCancelled else { return }
            defer { pending = false }
            do {
                let data:Data
                if showSource, let original = session.source { data = original }
                else if needsFile {data=try session.prepareAvatar(draft.dimensionsOnly,keep:true).data}
                else { data = try AvatarWriter(session:session,draft:draft).makePatch().outputData }
                let resolved = try session.snapshot(data,sex:gender)
                if current?.spread != resolved.spread { options.issue("fit") }
                current = resolved
                previewError = ""
            } catch {
                current = nil
                previewError = error.localizedDescription
            }
        }
    }
    private var preview:some View {
        VStack(spacing:0) {
            HStack(spacing:9) {
                Picker("Xem trước nhân vật",selection:$gender) {
                    Text("Nam").tag("M")
                    Text("Nữ").tag("F")
                }.pickerStyle(.segmented).frame(maxWidth:136)
                Spacer(minLength:2)
                Button { showSource.toggle() } label: {
                    Label(showSource ? "Xem bản sửa" : "Xem gốc",systemImage:showSource ? "eye" : "doc")
                        .font(.caption.bold()).lineLimit(1).minimumScaleFactor(0.8)
                }.buttonStyle(.bordered)
                Button { collapse.toggle() } label: {
                    Image(systemName:collapse ? "chevron.down" : "chevron.up").frame(width:30,height:38)
                }.accessibilityLabel(collapse ? "Mở mô hình" : "Thu gọn")
            }.padding(.horizontal,10).frame(height:44)
                .background(Ink.canvas.opacity(0.65),in:Capsule()).padding(.horizontal,12)
            if !collapse {
                ZStack {
                    if let frame = current {
                        FormaStage(gender:gender,frame:frame,options:options) { _,_ in }
                            .id(gender)
                        VStack {
                            HStack {
                                if !showSource { BodySizeBadge(scale:dimension("size").wrappedValue) }
                                Spacer()
                                if pending { ProgressView().controlSize(.small) }
                            }
                            Spacer()
                            HStack(spacing:10) {
                                ForEach(["front","side","back"],id:\.self) { cmd in
                                    Button(cmd == "front" ? "Trước" : cmd == "side" ? "Bên" : "Sau") { options.issue(cmd) }
                                }
                                Spacer()
                                Button { options.rotate.toggle() } label: { Image(systemName:options.rotate ? "pause.fill" : "rotate.3d") }
                                    .accessibilityLabel(options.rotate ? "Dừng xoay" : "Xoay mô hình")
                                Button { options.issue("fit") } label: { Image(systemName:"viewfinder") }
                                    .accessibilityLabel("Căn vừa khung")
                            }.font(.system(.caption,design:.rounded).bold()).buttonStyle(.bordered)
                                .padding(4).background(Ink.canvas.opacity(0.65),in:Capsule())
                        }.padding(.horizontal,13).padding(.vertical,7)
                    } else if previewError.isEmpty { ProgressView() }
                    else { Text(previewError).font(.caption).foregroundColor(.orange).padding() }
                }
            }
        }.clipped()
    }
    private var sourceCard: some View {
        VStack(alignment:.leading,spacing:12) {
            HStack(spacing:12) {
                PageTitle("Avatar","person.crop.square")
                Spacer(minLength:2)
                Button("Nhập mã",action:link).disabled(!access.allows("peers") || !access.preset(draft.preset.id))
                Button("Lưu mẫu") { title = draft.name; saving = true }.disabled(!access.allows("profiles") || !access.preset(draft.preset.id))
            }.font(.system(.subheadline,design:.rounded).bold())
                .lineLimit(1).minimumScaleFactor(0.75)
            if !needsFile {
                HStack(spacing:10) {
                    Image(systemName:session.externalReady ? "checkmark.circle.fill" : "doc.fill")
                        .foregroundColor(.accentColor)
                    VStack(alignment:.leading,spacing:3) {
                        Text(session.state?.filename ?? "Chưa nạp tệp")
                            .lineLimit(1).truncationMode(.middle).font(.system(.caption,design:.monospaced))
                        if session.externalReady, let source = session.importedOriginal {
                            Text("\(source.count) byte · " + String((session.sourceDigest ?? "").prefix(12)))
                                .font(.caption2.monospacedDigit()).foregroundColor(Ink.muted).textSelection(.enabled)
                        }
                    }
                    Spacer(minLength:0)
                    Button(action:importAvatar) { Label("Nạp tệp",systemImage:"doc.badge.plus") }
                        .buttonStyle(.bordered).lineLimit(1).fixedSize().disabled(!access.allows("import"))
                    Menu {
                        Button("Khôi phục khung Nam và Nữ") { restoreBody = true }.disabled(!access.canCreate || !access.allows("body") || session.source == nil)
                        Button(action:importFolder) { Label("Chọn thư mục",systemImage:"folder") }
                        Button(action:load) { Label("Nguồn tệp",systemImage:"square.stack") }
                    } label: {
                        Image(systemName:"ellipsis.circle").font(.title3).frame(width:32,height:40)
                    }.accessibilityLabel("Nguồn tệp khác")
                }.font(.system(.subheadline,design:.rounded).weight(.semibold))
            }
        }.surface(12)
    }
    private var controls: some View {
        ScrollView(showsIndicators:false) {
            VStack(alignment:.leading,spacing:16) {
                sourceCard
                SharedPresetEditor(draft:$draft,previewSex:gender == "F" ? 1 : 0,
                                   groupPosition:needsFile ? nil : (displayedRig?.group ?? session.state?.avatarGroupPosition),
                                   sourcePosition:needsFile ? nil : (displayedRig?.position ?? session.state?.avatarHeadPosition),
                                   pair:needsFile ? nil : selectedPair,keepPosition:$keepPosition,
                                   needsFile:needsFile,pickFile:importAvatar,pickFolder:importFolder,beginExternal:{
                                       if !session.externalReady { importAvatar() }
                                   })
                    .id(draft.preset.id)
                if !access.canCreate { LockHint(text:"Admin chưa mở quyền tạo tệp.") }
                if needsFile && access.preset(draft.preset.id) && access.allows("body") && session.source != nil {
                    bodySizeCard
                    proportions
                    Text("Bạn có thể chỉnh cơ thể trên mẫu tích hợp. Nạp tệp riêng để chỉnh đầu và cổ.").hint()
                    Button {
                        access.create(["body","avatar","preset."+String(draft.preset.id)],session:session) {
                            session.exportBodyOnly(draft.dimensionsOnly,mesh:false)
                        }
                    } label:{Label("Xuất cơ thể · Xương",systemImage:"figure.stand")}.buttonStyle(AccentButton()).disabled(!access.canCreate || access.working)
                }
                if !needsFile && access.preset(draft.preset.id) {
                    if let kinds = session.state?.skin, kinds.values.contains(where:{ $0 == "mixed" || $0 == "unknown" }) {
                        Label("Lưới đã chỉnh nhiều phần. Dùng bản Xương để chỉnh tiếp hoặc khôi phục khung trước khi đổi tỉ lệ.",systemImage:"exclamationmark.triangle").font(.footnote).surface()
                    }
                    if let checks = session.state?.fileChecks, !checks.isEmpty {
                        DisclosureGroup {
                            VStack(alignment:.leading,spacing:10) {
                                ForEach(checks,id:\.self) { line in Text(line).font(.subheadline).textSelection(.enabled) }
                                Text("Đây là dữ liệu lúc nạp. Các dấu hiệu trên chưa xác định được nguyên nhân mất đồng đội. Kiểm tra này chỉ đọc tệp.").hint()
                            }.frame(maxWidth:.infinity,alignment:.leading).padding(.top,10)
                        } label: { Label("Kiểm tra tệp nguồn",systemImage:"doc.text.magnifyingglass") }
                        .surface()
                    }
                    if draft.preset == .aimMagic, let bytes = session.source {
                        AttachmentAuditCard(source:bytes,draft:draft).id(session.opened)
                    }
                    DisclosureGroup("Kích thước đầu") {
                        VStack(spacing:12) {
                            slider("Dài",dimension("head"),0.2...4,0.05)
                            slider("Rộng",dimension("wide"),0.2...4,0.05)
                            slider("Sâu",dimension("depth"),0.2...4,0.05)
                            Button(draft.preset == .aimHead && !draft.usesHeadAttachment ? "Theo mẫu AIMHEAD" : "Theo tệp") {
                                draft.dimensions?.removeValue(forKey:"head")
                                draft.dimensions?.removeValue(forKey:"wide")
                                draft.dimensions?.removeValue(forKey:"depth")
                            }
                        }.padding(.top,10)
                    }.surface()
                    bodySizeCard
                    advanced
                    outputSettings
                    Button(action:process) {
                        Label("Tạo tệp " + (draft.preset.title.components(separatedBy:" · ").last ?? "Avatar"),systemImage:"wand.and.stars")
                    }.buttonStyle(AccentButton()).disabled(!access.canCreate || access.working || session.source == nil || ((draft.sampleSlot || draft.preset.isSlot || draft.usesHeadAttachment) && selectedPair == nil))
                    if let patch = result { resultPanel(patch) }
                }
                if access.allows("profiles") && !store.customProfiles.isEmpty {
                    DisclosureGroup("Mẫu đã lưu") { saved.padding(.top,10) }
                }
            }.padding(16)
        }
        .onChange(of:draft.fingerprint) { _ in result = nil; showSource = false }
        .onChange(of:session.editRevision) { _ in result = nil; showSource = false }
        .onChange(of:session.opened) { _ in result = nil; showSource = false; options.issue("fit") }
        .modifier(RestoreBodyPrompt(session:session,presented:$restoreBody))
        .sheet(isPresented:$saving) { saveForm }
    }

    private var outputSettings: some View {
        VStack(alignment:.leading,spacing:10) {
            Label("Cách ghi đầu và cơ thể",systemImage:"square.3.layers.3d").font(.headline)
            Picker("Cách ghi", selection:$bakeToMesh) {
                Text("Xương").tag(false)
                Text("Lưới").tag(true)
            }.pickerStyle(.segmented)
            Text(bakeToMesh
                 ? "Chuyển tỉ lệ sang lưới. Chọn Xương để lưu chính xác mọi thanh chỉnh khi mở lại."
                 : "Giữ vị trí, góc xoay và kích thước của cả hai bộ khung để mở lại.").hint()
            if swap {
                Text("Mẫu này đổi tên cổ và hông, có thể làm lệch đầu. Để chỉ chỉnh kích cỡ, dùng nút bên dưới.").font(.footnote).foregroundColor(.orange)
            }
            Button {
                result = nil
                let n=draft.preset.id
                access.create(["avatar","body","preset."+String(n)],session:session) {
                    if n==draft.preset.id { session.exportBodyOnly(draft,mesh:bakeToMesh) }
                }
            } label: {
                Label("Xuất riêng cơ thể",systemImage:"figure.stand").frame(maxWidth:.infinity,minHeight:36)
            }.buttonStyle(.bordered).disabled(!access.canCreate || !access.allows("body") || session.source == nil)
            Text("Gồm tư thế đầu, cổ, kích thước và cột đã chọn. Bỏ qua phần đổi tên và điểm gắn của mẫu Avatar.").hint()
        }.surface()
    }
    private var bodySizeCard: some View {
        let size = dimension("size")
        return VStack(alignment:.leading,spacing:10) {
            Label("Kích cỡ toàn thân",systemImage:"figure.stand").font(.headline)
            BodyScaleSteps(scale:Double(size.wrappedValue)) { size.wrappedValue = Float($0) }
            Divider()
            CharacterWidthControl(scale:dimension("breadth"))
            Text("Áp dụng cho Nam và Nữ. Chiều ngang thay đổi độc lập với chiều cao và chiều sâu.").hint()
        }.surface()
    }
    private var advanced: some View {
        DisclosureGroup("Thêm Atena") {
            VStack(alignment:.leading,spacing:14) {
                columns
                proportions
                if attachment {
                    Text("Mô hình chỉ minh họa cơ thể. Các giá trị điểm gắn được kiểm tra trực tiếp trên tệp xuất.").hint()
                }
            }.padding(.top,12)
        }.font(.system(.headline,design:.rounded)).surface()
    }

    private func useSaved(_ profile: CustomAvatarProfile) {
        guard access.preset(profile.preset.id) else {session.notice="Admin đã khóa mẫu này.";return}
        draft = profile
        if profile.preset.needsExternalAsset && !session.externalReady { importAvatar() }
    }
    private var saved: some View {
        VStack(alignment:.leading,spacing:10) {
            ForEach(store.customProfiles.filter{access.preset($0.preset.id)}) { profile in
                HStack {
                    Button { useSaved(profile) } label: { Text(profile.name).lineLimit(2).foregroundColor(.white) }
                    Spacer()
                    Menu {
                        Button("Dùng mẫu") { useSaved(profile) }
                        Button("Sao chép mã") { UIPasteboard.general.string = profile.exportShareCode() }
                        Button("Xóa mẫu",role:.destructive) {
                            if let i = store.customProfiles.firstIndex(where: { $0.id == profile.id }) {
                                store.deleteProfile(at:IndexSet(integer:i))
                            }
                        }
                    } label: { Image(systemName:"ellipsis.circle").frame(width:36,height:36) }
                }.font(.subheadline)
            }
        }.surface()
    }
    private func dimension(_ key:String) -> Binding<Float> {
        Binding(get:{
            if let value = draft.dimensions?[key] { return value }
            if draft.preset == .aimHead, !draft.usesHeadAttachment, let scale = draft.headScales(gender == "F" ? 1 : 0)[key] { return scale }
            if key == "neck", let old = draft.neckScale, old != 1 { return old }
            if key == "size" && draft.bodyMultiplier != 1 { return draft.bodyMultiplier }
            return displayedRig?.dimensions[key] ?? session.state?.avatarDimensions[key] ?? 1
        }, set:{ value in
            var fields = draft.dimensions ?? [:]
            fields[key] = value
            draft.dimensions = fields
        })
    }
    private var proportions: some View {
        VStack(alignment:.leading,spacing:13) {
            HStack {
                Text("Cổ và toàn thân").font(.headline)
                Spacer()
                Button("Theo Cơ thể") {
                    draft.dimensions = draft.dimensions?.filter { ["head","wide","depth"].contains($0.key) }
                    draft.neckScale = 1
                    draft.bodyMultiplier = 1
                }.font(.caption.bold())
            }
            slider("Chiều dài cổ",dimension("neck"),0.2...4,0.05)
            slider("Độ dày cổ",dimension("neckW"),0.2...4,0.05)
            slider("Kích cỡ toàn thân",dimension("size"),0.2...4,0.05)
            slider("Chiều cao",dimension("stature"),0.2...4,0.05)
            slider("Chiều sâu",dimension("bodyDepth"),0.2...4,0.05)
            DisclosureGroup("Thân trên") {
                VStack(spacing:12) {
                    slider("Dài thân",dimension("height"),0.2...4,0.05)
                    slider("Rộng thân",dimension("chest"),0.2...4,0.05)
                    slider("Dày thân",dimension("thick"),0.2...4,0.05)
                }.padding(.top,10)
            }
            Text("Tỉ lệ được chuyển sang Cơ thể khi mở tab đó. Chọn Đặt lại trong Cơ thể để hoàn tác về tệp nguồn.").hint()
        }.surface()
    }
    private func column(_ label:String,_ key:String) -> some View {
        let initial = session.state?.avatarColumns[key] ?? 0
        let mixed = initial == -1 && draft.resolvedColumns[key] == nil
        let binding = Binding<Bool>(get:{
            draft.resolvedColumns[key] ?? (initial == 1)
        }, set:{ flag in
            var changes = draft.resolvedColumns
            changes[key] = flag
            draft.handPillar = false
            draft.columns = changes
        })
        return VStack(alignment:.leading,spacing:3) {
            Toggle(label,isOn:binding)
                .accessibilityLabel(label + " " + (key.hasPrefix("L") ? "trái" : "phải"))
            if mixed { Text("Nam và Nữ khác nhau").font(.caption2).foregroundColor(.orange) }
        }.frame(maxWidth:.infinity)
    }
    private func pair(_ name:String,_ key:String) -> some View {
        HStack(spacing:14) {
            column(name,"L" + key)
            Divider().frame(height:28)
            column(name,"R" + key)
        }
    }
    private var columns: some View {
        VStack(alignment:.leading,spacing:15) {
            HStack {
                Label("Cột tay, chân và vai",systemImage:"figure.stand").font(.headline)
                Spacer()
                Button("Theo tệp") { draft.columns = nil; draft.handPillar = false }.font(.caption.bold())
            }
            HStack {
                Text("TRÁI").frame(maxWidth:.infinity,alignment:.leading)
                Text("PHẢI").frame(maxWidth:.infinity,alignment:.leading)
            }.font(.caption.bold()).foregroundColor(.accentColor)
            pair("Tay","pole")
            Divider()
            pair("Chân","legPole")
            Divider()
            pair("Vai","shoulderPole")
            Button("Tắt cả 6 cột") {
                draft.handPillar = false
                draft.columns = ["Lpole":false,"Rpole":false,"LlegPole":false,"RlegPole":false,
                                 "LshoulderPole":false,"RshoulderPole":false]
            }.buttonStyle(AccentButton(filled:false))
            Text("Dùng cùng thông số cột với Cơ thể. Bên chưa chỉnh giữ nguyên.").hint()
        }.font(.subheadline).surface()
    }
    private func slider(_ title:String, _ value:Binding<Float>, _ range:ClosedRange<Float>, _ step:Float) -> some View {
        PresetNumber(title:title,value:value,range:range,step:step)
    }
    private var saveForm: some View {
        NavigationView {
            Form {
                TextField("Tên mẫu",text:$title)
                Button("Lưu cấu hình") {
                    guard draft.safeToImport else { return }
                    var saved = draft
                    saved.name = String(title.trimmingCharacters(in:.whitespacesAndNewlines).prefix(65))
                    saved.id = UUID()
                    store.saveProfile(saved)
                    saving = false
                }.disabled(!draft.safeToImport || title.trimmingCharacters(in:.whitespacesAndNewlines).isEmpty)
            }.navigationTitle("Lưu mẫu").navigationBarTitleDisplayMode(.inline)
                .toolbar { ToolbarItem(placement:.cancellationAction){ Button("Hủy"){ saving = false } } }
        }.navigationViewStyle(.stack)
    }
    private func process() {
        let n=draft.preset.id, snapshot=draft.fingerprint
        access.create(["avatar","preset."+String(n)],session:session) {
            guard snapshot==draft.fingerprint else {session.notice="Mẫu đã đổi. Hãy tạo lại.";return}
            renderAuthorized()
        }
    }
    private func renderAuthorized() {
        do {
            let rendered = try AvatarWriter(session:session,draft:draft).render(gender:gender,bakeToMesh:bakeToMesh)
            result = rendered.patch
            session.output = rendered.file
        } catch { session.notice = error.localizedDescription }
    }
    private func resultPanel(_ patch:PatchResult) -> some View {
        VStack(alignment:.leading,spacing:12) {
            Text(patch.summary).font(.subheadline)
            Button("Chỉnh tiếp bản Xương trong Cơ thể") {
                let revision = session.opened
                session.adopt(patch.outputData,name:patch.fileName)
                if revision != session.opened { draft = .start; goBody() }
            }
                .buttonStyle(AccentButton(filled:false))
            if !patch.changes.isEmpty {
                DisclosureGroup(attachment ? "Chi tiết điểm gắn" : "Chi tiết thay đổi") {
                    ForEach(patch.changes) { row in
                        Text(row.field + " · " + row.beforeVal + " → " + row.afterVal).hint()
                    }
                }
            }
        }.surface()
    }
}
extension CustomAvatarProfile {
    var hasAvatarDraft: Bool {
        var baseline = Self.start
        baseline.id = id
        baseline.name = name
        return fingerprint != baseline.fingerprint
    }
    var fingerprint: Data {
        let encoder = JSONEncoder()
        encoder.outputFormatting = .sortedKeys
        return (try? encoder.encode(self)) ?? Data()
    }
}

@MainActor
private struct SharedPresetEditor: View {
    @ObservedObject private var access = DeviceAccess.shared
    @Binding var draft: CustomAvatarProfile
    let previewSex: Int
    let groupPosition: [Float]?
    let sourcePosition: [Float]?
    let pair: AvatarNumbers.Pair?
    @Binding var keepPosition: Bool
    let needsFile: Bool
    let pickFile: () -> Void
    let pickFolder: () -> Void
    let beginExternal: () -> Void

    private var group: Bool { draft.preset == .headGroup }
    private var chooser: some View {
        Menu {
            ForEach([AvatarPreset.headGroup, .diTat, .aimDrag, .aimR8, .aimHead, .neckOne, .abdomen, .aimLock, .aimMagic, .botDiTat, .aimBody, .canCheck].filter{!access.ui.hidden.contains("preset."+String($0.id))}) { item in
                Button {
                    if item != draft.preset {
                        draft.selectPreset(item,keepPosition:keepPosition,defaults:access.rows(item),magicVersion:access.magicVersion)
                        if item.needsExternalAsset { beginExternal() }
                    } else if item.needsExternalAsset { pickFile() }
                } label: {
                    if !access.preset(item.id) { Label(access.ui.name("preset."+String(item.id),item.title),systemImage:"lock.fill") }
                    else if item == draft.preset { Label(access.ui.name("preset."+String(item.id),item.title),systemImage:"checkmark") }
                    else { Text(access.ui.name("preset."+String(item.id),item.title)) }
                }.disabled(!access.preset(item.id))
            }
        } label: {
            HStack(spacing:10) {
                Image(systemName:"slider.horizontal.3").foregroundColor(Color.accentColor)
                VStack(alignment:.leading,spacing:3) {
                    Text("CHỌN MẪU").font(.caption2.bold()).foregroundColor(Ink.muted)
                    Text(access.ui.name("preset."+String(draft.preset.id),draft.preset.title)).font(.system(.headline,design:.rounded)).foregroundColor(.primary)
                        .lineLimit(1).minimumScaleFactor(0.76)
                }
                Spacer()
                Image(systemName:"chevron.up.chevron.down").font(.subheadline.bold())
            }
            .padding(12).frame(maxWidth:.infinity)
            .background(Color.accentColor.opacity(0.09),in:RoundedRectangle(cornerRadius:14))
        }
    }
    private func poseBinding(_ index:Int) -> Binding<Float> {
        if group && index < 3 { return binding(index) }
        let key = ["drop","front","shift","pitch"][index]
        return Binding(get:{
            if let v = draft.headPose?[key] { return v }
            if let source = groupPosition,source.indices.contains(index) { return source[index] }
            return 0
        },set:{ value in
            var next = draft.headPose ?? [:]
            next[key] = value
            draft.headPose = next
        })
    }
    private func placement(_ label:String, _ drop:Float, _ front:Float) -> some View {
        Button {
            if drop == 0 && draft.preset == .neckOne {
                draft.headPose = nil
                return
            }
            poseBinding(0).wrappedValue = drop
            poseBinding(1).wrappedValue = front
            poseBinding(2).wrappedValue = 0
            if drop == 0 { poseBinding(3).wrappedValue = 0 }
        } label: {
            Text(label).font(.system(.subheadline,design:.rounded).weight(.semibold))
                .lineLimit(1).minimumScaleFactor(0.75).frame(maxWidth:.infinity,minHeight:42)
                .foregroundColor(.accentColor)
                .background(Color.accentColor.opacity(0.15),in:RoundedRectangle(cornerRadius:12))
                .contentShape(Rectangle())
        }.buttonStyle(.plain)
    }
    private var poseFields:some View {
        VStack(alignment:.leading,spacing:12) {
            HStack {
                Text(draft.preset == .neckOne ? "Thông số preset đầu" : (group ? "Tư thế" : "AIM TUỲ CHỈNH")).font(.system(.headline,design:.rounded)).lineLimit(1).minimumScaleFactor(0.76)
                Spacer()
                Button("Theo tệp") {
                    draft.headPose = nil
                    if group { draft.editedPositionAxes = nil; draft.posX = 0; draft.posY = 0; draft.posZ = 0 }
                }.font(.caption.bold())
            }
            HStack(spacing:6) {
                placement("Gốc",0,0)
                placement("Ngực",19,12)
                placement("Bụng",30,10)
                placement("Hông",40,10)
            }
            PresetNumber(title:"Hạ đầu và cổ (%)",value:poseBinding(0),range:-80...80,step:0.1,adjustment:1)
            PresetNumber(title:"Trái (+) / phải (−) (%)",value:poseBinding(2),range:-55...55,step:0.1,adjustment:1)
            PresetNumber(title:"Trước (+) / sau (−) (%)",value:poseBinding(1),range:-45...45,step:0.1,adjustment:1)
            PresetNumber(title:"Cúi (+) / ngả đầu (−) · °",value:poseBinding(3),range:-85...85,step:0.5,adjustment:5)
            Text("Bụng dời đầu và cổ trên mô hình. Vị trí tính sát thương do trò chơi xác định. Phụ kiện trong tệp khác có thể không đi theo.").hint()
        }
    }
    private var drag: Bool { draft.preset == .aimDrag }
    private var aimHead: Bool { draft.preset == .aimHead }
    private var r8: Bool { draft.preset.isSlot }
    private var swap: Bool { draft.preset == .diTat }
    private var available: Bool { !(draft.sampleSlot || r8 || draft.usesHeadAttachment) || pair != nil }

    private func binding(_ index:Int) -> Binding<Float> {
        Binding(get: {
            if draft.neckFromSource, let current = pair {
                return draft.r8Edits?[index] ?? current.both[previewSex].values[index]
            }
            if draft.sampleSlot { return draft.sampleValues(slotSex)[index] }
            if draft.usesHeadAttachment, let current = pair {
                return draft.attachmentValues(previewSex,original:current.both[previewSex].values)[index]
            }
            if r8 {
                return draft.r8Edits?[index] ?? pair?.both[previewSex].values[index] ?? AvatarNumbers.r8[index]
            }
            if group && !(draft.editedPositionAxes ?? []).contains(index),
               let source = groupPosition, source.indices.contains(index) { return source[index] }
            if swap && !(draft.editedPositionAxes ?? []).contains(index),
               let source = sourcePosition, source.indices.contains(index) { return source[index] }
            return draft.activeTransform[index]
        }, set: { value in draft.edit(index,value) })
    }
    private func field(_ index:Int, _ title:String) -> some View {
        let scale = index >= 7
        let bounds:ClosedRange<Float>
        if draft.sampleSlot || draft.usesHeadAttachment { bounds = scale ? 0.1...draft.transformLimit(index) : -10...10 }
        else { bounds = scale ? (drag ? 0.01...5 : -5...5) : (index < 3 ? -1...1 : -5...5) }
        let unit:Float = index == 0 ? 0.025 : (scale ? 0.05 : 0.01)
        return PresetNumber(title:title,value:binding(index),range:bounds,
                            step:scale ? 0.01 : 0.001,nonZero:scale,adjustment:unit)
    }
    private var status: some View {
        HStack(spacing:9) {
            Image(systemName:available ? "link" : "exclamationmark.triangle")
            Text(available ? scope : "Chưa đủ hai điểm gắn").font(.subheadline.bold())
            Spacer(minLength:2)
            Button((aimHead || draft.usesHeadAttachment || draft.sampleKey != nil) ? "Đặt lại mẫu" : ((r8 || group) ? "Theo tệp" : "Mặc định")) {
                let current = draft.preset
                let pose = draft.headPose
                let imported = draft.headRows
                let attachment = draft.usesHeadAttachment
                if current == .aimMagic {
                    let only=draft.onlyFloats
                    if draft.referenceMagic {draft.useReference(current,magicVersion:draft.magicLayout ?? 135)}
                    else {draft.choose(current)}
                    draft.onlyFloats=only
                } else if current == .aimBody {
                    let only=draft.onlyFloats
                    if draft.referenceBody {draft.useReference(current)} else {draft.choose(current)}
                    draft.onlyFloats=only
                } else if draft.sampleKey != nil || draft.referenceLock {draft.useReference(current)} else {draft.choose(current)}
                if current == .aimHead {
                    draft.headRows = imported
                    draft.headAttachment = attachment
                    for key in ["head","wide","depth"] { draft.dimensions?.removeValue(forKey:key) }
                }
                if current != .headGroup && current != .neckOne { draft.headPose = pose }
                if current == .neckOne {
                    for key in ["head","wide","depth"] { draft.dimensions?.removeValue(forKey:key) }
                }
            }.font(.caption.bold()).padding(.vertical,7)
        }.foregroundColor(available ? Color.accentColor : Color.orange)
    }
    @ViewBuilder private var attachmentPanel: some View {
        if draft.preset == .aimLock {
            Picker("Mẫu AIMLOCK",selection:Binding(get:{draft.referenceLock},set:{ new in
                let pose=draft.headPose
                if new {draft.useReference(.aimLock)} else {draft.choose(.aimLock)}
                draft.headPose=pose
            })) {
                Text("Hai khung").tag(true)
                Text("Mẫu cũ").tag(false)
            }.pickerStyle(.segmented)
        }
        if draft.preset == .aimMagic {
            Picker("Mẫu AIMMAGIC",selection:Binding(get:{ draft.referenceMagic ? (draft.magicLayout ?? 135) : 0 },set:{ version in
                let pose = draft.headPose
                let only = draft.onlyFloats
                if version != 0 { draft.useReference(.aimMagic,magicVersion:version) } else { draft.choose(.aimMagic) }
                draft.onlyFloats = only
                draft.headPose = pose
            })) {
                Text("Y 14").tag(136)
                Text("10×").tag(135)
                Text("8,888×").tag(0)
            }.pickerStyle(.segmented)
            floatMode
        }
        if draft.keepMagicLink {
            Text("Giữ tên và xương cha của điểm gắn.").hint()
        } else {
            Text("bone_Left_Weapon → " + draft.targetName).font(.footnote.monospaced()).textSelection(.enabled)
            Text("Cha mới · bone_Spine1").font(.footnote.monospaced()).foregroundColor(Color.accentColor)
        }
        if let pair {
            let male = draft.attachmentValues(0,original:pair.male.values)
            let female = draft.attachmentValues(1,original:pair.female.values)
            let saved = draft.selectedAttachment
            if draft.verifiedRows != nil {
                Text("Mẫu Admin · Nam và Nữ dùng hai hàng Float32 riêng.").hint()
            } else if draft.preset == .aimMagic {
                Text(draft.latestMagic ? "Hai khung có cùng 10 Float32. Chỉnh một trục để đồng bộ trục đó cho Nam và Nữ." : draft.referenceMagic ? "20 Float32 · Mỗi bên có giá trị xoay X riêng. Chỉnh một dòng sẽ đồng bộ dòng đó cho Nam và Nữ." : "10 Float32 dùng chung cho Nam và Nữ.").hint()
                Text("Tỉ lệ thuộc điểm gắn. Tệp không xác nhận vùng trúng đạn.").hint()
            } else if draft.referenceLock {
                Text("Nam và Nữ có hai hàng riêng. Chỉ trục vừa chỉnh được đồng bộ.").hint()
            } else if draft.preset == .abdomen {
                Text("Mẫu đặt 7 số. Xoay X, Z và W theo tệp riêng của từng nhân vật, trừ khi bạn tự chỉnh.").hint()
            } else {
                Text("Áp dụng 10 thông số cho mỗi nhân vật.").hint()
            }
            DisclosureGroup("Chỉnh thông số điểm gắn") {
                VStack(alignment:.leading,spacing:10) {
                    Text("Chạm vào số để chỉnh cùng trục cho cả Nam và Nữ.").hint()
                    ForEach(0..<10,id:\.self) { i in
                        attachmentField(i,fromFile:draft.verifiedRows == nil && saved != nil && saved?[i] == nil)
                    }
                }.padding(.top,6)
            }.font(.subheadline)
            DisclosureGroup("Đối chiếu Nam và Nữ") {
                Grid(alignment:.trailing,horizontalSpacing:6,verticalSpacing:9) {
                    GridRow {
                        Text("Trường").gridColumnAlignment(.leading)
                        Text("Nam")
                        Text("Nữ")
                    }.foregroundColor(.secondary)
                    ForEach(0..<10,id:\.self) { i in
                        GridRow {
                            Text(BodyLayout.titles[i])
                            Text(String(male[i]))
                            Text(String(female[i]))
                        }
                    }
                }
                .font(.caption.monospacedDigit()).lineLimit(1).minimumScaleFactor(0.65)
                .textSelection(.enabled).padding(.top,8)
            }.font(.footnote)
        } else {
            Text("Thiếu điểm gắn. Chọn tệp có đủ bộ khung Nam và Nữ.").foregroundColor(.orange).font(.footnote)
        }
    }

    @ViewBuilder private func attachmentField(_ i: Int, fromFile: Bool) -> some View {
        let edited = draft.r8Edits?[i] != nil
        field(i,BodyLayout.titles[i] + (fromFile && !edited ? " · Theo tệp" : ""))
        if edited && (fromFile || draft.preset == .aimMagic || draft.preset == .aimLock) {
            Button("Lấy lại " + BodyLayout.titles[i] + (fromFile ? " từ tệp" : " từ mẫu")) {
                draft.r8Edits?.removeValue(forKey:i)
                if draft.r8Edits?.isEmpty == true { draft.r8Edits = nil }
            }.buttonStyle(.borderless).font(.footnote)
        }
    }

    @ViewBuilder private var aimHeadPanel: some View {
        Label(draft.verifiedRows != nil ? "AIMHEAD · Mẫu Admin" : (draft.headRows == nil ? "AIMHEAD · Mẫu tích hợp" : "AIMHEAD · Mẫu từ CSV"),systemImage:"person.2.fill")
            .font(.subheadline.bold())
        Picker("Kiểu AIMHEAD",selection:Binding(get:{ draft.usesHeadAttachment },set:{ draft.headAttachment = $0 })) {
            Text("Điểm gắn · 10 số").tag(true)
            Text("Chỉ tỉ lệ đầu").tag(false)
        }.pickerStyle(.segmented)
        if draft.usesHeadAttachment {
            attachmentPanel
        } else {
            Text("Chỉnh ba tỉ lệ trên xương đầu gốc. Đổi vị trí trong AIM TUỲ CHỈNH.").hint()
            Text("Dài × rộng × sâu").smallTitle()
            ForEach(0..<2,id:\.self) { sex in
                let values = draft.headScales(sex)
                let label = ["head","wide","depth"].map { String(format:"%.3f", Double(values[$0] ?? 1)) }.joined(separator:" × ")
                Text((sex == 0 ? "Nam   " : "Nữ      ") + label).font(.caption.monospacedDigit())
            }
        }
    }
    private var maleOnly: Bool { draft.sampleSlot && r8 && draft.mirrorR8 == false }
    private var slotSex: Int { maleOnly ? 0 : previewSex }
    private var scope: String { maleOnly ? "Điểm gắn Nam" : "Đồng bộ Nam và Nữ" }
    private var floatMode: some View {
        Picker("Dữ liệu mẫu",selection:Binding(get:{ draft.onlyFloats == true },set:{ draft.onlyFloats = $0 })) {
            Text("Đủ mẫu").tag(false)
            Text("Chỉ Float32").tag(true)
        }.pickerStyle(.segmented)
    }
    private var sampleMode: some View {
        VStack(alignment:.leading,spacing:10) {
            if draft.preset == .aimBody {
                Picker("Mẫu AIMBODY",selection:Binding(get:{draft.referenceBody},set:{ new in
                    let pose=draft.headPose
                    let only=draft.onlyFloats
                    if new {draft.useReference(.aimBody)} else {draft.choose(.aimBody)}
                    draft.headPose=pose
                    draft.onlyFloats=only
                })) {
                    Text("Mẫu mới").tag(true)
                    Text("Mẫu cũ").tag(false)
                }.pickerStyle(.segmented)
                if draft.verifiedRows != nil {Text("Đang dùng thông số Admin.").hint()}
            }
            floatMode
            if draft.preset == .botDiTat {
                Text("50 Float32 · Nam 29 · Nữ 21").font(.subheadline.bold())
                Text(draft.onlyFloats == true ? "Giữ nguyên tên và liên kết xương của tệp đã nạp." : "Mẫu đổi 5 tên xương, gồm cổ và hông của cả hai nhân vật. Giữ nguyên xương cha.").hint()
                Text("Giá trị 500 nằm ở ma trận ngón tay trái của Nữ. Mẫu chỉnh mô hình, không tự ngắm hoặc bắn.").hint()
            } else {
                if r8 {
                    Toggle("Áp dụng điểm gắn cho cả Nữ",isOn:Binding(get:{ draft.mirrorR8 != false },set:{ draft.mirrorR8 = $0 }))
                        .font(.subheadline)
                    Text(draft.verifiedRows != nil ? "Mẫu Admin có hàng Nam và Nữ riêng." : maleOnly ? "Như tệp R8 bạn gửi. Chỉ 10 số của Nam thay đổi. Điểm gắn Nữ giữ nguyên." : "Tệp R8 chỉ có dữ liệu sửa ở Nam. Infinity áp dụng cùng 10 số cho Nữ.").hint()
                } else {
                    Text("20 Float32 · Nam 10 · Nữ 10").font(.subheadline.bold())
                    Text("Mỗi nhân vật giữ bộ số riêng. Chỉnh một dòng để đồng bộ dòng đó cho cả hai.").hint()
                }
                if draft.preset == .canCheck {
                    Text(draft.onlyFloats == true ? "Giữ tên và xương cha." : "Nam dùng điểm gắn ba lô, Nữ dùng điểm gắn vũ khí ở lưng. Cả hai giữ cha bone_Spine1.").hint()
                } else {
                    Text(draft.onlyFloats == true ? "Giữ tên và xương cha của điểm gắn." : "bone_Left_Weapon → bone_Head · Cha mới bone_Spine1").hint()
                }
                if available {
                    DisclosureGroup(maleOnly ? "Chỉnh 10 số của Nam" : "Chỉnh 10 số · " + (slotSex == 0 ? "Nam" : "Nữ")) {
                        VStack(alignment:.leading,spacing:12) {
                            ForEach(0..<10,id:\.self) { i in
                                field(i,BodyLayout.titles[i])
                                if draft.r8Edits?[i] != nil {
                                    Button("Khôi phục " + BodyLayout.titles[i]) {
                                        draft.r8Edits?.removeValue(forKey:i)
                                        if draft.r8Edits?.isEmpty == true { draft.r8Edits = nil }
                                        draft.editedPositionAxes?.removeAll(where:{ $0 == i })
                                    }.font(.caption.bold()).buttonStyle(.borderless)
                                }
                            }
                        }.padding(.top,8)
                    }.font(.subheadline)
                }
                if draft.preset != .aimBody && draft.preset != .canCheck {
                Button(r8 ? "Theo tệp đã nạp" : "Dùng Drag bản cũ") {
                    let current = draft.preset
                    let pose = draft.headPose
                    draft.choose(current)
                    draft.headPose = pose
                }.font(.footnote.bold()).buttonStyle(.bordered)
                }
            }
        }
    }
    @State private var neckField: Int?
    private var neckMode: Binding<Int> {
        Binding(get:{
            if draft.sampleKey != "neck" { return 2 }
            return draft.neckFromSource ? 0 : 1
        },set:{ mode in
            let pose = draft.headPose
            if mode == 2 { draft.choose(.neckOne) }
            else {
                draft.useReference(.neckOne)
                draft.applyNeckSample = mode == 1
            }
            draft.headPose = pose
            neckField = nil
        })
    }
    private func neckTable(_ slot: AvatarNumbers.Slot) -> some View {
        VStack(alignment:.leading,spacing:8) {
            Text("Điểm gắn · " + slot.title).font(.subheadline.bold())
            Text("Chạm vào một dòng để chỉnh cả Nam và Nữ. Các dòng khác giữ giá trị riêng.").hint()
            HStack(spacing:6) {
                Text("Trường").frame(width:66,alignment:.leading)
                Text("Gốc").frame(maxWidth:.infinity,alignment:.trailing)
                Text("Đang dùng").frame(maxWidth:.infinity,alignment:.trailing)
                Color.clear.frame(width:14,height:1)
            }.font(.caption.bold()).foregroundColor(.secondary)
            ForEach(0..<10,id:\.self) { i in
                let source = slot.values[i]
                let value = binding(i).wrappedValue
                Divider()
                Button {
                    neckField = neckField == i ? nil : i
                } label: {
                    HStack(spacing:6) {
                        Text(BodyLayout.titles[i]).frame(width:66,alignment:.leading)
                        Text(String(source)).foregroundColor(.secondary).frame(maxWidth:.infinity,alignment:.trailing)
                        Text(String(value)).foregroundColor(value.bitPattern == source.bitPattern ? Color.primary : Color.accentColor)
                            .frame(maxWidth:.infinity,alignment:.trailing)
                        Image(systemName:neckField == i ? "chevron.up" : "pencil").frame(width:14)
                    }.monospacedDigit().font(.caption).lineLimit(1).minimumScaleFactor(0.62)
                        .frame(minHeight:38).contentShape(Rectangle())
                }.buttonStyle(.plain)
                if neckField == i {
                    field(i,BodyLayout.titles[i])
                    if draft.r8Edits?[i] != nil {
                        Button(draft.neckFromSource ? "Khôi phục dòng gốc" : "Khôi phục dòng theo mẫu") {
                            draft.r8Edits?.removeValue(forKey:i)
                            if draft.r8Edits?.isEmpty == true { draft.r8Edits = nil }
                            draft.editedPositionAxes?.removeAll(where:{ $0 == i })
                        }.font(.footnote.bold()).buttonStyle(.borderless)
                    }
                }
            }
        }
    }
    @ViewBuilder private var neckPanel: some View {
        Picker("Mẫu điểm gắn",selection:neckMode) {
            Text("Tệp gốc").tag(0)
            Text("AIM Neck").tag(1)
            Text("Mẫu cũ").tag(2)
        }.pickerStyle(.segmented)
        if draft.sampleKey == "neck" {
            if draft.neckFromSource {
                Text("Tệp gốc giữ tên và xương cha. Chỉ các số bạn chỉnh mới được ghi.").hint()
            } else {
                floatMode
                Text(draft.onlyFloats == true ? "Ghi 10 số mỗi bên và giữ liên kết hiện tại." : "Đổi điểm gắn tay trái thành bone_Head, nối với bone_Spine1. Xương đầu thật vẫn giữ mã riêng.").hint()
            }
            if let pair { neckTable(pair.both[previewSex]) }
            else { Text("Tệp cần có đủ điểm gắn Nam và Nữ.").hint() }
        } else { attachmentPanel }
    }
    @ViewBuilder private var descriptionPanel: some View {
        if draft.preset == .neckOne {
            neckPanel
        } else if draft.sampleKey != nil {
            sampleMode
        } else if aimHead {
            aimHeadPanel
        } else if draft.preset.attachmentTemplate != nil {
            attachmentPanel
        } else if r8 {
            if let found = pair {
                HStack {
                    VStack(alignment:.leading,spacing:4) {
                        Text("AIM R8 · Float32").font(.subheadline.bold())
                        Text(found.renamed ? "Đã nhận diện điểm gắn đổi tên" : "bone_Left_Weapon").font(.caption.monospaced()).foregroundColor(Ink.muted)
                    }
                    Spacer()
                    Button("Mẫu R8") { let pose = draft.headPose; draft.useReference(.aimR8); draft.headPose = pose }.font(.caption.bold()).buttonStyle(.bordered)
                }
                Text(draft.linkR8 == true ? "CSV · bone_Head → bone_Spine1 · Nam và Nữ" : "Theo tệp · Giữ liên kết").hint()
                Text("Đã chỉnh \(draft.r8Edits?.count ?? 0)/10 thông số. Thanh chưa chỉnh hiển thị số của nhân vật đang xem.").hint()
            } else {
                Text("Nạp tệp assetindexer UnityFS có đủ bộ xương Nam và Nữ. Infinity sẽ tìm lại điểm gắn khi mở tệp.").hint()
            }
        } else if group {
            Text("Đầu và cổ di chuyển cùng nhau. Chỉnh tư thế sẽ hiện lại đầu nếu tệp đã cắt đầu.").hint()
        } else if drag {
            Text("Drag bản cũ · Điểm gắn lưng của cả hai nhân vật. Tỉ lệ X âm, Y dương và Z bằng 1.").hint()
            Button("Dùng mẫu USP mới") {
                let pose = draft.headPose
                draft.useReference(.aimDrag)
                draft.headPose = pose
            }.font(.footnote.bold()).buttonStyle(.bordered)
        } else {
            Text("Đổi tên cổ và hông hai chiều. Chỉ trục vị trí bạn chỉnh mới ghi vào xương đầu.").hint()
        }
    }
    private var r8Fields: some View {
        VStack(alignment:.leading,spacing:12) {
            Divider()
            Text("XOAY").smallTitle()
            ForEach(3..<7,id:\.self) { i in field(i,BodyLayout.titles[i]) }
            Text("X, Y, Z và W là bốn thành phần của quaternion, không đo bằng độ.").hint()
            Divider()
            Text("TỈ LỆ").smallTitle()
            ForEach(7..<10,id:\.self) { i in field(i,BodyLayout.titles[i]) }
            DisclosureGroup("Đối chiếu số từ tệp") {
                if let found = pair {
                    VStack(spacing:9) {
                        HStack {
                            Text("Trường").frame(width:66,alignment:.leading)
                            Spacer()
                            Text("Nam").frame(maxWidth:.infinity)
                            Text("Nữ").frame(maxWidth:.infinity)
                        }.font(.caption.bold())
                        ForEach(0..<10,id:\.self) { i in
                            HStack(spacing:6) {
                                Text(BodyLayout.titles[i]).frame(width:66,alignment:.leading)
                                Text(String(found.male.values[i])).frame(maxWidth:.infinity)
                                Text(String(found.female.values[i])).frame(maxWidth:.infinity)
                            }.font(.caption.monospacedDigit()).lineLimit(1).minimumScaleFactor(0.65)
                        }
                    }.padding(.top,8)
                }
            }.font(.footnote)
            Text("Mẫu R8 dùng 10 số của cột B và gắn mục tay trái vào thân trên. Theo tệp giữ liên kết hiện có.").hint()
        }
    }
    var body: some View {
        VStack(alignment:.leading,spacing:12) {
            chooser
            if !access.preset(draft.preset.id) {
                LockHint(text:"Admin đã khóa mẫu này. Chọn mẫu khác ở phía trên.")
            } else if needsFile && !access.allows("import") {
                LockHint(text:"Admin đã tắt chức năng nạp tệp.")
            } else if needsFile {
                VStack(alignment:.leading,spacing:12) {
                    Label("Chưa chọn tệp",systemImage:"doc.badge.plus").font(.headline)
                    Text("Chọn assetindexer UnityFS hoặc ZIP từ ứng dụng Tệp. Chế độ này không tự nạp mẫu có sẵn.").hint()
                    Button(action:pickFile) { Label("Chọn tệp từ bên ngoài",systemImage:"folder") }
                        .buttonStyle(AccentButton())
                    Button(action:pickFolder) { Label("Chọn thư mục chứa tệp",systemImage:"folder.badge.plus") }
                        .buttonStyle(.bordered)
                    Text("Nếu tệp bị mờ, chọn thư mục riêng chứa tối đa 12 tệp. Infinity chỉ đọc các tệp ở cấp đầu tiên.").hint()
                }.padding(.vertical,8)
            } else {
                if let values=access.rows(draft.preset) {
                    Button {
                        draft.selectPreset(draft.preset,keepPosition:false,defaults:values,magicVersion:access.magicVersion)
                    } label:{
                        Label("Nạp lại mẫu Admin",systemImage:"arrow.clockwise.circle")
                    }.buttonStyle(.bordered)
                    Text("Chọn lại để lấy thông số mới nhất. Các dòng bạn đang chỉnh sẽ được đặt lại.").hint()
                }
                status
                descriptionPanel
                Divider()
                poseFields
                if draft.sampleKey == nil && !group && !aimHead && !draft.usesHeadAttachment && available {
                    Divider()
                    Text(swap ? "VỊ TRÍ CỤC BỘ CỦA ĐẦU" : "VỊ TRÍ ĐIỂM GẮN").smallTitle()
                    field(0,"Vị trí X · Lên / xuống")
                    field(2,"Vị trí Z · Trái / phải")
                    field(1,"Vị trí Y · Trước / sau")
                    if drag { field(7,"Tỉ lệ chung") }
                    if r8 { r8Fields }
                    Text("Chạm vào số để nhập chính xác. Hướng di chuyển phụ thuộc trục cục bộ của xương.").hint()
                }
                Divider()
            }
            if !draft.preset.needsExternalAsset {
                Toggle("Giữ vị trí khi đổi mẫu",isOn:$keepPosition).font(.subheadline)
                if keepPosition { Text("Giữ tư thế đầu và cổ khi đổi mẫu. Các trục điểm gắn được lưu riêng với tư thế đầu.").hint() }
            }
        }.surface()
    }
}

struct CharacterWidthControl: View {
    @Binding var scale:Float
    var dragChanged: (Bool)->Void = {_ in}
    private var percent:Binding<Float> {
        Binding(get:{(scale*10000).rounded()/100},set:{scale=$0/100})
    }
    var body:some View {
        VStack(alignment:.leading,spacing:7) {
            PresetNumber(title:"Chiều ngang nhân vật (%)",value:percent,range:10...1000,
                         step:1,adjustment:1,sliderMax:400,dragChanged:dragChanged)
            HStack(spacing:6) {
                ForEach([75,100,125,150,200],id:\.self) { n in
                    let active=abs(percent.wrappedValue-Float(n))<0.001
                    Button {percent.wrappedValue=Float(n)} label:{
                        Text("\(n)%").font(.footnote.bold()).monospacedDigit()
                            .lineLimit(1).minimumScaleFactor(0.75).frame(maxWidth:.infinity,minHeight:40)
                            .foregroundColor(active ? Color.accentColor : .primary)
                            .background(active ? Color.accentColor.opacity(0.2) : Color.white.opacity(0.075),
                                        in:RoundedRectangle(cornerRadius:11))
                    }.buttonStyle(.plain).accessibilityLabel("Chiều ngang \(n)%")
                }
            }
        }
    }
}

private struct PresetNumber: View {
    let title: String
    @Binding var value: Float
    let range: ClosedRange<Float>
    let step: Float
    var nonZero = false
    var adjustment: Float? = nil
    var sliderMax:Float? = nil
    var dragChanged:(Bool)->Void = {_ in}
    private var sliderRange:ClosedRange<Float> {
        guard let upper=sliderMax else {return range}
        return range.lowerBound...min(range.upperBound,max(upper,value.rounded(.up)))
    }
    @State private var editing = false
    @State private var entry = ""
    @State private var problem = ""
    private var exact: String { String(value) }
    private var sliderValue: Binding<Float> {
        Binding(get:{ min(range.upperBound,max(range.lowerBound,value)) }, set:{ number in
            if nonZero && number == 0 { value = value < 0 ? -step : step }
            else { value = number }
        })
    }
    var body: some View {
        VStack(spacing:3) {
            HStack {
                Text(title).font(.system(.subheadline,design:.rounded).weight(.medium))
                Spacer(minLength:6)
                Button {
                    entry = exact
                    problem = ""
                    editing = true
                } label: {
                    Text(exact).font(.system(.subheadline,design:.rounded).weight(.semibold)).monospacedDigit()
                        .lineLimit(1).minimumScaleFactor(0.65)
                        .padding(.horizontal,6).frame(width:98,height:38)
                        .background(Color.accentColor.opacity(0.1),in:RoundedRectangle(cornerRadius:9))
                }.buttonStyle(.borderless).accessibilityLabel("Nhập " + title)
            }
            HStack(spacing:6) {
                if let delta = adjustment {
                    nudge(-delta,icon:"minus",label:"Giảm")
                }
                Slider(value:sliderValue,in:sliderRange,step:step,onEditingChanged:dragChanged).accessibilityLabel(title)
                if let delta = adjustment {
                    nudge(delta,icon:"plus",label:"Tăng")
                }
            }
        }.sheet(isPresented:$editing) { editor }
    }
    private func nudge(_ delta:Float, icon:String, label:String) -> some View {
        Button {
            sliderValue.wrappedValue = min(range.upperBound,max(range.lowerBound,value+delta))
        } label: {
            Image(systemName:icon).font(.callout.bold()).frame(width:38,height:42)
                .background(Color.accentColor.opacity(0.1),in:RoundedRectangle(cornerRadius:11))
        }.buttonStyle(.borderless).accessibilityLabel(label+" "+title)
    }
    private var editor: some View {
        NavigationStack {
            Form {
                Section("Float32") {
                    TextField(title,text:$entry)
                        .keyboardType(.asciiCapable).autocorrectionDisabled()
                        .textInputAutocapitalization(.never).font(.body.monospaced())
                    Button("Đổi dấu ±") {
                        if entry.hasPrefix("-") { entry.removeFirst() } else { entry = "-" + entry }
                    }
                    if !problem.isEmpty { Text(problem).foregroundColor(.orange) }
                }
                Text("Từ \(String(range.lowerBound)) đến \(String(range.upperBound)). Dùng dấu chấm, dấu phẩy hoặc dạng 1e-6.")
                    .font(.footnote).foregroundColor(.secondary)
            }.navigationTitle(title).navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement:.cancellationAction) { Button("Hủy") { editing = false } }
                    ToolbarItem(placement:.confirmationAction) {
                        Button("Áp dụng") {
                            guard let parsed = BodyLayout.number(entry.replacingOccurrences(of:"−",with:"-")),
                                  range.contains(parsed), !(nonZero && parsed == 0) else {
                                problem = "Kiểm tra giới hạn và định dạng số. Tỉ lệ phải khác 0."
                                return
                            }
                            value = parsed
                            editing = false
                        }
                    }
                }
        }
    }
}
