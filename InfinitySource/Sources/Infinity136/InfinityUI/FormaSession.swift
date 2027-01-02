import SwiftUI
import JavaScriptCore
import UniformTypeIdentifiers

struct FormaOutput: Identifiable {
    let id = UUID()
    let name: String
    let bytes: Data
    let isModel: Bool
    var headReadback: String = ""
    var editable: Data? = nil
    var localOnly = false
}

struct FormaRow: Decodable, Identifiable {
    let id, label, unit: String
    let v, lo, hi, step: Double
    let mixed, locked: Bool
}
struct FormaSwitch: Decodable, Identifiable {
    let id: String
    let on: Bool
}
struct AimPillar: Decodable, Identifiable {
    let id: String
    let left, right: Double
    var name: String { id == "pole" ? "Tay cột" : "Vai cột" }
}
struct FormaValues: Decodable {
    struct RigValues: Decodable {
        let group, position: [Float]
        let dimensions: [String:Float]
    }
    let avatarByRig: [String:RigValues]?
    let g, tab, side, filename: String
    let linked, undo, redo, extra, both, canAux, hidden, visible, rawOnly, hasHands: Bool
    let dirty, headMode: Int
    let headConflict, headSpecial, canMesh, meshEnabled: Bool
    let available: [String]
    let rows: [FormaRow]
    let toggles: [FormaSwitch]
    let pillars: [AimPillar]
    let avatarColumns: [String:Int]
    let avatarDimensions: [String:Float]
    let avatarHeadPosition: [Float]?
    let avatarGroupPosition: [Float]?
    let fileChecks: [String]?
    let skin: [String:String]?
}
struct FormaFrame: Decodable {
    struct Shape: Decodable {
        let p, n, i, vertices, count: Int
        let lines: Bool
    }
    struct Part: Decodable {
        let id, geo, color: Int
        let part, side: String
        let lit: Bool
        let m: [Float]
    }
    let spread: Bool
    let pieces: [Part]
    let desc: [Shape]
    let center: [Float]
    let width, height: Double
}
private struct FormaResult: Decodable {
    let state: FormaValues?
    let frame: FormaFrame?
    let data, doc, text, failure: String?
    let sampleRows: [[String]]?
}
private struct FormaIssue: LocalizedError {
    let message: String
    init(_ message: String) { self.message = message }
    var errorDescription: String? { message }
}

enum FormaMesh {
    static func binary(_ gender: String) throws -> Data {
        guard let url = Bundle.main.url(forResource: "Forma" + gender, withExtension: "bin") else {
            throw FormaIssue("Thiếu mô hình \(gender) trong gói ứng dụng.")
        }
        return try Data(contentsOf: url, options: .mappedIfSafe)
    }
    static func build(_ doc: String, gender: String) throws -> Data {
        var json = Data(doc.utf8)
        while json.count % 4 != 0 { json.append(0x20) }
        let mesh = try binary(gender)
        var out = Data()
        func word(_ value: Int) {
            var le = UInt32(value).littleEndian
            withUnsafeBytes(of: &le) { out.append(contentsOf: $0) }
        }
        word(0x46546C67)
        word(2)
        word(28 + json.count + mesh.count)
        word(json.count)
        word(0x4E4F534A)
        out.append(json)
        word(mesh.count)
        word(0x004E4942)
        out.append(mesh)
        return out
    }
    static func settings(_ bytes: Data) throws -> [String: Any] {
        func word(_ offset: Int) -> Int { Int(UnityFSEngine.readU32LE(bytes, offset)) }
        let end = 20 + word(12)
        guard bytes.count >= 20, word(0) == 0x46546C67, word(4) == 2, word(8) == bytes.count,
              word(16) == 0x4E4F534A, end <= bytes.count, end <= 8_388_608,
              let doc = try JSONSerialization.jsonObject(with: bytes.subdata(in: 20..<end)) as? [String: Any],
              let nodes = doc["nodes"] as? [[String: Any]],
              let scenes = doc["scenes"] as? [[String: Any]] else {
            throw FormaIssue("Tệp GLB không hợp lệ.")
        }
        let index = doc["scene"] as? Int ?? 0
        guard scenes.indices.contains(index), let roots = scenes[index]["nodes"] as? [Int] else {
            throw FormaIssue("Thiếu cảnh 3D.")
        }
        for i in roots where nodes.indices.contains(i) {
            if let extras = nodes[i]["extras"] as? [String: Any],
               let settings = extras["forma"] as? [String: Any] { return settings }
        }
        throw FormaIssue("Chỉ mở được GLB có thông số xuất từ Forma.")
    }
}

