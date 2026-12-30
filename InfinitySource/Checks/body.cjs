// Run with Node 18+. Optional local UnityFS files are read only.
'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
const dir = path.join(__dirname,'..','Resources')
const context = vm.createContext({})
vm.runInContext(fs.readFileSync(path.join(dir,'FormaCore.js'),'utf8'),context)
function run(op,fields={}) {
  const out=JSON.parse(context.FormaNative.run(JSON.stringify({op,...fields})))
  if(out.failure) throw new Error(out.failure)
  return out
}
const fixtures = ['avatar_default.bin','avatar_46096.bin'].map(n=>path.join(dir,n))
const dimensions = {size:1.25,stature:1.12,breadth:1.35,bodyDepth:1.08,
                    height:1.15,chest:1.03,thick:1.1,neck:1.04,neckW:1.12,
                    head:1.15,wide:1.07,depth:1.12}
const asBytes = data => Buffer.from(data,'base64')
const near = (a,b) => assert.ok(Math.abs(a-b)<0.00002,`${a} vs ${b}`)
function check(state,values) {
  for(const sex of ['M','F']) for(const [k,v] of Object.entries(values))
    near(state.avatarByRig[sex].dimensions[k],v)
}
function bake(data) {
  const out=run('surface',{data})
  assert.equal(asBytes(out.data).length,asBytes(data).length)
  assert.notEqual(out.data,data,'lưới cần có biến đổi')
  const matches = Array.from(out.text.matchAll(/(\d+) ma trận/g),m=>Number(m[1]))
  assert.equal(matches.length,2)
  assert.ok(matches.every(n=>n>0))
  return out.data
}
for(const file of fixtures.concat(process.argv.slice(2))) {
  const data=fs.readFileSync(file).toString('base64')
  const load = (source=data)=>run('load',{data:source,name:'body-copy'}).state
  const initial=load()
  const avatar = run('prepareAvatar',{keep:true,dimensions}).data
  assert.ok(run('export').data===data,'Avatar preview changed the input')
  check(load(avatar),dimensions)
  load()
  check(run('bodyDimensions',{dimensions}).state,dimensions)
  check(run('bodyDimensions',{dimensions}).state,dimensions)
  const logical=run('export').data
  assert.ok(logical===avatar,'body and avatar differ')
  const baked=bake(logical)
  run('undo')
  assert.ok(run('export').data===data,'undo did not restore input')
  run('redo')
  assert.ok(run('export').data===logical,'redo lost changes')
  assert.throws(()=>run('bodyDimensions',{dimensions:{size:2,breadth:99}}))
  assert.ok(run('export').data===logical,'invalid edit partially applied')
  run('tab',{k:'torso'})
  check(run('edit',{k:'size',n:1.6}).state,{...dimensions,size:1.6})
  const applied = run('export').data
  check(load(applied),{...dimensions,size:1.6})
  load(baked)
  assert.ok(run('export').data===baked,'reopening a mesh should preserve it')
  if(fixtures.includes(file)) {
    for(const [tab,key] of [['arm','arm'],['shoulder','shoulder'],['leg','leg'],
                            ['arm','fore'],['leg','foot'],['arm','palm']]) {
      load()
      run('tab',{k:tab,side:'B'})
      run('edit',{k:key,n:1.38})
      bake(run('export').data)
    }
    assert.equal(initial.dirty,0)
  }
  console.log('PASS',path.basename(file),'Avatar ↔ body, mesh, undo, reload, atomic rejection')
}
