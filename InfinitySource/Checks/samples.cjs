// node Checks/samples.cjs [drag-usp-file r8-file di-tat-file neck-file]
'use strict'
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const assert=require('node:assert/strict')
const catalog=require('../ModelSource/samples.json')
const resource=name=>fs.readFileSync(path.join(__dirname,'..','Resources',name))
const ctx=vm.createContext({})
vm.runInContext(resource('FormaCore.js').toString('utf8'),ctx)
function run(op,params={}){
 const result=JSON.parse(ctx.FormaNative.run(JSON.stringify({op,...params})))
 if(result.failure)throw Error(result.failure)
 return result
}
const load=b=>run('load',{name:'sample',data:b.toString('base64')}).state
const render=(sample,options={})=>run('prepareAvatar',{sample,keep:true,...options})
const asBytes=result=>Buffer.from(result.data,'base64')
const base=resource('avatar_46096.bin'),extended=resource('avatar_default.bin')
vm.runInContext(resource('AimDrag.js').toString('utf8'),ctx)
const input=[extended,base,base,extended],refs=process.argv.slice(2)
const keys=['dragUSP','r8','botDiTat','neck']
const csv=fs.readFileSync(path.join(__dirname,'Infinity-128-Float32.csv'),'utf8').trim().split(/\r?\n/).slice(1)
assert.equal(csv.length,120)
// Independent search on the clean fixtures. Also check there are no changes
// outside the expected float, name and parent fields.
function expected(b,key,only=false,mirror=false){
 const out=Buffer.from(b),rows=catalog[key].rows.slice()
 if(mirror)rows.push({...rows[0],sex:'F'})
 for(const row of rows){
  const start=out.indexOf('BaseBone'+(row.sex==='F'?'Female':'Male')+'_Mesh')
  const pattern=Buffer.alloc(4+row.name.length)
  pattern.writeUInt32LE(row.name.length)
  pattern.write(row.name,4,'ascii')
  const nameAt=b.indexOf(pattern,start)+4
  assert.ok(nameAt>start)
  const offset=nameAt-44,stored=b.readUInt32LE(nameAt-4),end=nameAt+Math.ceil(stored/4)*4
  assert.equal(b.readUInt32LE(end),row.id)
  assert.equal(b.readUInt32LE(end+4),row.parent)
  for(const [field,original,x] of row.fields){
   let at=offset+4*field
   if(field==='e33'){
    // Find the bind slot in the independent hash list, in serialized order.
    const title=start+Math.ceil(b.readUInt32LE(start-4)/4)*4
    const info=title+4+Math.ceil(b.readUInt32LE(title)/4)*4
    const count=b.readUInt32LE(info+8)
    assert.equal(count,40)
    const ids=Buffer.alloc(4)
    ids.writeUInt32LE(row.id)
    const here=b.indexOf(ids,end+8)
    const marker=Buffer.alloc(4)
    marker.writeUInt32LE(count)
    const table=b.lastIndexOf(marker,here)+4
    const i=(here-table)/4
    assert.ok(Number.isInteger(i)&&i>=0&&i<count)
    at=info+12+i*64+60
   }
   if(!mirror||row.sex!=='F')assert.equal(b.readFloatLE(at),Math.fround(original))
   out.writeFloatLE(x,at)
  }
  if(!only&&row.rename){
   out.writeUInt32LE(row.length,nameAt-4)
   out.fill(0,nameAt,end)
   out.write(row.rename,nameAt,'ascii')
  }
  if(!only&&row.move)out.writeUInt32LE(row.move,end+4)
 }
 return out
}
function cab(b){
 let p=12
 for(let i=0;i<2;i++)p=b.indexOf(0,p)+1
 const end=Number(b.readBigUInt64BE(p)),align=n=>Math.ceil(n/16)*16
 const header=b.readUInt32BE(8)>=7?align(p+20):p+20
 const start=header+b.readUInt32BE(p+8)
 return b.subarray(b.readUInt32BE(p+16)&512?align(start):start,end)
}
const same=(a,b,msg)=>assert.ok(a.equals(b),msg)
for(const [i,key] of keys.entries()){
 const data=input[i],ref=refs[i]&&fs.readFileSync(refs[i])
 const list=catalog[key].rows.flatMap(r=>r.fields)
 assert.equal(list.length,[20,10,50,20][i])
 const table=csv.filter(row=>row.startsWith(catalog[key].title+','))
 assert.equal(table.length,list.length)
 table.forEach((row,n)=>assert.deepEqual(row.split(',').slice(-2).map(Number).map(Math.fround),list[n].slice(1).map(Math.fround)))
 for(const b of [base,extended]){
  load(b)
  if(key==='neck'){
   const baseline=render(key,{sourceSlot:true})
   same(asBytes(baseline),b,'original default')
   assert.equal(baseline.sampleRows.length,0)
   const axis=Buffer.from(b)
   for(const name of ['Male','Female']){
    const start=b.indexOf('bone_Left_Weapon',b.indexOf('BaseBone'+name+'_Mesh'))-44
    axis.writeFloatLE(.18,start+4)
   }
   same(asBytes(render(key,{sourceSlot:true,slotEdits:{1:.18}})),axis,'edit only one axis in each rig')
   same(asBytes(render(key,{sourceSlot:true})),b,'restore original')
  }
  const result=render(key),bytes=asBytes(result)
  assert.equal(result.sampleRows.length,[24,12,55,24][i])
  same(bytes,expected(b,key),key+' full reference')
  same(asBytes(render(key,{onlyFloats:true})),expected(b,key,true),key+' Float32 only')
  same(asBytes(run('export')),b,'preview changed input')
  for(const sex of ['M','F'])assert.ok(run('snapshot',{data:result.data,sex}).frame)
  same(asBytes(run('surface',{data:result.data})),bytes,'mesh readback')
  load(bytes)
  same(asBytes(render(key)),bytes,'repeated application')
  assert.equal(render(key).sampleRows.length,0)
  if(ref&&b===data){
   same(cab(bytes),cab(ref),key+' uploaded CAB')
   load(ref)
   same(asBytes(render(key)),ref,'preserve metadata and trailer')
  }
 }
 console.log('PASS',key,'both layouts, readback, Float32 only, repeat'+(ref?', uploaded CAB':''))
}
load(base)
same(asBytes(render('r8',{mirrorR8:true})),expected(base,'r8',false,true),'optional R8 female')
for(const k of ['r8','dragUSP','neck']){
 const result=asBytes(render(k,{mirrorR8:true,slotEdits:{0:-.22,9:1.68}}))
 for(const name of ['Male','Female']){
  const slot=base.indexOf('bone_Left_Weapon',base.indexOf('BaseBone'+name+'_Mesh'))-44
  assert.equal(result.readFloatLE(slot),Math.fround(-.22))
  assert.equal(result.readFloatLE(slot+36),Math.fround(1.68))
 }
}
const pose={groupMove:{drop:.3,front:.1,shift:.02},pitch:14,dimensions:{head:1.45},columns:{Lpole:false}}
const withEdits=render('botDiTat',pose)
assert.match(withEdits.text,/Giữ 6 giá trị/)
const reread=load(asBytes(withEdits))
for(const rig of Object.values(reread.avatarByRig)){
 assert.ok(rig.group.every((x,i)=>Math.abs(x-[30,10,2,14][i])<.002))
 assert.ok(Math.abs(rig.dimensions.head-1.45)<.00001)
}
load(base)
assert.throws(()=>render('dragUSP',{slotEdits:{2:12}}))
assert.throws(()=>render('missing'))
same(asBytes(run('export')),base,'bad request')
const bad=Buffer.from(base)
const left=bad.indexOf('bone_Left_Weapon')
bad.writeUInt32LE(96688289,left+20)
load(bad)
assert.throws(()=>render('dragUSP'),/không khớp cấu trúc/)
same(asBytes(run('export')),bad,'bad parent')
// Swap adjacent, complete records without moving their bind matrices.
const shifted=Buffer.from(base)
const first=left-44,second=left+24,third=second+52+Math.ceil(base.readUInt32LE(second+40)/4)*4
base.copy(shifted,first,second,third)
base.copy(shifted,first+third-second,first,second)
load(shifted)
same(asBytes(render('dragUSP')),expected(shifted,'dragUSP'),'record order')
console.log('PASS manual overrides, optional mirror, incompatible input, reordered records')
// The shorter Unity string in Magic uses the app's structured object writer.
// Cross-check the Swift UI constants too, independently of the bundled core.
const swift=fs.readFileSync(path.join(__dirname,'../InfinityUI/UnityFSEngine.swift'),'utf8')
const r8=JSON.parse(swift.match(/static let r8Linked:[^=]+?= (\[[^\]]+\])/)[1])
function rows(name){
 const match=swift.match(new RegExp('static let '+name+': [^=]+?= (\\[[^;]+?\\n    \\])'))
 assert.ok(match)
 return JSON.parse(match[1]).map(row=>row.map(Math.fround))
}
const magic=rows('magicAsset')
assert.deepEqual(rows('neckAsset'),catalog.neck.rows.map(r=>r.fields.map(v=>Math.fround(v[2]))))
assert.deepEqual(rows('dragUSP'),catalog.dragUSP.rows.map(r=>r.fields.map(v=>Math.fround(v[2]))))
assert.deepEqual(r8.map(Math.fround),catalog.r8.rows[0].fields.map(v=>Math.fround(v[2])))
const table=csv.filter(row=>row.startsWith('AIM Magic,'))
assert.deepEqual(magic.flat(),table.map(row=>Math.fround(Number(row.split(',').at(-1)))))
assert.notEqual(magic[0][3],magic[1][3])
for(const b of [base,extended]){
 load(b)
 const link=JSON.parse(ctx.InfinityDrag.apply(JSON.stringify({action:'magicAttachment',data:b.toString('base64')})))
 assert.ok(!link.failure,link.failure)
 const result=asBytes(link)
 for(const [i,sex] of ['Male','Female'].entries()){
  const slot=b.indexOf('bone_Left_Weapon',b.indexOf('BaseBone'+sex+'_Mesh'))-44
  assert.equal(result.readUInt32LE(slot+40),10)
  assert.equal(result.toString('ascii',slot+44,slot+54),'bone_Spine')
  assert.equal(result.readUInt32LE(slot+56),3097930275)
  assert.equal(result.readUInt32LE(slot+60),2753558450)
  for(const [j,x] of magic[i].entries())result.writeFloatLE(x,slot+j*4)
 }
 const data=result.toString('base64')
 same(asBytes(run('surface',{data})),result,'magic mesh')
 load(result)
 same(asBytes(run('export')),result,'magic reload')
}
console.log('PASS Magic names, parent, 20 Float32, separate X rotations, preview and export')
