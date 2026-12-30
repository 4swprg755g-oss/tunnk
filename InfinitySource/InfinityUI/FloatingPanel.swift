import SwiftUI
import UIKit
import Network

private final class ConnectionPath: ObservableObject {
    @Published private(set) var label = "Đang kiểm tra đường mạng…"
    private let monitor = NWPathMonitor()
    init() {
        monitor.pathUpdateHandler = { [weak self] path in
            let text: String
            if path.status != .satisfied { text = "Chưa có đường mạng khả dụng" }
            else if path.usesInterfaceType(.wifi) { text = "Đang dùng Wi-Fi" }
            else if path.usesInterfaceType(.cellular) { text = "Đang dùng dữ liệu di động" }
            else { text = "Đang dùng đường mạng khác" }
            DispatchQueue.main.async { [weak self] in self?.label = text }
        }
        monitor.start(queue:DispatchQueue(label:"Infinity.activePath"))
    }
    deinit { monitor.cancel() }
}

private struct KeyFace: View {
    let item:FloatingControl
    var size:CGFloat? = nil
    var active = false
    var body:some View {
        let d = size ?? CGFloat(item.diameter)
        let panel = item.action == .panel || item.action == .boost
        let tint = item.action == .boost ? Ink.rgb(0x69BEFF) : Ink.rgb(0x4BEF91)
        let tone = panel && active ? tint : Ink.rgb(item.color)
        let show = item.showText && d >= 44
        return VStack(spacing:2) {
            if panel && show && item.icon.isEmpty {
                Text(item.caption).font(.system(size:d * 0.32,weight:.heavy,design:.rounded))
                    .lineLimit(1).minimumScaleFactor(0.44).frame(width:d*0.84)
                if active { Circle().fill(Ink.canvas).frame(width:5,height:5) }
            } else {
                Image(systemName:active && !panel ? "stop.fill" : item.symbol)
                    .font(.system(size:d * (show ? 0.31 : 0.41),weight:.semibold))
                if show {
                    Text(active && !panel ? "Dừng" : item.caption)
                        .font(.system(size:d*0.2,weight:.bold,design:.rounded))
                        .monospacedDigit().lineLimit(1).minimumScaleFactor(0.65)
                        .frame(width:d*0.82)
                }
            }
        }
        .frame(width:d,height:d)
        .foregroundColor(active ? Ink.canvas : tone)
        .background(active ? tone : Ink.canvas,in:Circle())
        .background(.ultraThinMaterial,in:Circle())
        .overlay(Circle().fill(LinearGradient(colors:[tone.opacity(0.22),tone.opacity(0.025)],startPoint:.topLeading,endPoint:.bottomTrailing)))
        .overlay(Circle().stroke(tone.opacity(active ? 1 : 0.65),lineWidth:1.5))
        .shadow(color:Color.black.opacity(0.32),radius:6,y:3)
    }
}

struct FloatingButtons: View {
    let manage: () -> Void
    @EnvironmentObject private var model:FloatingControlsStore
    private func board(_ bounds:CGSize) -> some View {
        let positions = model.board.positions(bounds)
        return ZStack(alignment:.topLeading) {
            ForEach(model.board.buttons) { item in
                if let point = positions[item.id] {
                    MovableKey(item:item,point:point,bounds:bounds) {
                        model.activate(item,manage:manage)
                    }
                }
            }
        }
    }
    var body:some View {
        GeometryReader { proxy in
            if model.board.shown { board(proxy.size) }
        }
        .sheet(item:$model.edit) { draft in
            KeyEditor(draft)
        }
        .confirmationDialog("Xóa nút nổi?",isPresented:Binding(get:{model.removal != nil},set:{ if !$0 { model.removal = nil } }),
                            titleVisibility:.visible,presenting:model.removal) { item in
            Button("Xóa " + item.title,role:.destructive) { model.delete(item) }
            Button("Hủy",role:.cancel) {}
        }
    }
}

