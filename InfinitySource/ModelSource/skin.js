// The 12 affine components of each bind matrix are byte-identical in the two
// shipped reference assets. Match by rig and bone ID, never by array position.
import packed from './binds.json'
import {decode} from './base64.js'
import {surface} from './surface.js'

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

export function inspectSkin(source,fields){
 const result={reference:source,logical:source,kind:{}}
 for(const g of ['M','F']){
  const kind=classify(source,fields,g)
  if(typeof kind!=='number'){result.kind[g]=kind;continue}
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
