import Foundation
import JavaScriptCore
import SwiftUI

/// Compares the source to a screenshot. No setters or writes into the editor.
private struct AttachmentAudit {
    struct Schema: Decodable {
        let objects, fields, colliders: Int
        let names: [String]
    }
    struct Entry {
        let rig, name, parent: String
        let values: [Float]
    }

    static let reference: [Float] = [
        0.35400003, -0.0035150382, -0.0007629738,
        0.0063397544, 0.04125602, -0.03703474, 0.99844205,
        8.888, 8.888, 8.888
    ]
    let entries: [Entry]
    let schema: Schema?

    static func inspect(_ data: Data) -> Self {
        var rows = [Entry]()
        if let layout = BodyLayout.match(data) {
            for (rig, label) in [("BaseBoneMale_Mesh","Nam"), ("BaseBoneFemale_Mesh","Nữ")] {
                let bones = layout.bones.filter { $0.rig == rig }
                // Follow the stable ID even when two bones have the same name.
                guard let point = bones.first(where:{ $0.key == 3097930275 }) else { continue }
                let parent = bones.first { $0.key == point.parent }?.name ?? "—"
                let values = (0..<10).map { UnityFSEngine.readFloat32(data,at:point.offset + 4*$0) }
                rows.append(Entry(rig:label,name:point.name,parent:parent,values:values))
            }
        }
        return Self(entries:rows,schema:readSchema(data))
    }
    private static func readSchema(_ data: Data) -> Schema? {
        guard let file = Bundle.main.url(forResource:"AimDrag",withExtension:"js"),
              let script = try? String(contentsOf:file,encoding:.utf8),
              let context = JSContext() else { return nil }
        context.evaluateScript(script)
        guard context.exception == nil, let api = context.objectForKeyedSubscript("InfinityDrag"),
              let result = api.invokeMethod("auditTypes",withArguments:[data.base64EncodedString()]),
              result.isString, let text = result.toString() else { return nil }
        return try? JSONDecoder().decode(Schema.self,from:Data(text.utf8))
    }
}

@MainActor
struct AttachmentAuditCard: View {
    let source: Data
    @State private var expanded = false
    @State private var report: AttachmentAudit?
    @State private var index = 0

    var body: some View {
        DisclosureGroup(isExpanded:$expanded) {
            VStack(alignment:.leading,spacing:12) {
                Text("Chỉ đọc tệp đang mở. Cột ảnh là mẫu bạn cung cấp.").hint()
                if let report {
                    metadata(report.schema)
                    if report.entries.isEmpty {
                        Text("Không tìm thấy mã của điểm gắn tay trái trong hai khung.").hint()
                    } else {
                        if report.entries.count > 1 {
                            Picker("Nhân vật đối chiếu",selection:$index) {
                                ForEach(report.entries.indices,id:\.self) { i in
                                    Text(report.entries[i].rig).tag(i)
                                }
                            }.pickerStyle(.segmented)
                        }
                        if report.entries.indices.contains(index) { comparison(report.entries[index]) }
                    }
                    Text("Tỉ lệ 8.888 thuộc điểm gắn. Tăng tỉ lệ có thể làm to vật đi kèm. Không có cơ sở để dùng nó làm bán kính trúng đạn.").hint()
                } else { ProgressView("Đang đọc cấu trúc UnityFS…") }
            }.padding(.top,12)
        } label: {
            Label("Đối chiếu AIM Magic",systemImage:"doc.text.magnifyingglass")
        }
        .surface()
        .task(id:expanded) {
            guard expanded, report == nil else { return }
            let bytes = source
            let answer = await Task.detached(priority:.userInitiated) { AttachmentAudit.inspect(bytes) }.value
            if !Task.isCancelled { report = answer }
        }
    }
    @ViewBuilder private func metadata(_ schema: AttachmentAudit.Schema?) -> some View {
        if let schema {
            HStack {
                Text("\(schema.objects) đối tượng")
                Spacer()
                Text("\(schema.fields) trường")
            }.font(.caption.bold()).foregroundColor(.accentColor)
            Text("Thành phần va chạm 3D nhận diện được · \(schema.colliders)").font(.footnote)
            if schema.names.isEmpty {
                Text("Không thấy tên trường liên quan đến trúng đạn trong bảng kiểu đã đọc.").hint()
            } else {
                Text("Tên trường cần kiểm tra thêm").hint()
                Text(schema.names.joined(separator:", ")).font(.caption.monospaced()).textSelection(.enabled)
            }
        } else {
            Text("Không đọc được bảng kiểu của tệp này. Chỉ so sánh thông số xương.").hint()
        }
    }
    private func comparison(_ row: AttachmentAudit.Entry) -> some View {
        let ref = AttachmentAudit.reference
        let same = zip(row.values,ref).filter { $0.0.bitPattern == $0.1.bitPattern }.count
        return VStack(alignment:.leading,spacing:9) {
            Text(row.rig + " · " + String(same) + "/10 số trùng ảnh").font(.footnote.bold())
            Text("Tệp   " + row.name + "  /  " + row.parent).foregroundColor(.primary)
            Text("Ảnh   bone_Spine  /  bone_Spine1").foregroundColor(.accentColor)
            Divider()
            Grid(horizontalSpacing:8,verticalSpacing:9) {
                GridRow {
                    Text("Trường").gridColumnAlignment(.leading)
                    Text("Tệp").gridColumnAlignment(.trailing)
                    Text("Ảnh").gridColumnAlignment(.trailing)
                }.foregroundColor(.secondary)
                ForEach(ref.indices,id:\.self) { i in
                    GridRow {
                        Text(BodyLayout.titles[i])
                        Text(String(row.values[i]))
                        Text(String(ref[i])).foregroundColor(ref[i] == row.values[i] ? Color.secondary : Color.accentColor)
                    }
                }
            }.monospacedDigit().lineLimit(1).minimumScaleFactor(0.7)
        }.font(.caption).textSelection(.enabled)
    }
}
