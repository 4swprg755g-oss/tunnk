import SwiftUI

@MainActor
struct PermissionEditor: View {
    @Environment(\.dismiss) private var dismiss
    @ObservedObject var admin: AdminSession
    let selection: SelectionID
    @State private var permission:String
    @State private var create:Bool
    @State private var locks:Set<String>
    @State private var duration: Int
    @State private var minutes = "60"
    @State private var mode: Int
    @State private var count: String
    @State private var reset = false
    @State private var busy = false
    @State private var message = ""
    @State private var confirmBan = false
    @State private var confirmSave = false
    @State private var confirmUndo = false
    @State private var confirmDelete=false
    @State private var nickname:String
    private var cleanName:String {
        nickname.trimmingCharacters(in:.whitespacesAndNewlines).precomposedStringWithCanonicalMapping
    }
    private var validName:Bool {
        cleanName.unicodeScalars.count<=60 && cleanName.rangeOfCharacter(from:.controlCharacters)==nil
    }

    init(admin:AdminSession, selection:SelectionID) {
        self.admin = admin
        self.selection = selection
        let old = selection.result.device
        _nickname=State(initialValue:old?.nickname ?? "")
        let fresh=old==nil || old?.mode=="pending"
        let quota=fresh ? 0 : old?.quota ?? 0
        _permission=State(initialValue:fresh ? "full" : (old?.mode ?? "full"))
        _create=State(initialValue:fresh || old?.can_create==1)
        _locks=State(initialValue:Set(old?.locks ?? []))
        _duration = State(initialValue:fresh ? 86400 : -1)
        _mode = State(initialValue:quota > 0 ? 1 : quota)
        _count = State(initialValue:String(quota > 0 ? quota : 10))
    }
    private var record: DeviceRecord? { selection.result.device }
    private var banned: Bool { record?.banned == 1 }
    private var banLabel: String { banned ? "Bỏ cấm" : "Cấm sử dụng" }
    private var title: String { record == nil ? "Cấp quyền" : "Sửa quyền" }
    private var seconds: Int? {
        if duration != -2 { return duration }
        guard let n = Int(minutes), (1...5256000).contains(n) else { return nil }
        return n * 60
    }
    private var quota: Int? {
        if mode != 1 { return mode }
        guard let n = Int(count), (1...1000000).contains(n) else { return nil }
        return n
    }
    private var summary: String {
        guard let quota, let seconds else { return "Kiểm tra lại giá trị đã nhập." }
        let time = seconds < 0 ? "Giữ hạn cũ" : seconds == 0 ? "Không thời hạn" : "Có hiệu lực trong \(seconds/60) phút kể từ khi lưu"
        let q = quota < 0 ? "không giới hạn lượt" : quota == 0 ? "khóa xuất tệp" : "tối đa \(quota) lượt"
        let detail=permission=="full" ? (create ? "Cho tạo tệp, " : "Khóa tạo tệp, ")+q : (permission=="preview" ? "Chỉ cho xem thử" : "Chỉ màn hình chờ")
        return "\(InstallationID.uuid(selection.id))\n\(time). \(detail). \(locks.count) mục bị khóa." + (reset ? " Đặt số lượt đã dùng về 0." : "") + (banned ? " Máy vẫn bị cấm." : "")
    }

