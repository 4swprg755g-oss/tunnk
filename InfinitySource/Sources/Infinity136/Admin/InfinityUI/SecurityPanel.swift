import SwiftUI
import LocalAuthentication
import Security

struct LoginPage:Decodable {
    struct Item:Decodable,Identifiable {let id,label:String;let issued,until,revoked:Int}
    let current:String
    let otp:Bool
    let items:[Item]
}
@MainActor func confirmSensitive(force:Bool=false) async throws {
    guard force || UserDefaults.standard.bool(forKey:"admin.confirm") else{return}
    let ok=try await LAContext().evaluatePolicy(.deviceOwnerAuthentication,localizedReason:"Xác nhận thay đổi trong Infinity Admin")
    if !ok {throw AccessFailure("Hủy xác thực.")}
}
@MainActor struct SecurityPanel:View {
    @ObservedObject var admin:AdminSession
    @State private var state:LoginPage?
    @State private var problem=""
    @State private var current=""
    @State private var next=""
    @State private var seed=""
    @State private var code=""
    @State private var operation=""
    @State private var target=""
    @State private var busy=false
    @State private var saved=false
    @AppStorage("admin.confirm") private var protect=false
    var body:some View {
        Form {
            if busy {ProgressView()}
            if !problem.isEmpty {Text(problem).foregroundColor(.orange)}
            Section {
                Toggle("Xác thực trước khi sửa quyền, đổi khóa hoặc xóa",isOn:Binding(get:{protect},set:{value in
                    Task {do {try await confirmSensitive(force:true);protect=value} catch {problem=error.localizedDescription}}
                }))
            } footer:{Text("Dùng Face ID, Touch ID hoặc mật mã iOS. Áp dụng trên máy này.")}
            if let s=state {
                Section("Phiên đăng nhập"){
                    ForEach(s.items){i in
                        VStack(alignment:.leading,spacing:7){
                            Text(i.label+(s.current==i.id ? " · Máy này":"")).bold()
                            Text(Date(timeIntervalSince1970:Double(i.issued)).formatted()).font(.caption)
                            if i.revoked==1 {Text("Đã thu hồi").foregroundColor(.secondary)}
                            else if i.id != s.current {Button("Thu hồi phiên",role:.destructive){target=i.id;operation="logout"}}
                        }
                    }
                    Button("Đăng xuất các phiên khác",role:.destructive){target="others";operation="logout"}
                }
                Section("Xác nhận chủ tài khoản"){
                    SecureField("Khóa Admin hiện tại",text:$current)
                }
                Section {
                    if s.otp {Button("Tắt xác thực hai bước",role:.destructive){operation="unenroll"}.disabled(current.isEmpty)}
                    else {
                        if seed.isEmpty {Button("Tạo mã thiết lập"){seed=random("ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",32)}}
                        else {
                            Text(seed).font(.footnote.monospaced()).textSelection(.enabled).privacySensitive()
                            SecureField("Nhập 6 số từ ứng dụng xác thực",text:$code).keyboardType(.numberPad)
                            Button("Xác nhận và bật"){operation="enroll"}.disabled(code.count != 6 || current.isEmpty)
                        }
                    }
                } header:{Text("Xác thực hai bước · "+(s.otp ? "Bật":"Tắt"))}
                footer:{Text("Lưu mã thiết lập ở nơi an toàn rồi thêm vào ứng dụng xác thực theo thời gian. Chỉ bật sau khi có mã dự phòng. Khi bật, phiên cũ và Admin 134 sẽ mất quyền.")}
                Section {
                    Button("Tạo khóa mới trên máy"){next=random("0123456789abcdef",64);saved=false}
                    if !next.isEmpty {
                        Text(next).textSelection(.enabled).font(.footnote.monospaced()).privacySensitive()
                        Toggle("Đã lưu khóa mới an toàn",isOn:$saved)
                        Button("Đổi khóa",role:.destructive){operation="rotate"}.disabled(!saved || current.isEmpty)
                    }
                } header:{Text("Đổi khóa quản trị")}
            }
        }.adminCanvas().disabled(busy).task {await load("")}
        .alert("Xác nhận bảo mật",isPresented:Binding(get:{!operation.isEmpty},set:{if !$0 {operation=""}}),presenting:operation){op in
            Button("Hủy",role:.cancel){}
            Button("Xác nhận",role:.destructive){Task {await load(op)}}
        } message:{op in Text(op=="logout" ? "Phiên được chọn sẽ bị thu hồi.":"Các phiên khác sẽ bị thu hồi. Kiểm tra lại thông tin đăng nhập đã lưu.")}
    }
    private func random(_ alphabet:String,_ length:Int)->String {
        let table=Array(alphabet)
        var rng=SystemRandomNumberGenerator()
        return String((0..<length).map{_ in table[Int.random(in:table.indices,using:&rng)]})
    }
    private func load(_ op:String) async {
        busy=true;problem=""
        defer {busy=false}
        do {
            if !op.isEmpty {
                var args=[String:Any]()
                if op=="logout" {args["id"]=target}
                else {args=["key":current,"next":next,"seed":seed,"code":code]}
                let _:Receipt=try await admin.api(op,args)
                current="";next="";seed="";code="";saved=false
                problem="Đã cập nhật bảo mật."
            }
            state=try await admin.api("sessions")
        } catch {problem=error.localizedDescription}
    }
}