@MainActor
final class FormaSession: ObservableObject {
    @Published var output: FormaOutput?
    @Published var notice: String?
    @Published var pending: FormaOutput?
    @Published private(set) var state: FormaValues?
    private(set) var frame: FormaFrame?
    private(set) var source: Data?
    private(set) var importedOriginal: Data?
    private(set) var sourceDigest:String?
    private(set) var r8Pair:AvatarNumbers.Pair?
    @Published private(set) var externalReady = false
    @Published var opened = 0
    private(set) var editRevision = 0
    @Published var openModel = 0
    @Published private(set) var modelName = ""
    private var dragContext: JSContext?
    func dragPatch(_ bytes:Data, name:String, values:[Float],action:String = "dragLocal") throws -> PatchResult {
        guard AvatarNumbers.valid(values,count:4), values[3] > 0, bytes.count <= 32 * 1024 * 1024,
              BodyLayout.match(bytes) != nil else { throw FormaIssue("Tệp hoặc thông số AIM Drag không hợp lệ.") }
        let payload: [String:Any] = ["action":action,"data":bytes.base64EncodedString(),"x":Double(values[0]),"y":Double(values[1]),
                                     "z":Double(values[2]),"s":Double(values[3])]
        let (output,report) = try rigOperation(payload)
        return try AvatarNumbers.makeResult(output,name:name,original:bytes,summary:report)
    }
    private func rigOperation(_ payload:[String:Any]) throws -> (Data,String) {
        if dragContext == nil {
            guard let js = JSContext(), let url = Bundle.main.url(forResource:"AimDrag",withExtension:"js") else {
                throw FormaIssue("Thiếu bộ xử lý khung xương.")
            }
            js.evaluateScript(try String(contentsOf:url,encoding:.utf8))
            guard js.exception == nil else { throw FormaIssue("iOS không khởi tạo được bộ xử lý khung xương.") }
            dragContext = js
        }
        let input = String(decoding:try JSONSerialization.data(withJSONObject:payload),as:UTF8.self)
        guard let api = dragContext?.objectForKeyedSubscript("InfinityDrag"),
              let answer = api.invokeMethod("apply",withArguments:[input]),
              let result = answer.toString() else { throw FormaIssue("Không nhận được dữ liệu khung xương.") }
        let reply = try JSONDecoder().decode(FormaResult.self,from:Data(result.utf8))
        if let message = reply.failure { throw FormaIssue(message) }
        guard let raw = reply.data, let output = Data(base64Encoded:raw), let report = reply.text else {
            throw FormaIssue("Không đọc được kết quả khung xương.")
        }
        return (output,report)
    }
    func restoreBodyCopy() {
        do {
            guard let original = source, let reference = BundledInfo.original else {
                throw FormaIssue("Thiếu tệp nguồn hoặc mẫu khôi phục.")
            }
            let (data,report) = try rigOperation(["action":"repairBody","data":original.base64EncodedString(),
                                                 "reference":reference.base64EncodedString()])
            guard original.count == data.count, BodyLayout.match(data) != nil else {
                throw FormaIssue("Khung sau khôi phục không hợp lệ.")
            }
            guard data != original else {
                notice = "Khung Nam và Nữ của tệp đã nạp đã khớp mẫu gốc. Nếu nhân vật bị lệch, hãy kiểm tra lại mã của bản đã xuất."
                return
            }
            for sex in ["M","F"] { _ = try snapshot(data,sex:sex) }
            let details = try audit(data,preserveHead:false)
            output = FormaOutput(name:state?.filename ?? "assetindexer",bytes:data,isModel:false,
                                 headReadback:report + "\n" + details,localOnly:true)
        } catch { notice = error.localizedDescription }
    }

