import Foundation

/// Shared by the Avatar preview and all three asset export entry points.
@MainActor
struct AvatarWriter {
    let session: FormaSession
    let draft: CustomAvatarProfile

    private func verifyAttachment(_ data: Data, original: AvatarNumbers.Pair) throws -> AvatarNumbers.Pair {
        let pair = try AvatarNumbers.resolveR8(data)
        for (sex,item) in pair.both.enumerated() {
            let expected = draft.attachmentValues(sex,original:original.both[sex].values)
            let before = original.both[sex].bone
            let name = draft.keepMagicLink ? before.name : draft.targetName
            let parent = draft.keepMagicLink ? before.parent : 2753558450
            guard item.bone.name == name, item.bone.parent == parent,
                  item.values.count == 10, expected.count == 10 else {
                throw AvatarNumbers.Issue(draft.preset.title + " · Sai liên kết điểm gắn của " + item.title)
            }
            for i in 0..<10 where item.values[i].bitPattern != expected[i].bitPattern {
                throw AvatarNumbers.Issue(draft.preset.title + " · " + item.title + " · " + BodyLayout.titles[i] + " khác mẫu. Hãy thử xuất bản Xương.")
            }
        }
        return pair
    }

    private func attachmentPatch(_ base: Data, name: String) throws -> PatchResult {
        guard let source = session.source, source.count == base.count else {
            throw AvatarNumbers.Issue("Thiếu tệp nguồn hoặc sai kích thước.")
        }
        let original = try AvatarNumbers.resolveR8(source)
        // Reuse the validated string/parent rewrite. The name may get shorter,
        // so resolve the offsets again by the stable ID, never by the new name.
        var bytes = base
        if draft.preset == .aimMagic {
            guard let layout = BodyLayout.match(base) else { throw AvatarNumbers.Issue("Thiếu khung xương AIM Magic.") }
            for slot in try AvatarNumbers.resolveR8(base).both {
                let bone = slot.bone
                let hand = bone.parent == 1892485702 && bone.name == "bone_Left_Weapon"
                let linked = bone.parent == 2753558450 && ["bone_Spine","bone_Spine1","bone_Head"].contains(bone.name)
                let rig = layout.bones.filter { $0.rig == bone.rig }
                guard hand || linked,
                      rig.contains(where: { $0.key == 2753558450 && $0.name == "bone_Spine1" }),
                      rig.contains(where: { $0.key == 1892485702 && $0.name == "bone_LeftHand" }) else {
                    throw AvatarNumbers.Issue("AIM Magic · Cấu trúc điểm gắn của " + slot.title + " đã đổi. Chưa xuất tệp.")
                }
            }
        }
        if !draft.keepMagicLink {
            let action = draft.latestMagic ? "magic136Attachment" : (draft.preset == .aimMagic ? "magicAttachment" : "linkR8")
            bytes = try session.dragPatch(base,name:name,values:AvatarNumbers.drag,action:action).outputData
        }
        guard bytes.count == source.count else { throw AvatarNumbers.Issue("Sai dung lượng khi đổi liên kết.") }
        let pair = try AvatarNumbers.resolveR8(bytes)
        for (sex,item) in pair.both.enumerated() {
            let target = draft.attachmentValues(sex,original:original.both[sex].values)
            guard draft.validTransform(target) else {
                throw AvatarNumbers.Issue("Kiểm tra lại vị trí, xoay và tỉ lệ của " + item.title)
            }
            for i in 0..<10 where target[i].bitPattern != item.values[i].bitPattern {
                UnityFSEngine.writeFloat32(target[i],into:&bytes,at:item.bone.offset+4*i)
            }
        }
        // Preserve the exact serialized XYZW, including a non-unit quaternion.
        let verified = try verifyAttachment(bytes,original:original)
        var changes = [PatchChangeRow]()
        for (before,after) in zip(original.both,verified.both) {
            let prefix = after.title + " · "
            if before.bone.name != after.bone.name {
                changes.append(PatchChangeRow(field:prefix+"Tên",beforeVal:before.bone.name,afterVal:after.bone.name))
            }
            if before.bone.parent != after.bone.parent {
                changes.append(PatchChangeRow(field:prefix+"Cha",beforeVal:"bone_LeftHand",afterVal:"bone_Spine1"))
            }
            for i in 0..<10 {
                changes.append(PatchChangeRow(field:prefix+BodyLayout.titles[i],
                    beforeVal:String(before.values[i]),afterVal:String(after.values[i])))
            }
        }
        let count = draft.selectedAttachment.map { values in
            values.indices.filter { values[$0] != nil || draft.r8Edits?[$0] != nil }.count
        } ?? 10
        let link = draft.keepMagicLink ? "Chỉ Float32 · Giữ tên và xương cha" : draft.targetName + " · Cha bone_Spine1 · Điểm gắn tay trái"
        let summary = draft.preset.title + " · " + String(count) + " thông số mỗi bên · Đã kiểm tra 20 Float32\n" + link
        return try AvatarNumbers.makeResult(bytes,name:name,original:source,summary:summary,changes:changes)
    }

