import SwiftUI

struct BodySizeBadge: View {
    let scale: Float
    var body: some View {
        Text(String(format:"Toàn thân %.4g%%",Double(scale)*100))
            .font(.system(.caption,design:.rounded).weight(.semibold))
            .monospacedDigit().foregroundColor(.white).lineLimit(1).fixedSize()
            .padding(.horizontal,10).padding(.vertical,6)
            .background(Ink.canvas.opacity(0.72),in:Capsule())
            .allowsHitTesting(false)
    }
}

struct BodyScaleSteps: View {
    let scale: Double
    let apply: (Double) -> Void
    var body: some View {
        HStack(spacing:6) {
            ForEach([0.8,1.0,1.25,1.5,2.0],id:\.self) { factor in
                let selected = abs(scale-factor) < 0.0001
                Button { apply(factor) } label: {
                    Text(String(format:"%.0f%%",factor*100))
                        .font(.system(.subheadline,design:.rounded).weight(.semibold)).monospacedDigit()
                        .lineLimit(1).minimumScaleFactor(0.7)
                        .frame(maxWidth:.infinity,minHeight:42)
                        .foregroundColor(selected ? Color.accentColor : Color.primary)
                        .background(selected ? Color.accentColor.opacity(0.2) : Color.white.opacity(0.075),
                                    in:RoundedRectangle(cornerRadius:11))
                }.buttonStyle(.plain).accessibilityLabel("Kích cỡ toàn thân " + String(Int((factor*100).rounded())) + "%")
            }
        }
    }
}

private struct Region: Identifiable {
    let id: String
    let title: String
    let symbol: String
    init(_ id: String, _ title: String, _ symbol: String) {
        self.id = id
        self.title = title
        self.symbol = symbol
    }
}
private let regions = [
    Region("head","Đầu","person.crop.circle"),
    Region("shoulder","Vai","arrow.left.and.right"),
    Region("arm","Tay","hand.raised"),
    Region("torso","Thân","figure.stand"),
    Region("leg","Chân","figure.walk"),
    Region("gun","Súng","scope")
]
private let sideNames = ["B": "Hai bên", "L": "Trái", "R": "Phải", "BL": "Lưng T", "BR": "Lưng P"]

private struct FormaNumber: View {
    let row: FormaRow
    let accept: (Double) -> Void
    @Environment(\.dismiss) private var dismiss
    @State private var entry = ""
    @State private var invalid = false
    var body: some View {
        NavigationView {
            Form {
                Section(header: Text(row.label)) {
                    TextField("Giá trị", text: $entry)
                        .keyboardType(.numbersAndPunctuation)
                        .font(.title3.monospacedDigit())
                    Button("Đổi dấu ±") {
                        if entry.hasPrefix("-") { entry.removeFirst() } else { entry = "-" + entry }
                    }
                    if invalid { Text("Nhập một số hữu hạn.").foregroundColor(.orange) }
                }
                Text("Kéo thanh để chỉnh nhanh hoặc nhập số thập phân bằng dấu phẩy hay dấu chấm.")
                    .font(.footnote).foregroundColor(.secondary)
            }
            .navigationTitle("Nhập giá trị")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Hủy") { dismiss() } }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Áp dụng") {
                        let text = entry.trimmingCharacters(in: .whitespacesAndNewlines)
                            .replacingOccurrences(of: ",", with: ".").replacingOccurrences(of: "−", with: "-")
                        guard let v = Double(text), v.isFinite else { invalid = true; return }
                        dismiss()
                        accept(v)
                    }
                }
            }
        }.navigationViewStyle(.stack).onAppear { entry = String(format: "%.9g", row.v) }
    }
}

@MainActor
struct FormaControl: View {
    let session: FormaSession
    let row: FormaRow
    @State private var editing = false
    private var upper: Double {
        if row.hi == 5000 { return min(5000, max(1000, row.v.rounded(.up))) }
        if row.hi == 10 { return min(10, max(3, row.v.rounded(.up))) }
        return row.hi
    }
    private var value: Binding<Double> {
        Binding(get: { max(row.lo, min(upper, row.v)) },
                set: { next in session.send("drag", row.id, (next / row.step).rounded() * row.step) })
    }
    var body: some View {
        VStack(spacing: 3) {
            HStack {
                Text(row.label).font(.subheadline.weight(.medium))
                Spacer(minLength: 2)
                if row.mixed { Text("Khác").font(.caption2).foregroundColor(.orange) }
                Button {
                    editing = true
                } label: {
                    Text(String(format: row.unit.isEmpty ? "%.8g" : "%.5g", row.v) + row.unit)
                        .font(.system(.subheadline, design: .monospaced).weight(.medium))
                        .lineLimit(1).minimumScaleFactor(0.72)
                        .padding(.horizontal, 10).frame(minHeight: 34)
                        .foregroundColor(.accentColor).background(Color.accentColor.opacity(0.10)).cornerRadius(9)
                }
            }
            HStack(spacing: 10) {
                if row.unit.isEmpty { nudge(-1) }
                Slider(value: value, in: row.lo...upper, step: row.step, onEditingChanged: { active in
                    if !active { session.send("end") }
                }).accessibilityLabel(row.label)
                if row.unit.isEmpty { nudge(1) }
            }
        }
        .disabled(row.locked).opacity(row.locked ? 0.47 : 1)
        .sheet(isPresented: $editing) {
            FormaNumber(row: row) { v in session.send("edit", row.id, v) }
        }
    }
    private func nudge(_ dir: Double) -> some View {
        let amount = ["vertical","distance","horizontal"].contains(row.id) ? 0.001 : row.step
        return Button { session.send("edit", row.id, row.v + dir * amount) } label: {
            Image(systemName: dir > 0 ? "plus.circle" : "minus.circle").frame(width: 30, height: 36)
        }
    }
}

