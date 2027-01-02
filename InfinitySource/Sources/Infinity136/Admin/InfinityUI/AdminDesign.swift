import SwiftUI

// Shared surfaces keep the user's optional background beneath the same legible tiles.
enum Studio {
    static let base=Color(red:0.038,green:0.052,blue:0.084)
    static let surface=Color(red:0.088,green:0.111,blue:0.164)
    static let mint=Color(red:0.40,green:0.93,blue:0.79)
    static let sky=Color(red:0.47,green:0.76,blue:1)
    static let iris=Color(red:0.73,green:0.67,blue:1)
    static let gold=Color(red:1,green:0.77,blue:0.45)
    static let sub=Color(red:0.65,green:0.71,blue:0.80)
    static let line=Color.white.opacity(0.075)
    static let panel=RoundedRectangle(cornerRadius:22,style:.continuous)
}
struct StudioBackdrop:View {
    @Environment(\.scenePhase) private var phase
    @Environment(\.accessibilityReduceMotion) private var reduced
    @AppStorage("admin.video") private var video=""
    @AppStorage("Infinity.admin.background") private var code=""
    var body:some View {
        ZStack {
            if code.isEmpty {
                Studio.base
                RadialGradient(colors:[Studio.sky.opacity(0.105),.clear],center:.topTrailing,startRadius:0,endRadius:410)
            } else {InfinityFill(code:code).overlay(Studio.base.opacity(0.36))}
            if phase == .active && !video.isEmpty && !reduced {StudioVideo().id(video).overlay(Color.black.opacity(0.65))}
        }.ignoresSafeArea().allowsHitTesting(false)
    }
}
extension View {
    func tile(_ padding:CGFloat=17)->some View {
        self.padding(padding).frame(maxWidth:.infinity,alignment:.leading)
            .background(GlassPanel())
            .overlay(Studio.panel.stroke(Studio.line))
    }
    func studioField()->some View {
        self.padding(.horizontal,14).frame(minHeight:50)
            .background(.black.opacity(0.23),in:RoundedRectangle(cornerRadius:14))
            .overlay(RoundedRectangle(cornerRadius:14).stroke(Studio.line))
    }
}
struct StudioPrimary:ButtonStyle {
    @Environment(\.isEnabled) private var enabled
    func makeBody(configuration:Configuration)->some View {
        configuration.label.font(.body.bold()).foregroundColor(Studio.base)
            .frame(maxWidth:.infinity,minHeight:50)
            .background(Studio.mint,in:RoundedRectangle(cornerRadius:16,style:.continuous))
            .opacity(enabled ? (configuration.isPressed ? 0.76 : 1):0.43)
    }
}
struct BrandMark:View {
    var size:CGFloat=42
    var body:some View {
        Image(systemName:"infinity").font(.system(size:size*0.54,weight:.heavy))
            .foregroundStyle(LinearGradient(colors:[Studio.mint,Studio.sky],startPoint:.topLeading,endPoint:.bottomTrailing))
            .frame(width:size,height:size)
            .background(Studio.mint.opacity(0.10),in:RoundedRectangle(cornerRadius:size*0.34))
            .accessibilityHidden(true)
    }
}
struct StudioIcon:View {
    let name:String
    var tint:Color=Studio.mint
    var body:some View {
        Image(systemName:name).font(.system(size:17,weight:.semibold))
            .foregroundColor(tint).frame(width:40,height:40)
            .background(tint.opacity(0.13),in:RoundedRectangle(cornerRadius:13,style:.continuous))
            .accessibilityHidden(true)
    }
}
struct ActionLine:View {
    let icon:String
    let tint:Color
    let title:String
    let subtitle:String
    var call:()->Void
    var body:some View {
        Button(action:call) {
            HStack(spacing:13) {
                StudioIcon(name:icon,tint:tint)
                VStack(alignment:.leading,spacing:4) {
                    Text(title).font(.subheadline.bold()).foregroundColor(.white)
                    Text(subtitle).font(.footnote).foregroundColor(Studio.sub).fixedSize(horizontal:false,vertical:true)
                }
                Spacer(minLength:0)
                Image(systemName:"chevron.right").font(.caption.bold()).foregroundColor(Studio.sub)
            }.padding(.vertical,12).contentShape(Rectangle())
        }.buttonStyle(.plain)
    }
}

