import Foundation

@main struct TestProfiles {
    static func main() throws {
        for (kind,name) in [(AvatarPreset.aimMagic,"AIMMAGIC"),(.aimLock,"AIMLOCK"),(.aimHead,"AIMHEAD"),(.aimBody,"AIMBODY")] {
            let data=try Data(contentsOf:URL(fileURLWithPath:"Samples/Infinity-136-"+name+".json"))
            let expected=try JSONDecoder().decode([[Float]].self,from:data)
            for managed in [true,false] {
                var draft=CustomAvatarProfile.start
                draft.selectPreset(kind,keepPosition:false,defaults:managed ? expected:nil,magicVersion:136)
                precondition(draft.safeToImport && draft.activeTransform==expected[0])
                for index in 0..<10 {
                    var copy=draft
                    let changed:Float=index>=7 ? 1.18:0.025
                    copy.edit(index,changed)
                    guard let saved=CustomAvatarProfile.importShareCode(copy.exportShareCode()) else {fatalError(name)}
                    for sex in 0...1 {
                        var reference=expected[sex]
                        reference[index]=changed
                        let actual=saved.sampleSlot ? saved.sampleValues(sex) : saved.attachmentValues(sex,original:AvatarNumbers.r8)
                        precondition(actual.map(\.bitPattern)==reference.map(\.bitPattern))
                    }
                }
                let prior=draft.activeTransform
                draft.edit(8,14.001)
                draft.edit(7,12)
                precondition(draft.activeTransform==prior)
            }
            print("PASS",name,"shared codes, built-in and Admin samples, 10 independent edits")
        }
        var legacy=CustomAvatarProfile.start
        legacy.useReference(.aimMagic,magicVersion:135)
        legacy.magicLayout=nil
        let saved=CustomAvatarProfile.importShareCode(legacy.exportShareCode())!
        precondition(saved.activeTransform==AvatarNumbers.magicAsset[0] && saved.targetName=="bone_Spine")
        legacy.selectPreset(.aimBody,keepPosition:false)
        legacy.dimensions=["breadth":1.25]
        legacy.reconcileBody(male:["breadth":1.5],female:["breadth":1.5])
        precondition(legacy.explicitDimensions["breadth"]==1.5)
        legacy.reconcileBody(male:["breadth":1.2],female:["breadth":1.5])
        precondition(legacy.explicitDimensions["breadth"]==nil)
        print("PASS legacy layout and body reconciliation")
    }
}