    var body: some View {
        NavigationStack {
            editForm
            .adminCanvas().disabled(busy)
            .interactiveDismissDisabled(busy)
            .navigationTitle(title).navigationBarTitleDisplayMode(.inline)
            .scrollDismissesKeyboard(.interactively)
            .toolbar {
                ToolbarItem(placement:.cancellationAction) {
                    Button("Đóng") { dismiss() }.disabled(busy)
                }
            }
            .alert("Khôi phục quyền trước đó?",isPresented:$confirmUndo){
                Button("Hủy",role:.cancel){}
                Button("Hoàn tác",role:.destructive){undo()}
            } message:{Text(undoDescription)}
            .alert("Xóa thiết bị khỏi danh sách?",isPresented:$confirmDelete) {
                Button("Hủy",role:.cancel) {}
                Button("Xóa thiết bị",role:.destructive){manage(delete:true)}
            } message:{
                Text((record?.nickname ?? "")+"\n"+InstallationID.uuid(selection.id)+"\nTên, quyền riêng, số lượt và lệnh cấm sẽ bị xóa. Máy sẽ dùng quyền mặc định và có thể gửi lại yêu cầu. Có thể khôi phục hồ sơ trong 30 ngày nếu ID chưa đăng ký lại. Tin và tệp đã chia sẻ sẽ mất.")
            }
            .alert("Xác nhận lưu quyền",isPresented:$confirmSave) {
                Button("Hủy",role:.cancel) {}
                Button("Lưu") { submit(ban:false) }
            } message: { Text(summary) }
            .alert(banLabel+"?",isPresented:$confirmBan) {
                Button("Hủy",role:.cancel) {}
                Button(banLabel,role:banned ? nil : .destructive) { submit(ban:true) }
            } message: {
                Text(InstallationID.uuid(selection.id) + (banned ? "\nKhôi phục quyền đã lưu nếu còn hạn." : "\nThiết bị bị chặn xuất tệp ngay và sẽ bị khóa khi kiểm tra quyền tiếp theo."))
            }
        }
    }

