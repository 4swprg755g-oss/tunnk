// Run with node Checks/intake.cjs [external assetindexer ...]. Reads only.
'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
const root = path.join(__dirname,'..','Resources')
const api = vm.createContext({})
for (const js of ['AimDrag.js','FormaCore.js']) {
  vm.runInContext(fs.readFileSync(path.join(root,js),'utf8'), api)
}
const samples = ['avatar_default.bin','avatar_46096.bin'].map(name => path.join(root,name))
function run(op, fields={}) {
  const out = JSON.parse(api.FormaNative.run(JSON.stringify({op,...fields})))
  assert(!out.failure,out.failure)
  return out
}
assert.equal(api.InfinityDrag.auditTypes('YQ=='),null)
for(const asset of samples.concat(process.argv.slice(2))) {
  const input = fs.readFileSync(asset)
  const data = input.toString('base64')
  const before = run('load',{name:'Bản chọn ~3D',data})
  assert(before.state && before.frame)
  const schema = JSON.parse(api.InfinityDrag.auditTypes(data))
  if(samples.includes(asset)) {
    assert.equal(schema.objects,24)
    assert.equal(schema.colliders,0)
    assert.deepEqual(schema.names,[])
  }
  const exported = Buffer.from(run('export').data,'base64')
  assert.deepEqual(exported,input)
  const changed = Buffer.from(run('prepareAvatar',{groupMove:{drop:.12,shift:.02},pitch:16,keep:true,neckShare:.65,columns:{},dimensions:{}}).data,'base64')
  assert.notDeepEqual(changed,input)
  const reloaded = run('load',{name:'Đã chỉnh không có đuôi',data:changed.toString('base64')})
  assert(reloaded.state && reloaded.frame)
  assert.deepEqual(Buffer.from(run('export').data,'base64'),changed)
  assert.deepEqual(fs.readFileSync(asset),input)
  console.log('PASS',path.basename(asset),schema)
}
