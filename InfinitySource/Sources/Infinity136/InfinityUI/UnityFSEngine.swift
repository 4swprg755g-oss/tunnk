import Foundation
import CryptoKit

enum AvatarPreset: Int, CaseIterable, Identifiable {
    // IDs 13, 18 and 19 are retired. Never assign a removed ID to another preset.
    case diTat = 1, aimDrag = 2, aimR8 = 11, headGroup = 12, aimHead = 14
    case neckOne = 15, abdomen = 16, aimLock = 17, aimMagic = 20, botDiTat = 21, aimBody = 22, canCheck = 23
    var id: Int { rawValue }
    var needsExternalAsset: Bool { self == .headGroup }
    var attachmentName: String { self == .aimMagic ? "bone_Spine" : "bone_Head" }
    var isSlot: Bool { self == .aimR8 }
    // XYZ, quaternion XYZW, XYZ. nil preserves the same component from
    // the current file, independently for each rig, even on profile import.
    var attachmentTemplate: [Float?]? {
        switch self {
        case .aimMagic:
            return AvatarNumbers.magic.map { Optional($0) }
        case .neckOne:
            return [-0.14370476, -0.0102021145, -6.0074164e-8,
                    6.180791e-14, 3.9917686e-7, -0.14392011, 0.98958933,
                    1.5555551, 1.5555551, 1.5555551]
        case .abdomen:
            return [-0.0446, -0.0039, -5.96e-9,
                    nil, 3.0412555, nil, nil,
                    1.5555556, 1.5555556, 1.5555556]
        case .aimLock:
            return [-0.305083, 0.024639, -0.000002,
                    0, 2.686321, -0.000008, -0.000013,
                    1.555556, 1.555556, 1.555556]
        default: return nil
        }
    }
    var title: String {
        switch self {
        case .diTat: return "1 · AIM Dị Tật"
        case .aimDrag: return "2 · AIM Drag USP"
        case .aimR8: return "3 · AIM R8"
        case .headGroup: return "AIM TUỲ CHỈNH"
        case .aimHead: return "4 · AIMHEAD"
        case .neckOne: return "5 · AIM NECK"
        case .abdomen: return "6 · AIM Bụng"
        case .aimLock: return "7 · AIMLOCK"
        case .aimMagic: return "9 · AIMMAGIC"
        case .canCheck: return "12 · Cân check"
        case .aimBody: return "11 · AIMBODY"
        case .botDiTat: return "10 · AIMBOT Dị Tật"
        }
    }
}

