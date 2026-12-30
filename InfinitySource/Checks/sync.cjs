'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
const resources = path.resolve(__dirname, '..', 'Resources')
const context = vm.createContext({})
vm.runInContext(fs.readFileSync(path.join(resources,'FormaCore.js'),'utf8'), context)
const command = (op, fields={}) => {
  const reply = JSON.parse(context.FormaNative.run(JSON.stringify({op,...fields})))
  assert.ok(!reply.failure, reply.failure)
  return reply
}
const near = (a,b) => assert.ok(Math.abs(a-b) < 0.001, `${a} vs ${b}`)
function checkRigs(state) {
  assert.equal(state.linked, true)
  for (const rig of ['M','F']) {
    const {group,dimensions} = state.avatarByRig[rig]
    ;[12,0,-3,15].forEach((x,i)=>near(group[i],x))
    near(dimensions.height,1.15)
    near(dimensions.head,1.25)
  }
  assert.deepEqual(state.avatarHeadPosition,state.avatarByRig[state.g].position)
  assert.deepEqual(state.avatarGroupPosition,state.avatarByRig[state.g].group)
  assert.deepEqual(state.avatarDimensions,state.avatarByRig[state.g].dimensions)
}
for (const name of ['avatar_default.bin','avatar_46096.bin']) {
  const data = fs.readFileSync(path.join(resources,name)).toString('base64')
  const load = () => command('load',{data,name}).state
  load()
  assert.equal(command('sync',{k:'off'}).state.linked,true)
  command('sex',{k:'F'})
  command('tab',{k:'torso'})
  command('edit',{k:'height',n:1.15})
  command('tab',{k:'head'})
  for (const [k,n] of [['drop',12],['shift',-3],['pitch',15],['head',1.25]]) {
    command('edit',{k,n})
  }
  command('undo')
  checkRigs(command('redo').state)
  for (const k of ['M','F']) {
    checkRigs(command('sex',{k}).state)
    const config=JSON.parse(command('glb').doc).nodes[0].extras.forma
    load()
    checkRigs(command('import',{config}).state)
  }
  const out = command('export').data
  checkRigs(command('load',{data:out,name}).state)
  console.log('PASS',name,'body and head edits, undo, both GLB directions, export and reload')
}