private struct MovableKey: View {
    let item:FloatingControl
    let point:CGPoint
    let bounds:CGSize
    let activate:()->Void
    @EnvironmentObject private var model:FloatingControlsStore
    @EnvironmentObject private var boost:NetBoost
    @GestureState private var delta = CGSize.zero
    private var gesture:some Gesture {
        DragGesture(minimumDistance:7,coordinateSpace:.global)
            .updating($delta) { value,offset,_ in offset = value.translation }
            .onEnded { value in
                let target = CGPoint(x:point.x+value.translation.width,y:point.y+value.translation.height)
                model.move(item.id,target,in:bounds)
            }.exclusively(before:TapGesture())
            .onEnded { action in if case .second = action { activate() } }
    }
    var body:some View {
        let r = CGFloat(item.diameter/2)
        let anchor = CGPoint(x:max(r,min(bounds.width-r,point.x+delta.width)),
                             y:max(r,min(bounds.height-r,point.y+delta.height)))
        let isOpen = model.panelID == item.id
        let active = item.action == .boost ? boost.enabled : model.running == item.id
        return ZStack(alignment:.topLeading) {
            KeyFace(item:item,active:active)
                .opacity(delta == .zero ? item.opacity : 1)
                .contentShape(Circle())
                .gesture(gesture)
                .contextMenu {
                    Button { model.edit = item } label: { Label("Sửa nút",systemImage:"pencil") }
                    Button { model.edit = model.board.duplicate(item) } label: { Label("Nhân bản",systemImage:"plus.square.on.square") }
                    Button { model.visibility(item) } label: { Label("Ẩn nút",systemImage:"eye.slash") }
                    Button(role:.destructive) { model.removal = item } label: { Label("Xóa nút",systemImage:"trash") }
                }
                .accessibilityElement(children:.ignore)
                .accessibilityLabel(item.title + ", " + item.detail)
                .accessibilityAddTraits(.isButton)
                .accessibilityAction { activate() }
                .accessibilityAction(named:Text("Sửa nút")) { model.edit = item }
                .accessibilityAction(named:Text("Xóa nút")) { model.removal = item }
                .accessibilityValue(active ? "Đang bật" : "Đang tắt")
                .position(anchor)

            if isOpen {
                let rect = QuickPanelLayout.frame(around:anchor,diameter:item.diameter,
                                                  in:bounds,compact:item.action == .boost)
                Group {
                    if item.action == .boost { QuickBoostPanel(item:item) }
                    else { QuickLagPanel(item:item) }
                }
                .frame(width:rect.width,height:rect.height)
                .position(x:rect.midX,y:rect.midY)
            }
        }
        .frame(width:bounds.width,height:bounds.height,alignment:.topLeading)
        .zIndex(isOpen ? 2 : (delta == .zero ? 0 : 1))
    }
}

private struct QuickBoostPanel: View {
    let item:FloatingControl
    @EnvironmentObject private var model:FloatingControlsStore
    @EnvironmentObject private var boost:NetBoost
    private let blue = Ink.rgb(0x69BEFF)