    func exportBodyOnly(_ profile:CustomAvatarProfile, mesh:Bool) {
        do {
            guard let source else { throw FormaIssue("Hãy nạp tệp trước.") }
            let answer = try call(profile.bodyRequest)
            guard let raw = answer.data, let logical = Data(base64Encoded:raw) else {
                throw FormaIssue("Không đọc được bản chỉnh cơ thể.")
            }
            let result = mesh ? try surfaceOutput(logical) : nil
            let data = result?.bytes ?? logical
            guard data != source else {
                notice = "Tệp chưa thay đổi. Hãy chỉnh tư thế, kích thước hoặc cột."
                return
            }
            let summary = (result?.report ?? "Bản Xương") + "\n" + (try audit(data,preserveHead:false))
            output = FormaOutput(name:state?.filename ?? "assetindexer",bytes:data,isModel:false,
                                 headReadback:summary,editable:data == logical ? nil : logical,localOnly:true)
        } catch { notice = error.localizedDescription }
    }
    func alignHead(_ patch:PatchResult,key:Int,label:String = "AIM Drag") throws -> PatchResult {
        let reply = try call(["op":"alignExtra","hash":key,"data":patch.outputData.base64EncodedString()])
        guard let raw = reply.data, let final = Data(base64Encoded:raw), let original = source else {
            throw FormaIssue("Không đọc lại được liên kết đầu phụ.")
        }
        let aligned = final == patch.outputData ? "" : "\nĐã đồng bộ điểm gắn phụ với đầu."
        var summary = patch.summary
        var changes = patch.changes
        if !aligned.isEmpty, key == 3097930275 {
            let pair = try AvatarNumbers.resolveR8(final)
            summary = label + " · Giá trị cuối tệp"
            changes = []
            for slot in pair.both {
                guard slot.bone.parent == 2753558450, slot.bone.name == "bone_Head" else {
                    throw FormaIssue("Điểm gắn không còn nối với thân trên.")
                }
                let before = slot.title == pair.male.title ? r8Pair?.male : r8Pair?.female
                summary += "\n" + slot.title + " · XYZ " + slot.values.prefix(3).map { BodyLayout.display($0) }.joined(separator:"  ")
                for i in slot.values.indices {
                    changes.append(PatchChangeRow(field:slot.title+" · "+BodyLayout.titles[i],
                      beforeVal:before.map { BodyLayout.display($0.values[i]) } ?? "—",afterVal:BodyLayout.display(slot.values[i])))
                }
            }
        }
        return try AvatarNumbers.makeResult(final,name:patch.fileName,original:original,
            summary:summary + aligned, changes:changes)
    }
    private var engine: JSContext?
    private var started = false

    private func call(_ request: [String: Any]) throws -> FormaResult {
        if engine == nil {
            guard let ctx = JSContext(),
                  let url = Bundle.main.url(forResource: "FormaCore", withExtension: "js") else {
                throw FormaIssue("Thiếu bộ xử lý FormaCore trong ứng dụng.")
            }
            ctx.evaluateScript(try String(contentsOf: url, encoding: .utf8))
            if let problem = ctx.exception { throw FormaIssue(problem.toString() ?? "Không thể khởi tạo Forma.") }
            engine = ctx
        }
        let bytes = try JSONSerialization.data(withJSONObject: request)
        let input = String(decoding: bytes, as: UTF8.self)
        guard let ctx = engine, let api = ctx.objectForKeyedSubscript("FormaNative"),
              let output = api.invokeMethod("run", withArguments: [input]), !output.isUndefined,
              let json = output.toString() else { throw FormaIssue("Không thể đọc dữ liệu trả về từ Forma.") }
        let result = try JSONDecoder().decode(FormaResult.self, from: Data(json.utf8))
        if let reason = result.failure { throw FormaIssue(reason) }
        if let values = result.state, let next = result.frame {
            editRevision &+= 1
            frame = next
            state = values
        }
        return result
    }

