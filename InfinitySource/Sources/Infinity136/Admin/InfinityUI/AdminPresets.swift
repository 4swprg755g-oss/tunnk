import SwiftUI
import UniformTypeIdentifiers

struct AdminPresetList:View {
    @Binding var tables:[String:[[Float]]]
    @Binding var dirty:Bool
    @Binding var magicVersion:Int?
    var body:some View {
        List {
            Section {
                ForEach(AccessOptions.presets.indices,id:\.self) { i in
                    let entry=AccessOptions.presets[i]
                    let key=String(entry.0.dropFirst(7))
                    NavigationLink {
                        AdminPresetForm(key:key,title:entry.1,existing:tables[key],version:magicVersion) { rows,version in
                            if key=="20" {magicVersion=rows==nil ? nil : version}
                            tables[key]=rows
                            dirty=true
                        }
                    } label:{
                        VStack(alignment:.leading,spacing:4) {
                            Text(entry.1).font(.headline)
                            Text(tables[key] != nil ? "Đã tùy chỉnh" : (AvatarTable.presets[key]==nil ? "Tư thế · 4 số" : "Điểm gắn · 2 hàng × 10 số"))
                                .font(.caption).foregroundColor(tables[key] != nil ? Color.mint:Color.secondary)
                        }.padding(.vertical,4)
                    }
                }
            } header:{Text("Chọn mẫu cần sửa")} footer:{
                Text("Mỗi mẫu có bảng riêng. Sau khi lưu mẫu, quay về Quản lý chung và nhấn Cập nhật để phát hành. Người dùng đang chỉnh có thể chọn Nạp lại mẫu Admin.")
            }
        }.adminCanvas().navigationTitle("Mẫu Avatar").navigationBarTitleDisplayMode(.inline)
    }
}