    private var latest:some View {
        VStack(alignment:.leading,spacing:5) {
            if let reading = boost.latest {
                HStack {
                    Text(reading.source == .publicIP ? "IP công cộng" : "Thời tiết")
                    Spacer(minLength:4)
                    Text(reading.success ? "\(reading.milliseconds) ms" : "Lỗi mạng")
                        .foregroundColor(reading.success ? blue : .orange).monospacedDigit()
                }.font(.footnote.bold())
                Text(reading.priorityRequested ? "Lần gần nhất · NB bật" : "Lần gần nhất · NB tắt")
                    .font(.caption).foregroundColor(Ink.muted)
            } else {
                Text("Trong Cài đặt, làm mới thời tiết hoặc xem IP để đo thời gian phản hồi.")
                    .font(.caption).foregroundColor(Ink.muted)
            }
        }
        .frame(maxWidth:.infinity,alignment:.leading).padding(10)
        .background(blue.opacity(0.09),in:RoundedRectangle(cornerRadius:12))
    }
    var body:some View {
        VStack(spacing:0) {
            HStack(spacing:8) {
                Image(systemName:"bolt.circle.fill").foregroundColor(blue)
                Text(item.title).font(.headline).lineLimit(1).minimumScaleFactor(0.75)
                Spacer(minLength:0)
                Button { model.panelID = nil } label: {
                    Image(systemName:"xmark").font(.system(size:13,weight:.bold))
                        .frame(width:30,height:30).background(.white.opacity(0.10),in:Circle())
                        .frame(width:44,height:44)
                }.buttonStyle(.plain).accessibilityLabel("Đóng NetBoost")
            }.padding(.leading,15).padding(.trailing,4)
            ScrollView(showsIndicators:false) {
                VStack(alignment:.leading,spacing:10) {
                    Toggle("Ưu tiên phản hồi",isOn:Binding(get:{boost.enabled},set:{ model.enableBoost(item.id,$0) }))
                        .font(.subheadline.weight(.semibold)).tint(blue)
                    Text("Chỉ áp dụng khi bạn tải thời tiết hoặc xem IP trong Infinity. Kết quả đo trừ thời gian chờ của FL.")
                        .font(.caption).foregroundColor(Ink.muted).fixedSize(horizontal:false,vertical:true)
                    latest
                }.padding(.horizontal,14).padding(.bottom,12)
            }
        }
        .padding(.top,4).foregroundColor(.white)
        .background(Ink.panel,in:RoundedRectangle(cornerRadius:22,style:.continuous))
        .overlay(RoundedRectangle(cornerRadius:22,style:.continuous)
            .stroke(boost.enabled ? blue.opacity(0.72) : Ink.stroke,lineWidth:1))
        .shadow(color:.black.opacity(0.42),radius:14,y:6)
    }
}

private struct FLSlider: View {
    let label:String
    let limit:Int
    var signed = false
    @Binding var value:Int

    private var readout:String { (signed ? "±" : "") + "\(value) ms" }
    var body:some View {
        VStack(spacing:2) {
            HStack {
                Text(label).foregroundColor(.white)
                Spacer()
                Text(readout).monospacedDigit().foregroundColor(.accentColor)
            }.font(.subheadline.weight(.medium))
            Slider(value:Binding(get:{ Double(value) },set:{ value = Int($0.rounded()) }),
                   in:0...Double(limit),step:1)
                .accessibilityLabel(label).accessibilityValue(readout)
        }
    }
}