    func applyBodyDraft(_ profile:CustomAvatarProfile) throws {
        guard source != nil, !profile.explicitDimensions.isEmpty || profile.hasExplicitPose else { return }
        let body = profile.preset.needsExternalAsset && !externalReady ? profile.dimensionsOnly : profile
        guard !body.explicitDimensions.isEmpty || body.hasExplicitPose else {return}
        var request = body.bodyRequest
        request["op"] = "applyBodyDraft"
        request.removeValue(forKey:"columns")
        _ = try call(request)
    }
    func send(_ operation: String, _ key: String = "", _ value: Double = 0, _ side: String = "") {
        do { _ = try call(["op": operation, "k": key, "n": value, "side": side]) }
        catch { notice = error.localizedDescription }
    }
    func start(_ data: Data?, name: String) {
        guard !started else { return }
        started = true
        if let data = data { open(data, name: name) } else { send("init") }
    }
    func open(_ data: Data, name: String) {
        started = true
        guard !data.isEmpty, data.count <= 32 * 1024 * 1024 else {
            notice = "Chọn tệp khác 0 byte và tối đa 32 MB."
            if state == nil { send("init") }
            return
        }
        let isModel = data.starts(with: Data("glTF".utf8))
        if (state?.dirty ?? 0) > 0 {
            pending = FormaOutput(name: name, bytes: data, isModel: isModel)
            return
        }
        load(data, name: name, keep: false)
    }
    func importReviewed(_ item:ImportCandidate,keep:Bool,fromPicker:Bool = false) -> Bool {
        let assetVersion = opened, modelVersion = openModel
        load(item.working,name:item.name,keep:keep)
        if !item.isModel && opened != assetVersion {
            externalReady = fromPicker
            importedOriginal = item.bytes
            sourceDigest = item.digest
        }
        return item.isModel ? modelVersion != openModel : assetVersion != opened
    }
    func adopt(_ data: Data, name: String, userSelected: Bool = false) {
        let previous = opened
        load(data,name:name,keep:false)
        if previous != opened { externalReady = userSelected }
    }
    func resolve(_ file: FormaOutput, keep: Bool) {
        pending = nil
        load(file.bytes, name: file.name, keep: keep)
    }
    private func load(_ data: Data, name: String, keep: Bool) {
        do {
            if data.starts(with: Data("glTF".utf8)) {
                _ = try call(["op": "import", "config": try FormaMesh.settings(data)])
                modelName = (name as NSString).lastPathComponent
                openModel += 1
            } else {
                _ = try call(["op": "load", "name": (name as NSString).lastPathComponent,
                              "data": data.base64EncodedString(), "keep": keep])
                modelName = ""
                source = data
                importedOriginal = data
                externalReady = false
                r8Pair = try? AvatarNumbers.resolveR8(data)
                sourceDigest = AvatarVault.hash(data)
                opened += 1
            }
        } catch {
            notice = error.localizedDescription
            if state == nil { send("init") }
        }
    }
    func floatReport(_ scope: String) -> String {
        do { return try call(["op": "floatReport", "k": scope]).text ?? "" }
        catch { return error.localizedDescription }
    }
    func asset(logical:Bool = false) throws -> Data {
        let answer = try call(["op":"export","logical":logical])
        guard let b64 = answer.data, let bytes = Data(base64Encoded: b64) else {
            throw FormaIssue("Không thể xuất assetindexer.")
        }
        return bytes
    }
    func prepareAvatar(_ draft: CustomAvatarProfile, keep: Bool) throws -> (data: Data, report: String, rows: [PatchChangeRow]) {
        var message = draft.avatarRequest
        message["keep"] = keep
        let answer = try call(message)
        guard let text = answer.data, let data = Data(base64Encoded:text) else {
            throw FormaIssue("Không thể chuẩn bị dữ liệu Avatar.")
        }
        guard draft.sampleKey != nil else { return (data,"",[]) }
        guard let rows = answer.sampleRows, rows.allSatisfy({ $0.count == 3 }), let report = answer.text else {
            throw FormaIssue("Chưa xác minh được dữ liệu mẫu. Hãy kiểm tra FormaCore trong bản dựng.")
        }
        let changes = rows.map { PatchChangeRow(field:$0[0],beforeVal:$0[1],afterVal:$0[2]) }
        return (data,report,changes)
    }

    func snapshot(_ data:Data, sex:String) throws -> FormaFrame {
        let response = try call(["op":"snapshot","sex":sex,"data":data.base64EncodedString()])
        guard let frame = response.frame else { throw FormaIssue("Không đọc được mô hình trong tệp.") }
        return frame
    }
    func surfaceOutput(_ logical: Data) throws -> (bytes: Data, report: String) {
        let response = try call(["op":"surface","data":logical.base64EncodedString()])
        guard let raw = response.data, let output = Data(base64Encoded:raw),
              output.count == logical.count, let report = response.text else {
            throw FormaIssue("Bản lưới không hợp lệ.")
        }
        return (output, report)
    }

