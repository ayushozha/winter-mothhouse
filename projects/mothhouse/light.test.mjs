import test from 'node:test'
import assert from 'node:assert/strict'
import {rooms,bit,raised,shine,guide,configurations} from './light.mjs'
test('three distinct rooms force reflection, splitting, then coupled movement',()=>{
 assert.equal(rooms.length,3)
 assert.deepEqual(rooms.map(room=>room.targets.length),[1,2,3])
 rooms.forEach(room=>{
  assert.equal(shine(room,room.start).solved,false)
  assert.ok(guide(room,room.start).cost>=3)
  assert.equal(shine(room,0).solved,true)
  assert.ok(configurations(room).length>0)
 })
})
test('every valid switch configuration reaches all flowers with exact guidance',()=>{
 for(const room of rooms){
  const controls=new Set(room.pieces.map((_,i)=>bit(room,i)))
  const mask=[...controls].reduce((a,b)=>a|b,0)
  for(let s=0;s<=mask;s++){
   if(s&~mask)continue
   let copy=s
   const initial=guide(room,s).cost
   for(let j=0;j<initial;j++){
    const {index,cost}=guide(room,copy)
    assert.equal(cost,initial-j)
    assert.ok(index>=0)
    copy^=bit(room,index)
   }
   const {solved,lit,rays}=shine(room,copy)
   assert.ok(solved)
   assert.deepEqual([...lit].sort(),room.targets)
   assert.ok(rays.length<=141)
  }
 }
})
test('every ray travels one cell and is propagated once even if a path returns',()=>{
 for(const room of rooms)for(let i=0;i<2**room.pieces.length;i++){
  const {rays}=shine(room,i)
  assert.equal(new Set(rays.map(s=>s.join(','))).size,rays.length)
  for(const [a,b,c,d] of rays)assert.equal(Math.abs(a-c)+Math.abs(b-d),1)
 }
})
test('paired mirrors reverse each other in the same turn',()=>{
 const room=rooms[2],state=room.start,after=state^bit(room,6)
 for(const i of [2,6])assert.notEqual(raised(room,state,i),raised(room,after,i))
 assert.equal(raised(room,state,4),raised(room,after,4))
})
