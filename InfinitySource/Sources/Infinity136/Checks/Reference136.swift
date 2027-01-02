import Foundation
// swiftc Admin/InfinityUI/{AvatarTable,BodyLayout}.swift Checks/Reference136.swift -o /tmp/check136
// /tmp/check136 scratch_folder magic lock head body [legacyMagic legacyBody]
@main struct Reference136 {
    static func main() throws {
        let args=CommandLine.arguments
        let folder=URL(fileURLWithPath:args[1])
        let swift=try String(contentsOfFile:"InfinityUI/UnityFSEngine.swift",encoding:.utf8)
        for (i,key) in ["20","17","14","22","20","22"].enumerated() where args.count>i+2 {
            let bytes=try Data(contentsOf:URL(fileURLWithPath:args[i+2]))
            let result=try AvatarTable.readPreset(bytes,key:key)
            let rows=result.rows
            if i<4 {
                precondition(AvatarTable.differences(rows,AvatarTable.defaults(key))==[0,0])
                let json=try JSONEncoder().encode(rows)
                let reread=try AvatarTable.pasted(String(decoding:json,as:UTF8.self),key:key)
                precondition(AvatarTable.differences(rows,reread)==[0,0])
                try json.write(to:folder.appendingPathComponent(key+".json"))
                let raw=try AvatarBundle.working(bytes)
                try raw.write(to:folder.appendingPathComponent(key+".bin"))
                precondition(swift.contains("static let "+["magic136","lock136","aimHead","body136"][i]+":"))
                if i==0 {
                    precondition(result.version==136)
                    precondition((try? AvatarTable.validate(rows,key:key,magicVersion:135))==nil)
                    for j in [0,1,2,3,4,5,6,7,8,9] {
                        var bad=rows
                        bad[1][j] = j==8 ? 14.01:11
                        precondition((try? AvatarTable.validate(bad,key:key))==nil)
                    }
                }
            } else if i==4 {precondition(result.version==135)}
            print("PASS",key,i<4 ? "current 20/20 bits":"legacy",bytes.count)
        }
    }
}