struct CustomAvatarProfile: Identifiable, Codable {
    var id = UUID()
    var name: String
    var posX: Float
    var posY: Float
    var posZ: Float
    var scaleX: Float
    var scaleY: Float
    var scaleZ: Float
    var atena: Bool
    var handPillar: Bool
    var armLength: Float
    var armThickness: Float
    var bodyMultiplier: Float
    var hitboxMultiplier: Float
    var chestPosX: Float? = 0.0
    var chestPosY: Float? = 0.0
    var chestScaleX: Float? = 1.0
    var chestScaleY: Float? = 1.0
    var chestScaleZ: Float? = 1.0
    var hipsScale: Float? = 1.0
    var headAnchorZoneRaw: String? = "head"
    var headShiftVertical: Float? = 0.0
    var headShiftHorizontal: Float? = 0.0
    var headShiftDepth: Float? = 0.0
    var neckScale: Float? = 1.0
    var legScale: Float? = 1.0
    var presetID: Int? = nil
    var columns: [String:Bool]? = nil
    var dimensions: [String:Float]? = nil
    var useAvatarHead: Bool? = nil
    var dragValues: [Float]? = nil
    var dragY: Float? = nil
    var editedPositionAxes: [Int]? = nil
    var headPose: [String:Float]? = nil
    // Snapshot the selected configuration so edits and saved profiles stay reproducible.
    var managedRows:[[Float]]? = nil
    // Shared profiles without a layout identifier retain the original schema.
    var magicLayout:Int? = nil
    var latestMagic:Bool {referenceMagic && magicLayout == 136}
    var targetName:String {latestMagic ? "bone_Spine1" : preset.attachmentName}
    func transformLimit(_ index:Int)->Float {latestMagic && index == 8 ? 14 : 10}
    func validTransform(_ values:[Float])->Bool {
        guard values.count==10,values[3...6].contains(where:{$0 != 0}) else {return false}
        return values.enumerated().allSatisfy { i,v in
            v.isFinite && abs(v)<=transformLimit(i) && (i<7 || v>=0.1)
        }
    }
    var verifiedRows:[[Float]]? {
        guard let rows=managedRows,rows.count==2,rows.allSatisfy(validTransform) else {return nil}
        return rows
    }
    var selectedAttachment: [Float?]? { sampleKey == "neck" ? nil : preset.attachmentTemplate }
    // Absent in older share codes. Keep their original writer and slot choices.
    var useReferenceAsset: Bool? = nil
    var onlyFloats: Bool? = nil
    var mirrorR8: Bool? = nil
    var applyNeckSample: Bool? = nil
    var neckFromSource: Bool { sampleKey == "neck" && applyNeckSample != true }
    var sampleKey: String? {
        if preset == .botDiTat { return "botDiTat" }
        if preset == .aimBody { return "body" }
        if preset == .canCheck { return "canCheck" }
        guard useReferenceAsset == true else { return nil }
        switch preset {
        case .aimDrag: return "dragUSP"
        case .neckOne: return "neck"
        case .aimR8: return "r8"
        default: return nil
        }
    }
    var sampleSlot: Bool { sampleKey != nil && preset != .botDiTat }
    func sampleValues(_ sex: Int) -> [Float] {
        let values: [Float]
        switch preset {
        case .neckOne: values = AvatarNumbers.neckAsset[sex]
        case .aimDrag: values = AvatarNumbers.dragUSP[sex]
        case .canCheck: values = AvatarNumbers.checkAsset[sex]
        case .aimBody: values = (referenceBody ? AvatarNumbers.body136 : AvatarNumbers.bodyAsset)[sex]
        default: values = AvatarNumbers.r8Linked
        }
        return values.indices.map { r8Edits?[$0] ?? verifiedRows?[sex][$0] ?? values[$0] }
    }
    var referenceBody: Bool {preset == .aimBody && useReferenceAsset == true}
    var referenceLock: Bool {preset == .aimLock && useReferenceAsset == true}
    var referenceMagic: Bool { preset == .aimMagic && useReferenceAsset == true }
    var keepMagicLink: Bool { preset == .aimMagic && onlyFloats == true }
    var linkR8: Bool? = nil
    var r8Edits: [Int:Float]? = nil
    // Missing in build 112 share codes, which only resized the existing head.
    var headAttachment: Bool? = nil
    var usesHeadAttachment: Bool {
        selectedAttachment != nil || (preset == .aimHead && headAttachment == true)
    }
    func attachmentValues(_ sex: Int, original: [Float]) -> [Float] {
        if let row=verifiedRows?[sex] {
            return row.indices.map {r8Edits?[$0] ?? row[$0]}
        }
        if referenceMagic || referenceLock {
            let template = referenceLock ? AvatarNumbers.lock136 : (latestMagic ? AvatarNumbers.magic136 : AvatarNumbers.magicAsset)
            let values = template[sex]
            return values.indices.map { r8Edits?[$0] ?? values[$0] }
        }
        guard let values = selectedAttachment else { return headValues(sex) }
        guard original.count == values.count else { return [] }
        return values.indices.map { i in r8Edits?[i] ?? values[i] ?? original[i] }
    }
    var headRows: [[Float]]? = nil
    var headTemplate: [[Float]] { verifiedRows ?? headRows ?? AvatarNumbers.aimHead }
    func headValues(_ sex:Int) -> [Float] {
        let rows = headTemplate
        var values = rows.indices.contains(sex) && rows[sex].count == 10 ? rows[sex] : AvatarNumbers.aimHead[sex]
        for (index,value) in r8Edits ?? [:] where values.indices.contains(index) { values[index] = value }
        return values
    }
    var resolvedColumns: [String:Bool] {
        var resolved = columns ?? [:]
        if handPillar {
            if resolved["Lpole"] == nil { resolved["Lpole"] = true }
            if resolved["Rpole"] == nil { resolved["Rpole"] = true }
        }
        return resolved
    }

    func exportShareCode() -> String {
        var copy = synchronizedProfile
        copy.id = UUID()
        guard let data = try? JSONEncoder().encode(copy) else { return "" }
        return "TUN-AV-" + data.base64EncodedString()
    }

