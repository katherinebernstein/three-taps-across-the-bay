;(()=>{
'use strict'

const letters='ABCDEFG',pins=[[5,1,3],[4,5,3],[6,6,2],[7,2,2],[3,4,2],[1,7,1],[2,3,1]]
const directions=[[1,0],[0,1],[-1,0],[0,-1]],arrows=['arrowright','arrowdown','arrowleft','arrowup']
const sill=[2,5],wall=['Front wall','Side wall']
const name=i=>letters[i]
const initial=()=>({turn:[1,2,2,1,3,0,1],selected:0,feet:[null,null],latch:[false,false],trace:false})
const complete=p=>p.latch.every(Boolean)
const byRail=p=>p.feet.every(x=>x===null)
const usingPlan=p=>['plan','handle'].includes(p.stage)
const clip=v=>Math.min(1,Math.max(0,v))
const blend=(a,b,t)=>a+(b-a)*t
const smooth=t=>t*t*(3-2*t)
const tau=Math.PI*2
let c,begin,swivel,lift,point,drag,warning,announcement
const strides=[null,null]
function warn(g,text){
  warning={text,until:g.t+4.2}
}
function stop(g){
  swivel=lift=point=warning=null
  strides.fill(null)
  drag=[0,0]
  begin=g.t
}
function time(g,t,d){return g.s.reduced?1:smooth(clip((g.t-t)/d))}
function extent(i,dir){
  const pin=pins[i],side=dir%2,end=pin[side]+pin[2]*directions[dir][side]
  return {side,start:Math.min(end,pin[side]),end:Math.max(end,pin[side]),valid:end>=0&&end<=8}
}
function paths(p){
  const rows=[0,1].map(()=>Array.from({length:8},()=>[]))
  p.turn.forEach((dir,i)=>{
    const {side,start,end}=extent(i,dir)
    for(let j=start;j<end;j++)rows[side][j].push(i)
  })
  return rows.map((cells,side)=>{
    const gap=cells.findIndex((cell,j)=>j!==sill[side]&&!cell.length)
    return {cells,lit:!cells[sill[side]].length,reach:gap<0?8:gap}
  })
}
function goal(g){
  const p=g.p
  if(complete(p))g.goal('')
  else g.goal(1370,p.stage==='intro'||p.stage==='sight'?null:paths(p).every(r=>r.lit&&r.reach===8)?1797:1795)
}
function stage(g,value){
  warning=null
  g.p.stage=value
  g.p.trace=false
  begin=g.t
  drag=[0,0]
  goal(g)
}
function record(p){
  const {turn,selected,feet,latch,stage}=p
  p.history.push({turn:[...turn],selected,feet:[...feet],latch:[...latch],stage})
  if(p.history.length>96)p.history.shift()
}
function restore(g,reset){
  const p=g.p
  if(reset)Object.assign(p,initial(),{stage:'plan',history:[]})
  else Object.assign(p,p.history.pop(),{trace:false})
  stop(g)
  goal(g)
  g.resume()
}
function recovery(g){
  const p=g.p
  if(complete(p)||p.stage==='intro'||p.stage==='sight')return []
  const list=[]
  if(p.history.length)list.push(['u','Undo last move',()=>restore(g,false)])
  list.push(['r','Start this puzzle over',()=>g.panel(1920,[
    ['1','Start over',()=>restore(g,true)],['esc','Keep going',g.resume]
  ])])
  return list
}
function select(g,i,hold=false){
  if(!byRail(g.p))return warn(g,1390)
  g.p.selected=(i+7)%7
  stage(g,hold?'handle':'plan')
}
function turn(g,dir){
  const p=g.p,i=p.selected,old=p.turn[i]
  if(!byRail(p))return warn(g,1390)
  if(!extent(i,dir).valid){
    g.sound.spot(47.15,.18,.4,.78)
    return warn(g,'The frame stops it there.')
  }
  warning=null
  if(dir===old)return
  const before=paths(p)
  record(p)
  p.turn[i]=dir
  p.latch=[false,false]
  swivel={i,old,t:g.t}
  g.sound.spot(31.04,.37,.36,1.15)
  g.sound.spot(15.31,.18,.24,1.22,.21)
  goal(g)
  if(!p.sawLoss&&paths(p).some((row,j)=>before[j].lit&&!row.lit)){
    p.sawLoss=true
    g.say([1383,1384])
  }
}
function position(g,i){
  const motion=strides[i]
  return motion?blend(motion.from,motion.to,time(g,motion.t,motion.duration)):g.p.feet[i]??0
}
function travelling(g,i){
  const m=strides[i]
  return m&&time(g,m.t,m.duration)<1
}
function returning(g){
  return byRail(g.p)&&strides.some((_,i)=>travelling(g,i))
}
function walk(g,i){
  const p=g.p
  if(returning(g)||p.feet[i]!==null||p.latch[i])return
  const {reach,cells}=paths(p)[i]
  record(p)
  p.feet[i]=reach
  stage(g,'walk')
  strides[i]={from:0,t:g.t,to:reach,duration:.22+reach*.12}
  g.sound.step(true)
  if(reach===8)return
  const overlap=cells.findIndex(a=>a.length>1)
  if(!i&&overlap!==-1&&!p.sawDouble){
    point={overlap,gap:reach,t:g.t}
    p.sawDouble=true
    g.say([1395],()=>{point=null})
  }else g.say([i?1398:1397])
}
function back(g){
  const p=g.p
  record(p)
  p.feet.forEach((at,i)=>{
    if(at===null)return
    const from=position(g,i)
    strides[i]={t:g.t,from,to:0,duration:.13+from*.085}
  })
  p.feet=[null,null]
  stage(g,'rail')
}
function setCatch(g,i){
  const p=g.p
  if(travelling(g,i)||p.feet[i]!==8||p.latch[i])return
  warning=null
  lift={i,t:g.t}
  if(!paths(p)[i].lit){
    g.sound.spot(15.31,.23,.47,.74)
    stage(g,'eye')
    g.say([1400])
    return
  }
  record(p)
  p.latch[i]=true
  g.sound.spot(15.31,.2,.62,1)
  if(complete(p)){
    p.history=[]
    stage(g,'caught')
    g.sound.spot(15.31,.2,.58,1.25,.36)
    g.sound.note(3,.52,.4)
    g.sound.note(5,.59,.35)
    g.say([1407])
  }
}
function sight(g){
  const first=g.p.stage==='intro'
  stage(g,'sight')
  if(first)g.say([1372,1373])
}
function lookBack(g){
  stage(g,'cheeks')
  g.note(1665)
  g.say([1410,1411,1412,1413],()=>{
    stage(g,'sun')
    g.say([1415,1416],()=>{begin=g.t})
  })
}
function actions(g){
  const p=g.p,i=p.selected
  if(returning(g))return []
  const plan=['f',1374,()=>stage(g,'plan')]
  const tryPath=j=>[String(j+1),1386+j,()=>walk(g,j)]
  const trace=['t',1381,()=>{p.trace=!p.trace}]
  switch(p.stage){
    case 'intro':return [['f',1371,()=>sight(g)]]
    case 'sight':return [plan]
    case 'rail':return [plan,...[0,1].filter(j=>!p.latch[j]).map(tryPath),['s',1371,()=>sight(g)]]
    case 'plan':return [['arrowleft','Previous',()=>select(g,i-1)],['arrowright','Next',()=>select(g,i+1)],['f','Take the handle · '+name(i),()=>select(g,i,true)],trace,['esc','Step away',()=>stage(g,'rail')]]
    case 'handle':return [2,0,3,1].map(dir=>[arrows[dir],['East','South','West','North'][dir],()=>turn(g,dir)]).concat([['f','Let go · '+name(i),()=>stage(g,'plan')]])
    case 'walk':{
      const list=[]
      p.feet.forEach((x,j)=>{
        if(p.latch[j]||travelling(g,j))return
        if(x===null)list.push(tryPath(j))
        if(x===8)list.push([list.some(a=>a[0]==='f')?String(j+1):'f',1404+j,()=>setCatch(g,j)])
      })
      if(p.feet.some((x,j)=>x===8&&!p.latch[j]&&!travelling(g,j)))list.push(['c',1399,()=>stage(g,'eye')])
      list.push(['esc',1389,()=>back(g)])
      return list
    }
    case 'eye':return [['f','Back to the path',()=>stage(g,'walk')]]
    case 'caught':return [['f',1408,()=>lookBack(g)]]
    case 'sun':return [['f',1418,()=>g.go('lighthouse')]]
    default:return []
  }
}
const X=148,Y=139,U=67,R=X+8*U,B=Y+8*U
const trackX=1021,trackY=i=>352+i*336,unit=61
function key(g,k){
  const p=g.p
  if(p.stage==='handle'&&k==='esc'){stage(g,'plan');return true}
  if(p.stage==='plan'&&['1','2'].includes(k)){walk(g,+k-1);return true}
  return false
}
function click(g,x,y){
  if(returning(g))return
  const p=g.p
  if(!['plan','rail','handle','walk'].includes(p.stage)){
    actions(g).find(a=>a[0]==='f')?.[2]()
    return
  }
  if(x>897&&y>101&&y<791){
    const i=+(y>452)
    if(p.stage==='handle')return warn(g,'Let go of the handle first.')
    if(p.feet[i]===8)setCatch(g,i)
    else walk(g,i)
    return
  }
  if(x<X-43||x>R+135||y<Y-48||y>B+113)return
  if(!byRail(p))return warn(g,1390)
  const dx=(x-X)/U,dy=(y-Y)/U
  const pin=pins.findIndex(([a,b])=>Math.hypot(a-dx,b-dy)<.41)
  if(pin>=0)return select(g,pin,p.stage!=='handle'||pin!==p.selected)
  if(p.stage==='handle'){
    const [a,b]=pins[p.selected],sx=dx-a,sy=dy-b
    turn(g,Math.abs(sx)>Math.abs(sy)?sx>0?0:2:sy>0?1:3)
    return
  }
  const i=p.turn.findIndex((dir,j)=>{
    const {side,start,end}=extent(j,dir),axis=side?dy:dx
    return axis>=start&&axis<=end&&Math.abs((side?dx:dy)-pins[j][1-side])<.35
  })
  if(i>=0)return select(g,i,true)
  if(p.stage==='rail')stage(g,'plan')
}
function dragHandle(g,dx,dy){
  if(g.p.stage!=='handle')return
  drag[0]+=dx;drag[1]+=dy
  if(Math.hypot(...drag)<29)return
  const [x,y]=drag
  drag=[0,0]
  turn(g,Math.abs(x)>Math.abs(y)?x>0?0:2:y>0?1:3)
  g.refresh()
}

const ink='#32192a',night='#102539',cream='#ffefbb',gold='#f7b957',mint='#88ffff'
function local(x,y,z,draw,angle=0){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(z,z);draw();c.restore()
}
function gradient(x,y,x1,y1,...colors){
  const g=c.createLinearGradient(x,y,x1,y1)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  return g
}
const brass=(y,h)=>gradient(0,y,0,y+h,'#622928','#cf7731','#ffe17f','#be5a22','#ffe192','#834023')
function paint(path,fill,line,w=2){
  if(fill){c.fillStyle=fill;c.fill(path)}
  if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke(path)}
  return path
}
function shape(d,...args){return paint(new Path2D(d),...args)}
function box(x,y,w,h,fill,line,l,r=1){
  const path=new Path2D()
  path.roundRect(x,y,w,h,r)
  return paint(path,fill,line,l)
}
function oval(x,y,r,h,...args){
  const path=new Path2D()
  path.ellipse(x,y,r,h,0,0,tau)
  return paint(path,...args)
}
function line(x,y,u,v,color,w=2){shape('M'+x+' '+y+'L'+u+' '+v,null,color,w)}
function label(text,x,y,z=30,fill=cream,bold=true){
  c.font=(bold?'bold ':'italic ')+z+'px Georgia'
  c.fillStyle=fill;c.textAlign='center';c.textBaseline='middle'
  c.fillText(text,x,y)
}
function glow(x,y,r,color){
  const f=c.createRadialGradient(x,y,0,x,y,r)
  f.addColorStop(0,color);f.addColorStop(1,'#ffae4100')
  oval(x,y,r,r,f)
}
function ruby(x,y,z=1){
  glow(x,y,52*z,'#ff1c11')
  oval(x,y,z*12,z*12,'#ff1414','#9e1118',z)
  oval(x-2*z,y-3*z,z*6,z*5,'#fff2a3')
}
function screw(x,y,r=7){
  oval(x,y,r,r,brass(y-r,2*r),ink,2)
  line(x-r*.6,y+r*.5,x+r*.6,y-r*.5,ink,2)
}
function lamp(x,y,z=1){
  local(x,y,z,()=>{
    box(-22,-38,44,76,brass(-38,76),ink,3,10)
    oval(0,0,20,25,'#b72c24',ink,3)
    oval(1,0,14,18,'#ffeb8f','#ff6e34',3)
    glow(0,0,54,'#ff972eae')
    line(-8,-12,-8,8,'#ffffdc',5)
  })
}
function elevation(g,i,x,y,h,walking,pos){
  const dir=walking&&strides[i].to===0?-1:1
  if(!i)return g.nina(x,y,h,dir,walking)
  oval(x,y,h*.21,3,'#33193380')
  g.lina(x,y,h,dir,walking?(dir>0?pos:strides[i].from-pos)/2:0)
}
function tile(g,x,y,z,row,j,side){
  const p=g.p,cell=row.cells[j],window=j===sill[side],active=usingPlan(p)?p.selected:-1
  const h=z*.87
  box(x-z/2,y-h/2,z,h,window?'#d5ba94':cell.length?'#15263c':'#52283b61',window?'#ffdda1':cell.length?'#423044':'#eaa5799a',2,3)
  if(!cell.length){
    if(window){
      line(x-z*.42,y-h*.28,x+z*.42,y-h*.28,'#fff7cd',3)
      label('Sill',x,y+5,z*.37,'#461f24')
    }else label('·',x,y,z*.52,'#e9ab87')
    return
  }
  const over=cell.length>1
  if(window)box(x-z*.46,y-h*.45,z*.92,h*.88,'#6f2436')
  if(cell.includes(active))box(x-z*.48,y-h*.48,z*.96,h*.96,'#175769',mint,4,4)
  if(window)line(x-z*.45,y+h*.43,x+z*.45,y+h*.43,'#ffdfae',5)
  if(over){
    line(x-z*.44,y-h*.45,x+z*.44,y-h*.45,'#ff875a',3)
    line(x-z*.44,y-h*.37,x+z*.44,y-h*.37,'#ffcf71',2)
  }
  const font=[0,31,25,22,22,19][cell.length]
  cell.forEach((i,n)=>{
    const cols=cell.length===5?3:2,k=cell.length<=2?cell.length:n<cols?cols:cell.length-cols
    const px=x+((n%cols)-(k-1)*.5)*z/(cols+.22),py=cell.length<3?y+3:y+(n<cols?-.125:.24)*z
    label(name(i),px,py,font,active===i?mint:over?'#ffca7b':cream)
  })
}
function plank(g,i,highlight){
  const p=g.p,[a,b,l]=pins[i],dir=p.turn[i],length=l*U
  const past=swivel?.i===i?swivel.old:dir
  let delta=(dir-past+5)%4-1
  if(delta===2&&!extent(i,(past+1)%4).valid)delta=-2
  const angle=(dir-delta*(1-time(g,swivel?.t??0,.24)))*tau/4
  const lit=highlight&&p.stage==='handle'
  local(X+a*U,Y+b*U,1,()=>{
    box(-12,-8,length+16,37,'#120d2080',null,0,9)
    box(-12,-18,length+12,40,gradient(0,-18,0,22,'#ffdf8a','#cd8148','#8f4027','#74331f','#a75326'),ink,4,6)
    box(-9,-16,length+7,31,gradient(0,-16,0,16,'#f9c47a','#cf804b','#ba6534','#d88a49'),null,1,4)
    c.save()
    c.clip(box(-9,-17,length+7,33,null,null,0,5))
    c.globalAlpha=.58
    g.crop('booth',340+i*51,640,2*length,66,-9,-17,length+7,33)
    c.restore()
    for(let j=0;j<7;j++){
      const x=15+(length-36)*((j*31+i*47)%70)/100,y=j*4-13
      line(x,y,x+12+j*2,y+j%3-1,j%3?'#4c152448':'#ffe6a886',1.5)
    }
    for(let k=1;k<l;k++){
      line(U*k-1,-16,U*k-1,-8,'#522831',3)
      line(U*k-1,17,U*k-1,10,'#522831',3)
      line(U*k,-16,U*k,-8,'#ffe7b7')
    }
    if(highlight)box(-13,-20,length+15,42,null,lit?mint:'#fff0a9',4,7)
    for(const u of [0,length-18]){
      oval(u,0,u?16:21,u?16:21,u?'#50202ad9':brass(-21,42),highlight?lit?mint:cream:ink,u?2:3)
      if(!u)oval(0,0,16,16,highlight?'#124455':'#312133','#f9c168',2)
      local(u,0,1,()=>label(name(i),0,2,u?21:25,highlight&&lit?mint:cream),-angle)
    }
  },angle)
}
function beam(rows,i){
  const cell=rows[i].cells[sill[i]]
  const boundary=U*(sill[i]+.5)
  const reach=cell.length?Math.min(...cell.map(n=>pins[n][1-i]))*U:8*U+23
  const patch=(x,y)=>ruby(x,y,.81)
  local(X,Y,1,()=>{
    if(i)c.transform(0,1,1,0,0,0)
    lamp(boundary,-40,.78)
    box(boundary-10,-15,20,reach+15,'#ff584741')
    line(boundary,-14,boundary,reach,'#ff4545',5)
    line(boundary,-14,boundary,reach,'#ffe49b',1.4)
  })
  return ()=>i?patch(X+reach,Y+boundary):patch(X+boundary,Y+reach)
}
function trace(g){
  const p=g.p,i=p.selected,[a,b]=pins[i],{side,start,end}=extent(i,p.turn[i])
  local(X,Y,1,()=>{
    if(side)c.transform(0,1,1,0,0,0)
    const edge=(side?a:b)*U
    const shade=gradient(0,edge,0,8*U+17,'#82fff826','#62fff96c')
    box(start*U,edge,(end-start)*U,8*U+17-edge,shade)
    for(const t of [start*U,end*U]){
      c.setLineDash([7,6])
      line(t,edge,t,8*U+17,mint,2.5)
      c.setLineDash([])
    }
  })
}
function compass(x,y){
  local(x,y,1,()=>{
    oval(0,0,44,44,'#1827328c','#e3b075',2)
    oval(0,0,32,32,null,'#e3b075',1.5)
    for(let i=0;i<8;i++){
      local(0,0,i%2?.68:1,()=>{
        shape('M0 -41L9 0H0Z',i===0?'#f76648':'#f8d28d')
        shape('M0 -41L-9 0H0Z',i===0?'#9d3123':'#8e7155')
      },i*tau/8)
    }
    screw(0,0,6)
    label('N',0,-60,22)
  })
}
function plan(g,rows){
  const p=g.p
  box(60,71,804,739,'#230e21af',ink,3,30)
  box(66,65,794,736,brass(65,736),ink,6,30)
  box(76,78,774,710,'#1b3040',ink,5,23)
  c.save()
  c.clip(box(82,86,760,691,null,null,0,15))
  g.crop('booth',375,5,890,472,82,86,760,691)
  box(82,86,760,691,gradient(82,86,842,778,'#17475495','#2f758475','#131c36be'))
  c.restore()
  box(85,87,756,691,null,'#d99340',2,15)
  for(const x of [104,820])for(const y of [109,756])screw(x,y)
  for(let j=0;j<9;j++){
    const x=X+j*U,y=Y+j*U
    line(x,Y,x,B,'#eece908d',j%8?1.6:3)
    line(X,y,R,y,'#eece908d',j%8?1.6:3)
    for(let k=0;k<=8;k++)oval(x,Y+k*U,2,2,'#eed4a0')
  }
  label('N',X+4*U,Y-28,23)
  label('W',X-30,Y+4*U,23)
  label('E',R+15,Y+4*U,23)
  label('S',X+4*U,B+17,23)
  local(808,417,1,()=>label('Side wall   ·   Lina   →',0,0,25),tau/4)
  label('→',117,B+59,37)
  label('↓',R+60,111,34)
  box(R+31,Y,58,8*U,'#0000003a',gold,2,2)
  box(X,B+31,8*U,56,'#0000003a',gold,2,2)
  for(let j=0;j<8;j++){
    tile(g,X+(j+.5)*U,B+59,U,rows[0],j,0)
    tile(g,R+60,Y+(j+.5)*U,U,rows[1],j,1)
  }
  const red=rows.map((_,i)=>beam(rows,i))
  const active=usingPlan(p)?p.selected:-1
  if(active!==-1&&(p.trace||p.stage==='handle'||g.keys.has('shift')))trace(g)
  pins.forEach((_,i)=>{if(i!==active)plank(g,i,false)})
  if(active!==-1)plank(g,active,true)
  red.forEach(f=>f())
  for(const i of [0,1])local(R+(i?60:18),B+(i?16:59),.42,()=>catchEye(0,0,rows[i].lit,p.latch[i],0),i*tau/4)
  label('Front wall   ·   Nina   →',X+4*U,822,26)
}
function catchEye(x,y,lit,latched,raised){
  local(x,y,1,()=>{
    box(-25,-37,50,74,brass(-37,74),ink,3,8)
    for(const j of [-1,1])screw(0,j*29,5)
    local(0,-16*raised,1,()=>{
      box(-40,-11,69,22,brass(-11,22),ink,3,5)
      oval(-37,0,7,15,'#cd6a2a',ink,2)
      oval(0,0,21,21,brass(-21,42),ink,3)
      oval(0,0,15,15,lit?'#9b2221':night,ink,2)
      if(lit){
        line(-14,0,14,0,'#ff523f',4)
        ruby(0,0,.69)
      }
      if(latched){
        glow(0,0,62,'#ffe97c')
        shape('M0 -17L5 -4L16 0L4 4L0 17L-4 4L-16 0L-5 -4Z','#fffeda')
      }
    })
  })
}
function gallery(g,rows,i){
  const y=trackY(i),x=trackX,p=g.p,r=rows[i],a=y-226,end=x+8*unit
  box(900,a-11,700,310,'#351129aa',ink,4,25)
  box(899,a-20,700,308,brass(a-20,308),ink,4,25)
  box(910,a-10,678,288,night,ink,4,19)
  c.save()
  c.clip(box(918,a-2,662,277,null,null,0,14))
  g.crop('afterglow',i?835:0,110,687,420,916,a-12,674,318)
  box(915,a-4,672,277,gradient(0,a-4,0,y+35,'#190e33d4','#21163771','#2b18334a','#1b122fd9'))
  for(let j=0;j<=8;j++)line(x+j*unit,y-172,x+j*unit,y+45,'#ffda9e5e',1.7)
  for(let j=0;j<8;j++){
    if(!r.cells[j].length&&sill[i]!==j)continue
    const covered=r.cells[j].length
    if(j===sill[i]){
      const w=x+(j+.5)*unit
      box(w-28,y-80,56,80,brass(y-80,80),ink,2,25)
      box(w-21,y-73,42,74,r.lit?'#ffb950':'#481734',ink,3,21)
      if(r.lit){
        glow(w,y-45,74,'#ff9f5990')
        ruby(w,y-47,1.1)
      }else{
        box(w-19,y-52,38,17,'#66332d',ink,2)
        label('×',w,y-44,35,'#ffd788')
      }
    }
    if(covered){
      const left=x+unit*j
      box(left,y-10,unit,16,night,ink,2)
      line(left,y-9,left+unit,y-9,'#a0f4ee',3)
      if(covered>1)line(left,y-15,left+unit,y-15,'#ff9e59',4)
    }
  }
  for(const left of [x-130,end])box(left,y-8,130,65,brass(y-8,65),ink,3)
  for(let j=0;j<8;j++)tile(g,x+(j+.5)*unit,y+21,unit,r,j,i)
  const at=p.feet[i],latched=p.latch[i]
  const pos=position(g,i)
  const walking=travelling(g,i)&&pos>0,dist=pos*unit-40+Math.min(1,pos)*28+Math.max(0,pos-7)*7
  if(at!=null&&at<8){
    const left=x+at*unit
    line(left+6,y-11,left+unit-6,y-11,'#ffc795',2)
    shape('M'+(left+15)+' '+(y-15)+'l-9 4 9 4m'+(unit-30)+' 0l9 -4 -9 -4',null,'#ffc795',3)
  }
  elevation(g,i,x+dist,y-8,i?161:136,walking,pos)
  const liftHeight=lift?.i===i?Math.sin(Math.PI*time(g,lift.t,.9)):0
  catchEye(end+43,y-63,r.lit,latched,liftHeight)
  box(917,a-4,664,51,gradient(0,a-4,0,a+48,'#0c212beb','#122637a5'))
  label((i?'Lina':'Nina')+'   ·   '+wall[i],1096,a+23,27)
  const caption=travelling(g,i)?(at===null?'Returning':'Crossing'):latched?'Catch set':at===8?'At the catch':at!=null?'Gap at '+(at+1):r.lit?'Window clear':'Window covered'
  label(caption,1436,a+23,26,r.lit?cream:'#ffd4ad',false)
  if(r.lit)ruby(1303,a+21,.73)
  if(!i&&point){
    const from=x+(point.overlap+.5)*unit,to=x+(point.gap+.5)*unit
    const f=time(g,point.t,1.2),dx=to-from
    c.setLineDash([7,6])
    shape('M'+from+' '+(y-21)+'q'+dx/2+' -205 '+dx+' 0',null,cream,4)
    c.setLineDash([])
    glow(blend(from,to,f),y-21-410*f*(1-f),20,'#fffeb4')
  }
  c.restore()
  for(const r of [924,1576])for(const k of [a+8,y+36])screw(r,k,6)
}
function boards(g,notice){
  g.cover('booth')
  g.crop('booth',378,584,857,218,0,0,1672,941)
  box(0,0,1672,941,gradient(0,0,0,941,'#100821ad','#38163733','#280e2c91'))
  const rows=paths(g.p)
  plan(g,rows)
  gallery(g,rows,0);gallery(g,rows,1)
  const p=g.p,i=p.selected
  const text=p.stage==='handle'?name(i)+'   ·   '+['East','South','West','North'][p.turn[i]]+'   ·   '+pins[i][2]+(pins[i][2]===1?' space':' spaces'):
    p.stage==='plan'?'Step away to try either path':p.stage==='walk'?'Both back to the rail to turn a board':'Keep the light above each sill clear'
  if(notice)label(notice,1242,817,26,gold)
  else label(text,1242,817,26,cream,false)
}
function pane(g){
  g.cover('afterglow')
  box(0,0,1672,941,gradient(0,0,0,941,'#3116429a','#31164226','#24172191'))
  for(const m of [-1,1])local(836,0,1,()=>{
    c.scale(m,1)
    shape('M0 -22Q690 116 723 305V941H840V-24Z','#481d27',ink,6)
    shape('M0 -22Q690 116 723 305V941',null,brass(0,800),32)
    for(let i=0;i<10;i++){
      const s=(i+.6)*.1
      screw(1380*s-657*s*s,-22+276*s+51*s*s)
    }
    line(371,0,371,761,'#271735',26)
    line(367,0,367,761,'#ffbf74',4)
    shape('M58 0L380 790H513L191 0ZM307 0L633 790H670L348 0Z','#fffbd417')
  })
  box(0,653,1672,300,'#632a28',ink,6)
  g.crop('booth',0,510,1672,292,0,664,1672,281)
  box(0,641,1672,30,brass(638,38),ink,5)
  for(let i=0;i<12;i++)screw(i*154,656,7)
}
function ring(x,y,r){
  local(x,y,r/120,()=>{
    oval(0,0,116,116,null,ink,28)
    oval(0,0,116,116,null,brass(-125,250),23)
    oval(0,0,120,120,null,'#6c2732',2)
    for(let i=0;i<48;i++)local(0,0,1,()=>{
      if(i%12===0)screw(0,-115,6)
      else line(0,-119,0,i%3===0?-110:-115,'#712f2e',1.7)
    },i*tau/48)
    oval(0,0,105,105,null,ink,5)
    oval(0,0,101,101,null,cream,2)
    shape('M-94 -24Q-79 -75 -37 -86M-95 0L-94 11',null,'#fff5bcbb',4)
    shape('M92 11Q86 71 16 94',null,'#fff5bc82',2)
  })
}
function entrance(g){
  pane(g)
  const p=g.p,sun=p.stage==='sun'
  const f=time(g,begin,.75)
  if(!sun){
    for(let j=0;j<7;j++){
      const i=[5,2,0,4,1,6,3][j]
      local(422+j*139,127-(j>1?j%2:0)*44,.8,()=>{
        const w=Math.max(87,62*pins[i][2])
        box(-w/2,-24,w,48,gradient(0,-24,0,24,'#d28943','#84392a','#501e27'),ink,4,5)
        for(const d of [-1,1])label(name(i),d*(w/2-16),2,23)
        screw(0,0,9)
        line(0,-25,0,-175,ink,6)
      },.04*(j-3))
    }
    local(836,673,1,()=>{
      box(-218,-56,436,74,brass(-56,74),ink,5,20)
      box(-86,-180,172,169,brass(-196,181),ink,5,18)
      box(-245,-314,490,186,brass(-318,205),ink,7,40)
      for(const d of [-1,1]){
        const x=d*149
        oval(x,-225,134,133,'#192135',ink,5)
        c.save()
        c.clip(oval(x,-225,113,113))
        g.crop('station',240,45,1224,730,-266,-340,532,308)
        box(x-115,-340,230,228,'#180f457d')
        c.restore()
        ring(x,-225,121)
      }
      ruby(151,-224)
      glow(149,-226,117,'#ff923487')
      screw(0,-279,12);screw(0,-170,12)
      compass(0,-66)
    })
    g.crop('nina',0,0,478,495,-156,148,795,826)
    local(1345,86,1.62,()=>{
      c.scale(-1,1)
      g.crop('players',1004,0,532,1018,-248,0,532,1018)
    })
  }else{
    const opening=g.current===1415?f:1
    for(const x of [674,972])passage(x,opening)
    local(-365,-125,1.135,()=>{
      c.clip(new Path2D('M0 715Q104 610 259 710L350 721L395 699Q317 693 258 661L238 679L253 645Q195 648 190 590L168 610Q151 566 214 539L278 505L229 529L250 509Q171 534 140 528Q154 482 250 484Q147 480 158 411Q157 461 243 437Q247 360 286 335Q298 284 378 245Q426 207 484 216Q568 181 590 212Q679 192 703 283L694 337Q709 422 750 416Q769 413 758 445L770 465L764 482L771 489Q766 504 772 530Q766 557 736 559Q686 573 674 588L642 651L680 679L670 699L682 716L665 743L670 776L678 778V848L662 941H0Z'))
      g.image('glassvisit',0,0)
    })
    const arriving=g.current===1415?f:1
    const last=g.current!==1415&&g.current!==1416
    const pinch=last?time(g,begin+.12,.83):0
    const closed=pinch>.55
    local(1058+(1-arriving)*560,37+Math.sin(arriving*4*tau)*12,1.055,()=>{
      g.crop('pinch',closed?991:0,0,772,887,0,0,772,887)
      const x=closed?244:224, y=closed?286:287
      glow(x,y,42,'#ffce5487')
      oval(x,y,9-5*pinch,9-5*pinch,'#fff6ca')
    })
    local(691,616,1,()=>{
      box(-21,0,45,350,gradient(-21,0,24,0,'#7f2421','#f8ae52','#ffdd76','#904023'),ink,5)
      shape('M-8 -30Q0 -186 105 -196L138 -136Q57 -126 35 -14Z',brass(-186,162),ink,6)
      oval(120,-176,30,57,brass(-235,118),ink,5)
      oval(126,-176,21,43,'#391f32','#8d4a32',4)
      box(-60,-73,123,81,brass(-73,81),ink,4,14)
      for(const z of [-49,-26])line(-43,z,45,z,ink,6)
    })
  }
}
function passage(x,opening){
  local(x,338,1,()=>{
    const arch='M-143 306V-83A143 143 0 0 1 143 -83V306Z'
    shape(arch,gradient(0,-180,0,300,'#351e3a','#643c44b0','#501e36c9'),ink,23)
    shape(arch,null,brass(-225,535),15)
    c.clip(new Path2D(arch))
    for(const d of [-1,1]){
      line(d*157,226,0,-15,ink,24)
      line(d*157,226,0,-15,gold,10)
      line(d*145,97,0,-49,ink,6)
    }
    for(const z of [.94,.7,.51,.35,.24])local(0,-12,z,()=>{
      shape(arch,null,'#371d31',12)
      shape(arch,null,'#d67236',6)
      box(-126,236,252,22,'#f7b45d',ink,4)
    })
    glow(0,-17,179,'#ffd363');glow(0,-17,103,'#fff8ab')
    box(-23,-51,46,67,'#ffffda',cream,2,14)
    const h=306-opening*540
    box(-151,h-555,302,555,gradient(-145,0,145,0,'#7f3822','#a7552e','#5e2932'),ink,9)
    for(let j=-5;j<=5;j++)line(j*30,h-500,j*30,h,'#541c29',3)
    box(-151,h-64,302,48,brass(h-64,48),ink,4)
    catchEye(0,h-42,true,true,0)
  })
}
function rosa(g,reveal){
  const open=g.s.reduced||!reveal?0:Math.sin(time(g,begin,.83)*Math.PI)
  c.save()
  c.clip(new Path2D('M745 342L739 318L741 301Q716 294 716 264Q716 237 751 230L757 232Q782 201 824 205Q851 202 864 225Q885 216 881 262Q893 262 891 275Q897 282 899 286Q910 283 909 298Q909 303 902 305L900 331Q945 322 962 355Q1011 413 989 425Q1003 439 978 454L940 494L955 567L771 589L780 517L772 489Q764 506 752 497Q746 490 739 435L737 390Q750 363 792 362L786 354Q748 369 745 342Z'))
  g.crop('wave',700,188,320,411,700,188,320,411)
  c.restore()
  if(open>.01)local(865,322,1,()=>{
    shape('M-18 0 Q-8 '+(3+open*10)+' 16 0Q-4 2 -18 0','#782326')
  },-.41)
}
function arm(d,settle){
  const x=d===1?953:719+30*settle,y=507-(d===1?55:25)*settle
  const skin=gradient(x-10,y-58,x+5,y+13,'#ad462c','#fead6e','#df6538')
  const upper='M'+(d===1?'969 430':'757 439')+'L'+x+' '+y
  shape(upper,null,'#98392c',45)
  shape(upper,null,skin,43)
}
function palm(g,x,y,d,settle){
  local(x,y,1,()=>{
    c.scale(-d,1)
    c.rotate(-.2+.6*settle)
    c.scale(.96-.27*settle,.95+.08*settle)
    c.clip(new Path2D('M-54 -17Q-52 -24 -47 -19L-20 0L-49 -41Q-51 -52 -42 -47L-16 -17L-41 -57Q-43 -67 -33 -62L-5 -23L-19 -62Q-21 -70 -12 -65L12 -30L20 -15L23 -39Q27 -48 32 -42L36 -9L35 17L29 28Q26 56 38 92Q52 135 21 156Q-7 175 -24 133Q-34 119 -23 87L-9 35L-48 -7Z'))
    g.crop('wave',643,283,119,244,-63,-75,119,244)
  })
}
function station(g){
  const p=g.p,reveal=p.stage==='cheeks',seated=complete(p)
  const rows=paths(p)
  const t=reveal?time(g,begin+.19,1.28):0
  const zoom=blend(2.05,2.86,t)
  g.cover('station')
  box(0,0,1672,941,gradient(0,0,0,941,'#250f459a','#dd553946','#380f33b7'))
  local(816,334,zoom,()=>{
    c.translate(-836,-300)
    for(const d of [-1,1])arm(d,t)
    rosa(g,reveal)
    const h=blend(490,520,t)
    if(reveal){
      local(735,405,t||.01,()=>{
        box(-57,-38,103,78,brass(-38,78),ink,2,13)
        for(const n of [-20,-10,0,10,20])line(-9,n,29,n,ink,5)
        oval(-47,0,19,38,brass(-38,76),ink,2)
        oval(-47,0,12,29,'#ffd963','#744225',2)
        glow(-54,0,74,'#ffdf66af')
      },-.5*t)
    }
    box(645,h,412,113,gradient(0,h,0,h+112,'#db5c39','#9f1b23','#4d1621'),ink,2,13)
    for(const d of [-1,1]){
      box(843+d*167,h,12,100,brass(h,100),ink,1,1)
      box(841+d*103,h+23,24,40,brass(h+23,40),ink,2,3)
      screw(853+d*103,h+35,4)
    }
    box(663,h-65,35,76,brass(h-65,76),ink,2)
    if(!reveal)lamp(679,h-76,.94)
    for(let i=0;i<2;i++){
      const d=i?1:-1,x0=836+d*146,y0=383
      const x=blend(x0,i?912:801,t),y=blend(y0,i?322:352,t)
      const lit=rows[i].lit
      const lensX=blend(x0,x0+48*d,t),lensY=blend(y0,y0+72,t)
      box(lensX-8,lensY+29,16,h-lensY-15,brass(lensY,110),ink,2)
      if(seated&&!reveal)glow(x,y,99,'#ffd174d9')
      palm(g,x,y,d,t)
      if(lit)ruby(x+(i?-30:26)*t,y-(i?36:32)*t,.5)
      local(lensX,lensY,.46,()=>{
        oval(0,0,108,108,lit?'#ff8b462e':'#24386149')
        ring(0,0,120)
        shape('M-85 -43L37 78L8 96L-96 -13ZM-39 -87L89 40L94 19L-22 -94Z','#fff8d229')
        if(seated){
          c.save()
          c.globalAlpha=.77*(1-t)
          oval(0,0,98,98,'#ffedab')
          elevation(g,i,0,70,i?157:140,false)
          c.restore()
        }
      })
    }
  })
  const shade=c.createRadialGradient(836,388,340,836,388,796)
  shade.addColorStop(0,'#2e153100');shade.addColorStop(.78,'#1511278c');shade.addColorStop(1,'#100e21fd')
  box(0,0,1672,941,shade)
  oval(836,390,775,711,null,'#110f1d',112)
  oval(836,390,718,655,null,brass(0,889),10)
  for(const d of [-1,1])for(let j=-5;j<=5;j++){
    const y=390+j*38,x=836+d*Math.sqrt(1-((y-390)/655)**2)*718
    line(x,y,x-d*(j%5===0?58:21),y,'#ffc9789e',3)
  }
}
function eyes(g){
  boards(g)
  box(0,0,1672,941,'#150f28cf')
  paths(g.p).forEach((r,i)=>{
    const x=470+732*i,y=421
    local(x,y,1,()=>{
      oval(0,0,284,284,night)
      c.save();c.clip(oval(0,0,246,246))
      g.crop('afterglow',574+i*490,70,488,458,-248,-248,496,496)
      box(-248,-248,496,496,'#15173585')
      if(r.lit){
        line(-250,0,250,0,'#ea3534',10)
        glow(0,0,180,'#ff8e39bd')
      }
      const rise=lift?.i===i?Math.sin(Math.PI*time(g,lift.t,.85)):0
      local(0,0,5.9,()=>catchEye(0,0,r.lit,g.p.latch[i],rise))
      c.restore()
      ring(0,0,265)
      label(wall[i]+'   ·   '+(r.lit?'Window clear':'Window covered'),0,-301,32)
    })
  })
}
function enter(g){
  c=g.c
  if(!g.p.stage)Object.assign(g.p,initial(),{stage:'intro',history:[]})
  for(const k of ['afterglow','booth','station','wave','players','pinch','steps','glassvisit'])g.art(k)
  stop(g)
  goal(g)
}
function draw(g){
  // Keep the warning available to screen readers when its visible text is on the canvas.
  if(!announcement?.isConnected){
    announcement=document.createElement('output')
    announcement.style.cssText='position:absolute;clip-path:inset(50%)'
    document.getElementById('hotspots').append(announcement)
  }
  const notice=warning&&g.t<warning.until?g.line(warning.text):''
  if(announcement.textContent!==notice)announcement.textContent=notice
  let arrived=false
  strides.forEach((m,i)=>{
    if(m&&!travelling(g,i)){strides[i]=null;arrived=true}
  })
  if(arrived)g.refresh()
  c.lineJoin=c.lineCap='round'
  switch(g.p.stage){
    case 'intro':case 'sun':entrance(g);break
    case 'eye':eyes(g);break
    case 'sight':case 'caught':case 'cheeks':station(g);break
    default:boards(g,notice)
  }
}
window.Sunset.scenes.loft={mode:'nocturne',enter,draw,actions,key,click,drag:dragHandle,recovery,unsafe:()=>true}
})()
