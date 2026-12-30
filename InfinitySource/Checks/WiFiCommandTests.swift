import Foundation

@main
struct WiFiTests {
    static func main() {
        for timer in [WiFiCommand.timer, .timerVPN] {
            for n in -1...51 {
                let item = timer.url(" Điện + nhà & #1?% ",ticks:n)!
                let fields = URLComponents(url:item,resolvingAgainstBaseURL:false)!
                precondition(fields.host == "run-shortcut" && item.scheme == "shortcuts")
                let map = Dictionary(uniqueKeysWithValues:fields.queryItems!.map { ($0.name,$0.value!) })
                let bounded = min(50,max(0,n))
                precondition(map == ["name":"Điện + nhà & #1?%", "input":"text", "text":String(bounded)])
                precondition(WiFiCommand.display(n) == "\(bounded/10),\(bounded%10)")
            }
        }
        for command in WiFiCommand.allCases {
            let query = URLComponents(url:command.url("  ",ticks:35)!,resolvingAgainstBaseURL:false)!.queryItems!
            precondition(query.first?.value == command.standard && query.count == (command.timed ? 3 : 1))
        }
        for size in [CGSize(width:320,height:475), CGSize(width:650,height:198), CGSize(width:390,height:720)] {
            for d in [44,56,76] {
                let diameter = min(CGFloat(d),max(44,(size.height-20)/3))
                for mask in 1...31 {
                    var saved = Data()
                    for key in FloatingKey.allCases {
                        saved = key.moved(to:CGPoint(x:0,y:0),in:size,diameter:diameter,saved:saved)
                    }
                    let positions = FloatingKey.positions(mask:mask,saved:saved,size:size,diameter:diameter)
                    precondition(positions.count == mask.nonzeroBitCount)
                    for (i,p) in positions {
                        precondition(p.x >= diameter/2 && p.x <= size.width - diameter/2)
                        precondition(p.y >= diameter/2 && p.y <= size.height - diameter/2)
                        for (j,q) in positions where i != j {
                            precondition(hypot(p.x-q.x,p.y-q.y) >= diameter)
                        }
                    }
                }
            }
        }
        print("PASS 31 button groups, 3 sizes, 3 displays, coincident saved positions")
        print("PASS all 51 timer values, VPN, limits and escaped names")
    }
}
