import Foundation

/// Each candidate owns the exact bytes returned by the provider, before editor changes.
struct ImportCandidate: Identifiable {
    let id = UUID()
    let bytes:Data
    let working:Data
    let name:String
    let location:String
    let detail:String
    let digest:String
    let isModel:Bool
    var headRows:[[Float]]? = nil
    var isFactory:Bool { BundledInfo.known(digest) }

    init(_ bytes:Data,name:String,location:String) throws {
        guard !bytes.isEmpty,bytes.count <= 32*1024*1024 else {
            throw AssetRead.Failure(problem:"Chỉ nhận tệp từ 1 byte đến 32 MiB.")
        }
        self.bytes = bytes
        self.name = (name as NSString).lastPathComponent
        self.location = location
        isModel = bytes.starts(with:Data("glTF".utf8))
        if !isModel && !bytes.starts(with:Data("UnityFS\0".utf8)) && AvatarHeadReport.recognizes(bytes,name:name) {
            working = bytes
            let report = try AvatarHeadReport.parse(bytes)
            headRows = report.rows
            detail = report.single ? "AIMHEAD • 10 Float32 • Điểm gắn chung cho Nam và Nữ" : "AIMHEAD • 20 Float32 • Điểm gắn riêng cho Nam và Nữ"
        } else if isModel {
            working = bytes
            let profile = try FormaMesh.settings(bytes)
            guard let version = profile["version"] as? Int,(1...3).contains(version),
                  let sex = profile["sex"] as? String, ["M","F"].contains(sex),
                  profile["values"] is [String:Any] else {
                throw AssetRead.Failure(problem:"GLB thiếu thông số của Infinity hoặc Forma.")
            }
            detail = "GLB • " + (sex == "M" ? "Nam" : "Nữ") + " • Cấu hình 3D"
        } else {
            guard bytes.starts(with:Data("UnityFS\0".utf8)) else {
                throw AssetRead.Failure(problem:"Cần assetindexer UnityFS, CSV AIMHEAD, GLB của Infinity hoặc ZIP.")
            }
            working = try AvatarBundle.working(bytes)
            guard let layout = BodyLayout.match(working), Set(layout.bones.map { $0.rig }).count == 2 else {
                throw AssetRead.Failure(problem:"Không đọc được đủ hai bộ xương. Hãy kiểm tra phiên bản hoặc dạng nén UnityFS.")
            }
            detail = "UnityFS • Nam + Nữ • \(layout.bones.count) xương • AIMHEAD" + ((try? AvatarNumbers.resolveR8(working)) == nil ? "" : " • R8") + (working == bytes ? "" : " • Xuất bản giải nén")
        }
        digest = AvatarVault.hash(bytes)
    }
}

struct ImportBatch: Identifiable {
    let id = UUID()
    private(set) var items:[ImportCandidate] = []
    private(set) var problems:[String] = []
    private var total = 0
    private static let limit = 64 * 1024 * 1024

    private mutating func add(_ bytes:Data,name:String,location:String) {
        guard items.count < 64, bytes.count <= Self.limit-total else {
            if problems.last != "Đã đạt giới hạn 64 mẫu hoặc 64 MiB. Hãy chia nhỏ lần nhập." {
                problems.append("Đã đạt giới hạn 64 mẫu hoặc 64 MiB. Hãy chia nhỏ lần nhập.")
            }
            return
        }
        do {
            let item = try ImportCandidate(bytes,name:name,location:location)
            if item.working != bytes && item.working.count > Self.limit-total-bytes.count {
                throw AssetRead.Failure(problem:"Tổng dung lượng sau giải nén vượt 64 MiB.")
            }
            items.append(item)
            total += bytes.count + (item.working == bytes ? 0 : item.working.count)
        } catch { problems.append(location+" • "+error.localizedDescription) }
    }
    mutating func include(_ bytes:Data,name:String) {
        if bytes.starts(with:Data([0x50,0x4b,0x03,0x04])) {
            do {
                guard bytes.count <= 16*1024*1024 else { throw AssetRead.Failure(problem:"ZIP vượt 16 MiB.") }
                let records = try InfinityInput.avatarCandidates(bytes)
                guard !records.isEmpty else { throw AssetRead.Failure(problem:"ZIP không chứa mẫu Infinity phù hợp.") }
                for entry in records {
                    add(entry.content,name:entry.path,location:name+" / "+entry.path)
                }
            } catch { problems.append(name+" • "+error.localizedDescription) }
        } else {
            add(bytes,name:name,location:name)
        }
    }
    mutating func restrictToAssets() {
        items.removeAll { $0.isModel || $0.headRows != nil }
        if items.isEmpty {
            problems.insert("Hãy chọn assetindexer UnityFS hoặc ZIP có hai bộ khung Nam và Nữ.",at:0)
        }
    }
    // Called with the directory's security scope alive. Never recurse or follow
    // a symlink from the chosen folder. Files are identified by their contents.
    static func readFolder(_ folder: URL) -> ImportBatch {
        var result = ImportBatch()
        do {
            let keys: Set<URLResourceKey> = [.isRegularFileKey,.isSymbolicLinkKey,.isDirectoryKey]
            let entries = try FileManager.default.contentsOfDirectory(at:folder,
                includingPropertiesForKeys:Array(keys),options:[.skipsHiddenFiles])
            var candidates: [URL] = []
            for entry in entries {
                try Task.checkCancellation()
                let info = try entry.resourceValues(forKeys:keys)
                guard info.isSymbolicLink == false, info.isDirectory != true,
                      info.isRegularFile == true else { continue }
                candidates.append(entry)
                if candidates.count > 12 {
                    throw AssetRead.Failure(problem:"Thư mục có hơn 12 tệp. Chọn một thư mục nhỏ hơn hoặc nạp từng tệp.")
                }
            }
            guard !candidates.isEmpty else {
                throw AssetRead.Failure(problem:"Không có tệp ở cấp này. Hãy chọn thư mục trực tiếp chứa assetindexer.")
            }
            return read(candidates.sorted { $0.lastPathComponent < $1.lastPathComponent })
        } catch { result.problems.append(error.localizedDescription) }
        return result
    }
    static func read(_ urls:[URL]) -> ImportBatch {
        var batch = ImportBatch()
        if urls.count > 12 {
            batch.problems.append("Bạn đã chọn \(urls.count) tệp. Hãy chọn tối đa 12 tệp mỗi lượt.")
            return batch
        }
        for url in urls {
            if Task.isCancelled { break }
            do {
                let data = try AssetRead.read(url)
                batch.include(data,name:url.lastPathComponent)
            } catch { batch.problems.append(url.lastPathComponent+" • "+error.localizedDescription) }
        }
        return batch
    }
}