    static func importShareCode(_ raw: String) -> CustomAvatarProfile? {
        var trimmed = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        if trimmed.hasPrefix("TUN-AV-") {
            trimmed.removeFirst("TUN-AV-".count)
        }
        guard let data = Data(base64Encoded: trimmed),
              var decoded = try? JSONDecoder().decode(CustomAvatarProfile.self, from: data) else {
            return nil
        }
        guard decoded.safeToImport else { return nil }
        decoded.id = UUID()
        return decoded.synchronizedProfile
    }
}

struct BoneDetailItem: Identifiable {
    let key: Int
    let id = UUID()
    let name: String
    let rigGroup: String
    let nameOffset: Int
    let posOffset: Int
    let scaleOffset: Int
    let pos: (x: Float, y: Float, z: Float)
    let scale: (x: Float, y: Float, z: Float)
}

struct PatchChangeRow: Identifiable {
    let id = UUID()
    let field: String
    let beforeVal: String
    let afterVal: String
}

struct BundleMetadata {
    let fileName: String
    let fileSize: Int
    let isUnityFS: Bool
    let formatVersion: UInt32
    let unityRevision: String
    let sha1Base64: String
    let buildEdition: String
    let boneCountFound: Int
    let isBundledDefault: Bool
}

struct PatchResult {
    let outputData: Data
    let fileName: String
    let changedBytesCount: Int
    let changes: [PatchChangeRow]
    let summary: String
}

final class UnityFSEngine {
    static func readU32LE(_ d: Data, _ o: Int) -> UInt32 {
        guard o >= 0 && o + 4 <= d.count else { return 0 }
        return UInt32(d[o]) | (UInt32(d[o + 1]) << 8) | (UInt32(d[o + 2]) << 16) | (UInt32(d[o + 3]) << 24)
    }

    // MARK: - Storage & Default Bundle Loaders
    static func loadBundledAvatarDefault() -> (data:Data,name:String)? {
        guard let bytes = BundledInfo.original else { return nil }
        return (bytes,BundledInfo.defaultAvatarFileName)
    }

    static func analyze(data: Data, fileName: String, isBundledDefault: Bool = false) -> BundleMetadata {
        let bytes = [UInt8](data)
        let isUnityFS = bytes.count >= 8 && String(bytes: bytes[0..<7], encoding: .ascii) == "UnityFS"
        var fmt: UInt32 = 0
        var rev = "2018.4.12f1"

        if isUnityFS && bytes.count >= 28 {
            fmt = UInt32(bytes[8]) << 24 | UInt32(bytes[9]) << 16 | UInt32(bytes[10]) << 8 | UInt32(bytes[11])
            var idx = 12
            while idx < bytes.count && bytes[idx] != 0 { idx += 1 }
            idx += 1
            let revStart = idx
            while idx < bytes.count && bytes[idx] != 0 { idx += 1 }
            if revStart < idx {
                rev = String(bytes: bytes[revStart..<idx], encoding: .ascii) ?? "2018.4.12f1"
            }
        }

        let digest = Insecure.SHA1.hash(data: data)
        let sha1Str = Data(digest).base64EncodedString()

        let edition: String
        if data.count == 46096 {
            edition = "Free Fire Thường (46,096 B)"
        } else if data.count == 46640 {
            edition = "Free Fire Max (46,640 B)"
        } else {
            edition = isUnityFS ? "UnityFS \(rev) (\(data.count) B)" : "Tệp nhị phân (\(data.count) B)"
        }

        let boneHits = inspectBones(in: data).count

        return BundleMetadata(
            fileName: fileName,
            fileSize: data.count,
            isUnityFS: isUnityFS,
            formatVersion: fmt,
            unityRevision: rev,
            sha1Base64: sha1Str,
            buildEdition: edition,
            boneCountFound: boneHits,
            isBundledDefault: isBundledDefault
        )
    }

    static func inspectBones(in data: Data) -> [BoneDetailItem] {
        guard let layout = BodyLayout.match(data) else { return [] }
        return layout.bones.map { bone in
            let i = bone.offset
            func v(_ j:Int) -> Float { readFloat32(data,at:i+j) }
            return BoneDetailItem(key:bone.key,name:bone.name,rigGroup:bone.rig,nameOffset:i+44,
                posOffset:i,scaleOffset:i+28,pos:(v(0),v(4),v(8)),scale:(v(28),v(32),v(36)))
        }
    }

