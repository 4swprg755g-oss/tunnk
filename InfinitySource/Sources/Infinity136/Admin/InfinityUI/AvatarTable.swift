import Foundation

final class UnityFSEngine {
    static func readU32LE(_ d: Data, _ o: Int) -> UInt32 {
        guard o >= 0 && o + 4 <= d.count else { return 0 }
        return UInt32(d[o]) | (UInt32(d[o + 1]) << 8) | (UInt32(d[o + 2]) << 16) | (UInt32(d[o + 3]) << 24)
    }

    static func readFloat32(_ data: Data, at offset: Int) -> Float {
        guard offset >= 0 && offset + 4 <= data.count else { return 0 }
        return data.withUnsafeBytes { raw in
            let bits = raw.loadUnaligned(fromByteOffset: offset, as: UInt32.self)
            return Float(bitPattern: UInt32(littleEndian: bits))
        }
    }

    static func writeFloat32(_ value: Float, into data: inout Data, at offset: Int) {
        guard offset >= 0 && offset + 4 <= data.count else { return }
        var le = value.bitPattern.littleEndian
        withUnsafeBytes(of: &le) { ptr in
            data.replaceSubrange(offset..<(offset + 4), with: ptr)
        }
    }
}

enum AvatarNumbers {
    struct Issue: LocalizedError {
        let message: String
        var errorDescription: String? { message }
        init(_ value: String) { message = value }
    }
}