    private var editForm:some View {
            Form {
                Section("UUID Infinity") {
                    if let record {
                        DeviceRow(record:record,now:selection.result.now,detail:true)
                        Button("Sao chép UUID") { UIPasteboard.general.string=record.uuid }
                        Text("Đã dùng \(record.used) lượt").font(.subheadline)
                    } else {
                        Text(InstallationID.uuid(selection.id)).font(.system(.body,design:.monospaced)).textSelection(.enabled)
                        Text("ID mới. Đối chiếu UUID với người dùng trước khi cấp quyền.")
                            .font(.footnote).foregroundColor(.secondary)
                    }
                }
                if let record {
                    if let until=record.undo_until,until>selection.result.now {
                        Section {
                            Button {confirmUndo=true} label:{Label("Hoàn tác cấp quyền",systemImage:"arrow.uturn.backward")}
                            if !message.isEmpty {Text(message).font(.footnote).foregroundColor(Studio.gold)}
                        } footer:{
                            Text("Có thể hoàn tác đến "+Date(timeIntervalSince1970:Double(until)).formatted(date:.omitted,time:.standard)+". Giữ lệnh cấm và tính các lượt đã xuất.")
                        }
                    }
                    DeviceActivity(admin:admin,record:record,now:selection.result.now)
                }
                Section {
                    if record==nil || record?.mode=="pending" {
                        Button("Dùng thử 24 giờ · 3 lượt"){duration=86400;permission="full";create=true;mode=1;count="3";reset=true}
                    }
                    VIPPlans {seconds in
                        duration=seconds;permission="full";create=true;mode = -1;reset=false
                    }
                }
                nameSection
                AccessOptions(permission:$permission,create:$create,locks:$locks)
                durationSection
                if permission=="full" { quotaSection }
                Section {
                    if !message.isEmpty { Text(message).foregroundColor(.orange) }
                    Button {
                        confirmSave = true
                    } label: {
                        HStack {
                            if busy { ProgressView() }
                            Text(record == nil ? "Cấp quyền sử dụng" : "Lưu thay đổi").bold()
                        }.frame(maxWidth:.infinity,minHeight:32)
                    }.disabled(quota == nil || seconds == nil || !validName)
                }
                if record != nil {
                    Section {
                        Button(role:banned ? nil : .destructive) {
                            confirmBan = true
                        } label: {
                            Label(banLabel,systemImage:banned ? "lock.open" : "hand.raised.fill")
                        }
                    } footer: {
                        Text(banned ? "Lưu hạn mức mới vẫn giữ lệnh cấm. Bỏ cấm sẽ áp dụng thời hạn và số lượt đã lưu." : "Lệnh cấm khóa toàn bộ Infinity trên ID này và giữ lại số lượt đã dùng.")
                    }
                    removalSection
                }
            }
    }
    private var nameSection:some View {
        Section {
            TextField("Ví dụ Minh • iPhone 15",text:$nickname)
                .textInputAutocapitalization(.words).autocorrectionDisabled()
            if !validName {Text("Tên tối đa 60 ký tự trên một dòng.").foregroundColor(.orange)}
            if let record {
                Button(cleanName.isEmpty ? "Bỏ tên đã đặt" : "Chỉ lưu tên") {manage(delete:false)}
                    .disabled(!validName || cleanName==record.nickname)
            }
        } header:{Text("Tên thiết bị")} footer:{
            Text(record==nil ? "Tên sẽ lưu cùng quyền. Chỉ Admin thấy tên này." : "Chỉ lưu tên sẽ giữ nguyên quyền, số lượt và trạng thái chờ. Để trống nếu muốn gỡ tên.")
        }
    }
    private var removalSection:some View {
        Section {
            Button(role:.destructive){confirmDelete=true} label:{
                Label("Xóa thiết bị",systemImage:"trash")
            }
        } footer:{
            Text("Sau khi xóa, máy trở về quyền mặc định. Để ngăn máy vào Infinity, hãy dùng Cấm sử dụng.")
        }
    }
    private func manage(delete:Bool) {
        guard let record,!busy,delete || validName else{return}
        busy=true
        message=""
        Task {
            defer {busy=false}
            do {
                if delete {try await admin.remove(record)}
                else {
                    try await admin.change("rename",body:["id":record.id,"revision":record.revision,"nickname":cleanName],success:"Đã cập nhật tên")
                }
                dismiss()
            } catch { message=error.localizedDescription }
        }
    }
    private var durationSection: some View {
        Section {
            Picker("Thời hạn",selection:$duration) {
                if record != nil && record?.mode != "pending" { Text("Giữ hạn cũ").tag(-1) }
                Text("1 giờ").tag(3600)
                Text("1 ngày").tag(86400)
                Text("7 ngày").tag(604800)
                Text("30 ngày").tag(2592000)
                Text("90 ngày").tag(7776000)
                Text("Tùy chỉnh").tag(-2)
                Text("Không thời hạn").tag(0)
            }
            if duration == -2 {
                HStack {
                    Text("Số phút")
                    TextField("1 – 5.256.000",text:$minutes).multilineTextAlignment(.trailing).keyboardType(.numberPad)
                }
                if seconds == nil { Text("Nhập từ 1 đến 5.256.000 phút.").foregroundColor(.orange) }
            }
        } header: { Text("Toàn bộ chức năng") } footer: {
            Text("Thời hạn mới tính từ lúc lưu theo giờ máy chủ. Hết hạn sẽ khóa ứng dụng.")
        }
    }
    private var quotaSection: some View {
        Section {
            Picker("Xuất tệp",selection:$mode) {
                Text("Không giới hạn").tag(-1)
                Text("Giới hạn lượt").tag(1)
                Text("Khóa xuất tệp").tag(0)
            }
            if mode == 1 {
                HStack {
                    Text("Tổng lượt")
                    TextField("1 – 1.000.000",text:$count).multilineTextAlignment(.trailing).keyboardType(.numberPad)
                }
                if let quota {
                    let used = reset ? 0 : (record?.used ?? 0)
                    Text("Sau khi lưu còn \(max(0,quota-used)) lượt").font(.footnote).foregroundColor(.secondary)
                } else {
                    Text("Nhập từ 1 đến 1.000.000 lượt.").foregroundColor(.orange)
                }
            }
            if record != nil { Toggle("Đặt lượt đã dùng về 0",isOn:$reset) }
        } header: { Text("Quyền tải và lưu") } footer: {
            Text("Mỗi yêu cầu lưu, ghi hoặc chia sẻ được duyệt tính một lượt. Hết lượt vẫn mở và chỉnh sửa được nếu còn hạn.")
        }
    }