@MainActor
struct FormaControls: View {
    @ObservedObject private var access = DeviceAccess.shared
    let session: FormaSession
    let s: FormaValues
    let exportMesh: () -> Void
    let sync: () -> Void
    let floatReport: () -> Void
    @State private var resetting = false
    @State private var widthDrag=false

    var body: some View {
        VStack(spacing: 12) {
            HStack {
                Button(action: sync) {
                    Label("Nam + Nữ", systemImage: "link")
                        .foregroundColor(.accentColor).accessibilityLabel("Luôn đồng bộ Nam và Nữ")
                }
                Spacer()
                Button(action: floatReport) { Text("Float32 · \(s.dirty)") }.disabled(!access.canCreate || s.filename.isEmpty)
                Menu {
                    Button("Đặt lại phần đang chọn") { session.send("reset") }
                    Button("Đặt lại tất cả", role: .destructive) { resetting = true }
                } label: {
                    Image(systemName: "arrow.counterclockwise").frame(width: 36, height: 32)
                }
            }.font(.subheadline.weight(.semibold))
            regionBar
            ScrollViewReader { reader in
                ScrollView {
                    VStack(alignment: .leading, spacing: 15) {
                        Color.clear.frame(height: 1).id("start")
                        if !s.available.isEmpty { selector }
                        if s.tab == "head" { headPanel }
                        if !s.toggles.isEmpty { pillarPanel }
                        if s.tab == "gun" || s.tab == "torso" { presets }
                        ForEach(s.rows.filter{$0.id != "breadth"}) { row in FormaControl(session: session, row: row).disabled(s.tab == "head" && s.hidden) }
                        if s.tab != "gun" {
                            Button { exportMesh() } label: {
                                Label("Xuất bản Lưới toàn thân",systemImage:"cube.transparent")
                            }.buttonStyle(AccentButton(filled:false)).disabled(!access.canCreate || s.filename.isEmpty)
                            Text("Giữ tư thế đầu, cổ khi ghi tỉ lệ vào lưới. Lưu thêm bản Xương để chỉnh tiếp.").hint()
                        }
                        Text("Chạm vào số để nhập chính xác. Chụm hai ngón để thu phóng. Bấm Vừa khung để căn lại sau khi đổi kích cỡ.")
                            .font(.caption).foregroundColor(.secondary).padding(.bottom, 16)
                    }
                }.onChange(of: s.tab) { _ in reader.scrollTo("start", anchor: .top) }
            }
        }
        .padding(.horizontal, 15).padding(.top, 8)
        .background(Ink.panel)
        .confirmationDialog("Khôi phục mọi giá trị theo tệp đang mở?", isPresented: $resetting, titleVisibility: .visible) {
            Button("Đặt lại tất cả", role: .destructive) { session.send("reset", "all") }
        }
    }
    private var regionBar: some View {
        ScrollViewReader { reader in
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 6) {
                    ForEach(regions) { part in
                        let active = s.tab == part.id
                        Button { session.send("tab", part.id) } label: {
                            VStack(spacing: 5) {
                                Image(systemName: part.symbol).font(.body)
                                Text(part.title).font(.caption.weight(.semibold))
                            }.frame(width: 55, height: 56)
                                .foregroundColor(active ? Color.accentColor : Color.white.opacity(0.76))
                                .background(active ? Color.accentColor.opacity(0.15) : Color.white.opacity(0.045))
                                .cornerRadius(12)
                                .overlay(RoundedRectangle(cornerRadius: 12).stroke(active ? Color.accentColor : Color.white.opacity(0.09)))
                        }
                        .id(part.id)
                    }
                }.padding(1)
            }.onChange(of: s.tab) { tab in withAnimation { reader.scrollTo(tab, anchor: .center) } }
        }
    }
    private var selector: some View {
        Picker("Bên", selection: Binding(get: { s.side }, set: { session.send("side", $0) })) {
            ForEach(s.available, id: \.self) { code in
                Text(sideNames[code] ?? code).tag(code)
            }
        }.pickerStyle(.segmented)
    }
    private func chip(_ name: String, _ highlighted: Bool = false, _ action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(name).font(.caption.weight(.semibold)).minimumScaleFactor(0.77).lineLimit(1)
                .frame(maxWidth: .infinity, minHeight: 38)
                .background(highlighted ? Color.accentColor.opacity(0.2) : Color.white.opacity(0.075))
                .foregroundColor(highlighted ? .accentColor : .white).cornerRadius(10)
        }
    }
    @ViewBuilder private var headPanel: some View {
        HStack {
            chip("Trên cổ", s.headMode == 1) { session.send("mode", "base", 1) }
            chip("Cắt đầu", s.headMode == 2) { session.send("mode", "", 2) }
        }
        HStack {
            chip("Gốc") { session.send("place", "base") }
            chip("Ngực") { session.send("place", "chest") }
            chip("Bụng") { session.send("place", "belly") }
            chip("Hông") { session.send("place", "hip") }
        }
        if s.hidden {
            Text("Đầu đang ẩn. Chọn Gốc, Ngực, Bụng hoặc Hông để hiện lại và đặt vị trí.").hint()
        } else if s.headMode == 1 {
            Picker("Cách ghi đầu",selection:Binding(get:{ s.meshEnabled },set:{ session.send("mesh","",$0 ? 1 : 0) })) {
                Text("Xương").tag(false)
                Text("Chỉ lưới đầu").tag(true)
            }.pickerStyle(.segmented).disabled(!s.canMesh && !s.meshEnabled)
            if s.meshEnabled {
                Text("Chỉ lưới đầu giữ xương ở gốc. Chọn Xương để dời đầu và cổ trên bộ khung.").hint()
            } else if !s.canMesh {
                Text("Lưới cần mẫu tương thích với góc đầu chuẩn và Đầu cột đang tắt.").hint()
            } else {
                Text("Ngực, Bụng và Hông dời đầu và cổ trên mô hình. Vị trí tính sát thương do trò chơi xác định.").hint()
            }
        }
    }
    @ViewBuilder private var pillarPanel: some View {
        HStack(spacing: 14) {
            ForEach(s.toggles) { item in
                Toggle(item.id.isEmpty ? "Đầu cột" : item.id == "L" ? "Cột trái" : "Cột phải",
                       isOn: Binding(get: { item.on }, set: { session.send("pole", "", $0 ? 1 : 0, item.id) }))
                    .font(.subheadline).disabled(s.tab == "head" && s.hidden)
            }
        }
        HStack {
            if s.toggles.count == 2 {
                let both = s.toggles.allSatisfy { $0.on }
                chip(both ? "Tắt cột hai bên" : "Bật cột hai bên", both) {
                    session.send("pole", "", both ? 0 : 1, "B")
                }
            }
            if s.tab != "shoulder" {
                let part = s.tab == "head" ? "đầu" : s.tab == "arm" ? "tay" : "chân"
                chip((s.hidden ? "Hiện " : "Ẩn ") + part, s.hidden) {
                    session.send("hide", "", s.hidden ? 0 : 1)
                }
            }
        }
    }
    @ViewBuilder private var presets: some View {
        if s.tab == "gun" {
            if s.available.isEmpty { Text("Không tìm thấy điểm gắn súng.").foregroundColor(.orange) }
            else {
                Toggle("Hiện súng trên mẫu 3D", isOn: Binding(get: { s.visible }, set: { session.send("visible", "", $0 ? 1 : 0) }))
                HStack {
                    ForEach([0.5, 1.0, 1.5, 2.0, 3.0], id: \.self) { n in
                        chip(String(format: "%g×", n)) { session.send("edit", "gunAll", n) }
                    }
                }
            }
        } else {
            Text("Kích cỡ toàn thân · Nam và Nữ").font(.headline)
            BodyScaleSteps(scale:Double(s.avatarDimensions["size"] ?? 1)) { session.send("edit","size",$0) }
            if let width=s.rows.first(where:{$0.id=="breadth"}) {
                CharacterWidthControl(scale:Binding(get:{Float(width.v)},set:{
                    session.send(widthDrag ? "drag":"edit","breadth",Double($0))
                }),dragChanged:{ active in
                    widthDrag=active
                    if !active {session.send("end")}
                })
            }
            Text("Chiều ngang áp dụng cho cả Nam và Nữ. Chọn 100% để về chiều ngang chuẩn.").hint()
            HStack {
                chip("Thấp") { session.send("edit", "stature", 0.7) }
                chip("Chuẩn") { session.send("edit", "stature", 1) }
                chip("Cao") { session.send("edit", "stature", 1.3) }
            }
        }
    }
}