private struct AdminPresetForm:View {
    let key,title:String
    let existing:[[Float]]?
    let save:([[Float]]?,Int)->Void
    @Environment(\.dismiss) private var dismiss
    @State private var cells:[[String]]
    @State private var base:[[Float]]
    @State private var side=0
    @State private var synced=true
    @State private var layout:Int
    @State private var original=false
    @State private var loading=false
    @State private var picker=false
    @State private var problem=""
    @State private var pasted=""
    @State private var preview=""
    @State private var originalName="Gốc tích hợp"
    @State private var reset=false
    private var pose:Bool {AvatarTable.presets[key]==nil}
    private var titles:[String] {pose ? AvatarTable.poseTitles:BodyLayout.titles}
    init(key:String,title:String,existing:[[Float]]?,version:Int?,save:@escaping ([[Float]]?,Int)->Void) {
        _layout=State(initialValue:existing==nil ? 136 : (version ?? 135))
        self.key=key;self.title=title;self.existing=existing;self.save=save
        let rows=existing ?? AvatarTable.defaults(key)
        _cells=State(initialValue:Self.display(rows))
        _base=State(initialValue:AvatarTable.baseline(key))
    }
    private static func display(_ rows:[[Float]])->[[String]] {
        rows.map{$0.map{String($0)}}
    }
    private func values()throws->[[Float]] {
        let rows=try cells.map { row in
            try row.enumerated().map { i,x -> Float in
                guard let v=BodyLayout.number(x) else {throw AvatarNumbers.Issue("Kiểm tra ô "+titles[i]+".")}
                return v
            }
        }
        return try AvatarTable.validate(rows,key:key,magicVersion:layout)
    }
    private func apply(_ rows:[[Float]]) throws {
        let validated=try AvatarTable.validate(rows,key:key,magicVersion:layout)
        if !pose {
            let counts=AvatarTable.differences(base,validated)
            preview="Khác bản gốc · Nam \(counts[0])/10 · Nữ \(counts[1])/10"
        } else {preview="Đã nạp 4 thông số tư thế."}
        cells=Self.display(validated)
        side=0
    }
    private func withError(_ action:()throws->Void) {
        do {try action()}catch{problem=error.localizedDescription}
    }
    var body:some View {
        Form {
            if !pose {files}
            if key=="20" {
                Section {
                    Picker("Định dạng",selection:$layout) {
                        Text("136 · Spine1").tag(136)
                        Text("135 · Spine").tag(135)
                    }.pickerStyle(.segmented)
                } header:{Text("AIMMAGIC")} footer:{
                    Text("Tệp đã sửa sẽ tự chọn định dạng. Khi dán số, chọn đúng định dạng trước khi lưu. Bản 136 cho phép tỉ lệ Y tới 14.")
                }
            }
            pasteSection
            Section {
                if !pose {
                    Toggle("Đồng bộ trục vừa chỉnh",isOn:$synced)
                    Picker("Bộ khung",selection:$side) {
                        Text("Nam").tag(0)
                        Text("Nữ").tag(1)
                    }.pickerStyle(.segmented)
                }
                if !preview.isEmpty { Text(preview).font(.caption.bold()).foregroundColor(.mint) }
                ForEach(titles.indices,id:\.self){ i in
                    HStack {
                        VStack(alignment:.leading,spacing:3) {
                            Text(titles[i]).font(.subheadline)
                            if !pose {
                                Text("Gốc "+String(base[side][i])).font(.caption2).foregroundColor(.secondary)
                            }
                        }
                        Spacer()
                        TextField("Giá trị",text:Binding(get:{cells[side][i]},set:{ value in
                            cells[side][i]=value
                            if synced && !pose {cells[1-side][i]=value}
                            preview=""
                        })).keyboardType(.numbersAndPunctuation)
                            .autocorrectionDisabled().textInputAutocapitalization(.never)
                            .font(.system(.subheadline,design:.monospaced)).multilineTextAlignment(.trailing)
                            .accessibilityLabel(titles[i])
                    }
                }
                if !pose {
                    Button(side==0 ? "Chép hàng Nam sang Nữ":"Chép hàng Nữ sang Nam") {
                        let row=cells[side]
                        cells[1-side]=row
                    }
                }
                Button("Sao chép JSON") {
                    withError {
                        let data=try JSONEncoder().encode(values())
                        UIPasteboard.general.string=String(decoding:data,as:UTF8.self)
                        preview="Đã chép thông số của mẫu."
                    }
                }
            } header:{Text("Thông số Float32")} footer:{
                Text(pose ? "Tư thế chung cho cả hai nhân vật. Các trục lần lượt có giới hạn ±80, ±45, ±55 và ±85." : "Tệp giữ riêng từng hàng Nam và Nữ. Khi bật đồng bộ, chỉ ô bạn sửa tay được chép sang hàng kia. Xoay dùng bốn thành phần quaternion.")
            }
            if existing != nil {
                Button("Trở về mẫu tích hợp",role:.destructive){reset=true}
            }
        }
        .adminCanvas().scrollDismissesKeyboard(.interactively).disabled(loading)
        .navigationTitle(title).navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement:.confirmationAction) {
                Button("Lưu mẫu") {
                    withError {save(try values(),layout);dismiss()}
                }.disabled(loading)
            }
        }
        .fileImporter(isPresented:$picker,allowedContentTypes:[.item]) { result in
            switch result {
            case .success(let url): importFile(url)
            case .failure(let err):problem=err.localizedDescription
            }
        }
        .alert("Không thể áp dụng",isPresented:Binding(get:{!problem.isEmpty},set:{if !$0 {problem=""}})){
            Button("Đóng",role:.cancel){}
        } message:{Text(problem)}
        .alert("Bỏ tùy chỉnh của mẫu này?",isPresented:$reset) {
            Button("Hủy",role:.cancel){}
            Button("Dùng mẫu tích hợp",role:.destructive){save(nil,layout);dismiss()}
        }
    }
    private var files:some View {
        Section {
            Button {original=true;picker=true} label:{Label("Chọn tệp gốc",systemImage:"doc")}
            Text(originalName).font(.caption).foregroundColor(.secondary)
            Button {original=false;picker=true} label:{Label("Nạp tệp đã sửa",systemImage:"doc.badge.plus")}
            if loading {ProgressView("Đang đối chiếu…")}
        } header:{Text("Đối chiếu assetindexer")} footer:{
            Text("Mặc định so với dữ liệu gốc tích hợp. Có thể chọn gốc khác trước khi nạp bản sửa. Chỉ đọc 10 trường mỗi bên theo mã điểm gắn. Tệp được xử lý ngay trên máy.")
        }
    }
    private var pasteSection:some View {
        Section {
            DisclosureGroup("Dán Float32 hoặc JSON") {
                TextEditor(text:$pasted).font(.system(.caption,design:.monospaced))
                    .textInputAutocapitalization(.never).autocorrectionDisabled().frame(minHeight:105)
                Text(pose ? "4 số theo thứ tự hạ, trước, trái, cúi." : "Dán 10 số dùng chung hoặc 20 số, Nam trước rồi Nữ. Dùng dấu chấm thập phân. Nhận cả JSON hai hàng.")
                    .font(.footnote).foregroundColor(.secondary)
                Button("Đọc thông số") {
                    withError {try apply(AvatarTable.pasted(pasted,key:key))}
                }.disabled(pasted.isEmpty)
            }
        }
    }
    private func importFile(_ url:URL) {
        loading=true
        let isBase=original,id=key
        Task { @MainActor in
            defer {loading=false}
            do {
                let result=try await Task.detached(priority:.userInitiated) { ()throws->(rows:[[Float]],version:Int?) in
                    let scoped=url.startAccessingSecurityScopedResource()
                    defer {if scoped {url.stopAccessingSecurityScopedResource()}}
                    let file=try FileHandle(forReadingFrom:url)
                    defer {try? file.close()}
                    guard let data=try file.read(upToCount:AvatarBundle.limit+1),data.count<=AvatarBundle.limit else {
                        throw AvatarNumbers.Issue("Chọn assetindexer tối đa 32 MiB.")
                    }
                    return try AvatarTable.readPreset(data,key:id,original:isBase)
                }.value
                let rows=result.rows
                if isBase {
                    base=rows
                    originalName=url.lastPathComponent
                    preview="Đã chọn bản gốc. Hãy nạp bản sửa."
                } else {
                    guard AvatarTable.differences(base,rows).contains(where:{$0>0}) else {
                        throw AvatarNumbers.Issue("Điểm gắn của mẫu này không đổi. Kiểm tra lại chức năng và hai tệp đã chọn.")
                    }
                    if let version=result.version {layout=version}
                    try apply(rows)
                }
            } catch {problem=error.localizedDescription}
        }
    }
}