    private var undoDescription:String {
        guard let record else{return ""}
        let old=["pending":"Theo mặc định","full":"Đã cấp","waiting":"Chờ","preview":"Chỉ xem"]
        let state=old[record.undo_mode ?? ""] ?? "Chưa rõ"
        let until=record.undo_expires ?? 0
        let date=until==0 ? "Không thời hạn":Date(timeIntervalSince1970:Double(until)).formatted(date:.abbreviated,time:.shortened)
        let q=record.undo_quota ?? 0
        return [record.displayName,state,date,q<0 ? "Tải vô hạn":"Hạn mức tải "+String(q),"Các tệp đã gửi không thể thu hồi bằng thao tác này."].joined(separator:" · ")
    }
    private func undo(){
        guard let record,!busy else{return}
        busy=true
        Task {
            defer {busy=false}
            do {
                try await admin.change("undo",body:["id":record.id,"revision":record.revision],success:"Đã hoàn tác quyền")
                dismiss()
            } catch {message=error.localizedDescription}
        }
    }
    private func submit(ban:Bool) {
        guard !busy else { return }
        var data:[String:Any] = ["id":selection.id,"revision":record?.revision ?? 0]
        let success:String
        if ban {
            data["banned"] = !banned
            success = banned ? "Đã bỏ cấm" : "Đã cấm"
        } else {
            guard let quota, let seconds else { return }
            data["nickname"] = cleanName
            data["mode"] = permission
            data["canCreate"] = create
            data["locks"] = locks.sorted()
            data["seconds"] = seconds
            data["quota"] = quota
            data["reset"] = reset
            success = "Đã lưu quyền"
        }
        busy = true
        message = ""
        Task {
            defer { busy = false }
            do {
                try await admin.change(ban ? "ban" : "save",body:data,success:success)
                dismiss()
            } catch { message = error.localizedDescription }
        }
    }
}

struct AccessOptions:View {
    @Binding var permission:String
    @Binding var create:Bool
    @Binding var locks:Set<String>
    static let tabs = [("home","Trang chủ"),("avatar","Avatar"),("body","Cơ thể"),("wifi","Wi-Fi"),("settings","Cài đặt")]
    static let presets = [("preset.12","AIM Tùy chỉnh"),("preset.1","AIM Dị Tật"),("preset.2","AIM Drag USP"),("preset.11","AIM R8"),("preset.14","AIMHEAD"),("preset.15","AIM Neck"),("preset.16","AIM Bụng"),("preset.17","AIMLOCK"),("preset.20","AIMMAGIC"),("preset.21","AIMBOT Dị Tật"),("preset.22","AIMBODY"),("preset.23","Cân check")]
    static let features=[("import","Nạp tệp"),("compare","So sánh tệp"),("history","Thư viện"),("profiles","Lưu và dùng mẫu"),("peers","Chia sẻ cấu hình"),("target","Ghi vào thư mục Avatar"),("resources","Kho tệp Admin"),("glb","Xuất GLB"),("wallpaper","Hình nền"),("music","Nhạc nền"),("video","Video"),("weather","Thời tiết"),("vpn","Cấu hình VPN"),("measure","Đo mạng")]
    var body:some View {
        Section {
            Picker("Cho phép sử dụng",selection:$permission) {
                Text("Mở ứng dụng").tag("full")
                Text("Chỉ xem thử").tag("preview")
                Text("Giữ ở màn hình chờ").tag("waiting")
            }
            if permission=="full" {Toggle("Cho phép tạo tệp",isOn:$create)}
        } header:{Text("Quyền vào Infinity")} footer:{
            Text("Xem thử cho phép chỉnh trên màn hình và khóa tạo, tải tệp. Quyền tải có hạn mức riêng bên dưới.")
        }
        if permission != "waiting" {
            Section {
                toggles("Các tab",Self.tabs)
                toggles("Từng mẫu AIM",Self.presets)
                toggles("Công cụ",Self.features)
                if !locks.isEmpty { Button("Mở lại tất cả mục bị khóa") { locks.removeAll() } }
            } header:{Text("Cho phép theo từng mục")} footer:{
                Text("Bật để mở, tắt để khóa. Khi khóa Avatar, người dùng cũng không thể kết hợp mẫu Avatar khi xuất từ Cơ thể.")
            }
        }
    }
    private func toggles(_ title:String,_ options:[(String,String)]) -> some View {
        let n=options.filter{locks.contains($0.0)}.count
        return DisclosureGroup(n==0 ? title : title+" · Khóa "+String(n)) {
            ForEach(options.indices,id:\.self) { i in
                let code=options[i].0
                Toggle(options[i].1,isOn:Binding(get:{!locks.contains(code)},set:{enabled in
                    if enabled {locks.remove(code)} else {locks.insert(code)}
                }))
            }
        }
    }
}
