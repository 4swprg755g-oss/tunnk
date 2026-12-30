// node Checks/reopen.cjs [additional uncompressed UnityFS bundles...]
'use strict'
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const assert=require('node:assert/strict')
const dir=path.join(__dirname,'..','Resources')
const ctx=vm.createContext({})
for(const file of ['FormaCore','AimDrag'])
  vm.runInContext(fs.readFileSync(path.join(dir,file+'.js'),'utf8'),ctx)
const samples=['avatar_default.bin','avatar_46096.bin'].map(n=>path.join(dir,n))
const reference=fs.readFileSync(samples[0],'base64')
function call(op,params={}) {
  const response=JSON.parse(ctx.FormaNative.run(JSON.stringify({op,...params})))
  if(response.failure)throw Error(response.failure)
  return response
}
function edit(data,action='repairBody',ref=reference){
  const response=JSON.parse(ctx.InfinityDrag.apply(JSON.stringify({data,action,reference:ref,x:-.1,y:0,z:0,s:1.25})))
  if(response.failure)throw Error(response.failure)
  return response.data
}
const load=data=>call('load',{data,name:'test'}).state
const logical=dimensions=>call('prepareAvatar',{keep:true,dimensions}).data
const bake=data=>call('surface',{data}).data
const same=(actual,expected,why)=>assert.ok(actual===expected,why)
for(const file of samples){
  const source=fs.readFileSync(file,'base64')
  load(source)
  const double=bake(logical({size:2}))
  for (const size of [.1,.8,1.25,1.5,2,4,10]){
    load(source)
    const skeleton=logical({size}),mesh=bake(skeleton)
    const state=load(mesh)
    for(const g of ['M','F']){
      const values=state.avatarByRig[g]
      assert.equal(state.skin[g],'uniform')
      assert.ok(Math.abs(values.dimensions.size-size)<1e-6)
      assert.ok(Math.abs(values.dimensions.head-1)<1e-6)
      assert.ok(values.group.every(n=>Math.abs(n)<1e-5))
    }
    same(call('export').data,mesh,'no edit should preserve all bytes')
    same(call('export',{logical:true}).data,skeleton,'recover editable skeleton')
    same(bake(logical({size:2})),double,'absolute scale must not compound on reopen')
    same(edit(mesh),source,'restore body with baked transforms')
  }
  load(source)
  const mixed=bake(logical({size:1.2,height:1.4,neck:1.1}))
  const opened=load(mixed)
  for(const sex of ['M','F']){
    assert.equal(opened.skin[sex],'mixed')
    assert.ok(opened.avatarByRig[sex].group.every(x=>Math.abs(x)<1e-5))
  }
  same(call('export').data,mixed,'mixed mesh reopens losslessly')
  for(const op of ['dragLocal','linkR8','magicAttachment']){
    const smaller=edit(mixed,op)
    same(edit(smaller),source,'restore names, parents and matrices after '+op)
  }
  assert.throws(()=>edit(source,'repairBody',reference.slice(0,420)))
  console.log('PASS',path.basename(file),'uniform × 7, mixed, no drift, restore shortened names, invalid reference')
}
for(const filename of process.argv.slice(2)){
  const input=fs.readFileSync(filename,'base64')
  const repaired=edit(input)
  const state=load(repaired)
  same(edit(repaired),repaired,'second repair should be byte identical')
  for(const sex of ['M','F']){
    assert.equal(state.skin[sex],'original')
    assert.ok(state.avatarByRig[sex].group.every(n=>Math.abs(n)<1e-5))
  }
  assert.equal(input.length,repaired.length)
  same(fs.readFileSync(filename,'base64'),input,'input file is immutable')
  console.log('PASS',path.basename(path.dirname(filename)).slice(0,8),input===repaired?'matches reference rig':'restored')
}
