import Foundation

struct StudioData:Codable {
    var revision=0
    var order=["home","avatar","body","wifi","settings"]
    var hidden=[String]()
    var labels=[String:String]()
    var headline="",banner=""
    var beta=false
    func name(_ key:String,_ fallback:String)->String {
        guard let s=labels[key],!s.isEmpty else{return fallback}
        return s
    }
}
struct JournalPage:Decodable { let items:[JournalEntry] }
struct JournalEntry:Decodable,Identifiable {
    let seq,amount,stamp,deadline,closed,yes,no:Int
    let owner,title,detail,url,kind,extra:String
    let voted:Int?
    var id:Int {seq}
    var date:String { Date(timeIntervalSince1970:Double(stamp)).formatted(date:.abbreviated,time:.shortened) }
    var link:URL? {guard let u=URL(string:url), u.scheme=="https",u.host != nil else{return nil};return u}
}
struct StudioOK:Decodable {let count:Int}
struct CopyStart:Decodable {let id:String}
struct CopyTicket:Decodable {let ticket:String}
struct CopyPart:Decodable {let data:Data}
