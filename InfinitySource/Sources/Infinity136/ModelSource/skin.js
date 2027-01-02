// The 12 affine components of each bind matrix are byte-identical in the two
// shipped reference assets. Match by rig and bone ID, never by array position.
import packed from './binds.json'
import {Matrix4,Quaternion,Vector3} from 'three'
import {decode} from './base64.js'
import {surface} from './surface.js'
import {groupPosition} from './asset.js'

export const places={base:[0,0,0],chest:[19,12,0],belly:[30,10,0],hip:[40,10,0]}

const rest={}
for(const sex of ['M','F']){
 rest[sex]=new Map(Object.entries(packed[sex]).map(([id,str])=>[Number(id),new Uint8Array(decode(str))]))
}
const identical=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i])
export const equalBuffers=(a,b)=>identical(new Uint8Array(a),new Uint8Array(b))
function classify(source,fields,g){
 const profile=fields[g+'headMode'].profile
 const bound=profile.bones.filter(b=>b.bind)
 const expected=rest[g]
 if(bound.length!==expected.size||bound.some(b=>!expected.has(b.hash)))return 'unknown'
 const changed=bound.filter(b=>!identical(new Uint8Array(source,b.bind-60,48),expected.get(b.hash)))
 if(changed.length===0)return 'original'
 if(changed.length===1&&changed[0].hash===profile.head.hash)return 'head'
 if(changed.length===2&&changed.every(b=>b===profile.head||b===profile.neck))return 'possiblePose'
 if(changed.length!==bound.length)return 'mixed'
 const field=fields[g+'size']
 if(!field||field.targets.length!==3||field.targets.some(t=>Math.abs(t.orig-field.base)>1e-5))return 'mixed'
 const view=new DataView(source)
 const ratios=[]
 for(const bone of bound){
  const ref=new DataView(expected.get(bone.hash).buffer)
  for(const j of [0,1,2,4,5,6,8,9,10]){
   const a=ref.getFloat32(j*4,true)
   if(Math.abs(a)>.4)ratios.push(view.getFloat32(bone.bind-60+j*4,true)/a)
  }
 }
 ratios.sort((a,b)=>a-b)
 const ratio=ratios[Math.floor(ratios.length/2)]
 const meanScale=field.targets.reduce((sum,t)=>sum+t.orig,0)/3
 const size=Math.fround(ratio*meanScale)
 if(!Number.isFinite(size)||size<.099999||size>10.00001||ratios.some(x=>Math.abs(x-ratio)>2e-5))return 'mixed'
 return size
}

// Old mesh files do not store a control record. Recover a known preset only
// when the old serializer reproduces every input byte, including both rigs.
function recoverPose(source,fields,g,result){
 const p=fields[g+'headMode'].profile
 if(p.mode!==1||!p.neck.bind||!p.head.bind)return
 const base=source.slice(0)
 const group=[p.neck,p.head]
 for(const bone of group)new Uint8Array(base,bone.bind-60,48).set(rest[g].get(bone.hash))
 const logical=base.slice(0),dv=new DataView(logical)
 for(const [drop,front,shift] of Object.values(places))for(const share of [.5,1]){
  const pos=groupPosition(g,{drop,front,shift},p,share,
   [fields[g+'neck'].base,fields[g+'neckW'].base,fields[g+'neckW'].base])
  for(const [i,arr] of [pos.neck,pos.pivot].entries())
   arr.forEach((v,j)=>dv.setFloat32(group[i].offset+4*j,v,true))
  if(!equalBuffers(surface(base,logical,true).output,source))continue
  if(result.reference===source){result.reference=source.slice(0);result.logical=source.slice(0)}
  for(const bone of group){
   for(const dst of [result.reference,result.logical])
    new Uint8Array(dst,bone.bind-60,48).set(rest[g].get(bone.hash))
   new Uint8Array(result.logical,bone.offset,12).set(new Uint8Array(logical,bone.offset,12))
  }
  result.kind[g]='pose'
  return
 }
}

