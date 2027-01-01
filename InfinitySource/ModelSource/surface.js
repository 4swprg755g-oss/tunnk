import {Matrix4, Quaternion, Vector3} from 'three'
import {parseFile,offsets} from './asset.js'
import keys from './ids.json'
// Select by stable IDs. An attachment may have been renamed to a body bone.
// Do not bake props, column markers, or the visibility sentinel into the skin.
const limbs=['Clav','Arm','ForeArm','Hand','LegUpper','Leg','Ankle']
const animated=new Set(['Bip01','Hips','Spine','Head','Neck',
 ...['Left','Right'].flatMap(side=>limbs.map(name=>side+name))].map(name=>keys[name][0]))
const masked=(pose)=>pose.slice(7).every(n=>Math.abs(n)<=.00101)
const bad=msg=>{throw new Error(msg||'Không đối chiếu được lưới. Hãy dùng bản Xương hoặc nạp lại bản gốc.')}
function values(view,offset,n){return Array.from({length:n},(_,i)=>view.getFloat32(offset+4*i,true))}
function local(v){
 const q=new Quaternion(...v.slice(3,7))
 if(q.length()<1e-8||v.slice(7).some(n=>Math.abs(n)<1e-6||Math.abs(n)>100))bad()
 return new Matrix4().compose(new Vector3(...v.slice(0,3)),q.normalize(),new Vector3(...v.slice(7)))
}
function matrix(d,at){
 const a=values(d,at,16)
 if(a.some(x=>!Number.isFinite(x))||a.slice(12,15).some(x=>Math.abs(x)>1e-6))bad()
 a[15]=1
 return new Matrix4().fromArray(a).transpose()
}
function validate(a,b){
 if(!a.elements.every((x,i)=>Number.isFinite(x)&&Number.isFinite(b.elements[i])&&Math.abs(x-b.elements[i])<=4e-5*(1+Math.abs(b.elements[i]))))bad()
}
export function surface(reference,logical,legacy=false){
 if(!reference||reference.byteLength!==logical.byteLength)bad()
 const old=parseFile(reference),now=parseFile(logical),output=logical.slice(0)
 const src=new DataView(reference),desired=new DataView(logical),out=new DataView(output)
 const counters=[]
 for(const g of ['M','F']){
  const before=old[g+'headMode'].profile,after=now[g+'headMode'].profile
  const bones=after.bones,byID=new Map(bones.map(b=>[b.hash,b]))
  const originalByID=new Map(before.bones.map(node=>[node.hash,node]))
  if(bones.length!==before.bones.length||originalByID.size!==bones.length||byID.size!==bones.length)bad()
  const a=new Map(),b=new Map(),changed=new Set()
  // The editor reads the head pivot and neck translation from their local
  // transforms. Folding them into the bind matrices makes the skeleton jump
  // back to rest when the file is opened again. Keep these two transforms
  // together, including their dependent scale, while baking the other bones.
  const poseIDs=new Set([after.head.hash,after.neck.hash])
  const move=offsets(g,k=>now[g+k].base)
  const posed=!legacy && (Object.values(move).some(n=>n!==0) ||
   Math.abs(now[g+'pitch'].base)>.0001 ||
   [after.head,after.neck].some(node=>{
    const prior=originalByID.get(node.hash)
    if(!prior)bad()
    return values(desired,node.offset,7).some((v,i)=>v!==src.getFloat32(prior.offset+4*i,true))
   }))
  for(let i=0;i<bones.length;i++){
   // Renaming an attachment can move every subsequent record and matrix block.
   // Bind the old transform by ID within the rig, never by byte offset or order.
   const node=bones[i],base=originalByID.get(node.hash)
   if(!base||!!node.bind!==!!base.bind)bad()
   if(node.parent!==base.parent&&![keys.Head[0],3097930275,3941857333].includes(node.hash))bad()
   const pose=values(desired,node.offset,10)
   const previous=values(src,base.offset,10)
   const transfer=animated.has(node.hash)&&!(posed&&poseIDs.has(node.hash))&&!masked(pose)&&!masked(previous)
   const from=transfer?previous:pose
   // A structural change stays on the skeleton, including its name and orientation.
   const structural=node.parent!==base.parent||node.name!==base.name
   if(structural&&transfer){
    if(node.parent!==base.parent)from.splice(0,7,...pose.slice(0,7))
    // Preserve the cut-head sign convention. A pure neck/hips name exchange
    // must not erase scale deltas on those bones.
    if(node.name!==base.name&&node.hash===keys.Neck[0]&&before.mode!==after.mode)
     from.splice(3,7,...pose.slice(3))
   }
   if(pose.some((x,i)=>x!==from[i])){
    changed.add(node.hash)
    for(let k=0;k<10;k++)if(from[k]!==pose[k])out.setFloat32(node.offset+4*k,from[k],true)
   }
   a.set(node.hash,from);b.set(node.hash,pose)
  }
  let count=0
  const covered=new Set(),written=new Set()
  for(const node of bones){
   if(!node.bind||!changed.size)continue
   let cursor=node
   const chain=[],seen=new Set()
   while(cursor){
    if(seen.has(cursor.hash))bad()
    seen.add(cursor.hash);chain.unshift(cursor.hash);cursor=byID.get(cursor.parent)
   }
   if(!chain.some(key=>changed.has(key)))continue
   for(const key of chain)if(changed.has(key))covered.add(key)
   // Ancestors shared by the original and target poses cancel exactly.
   const tail=chain.slice(chain.findIndex(key=>changed.has(key)))
   const product=table=>tail.reduce((m,key)=>m.multiply(local(table.get(key))),new Matrix4())
   const base=product(a),target=product(b),at=node.bind-60
   const initial=matrix(desired,at)
   const expected=target.clone().multiply(initial)
   if(Math.abs(base.determinant())<1e-12)bad()
   const coeff=base.clone().invert().multiply(expected).transpose().toArray()
   for(let i=0;i<12;i++){
    const value=Math.fround(coeff[i])
    if(!Number.isFinite(value)||Math.abs(value)>1e5)bad()
    out.setFloat32(at+i*4,value,true)
   }
   if(out.getUint32(node.bind,true)!==desired.getUint32(node.bind,true))bad()
   validate(base.multiply(matrix(out,at)),expected)
   written.add(node.hash)
   count++
  }
  if(covered.size!==changed.size)bad('Có xương đã chỉnh nhưng thiếu ma trận lưới con. Hãy xuất bản Xương.')
  // Verify the final serialized world transforms, not just the calculated
  // target matrix. Use the actual ancestry of the output, including new parents.
  const world=(d,table)=>{
   const memo=new Map(),visiting=new Set()
   function get(id){
    if(!table.has(id))return new Matrix4()
    if(memo.has(id))return memo.get(id)
    if(visiting.has(id))bad()
    visiting.add(id)
    const node=table.get(id)
    const result=get(node.parent).clone().multiply(local(values(d,node.offset,10)))
    visiting.delete(id);memo.set(id,result)
    return result
   }
   return get
  }
  if(count){
   const targetWorld=world(desired,byID),writtenWorld=world(out,byID)
   for(const node of bones){
    if(!node.bind)continue
    const at=node.bind-60
    if(out.getUint32(node.bind,true)!==desired.getUint32(node.bind,true))bad()
    if(!written.has(node.hash))continue
    validate(writtenWorld(node.hash).clone().multiply(matrix(out,at)),
             targetWorld(node.hash).clone().multiply(matrix(desired,at)))
   }
  }
  if(posed){
   for(const node of [after.head,after.neck])for(let i=0;i<40;i++)
    if(out.getUint8(node.offset+i)!==desired.getUint8(node.offset+i))bad('Tư thế đầu hoặc cổ bị thay đổi khi ghi lưới.')
  }
  counters.push((g==='M'?'Nam':'Nữ')+' · '+changed.size+' xương · '+count+' ma trận'+(posed?' · Giữ tư thế đầu và cổ':''))
 }
 const final=parseFile(output)
 if(!legacy)for(const g of ['M','F']){
  const expected=offsets(g,k=>now[g+k].base),actual=offsets(g,k=>final[g+k].base)
  if(Object.keys(expected).some(k=>Math.abs(actual[k]-expected[k])>.002)||
     Math.abs(final[g+'pitch'].base-now[g+'pitch'].base)>.001)
   bad('Đọc lại tư thế đầu và cổ không khớp. Hãy xuất bản Xương.')
 }
 return {output,report:counters.join('\n')}
}
