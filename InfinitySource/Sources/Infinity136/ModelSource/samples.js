import samples from './samples.json'
import {parseFile,sexNames} from './asset.js'

// Each tuple holds the component, source Float32, and reference Float32.
// The stored key identifies a bone within one rig, even after a rename.
const labels=['Vị trí X','Vị trí Y','Vị trí Z','Xoay X','Xoay Y','Xoay Z','Xoay W','Tỉ lệ X','Tỉ lệ Y','Tỉ lệ Z']
const number=x=>String(Number(x.toPrecision(9)))
const address=(node,k)=>k==='e33'?node.bind:node.offset+4*k
const index=buffer=>{
 const fields=parseFile(buffer)
 const result={}
 for(const sex of ['M','F']){
  const {bones}=fields[sex+'headMode'].profile
  result[sex]=new Map(bones.map(node=>[node.hash,node]))
 }
 return result
}
function preserve(row,k,request,state){
 const prefix=row.sex
 const touched=keys=>keys.some(s=>prefix+s in state.edits)
 if(row.id===2183231598){
  if(state.mesh[prefix]||touched(['headMode']))return true
  if(k<3)return Object.keys(request.groupMove||{}).length>0||touched(['hpX','hpY','hpZ','npX','npY','npZ'])
  if(k<7)return request.pitch!=null||touched(['pitch'])
  return request.dimensions?.head!=null||touched(['head'])
 }
 if(k==='e33')return request.columns?.Lpole!=null||touched(['Lpole'])
 return false
}
export function applySample(buffer,request,state){
 const key=request.sample
 if(!Object.prototype.hasOwnProperty.call(samples,key))throw Error('Không nhận diện được mẫu Avatar.')
 const sourceSlot=key==='neck'&&request.sourceSlot===true
 const sample=samples[key],rows=sample.rows.slice(),only=sourceSlot||request.onlyFloats===true
 if(key==='r8'&&request.mirrorR8===true)rows.push({...rows[0],sex:'F'})
 const overrides=request.slotRows
 if(overrides!=null && (key==='botDiTat'||!Array.isArray(overrides)||overrides.length!==2||
  overrides.some(values=>!Array.isArray(values)||values.length!==10||
   values.some((x,i)=>!Number.isFinite(x)||Math.abs(x)>10||(i>=7&&x<.1))||
   values.slice(3,7).every(x=>Math.fround(x)===0))))throw Error('Mẫu Admin không hợp lệ.')
 const custom=request.slotEdits||{}
 for(const [field,x] of Object.entries(custom)){
  if(key==='botDiTat'||!/^\d$/.test(field)||!Number.isFinite(x)||Math.abs(x)>10||(+field>=7&&x<.1))
   throw Error('Giá trị điểm gắn không hợp lệ.')
 }
 const input=index(buffer),view=new DataView(buffer),changes=[],plans=[]
 let kept=0,drift=0,changed=0,renamed=0,moved=0
 const verified={M:0,F:0}
 // Plan all edits first. Do not accept a similarly named bone with a new ID,
 // an incompatible parent, a partial tuple, or a missing bind matrix.
 for(const row of rows){
  const rig=input[row.sex],node=rig.get(row.id),label=sexNames[row.sex]+' · '+row.name
  const reject=()=>{throw Error(sample.title+' · '+label+' không khớp cấu trúc mẫu. Hãy nạp tệp gốc tương thích.')}
  if(!node)reject()
  const original=node.name===row.name&&node.parent===row.parent
  const target=node.name===(row.rename||row.name)&&node.parent===(row.move||row.parent)
  const parent=rig.get(row.parent)
  const parentAlias=rows.find(other=>other.sex===row.sex&&other.id===row.parent)?.rename
  if((!original&&!target)||!parent||(parent.name!==row.anchor&&parent.name!==parentAlias))reject()
  if(row.move&&rig.get(row.move)?.name!==row.to)reject()
  const name=only?node.name:(row.rename||row.name)
  const parentID=only?node.parent:(row.move||row.parent)
  const storage=node.end-node.offset-44
  if(name!==node.name && (name.length>row.length||Math.ceil(row.length/4)*4!==storage))reject()
  const expected=[]
  for(const [k,from,to] of row.fields){
   const at=address(node,k)
   if(!Number.isInteger(at)||at<0||at+4>buffer.byteLength)reject()
   const before=view.getFloat32(at,true)
   if(!Number.isFinite(before))reject()
   const skip=sourceSlot?custom[k]==null:preserve(row,k,request,state)
   const after=skip?before:Math.fround(custom[k]??overrides?.[row.sex==='M'?0:1]?.[k]??to)
   if(skip){if(!sourceSlot)kept++}
   else {
    verified[row.sex]++
    if(!sourceSlot&&!Object.is(before,Math.fround(from))&&!Object.is(before,after)&&!(row.sex==='F'&&key==='r8'))drift++
   }
   if(!Object.is(before,after)){
    changed++
    changes.push([label+' · '+(labels[k]||'Ma trận e33'),number(before),number(after)])
   }
   expected.push([k,after])
  }
  if(key!=='botDiTat'&&expected.slice(3,7).every(([,v])=>v===0))throw Error('Góc xoay X, Y, Z, W không thể đồng thời bằng 0.')
  if(name!==node.name){renamed++;changes.push([label+' · Tên',node.name,name])}
  if(parentID!==node.parent){moved++;changes.push([label+' · Cha',rig.get(node.parent).name,rig.get(parentID).name])}
  plans.push({row,node,name,parentID,expected})
 }
 const output=buffer.slice(0),bytes=new Uint8Array(output),out=new DataView(output)
 for(const {row,node,name,parentID,expected} of plans){
  for(const [k,value] of expected)out.setFloat32(address(node,k),value,true)
  if(name!==node.name){
   out.setUint32(node.offset+40,row.length,true)
   bytes.fill(0,node.offset+44,node.end)
   for(let i=0;i<name.length;i++)bytes[node.offset+44+i]=name.charCodeAt(i)
  }
  if(parentID!==node.parent)out.setUint32(node.end+4,parentID,true)
 }
 const final=index(output)
 for(const {row,name,parentID,expected} of plans){
  const bone=final[row.sex].get(row.id)
  if(!bone||bone.name!==name||bone.parent!==parentID||expected.some(([k,x])=>{
   const at=address(bone,k)
   return at==null||!Object.is(out.getFloat32(at,true),x)
  }))throw Error('Đọc lại mẫu thất bại ở '+sexNames[row.sex]+' · '+row.name+'. Chưa xuất tệp.')
 }
 const lines=[sample.title+(sourceSlot?' · Tệp gốc':only?' · Chỉ Float32':' · Đủ mẫu'),
  'Đã kiểm tra Float32 · Nam '+verified.M+' · Nữ '+verified.F,
  'Đã đổi '+changed+' số, '+renamed+' tên và '+moved+' liên kết cha.']
 if(kept)lines.push('Giữ '+kept+' giá trị theo chỉnh sửa đầu, cổ hoặc cột của bạn.')
 if(drift)lines.push('Có '+drift+' số đầu vào khác cả bản gốc lẫn mẫu. Hãy xem lại bảng so sánh.')
 return {output,text:lines.join('\n'),sampleRows:changes}
}