    static func readFloat32(_ data: Data, at offset: Int) -> Float {
        guard offset >= 0 && offset + 4 <= data.count else { return 0 }
        return data.withUnsafeBytes { raw in
            let bits = raw.loadUnaligned(fromByteOffset: offset, as: UInt32.self)
            return Float(bitPattern: UInt32(littleEndian: bits))
        }
    }

    static func writeFloat32(_ value: Float, into data: inout Data, at offset: Int) {
        guard offset >= 0 && offset + 4 <= data.count else { return }
        var le = value.bitPattern.littleEndian
        withUnsafeBytes(of: &le) { ptr in
            data.replaceSubrange(offset..<(offset + 4), with: ptr)
        }
    }
}

enum AvatarNumbers {
    // Source UnityFS, after block expansion. The rotation X components differ.
    static let lock136:[[Float]] = [[-0.256999999, -0.00351470942, -0.000763432938, 0, 0.686321199, 3.62390779e-06, 9.35097319e-07, 1.43299997, 1.43299997, 1.43299997], [-0.256999969, -0.0035147476, -0.000763406744, -2.45403498e-07, 0.686321199, 3.88467834e-06, 9.94701963e-07, 1.43299997, 1.43299985, 1.43300009]]
    static let magic136:[[Float]] = Array(repeating:[0.953339994, -0.00351499999, -0.000762999989, 0.00633999985, 0.0412559994, -0.0370349996, 0.998441994, 10, 14, 10],count:2)
    static let magicAsset: [[Float]] = [
        [0.953339994, -0.99851501, -0.310763001, 0.00633999845, 0.0412559994, -0.0370349996, 0.998441994, 10, 10, 10],
        [0.953339994, -0.99851501, -0.310763001, 0.00633999985, 0.0412559994, -0.0370349996, 0.998441994, 10, 10, 10]
    ]
    static let magic: [Float] = [
        0.35400003, -0.0035150382, -0.0007629738,
        0.0063397544, 0.04125602, -0.03703474, 0.99844205,
        8.888, 8.888, 8.888
    ]