    func exportSurface(allowUnchanged:Bool = false) {
        do {
            let logical = try asset(logical:true)
            let baked = try surfaceOutput(logical)
            if allowUnchanged && baked.bytes == logical {
                output = FormaOutput(name:state?.filename ?? "assetindexer",bytes:logical,isModel:false,
                    headReadback:(logical == source ? "Tệp chưa đổi. Thu phóng khung xem chỉ đổi camera.\n" : "Đã giữ tư thế trên khung xương. Không cần chuyển thêm tỉ lệ sang lưới.\n") + (try audit(logical,preserveHead:false)))
                return
            }
            guard baked.bytes != logical else {
                notice = "Chưa có thay đổi để chuyển sang lưới. Chỉnh kích cỡ hoặc tư thế trước. Thu phóng khung xem không thay đổi tệp."
                return
            }
            let report = try audit(baked.bytes, preserveHead:false)
            output = FormaOutput(name:state?.filename ?? "assetindexer", bytes:baked.bytes, isModel:false,
                headReadback:"Bản lưới · Đã đối chiếu ma trận\n" + baked.report + "\nThông số đọc lại từ bản xuất\n" + report,editable:logical)
        } catch { notice = error.localizedDescription }
    }
    func audit(_ bytes: Data, preserveHead: Bool) throws -> String {
        let request: [String: Any] = ["op":"audit", "data":bytes.base64EncodedString(), "keep": preserveHead]
        guard let report = try call(request).text else { throw FormaIssue("Không đọc lại được phần đầu.") }
        return report
    }
    func compare(_ input: Data, normalized:Bool = false) {
        do {
            let expected = try asset()
            let normalizedNote = normalized ? " Đã giải nén tệp trước khi so sánh." : ""
            if expected == input { notice = "Khớp hoàn toàn \(expected.count) byte." + normalizedNote }
            else if input.count != expected.count {
                notice = "Khác kích thước. Tệp đã chọn có \(input.count) byte, bản xuất có \(expected.count) byte." + normalizedNote
            } else {
                var count = 0
                for i in expected.indices where expected[i] != input[i] {
                    count += 1
                }
                notice = "Khác \(count) byte." + normalizedNote
            }
        } catch { notice = error.localizedDescription }
    }
    func exportFile(model: Bool) {
        guard let values = state else { return }
        do {
            if model {
                guard let doc = try call(["op": "glb"]).doc else { throw FormaIssue("Không thể tạo mô hình.") }
                let name = values.g == "M" ? "Infinity-Nam.glb" : "Infinity-Nu.glb"
                let data = try FormaMesh.build(doc, gender: values.g)
                _ = try FormaMesh.settings(data)
                output = FormaOutput(name: name, bytes: data, isModel: true)
            } else {
                let bytes = try asset(logical:true)
                let report = try audit(bytes, preserveHead: false)
                output = FormaOutput(name: values.filename, bytes: bytes, isModel: false, headReadback:report)
            }
        } catch { notice = error.localizedDescription }
    }
}

struct FormaExportSheet: View {
    let file: FormaOutput
    @ObservedObject var store: StorageManager
    let source: Data?
    let sourceName: String
    let useAvatar: () -> Void
    @Environment(\.dismiss) private var dismiss
    @State private var exporting = false
    @State private var notice = ""
    @State private var shared: URL?
    @State private var sample:FileSample?
    @State private var customName = ""
    private var chosenName: String {
        let trimmed = customName.trimmingCharacters(in: .whitespacesAndNewlines)
        if trimmed.isEmpty || trimmed == "." || trimmed == ".." { return file.name }
        let leaf = String(trimmed.prefix(160)).replacingOccurrences(of: "/", with: "_")
        return file.isModel && !leaf.lowercased().hasSuffix(".glb") ? leaf + ".glb" : leaf
    }

