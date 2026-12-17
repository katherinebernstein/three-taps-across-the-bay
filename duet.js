;(()=>{
'use strict'
const S=window.Sunset
const fish=0,key=1,shell=2,gull=3
const harbour={
  gaps:[[fish,key],[key,fish]],
  wheels:[[fish,fish,null],[key,key,null]],
  start:[0,1]
}
const tower={
  gaps:[[fish,key,shell,gull],[shell,key,fish,gull]],
  wheels:[[gull,fish,null,shell,key],[null,key,gull,fish,shell]],
  start:[0,0,1,1]
}
const names=['Nina','Lina'], shapes=['fish','key','shell','gull']
let room,c,hover,focus,motion,spin,bump
const last=()=>room.start.length
const here=(p,i=p.walk)=>room.wheels[i][p.pos[i]]
const progress=(g,m,duration)=>m&&!g.s.reduced?clamp((g.t-m.t)/duration):1
const stride=(g,i)=>progress(g,motion[i],.59)
const rotationTime=g=>progress(g,spin,.48)
const together=g=>g.p.pos.every((n,i)=>n===last()&&stride(g,i)===1)
const finished=p=>p.touch.every(Boolean)
const start=()=>({walk:0,pos:[0,0],own:room.start.slice(),touch:[false,false],trip:'',door:false})
function settle(){
  hover=focus=spin=bump=null
  motion=[null,null]
}
function goal(g){
  const p=g.p
  if(!p.ready||finished(p))g.goal('')
  else if(room===tower)g.goal(1422,p.door?1808:1803)
  else g.goal(1344,1791)
}
function remember(p){
  const {pos,own,touch,walk,trip,door}=p
  p.undo={pos:pos.slice(),own:own.slice(),touch:touch.slice(),walk,trip,door}
  focus=null
}
function restore(g,state){
  Object.assign(g.p,state,{undo:null})
  settle()
  goal(g)
  g.resume()
}
function recovery(g){
  const p=g.p
  if(!p.ready||finished(p))return []
  const actions=[]
  if(p.undo)actions.push(['u','Undo last move',()=>restore(g,p.undo)])
  actions.push(['r','Start this puzzle over',()=>g.panel(1920,[
    ['1','Start over',()=>restore(g,start())],['esc','Keep going',g.resume]
  ])])
  return actions
}
const knock=(g,d=0)=>g.sound.spot(47.155,.19,.46,d?1.09:1,d)
function conversation(g){
  const p=g.p
  const boat=()=>g.say([1339,1340],()=>{
    p.talked=true
    g.note(1662);g.note(1663)
    goal(g)
  })
  const ask=()=>g.choose('…',[
    [1330,()=>g.say([1330,1331,1332,1333],boat)],
    [1334,()=>g.say([1334,1335,1336],boat)]
  ])
  g.say([1313,1314,1315,1317,1318,1319,1320,1322,1323,1324],()=>{
    knock(g)
    g.say([1326,1327,1328],ask)
  })
}
function enter(g,layout){
  room=layout
  c=g.c
  settle()
  if(!g.p.pos)Object.assign(g.p,start(),{ready:room===tower})
  goal(g)
  for(const key of ['corte','stone','portonight',room===harbour?'peachsky':'indigo'])g.art(key)
  if(room===harbour&&!g.p.talked){
    g.art('afterglow')
    g.art('glassvisit')
    conversation(g)
  }
}
function choose(g,i){
  g.p.walk=i
  focus=null
}
function tug(g){
  g.p.tug=true
  spin={shape:fish,t:g.t}
  g.sound.spot(47.155,.18,.39,.67)
  g.say([1347,1348],()=>{
    g.p.ready=true
    g.p.tug=false
    spin={shape:fish,t:g.t,release:true}
    goal(g)
  })
}
function canTurn(g,k){
  const i=g.p.walk,other=1-i
  return k!=null&&stride(g,i)===1&&rotationTime(g)===1&&
    (motion[other]?.shape!==k||stride(g,other)===1)
}
function turn(g){
  const p=g.p,i=p.walk,k=here(p)
  if(!canTurn(g,k))return
  remember(p)
  p.own[k]=1-p.own[k]
  spin={shape:k,t:g.t}
  g.sound.spot(47.155,.2,.55,.59)
  if(room===tower){
    if(k===gull&&i===1&&p.pos[1]===2){
      if(p.trip==='counted'&&!p.own[gull])p.trip='lent'
      else if(p.trip==='across'&&p.own[gull])p.trip='return'
      else p.trip=''
    }else p.trip=''
    return
  }
  const other=1-i
  if(!p.early&&p.pos[i]===0&&p.own.every(v=>v===other)){
    p.early=true
    g.say(i?[2007,2008]:[1354,1355])
  }else if(!p.sorry&&p.own[k]===i&&room.gaps[other][p.pos[other]]===k){
    p.sorry=true
    g.say(i?[2009,2010]:[1357,1358])
  }
}
function inspect(g,k){
  focus=focus===k?null:k
}
function edge(g,i,d,k){
  const p=g.p
  bump={i,d,t:g.t}
  focus=k
  if(room===tower&&!p.missed){
    p.missed=true
    g.say([i?1430:1431])
  }
}
function canStep(g,d){
  const i=g.p.walk,n=g.p.pos[i],to=n+d
  return to>=0&&to<=last()&&stride(g,i)===1&&
    (spin?.shape!==room.gaps[i][Math.min(n,to)]||rotationTime(g)===1)
}
function step(g,d){
  const p=g.p,i=p.walk,n=p.pos[i],to=n+d
  if(!canStep(g,d))return
  const k=room.gaps[i][Math.min(n,to)]
  if(p.own[k]!==i){edge(g,i,d,k);return}
  remember(p)
  p.pos[i]=to
  p.touch[i]=false
  motion[i]={from:n,shape:k,t:g.t}
  g.sound.spot(d>0?5.18:5.51,.16,.34,i?.94:1.14)
  if(room===harbour)return
  if(i&&to===4)p.door=true
  goal(g)
  const trip=p.trip
  p.trip=''
  if(i&&n===4&&p.pos[0]===3&&p.own[gull]===1&&!p.departed){
    p.departed=true
    p.trip='back'
    g.say([1444,1446,1447,1448,1449])
  }else if(i&&trip==='back'&&to===2){
    p.trip='counted'
    g.note(1666)
    g.say([1451])
  }else if(!i&&trip==='lent'&&to===4)p.trip='across'
  else if(i&&trip==='return'&&to===3){
    p.trip='one'
    g.say([1453])
  }else if(i&&trip==='one'&&to===4)g.say([1455])
}
function touch(g){
  const p=g.p,i=p.walk
  if(p.pos[i]!==last()||p.touch[i]||stride(g,i)<1)return
  remember(p)
  p.touch[i]=true
  if(room===harbour){
    g.sound.spot(47.155,.19,.56,.8)
    if(finished(p)){
      g.note(1664)
      goal(g)
      g.say([1364,1365])
    }
  }else if(finished(p)){
    goal(g)
    knock(g);knock(g,.29)
    g.say([1460],()=>g.go('lenses'))
  }else if(!together(g)&&!p.bedtime){
    p.bedtime=true
    g.say([1435,1436,1437])
  }
}
function actions(g){
  const p=g.p,i=p.walk,n=p.pos[i],k=here(p)
  if(!p.ready)return [['f',1345,()=>tug(g)]]
  if(finished(p))return [['f',room===tower?1461:1366,()=>g.go(room===tower?'lenses':'loft')]]
  const list=names.map((name,j)=>[String(j+1),name,()=>choose(g,j)])
  if(stride(g,i)<1)return list
  for(const [key,d] of [['arrowleft',-dir(i)],['arrowright',dir(i)]]){
    if(canStep(g,d))list.push([key,d>0?'Ahead':'Back',()=>step(g,d)])
  }
  const atDoor=n===last()&&!p.touch[i]
  if(canTurn(g,k))list.push(['f','Turn the '+shapes[k]+' plank',()=>turn(g)])
  if(atDoor)list.push([k==null?'f':'h',room===harbour?1361+i:together(g)?1457+i:1434,()=>touch(g)])
  if(k!=null&&!atDoor)list.push(['shift',1426,()=>{if(g.keys.has('shift'))focus=null;else inspect(g,k)}])
  if(room===tower&&n===4&&!together(g))list.push(['v',1439,()=>{focus=focus===-1?null:-1}])
  return list
}
function keyboard(g,k){
  const p=g.p
  if(!p.ready||finished(p))return false
  if(k==='a'||k==='d')step(g,dir(p.walk)*(k==='a'?-1:1))
  else if(k==='shift')focus=null
  else if(k==='esc'&&focus!=null)focus=null
  else return false
  return true
}
const W=1672,H=941,half=W/2,tau=Math.PI*2
const ink='#27162f',brass='#d08739',sun='#ffe18f',milk='#fff7cf'
const clamp=x=>Math.min(1,Math.max(x,0))
const ease=x=>clamp(x)**2*(3-2*clamp(x))
const dir=i=>i?-1:1
const stamp=(x,y,scale,angle,fn)=>{
  c.save()
  c.translate(x,y)
  if(angle)c.rotate(angle)
  c.scale(scale,scale)
  fn()
  c.restore()
}
function path(d,color,w=0){
  const a=new Path2D(d)
  if(w){c.lineWidth=w;c.strokeStyle=color;c.stroke(a)}
  else{c.fillStyle=color;c.fill(a)}
}
function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function oval(x,y,r,color,h=r){
  c.beginPath();c.ellipse(x,y,r,h,0,0,tau);c.fillStyle=color;c.fill()
}
function shade(y,h,...colors){
  const grad=c.createLinearGradient(0,y,0,y+h)
  colors.forEach((color,i)=>grad.addColorStop(i/(colors.length-1),color))
  return grad
}
function glow(x,y,r,color){
  const f=c.createRadialGradient(x,y,0,x,y,r)
  f.addColorStop(0,color);f.addColorStop(1,color.slice(0,7)+'00')
  rect(x-r,y-r,2*r,2*r,f)
}
function type(s,x,y,size,col=milk){
  c.font='bold '+size+'px Georgia'
  c.textAlign='center'
  c.strokeStyle=ink;c.lineWidth=5
  c.strokeText(s,x,y)
  c.fillStyle=col
  c.fillText(s,x,y)
}
function carving(k,x,y,z,lit){
  stamp(x,y,z,0,()=>{
    const color=lit?milk:sun
    if(k===fish){
      path('M-17 0Q-4 -19 13 -3L22 -10L21 10L13 4Q-4 18 -17 0Z',color)
      oval(-8,-2,2,ink)
      path('M-4 -7Q2 1 -3 7',ink,2)
    }else if(k===key){
      c.rotate(-.67)
      oval(-10,0,9,color)
      oval(-10,0,4,ink)
      path('M-4 0H18V7M10 0V6',color,5)
    }else if(k===shell){
      path('M-7 14L-19 -1Q-20 -10 -12 -10Q-9 -16 -4 -13Q0 -17 4 -13Q10 -16 13 -10Q20 -10 19 -1L7 14Z',color)
      path('M-4 9L-13 -5M4 9L13 -5M0 8V-10',ink,2.4)
    }else{
      path('M-23 -7Q-10 -14 0 -3Q11 -14 24 -9Q10 -6 3 5L12 7L3 9L-3 10Q-8 -3 -23 -7Z',color)
    }
  })
}
function point(i,n){
  const t=n/last()
  return [half-dir(i)*(710-632*t),605-144*t]
}
function board(k){
  const space=room===tower?238:348
  return [half+space*(k-(last()-1)/2),148+Math.abs(k-(last()-1)/2)*14]
}
const radius=()=>room===tower?39:52
function inRange(x,y,a,b,r,h=r){return ((a-x)/r)**2+((b-y)/h)**2<=1}
function findRope(x,y){
  for(let i=0;i<2;i++){
    for(let n=0;n<=last();n++){
      const [a,b]=point(i,n)
      if(inRange(x,y,a,b+77,54))return room.wheels[i][n]
      if(n===last())continue
      const [u,v]=point(i,n+.5)
      if(inRange(x,y,u,v+22,48,46))return room.gaps[i][n]
    }
  }
  for(let k=0;k<last();k++)if(inRange(x,y,...board(k),96,49))return k
  return null
}
const height=i=>i?174:139
function click(g,x,y){
  const p=g.p
  if(!p.ready){if(findRope(x,y)===fish)tug(g);return}
  if(finished(p))return
  for(let i=0;i<2;i++){
    if(inRange(x,y,half-dir(i)*475,769,91,48)){choose(g,i);return}
    const n=p.pos[i],[a,b]=point(i,n),[u,v]=point(i,last())
    if(i===p.walk&&n===last()&&inRange(x,y,u+dir(i)*39,v-103,47,119)){touch(g);return}
    if(inRange(x,y,a,b-height(i)*.62,55,height(i)*.75)){choose(g,i);return}
  }
  for(let n=0;n<=last();n++){
    const [a,b]=point(p.walk,n)
    if(n===p.pos[p.walk]&&here(p)!=null&&inRange(x,y,a,b+77,52)){turn(g);return}
    if(Math.abs(n-p.pos[p.walk])===1&&inRange(x,y,a,b+31,58,92)){
      step(g,n-p.pos[p.walk]);return
    }
  }
  const k=findRope(x,y)
  if(k!=null)inspect(g,k)
  else focus=null
}
function lantern(x,y,z){
  stamp(x,y,z,0,()=>{
    path('M0 -253V-41',ink,5)
    for(let j=-6;j>=-213;j-=25)path('M-4 '+j+'v-10q4 -6 8 0v10q-4 6 -8 0',brass,2)
    glow(0,4,143,'#ff9e23df')
    path('M-32 -27H32L24 39H-24Z',ink)
    path('M-28 -25H28L21 35H-21Z',shade(-25,60,'#ffb032','#fff6ad','#ffdb5f'))
    path('M-36 -26L-21 -40L-8 -43L0 -55L8 -43L21 -40L36 -26ZM-33 37H33L22 48H-22Z','#7a3925')
    path('M-33 -29L-21 -40L-8 -43M-29 -24H31M-30 39H28',sun,3)
    path('M-14 -25L-9 36M14 -25L9 36','#84411c',3)
    glow(0,4,61,'#fff492ff')
    oval(0,7,7,'#fffff1',17)
  })
}
function dust(g){
  if(g.s.reduced)return
  const t=g.t
  for(let i=0;i<69;i++)oval((i*73)%W+17*Math.sin(i+t*.3),((i*162-t*7)%680+680)%680,i%3+1,'#ffe8949c')
}
function walls(g){
  const harbourRoom=room===harbour
  g.cover(harbourRoom?'peachsky':'indigo')
  rect(0,0,W,H,shade(0,H,'#2a1025a8','#9f401239','#291435be'))
  for(let i=0;i<2;i++){
    c.save()
    if(i){c.translate(W,0);c.scale(-1,1)}
    c.save()
    const wall='M0 315L836 126V941H0Z'
    c.clip(new Path2D(wall))
    g.image('calce',-45,100,980,890)
    rect(0,0,840,H,shade(164,580,i?'#562355cf':'#6b2651c9',i?'#5b294580':'#a74e285e','#38173dcd'))
    for(let j=0;j<4;j++){
      const x=41+j*220,y=482-j*51
      const arch='M'+(x-69)+' '+(y+55)+'v-65a69 73 0 0 1 138 0v65Z'
      path(arch,'#47162db7',18)
      path(arch,'#f7b760ab',8)
      c.save()
      c.clip(new Path2D(arch))
      if(i){c.translate(W,0);c.scale(-1,1)}
      g.image(harbourRoom?'afterglow':'portonight',0,47,W,650)
      c.restore()
      path('M'+x+' '+(y-79)+'v135m-67 -67h133','#602d30',5)
      path('M'+(x-76)+' '+(y+49)+'h152',sun,6)
      path('M'+(x-75)+' '+(y+55)+'h151','#562742',8)
    }
    const drop='M0 655L836 465V942H0Z'
    path(drop,shade(460,443,'#4f2444','#311a3c','#111c33'))
    c.restore()
    for(const [w,col] of [[33,ink],[24,'#702939'],[18,'#9c5031'],[10,'#683329'],[3,'#ffcc67']])path('M-8 319L840 125',col,w)
    for(let j=0;j<6;j++){
      const x=8+j*147,y=312-j*33.7
      path('M'+x+' '+(y+13)+'l22 -5l-5 27l-13 5Z','#4c1d36')
      oval(x+10,y+19,4,brass)
    }
    path('M-4 255L806 318L-2 403Z','#ffdc6950')
    path('M-5 239L765 145L3 333Z','#ffe49040')
    path('M0 0H817L0 83Z','#251429ec')
    path('M0 77L817 -4',brass,7)
    path('M0 92L817 1',ink,9)
    lantern(93,235,.91)
    c.restore()
  }
  dust(g)
  rect(0,590,W,351,shade(590,351,'#24103200','#17102bb8','#11182f'))
}
function rope(k,lit){
  const [u,v]=board(k)
  for(let i=0;i<2;i++){
    for(const [n,shape] of room.wheels[i].entries()){
      if(shape!==k)continue
      const [x,y]=point(i,n)
      const a=x-(radius()+12)*dir(i),b=y-245-11*k
      const d='M'+x+' '+(y+77)+'L'+a+' '+(y+68)+'V'+b+'L'+u+' '+(v-52)+'V'+v
      if(lit){
        c.shadowBlur=14;c.shadowColor='#ffab42'
      }
      path(d,lit?'#69301c':'#290f28bc',lit?10:6)
      c.shadowBlur=0
      path(d,lit?'#fff998':'#e8ac65ac',lit?6:2.7)
      if(lit){c.setLineDash([1,8]);path(d,'#c66e29',3);c.setLineDash([])}
      for(const [cx,cy] of [[a,b],[u,v-52],[a,y+68]]){
        oval(cx,cy,9,ink);oval(cx,cy,7,lit?milk:brass);oval(cx,cy,3,'#592631')
      }
    }
  }
}
function plank(g,k,a,lit){
  const [x,y]=board(k),z=room===harbour?1.26:1
  stamp(x,y,z,0,()=>{
    if(lit)glow(0,0,119,'#fff18a9c')
    path('M0 -207V-20',ink,5)
    path('M-2 -116V-20','#fbc25b',1.5)
    const t=(a-.5)*Math.PI/2
    c.save()
    c.transform(Math.cos(t),Math.sin(t)*.39,0,1,0,0)
    const b='M-122 -22H122V21H-122Z'
    path(b,ink,11)
    path(b,shade(-22,44,'#ffcc68','#ac4c23','#5b2735'))
    path('M-122 -21H122M-122 21H122','#ffcb65',3)
    for(let n=-100;n<=100;n+=200){
      rect(n-20,-22,40,44,'#512339')
      carving(k,n,0,.94,true)
      path('M'+(n<0?-78:78)+' -22v44',brass,3)
    }
    c.restore()
    oval(0,0,31,ink);oval(0,0,28,lit?milk:brass);oval(0,0,24,'#462036')
    carving(k,0,0,1.15,lit)
    type(shapes[k],0,52,22,lit?milk:sun)
  })
}
function rotation(g,k){
  const {p}=g,a=p.own[k]
  if(spin?.shape!==k)return a
  const t=ease(rotationTime(g))
  if(p.tug)return a+(.47-a)*t
  if(spin.release)return a+(.47-a)*(1-t)
  return (1-a)*(1-t)+a*t
}
function bridge(g,i,n,lit){
  const k=room.gaps[i][n],[x,y]=point(i,n+.5)
  const a=rotation(g,k),length=i?a:1-a
  const w=316/last()-radius()+5
  c.save()
  c.translate(x,y)
  c.transform(1,-dir(i)*.228,0,1,0,0)
  if(lit)glow(0,5,w*1.5,'#ffb02b83')
  const m=length*w
  if(m>1){
    rect(-m,9,m*2,21,'#140e2d')
    rect(-m,-8,m*2,24,shade(-8,24,'#2192b0','#265072','#161938'))
    rect(-m,-9,m*2,4,lit?milk:'#b5ffff')
    rect(-m,15,m*2,2,'#599dbb')
    for(let j=-m+10;j<m-6;j+=18)path('M'+j+' -3l-7 14','#e2fdff50',1.3)
  }else{
    rect(-3,-7,6,32,'#322147')
    rect(-3,-7,6,3,sun)
  }
  c.restore()
  if(length<.25)c.globalAlpha=lit?1:.76
  oval(x,y+19,23,length>.5?'#161834':'#301834')
  oval(x,y+19,21,lit?milk:length>.5?'#a3eef2':'#a35d56')
  oval(x,y+19,19,'#301834')
  carving(k,x,y+19,.86,lit||length>.5)
  c.globalAlpha=1
}
function pier(g,i,n,lit){
  const [x,y]=point(i,n),r=radius(),k=room.wheels[i][n]
  const active=g.p.pos[i]===n&&g.p.walk===i&&stride(g,i)===1&&!finished(g.p)
  c.save()
  c.translate(x,y)
  c.save()
  c.transform(1,-dir(i)*.228,0,1,0,0)
  rect(-r+4,20,r*2-8,581,ink)
  c.save()
  c.beginPath();c.rect(5-r,21,r*2-10,525);c.clip()
  g.crop('corte',n*142,0,175,1085,5-r,21,r*2-10,525)
  rect(5-r,20,r*2-9,412,shade(20,412,'#5b2a37c0','#3f2348e0','#1d1632f0'))
  for(let j=1;j<7;j++){
    rect(6-r,j*67,r*2-12,2,'#240f2d72')
    rect(6-r,j*67+2,r*2-12,2,'#e5a2653f')
  }
  c.restore()
  rect(-r-4,-9,r*2+8,39,ink)
  g.crop('stone',735+n*60,0,230,104,-r-1,-9,r*2+2,35)
  rect(-r-1,11,r*2+2,16,'#863b30af')
  rect(-r-1,-7,r*2+2,15,active?'#fff9c4':'#ffe3a8')
  rect(-r+6,29,r*2-12,7,'#f3aa4d')
  if(active)glow(0,-19,110,'#ffcd60ac')
  c.restore()
  if(k!=null){
    c.translate(0,77)
    if(lit||active)glow(0,0,76,lit?'#fff88bcf':'#ff9a1e95')
    if(lit&&focus===-1)type(shapes[k],0,70,21)
    const z=room===harbour?1.14:1
    stamp(0,0,z,0,()=>{
      oval(0,4,39,ink)
      oval(0,0,38,lit||active?milk:'#a95b40')
      oval(0,0,34,'#662930')
      c.save();c.rotate(rotation(g,k)*Math.PI/2)
      for(let j=0;j<8;j++){
        c.rotate(Math.PI/4)
        rect(-3,-42,6,23,brass)
        oval(0,-41,4,sun)
      }
      c.restore()
      oval(0,0,28,shade(-28,56,sun,brass,'#a85328'))
      oval(0,0,24,active?'#813116':'#351a35')
      carving(k,0,0,1.16,lit||active)
    })
  }
  c.restore()
}
function handprint(y,hook){
  c.save();c.translate(3,y);c.scale(.41*.87,.41)
  const edge='#b1e7eb',fill='#8dd7e5'
  const fingers=['M-21 7L-28 -64','M-5 0L-7 -78','M11 4L13 -67',hook?'M25 9Q41 -45 30 -52L17 -49':'M24 8L30 -49','M-17 16L-49 -16']
  for(const f of fingers)path(f,edge,17)
  const box='M-26 -6Q-32 11 -15 35L-17 50Q0 56 18 46L16 36Q34 24 30 -10Q16 -28 -26 -6Z'
  path(box,edge,4);path(box,fill)
  for(const f of fingers)path(f,fill,13)
  c.restore()
}
function door(g,i){
  const p=g.p,open=p.touch[i],both=together(g)
  const [x,y]=point(i,last())
  c.save()
  c.translate(x+dir(i)*39,y+1)
  c.scale(dir(i),1)
  const frame='M-29 0V-171Q-29 -204 1 -207Q31 -204 31 -171V0Z'
  path(frame,ink,20);path(frame,brass,10);path(frame,sun,4)
  if(room===tower){
    path(frame,shade(-202,206,...(open?['#ffa02f','#ffeba0','#f28255']:['#214557','#376590','#26325c'])))
    path('M-27 -144L24 -187V-159L-27 -111ZM-25 -93L25 -135V-128L-25 -78Z','#fffbd551')
    const py=i?-139:-96
    c.save()
    c.globalAlpha=both||open?1:.59
    if(both||open)glow(0,py,79,'#ffea8ba8')
    if(!open)handprint(py,both)
    c.restore()
    if(i)path('M-12 -114Q0 -108 11 -115','#ffe4bcb6',2)
    if(open)glow(0,py,78,'#ffe99170')
  }else if(open){
    path(frame,shade(-201,202,'#ffb737','#fff592','#ffaf25'))
    path('M-29 -114L-87 -479H89L30 -114Z','#ffe98c86')
    path('M-8 -110L-48 -515H51L11 -110Z','#fff7b7af')
    glow(0,-133,151,'#ffc63cb3')
  }else{
    path(frame,'#105951')
    for(let y=-166;y<-9;y+=15){
      rect(-23,y,46,4,'#74a485')
      rect(-23,y+5,46,6,'#0f3642')
    }
    oval(0,-179,8,brass)
    path('M14 -111v42',ink,9);path('M12 -111v42',sun,4)
    oval(14,-111,5,sun)
  }
  c.restore()
}
function linaAtGlass(g,x,y,h){
  c.save()
  c.translate(x,y)
  c.scale(-h/984,h/984)
  c.translate(-1252,-1006)
  const arm='M1300 348Q1357 388 1420 402Q1440 401 1446 373L1430 354L1310 310Z'
  path(arm,'#963d26',4)
  path(arm,shade(323,80,'#ffc380','#f29e51','#c3552a'))
  stamp(1424,380,1,-1.41,()=>{
    c.scale(1.36,1)
    c.translate(-1331,-401)
    c.clip(new Path2D('M1316 395Q1327 378 1350 382H1520V460H1424V435L1313 416Z'))
    g.crop('players',1313,378,207,82,1313,378,207,82)
  })
  c.clip(new Path2D('M1004 0H1536V345L1318 350L1297 411L1295 429L1331 442L1352 436L1424 452L1536 480V1018H1004Z'))
  g.crop('players',1004,0,532,1018,1004,0,532,1018)
  c.restore()
}
function ninaAtGlass(g,x,y,h){
  stamp(x,y,h/397,0,()=>{
    g.crop('steps',887,0,351,440,-231,-418,351,440)
    c.translate(118,-265)
    c.rotate(-1.18)
    g.crop('steps',1232,125,44,40,-4,-28,44,40)
  })
}
function actor(g,i){
  const {p}=g,n=p.pos[i],m=motion[i]
  const t=stride(g,i)
  const h=height(i),active=p.walk===i
  const facing=m&&t<1&&m.from>n?-1:1
  const [x,y]=point(i,m?m.from+(n-m.from)*ease(t):n)
  const peeking=bump&&bump.i===i&&!g.s.reduced?bump.d*Math.sin(clamp((g.t-bump.t)/.48)*Math.PI)*18:0
  const onGlass=room===tower&&p.touch[i]
  const u=onGlass?x:x+dir(i)*(peeking-12)
  if(active)glow(u,y-h*.58,112,'#ffe995a6')
  if(i||onGlass)oval(u,y+2,h*.23,'#511e4480',7)
  if(i&&onGlass)linaAtGlass(g,u,y,h)
  else if(!i&&onGlass)ninaAtGlass(g,u,y,h)
  else if(t<1){
    const run=632/last(),rise=144*facing/last()
    if(i)g.lina(u,y,h,-facing,ease(t)*8/last(),[79,-rise*last()/8])
    else g.crossingNina(u,y,h,facing,ease(t),run,rise)
  }else if(i)g.lina(u,y,h,-facing)
  else g.nina(u,y,h,facing)
  if(!finished(p)){
    type(names[i],u,y-h-14,active?27:23,active?milk:'#ffcfad')
    if(active)path('M'+u+' '+(y-h-45)+'l-8 -8h16Z',sun)
  }
}
function facesOnRail(g,i){
  const x=half-dir(i)*475,y=769,lit=g.p.walk===i
  c.save()
  c.translate(x,y)
  const d=dir(i)
  c.globalAlpha=lit?1:.76
  const tag='M0 -23H'+(d*99)+'l'+(d*15)+' 23l'+(-d*15)+' 23H0Z'
  path(tag,lit?sun:'#9a6540',3)
  path(tag,lit?'#763628':'#28162e')
  type(names[i],d*72,8,23)
  oval(0,0,44,ink)
  oval(0,0,41,lit?milk:brass)
  oval(0,0,38,lit?'#b84b2d':'#442033')
  c.beginPath();c.arc(0,0,37,0,tau);c.clip()
  if(i){
    c.scale(-1,1)
    g.crop('players',1007,0,331,324,-43,-36,82,80)
  }else g.crop('nina',1082,0,198,196,-43,-40,78,77)
  c.restore()
}
function gallery(g){
  const p=g.p,shift=g.keys.has('shift')
  let refresh=false
  for(let i=0;i<2;i++)if(motion[i]&&stride(g,i)===1){
    motion[i]=null
    refresh=true
  }
  if(spin&&!p.tug&&rotationTime(g)===1){
    spin=null
    refresh=true
  }
  if(refresh&&!g.busy)g.refresh()
  const traced=!p.ready?fish:shift?(hover??here(p)):focus
  const highlighted=k=>k!=null&&(traced===-1||k===traced)
  walls(g)
  for(let k=0;k<last();k++)if(!highlighted(k))rope(k,false)
  for(let i=0;i<2;i++){
    door(g,i)
    for(let n=0;n<last();n++)bridge(g,i,n,highlighted(room.gaps[i][n]))
  }
  for(let k=0;k<last();k++)if(highlighted(k))rope(k,true)
  for(let k=0;k<last();k++)plank(g,k,rotation(g,k),highlighted(k))
  for(let i=0;i<2;i++){
    for(let n=0;n<=last();n++)pier(g,i,n,highlighted(room.wheels[i][n]))
    actor(g,i)
  }
  if(!g.busy&&p.ready&&!finished(p)){
    facesOnRail(g,0);facesOnRail(g,1)
    if(traced===-1)type(g.line(1912),half,776,25)
    else if(traced==null)type(g.line(p.undo?1912:1913),half,776,25)
    else type(shapes[traced][0].toUpperCase()+shapes[traced].slice(1),half,776,27)
  }
}
function tube(x,y,d){
  c.save();c.translate(x,y);c.scale(d,1)
  const stem='M-6 222V56Q-6 9 -38 9H-116'
  for(const [w,col] of [[49,ink],[42,'#834323'],[33,'#e79d36'],[20,'#ac5824'],[6,sun]])path(stem,col,w)
  path('M-104 -13L-164 -53V70L-104 27Z',shade(-53,123,sun,'#a35128',brass))
  oval(-165,9,25,sun,69)
  oval(-167,9,20,'#552238',63)
  oval(-163,8,15,ink,53)
  c.restore()
}
function faces(g){
  const n=g.current,boat=n===1339||n===1340,teeth=n===1314||n===1315
  const breath=g.s.reduced?0:Math.sin(g.t*2)*3
  g.cover('afterglow')
  rect(0,0,W,H,shade(0,H,'#481a32a8','#9d41201f','#281332b8'))
  for(let i=0;i<2;i++){
    c.save()
    if(i){c.translate(W,0);c.scale(-1,1)}
    g.image('calce',-536,-95,734,1080)
    path('M0 0H517L209 111V941H0Z','#270c2aae')
    for(const [width,col] of [[56,ink],[40,'#853833'],[16,'#ac6229'],[6,sun]])path('M138 980V105L671 -56',col,width)
    lantern(223,193,1.4)
    c.restore()
  }
  rect(826,0,20,H,'#41223988')
  rect(832,0,6,H,'#ffe9abc0')
  path('M491 -6L841 826V521L656 -6ZM877 0L1262 901H1336L955 0Z','#e3ffff24')
  path('M805 -4L825 268V-4M845 267L845 656L929 706Z','#fffedf36')
  tube(833,598,1);tube(839,598,-1)
  glow(835,381,297,'#ffe788a5')
  c.save();c.translate(836,420);c.scale(1.46,1.46);c.translate(-836,-328)
  c.save()
  c.translate(654,305+breath)
  c.rotate(-.055)
  c.scale(2.48,2.48);c.translate(-295,-91)
  g.crop('nina',976,142,360,342,0,142,360,342)
  c.save()
  c.translate(233,142)
  if(n===1326||n===1327)c.rotate(.24)
  g.crop('nina',976,0,360,145,-233,-142,360,145)
  c.restore()
  const bib='M250 258L284 255L285 330L244 329Z'
  path(bib,shade(248,93,'#595348','#423d38','#1d2828'))
  path('M250 257L250 322L281 322','#9c793a',1)
  if(teeth){
    c.clip(new Path2D('M281 102Q286 101 294 105L292 112Q283 112 281 102Z'))
    g.crop('steps',1177,107,14,12,280,101,14,11)
  }
  c.restore()
  c.save()
  c.translate(1057,257-breath)
  c.rotate(-.17);c.scale(-1.79,1.79);c.translate(-292,-145)
  g.crop('players',1004,0,532,1018,0,0,532,1018)
  c.restore()
  c.restore()
  path('M836 256V632','#fffbc7bd',5)
  glow(836,408,116,'#fff2d258')
  if(boat){
    glow(836,244,146,'#fff6dcce')
    path('M774 264Q836 274 897 259L870 289H807Z','#764139',6)
    if(n===1340)path('M834 265L830 191L783 253L830 251M842 204L880 248L843 247Z','#764139',6)
  }
  dust(g)
  rect(0,622,W,320,shade(622,320,'#34153500','#1c1339ce'))
}
function lastStep(g,n){
  const t=g.s.reduced?0:g.t
  g.image('portonight',-26,-171,2224,1112)
  rect(0,0,W,H,'#18173d4a')
  if(n>=1323){
    c.save()
    c.translate(n===1323?297:411,668+Math.sin(t*1.8)*5)
    c.rotate(Math.sin(t*1.6)*.024)
    const hull='M-227 -52Q-45 -17 199 -45L138 16Q52 34 -114 26Q-205 16 -227 -52Z'
    path(hull,ink,11)
    path(hull,shade(-50,84,'#ac492e','#602d33','#42203d'))
    path('M-216 -47Q-56 -15 196 -43M-198 -22Q-14 1 178 -18',brass,5)
    g.crop('supper',42,66,330,366,-78,-173,126,142)
    path('M-84 -84L153 49',ink,12)
    path('M-84 -84L153 49',brass,7)
    path('M72 8L163 56','#b66831',16)
    const arm='M7 -83Q18 -48 4 -52L-51 -64'
    path(arm,'#862b21',19)
    path(arm,'#ee9652',14)
    oval(-54,-65,12,'#f9a563',8)
    path('M-1 -86L13 -81','#945336',11)
    path('M-1 -86L13 -81',sun,8)
    path('M-264 13Q-210 5 -158 22M-127 29Q53 46 192 16M132 49Q195 33 261 47','#f5eacd9f',4)
    c.restore()
  }
  c.save()
  c.translate(1517,376)
  for(let i=0;i<4;i++){
    const x=-(4-i)*90,y=260-i*126
    g.crop('stone',640,35,564,229,x,y,717,130)
    rect(x,y,717,130,shade(y,130,'#37243fb9','#1a153ccc'))
    g.crop('stone',640,35,564,229,x-63,y-24,722,29)
    rect(x-63,y-24,722,29,'#70413c71')
  }
  c.restore()
  const slab='M856 576L1450 539L1590 643L823 721Z'
  c.save();c.clip(new Path2D(slab))
  g.crop('stone',643,0,575,188,815,535,780,186)
  c.restore()
  path(slab,'#ffbb62',5)
  path('M824 722L1590 645L1585 944H872Z',shade(619,325,'#7c4439','#221739'))
  glow(1246,557,402,'#ffd37463')
  oval(1219,617,202,'#59213481',32)
  c.save()
  c.translate(1244,623)
  c.scale(-1.24,1.24)
  g.crop('players',1004,467,532,564,-247,-543,532,564)
  c.restore()
  path('M720 138L843 724L1562 664L749 126Z','#ffc96014')
  dust(g)
}
function twoKnocks(g){
  g.cover('indigo')
  rect(0,0,W,H,'#20153586')
  for(let i=0;i<2;i++){
    const x=half-dir(i)*260,y=i?299:473
    rect(x-242,0,488,H,shade(0,H,'#529ec63f','#ffa44299','#2a39599f'))
    glow(x,y,380,'#ffd688d2')
    for(const j of [-241,241]){
      rect(x+j-10,0,23,H,ink)
      rect(x+j-7,0,16,H,brass)
      rect(x+j-2,0,3,H,milk)
      for(let p=28;p<941;p+=150)oval(x+j,p,4,sun)
    }
    c.save()
    c.translate(x,y)
    S.palm(g,0,10,i?1.68:1.51,dir(i),dir(i)*.065)
    c.scale(dir(i),1)
    path('M-212 -586L181 -60V77L-202 -370ZM-126 -672L194 -228V-201L-194 -644Z','#fffdef1a')
    c.restore()
  }
  dust(g)
  rect(0,633,W,308,shade(633,308,'#27173a00','#2a1539bb'))
}
function draw(g){
  c=g.c
  c.lineCap=c.lineJoin='round'
  rect(0,0,W,H,ink)
  if(room===harbour&&!g.p.talked){
    const n=g.current
    if(n>=1320&&n<=1324)lastStep(g,n)
    else if(n>=1317&&n<=1319||n===1326||n===1327||n>=1334&&n<=1336){
      g.cover('glassvisit')
      dust(g)
    }
    else faces(g)
  }
  else if(room===tower&&finished(g.p))twoKnocks(g)
  else gallery(g)
}
const common={unsafe:()=>true,draw,actions,recovery,click,key:keyboard,hover(g,x,y){hover=findRope(x,y)}}
S.scenes.boathouse={...common,title:'Boathouse',mode:'duet',enter:g=>enter(g,harbour)}
S.scenes.lighthouse={...common,mode:'nocturne',enter:g=>enter(g,tower)}
})()