    // Same decimal Float32 values as the two source rows in ModelSource/samples.json.
    static let neckAsset: [[Float]] = [
        [-0.143957391, -0.0102023827, -6.00741643e-08, 6.18079128e-14, 3.99176855e-07, -0.143920109, 0.99589324, 1.55555546, 1.55555546, 1.55555546],
        [-0.143957391, -0.0102023827, -6.00741643e-08, 6.18079128e-14, 3.99176855e-07, -0.143920109, 0.99589324, 1.5, 1.5, 1.5]
    ]
    static let checkAsset:[[Float]] = [[-0.29508251, -0.00395369995, -5.96606675e-09, 0.0, 0.686321199, 3.62390779e-06, 9.35097319e-07, 1.11187506, 1.0, 1.00468755], [-0.209676519, 0.0138574988, -0.0750001222, -0.0210368633, 0.70795089, 3.21291009e-06, 5.42984367e-07, 0.99000001, 0.100999884, 0.937999785]]
    static let body136:[[Float]] = [[-0.0445999987, -0.00389999989, -5.96000005e-09, 0.00634028483, 3.04125547, -0.037034899, 0.998441875, 1.55555558, 1.55555558, 1.55555558], [-0.0445999987, -0.00389999989, -5.96000005e-09, 0.00634003943, 3.04125547, -0.0370346382, 0.998441935, 1.50000024, 1.50000024, 1.50000024]]
    static let bodyAsset:[[Float]] = [[-0.0447378382, -0.0039675599, -5.96000005e-09, 0.00633278489, 3.04154563, -0.037034899, 0.998365164, 1.55555558, 1.55555558, 1.55555558], [-0.0447378382, -0.0039675599, -5.96000005e-09, 0.00633278489, 3.04154563, -0.037034899, 0.998365164, 1.5, 1.5, 1.5]]
    static let dragUSP: [[Float]] = [
        [-0.317272276, -0.00395274302, -1.99999999e-06, 0, 2.68632102, -7.99999998e-06, -1.29999999e-05, 1.55555558, 1.55555558, 1.55555558],
        [-0.310743719, -0.00395374279, -1.99999999e-06, 0, 2.68632102, -7.99999998e-06, -1.29999999e-05, 1.5, 1.5, 1.5]
    ]
    static let drag: [Float] = [-0.3133402466773987, -0.07463853806257248, -0.01, 1.5555556]
    // Position XYZ, rotation XYZW and scale XYZ, from the paired source asset.
    static let r8:[Float] = [
        -0.05334024131298065, -0.0035147094167768955, -0.0007634329376742244,
        0.0063402848318219185, 0.04125555604696274, -0.03703489899635315, 0.9984418749809265,
        1.0000004768371582, 1.0000001192092896, 0.9999997615814209
    ]
    // B column in Infinity-Bones.csv. Keep all four serialized components exactly.
    static let r8Linked: [Float] = [-0.3850825, -0.07463853, -2.822106e-7, 0, 0.6863212, 0.0000036239078, 9.350973e-7, 1.5, 1.5, 1.5]
    // Float32 B in the supplied Infinity-Bones.csv. Row order is male then female.
    static let aimHead: [[Float]] = [
        [-0.305083, -0.003953743, -0.000002, 0, 2.686321, -0.000008, -0.000013, 1.5555551, 1.5555551, 1.5555551],
        [-0.305083, -0.003953743, -0.000002, 0, 2.686321, -0.000008, -0.000013, 1.5, 1.5, 1.5]
    ]
    static func validHeadRows(_ rows: [[Float]]) -> Bool {
        rows.count == 2 && rows.allSatisfy(validHeadRow)
    }
    static func validHeadRow(_ row: [Float]) -> Bool {
        valid(row,count:10) && row[3...6].contains(where: { $0 != 0 }) && row[7...9].allSatisfy({ (0.1...10).contains($0) })
    }
    struct Slot {
        let title: String
        let bone: BodyLayout.Bone
        let values: [Float]
    }
    struct Pair {
        let male, female: Slot
        var renamed: Bool { male.bone.name != "bone_Left_Weapon" || female.bone.name != "bone_Left_Weapon" }
        var both: [Slot] { [male,female] }
    }
    static func resolveR8(_ data:Data) throws -> Pair {
        guard let model = BodyLayout.match(data) else { throw Issue("Không nhận diện được cấu trúc UnityFS của tệp.") }
        func find(_ mesh:String, _ title:String) throws -> Slot {
            let bones = model.bones.filter { $0.rig == mesh }
            let matches = bones.filter { $0.key == 3097930275 }
            guard matches.count == 1, let bone = matches.first,
                  ((bone.parent == 1892485702 && bone.name=="bone_Left_Weapon") ||
                   (bone.parent == 2753558450 && ["bone_Head","bone_Spine","bone_Spine1"].contains(bone.name))),
                  bones.filter({ $0.key == bone.parent }).count == 1 else {
                throw Issue("Không tìm được điểm gắn tay trái của " + title + ". Đã giữ nguyên tệp.")
            }
            let values = (0..<10).map { UnityFSEngine.readFloat32(data,at:bone.offset + 4*$0) }
            guard values.allSatisfy({ $0.isFinite }) else { throw Issue("Tọa độ điểm gắn không hợp lệ.") }
            return Slot(title:title,bone:bone,values:values)
        }
        return try Pair(male:find("BaseBoneMale_Mesh","Nam"),female:find("BaseBoneFemale_Mesh","Nữ"))
    }
    static func applyR8(_ profile:CustomAvatarProfile, to source:Data, name:String) throws -> PatchResult {
        guard profile.preset.isSlot, profile.safeToImport else { throw Issue("Kiểm tra thông số điểm gắn.") }
        let original = try resolveR8(source)
        if profile.linkR8 == true {
            guard original.both.allSatisfy({ $0.bone.name == "bone_Head" && $0.bone.parent == 2753558450 })
            else { throw Issue("Chưa xác nhận liên kết về thân trên.") }
        }
        var edits = profile.r8Edits ?? [:]
        if profile.linkR8 == true {
            for (i,value) in r8Linked.enumerated() where edits[i] == nil { edits[i] = value }
        }
        let slots = edits.keys.sorted()
        var output = source
        var rows: [PatchChangeRow] = []
        for item in original.both {
            var values = item.values
            for i in slots {
                guard values.indices.contains(i), let common = edits[i] else { throw Issue("Không nhận diện được thông số điểm gắn.") }
                let value = common
                values[i] = value
                UnityFSEngine.writeFloat32(value,into:&output,at:item.bone.offset+4*i)
                rows.append(PatchChangeRow(field:item.title+" · "+BodyLayout.titles[i],
                    beforeVal:BodyLayout.display(item.values[i]),afterVal:BodyLayout.display(value)))
            }
            if slots.contains(where:{ (3...6).contains($0) }) && values[3...6].allSatisfy({$0 == 0}) {
                throw Issue("Xoay X, Y, Z và W không thể đồng thời bằng 0.")
            }
        }
        let reread = try resolveR8(output)
        for pair in zip(original.both,reread.both) {
            let (before,after) = pair
            guard before.bone.key == after.bone.key && before.bone.name == after.bone.name &&
                  before.bone.parent == after.bone.parent else { throw Issue("Liên kết xương đã thay đổi.") }
            for i in 0..<10 {
                let expected = edits[i] ?? before.values[i]
                guard expected.bitPattern == after.values[i].bitPattern else {
                    throw Issue("Không đối chiếu được " + BodyLayout.titles[i] + " của " + before.title)
                }
            }
        }
        var lines = ["AIM R8 · Nam và Nữ"]
        if profile.linkR8 == true { lines.append("bone_Left_Weapon → bone_Head · Cha bone_Spine1") }
        if slots.isEmpty { lines.append("Giữ nguyên dữ liệu điểm gắn trong tệp.") }
        else {
            lines.append("Đã kiểm tra \(slots.count) thông số trên mỗi nhân vật.")
            for i in slots {
                let male = BodyLayout.display(reread.male.values[i])
                let female = BodyLayout.display(reread.female.values[i])
                lines.append(BodyLayout.titles[i]+"  "+(male == female ? male : "Nam "+male+" · Nữ "+female))
            }
        }
        return try makeResult(output,name:name,original:source,summary:lines.joined(separator:"\n"),changes:rows)
    }
    static func valid(_ values:[Float], count:Int) -> Bool {
        values.count == count && values.allSatisfy { $0.isFinite && abs($0) <= 10 }
    }
    struct Issue: LocalizedError {
        let message: String
        var errorDescription: String? { message }
        init(_ value: String) { message = value }
    }
    static func makeResult(_ data:Data, name:String, original:Data, summary:String,
                           changes:[PatchChangeRow] = []) throws -> PatchResult {
        guard data.count == original.count, let model = BodyLayout.match(data),
              Set(model.bones.map { $0.rig }).count == 2 else {
            throw Issue("Không kiểm tra được hai bộ xương sau khi ghi. Chưa xuất tệp.")
        }
        let count = zip(data, original).reduce(0) { n,pair in n + (pair.0 == pair.1 ? 0 : 1) }
        return PatchResult(outputData:data, fileName:name, changedBytesCount:count, changes:changes, summary:summary)
    }

