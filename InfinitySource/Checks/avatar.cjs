// No dependencies. Run from this source package with node Checks/avatar.cjs
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const resource = name => fs.readFileSync(path.join(__dirname, '..', 'Resources', name))
const context = vm.createContext({})
vm.runInContext(resource('FormaCore.js').toString('utf8'), context)
function request(op, fields = {}) {
  const result = JSON.parse(context.FormaNative.run(JSON.stringify({op,...fields})))
  if (result.failure) throw new Error(result.failure)
  return result
}
const load = bytes => request('load',{name:'Bản nhập',data:bytes.toString('base64')}).state
const headScales = {
  M:{head:1.5555551,depth:1.5555551,wide:1.5555551},
  F:{head:1.5,depth:1.5,wide:1.5}
}
const render = (settings = {}) => Buffer.from(
  request('prepareAvatar',{headScales,keep:true,...settings}).data,'base64')
const snapshot = (bytes,sex) => request('snapshot',{data:bytes.toString('base64'),sex})
  .frame.pieces.filter(p=>p.part === 'head')
const current = () => Buffer.from(request('export').data,'base64')
for (const name of ['avatar_default.bin','avatar_46096.bin']) {
  const raw=resource(name)
  load(raw)
  const scaled=render()
  assert.equal(scaled.length,raw.length)
  assert.notDeepEqual(scaled,raw)
  const moved=render({pitch:21,groupMove:{drop:.19,front:.12,shift:-.04},dimensions:{wide:1.68}})
  assert.deepEqual(current(),raw)
  for(const g of ['M','F']){
    const a=snapshot(raw,g),b=snapshot(scaled,g),c=snapshot(moved,g)
    assert(a.length===8 && a.length===b.length && b.length===c.length)
    for (let i=0;i<a.length;i++){
      // Six cranial surfaces and wireframes scale. The last pair belongs to the neck.
      if (i<6) assert.notDeepEqual(a[i].m,b[i].m)
      else assert.deepEqual(a[i].m,b[i].m)
      assert.notDeepEqual(b[i].m,c[i].m)
    }
  }
  load(scaled)
  assert.deepEqual(render(),scaled)
  load(moved)
  for (const k of ['M','F']) {
    const state=request('sex',{k}).state
    for(const field of ['head','depth','wide']) {
      const expected=field==='wide'?1.68:headScales[k][field]
      assert(Math.abs(state.avatarDimensions[field]-expected)<0.00001)
    }
    assert(state.avatarGroupPosition.every((v,i)=>Math.abs(v-[19,12,-4,21][i])<.002))
  }
  assert.throws(()=>load(Buffer.from('invalid asset')))
  assert.deepEqual(current(),moved)
  assert.throws(()=>render({headScales:{M:headScales.M}}))
  assert.deepEqual(current(),moved)
  console.log('PASS',name,'· preview, edits, both rigs, reload and invalid input')
}
