import SwiftUI

@MainActor
struct ImportReview: View {
    let batch:ImportBatch
    let compare:Bool
    let hasEdits:Bool
    let activeDigest:String?
    let cancel:()->Void
    let choose:(ImportCandidate,Bool,Bool,[[Float]]?)->Void
    @State private var includeCSV = false
    private var companion: ImportCandidate? {
        let reports = batch.items.filter { $0.headRows != nil }
        return reports.count == 1 ? reports.first : nil
    }
    @State private var selection:UUID?
    @State private var keep = false
    @AppStorage("Infinity.saveIncoming") private var preserve = true

    private var eligible:[ImportCandidate] { batch.items.filter { !compare || (!$0.isModel && $0.headRows == nil) } }
    private var current: ImportCandidate? {
        let choices = eligible
        guard let id = selection else { return choices.first }
        return choices.first { $0.id == id } ?? choices.first
    }
    private func candidate(_ item: ImportCandidate) -> some View {
        Button { selection = item.id; keep = false; includeCSV = false } label: {
            HStack(spacing:12) {
                Image(systemName:item.isModel ? "cube" : "doc.fill").foregroundColor(.accentColor)
                VStack(alignment:.leading,spacing:5) {
                    Text(item.name).font(.subheadline.bold()).lineLimit(2).truncationMode(.middle)
                    Text(item.detail).font(.caption).foregroundColor(.secondary)
                    if item.name != item.location {
                        Text(item.location).font(.caption2).foregroundColor(.secondary).lineLimit(2).truncationMode(.middle)
                    }
                }.frame(maxWidth:.infinity,alignment:.leading)
                Image(systemName:current?.id == item.id ? "checkmark.circle.fill":"circle")
                    .foregroundColor(current?.id == item.id ? Color.accentColor : Color.secondary)
            }.foregroundColor(.primary).contentShape(Rectangle())
        }.buttonStyle(.plain)
    }
    @ViewBuilder private var candidates: some View {
        if !eligible.isEmpty {
            Section("Chọn một mẫu • \(eligible.count)") {
                ForEach(eligible) { item in
                    candidate(item)
                }
            }
        }
    }
    @ViewBuilder private func details(_ item: ImportCandidate) -> some View {
        Section("Kiểm tra nội dung") {
            LabeledContent("Dung lượng", value:"\(item.bytes.count) byte")
            Label(item.isFactory ? "Trùng bản gốc đã khóa" : item.isModel ? "Chỉ áp dụng cấu hình 3D" : "Bản nhập riêng",systemImage:item.isFactory ? "lock.shield.fill":"doc.on.doc")
            if item.digest == activeDigest { Text("Trùng dữ liệu nguồn đang mở.").foregroundColor(.secondary) }
            DisclosureGroup("SHA-256") { Text(item.digest).font(.footnote.monospaced()).textSelection(.enabled) }
        }
        if item.headRows != nil {
            Section("Mẫu AIMHEAD") {
                Text("Nạp thông số vào Avatar trên tệp đang mở. Tệp CSV không thay thế assetindexer.").font(.footnote)
                if hasEdits { Text("Mẫu mới sẽ thay thế cài đặt Avatar chưa lưu.").foregroundColor(.orange) }
            }
        } else if !compare {
            Section {
                Toggle("Lưu bản nhập vào Thư viện",isOn:$preserve)
                if hasEdits && !item.isModel {
                    Toggle("Giữ chỉnh sửa hiện tại",isOn:$keep).disabled(includeCSV)
                }
                if !item.isModel, let csv = companion {
                    Toggle("Áp dụng kèm AIMHEAD",isOn:$includeCSV)
                        .onChange(of:includeCSV) { if $0 { keep = false } }
                    Text(csv.name + " · " + csv.detail).font(.footnote).foregroundColor(.secondary)
                }
            } footer: {
                Text(item.isModel ? "Áp dụng cấu hình 3D vào Cơ thể, giữ mẫu Avatar đang chỉnh." : hasEdits && !keep ? "Mở mẫu sẽ thay các chỉnh sửa chưa lưu. Hủy để quay lại phiên hiện tại." : "Tệp đã chọn và bản gốc tích hợp được giữ nguyên. Chỉ mẫu bạn mở mới được lưu.")
            }
        }
    }
    @ViewBuilder private var problems: some View {
        if !batch.problems.isEmpty || (compare && eligible.count != batch.items.count) {
            Section("Không thể dùng") {
                if compare && eligible.count != batch.items.count { Text("Chỉ so sánh được tệp assetindexer.") }
                ForEach(batch.problems.indices,id:\.self) { idx in Text(batch.problems[idx]) }
            }.font(.footnote).foregroundColor(.orange)
        }
    }
    @ViewBuilder private var confirmButton: some View {
        if let item = current {
            Button {
                let extra = includeCSV && !compare && !item.isModel && item.headRows == nil ? companion?.headRows : nil
                choose(item,keep && extra == nil && !item.isModel && item.headRows == nil,
                       preserve && !compare && item.headRows == nil,extra)
            } label: {
                Text(compare ? "So sánh" : item.headRows != nil ? "Dùng mẫu AIMHEAD" : item.isModel ? "Áp dụng mẫu 3D" : "Nạp tệp đã chọn")
            }.buttonStyle(AccentButton()).padding(16).background(.regularMaterial)
        }
    }
    var body:some View {
        NavigationStack {
            List {
                candidates
                if let item = current { details(item) }
                problems
            }
            .navigationTitle(compare ? "So sánh tệp" : "Kiểm tra tệp")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement:.cancellationAction) { Button("Hủy",action:cancel) } }
            .safeAreaInset(edge:.bottom) {
                confirmButton
            }
        }
    }
}