private struct QuickLagPanel: View {
    let item:FloatingControl
    @EnvironmentObject private var model:FloatingControlsStore
    @State private var probe:UUID?
    @State private var measurement:String?
    private var enabled:Bool { model.running == item.id }
    private var header:some View {
        HStack(spacing:8) {
            Text(item.name.isEmpty ? "fakelag" : item.name)
                .font(.system(.headline,design:.rounded)).lineLimit(1).minimumScaleFactor(0.72)
            Spacer(minLength:0)
            Toggle("Bật độ trễ",isOn:Binding(get:{enabled},set:{ model.enablePanel(item.id,$0) }))
                .labelsHidden().tint(.green)
            Button { model.panelID = nil } label: {
                Image(systemName:"xmark").font(.system(size:13,weight:.bold))
                    .frame(width:30,height:30).background(.white.opacity(0.10),in:Circle())
                    .frame(width:44,height:44)
            }.buttonStyle(.plain).accessibilityLabel("Đóng bảng")
        }
    }
    private var testRow:some View {
        Button {
            measurement = nil
            probe = UUID()
        } label: {
            HStack {
                if probe != nil { ProgressView().controlSize(.small) }
                else { Image(systemName:"stopwatch") }
                Text(probe == nil ? "Thử tại chỗ" : "Đang thử…")
                Spacer(minLength:4)
                Text(measurement ?? (enabled ? "Bật" : "Tắt")).monospacedDigit()
            }.font(.footnote.bold()).padding(.horizontal,12)
                .frame(minHeight:42).background(Color.accentColor.opacity(0.12),in:RoundedRectangle(cornerRadius:12))
        }
        .disabled(!enabled || probe != nil)
        .task(id:probe) {
            guard let current = probe else { return }
            let begin = ContinuousClock.now
            do {
                try await InfinityRequestDelay.shared.beforeRequest()
                let dt = begin.duration(to:ContinuousClock.now).components
                try Task.checkCancellation()
                guard current == probe else { return }
                measurement = "\(dt.seconds * 1000 + dt.attoseconds / 1_000_000_000_000_000) ms"
            } catch {}
            if current == probe { probe = nil }
        }
        .onChange(of:enabled) { _ in probe = nil; measurement = nil }
        .onChange(of:item.detail) { _ in probe = nil; measurement = nil }
    }
    var body:some View {
        VStack(spacing:4) {
            header.padding(.leading,14).padding(.trailing,4)
            ScrollView(showsIndicators:false) {
                VStack(alignment:.leading,spacing:12) {
                    FLSlider(label:"Độ trễ",limit:1000,value:Binding(
                        get:{item.delayMS},set:{model.adjust(item.id,delay:$0)}))
                    FLSlider(label:"Dao động",limit:300,signed:true,value:Binding(
                        get:{item.jitterMS},set:{model.adjust(item.id,jitter:$0)}))
                    testRow
                    Text("Chỉ áp dụng cho thời tiết và IP trong Infinity.")
                        .font(.caption).foregroundColor(Ink.muted).fixedSize(horizontal:false,vertical:true)
                }.padding(.horizontal,16).padding(.bottom,12)
            }
        }
        .padding(.top,4).foregroundColor(.white)
        .background(Ink.panel,in:RoundedRectangle(cornerRadius:22,style:.continuous))
        .overlay(RoundedRectangle(cornerRadius:22,style:.continuous)
            .stroke(enabled ? Color.green.opacity(0.65) : Ink.stroke,lineWidth:1))
        .shadow(color:.black.opacity(0.42),radius:14,y:6)
    }
}

struct FloatingSettingsEntry: View {
    @EnvironmentObject private var model:FloatingControlsStore
    @State private var panel = false
    var body:some View {
        VStack(alignment:.leading,spacing:10) {
            Toggle(isOn:Binding(get:{model.board.shown},set:model.setShown)) {
                Label("Nút nổi",systemImage:"circle.grid.2x2.fill").font(.headline)
            }
            Button { panel = true } label: {
                HStack {
                    Text("Quản lý nút • \(model.board.buttons.count)")
                    Spacer()
                    Image(systemName:"chevron.right")
                }.frame(minHeight:36)
            }
        }.surface().sheet(isPresented:$panel) { FloatingPanel(inTab:false) }
    }
}

struct FloatingPanel: View {
    let inTab:Bool
    @EnvironmentObject private var model:FloatingControlsStore
    @Environment(\.dismiss) private var dismiss
    @EnvironmentObject private var boost:NetBoost
    @StateObject private var path = ConnectionPath()
    @State private var editor:FloatingControl?
    @State private var remove:FloatingControl?
    private var visible:Int { model.board.buttons.filter(\.visible).count }