struct Overview:View {
    let report:AdminSummary
    private var fraction:CGFloat {CGFloat(report.online)/CGFloat(max(report.total,1))}
    private var dial:some View {
        ZStack {
            Circle().stroke(.white.opacity(0.085),lineWidth:9)
            if report.online>0 {
                Circle().trim(from:0,to:fraction)
                    .stroke(AngularGradient(colors:[Studio.mint,Studio.sky,Studio.mint],center:.center),
                            style:StrokeStyle(lineWidth:9,lineCap:.round)).rotationEffect(.degrees(-90))
            }
            VStack(spacing:2) {
                Text(report.total==0 ? "–":String(Int((fraction*100).rounded()))+"%")
                    .font(.system(size:23,weight:.bold,design:.rounded)).monospacedDigit().minimumScaleFactor(0.65)
                Text("Online").font(.caption2.weight(.semibold)).foregroundColor(Studio.sub)
            }.padding(9)
        }.frame(width:95,height:95).padding(5).accessibilityHidden(true)
    }
    private func stat(_ icon:String,_ title:String,_ count:Int,_ tint:Color)->some View {
        VStack(alignment:.leading,spacing:6) {
            Image(systemName:icon).font(.callout.bold()).foregroundColor(tint)
            Text(count,format:.number).font(.title3.bold().monospacedDigit()).lineLimit(1).minimumScaleFactor(0.55)
            Text(title).font(.caption.weight(.medium)).foregroundColor(Studio.sub).lineLimit(2)
        }.frame(maxWidth:.infinity,alignment:.leading).accessibilityElement(children:.combine)
    }
    var body:some View {
        VStack(alignment:.leading,spacing:19) {
            HStack(spacing:10) {
                VStack(alignment:.leading,spacing:6) {
                    Text("Tổng thiết bị").font(.subheadline.weight(.medium)).foregroundColor(Studio.sub)
                    Text(report.total,format:.number).font(.system(size:42,weight:.bold,design:.rounded)).minimumScaleFactor(0.6).lineLimit(1)
                    Text("\(report.online) online").foregroundColor(Studio.mint).font(.footnote.bold())
                    Text("\(report.total-report.online) offline").foregroundColor(Studio.sub).font(.footnote)
                }
                Spacer(minLength:0)
                dial
            }
            Divider()
            HStack(alignment:.top,spacing:8) {
                stat("doc.badge.plus","Lượt tạo",report.creates,Studio.sky)
                stat("arrow.down.to.line","Tải / lưu",report.exports,Studio.iris)
                stat("clock","Hết hạn",report.expired,Studio.gold)
            }
        }.padding(21).background(
            LinearGradient(colors:[Color(red:0.085,green:0.214,blue:0.24),Studio.surface],startPoint:.topLeading,endPoint:.bottomTrailing),
            in:Studio.panel).overlay(Studio.panel.stroke(Studio.mint.opacity(0.16)))
    }
}

extension DeviceRecord {
    var displayName:String {nickname.isEmpty ? "Máy · "+String(id.suffix(6)):nickname}
}
struct DeviceRow:View {
    let record:DeviceRecord
    let now:Int
    var detail=false
    var body:some View {
        VStack(alignment:.leading,spacing:12) {
            HStack(spacing:12) {
                StudioIcon(name:"iphone",tint:record.online(now) ? Studio.mint : Studio.sub)
                    .overlay(alignment:.bottomTrailing) {
                        Circle().fill(record.online(now) ? Studio.mint:Color.gray)
                            .frame(width:10,height:10).overlay(Circle().stroke(Studio.surface,lineWidth:2))
                    }
                VStack(alignment:.leading,spacing:5) {
                    Text(verbatim:(record.star==1 ? "★ ":"")+record.displayName).font(.subheadline.bold()).lineLimit(detail ? 3:1)
                    Text((record.online(now) ? "Online":"Offline")+(record.build>0 ? " · v"+String(record.build):""))
                        .font(.caption).foregroundColor(Studio.sub)
                }
                Spacer(minLength:0)
                Text(record.status(at:now)).font(.caption.bold()).foregroundColor(record.color(at:now))
                    .padding(.horizontal,9).padding(.vertical,6).background(record.color(at:now).opacity(0.11),in:Capsule())
                    .fixedSize(horizontal:true,vertical:true)
            }
            if !record.tags.isEmpty {Text(verbatim:record.tags).font(.caption).foregroundColor(Studio.sky)}
            if record.mode=="full" && record.quota>0 && record.quota-record.used<=2 {
                Label("Còn tối đa 2 lượt",systemImage:"exclamationmark.circle").font(.caption).foregroundColor(Studio.gold)
            }
            if detail {
                Text(record.uuid).font(.footnote.monospaced()).textSelection(.enabled).foregroundColor(Studio.sub)
                Text("Tạo \(record.creates) · Tải / lưu \(record.exports) · Khóa \(record.locks.count) mục").font(.footnote)
                Text("Hạn dùng · "+record.end).font(.footnote).foregroundColor(Studio.sub)
            }
            HStack {
                Text(verbatim:record.cohort.isEmpty ? String(record.id.suffix(8)):record.cohort).lineLimit(1)
                Spacer()
                Text(record.limit).lineLimit(1).minimumScaleFactor(0.75)
            }.font(.caption.weight(.medium)).foregroundColor(Studio.sub)
        }.contentShape(Rectangle())
    }
}
