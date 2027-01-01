// node Checks/pose.cjs [external uncompressed UnityFS files]
// To exercise migration, set INFINITY_125_CORE to build 125's FormaCore.js.
'use strict'
const fs=require('node:fs'), vm=require('node:vm'), path=require('node:path')
const assert=require('node:assert/strict')
const root=path.join(__dirname,'..','Resources')
function engine(file){
  const context=vm.createContext({})
  vm.runInContext(fs.readFileSync(file,'utf8'),context)
  return (op,fields={})=>{
    const result=JSON.parse(context.FormaNative.run(JSON.stringify({op,...fields})))
    if(result.failure)throw Error(result.failure)
    return result
  }
}
const run=engine(path.join(root,'FormaCore.js'))
const legacy=process.env.INFINITY_125_CORE && engine(process.env.INFINITY_125_CORE)
const load=data=>run('load',{name:'case',data}).state
const exportBones=()=>run('export',{logical:true}).data
const bake=data=>run('surface',{data}).data
const equal=(a,b,why)=>assert.ok(a===b,why)
const near=(a,b)=>assert.ok(Math.abs(a-b)<=.002,JSON.stringify([a,b]))
const poses={belly:[30,10,0],chest:[19,12,0],hip:[40,10,0],base:[0,0,0]}
function expectPose(state,expected){
  for(const sex of ['M','F']){
    const rig=state.avatarByRig[sex]
    expected.forEach((n,i)=>near(rig.group[i],n))
  }
}
const samples=['avatar_default.bin','avatar_46096.bin'].map(f=>path.join(root,f))
for(const [index,file] of samples.concat(process.argv.slice(2)).entries()){
  const data=fs.readFileSync(file,'base64')
  const before=load(data)
  for(const k of index<2?Object.keys(poses):['belly']){
    load(data)
    const [drop,front,shift]=poses[k]
    const request={groupMove:{drop:drop/100,front:front/100,shift:shift/100},keep:true,neckShare:.5}
    if(k==='base')request.pitch=0
    const avatar=run('prepareAvatar',request).data
    equal(run('export').data,data,'Preview mutated the input')
    expectPose(run('place',{k}).state,poses[k])
    equal(exportBones(),avatar,'Preset differs between tabs')
    const mesh=bake(avatar)
    expectPose(load(avatar),poses[k])
    expectPose(load(mesh),poses[k])
    equal(run('export').data,mesh,'Opening the mesh changed it')
    if(index<2 && k!=='base'){
      expectPose(run('edit',{k:'neck',n:1.5}).state,poses[k])
      expectPose(run('edit',{k:'neckW',n:1.85}).state,poses[k])
      const resized=exportBones()
      expectPose(load(bake(resized)),poses[k])
      load(avatar)
      equal(run('prepareAvatar',{keep:true,dimensions:{neck:1.5,neckW:1.85}}).data,resized,'Neck scale mismatch')
      if(legacy){
        legacy('load',{name:'legacy',data})
        legacy('place',{k})
        const old=legacy('surface',{data:legacy('export').data}).data
        const decoded=load(old)
        assert.deepEqual(decoded.skin,{M:'pose',F:'pose'})
        expectPose(decoded,poses[k])
        equal(run('export').data,old,'Migrating an unopened file')
        equal(exportBones(),avatar,'Recovered pose differs from the original')
        equal(bake(exportBones()),mesh,'Double-applied a recovered pose')
        // A nearby but unverified matrix must not be silently replaced.
        const original=Buffer.from(data,'base64'),copy=Buffer.from(old,'base64')
        const idx=copy.findIndex((b,i)=>b!==original[i])
        assert.ok(idx>=0)
        copy[idx]^=1
        const altered=copy.toString('base64')
        assert.ok(Object.values(load(altered).skin).includes('mixed'))
        equal(run('export').data,altered,'Rewrote unrecognized matrix data')
      }
    }
  }
  const combined={groupMove:{drop:.3,front:.1,shift:-.03},pitch:17,neckShare:.5,
                  dimensions:{size:1.25,neck:1.15,neckW:.94,head:1.24}}
  const target=[30,10,-3,17]
  load(data)
  const ready=run('prepareAvatar',{...combined,keep:true}).data
  run('tab',{k:'torso'})
  const applied=run('applyBodyDraft',combined).state
  expectPose(applied,target)
  assert.equal(applied.tab,'torso')
  equal(exportBones(),ready,'Draft and exported pose differ')
  run('applyBodyDraft',combined)
  run('undo')
  equal(run('export').data,data,'Repeated transfer added an extra undo step')
  run('redo')
  assert.throws(()=>run('applyBodyDraft',{dimensions:{neck:1.5},groupMove:{front:.99}}))
  equal(exportBones(),ready,'Invalid edit applied partially')
  const mixed=bake(ready)
  expectPose(load(mixed),target)
  equal(run('export').data,mixed,'Combined mesh drifted on open')
  run('tab',{k:'head'})
  expectPose(run('place',{k:'base'}).state,[0,0,0,0])
  equal(fs.readFileSync(file,'base64'),data,'Input file changed')
  assert.ok(before.avatarByRig.M && before.avatarByRig.F)
  console.log('PASS',index+1,'· both rigs, Avatar, Body, pose, scale, undo and reload')
}