    private var header:some View {
        VStack(alignment:.leading,spacing:15) {
            HStack(spacing:8) {
                VStack(alignment:.leading,spacing:6) {
                    Text("fakelag").font(.system(size:29,weight:.bold,design:.rounded))
                    Label(path.label,systemImage:"network").font(.caption.weight(.medium))
                        .foregroundColor(Ink.muted).fixedSize(horizontal:false,vertical:true)
                }
                Spacer(minLength:4)
                Button { editor = FloatingControl() } label: {
                    Label("Thêm nút",systemImage:"plus").font(.subheadline.bold())
                        .padding(.horizontal,15).frame(minHeight:44)
                        .foregroundColor(Ink.canvas).background(Color.accentColor,in:Capsule())
                }.buttonStyle(.plain)
            }
            HStack {
                VStack(alignment:.leading,spacing:4) {
                    Text("Nút nổi trong Infinity").font(.headline)
                    Text(model.board.shown ? "\(visible) / \(model.board.buttons.count) nút đã chọn" : "Đã ẩn tất cả nút")
                        .font(.caption).foregroundColor(Ink.muted)
                }
                Spacer()
                Toggle("Hiện nút nổi",isOn:Binding(get:{model.board.shown},set:model.setShown)).labelsHidden()
            }.surface()
        }
    }
    private func row(_ item:FloatingControl) -> some View {
        HStack(spacing:9) {
            Button { editor = item } label: {
                HStack(spacing:12) {
                    KeyFace(item:item,size:46,active:item.action == .boost ? boost.enabled : model.running == item.id)
                    VStack(alignment:.leading,spacing:4) {
                        Text(item.title).font(.system(.headline,design:.rounded)).foregroundColor(.white)
                        Text(item.detail == item.title ? "Chạm để sửa" : item.detail)
                            .font(.caption).foregroundColor(Ink.muted)
                    }.lineLimit(2).multilineTextAlignment(.leading)
                    Spacer(minLength:0)
                }.contentShape(Rectangle())
            }.buttonStyle(.plain)
            Button { model.visibility(item) } label: {
                Image(systemName:item.visible ? "eye" : "eye.slash").foregroundColor(item.visible ? Color.accentColor : Ink.muted)
                    .frame(width:38,height:44)
            }.accessibilityLabel(item.visible ? "Ẩn " + item.title : "Hiện " + item.title)
            Menu {
                Button { editor = item } label: { Label("Sửa nút",systemImage:"pencil") }
                Button { editor = model.board.duplicate(item) } label: { Label("Nhân bản",systemImage:"plus.square.on.square") }
                Button(role:.destructive) { remove = item } label: { Label("Xóa nút",systemImage:"trash") }
            } label: {
                Image(systemName:"ellipsis.circle").font(.title3).frame(width:36,height:44)
            }.accessibilityLabel("Tùy chọn " + item.title)
        }.surface(13)
    }
    private var library:some View {
        ScrollView(showsIndicators:false) {
            VStack(alignment:.leading,spacing:14) {
                header
                Text("FL điều chỉnh thời gian chờ. NB đề nghị iOS ưu tiên phản hồi. Cả hai chỉ áp dụng trong Infinity.").hint()
                if let nb = model.board.buttons.first(where:{ $0.action == .boost && $0.visible }), model.board.shown {
                    Toggle(isOn:Binding(get:{boost.enabled},set:{ model.enableBoost(nb.id,$0) })) {
                        VStack(alignment:.leading,spacing:4) {
                            Label("NetBoost",systemImage:"bolt.circle.fill").font(.headline)
                            Text("Dùng chung cho mọi nút NB").font(.caption).foregroundColor(Ink.muted)
                        }
                    }.tint(Ink.rgb(0x69BEFF)).surface()
                }
                if let running = model.running,
                   let item = model.board.buttons.first(where:{$0.id == running}) {
                    HStack {
                        VStack(alignment:.leading,spacing:5) {
                            Label(item.title,systemImage:"waveform.path.ecg").font(.headline)
                            if let end = model.ends {
                                TimelineView(.periodic(from:.now,by:0.1)) { tick in
                                    let remaining = max(0,end.timeIntervalSince(tick.date))
                                    Text(String(format:"%.1f s",remaining)).monospacedDigit().foregroundColor(.accentColor)
                                }
                            } else {
                                Text(item.detail).monospacedDigit().foregroundColor(.green)
                            }
                        }
                        Spacer()
                        Button("Dừng ngay") { model.stopDelay() }.buttonStyle(.bordered)
                    }.surface()
                }
                if model.board.buttons.isEmpty {
                    VStack(spacing:12) {
                        Image(systemName:"circle.dashed").font(.system(size:42)).foregroundColor(.accentColor)
                        Text("Chưa có nút nổi").font(.headline)
                        Text("Chọn Thêm nút để đặt tên, chọn tác vụ và kiểu hiển thị.").hint().multilineTextAlignment(.center)
                    }.frame(maxWidth:.infinity).padding(.vertical,30).surface()
                } else {
                    Text("NÚT CỦA BẠN").smallTitle().padding(.top,4)
                    ForEach(model.board.buttons) { item in row(item) }
                    Text("Kéo nút nổi để đổi vị trí. Nhấn giữ để sửa, nhân bản hoặc xóa. Biểu tượng mắt chỉ ẩn nút.").hint()
                }
            }.padding(16).padding(.bottom,72)
        }
    }
    var body:some View {
        Group {
            if inTab { library }
            else {
                NavigationStack {
                    library.background(Ink.canvas.ignoresSafeArea())
                        .navigationBarTitleDisplayMode(.inline)
                        .toolbar { ToolbarItem(placement:.confirmationAction) { Button("Xong") { dismiss() } } }
                }
            }
        }
        .sheet(item:$editor) { item in KeyEditor(item) }
        .confirmationDialog("Xóa nút nổi?",isPresented:Binding(get:{ remove != nil },set:{ if !$0 { remove = nil } }),
                            titleVisibility:.visible,presenting:remove) { item in
            Button("Xóa " + item.title,role:.destructive) { model.delete(item) }
            Button("Hủy",role:.cancel) {}
        }
    }
}