    func makePatch() throws -> PatchResult {
        let name = session.state?.filename ?? "assetindexer"
        guard draft.safeToImport else { throw AvatarNumbers.Issue("Kiểm tra thông số, tỉ lệ và góc xoay của mẫu.") }
        if draft.preset.needsExternalAsset && !session.externalReady {
            throw AvatarNumbers.Issue("Chọn tệp UnityFS từ bên ngoài trước khi chỉnh đầu và cổ.")
        }
        let prepared = try session.prepareAvatar(draft,keep:true)
        let base = prepared.data
        if draft.sampleKey != nil {
            guard let original = session.source else { throw AvatarNumbers.Issue("Nạp tệp trước khi chỉnh.") }
            return try AvatarNumbers.makeResult(base,name:name,original:original,summary:prepared.report,changes:prepared.rows)
        }
        switch draft.preset {
        case .headGroup:
            guard let original = session.source else { throw AvatarNumbers.Issue("Nạp tệp trước khi chỉnh.") }
            let report = try session.audit(base,preserveHead:false)
            return try AvatarNumbers.makeResult(base,name:name,original:original,summary:report,changes:[])
        case .aimDrag:
            let drag = try session.dragPatch(base,name:name,values:draft.sharedDrag,action:"dragLocal")
            return try session.alignHead(drag,key:3941857333)
        case .neckOne, .abdomen, .aimLock, .aimMagic:
            return try attachmentPatch(base,name:name)
        case .aimHead:
            if draft.usesHeadAttachment { return try attachmentPatch(base,name:name) }
            guard let source = session.source, let layout = BodyLayout.match(base) else {
                throw AvatarNumbers.Issue("Không đọc được hai khung xương sau khi chỉnh.")
            }
            var rows = [PatchChangeRow]()
            var lines = ["AIMHEAD · Đã kiểm tra xương đầu Nam và Nữ"]
            for (sex,rig) in ["BaseBoneMale_Mesh","BaseBoneFemale_Mesh"].enumerated() {
                guard let head = layout.bones.first(where:{ $0.rig == rig && $0.key == 0x8221786e }),
                      head.parent == 0x05c358a1 || head.parent == 0xa41ff7b2,
                      base.count == source.count else {
                    throw AvatarNumbers.Issue("Thiếu đầu nối với cổ hoặc thân trên. Chưa xuất tệp.")
                }
                let fields = draft.headScales(sex)
                let name = sex == 0 ? "Nam" : "Nữ"
                for (i,key) in ["head","depth","wide"].enumerated() {
                    let offset = head.offset + (7+i)*4
                    let before = UnityFSEngine.readFloat32(source,at:offset)
                    let after = UnityFSEngine.readFloat32(base,at:offset)
                    guard let expected = fields[key], expected.bitPattern == after.bitPattern else {
                        throw AvatarNumbers.Issue("Tỉ lệ đầu " + name + " chưa khớp. Kiểm tra chế độ ẩn đầu hoặc cột đầu.")
                    }
                    let label = name+" · "+BodyLayout.titles[7+i]
                    rows.append(PatchChangeRow(field:label,beforeVal:BodyLayout.display(before),afterVal:BodyLayout.display(after)))
                    lines.append(label+"  "+BodyLayout.display(after))
                }
            }
            return try AvatarNumbers.makeResult(base,name:name,original:source,summary:lines.joined(separator:"\n"),changes:rows)
        case .aimR8:
            let linked = draft.linkR8 == true
            let data = linked ? try session.dragPatch(base,name:name,values:AvatarNumbers.drag,action:"linkR8").outputData : base
            let patch = try AvatarNumbers.applyR8(draft,to:data,name:name)
            if linked {
                return try session.alignHead(patch,key:3097930275,label:"AIM R8")
            }
            return patch
        case .aimBody, .canCheck: throw AvatarNumbers.Issue("Thiếu dữ liệu mẫu Avatar.")
        case .botDiTat: throw AvatarNumbers.Issue("Thiếu mẫu AIMBOT Dị Tật.")
        case .diTat: return try AvatarNumbers.exchange(draft,to:base,name:name)
        }
    }
    func render(gender: String, bakeToMesh: Bool) throws -> (patch: PatchResult, file: FormaOutput) {
        guard let source = session.source else { throw AvatarNumbers.Issue("Nạp tệp trước khi xuất.") }
        let candidate = try makePatch()
        let detail = try session.audit(candidate.outputData,preserveHead:false)
        let summary = draft.preset == .headGroup ? detail : candidate.summary + "\n" + detail
        let patch = try AvatarNumbers.makeResult(candidate.outputData,name:candidate.fileName,original:source,
            summary:summary,changes:candidate.changes)
        guard patch.outputData.count == source.count else { throw AvatarNumbers.Issue("Kích thước tệp không khớp.") }
        _ = try session.snapshot(patch.outputData,sex:gender)
        let logical = patch.outputData
        let translated = bakeToMesh ? try session.surfaceOutput(logical) : nil
        let bytes = translated?.bytes ?? logical
        if draft.usesHeadAttachment && bytes != logical {
            _ = try verifyAttachment(bytes,original:AvatarNumbers.resolveR8(source))
        }
        let baked = logical != bytes
        let count = zip(bytes,source).reduce(0) { $0 + ($1.0 == $1.1 ? 0 : 1) }
        var report = count == 0 ? "Bản sao giống tệp đã nạp." : "Đã kiểm tra \(count) byte khác bản nạp."
        if let mesh = translated {
            if baked {
                report += "\nBản Lưới · Đã đối chiếu ma trận\n" + mesh.report
                report += "\nThông số đọc lại từ bản xuất\n" + (try session.audit(bytes,preserveHead:false))
                report += "\nThông số trước khi chuyển sang lưới"
            } else { report += "\nGiữ dữ liệu xương. Không cần ghi thêm ma trận." }
        } else { report += "\nBản Xương" }
        let file = FormaOutput(name:patch.fileName,bytes:bytes,isModel:false,
            headReadback:report+"\n"+patch.summary,editable:baked ? logical : nil,localOnly:true)
        return (patch, file)
    }
}