    var body: some View {
        NavigationView {
            List {
                Section(header: Text(file.isModel ? "Mô hình 3D" : "Bản sao assetindexer")) {
                    TextField("Tên bản xuất", text: $customName)
                        .autocapitalization(.none).disableAutocorrection(true)
                    Text("\(file.bytes.count) byte").font(.caption.monospaced()).foregroundColor(.secondary)
                    if !file.isModel {
                        Text("Mã bản xuất · " + String(AvatarVault.hash(file.bytes).prefix(12)))
                            .font(.caption.monospaced()).textSelection(.enabled)
                        if file.bytes == source {
                            Label("Giống hệt tệp nguồn",systemImage:"equal.circle").foregroundColor(.orange)
                        }
                    }
                }
                if !DeviceAccess.shared.canDownload { LockHint(text:"Admin đã khóa tải tệp hoặc bạn đã dùng hết lượt.") }
                Section {
                    Button {sample=FileSample(name:chosenName,bytes:file.bytes)} label:{
                        Label("Xem và chia sẻ tệp đã tạo",systemImage:"doc.text.magnifyingglass")
                    }
                }
                Section("Thư viện Infinity") {
                    LibrarySave(label:"Lưu tệp đã tạo",bytes:file.bytes,name:chosenName,source:file.isModel ? nil : source,originalName:sourceName)
                    OriginalSave(size:source?.count ?? 46192)
                }
                Section {
                    AccessExportButton { exporting = true } label: {
                        Label("Lưu vào Tệp trên iPhone", systemImage: "square.and.arrow.down")
                    }
                    AccessExportButton {
                        do {
                            let saved = try store.saveNewCopy(data: file.bytes, fileName: chosenName)
                            notice = "Đã lưu vào bản sao trong app\n" + saved.lastPathComponent
                        } catch { notice = error.localizedDescription }
                    } label: { Label("Lưu bản sao trong app", systemImage: "folder.badge.plus") }
                    AccessExportButton {
                        do { shared = try store.createTempShareURL(data: file.bytes, fileName: chosenName) }
                        catch { notice = error.localizedDescription }
                    } label: { Label("Chia sẻ", systemImage: "square.and.arrow.up") }
                    if !file.isModel {
                        Button { dismiss(); useAvatar() } label: {
                            Label(file.editable == nil ? "Dùng làm nguồn mới" : "Chỉnh tiếp bằng bản Xương", systemImage: "person.crop.square")
                        }
                    }
                }
                if let logical = file.editable, !file.isModel {
                    Section("Bản Xương để chỉnh tiếp") {
                        LibrarySave(label:"Lưu thêm bản Xương",bytes:logical,
                                    name:chosenName + ".bones",source:source,originalName:sourceName)
                        Text("Bản Lưới chứa các ma trận đã ghi. Bản Xương giữ các giá trị của thanh chỉnh.").font(.caption)
                    }
                }
                if !file.isModel && !file.localOnly && DeviceAccess.shared.allows("target") { DestinationExport(file:file) }
                if !file.headReadback.isEmpty {
                    Section(header: Text(file.localOnly ? "Kết quả Avatar" : "Kiểm tra đầu, cổ, thân và cột")) {
                        Text(file.headReadback).font(.system(.caption, design:.monospaced))
                            .textSelection(.enabled).fixedSize(horizontal:false,vertical:true)
                        if !file.localOnly { Text("Các số theo trục cục bộ. Tỉ lệ đã chuyển sang ma trận có thể khác số trên thanh chỉnh.").font(.caption).foregroundColor(.secondary) }
                    }
                }
                if !notice.isEmpty { Text(notice).font(.footnote).foregroundColor(.accentColor) }
            }
            .onAppear { if customName.isEmpty { customName = file.name } }
            .navigationTitle("Xuất tệp")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Đóng") { dismiss() } } }
        }
        .navigationViewStyle(.stack)
        .tint(.accentColor)
        .sheet(item:$sample){InspectCopy(sample:$0).environmentObject(store)}
        .fileExporter(isPresented: $exporting, document: BinaryExportDocument(data: file.bytes),
                      contentType: .data, defaultFilename: chosenName) { result in
            switch result {
            case .success(let url): notice = "Đã lưu " + url.lastPathComponent
            case .failure(let failure): notice = failure.localizedDescription
            }
        }
        .sheet(isPresented: Binding(get: { shared != nil }, set: { if !$0 { shared = nil } })) {
            if let url = shared { ActivityShareSheet(items: [url]) }
        }
    }
}

struct RestoreBodyPrompt: ViewModifier {
    @ObservedObject var session: FormaSession
    @Binding var presented: Bool
    func body(content: Content) -> some View {
        content.confirmationDialog("Khôi phục toàn bộ khung Nam và Nữ?",isPresented:$presented,titleVisibility:.visible) {
            Button("Tạo bản khôi phục") { DeviceAccess.shared.create(["body"],session:session) { session.restoreBodyCopy() } }
            Button("Hủy",role:.cancel) {}
        } message: {
            Text("Bản sao lấy lại tên, liên kết, tư thế, kích thước và ma trận theo mẫu gốc, gồm cả các điểm gắn. Tệp đang mở và bản nháp vẫn giữ nguyên.")
        }
    }
}