private struct KeyEditor: View {
    @EnvironmentObject private var model:FloatingControlsStore
    @Environment(\.dismiss) private var dismiss
    @State private var draft:FloatingControl
    @State private var confirmDelete = false
    init(_ item:FloatingControl) { _draft = State(initialValue:item) }
    private var existing:Bool { model.board.buttons.contains(where:{$0.id == draft.id}) }
    private var preview:some View {
        HStack(spacing:18) {
            KeyFace(item:draft).opacity(draft.opacity).frame(width:86,height:86)
            VStack(alignment:.leading,spacing:5) {
                Text(draft.title).font(.headline).lineLimit(2)
                Text(draft.detail).font(.subheadline).foregroundStyle(.secondary)
            }
            Spacer(minLength:0)
        }
        .padding(.horizontal,16).padding(.vertical,9)
        .background(LinearGradient(colors:[Ink.rgb(draft.color).opacity(0.17),Ink.panel],startPoint:.topLeading,endPoint:.bottomTrailing),in:RoundedRectangle(cornerRadius:20))
        .padding(.horizontal,16).padding(.top,8)
    }
    private var actionSection:some View {
        Section {
            TextField("Tên nút · " + draft.action.defaultLabel,text:$draft.name)
                .onChange(of:draft.name) { text in
                    if text.count > 16 { draft.name = String(text.prefix(16)) }
                }
            Picker("Khi chạm",selection:$draft.action) {
                ForEach(FloatingAction.allCases) { a in Label(a.title,systemImage:a.symbol).tag(a) }
            }.pickerStyle(.menu)
            if draft.action == .panel {
                FLSlider(label:"Độ trễ",limit:1000,value:$draft.delayMS)
                FLSlider(label:"Dao động",limit:300,signed:true,value:$draft.jitterMS)
            } else if draft.action == .pause {
                Stepper("Chờ \(FloatingAction.display(draft.ticks)) giây",value:$draft.ticks,in:0...50)
                Slider(value:Binding(get:{Double(draft.ticks)},set:{draft.ticks = Int($0.rounded())}),in:0...50,step:1)
                    .accessibilityLabel("Thời gian tạm dừng")
                    .accessibilityValue(FloatingAction.display(draft.ticks) + " giây")
            } else if draft.action == .delay {
                Stepper("Độ trễ \(draft.delayMS) ms",value:$draft.delayMS,in:0...5000,step:10)
                Slider(value:Binding(get:{Double(draft.delayMS)},set:{draft.delayMS = Int($0.rounded())}),in:0...5000,step:10)
                    .accessibilityLabel("Độ trễ, mili giây")
                Stepper("Dừng sau \(draft.duration) giây",value:$draft.duration,in:1...300)
            }
        } footer: {
            switch draft.action {
            case .panel: Text("Chạm nút để mở bảng. Bật công tắc để thử độ trễ của yêu cầu thời tiết và IP. Đóng bảng vẫn giữ công tắc. Ra khỏi Infinity sẽ dừng.")
            case .delay: Text("Chạm để trì hoãn từng yêu cầu thời tiết và IP mới trong thời gian đã chọn. Chạm lại để dừng ngay.")
            case .pause: Text("Tất cả yêu cầu thời tiết và IP mới cùng chờ đến hết giờ. Chạm lại hoặc dùng nút 0,0 giây để tiếp tục ngay.")
            case .boost: Text("Chạm NB để bật ưu tiên cho yêu cầu xem IP và cập nhật thời tiết thủ công. Mọi nút NB dùng chung một công tắc. Tốc độ thực tế phụ thuộc đường truyền.")
            case .manager: Text("Mở danh sách nút nổi trong tab fakelag.")
            }
        }
        .onChange(of:draft.action) { next in
            if !existing && next == .boost {
                draft.x = 0
                draft.y = 0.14
                if draft.color == FloatingControl.colors[0] { draft.color = FloatingControl.colors[1] }
            }
            draft.normalize()
        }
    }
    private var styleSection:some View {
        Section("Kiểu nút") {
            if !draft.icon.isEmpty {
                Button("Dùng kiểu mặc định") { draft.icon = "" }
            }
            LazyVGrid(columns:[GridItem(.adaptive(minimum:40),spacing:6)],spacing:8) {
                ForEach(FloatingControl.symbols,id:\.self) { icon in
                    Button { draft.icon = icon } label: {
                        Image(systemName:icon).font(.title3).frame(width:40,height:40)
                            .foregroundColor(draft.icon == icon ? Ink.canvas : .white)
                            .background(draft.icon == icon ? Ink.rgb(draft.color) : Ink.canvas,in:RoundedRectangle(cornerRadius:11))
                    }.buttonStyle(.plain).accessibilityLabel(icon)
                }
            }
            LazyVGrid(columns:[GridItem(.adaptive(minimum:36))],spacing:8) {
                ForEach(FloatingControl.colors,id:\.self) { color in
                    Button { draft.color = color } label: {
                        Circle().fill(Ink.rgb(color)).frame(width:32,height:32).overlay {
                            if draft.color == color { Image(systemName:"checkmark").font(.subheadline.bold()).foregroundColor(Ink.canvas) }
                        }.frame(width:36,height:40)
                    }.buttonStyle(.plain).accessibilityLabel("Màu " + String(format:"%06X",color))
                }
            }
            HStack { Text("Cỡ \(Int(draft.diameter))"); Slider(value:$draft.diameter,in:44...84,step:2) }
            HStack { Text("Độ rõ \(Int((draft.opacity*100).rounded()))%"); Slider(value:$draft.opacity,in:0.35...1,step:0.05) }
            Toggle("Hiện chữ trên nút",isOn:$draft.showText)
            Toggle("Hiện nút này",isOn:$draft.visible)
        }
    }
    var body:some View {
        NavigationStack {
            VStack(spacing:0) {
                preview
                Form {
                    actionSection
                    styleSection
                    if existing {
                        Button("Xóa nút",role:.destructive) { confirmDelete = true }
                    }
                }.scrollContentBackground(.hidden).scrollDismissesKeyboard(.interactively)
            }
            .background(Ink.canvas.ignoresSafeArea())
            .navigationTitle(existing ? "Sửa nút" : "Thêm nút").navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement:.cancellationAction) { Button("Hủy") { dismiss() } }
                ToolbarItem(placement:.confirmationAction) { Button("Lưu") { model.save(draft); dismiss() } }
            }
            .confirmationDialog("Xóa nút này khỏi Infinity?",isPresented:$confirmDelete,titleVisibility:.visible) {
                Button("Xóa nút",role:.destructive) { model.delete(draft); dismiss() }
                Button("Hủy",role:.cancel) {}
            }
        }
    }
}
