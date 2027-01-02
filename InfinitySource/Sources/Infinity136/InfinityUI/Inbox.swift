import SwiftUI

struct InboxItem: Decodable, Identifiable, Equatable {
    let seq, sent, broadcast, opened:Int
    let body:String
    let audience:String?
    var id:Int { seq }
    var title:String { audience?.isEmpty==false ? "Tin nhóm từ Admin":(broadcast == 1 ? "Thông báo chung" : "Tin riêng từ Admin") }
    var symbol:String { broadcast == 1 ? "megaphone.fill" : "envelope.fill" }
}

@MainActor final class Inbox: ObservableObject {
    @Published private(set) var items:[InboxItem] = []
    @Published private(set) var seen=Set<Int>()
    @Published var hiddenThrough=0
    @Published private(set) var pending=false
    private var storageKey=""
    private var registered=false
    private var retrying=false
    private var key=""
    private struct Ack: Decodable { let seq:Int }
    var unread:[InboxItem] {items.filter{!seen.contains($0.id)}}
    func receive(_ messages:[InboxItem],id:String,key:String,registered:Bool) {
        let name="infinity.inbox.133."+id
        if name != storageKey {
            storageKey=name
            seen=Set(UserDefaults.standard.array(forKey:name) as? [Int] ?? [])
            hiddenThrough=0
        }
        self.key=key
        self.registered=registered
        let keep=Set(messages.map(\.id))
        let updated=seen.intersection(keep).union(messages.filter{$0.opened>0}.map(\.id))
        if updated != seen { seen=updated;persist() }
        if messages != items {items=messages}
        retry()
    }
    private func persist() {
        // Keep only receipt IDs, never the content of a private message.
        UserDefaults.standard.set(Array(seen),forKey:storageKey)
    }
    func read(_ item:InboxItem) {
        guard items.contains(where:{$0.id==item.id}) else {return}
        seen.insert(item.id)
        persist()
        retry()
    }
    private func retry() {
        guard registered,!retrying else {return}
        let ids=items.filter{$0.opened==0 && seen.contains($0.id)}.map(\.id)
        guard !ids.isEmpty else {pending=false;return}
        retrying=true
        let secret=key
        Task {
            defer {retrying=false}
            var failed=false
            for id in ids {
                do {
                    let ack:Ack=try await AccessAPI.shared.post("read",key:secret,body:["seq":id])
                    if ack.seq != id {failed=true}
                } catch {failed=true}
            }
            pending=failed
        }
    }
}

@MainActor struct InboxEntry:View {
    @ObservedObject var inbox:Inbox
    let banner:Bool
    @State private var showing=false
    var body:some View {
        ZStack {
            if banner {
                if let first=inbox.unread.first,first.id>inbox.hiddenThrough {
                    HStack(spacing:4) {
                        Button {showing=true} label:{
                            HStack(spacing:11) {
                                Image(systemName:first.symbol).foregroundColor(.mint)
                                VStack(alignment:.leading,spacing:3) {
                                    Text(first.title).font(.subheadline.bold())
                                    Text("\(inbox.unread.count) tin chưa đọc · Mở hộp thư")
                                        .font(.caption).foregroundColor(.secondary)
                                }
                                Spacer(minLength:0)
                            }.frame(minHeight:48).contentShape(Rectangle())
                        }
                        Button {inbox.hiddenThrough=first.id} label:{
                            Image(systemName:"xmark").font(.subheadline.bold()).frame(width:44,height:44)
                        }.accessibilityLabel("Ẩn thông báo")
                    }.buttonStyle(.plain).padding(.leading,16).padding(.vertical,5)
                        .background(.regularMaterial,in:RoundedRectangle(cornerRadius:19))
                        .overlay(RoundedRectangle(cornerRadius:19).stroke(.mint.opacity(0.4)))
                        .shadow(color:.black.opacity(0.26),radius:12,y:6)
                        .frame(maxWidth:450).padding(.horizontal,14).padding(.top,6)
                }
            } else {
                Button {showing=true} label:{
                    HStack {
                        Label("Hộp thư",systemImage:"tray.fill").bold()
                        Spacer()
                        Text(inbox.unread.isEmpty ? "Xem tin":String(inbox.unread.count)+" tin mới")
                        Image(systemName:"chevron.right").font(.caption)
                    }.frame(minHeight:44).contentShape(Rectangle())
                }.buttonStyle(.plain).foregroundColor(.mint)
            }
        }
        .sheet(isPresented:$showing){ InboxScreen(inbox:inbox) }
    }
}

@MainActor private struct InboxScreen:View {
    @ObservedObject var inbox:Inbox
    @Environment(\.dismiss) private var dismiss
    var body:some View {
        NavigationStack {
            ScrollView {
                LazyVStack(alignment:.leading,spacing:14) {
                    if inbox.items.isEmpty {
                        VStack(spacing:15) {
                            Image(systemName:"tray").font(.largeTitle).foregroundColor(.mint)
                            Text("Chưa có thông báo").font(.headline)
                        }.frame(maxWidth:.infinity).padding(.vertical,60)
                    }
                    if inbox.pending {
                        Text("Đã lưu trên máy. Infinity sẽ gửi lại xác nhận khi kết nối.")
                            .font(.footnote).foregroundColor(.orange)
                    }
                    ForEach(inbox.items) { item in
                        VStack(alignment:.leading,spacing:12) {
                            Label(item.title,systemImage:item.symbol).font(.headline).foregroundColor(.mint)
                            Text(verbatim:item.body).font(.body).textSelection(.enabled)
                                .fixedSize(horizontal:false,vertical:true).privacySensitive()
                            Divider()
                            HStack {
                                Text(Date(timeIntervalSince1970:Double(item.sent)).formatted(date:.abbreviated,time:.shortened))
                                    .font(.caption).foregroundColor(.secondary)
                                Spacer()
                                if inbox.seen.contains(item.id) {
                                    Label("Đã đọc",systemImage:"checkmark").foregroundColor(.secondary)
                                } else {
                                    Button("Đã đọc"){inbox.read(item)}.buttonStyle(.bordered).tint(.mint)
                                }
                            }.font(.footnote.bold())
                        }.padding(18).frame(maxWidth:.infinity,alignment:.leading)
                            .background(.white.opacity(0.08),in:RoundedRectangle(cornerRadius:20))
                    }
                    if !inbox.items.isEmpty {
                        Text("Bấm Đã đọc để xác nhận với Admin nếu máy đã đăng ký.")
                            .font(.footnote).foregroundColor(.secondary)
                    }
                }.padding(16).frame(maxWidth:640)
            }.background(Color(red:0.035,green:0.058,blue:0.095).ignoresSafeArea())
                .refreshable {await DeviceAccess.shared.refresh()}
                .navigationTitle("Hộp thư").navigationBarTitleDisplayMode(.inline)
                .toolbar {ToolbarItem(placement:.confirmationAction){Button("Xong"){dismiss()}}}
        }.preferredColorScheme(.dark).tint(.mint)
    }
}
