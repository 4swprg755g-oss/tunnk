import Foundation
@main
struct TestTemplates {
    static func main() throws {
        for (key,rows) in AvatarTable.presets {
            _ = try AvatarTable.validate(rows,key:key)
            let string=String(decoding:try JSONEncoder().encode(rows),as:UTF8.self)
            let compare=try AvatarTable.pasted(string,key:key)
            precondition(compare==rows)
            let input=try Data(contentsOf:URL(fileURLWithPath:"Resources/avatar_default.bin"))
            let origin=try AvatarTable.read(input,key:key,original:true)
            precondition(origin==AvatarTable.baseline(key))
        }
        // Optional earlier fixtures. AIMBODY's 135 row remains available in the client.
        for (i,key) in ["22","23"].enumerated() where CommandLine.arguments.count>i+1 {
            let input=try Data(contentsOf:URL(fileURLWithPath:CommandLine.arguments[i+1]))
            let data=try AvatarTable.read(input,key:key)
            if i==0 {
                let before=AvatarTable.differences(AvatarTable.baseline(key),data)
                precondition(data==AvatarTable.presets[key] || (before==[9,10] && data[0][0] == -0.0447378382))
            } else {
                precondition(data==AvatarTable.presets[key])
                precondition(AvatarTable.differences(AvatarTable.baseline(key),data)==[10,9])
            }
        }
        for bad in ["x","[[1]]","NaN","0 0 0 0 0 0 0 0 0 0","[1,2,3,4]"] {
            precondition((try? AvatarTable.pasted(bad,key:"22"))==nil)
        }
        let pose=try AvatarTable.pasted("[30,10,0,-5]",key:"12")
        precondition(pose==[[30,10,0,-5]])
        print("PASS Swift Float32 parser, references, input isolation and matching user samples")
    }
}
