import SwiftUI

struct ExpiryPage:Decodable {let now:Int;let items:[ExpiryEntry]}
struct UsagePeriod:Decodable,Identifiable {
    let key:String
    let creates,exports:Int
    var id:String {key}
    var label:String { key.split(separator:"-").reversed().joined(separator:"/") }
}
struct TrendPage:Decodable {let days,months:[UsagePeriod]}
struct UsageChart:View {
    let report:TrendPage
    @State private var monthly=false
    @State private var selection:String?
    private var rows:[UsagePeriod] {monthly ? report.months:report.days}
    private var current:UsagePeriod? {rows.first{$0.id==selection} ?? rows.last}
    private var maximum:Int {max(1,rows.map{max($0.creates,$0.exports)}.max() ?? 0)}
    var body:some View {
        VStack(alignment:.leading,spacing:14) {
            Text("Hoạt động xuất tệp").font(.headline)
            Picker("Thời gian",selection:$monthly){
                Text("14 ngày").tag(false)
                Text("12 tháng").tag(true)
            }.pickerStyle(.segmented).onChange(of:monthly){_ in selection=nil}
            HStack(spacing:12) {
                legend("Tạo",rows.reduce(0){$0+$1.creates},Studio.mint)
                legend("Tải / lưu",rows.reduce(0){$0+$1.exports},Studio.iris)
            }
            if let first=rows.first,let last=rows.last {
                VStack(spacing:5) {
                    HStack(alignment:.bottom,spacing:2) {
                        ForEach(rows){item in
                            Button {selection=item.id} label:{
                                HStack(alignment:.bottom,spacing:1) {
                                    bar(item.creates,Studio.mint)
                                    bar(item.exports,Studio.iris)
                                }.padding(.horizontal,1).frame(maxWidth:.infinity,minHeight:108,alignment:.bottom)
                                    .background(item.id==current?.id ? Color.white.opacity(0.13):.clear,in:RoundedRectangle(cornerRadius:5))
                                    .contentShape(Rectangle())
                            }.buttonStyle(.plain)
                                .accessibilityLabel("\(item.label), tạo \(item.creates), tải \(item.exports)")
                        }
                    }
                    HStack {
                        Text(first.label)
                        Spacer()
                        Text(last.label)
                    }.font(.caption2.monospacedDigit()).foregroundColor(Studio.sub)
                }
            }
            if let item=current {
                Text("\(item.label)   ·   Tạo \(item.creates)   ·   Tải \(item.exports)").font(.footnote.bold().monospacedDigit())
            }
            Text("Chạm cột để xem số lượt duyệt theo giờ Việt Nam. Bắt đầu ghi từ bản 134.")
                .font(.caption).foregroundColor(Studio.sub)
        }.tile()
    }
    private func bar(_ amount:Int,_ tint:Color)->some View {
        Capsule().fill(amount>0 ? tint:Studio.line)
            .frame(height:amount==0 ? 2:max(4,CGFloat(amount)/CGFloat(maximum)*98))
    }
    private func legend(_ name:String,_ count:Int,_ tint:Color)->some View {
        HStack(spacing:7) {
            Circle().fill(tint).frame(width:8,height:8)
            Text(name).font(.footnote).foregroundColor(Studio.sub)
            Text(count,format:.number).bold().monospacedDigit()
        }.frame(maxWidth:.infinity,alignment:.leading).lineLimit(1).minimumScaleFactor(0.7)
    }
}

struct VIPPlans:View {
    let apply:(Int)->Void
    var body:some View {
        VStack(alignment:.leading,spacing:10) {
            Label("Gói VIP",systemImage:"crown.fill").foregroundColor(Studio.gold).font(.subheadline.bold())
            HStack(spacing:8){
                ForEach([7,30,90],id:\.self){day in
                    Button {apply(day*86400)} label:{
                        Text("\(day) ngày").font(.footnote.bold()).lineLimit(1)
                            .frame(maxWidth:.infinity,minHeight:44)
                            .background(Studio.gold.opacity(0.12),in:RoundedRectangle(cornerRadius:12))
                    }.buttonStyle(.plain).foregroundColor(Studio.gold)
                }
            }
            Text("Cho tạo và tải không giới hạn. Giữ các mục đã khóa. Kiểm tra trước khi xác nhận.")
                .font(.caption).foregroundColor(Studio.sub)
        }
    }
}