// A nonuniform scale at the hips becomes a diagonal transform in hip
// coordinates. Only accept a decoded slider state after an exact re-bake.
// If another ancestor was also edited, do not guess its dimensions.
function recoverHips(source,fields,g,result){
 const keys=['stature','bodyDepth','breadth']
 const bones=fields[g+'headMode'].profile.bones
 const hips=bones.find(n=>n.hash===1529948125)
 if(!hips||keys.some(k=>fields[g+k]?.targets.length!==1))return
 const probe=hips.bind?hips:bones.find(n=>n.bind&&n.parent===hips.hash&&n.hash===4046623703)
 if(!probe||!rest[g].has(probe.hash))return
 const src=new DataView(source)
 const affine=(d,at)=>new Matrix4().set(...Array.from({length:12},(_,j)=>d.getFloat32(at+4*j,true)),0,0,0,1)
 const saved=affine(src,probe.bind-60)
 const original=affine(new DataView(rest[g].get(probe.hash).buffer),0)
 const edge=new Matrix4()
 if(probe!==hips){
  const v=Array.from({length:10},(_,j)=>src.getFloat32(probe.offset+4*j,true))
  edge.compose(new Vector3(...v.slice(0,3)),new Quaternion(...v.slice(3,7)).normalize(),new Vector3(...v.slice(7)))
 }
 const diag=edge.clone().multiply(saved).multiply(original.invert()).multiply(edge.invert()).elements
 const before=keys.map(k=>fields[g+k].targets[0])
 const values=before.map((t,i)=>Math.fround(t.orig*diag[i*5]))
 if(values.some(x=>!Number.isFinite(x)||x<.09999||x>10.00001))return
 const baseline=source.slice(0)
 for(const n of bones)if(n.bind)new Uint8Array(baseline,n.bind-60,48).set(rest[g].get(n.hash))
 const logical=baseline.slice(0),view=new DataView(logical)
 // Round-off from the matrix product can move an unchanged axis by one ULP.
 for(const snap of [true,false]){
  before.forEach((t,i)=>view.setFloat32(t.at,snap&&Math.abs(diag[5*i]-1)<1e-6?t.orig:values[i],true))
  if(!equalBuffers(surface(baseline,logical).output,source))continue
  if(result.reference===source){result.reference=source.slice(0);result.logical=source.slice(0)}
  for(const n of bones)if(n.bind)for(const dst of [result.reference,result.logical])
   new Uint8Array(dst,n.bind-60,48).set(rest[g].get(n.hash))
  for(const t of before)new DataView(result.logical).setUint32(t.at,view.getUint32(t.at,true),true)
  result.kind[g]='proportions'
  return
 }
}

export function inspectSkin(source,fields){
 const result={reference:source,logical:source,kind:{}}
 for(const g of ['M','F']){
  const kind=classify(source,fields,g)
  if(kind==='possiblePose'){
   result.kind[g]='mixed'
   try {recoverPose(source,fields,g,result)} catch { /* unknown meshes stay untouched */ }
   continue
  }
  if(typeof kind!=='number'){
   result.kind[g]=kind
   if(kind==='mixed')try{recoverHips(source,fields,g,result)}catch{ /* retain the unmodified source */ }
   continue
  }
  // Trust a recovered scale only if re-encoding it recreates the actual input
  // byte for byte, including translations, unrelated bones, and column markers.
  result.kind[g]='mixed'
  const baseline=source.slice(0)
  for(const b of fields[g+'headMode'].profile.bones){
   if(b.bind)new Uint8Array(baseline,b.bind-60,48).set(rest[g].get(b.hash))
  }
  const logical=baseline.slice(0),v=new DataView(logical)
  // Female root axes can differ by one Float32 step before rounding.
  const estimate=new Float32Array([kind]),bits=new Uint32Array(estimate.buffer),word=bits[0]
  let verified=false
  for(const delta of [0,-1,1,-2,2]){
   bits[0]=word+delta
   if(estimate[0]<.1||estimate[0]>10)continue
   for(const t of fields[g+'size'].targets)v.setFloat32(t.at,estimate[0],true)
   try{verified=equalBuffers(surface(baseline,logical).output,source)}
   catch{break}
   if(verified)break
  }
  if(!verified)continue
  if(result.reference===source){result.reference=source.slice(0);result.logical=source.slice(0)}
  for(const b of fields[g+'headMode'].profile.bones){
   if(!b.bind)continue
   for(const dst of [result.reference,result.logical])
    new Uint8Array(dst,b.bind-60,48).set(rest[g].get(b.hash))
  }
  for(const t of fields[g+'size'].targets)new DataView(result.logical).setFloat32(t.at,estimate[0],true)
  result.kind[g]='uniform'
 }
 return result
}