    static func exchange(_ profile:CustomAvatarProfile, to source:Data, name:String) throws -> PatchResult {
        let swapped = NameExchange.exchange(source,name:name)
        guard NameExchange.verified(source,swapped) else {
            throw Issue("Không thể kiểm tra hai chiều tên cổ và hông.")
        }
        let axes = profile.editedPositionAxes ?? []
        guard !axes.isEmpty else { return swapped }
        guard profile.safeToImport, let layout = BodyLayout.match(swapped.outputData) else {
            throw Issue("Không đọc được hai bộ xương.")
        }
        let heads = layout.bones.filter { $0.key == 2183231598 }
        guard heads.count == 2, Set(heads.map { $0.rig }).count == 2 else {
            throw Issue("Không tìm thấy đủ xương đầu của Nam và Nữ.")
        }
        var bytes = swapped.outputData
        let values = profile.activeTransform
        var rows = swapped.changes
        var lines = [swapped.summary,"Đã đồng bộ vị trí đầu cho Nam và Nữ"]
        for i in axes {
            for head in heads {
                let address = head.offset + 4*i
                let old = UnityFSEngine.readFloat32(bytes,at:address)
                UnityFSEngine.writeFloat32(values[i],into:&bytes,at:address)
                guard UnityFSEngine.readFloat32(bytes,at:address).bitPattern == values[i].bitPattern else {
                    throw Issue("Không thể xác nhận vị trí đã ghi.")
                }
                let sex = head.rig == "BaseBoneMale_Mesh" ? "Nam" : "Nữ"
                rows.append(PatchChangeRow(field:sex+" · "+BodyLayout.titles[i],
                    beforeVal:BodyLayout.display(old),afterVal:BodyLayout.display(values[i])))
            }
            lines.append(BodyLayout.titles[i]+"  "+BodyLayout.display(values[i]))
        }
        return try makeResult(bytes,name:name,original:source,summary:lines.joined(separator:"\n"),changes:rows)
    }
}
