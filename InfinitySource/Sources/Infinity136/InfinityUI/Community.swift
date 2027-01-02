import SwiftUI

@MainActor struct CommunityButton:View {
    @ObservedObject var access:DeviceAccess
    @State private var show=false
    @State private var entries=[JournalEntry]()
    @State private var message=""
    @State private var problem=""
    @State private var busy=false
    @AppStorage("Infinity.optInMetrics") private var opt=false
    var body:some View {
        Button {show=true} label:{Label("Bảng tin và hỗ trợ",systemImage:"bubble.left.and.bubble.right").frame(minHeight:40)}
        .sheet(isPresented:$show){
            NavigationStack {
                List {
                    if busy {ProgressView()}
                    if !problem.isEmpty {Text(problem).foregroundColor(.orange)}
                    Section {
                        TextField("Nội dung, tối đa 800 ký tự",text:$message,axis:.vertical).lineLimit(2...7)
                        Button("Gửi cho Admin") {Task {await fetch(nil,nil,true)}}.disabled(message.isEmpty || message.count>800)
                    } header:{Text("Yêu cầu hỗ trợ")} footer:{Text("Tin kèm ID Infinity. Phản hồi của Admin sẽ nằm trong Hộp thư.")}
                    ForEach(entries){e in
                        Section {
                            Text(verbatim:e.title).font(.headline)
                            if !e.detail.isEmpty {Text(verbatim:e.detail)}
                            if e.kind=="support" {Text(e.closed==1 ? "Đã xử lý":"Đang chờ").foregroundColor(.secondary)}
                            if e.kind=="poll" {
                                if e.voted==nil {
                                    Button("Đồng ý"){Task {await fetch(e,1)}}
                                    Button("Không đồng ý"){Task {await fetch(e,0)}}
                                } else {Text("Đồng ý \(e.yes) · Không đồng ý \(e.no)")}
                            }
                            if let link=e.link {
                                if !e.extra.isEmpty {RemotePicture(location:e.extra)}
                                Link((e.owner.isEmpty ? "Mở":"Xem thêm")+" · "+(link.host ?? ""),destination:link)
                            } else if !e.extra.isEmpty {RemotePicture(location:e.extra)}
                        } header:{Text(e.date)}
                    }
                    Section {
                        Toggle("Gửi thống kê sử dụng",isOn:$opt).onChange(of:opt){v in if v {access.metric("open")}}
                    } footer:{Text("Tự nguyện. Máy chủ xác thực máy và cộng tổng theo ngày, phiên bản, lượt mở và nhóm lỗi. Không đính kèm nội dung tệp.")}
                }.disabled(busy).navigationTitle("Trung tâm").navigationBarTitleDisplayMode(.inline)
                .toolbar {ToolbarItem(placement:.confirmationAction){Button("Đóng"){show=false}}}
                .task {await fetch()}.refreshable {await fetch()}
            }
        }
    }
    private func fetch(_ entry:JournalEntry?=nil,_ vote:Int?=nil,_ send:Bool=false) async {
        guard !busy else{return}
        busy=true;problem=""
        defer {busy=false}
        do {
            if send {let _:SharedReceipt=try await access.community("support",["text":message]);message=""}
            if let e=entry,let vote {let _:SharedReceipt=try await access.community("vote",["seq":e.seq,"vote":vote])}
            let page:JournalPage=try await access.community("community")
            entries=page.items
        } catch {problem=error.localizedDescription}
    }
}

private struct RemotePicture:View {
    let location:String
    @State private var display=false
    var body:some View {
        if let url=URL(string:location),url.scheme=="https",let host=url.host {
            if display {
                AsyncImage(url:url){phase in
                    if let image=phase.image {image.resizable().scaledToFit()}
                    else if phase.error != nil {Text("Ảnh không khả dụng.")}
                    else {ProgressView()}
                }.frame(maxHeight:240)
            } else {Button("Tải ảnh từ "+host){display=true}}
        }
    }
}
