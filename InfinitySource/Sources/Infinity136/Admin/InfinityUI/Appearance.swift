import SwiftUI
import AVFoundation
import UniformTypeIdentifiers

@MainActor struct DesignPanel:View {
    @ObservedObject var admin:AdminSession
    @State private var ui=StudioData()
    @State private var ready=false
    @State private var save=false
    @State private var busy=false
    @State private var message=""
    private let options=Dictionary(uniqueKeysWithValues:AccessOptions.tabs+AccessOptions.presets+AccessOptions.features)
    var body:some View {
        Form {
            if busy {ProgressView()}
            if !message.isEmpty {Text(message).foregroundColor(Studio.gold)}
            if ready {
                Section("Trang chủ"){
                    TextField("Tên trang",text:$ui.headline)
                    TextField("Biểu ngữ",text:$ui.banner,axis:.vertical)
                    Toggle("Chỉ áp dụng cho nhóm Beta",isOn:$ui.beta)
                    Text("Khi bật Beta, máy ngoài nhóm dùng giao diện gốc. Các khóa riêng từng thiết bị vẫn có hiệu lực.").font(.caption)
                }
                Section("Kéo để sắp xếp thẻ"){
                    ForEach(ui.order,id:\.self){key in row(key,true)}
                        .onMove{ui.order.move(fromOffsets:$0,toOffset:$1)}
                }.environment(\.editMode,.constant(.active))
                Section("Mẫu hiển thị"){
                    ForEach(AccessOptions.presets.map{$0.0},id:\.self){key in row(key,true)}
                }
                Section("Khóa chức năng"){
                    ForEach(AccessOptions.features.map{$0.0},id:\.self){key in row(key,false)}
                }
                Button("Đặt lại bản nháp"){let r=ui.revision;ui=StudioData();ui.revision=r}
                Button("Phát hành thay đổi"){save=true}
            }
        }.adminCanvas().task {await load(false)}.disabled(busy)
        .alert("Phát hành giao diện?",isPresented:$save) {
            Button("Hủy",role:.cancel){}
            Button("Áp dụng"){Task {await load(true)}}
        } message:{Text(ui.beta ? "Chỉ các máy Beta nhận giao diện mới.":"Các máy sẽ nhận thay đổi khi đồng bộ.")}
    }
    private func row(_ key:String,_ title:Bool)->some View {
        let name=options[key] ?? key
        return HStack {
            if title {TextField(name,text:Binding(get:{ui.labels[key] ?? ""},set:{ui.labels[key]=String($0.prefix(32))}))}
            else {Text(name)}
            Spacer()
            if key != "settings" {
                Button {
                    if ui.hidden.contains(key) {ui.hidden.removeAll{$0==key}} else {ui.hidden.append(key)}
                } label:{Image(systemName:ui.hidden.contains(key) ? "eye.slash":"eye")}.buttonStyle(.borderless)
                    .accessibilityLabel(ui.hidden.contains(key) ? "Mở "+name:"Ẩn "+name)
            }
        }
    }
    private func load(_ write:Bool) async {
        busy=true
        defer {busy=false}
        do {
            if write {
                let data=try JSONEncoder().encode(ui)
                let args=try JSONSerialization.jsonObject(with:data) as? [String:Any] ?? [:]
                let _:Receipt=try await admin.api("design",args)
                message="Đã phát hành."
            }
            ui=try await admin.api("studio");ready=true
        } catch {message=error.localizedDescription}
    }
}
private let videoURL=FileManager.default.urls(for:.applicationSupportDirectory,in:.userDomainMask)[0].appendingPathComponent("admin-background.mp4")
struct GlassPanel:View {
    @AppStorage("admin.glass") private var glass=true
    @Environment(\.accessibilityReduceTransparency) private var reduced
    var body:some View {
        if glass && !reduced {Studio.panel.fill(.ultraThinMaterial).overlay(Studio.panel.fill(Studio.surface.opacity(0.48)))}
        else {Studio.panel.fill(Studio.surface)}
    }
}
final class StudioLayer:UIView {
    override class var layerClass:AnyClass {AVPlayerLayer.self}
    let player=AVQueuePlayer()
    var loop:AVPlayerLooper?
    func start(){
        guard let canvas=layer as? AVPlayerLayer else{return}
        canvas.videoGravity = .resizeAspectFill
        canvas.player=player;player.isMuted=true
        loop=AVPlayerLooper(player:player,templateItem:AVPlayerItem(url:videoURL))
        player.play()
    }
}
struct StudioVideo:UIViewRepresentable {
    func makeUIView(context:Context)->StudioLayer {let v=StudioLayer();v.start();return v}
    func updateUIView(_ uiView:StudioLayer,context:Context){}
    static func dismantleUIView(_ v:StudioLayer,coordinator:()){v.player.pause();v.loop=nil;v.player.removeAllItems()}
}
struct AppearancePanel:View {
    @AppStorage("admin.glass") private var glass=true
    @AppStorage("admin.video") private var video=""
    @AppStorage("admin.order") private var order="0123"
    @State private var pick=false
    @State private var problem=""
    private let names=["Thống kê","Biểu đồ","Truy cập nhanh","Nhắc việc"]
    var body:some View {
        Form {
            Section("Hiển thị"){
                Toggle("Thẻ kính mờ",isOn:$glass)
                Button("Chọn video từ Tệp"){pick=true}
                if !video.isEmpty {Button("Gỡ nền video",role:.destructive){video="";try? FileManager.default.removeItem(at:videoURL)}}
                Text("Video phát im lặng trên máy này. Bật Giảm chuyển động để tạm ẩn video.").font(.caption)
                if !problem.isEmpty {Text(problem).foregroundColor(.orange)}
            }
            Section("Kéo để sắp xếp Tổng quan"){
                ForEach(Array(order),id:\.self){c in Text(names[c.wholeNumberValue ?? 0])}
                    .onMove{source,dest in var a=Array(order);a.move(fromOffsets:source,toOffset:dest);order=String(a)}
                Button("Thứ tự ban đầu"){order="0123"}
            }.environment(\.editMode,.constant(.active))
        }.adminCanvas().fileImporter(isPresented:$pick,allowedContentTypes:[.mpeg4Movie]){result in
            Task {
            do {
                let url=try result.get()
                let scoped=url.startAccessingSecurityScopedResource()
                defer {if scoped {url.stopAccessingSecurityScopedResource()}}
                guard let n=try url.resourceValues(forKeys:[.fileSizeKey]).fileSize,n>0,n<=52428800,try await AVURLAsset(url:url).load(.isPlayable) else {throw AccessFailure("Chọn MP4 phát được, tối đa 50 MiB.")}
                try FileManager.default.createDirectory(at:videoURL.deletingLastPathComponent(),withIntermediateDirectories:true)
                try Data(contentsOf:url,options:.mappedIfSafe).write(to:videoURL,options:.atomic)
                video=UUID().uuidString;problem=""
            } catch {problem=error.localizedDescription}
            }
        }
    }
}