// Matching is by rig, identifiers and field name. CSV file offsets may be blank.
enum AvatarHeadReport {
    static func recognizes(_ bytes:Data,name:String) -> Bool {
        if name.lowercased().hasSuffix(".csv") { return true }
        guard bytes.count <= 512*1024 else { return false }
        let header = String(decoding:bytes.prefix(2048),as:UTF8.self).prefix { !$0.isNewline }
        return header.contains("Float32 B") && header.contains("Bộ khung") && header.contains("Mã xương")
    }
    static func read(_ bytes:Data) throws -> [[Float]] { try parse(bytes).rows }
    static func parse(_ bytes:Data) throws -> (rows:[[Float]],single:Bool) {
        let invalid = AssetRead.Failure(problem:"Cần CSV Infinity-Bones có đủ 10 trường Float32 B cho một hoặc cả hai bộ khung.")
        guard bytes.count <= 512*1024, let text = String(data:bytes,encoding:.utf8) else { throw invalid }
        let lines = text.drop(while:{ $0 == "\u{feff}" }).split(whereSeparator:{ $0.isNewline })
        guard lines.count == 11 || lines.count == 21 else { throw invalid }
        func row(_ line:Substring) throws -> [String] {
            guard line.utf8.count < 8192 else { throw invalid }
            return try line.split(separator:",",omittingEmptySubsequences:false).map { cell in
                var v = cell.trimmingCharacters(in:.whitespaces)
                if v.hasPrefix("\"") && v.hasSuffix("\"") && v.count >= 2 { v = String(v.dropFirst().dropLast()) }
                guard !v.contains("\"") else { throw invalid }
                return v
            }
        }
        let columns = try row(lines[0])
        guard Set(columns).count == columns.count else { throw invalid }
        let index = Dictionary(uniqueKeysWithValues:columns.enumerated().map { ($1,$0) })
        let rigs = ["BaseBoneMale_Mesh","BaseBoneFemale_Mesh"]
        var table = Array(repeating:[String:Float](),count:2)
        for line in lines.dropFirst() {
            let cells = try row(line)
            guard cells.count == columns.count else { throw invalid }
            func value(_ key:String) -> String { index[key].map { cells[$0] } ?? "" }
            let field = value("Trường")
            guard let sex = rigs.firstIndex(of:value("Bộ khung")),
                  value("Nhân vật") == (sex == 0 ? "Nam" : "Nữ"),
                  value("Mã xương") == "-1197037021", value("Xương gốc A") == "bone_Left_Weapon",
                  value("Mã cha A") == "1892485702",value("Cha A") == "bone_LeftHand",
                  value("Xương sau sửa B") == "bone_Head",value("Cha B") == "bone_Spine1",
                  value("Mã cha B") == "-1541408846",
                  BodyLayout.labels.contains(field),table[sex][field] == nil,
                  let v = Float(value("Float32 B")), v.isFinite else { throw invalid }
            table[sex][field] = v
        }
        let populated = table.filter { !$0.isEmpty }
        guard populated.allSatisfy({ $0.count == BodyLayout.labels.count }) else { throw invalid }
        let single = populated.count == 1
        let result = (single ? [populated[0],populated[0]] : populated).map { values in
            BodyLayout.labels.compactMap { values[$0] }
        }
        guard AvatarNumbers.validHeadRows(result) else { throw invalid }
        return (result,single)
    }
}