enum AvatarTable {
    static let presets:[String:[[Float]]] = [
        "2":[[-0.317272276, -0.00395274302, -1.99999999e-06, 0, 2.68632102, -7.99999998e-06, -1.29999999e-05, 1.55555558, 1.55555558, 1.55555558], [-0.310743719, -0.00395374279, -1.99999999e-06, 0, 2.68632102, -7.99999998e-06, -1.29999999e-05, 1.5, 1.5, 1.5]],
        "22":[[-0.0445999987, -0.00389999989, -5.96000005e-09, 0.00634028483, 3.04125547, -0.037034899, 0.998441875, 1.55555558, 1.55555558, 1.55555558], [-0.0445999987, -0.00389999989, -5.96000005e-09, 0.00634003943, 3.04125547, -0.0370346382, 0.998441935, 1.50000024, 1.50000024, 1.50000024]],
        "23":[[-0.29508251, -0.00395369995, -5.96606675e-09, 0.0, 0.686321199, 3.62390779e-06, 9.35097319e-07, 1.11187506, 1.0, 1.00468755], [-0.209676519, 0.0138574988, -0.0750001222, -0.0210368633, 0.70795089, 3.21291009e-06, 5.42984367e-07, 0.99000001, 0.100999884, 0.937999785]],
        "15":[[-0.143957391, -0.0102023827, -6.00741643e-08, 6.18079128e-14, 3.99176855e-07, -0.143920109, 0.99589324, 1.55555546, 1.55555546, 1.55555546], [-0.143957391, -0.0102023827, -6.00741643e-08, 6.18079128e-14, 3.99176855e-07, -0.143920109, 0.99589324, 1.5, 1.5, 1.5]],
        "11":[[-0.3850825, -0.07463853, -2.822106e-07, 0, 0.6863212, 3.6239078e-06, 9.350973e-07, 1.5, 1.5, 1.5], [-0.3850825, -0.07463853, -2.822106e-07, 0, 0.6863212, 3.6239078e-06, 9.350973e-07, 1.5, 1.5, 1.5]],
        "20":Array(repeating:[0.953339994, -0.00351499999, -0.000762999989, 0.00633999985, 0.0412559994, -0.0370349996, 0.998441994, 10, 14, 10],count:2),
        "14":[[-0.305083, -0.003953743, -2e-06, 0, 2.686321, -8e-06, -1.3e-05, 1.5555551, 1.5555551, 1.5555551], [-0.305083, -0.003953743, -2e-06, 0, 2.686321, -8e-06, -1.3e-05, 1.5, 1.5, 1.5]],
        "17":[[-0.256999999, -0.00351470942, -0.000763432938, 0, 0.686321199, 3.62390779e-06, 9.35097319e-07, 1.43299997, 1.43299997, 1.43299997], [-0.256999969, -0.0035147476, -0.000763406744, -2.45403498e-07, 0.686321199, 3.88467834e-06, 9.94701963e-07, 1.43299997, 1.43299985, 1.43300009]],
        "16":[[-0.0446, -0.0039, -5.96e-09, 0.00634028483, 3.0412555, -0.037034899, 0.998441875, 1.5555556, 1.5555556, 1.5555556], [-0.0446, -0.0039, -5.96e-09, 0.00634003943, 3.0412555, -0.0370346382, 0.998441935, 1.5555556, 1.5555556, 1.5555556]],
    ]
    static let hand:[[Float]] = [[-0.0533402413, -0.00351470942, -0.000763432938, 0.00634028483, 0.041255556, -0.037034899, 0.998441875, 1.00000048, 1.00000012, 0.999999762], [-0.0533402227, -0.0035147476, -0.000763406744, 0.00634003943, 0.0412555784, -0.0370346382, 0.998441935, 1.00000048, 1.0, 0.999999881]]
    static let spine:[[Float]] = [[-0.0815082565, -0.0746385381, -2.82210607e-07, 0.727298677, 0.68632108, 3.6239478e-06, 9.35097376e-07, 1.0, 1.00000024, 1.00000024], [-0.0201847833, -0.0787810385, -0.0750001222, 0.706261814, 0.707950771, 3.21295011e-06, 5.42984424e-07, 1.0, 1.00000012, 1.0]]
    static let poseTitles=["Hạ đầu và cổ (%)","Trước / sau (%)","Trái / phải (%)","Cúi / ngả (°)"]
    static func defaults(_ key:String)->[[Float]] {presets[key] ?? [[0,0,0,0]]}
    static func baseline(_ key:String)->[[Float]] {key=="23" ? spine:hand}
    static func validate(_ rows:[[Float]],key:String,magicVersion:Int=136) throws -> [[Float]] {
        if ["1","12","21"].contains(key) {
            let limits:[Float]=[80,45,55,85]
            guard rows.count==1,rows[0].count==4,
                  rows[0].enumerated().allSatisfy({$0.element.isFinite && abs($0.element)<=limits[$0.offset]})
            else {throw AvatarNumbers.Issue("Dùng một hàng 4 số với giới hạn ±80, ±45, ±55 và ±85.")}
        } else {
            guard presets[key] != nil,rows.count==2,rows.allSatisfy({$0.count==10}) else {
                throw AvatarNumbers.Issue("Cần 10 số Nam và 10 số Nữ.")
            }
            let extended = key=="20" && magicVersion==136
            for row in rows {
                guard row.enumerated().allSatisfy({i,v in v.isFinite && abs(v)<=(extended && i==8 ? 14:10)}),
                      row[3...6].contains(where:{$0 != 0}),row[7...9].allSatisfy({$0>=0.1}) else {
                    throw AvatarNumbers.Issue("Vị trí và xoay từ −10 đến 10. Bốn số xoay không được cùng bằng 0. Tỉ lệ từ 0,1 đến 10." + (extended ? " Riêng tỉ lệ Y tối đa 14.":""))
                }
            }
        }
        return rows
    }
    static func pasted(_ text:String,key:String)throws->[[Float]] {
        guard text.utf8.count<=4096 else {throw AvatarNumbers.Issue("Dữ liệu dán vượt 4 KiB.")}
        let pose=presets[key]==nil
        let data=Data(text.utf8)
        if let nested=try? JSONDecoder().decode([[Float]].self,from:data) {
            return try validate(nested,key:key)
        }
        let nums:[Float]
        if let flat=try? JSONDecoder().decode([Float].self,from:data) {nums=flat}
        else {
            nums=try text.split(whereSeparator:{$0.isWhitespace || $0=="," || $0==";"}).map {
                guard let v=BodyLayout.number(String($0)) else {throw AvatarNumbers.Issue("Chỉ nhận số thập phân hoặc JSON.")}
                return v
            }
        }
        if !pose && nums.count==20 {return try validate([Array(nums.prefix(10)),Array(nums.suffix(10))],key:key)}
        return try validate(pose ? [nums]:[nums,nums],key:key)
    }
    static func read(_ input:Data,key:String,original:Bool=false)throws->[[Float]] {
        try readPreset(input,key:key,original:original).rows
    }
    static func readPreset(_ input:Data,key:String,original:Bool=false)throws->(rows:[[Float]],version:Int?) {
        guard input.count>=64 else {throw AvatarNumbers.Issue("Tệp quá ngắn.")}
        let source=try AvatarBundle.working(input)
        guard let layout=BodyLayout.match(source) else {
            throw AvatarNumbers.Issue("Không đọc được hai bộ khung. Chọn assetindexer UnityFS phù hợp.")
        }
        var rows=[[Float]]()
        var layouts=Set<Int>()
        for (index,rig) in ["BaseBoneMale_Mesh","BaseBoneFemale_Mesh"].enumerated() {
            let spine=key=="23"
            let id=spine ? (index==0 ? 3941857333 : 1121682369) : 3097930275
            let name=spine ? (index==0 ? "bone_Left_Spine_Backpack":"bone_Left_Spine_Weapon"):"bone_Left_Weapon"
            let bones=layout.bones.filter{$0.rig==rig}
            let candidates=bones.filter{$0.key==id}
            guard candidates.count==1, let bone=candidates.first,
                  bones.filter({$0.key==bone.parent}).count==1 else {
                throw AvatarNumbers.Issue("Thiếu điểm gắn tương ứng của Nam hoặc Nữ.")
            }
            let raw=bone.name==name && bone.parent==(spine ? 2753558450:1892485702)
            let expected = key=="20" ? ["bone_Spine","bone_Spine1"] : ["bone_Head"]
            guard raw || (!original && expected.contains(bone.name) && bone.parent==2753558450 &&
                          bones.contains(where:{$0.key==bone.parent && $0.name=="bone_Spine1"})) else {
                throw AvatarNumbers.Issue("Tên hoặc xương cha không khớp mẫu đã chọn.")
            }
            if key=="20" {layouts.insert(raw ? 0 : (bone.name=="bone_Spine1" ? 136 : 135))}
            rows.append((0..<10).map{UnityFSEngine.readFloat32(source,at:bone.offset+4*$0)})
        }
        guard layouts.count<=1 else {throw AvatarNumbers.Issue("Định dạng Nam và Nữ khác nhau. Chưa thay đổi mẫu.")}
        let version=layouts.first.flatMap{$0 == 0 ? nil : $0}
        return (try validate(rows,key:key,magicVersion:version ?? 135),version)
    }
    static func differences(_ a:[[Float]],_ b:[[Float]])->[Int] {
        zip(a,b).map{ lhs,rhs in zip(lhs,rhs).filter{$0.0.bitPattern != $0.1.bitPattern}.count }
    }
}
