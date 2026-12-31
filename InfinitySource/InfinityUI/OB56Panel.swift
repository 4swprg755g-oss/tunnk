import SwiftUI

struct OB56Panel: View {
    @EnvironmentObject private var store:FloatingControlsStore
    @State private var expanded = false
    @State private var testID:UUID?
    @State private var elapsed:Int?
    private var running:Bool { store.ob56State == .running }

    private func field<T>(_ key:WritableKeyPath<SharedConfig,T>) -> Binding<T> {
        Binding(get:{ store.ob56[keyPath:key] },set:{ value in
            var config = store.ob56
            config[keyPath:key] = value
            store.updateOB56(config)
            elapsed = nil
            testID = nil
        })
    }

    private var heading:some View {
        HStack(spacing:12) {
            RoundIcon(name:"waveform.path")
            VStack(alignment:.leading,spacing:4) {
                Text("OB56 Net").font(.headline).foregroundColor(.white)
                Text(store.ob56.label).font(.caption).monospacedDigit().foregroundColor(Ink.muted)
            }
            Spacer(minLength:2)
            Text(store.ob56State.label).font(.caption.bold()).lineLimit(1).minimumScaleFactor(0.75)
                .foregroundColor(running ? Color.accentColor : .white)
                .padding(.horizontal,9).padding(.vertical,6)
                .background(Color.accentColor.opacity(running ? 0.18 : 0.07),in:Capsule())
        }.padding(.trailing,5)
    }
    private var profile:some View {
        VStack(alignment:.leading,spacing:14) {
            Picker("Chế độ chờ",selection:field(\.mode)) {
                Text("FakeLag").tag(SharedConfig.Mode.dynamic)
                Text("Ping cao").tag(SharedConfig.Mode.fixed)
            }.pickerStyle(.segmented)
            if store.ob56.mode == .dynamic {
                FLSlider(label:"Độ trễ",limit:2000,value:field(\.delayMs))
                FLSlider(label:"Dao động",limit:500,signed:true,value:field(\.jitterMs))
            } else {
                FLSlider(label:"Độ trễ cố định",limit:3000,value:field(\.pingMs))
            }
            Text("Chỉ làm chậm thao tác xem IP và tải thời tiết trong Infinity. Phép thử đo thời gian chờ trên máy, không đo ping máy chủ.").hint()
        }
    }
    private var actions:some View {
        VStack(spacing:12) {
            HStack(spacing:10) {
                Button(store.ob56State == .stopped ? "Bắt đầu" : "Dừng") {
                    if store.ob56State == .stopped { store.startOB56() }
                    else { store.stopDelay() }
                }.buttonStyle(AccentButton())
                Button("Đặt lại 3 giây") { store.resetOB56() }
                    .buttonStyle(.bordered).disabled(!running)
            }
            if store.ob56State == .resetting {
                Text("Đang bỏ độ trễ trong 3 giây. Nhấn Dừng để hủy bật lại.").hint()
            }
            Button {
                elapsed = nil
                testID = UUID()
            } label: {
                HStack {
                    Label("Thử tại chỗ",systemImage:"stopwatch")
                    Spacer(minLength:6)
                    if let elapsed { Text("\(elapsed) ms").monospacedDigit() }
                    if testID != nil { ProgressView().controlSize(.small) }
                }.font(.subheadline.weight(.medium)).frame(minHeight:44)
            }.disabled(!running || testID != nil)
            .task(id:testID) {
                guard let id = testID else { return }
                let t = ContinuousClock.now
                do {
                    try await InfinityRequestDelay.shared.beforeRequest()
                    try Task.checkCancellation()
                    guard id == testID, store.ob56State == .running else { return }
                    let time = t.duration(to:.now).components
                    elapsed = Int(time.seconds * 1000 + time.attoseconds / 1_000_000_000_000_000)
                    testID = nil
                } catch { if id == testID { testID = nil } }
            }
        }
    }
    var body:some View {
        DisclosureGroup(isExpanded:$expanded) {
            VStack(alignment:.leading,spacing:14) {
                profile
                actions
            }.padding(.top,14)
        } label: { heading }
        .onChange(of:store.ob56State) { _ in testID=nil; elapsed=nil }
        .onChange(of:expanded) { if !$0 { testID=nil } }
        .surface(14)
    }
}
