import {rooms,shine,guide,bit,raised} from './light.mjs'
const $=s=>document.querySelector(s)
const el=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls})
const say=s=>{$('#spoken').textContent=s}
let level,room,state,turns,hints,tiles,solved,total=0,help=0,audio
const sound=$('#sound'), next=$('#next')
function tap(win=false){
 if(!audio||sound.getAttribute('aria-pressed')==='false')return
 if(audio.state==='suspended')audio.resume()
 const voice=audio.createOscillator(),env=audio.createGain(),now=audio.currentTime
 voice.frequency.setValueAtTime(win?1670:1120,now)
 voice.frequency.exponentialRampToValueAtTime(win?1320:390,now+.04)
 env.gain.setValueAtTime(.025,now)
 env.gain.exponentialRampToValueAtTime(.0001,now+(win?.67:.11))
 voice.connect(env).connect(audio.destination)
 voice.start(now);voice.stop(now+.7)
}
sound.addEventListener('click',()=>{
 if(!globalThis.AudioContext){sound.textContent='No audio';return}
 audio??=new AudioContext()
 sound.setAttribute('aria-pressed',String(sound.getAttribute('aria-pressed')!=='true'))
 tap(true)
})
function displayScore(lit){
 $('#score').textContent=turns+' turn'+(turns===1?'':'s')+'   ·   '+lit+' / '+room.targets.length+' in bloom   ·   '+hints+' hint'+(hints===1?'':'s')
}
function draw(){
 const {rays,lit,solved:win}=shine(room,state)
 solved=win
 document.body.classList.toggle('done',solved)
 next.hidden=!solved
 next.textContent=level===2?'Open the window  →':'Enter '+rooms[level+1].name+'  →'
 $('#rays').replaceChildren(...rays.map(([x,y,a,b])=>{
  const line=document.createElementNS('http://www.w3.org/2000/svg','line')
  const endX=a<0?101:a===7&&!room.targets.includes(b)?799:150+100*a
  const endY=Math.min(499,Math.max(1,50+100*b))
  for(const [k,v] of Object.entries({x1:150+100*x,y1:50+100*y,x2:endX,y2:endY}))line.setAttribute(k,v)
  return line
 }))
 tiles.forEach((node,i)=>{
  const [x,y,,kind]=room.pieces[i],up=!!raised(room,state,i)
  node.disabled=solved
  node.classList.remove('hinted')
  node.classList.toggle('rise',up)
  node.setAttribute('aria-label',(kind==='pair'?'Linked mirror':kind==='prism'?'Splitting prism':'Mirror')+' at column '+(x+1)+', row '+(y+1)+', '+(up?'rising':'falling')+' diagonal')
 })
 document.querySelectorAll('.bloom').forEach(node=>{
  const y=Number(node.dataset.row),litNow=lit.has(y)
  node.classList.toggle('awake',litNow)
  node.setAttribute('aria-label','Row '+(y+1)+(litNow?' in bloom':' unlit'))
 })
 displayScore(lit.size)
 if(solved){
  say('All flowers are in bloom. '+next.textContent)
  next.focus({preventScroll:true})
 }
}
function start(n){
 level=n;room=rooms[level];state=room.start;turns=0;hints=0;tiles=[]
 document.body.dataset.room=String(n)
 $('#number').textContent='0'+(level+1)+' / 03'
 $('#room').textContent=room.name
 $('#note').textContent=room.note
 const board=$('#board')
 board.replaceChildren()
 for(let y=0;y<5;y++)for(let x=0;x<7;x++){
  const cell=el('div','cell')
  board.append(cell)
  const i=room.pieces.findIndex(p=>p[0]===x&&p[1]===y)
  if(i<0)continue
  const b=el('button','tile '+(room.pieces[i][3]||''))
  b.dataset.index=i
  b.append(el('i','sprite'))
  b.onclick=()=>{
   if(solved)return
   state^=bit(room,i);turns++;draw();tap(solved)
  }
  tiles[i]=b
  cell.append(b)
 }
 $('#petals').replaceChildren(...room.targets.map(y=>{
  const b=el('i','sprite bloom')
  b.style.top=(y*20)+'%';b.dataset.row=y;b.setAttribute('role','img')
  return b
 }))
 draw()
 say(room.name+'. '+room.note)
}
$('#hint').onclick=()=>{
 if(solved)return
 const {index,cost}=guide(room,state)
 const b=tiles[index]
 if(!b.classList.contains('hinted'))hints++
 b.classList.add('hinted')
 b.focus({preventScroll:true})
 say('Turn '+b.getAttribute('aria-label')+'. At least '+cost+' turn'+(cost===1?'':'s')+' left.')
 displayScore(shine(room,state).lit.size)
 tap()
}
$('#reset').onclick=()=>{start(level);tap()}
next.onclick=()=>{
 if(!solved)return
 total+=turns;help+=hints
 if(level<rooms.length-1){start(level+1);tap(true);return}
 let best=total
 try{
  const key='mothhouse.shortest'
  best=Math.min(total,Number(localStorage.getItem(key))||total)
  localStorage.setItem(key,String(best))
 }catch{}
 $('#result').textContent=total+' turns · '+help+' hint'+(help===1?'':'s')+' · Best '+best+' turns'
 $('dialog').showModal()
 tap(true)
}
$('dialog').oncancel=e=>{e.preventDefault();$('#again').click()}
$('#again').onclick=()=>{
 $('dialog').close();total=0;help=0;start(0);tap()
}
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||$('dialog').open||e.repeat)return
 if(e.key.toLowerCase()==='r')$('#reset').click()
 if(e.key.toLowerCase()==='h'&&!solved)$('#hint').click()
})
start(0)
