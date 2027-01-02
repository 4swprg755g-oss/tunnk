import SwiftUI
import CryptoKit

struct SharedCopy:Identifiable,Decodable {
    let seq,bytes,sent:Int
    let segmented,protected,expires,hits,limit_count:Int?
    let name,owner,nickname:String
    var id:Int {seq}
    var label:String {nickname.isEmpty ? String(owner.suffix(8)):nickname}
    var until:String {Date(timeIntervalSince1970:Double((expires ?? 0)>0 ? expires! : sent+604800)).formatted(date:.abbreviated,time:.shortened)}
    var size:String {ByteCountFormatter.string(fromByteCount:Int64(bytes),countStyle:.file)}
}
struct SharedPage:Decodable {let items:[SharedCopy];let more:Bool}
struct SharedReceipt:Decodable {let seq:Int}
struct FileSample:Identifiable {
    let id=UUID()
    let name:String
    let bytes:Data
    let kind,preview,digest:String
    let binary:Bool
    init(name:String,bytes:Data) {
        self.name=name
        self.bytes=bytes
        digest=SHA256.hash(data:bytes).map{String(format:"%02x",$0)}.joined()
        let head=bytes.prefix(4096)
        if !head.contains(0),let value=String(data:head,encoding:.utf8) {
            kind="Văn bản UTF-8";preview=value;binary=false
        } else {
            if bytes.starts(with:Data("UnityFS".utf8)){kind="Gói UnityFS"}
            else if bytes.starts(with:Data("glTF".utf8)){kind="Mô hình GLB"}
            else {kind="Dữ liệu nhị phân"}
            binary=true
            preview=bytes.prefix(512).enumerated().map{idx,byte in
                (idx>0 && idx%8==0 ? "\n":"")+String(format:"%02X ",byte)
            }.joined()
        }
    }
    var safeName:Bool {
        !name.isEmpty && !name.hasPrefix(".") && !name.contains("/") && !name.contains("\\") &&
        name.utf8.count<=240 && name.rangeOfCharacter(from:.controlCharacters)==nil
    }
}
struct FileFacts:View {
    let file:FileSample
    var body:some View {
        Section {
            Label{Text(verbatim:file.name).font(.headline)}icon:{Image(systemName:"doc.fill")}
            LabeledContent("Định dạng",value:file.kind)
            LabeledContent("Kích thước",value:String(file.bytes.count)+" byte")
            VStack(alignment:.leading,spacing:5){
                Text("SHA-256").foregroundColor(.secondary)
                Text(file.digest).font(.caption.monospaced()).fixedSize(horizontal:false,vertical:true)
            }
        }
        Section {
            Text(verbatim:file.preview).font(.caption.monospaced()).fixedSize(horizontal:false,vertical:true)
                .frame(maxWidth:.infinity,alignment:.leading).privacySensitive()
        } header:{Text(file.binary ? "Xem trước · Tối đa 512 byte":"Xem trước · Tối đa 4 KiB")}
    }
}
