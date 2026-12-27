// x, y, desired diagonal (1 = rising), kind, optional shared actuator
export const rooms=[
 {name:'Fern hall',note:'Turn the mirrors to light the flower.',targets:[3],start:0b101101,
 pieces:[[1,2,1],[1,1,1],[4,1,0],[4,3,0],[5,2,1],[2,4,0]]},
 {name:'Orchid walk',note:'A gold prism sends light both straight and around a corner.',targets:[1,4],start:0b1111101,
 pieces:[[2,2,1,'prism'],[2,0,1],[5,0,0],[5,1,0],[4,2,0],[4,4,0],[1,3,0],[6,3,1]]},
 {name:'Moon garden',note:'The two violet mirrors always turn together.',targets:[1,3,4],start:0b110111111,
 pieces:[[0,2,1,'prism'],[0,0,1],[3,0,0,'pair',2],[3,1,0],[2,2,0,'prism'],[2,4,0],[5,2,0,'pair',2],[5,3,0],[4,0,1],[1,3,0]]}
]
export const bit=(room,i)=>1<<(room.pieces[i][4]??i)
export const raised=(room,state,i)=>room.pieces[i][2]^Number(!!(state&bit(room,i)))
export function shine(room,state){
 const queue=[[-1,2,1,0]],seen=new Set(),lit=new Set(),hits=new Set(),rays=[]
 for(let k=0;k<queue.length;k++){
  const [x,y,u,v]=queue[k]
  const key=queue[k].join(':')
  if(seen.has(key))continue
  seen.add(key)
  const a=x+u,b=y+v
  rays.push([x,y,a,b])
  if(a===7&&room.targets.includes(b))lit.add(b)
  if(a<0||a>=7||b<0||b>=5)continue
  const i=room.pieces.findIndex(([cx,cy])=>cx===a&&cy===b)
  if(i<0||room.pieces[i][3]==='prism')queue.push([a,b,u,v])
  if(i>=0){
   hits.add(i)
   const sign=raised(room,state,i)?-1:1
   queue.push([a,b,sign*v,sign*u])
  }
 }
 return {rays,lit,hits,solved:lit.size===room.targets.length}
}
const bitCount=n=>{let count=0;while(n){n&=n-1;count++}return count}
const answers=new WeakMap()
export function configurations(room){
 if(answers.has(room))return answers.get(room)
 const controls=room.pieces.map((_,i)=>bit(room,i)).reduce((a,b)=>a|b,0)
 const solved=[]
 for(let n=0;n<=controls;n++)if((n&controls)===n&&shine(room,n).solved)solved.push(n)
 answers.set(room,solved)
 return solved
}
export function guide(room,state){
 let cost=Infinity,diff=0
 for(const end of configurations(room)){
  const moves=bitCount(end^state)
  if(moves<cost){cost=moves;diff=end^state}
 }
 const hits=[...shine(room,state).hits]
 const i=hits.find(index=>bit(room,index)&diff)??room.pieces.findIndex((_,i)=>bit(room,i)&diff)
 return {cost,index:i}
}
