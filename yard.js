;(()=>{
'use strict'
// A wall receives one horizontal coordinate and the real height. The camera never changes either.
const court={
  A:[1,2,0], B:[2,2,4], C:[2,5,2], D:[6,3,1], E:[6,2,2], F:[7,5,0],
  G:[7,1,1], H:[3,7,3], I:[4,4,1], J:[6,1,5], K:[7,7,4]
}
const yard={
  stop:[1.25,1.2,0], cart:[2.825,1.2,0], rim:[4.4,4,0], shade:[6.75,5.275,0], balcony:[6.75,6.55,0]
}
const yardWidths={stop:1.5,cart:1.65,rim:1.5,shade:1.05,balcony:1.5}
const entries=Object.entries(court)
const high=g=>g.s.scene==='court'
const stone=g=>!g.p.edge&&g.p.at!=='cart'
const done=g=>high(g)?g.s.stairs:g.p.reached
const points=g=>high(g)?court:yard
const clamp=(n,l=0,h=1)=>Math.max(l,Math.min(h,n))
const mix=(a,b,t)=>a+(b-a)*t
const blend=(a,b,t)=>a.map((n,i)=>mix(n,b[i],t))
const cast=([x,z,y],side)=>side?[8,z,y]:[x,0,y]
const length=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
const edge=(world,side,d)=>world.map((n,i)=>i===side?n+d*.5:n)
let c,turn,light,trail,step,focus,fold
function clear(){
  turn=light=trail=step=focus=fold=null
}
function age(g,event){
  return !event||g.s.reduced?1:clamp((g.t-event.t)/event.duration)
}
const inTransit=g=>age(g,step)<1||age(g,fold)<1
const ease=t=>t*t*(3-2*t)
function goal(g){
  const p=g.p
  if(high(g)&&(p.at==='J'||p.at==='K'||g.s.stairs))p.rosa=true
  if(high(g))g.goal(p.at==='K'?1127:1104,p.at==='K'||g.s.stairs?undefined:1760)
  else if(p.at==='balcony')g.goal(1104)
  else g.goal(1104,1756)
}
function enter(g){
  clear()
  c=g.c
  const {s,p}=g
  s.inside=true
  p.at??=high(g)?'A':'stop'
  p.wall??=0
  p.viewpoint??=high(g)?0:.28
  p.edge??=0
  if(g.from!==s.scene){
    if(high(g))p.at=g.from==='backstage'?'K':'A'
    else p.at=g.from==='court'?'balcony':'stop'
    p.edge=0;p.tool=false;p.undo=null
  }
  goal(g)
}
function snapshot(p){
  const {at,wall,edge}=p
  p.undo={at,wall,edge}
}
function restore(g,state){
  clear()
  Object.assign(g.p,state,{undo:null,tool:false,half:false})
  goal(g);g.resume()
}
function recovery(g){
  const p=g.p
  if(done(g))return []
  const list=[]
  if(p.undo)list.push(['u','Undo last move',()=>restore(g,p.undo)])
  if(high(g))list.push(['a','Back to the entrance',()=>restore(g,{at:'A',wall:0,edge:0,viewpoint:0})])
  else list.push(['r','Start this puzzle over',()=>g.panel(1920,[
    ['1','Start over',()=>restore(g,{at:'stop',wall:0,edge:0,viewpoint:.28})],
    ['esc','Keep going',g.resume]
  ])])
  return list
}
function viewLimit(g,to){
  if(stone(g))return clamp(to)
  return g.p.wall?clamp(to,.22,1):clamp(to,0,.78)
}
function camera(g){
  const to=viewLimit(g,g.p.viewpoint)
  return turn?mix(turn.from,to,ease(age(g,turn))):to
}
function look(g,to,walking=false){
  const from=camera(g)
  g.p.viewpoint=viewLimit(g,to)
  const distance=Math.abs(g.p.viewpoint-from)
  const duration=walking?.55*distance:.25+.52*distance
  turn=duration?{from,t:g.t,duration}:null
  focus=null
  return duration
}
function orbit(g){
  look(g,g.p.viewpoint>.7?0:g.p.viewpoint<.3?.5:1)
}
function drag(g,dx){
  if(inTransit(g))return
  const side=g.p.viewpoint>.5
  g.p.viewpoint=viewLimit(g,camera(g)-dx/760)
  turn=null;focus=null
  if(side!==(g.p.viewpoint>.5))g.refresh()
}
function brightness(g){
  const p=g.p,n=p.half&&p.tool ? .5 : p.wall
  if(g.current===1098&&!g.s.reduced){
    trail??={t:g.t+.18,duration:1.73}
    return n-.45*Math.sin(age(g,trail)*Math.PI)
  }
  return light?mix(light.from,n,ease(age(g,light))):n
}
function cord(g,held){
  if(!stone(g))return
  const p=g.p
  light={from:brightness(g),t:g.t,duration:.36}
  p.tool=held
  p.half=held
  step=focus=null
  g.sound.spot(12.85,.22,.34,held?.92:1.15)
}
function pull(g,wall){
  const p=g.p
  if(!p.tool||!stone(g))return
  light={from:brightness(g),t:g.t,duration:.43}
  p.half=false
  if(p.wall===wall)return
  snapshot(p)
  p.wall=wall
  g.sound.spot(12.83,.53,.54,.86)
  if(!high(g)){
    const lines=[]
    if(!p.rope)lines.push(1093)
    const test=p.at==='rim'&&wall&&!p.tested
    if(test)lines.push(1098,1100)
    if(lines.length){
      trail=null
      g.say(lines,()=>{p.rope=true;if(test)p.tested=true})
    }
  }
}
function foothold(q){
  return q===yard.rim?[q[0]-.30,q[1]+.30,q[2]]:q
}
function position(g){
  const p=g.p
  const a=points(g)[p.at]
  if(p.at==='cart')return cast(a,0)
  return p.edge?edge(cast(a,p.wall),p.wall,p.edge):foothold(a)
}
function travel(g,route,origin){
  let delay=0
  if(origin){
    delay=look(g,g.p.wall,true)
    if(light)delay=Math.max(delay,light.t+light.duration-g.t)
  }
  const distances=[0]
  for(let i=1;i<route.length;i++)distances.push(distances[i-1]+length(route[i-1],route[i]))
  const total=distances.at(-1)
  step={route,origin,distances,total,t:g.t+delay,duration:Math.min(1.2,.21+total*.17)}
  if(!delay)g.sound.step(true)
}
function travelPosition(g){
  const t=age(g,step)
  if(t>=1)return position(g)
  if(g.t<step.t)return step.origin
  const {route,distances,total}=step
  const d=total*t
  const i=distances.findIndex(n=>n>d)
  if(i<1)return route.at(-1)
  g.sound.step(i>1)
  return blend(route[i-1],route[i],(d-distances[i-1])/(distances[i]-distances[i-1]))
}
function oneTime(g,n){
  const p=g.p
  p.tried??=[]
  if(p.tried.includes(n))return
  g.say([n],()=>p.tried.push(n))
}
function tag(g,id){
  focus={id,t:g.t,duration:1.2}
}
function goYard(g,to){
  const p=g.p,from=p.at
  if(p.tool||to===from)return
  const side=p.wall
  const touches=(a,b)=>Math.abs(Math.abs(yard[a][side]-yard[b][side])-(castWidth(a,side)+castWidth(b,side))/2)<1e-6
  const span=touches(from,'shade')&&touches('shade',to)
  if(!span&&!touches(from,to)){
    tag(g,to)
    return
  }
  snapshot(p)
  const start=position(g),a=cast(start,side),b=cast(foothold(yard[to]),side)
  travel(g,[a,...(span?[cast(yard.shade,side)]:[]),b],start)
  p.at=to
  if(to==='balcony'&&!p.reached){
    p.reached=true
    p.undo=null;g.note(1644)
    p.landing=true
  }
  goal(g)
}
function land(g){
  g.p.landing=false
  step=null
  trail={t:g.t,duration:.94}
  g.sound.step(false)
  g.say([1103])
}
function neighbors(p,d){
  const origin=court[p.at]
  return entries.filter(([,q])=>q[p.wall]-origin[p.wall]===d&&Math.abs(q[2]-origin[2])<=1)
}
function attempt(g,id){
  const p=g.p
  if(p.tool||p.at===id)return
  const a=court[p.at],b=court[id],d=b[p.wall]-a[p.wall]
  if(!d||Math.abs(d)!==1||Math.abs(a[2]-b[2])>1||p.edge&&p.edge!==d){
    tag(g,id)
    oneTime(g,!d?b[2]>a[2]?1120:1119:Math.abs(d)!==1||p.edge&&p.edge!==d?1119:1121)
    return
  }
  const from=position(g)
  snapshot(p)
  const start=cast(a,p.wall),end=cast(b,p.wall)
  const route=p.edge?[from]:[start,edge(start,p.wall,d)]
  route.push(edge(end,p.wall,-d),end)
  travel(g,route,from)
  p.at=id;p.edge=0
  goal(g)
}
function back(g){
  const p=g.p
  if(!p.edge)return
  const from=position(g)
  snapshot(p)
  travel(g,[from,cast(court[p.at],p.wall)],from)
  p.edge=0
}
function along(g,d){
  const p=g.p
  if(p.tool)return
  if(p.edge===-d){back(g);return}
  const options=neighbors(p,d)
  if(!options.length){
    const a=court[p.at]
    const inColumn=entries.filter(([,q])=>q[p.wall]===a[p.wall]+d)
    const nearest=inColumn.sort(([,a1],[,b1])=>Math.abs(a1[2]-a[2])-Math.abs(b1[2]-a[2]))[0]
    if(nearest)attempt(g,nearest[0])
    else oneTime(g,1119)
    return
  }
  if(p.edge){
    if(options.length===1)attempt(g,options[0][0])
    return
  }
  snapshot(p)
  const from=position(g)
  const start=cast(court[p.at],p.wall)
  travel(g,[start,edge(start,p.wall,d)],from)
  p.edge=d
}
function viewAction(g){
  const front=g.p.viewpoint>.5
  return [front?'q':'e',high(g)?1111:front?'Look at the front wall':'Look at the side wall',()=>look(g,front?0:1)]
}
function lookBack(g){
  const p=g.p
  look(g,.19)
  p.fig=true
  g.say([1125],()=>{p.fig=false;g.note(1645)})
}
function lower(g){
  if(g.s.stairs)return
  g.s.stairs=true
  g.p.undo=null;g.note(1645)
  fold={t:g.t,duration:1.1}
  g.sound.spot(12.81,.63,.6,.73)
}
function stairs(g){
  const p=g.p
  const dest=p.at==='A'?'K':'A'
  const path=steps()
  if(dest==='A')path.reverse()
  travel(g,path)
  p.at=dest
  goal(g)
}
function door(g){
  lower(g)
  g.go('backstage')
}
function yardActions(g){
  const p=g.p
  const leave=['esc',1106,()=>{g.s.inside=false;g.s.returnPeg=true;g.go('station')}]
  if(p.landing)return [['f',1101,()=>land(g)]]
  if(!p.under)return [['f',1086,()=>{p.under=true;look(g,0)}],leave]
  if(!p.cable)return [['f',1088,()=>g.say([1089],()=>{p.cable=true})],leave]
  const rope=['f',1090,()=>cord(g,true)]
  const move=(d,n,to)=>[d>0?'arrowright':'arrowleft',n,()=>goYard(g,to)]
  const view=viewAction(g)
  switch(p.at){
    case 'stop':return [rope,move(1,1095,'cart'),view,leave]
    case 'cart':return [move(-1,'Back to the cart stop','stop'),move(1,1096,'rim'),view]
    case 'rim':return [rope,move(-1,1095,'cart'),move(1,1101,'balcony'),view]
    case 'balcony':return [['f',1105,()=>g.go('court')],move(-1,1096,'rim'),['1',1090,()=>cord(g,true)],view]
  }
}
function courtActions(g){
  const p=g.p
  const view=viewAction(g)
  if(p.edge){
    const choices=neighbors(p,p.edge).sort(([,a],[,b])=>b[2]-a[2])
    const label=([,pos])=>pos[2]===court[p.at][2]?'Step across':pos[2]>court[p.at][2]?'Step up':'Step down'
    const list=choices.length===1?[['f',1116,()=>attempt(g,choices[0][0])]]:[
      ['arrowup',label(choices[0]),()=>attempt(g,choices[0][0])],
      ['arrowdown',label(choices[1]),()=>attempt(g,choices[1][0])]
    ]
    return [...list,[p.edge<0?'arrowright':'arrowleft','Step back',()=>back(g)],view]
  }
  if(p.at==='K'){
    const list=[['f',1127,()=>door(g)],['1',1126,()=>lookBack(g)]]
    list.push(g.s.stairs?['arrowdown','Down the return stairs',()=>stairs(g)]:['2',1130,()=>lower(g)])
    list.push(['arrowleft',1115,()=>along(g,-1)],['3',1113,()=>cord(g,true)])
    return list
  }
  const list=[['f',1113,()=>cord(g,true)],['arrowleft',1115,()=>along(g,-1)],['arrowright',1115,()=>along(g,1)],view]
  if(p.at==='A'){
    if(g.s.stairs)list.splice(1,2,['arrowup','Up the return stairs',()=>stairs(g)])
    list.push(['esc',1128,()=>g.go('yard')])
  }
  return list
}
function actions(g){
  if(inTransit(g))return []
  if(g.p.tool)return [['arrowleft','Light the front wall',()=>pull(g,0)],['arrowright','Light the side wall',()=>pull(g,1)],['f','Let go',()=>cord(g,false)],viewAction(g)]
  return high(g)?courtActions(g):yardActions(g)
}
function use(g,k){
  const a=actions(g).find(r=>r[0]===k)
  if(a)a[2]()
  return !!a
}
function key(g,k){
  if(inTransit(g))return false
  if(k==='v'){orbit(g);return true}
  if(k==='q'||k==='e'){
    look(g,k==='q'?0:1)
    return true
  }
  if(g.p.tool&&k==='esc'){cord(g,false);return true}
  if(!high(g)||g.p.tool)return false
  const p=g.p
  if(k==='esc'&&p.edge){back(g);return true}
  if(k==='arrowright'||k==='arrowleft'){
    along(g,k==='arrowright'?1:-1)
    return true
  }
  return false
}

const ink='#281635',cream='#fff3c8',bronze='#c46a29',gold='#ffd274',aqua='#85ffff'
let eye
const pic={}
function gradient(x,y,u,v,...colors){
  const paint=c.createLinearGradient(x,y,u,v)
  colors.forEach((v,i)=>paint.addColorStop(i/(colors.length-1),v))
  return paint
}
function local(x,y,z=1,a=0){
  c.save();c.translate(x,y);c.rotate(a);c.scale(z,z)
}
function shape(p,color,border,w=0){
  if(typeof p==='string')p=new Path2D(p)
  if(color){c.fillStyle=color;c.fill(p)}
  if(w){c.strokeStyle=border;c.lineWidth=w;c.stroke(p)}
}
function ellipse(x,y,w,h,color,border,width){
  const p=new Path2D();p.ellipse(x,y,w,h,0,0,Math.PI*2)
  shape(p,color,border,width)
}
function box(x,y,w,h,color,border,width,r=0){
  const p=new Path2D();p.roundRect(x,y,w,h,r)
  shape(p,color,border,width)
}
function line(a,b,col,w){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()
}
function routePath(route,closed=true){
  const path=new Path2D()
  route.forEach((a,i)=>i?path.lineTo(...a):path.moveTo(...a))
  if(closed)path.closePath()
  return path
}
function glow(x,y,r,col){
  const paint=c.createRadialGradient(x,y,0,x,y,r)
  paint.addColorStop(0,col);paint.addColorStop(1,'transparent')
  ellipse(x,y,r,r,paint)
}
function paintOver(g,p,opacity){
  const xs=p.map(q=>q[0]),ys=p.map(q=>q[1])
  const x=Math.min(...xs),y=Math.min(...ys)
  c.save();c.clip(routePath(p));c.globalAlpha*=opacity
  g.image('calce',x,y,Math.max(...xs)-x+1,Math.max(...ys)-y+1)
  c.restore()
}
const wallUnit=209
function lens(g){
  const a=camera(g)*Math.PI/2,ca=Math.cos(a),sa=Math.sin(a),s=Math.sin(a*2)
  const u=wallUnit/(1+.35*s),tilt=high(g)?.148:.255
  const rise=tilt*u*s
  return {ca,sa,s,u,h:high(g)?95:133,rise,paving:rise+12*(1-s),base:high(g)?714:562}
}
function depth([x,z]){
  return (z-4)*eye.ca-(x-4)*eye.sa
}
function project([x,z,h]){
  return [836+eye.u*((x-4)*eye.ca+(z-4)*eye.sa),eye.base-h*eye.h+depth([x,z])*eye.rise]
}
// A diagonal face spans both wall axes, so it is visible from either end of the turn.
function diagonal(q){
  const {u,rise,ca,sa}=eye
  c.transform(u*(ca+sa)/wallUnit,rise*(ca-sa)/wallUnit,0,1,...project(q))
}
function wall(g,i){
  const q=i?[[8,0,0],[8,8.7,0]]:[[-.7,0,0],[8,0,0]]
  const a=project(q[0]),b=project(q[1]),m=(b[0]-a[0])/1672
  if(m<.001)return
  const lit=i?brightness(g):1-brightness(g)
  c.save()
  c.transform(m+.0006,(b[1]-a[1])/1672,0,1,a[0],(a[1]-eye.base)*.44-22)
  if(i){c.translate(1672,0);c.scale(-1,1)}
  g.image('courtyard',0,0,1672,1017)
  box(0,0,1672,1040,'#110e32'+Math.round(138-120*lit).toString(16).padStart(2,'0'))
  glow(i?1242:405,344,807,i?'#377dcb3b':'#ff98362e')
  if(!high(g)&&!i){
    c.save();c.globalAlpha=.35
    c.translate(481,264);c.scale(1,-1)
    for(let j=0;j<3;j++){
      const v=g.s.reduced?0:Math.sin(g.t*2+j)*6
      g.crop('parade',j*510,0,508,503,216*j+v,0,180,176)
    }
    c.restore()
  }
  c.restore()
}
function floorPoint([x,z]){
  return [project([x,z,0])[0],eye.base+1.71*eye.h+depth([x,z])*eye.paving]
}
function ground(g){
  const p=[[-16,0],[8,0],[8,24],[-16,24]].map(floorPoint)
  shape(routePath(p),gradient(0,570,0,900,'#432935','#180e23'))
  const img=g.art('corte')
  if(!img)return
  c.save();c.globalAlpha=.32
  const {u,ca,sa,paving}=eye
  c.transform(u*ca,-paving*sa,u*sa,paving*ca,...p[1])
  c.scale(8/img.width,8/img.height)
  c.fillStyle=c.createPattern(img,'repeat')
  c.fillRect(-3*img.width,0,3*img.width,3*img.height)
  c.restore()
}
function castWidth(id,i){
  if(id==='cart'&&i===1)return .83
  if(id==='shade'&&i===0)return .82
  return yardWidths[id]||1
}
function edgeEnds(q,i,width=1){
  const a=edge(q,i,-width),b=edge(q,i,width)
  return [project(a),project(b)]
}
function mask(g,id,key,source,x,y,w,h){
  const img=g.art(key)
  if(!img)return
  if(!pic[id]){
    const m=document.createElement('canvas')
    m.width=source[2];m.height=source[3]
    const ctx=m.getContext('2d')
    ctx.drawImage(img,...source,0,0,m.width,m.height)
    ctx.globalCompositeOperation='source-in';ctx.fillStyle='#190e32';ctx.fillRect(0,0,m.width,m.height)
    pic[id]=m
  }
  c.drawImage(pic[id],x,y,w,h)
}
const fruit=[0,0,761,724],carving=[870,0,458,315],basin=[767,356,665,361],arch=[1465,0,707,724]
function shine(a,b,alpha){
  if(alpha<.01)return
  c.save()
  c.globalAlpha*=alpha
  line(a,b,'#133351',13)
  line(a,b,'#19b7cc',8)
  line(a,b,aqua,5)
  line(a,b,'#f3ffff',1.6)
  c.restore()
}
function projection(g,id,q,i,amount){
  const cosine=i?eye.sa:eye.ca
  if(amount<=0||cosine<.02)return
  const foot=cast(q,i),center=project(foot)
  const width=castWidth(id,i),span=width*eye.u,r=span/2
  if((g.p.tool||g.keys.has('shift')||(id===g.p.at&&(g.p.edge||age(g,step)<1)))&&eye.s>.08){
    const [a,b]=edgeEnds(q,i,width*amount)
    const [u,v]=edgeEnds(foot,i,width*amount)
    shape(routePath([a,b,v,u]),'#7cffff1a')
    line(a,u,'#edfbff5a',1.4);line(b,v,'#edfbff5a',1.4)
  }
  c.save()
  const [left,right]=[-1,1].map(d=>floorPoint(edge(foot,i,d*width*amount)))
  c.clip(routePath([[left[0],0],[right[0],0],right,left]))
  c.translate(...center)
  c.transform(cosine,(i?eye.ca:-eye.sa)*eye.rise/eye.u,0,1,0,0)
  c.globalAlpha*=.62+.38*amount
  const dark='#190e32',h=high(g)?.48:.6
  if(id!=='rim'&&id!=='cart'&&id!=='shade'){
    box(-r,0,span,h*eye.h,dark)
    box(-r*.89,h*eye.h,span*.89,eye.h*.1,dark)
    box(-r*.79,(h+.1)*eye.h,span*.79,eye.h*.11,dark)
  }
  const scale=eye.u/wallUnit,offset=i?-eye.u:eye.u
  if(id==='cart'){
    const bottom=floorPoint(q)[1]-project(q)[1]
    box(-r,0,span,26,dark)
    if(i){
      box(-r*.83,16,span*.83,bottom-86,dark)
      box(-r*.8,bottom-58,span*.8,16,dark)
      for(const d of [-1,1])box(d*eye.u*.32-9,bottom-96,18,96,dark)
    }else mask(g,id,'stoops',fruit,-138*scale,bottom-209,276*scale,217)
  }
  if(id==='shade')mask(g,id,'props',[809,0,723,353],-r,-3,span,107)
  if(id==='rim'){
    mask(g,'carving','stoops',carving,.27*offset-99*scale,-183,198*scale,188)
    mask(g,id,'stoops',basin,-r,0,span,floorPoint(q)[1]-project(q)[1]+3)
  }
  if(id==='balcony')mask(g,id,'stoops',arch,.08*offset-139*scale,-266,278*scale,271)
  if(id==='K')mask(g,id,'stoops',arch,-76,-150,152,153)
  if(id==='C'){
    shape('M-54 0Q-44 -42 -73 -78L-51 -58L-43 -93L-36 -61L-18 -81Q-46 -34 -34 0Z',dark)
    for(let j=0;j<22;j++){
      const a=j*2.39,m=9+Math.sqrt(j)*8
      ellipse(-45+Math.cos(a)*m,-78+Math.sin(a)*m*.68,15,13,dark)
    }
  }
  if(id==='D'){
    for(const d of [-1,1])line([d*77,-66],[d*77,0],dark,7)
    shape('M-77 -62Q0 -39 77 -62',null,dark,3)
    box(-62,-54,31,36,dark);box(28,-54,31,36,dark)
    shape('M-12 -50L-26 -42L-21 -32L-14 -34V-9H14V-34L19 -32L26 -42L12 -50Z',dark)
  }
  if(id==='I')shape('M-72 -39H72V-25H65L54 0H-54L-65 -25H-72Z',dark)
  if(id==='B')mask(g,id,'lemon',[0,0,475,500],20,-65,66,68)
  if(id==='E')mask(g,id,'lemon',[485,0,536,498],-67,-57,61,60)
  if(id==='J')for(let j=-3;j<=3;j++)ellipse(j*23,-3,11,6,dark)
  shine([-r,0],[r,0],1)
  c.restore()
}
function shadow(g,id,q){
  const n=brightness(g)
  for(const i of [0,1])projection(g,id,q,i,i?n:1-n)
}
function face(g,quad,color){
  shape(routePath(quad),color,ink,2.2)
  paintOver(g,quad,.21)
}
function slab(g,q,w,d,h,tile=false){
  const [x,z,y]=q
  const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+i*w/2,z+j*d/2,y])
  const top=corners.map(project)
  const bottom=corners.map(h==null?floorPoint:([x,z,y])=>project([x,z,y-h]))
  if(eye.sa>.005)face(g,[top[0],top[3],bottom[3],bottom[0]],tile?'#92382c':'#ad6950')
  if(eye.ca>.005)face(g,[top[3],top[2],bottom[2],bottom[3]],tile?'#ce5636':'#e6a266')
  if(eye.s>.005)face(g,top,tile?'#e5844c':'#f6d69a')
  for(const [i,j] of [[0,3],[3,2]]){
    if(Math.abs(top[i][0]-top[j][0])<.01)continue
    line(top[i],top[j],cream,4)
    line(blend(top[i],bottom[i],.25),blend(top[j],bottom[j],.25),tile?'#ac3e29':'#7d3a2f',2)
    line(bottom[i],bottom[j],ink,3.2)
    if(tile)for(let k=0;k<10;k++)line(blend(top[i],top[j],k/10),blend(bottom[i],bottom[j],k/10),'#ffc26c',2)
  }
}
function cap(g,q,w,d,h,tile){
  const [x,z,y]=q
  const support=(height,thick,shrink)=>slab(g,[x,z,y-height],w*shrink,d*shrink,thick)
  support(h,.1,.89)
  support(h+.1,.11,.79)
  slab(g,q,w,d,h,tile)
}
const ninaHeight=g=>high(g)?109:191
const facing=id=>id==='K'||id==='balcony'?-1:1
function lean(g){
  return (brightness(g)-.5)*.17
}
function pullPoint(g,id,rest=false){
  const [x,y]=project(foothold(points(g)[id]))
  const scale=ninaHeight(g)/397,dir=facing(id)
  if(rest||!g.p.tool||g.p.at!==id)return [x+dir*133*scale,y-(id==='J'?34:245*scale)]
  const a=lean(g)
  return [x+scale*(dir*133*Math.cos(a)+271*Math.sin(a)),y+scale*(dir*133*Math.sin(a)-271*Math.cos(a))]
}
function holdCord(g,x,y,h){
  local(x,y,h/397)
  ellipse(0,-1,102,14,'#30152e4f')
  c.rotate(lean(g));c.scale(facing(g.p.at),1)
  g.crop('steps',887,0,441,440,-231,-418,441,440)
  c.restore()
}
function cordEnd(g,id){
  const [x,y]=pullPoint(g,id)
  const active=g.p.at===id&&stone(g)
  const held=g.p.tool&&active
  const [left,right]=eye.cable
  const [mx]=pullPoint(g,id,true)
  const mount=[mx,mix(left[1],right[1],(mx-left[0])/(right[0]-left[0]))]
  const guide=held||g.current===1089||active&&g.keys.has('shift')
  const end=[x,y-(held?12:0)]
  line(mount,end,guide?'#302032':'#24102691',guide?9:4)
  line(mount,end,guide?gold:active?'#f3c4779c':'#e2ac686e',guide?4:2)
  ellipse(...mount,active?11:6,active?11:6,bronze,ink,2)
  if(active)ellipse(...mount,6,6,gold)
  if(guide)glow(...mount,54,'#ffcb6699')
  const h=high(g)?1:1.42
  local(x,y,h)
  if(!active)c.globalAlpha*=.74
  if(active||g.keys.has('shift'))glow(0,0,54,'#ffce54a8')
  local(0,held?-7:0,active?1:.72)
  box(-5,-12,10,8,bronze,ink,2,2)
  shape('M-4 -6L-16 10Q0 22 16 10L4 -6Z','#713b27',ink,5)
  shape('M-4 -6L-16 10Q0 22 16 10L4 -6Z',null,held?cream:gold,4)
  line([-10,12],[10,12],gold,5)
  c.restore()
  c.restore()
}
function lantern(g,x,y,i){
  const on=i?brightness(g):1-brightness(g)
  local(x,y,high(g)?.93:1.08)
  if(on)glow(0,12,178,'rgba(255,184,64,'+on*.75+')')
  const goldFill=gradient(-41,0,41,0,'#7b3428','#f6ac39','#fff7ad','#a3471b','#cd7935')
  shape('M-46 -35H46L32 51H-32Z','#402640',ink,5)
  c.save();c.clip(new Path2D('M-41 -31H41L29 48H-29Z'))
  box(-42,-31,84,80,'#fdaf32')
  ellipse(0,15,16,26,cream)
  const drop=(1-on)*83
  box(-47,-120,94,87+drop,'#18374c')
  for(let j=0;j<7;j++)line([i?-51:-48,drop-j*13-37],[48,drop-j*13-37],'#417181',4)
  c.restore()
  for(const d of [-1,1]){
    line([45*d,-33],[32*d,50],goldFill,6)
    line([16*d,-33],[11*d,50],'#713527',3)
  }
  shape('M-55 -34L0 -73L55 -34Z',goldFill,ink,4)
  box(-42,48,84,13,goldFill,ink,3,3)
  ellipse(0,-73,13,13,goldFill,ink,3)
  ellipse(0,-73,5,5,ink)
  if(on)glow(0,16,84,'rgba(255,230,108,'+on*.7+')')
  c.restore()
}
function lamps(g){
  const lit=brightness(g)
  const a=project([.75,.75,high(g)?5.71:2.91]),b=project([7.25,7.25,high(g)?5.71:2.91])
  for(const lamp of [a,b])lamp[1]=Math.max(145,lamp[1])
  const cable=[a,b].map(([x,y])=>[x,y-(high(g)?68:79)])
  eye.cable=cable
  for(let i=0;i<2;i++){
    const [x,y]=cable[i]
    line([x,y],[x,-40],ink,10)
    line([x,y],[x,-40],bronze,5)
  }
  line(...cable,ink,12);line(...cable,bronze,8);line(...cable,gold,3)
  for(let j=0;j<26;j++){
    const q=blend(cable[0],cable[1],(j+.76*lit)/26)
    line([q[0]-3,q[1]+3],[q[0]+2,q[1]-3],ink,2)
  }
  lantern(g,...a,0);lantern(g,...b,1)
}
function lineOfWashing(g,x,y,z,posts=false){
  local(x,y,z)
  if(posts)for(const d of [-1,1]){
    const u=d*88
    box(u-4,-76,8,76,'#ae5834',ink,2,2)
    line([u-2,-70],[u-2,-5],gold,2)
    box(u-7,-6,14,7,bronze,ink,2,2)
    ellipse(u,-76,5,5,gold,ink,2)
  }
  shape('M-88 -72Q-4 -41 88 -72',null,ink,4)
  shape('M-88 -72Q-4 -41 88 -72',null,cream,2)
  for(let i=-1;i<=1;i++){
    local(i*50,-55-i*i*6,1,i*.08+(g.s.reduced?0:Math.sin(g.t+i)*.05))
    if(i)box(-18,0,36,41,i<0?'#c34233':'#348583',ink,2,3)
    else shape('M-15 0L-30 10L-23 22L-16 19V46H16V19L23 22L30 10L15 0Q0 13 -15 0Z',cream,ink,2)
    for(const d of [-1,1])box(13*d-2,-5,5,10,bronze,ink,1,2)
    c.restore()
  }
  c.restore()
}
function fig(g,x,y){
  local(x-45,y,1)
  shape('M-8 3Q1 -38 -31 -74L-2 -51L4 -96L9 -62L26 -84Q4 -41 11 3Z','#995733',ink,3)
  for(let j=0;j<32;j++){
    const a=j*2.39,r=9+Math.sqrt(j)*7
    local(Math.cos(a)*r,-78+Math.sin(a)*r*.68,.9,a)
    ellipse(0,2,18,10,['#16534b','#285b39','#79a040','#989e37'][j%4],ink,1)
    line([-15,0],[9,0],'#bed76188',1.5)
    if(j%5===1)ellipse(5,9,6,7,'#713653','#f5cc9a',1)
    c.restore()
  }
  c.restore()
}
function trough(x,y){
  local(x,y)
  const paint=gradient(-55,0,55,0,'#8c3b2c','#f69442','#853127')
  shape('M-65 -32H65L54 0H-54Z',paint,ink,3)
  box(-72,-39,144,12,'#f3a64e',ink,3,6)
  line([-55,-31],[55,-31],aqua,3)
  for(let j=-1;j<2;j++)ellipse(j*39,-14,6,6,gold,ink,1)
  c.restore()
}
function plaque(g,id){
  const a=court[id]
  const [x,y]=project(a),active=g.p.at===id&&!g.p.edge
  const hot=focus&&age(g,focus)<1&&focus.id===id
  local(x,y+27+eye.s*11,1-.09*eye.s)
  if(hot||active)glow(0,0,55,hot?'#ffc967':'#ffe37683')
  box(-27,-23,54,46,active?'#176795':'#193d74',active?gold:ink,5,7)
  box(-24,-20,48,40,null,active?gold:cream,2,6)
  for(const k of [-1,1])ellipse(k*19,0,1.6,1.6,gold)
  c.font='bold 32px Georgia';c.textAlign='center';c.fillStyle=cream
  c.fillText(id,0,12)
  c.restore()
}
function glowSurface(g,id,q){
  if(eye.s>.09&&(id==='cart'||id==='shade'))return
  const n=brightness(g)
  for(let i=0;i<2;i++){
    const strength=(i?n:1-n)*Math.pow(i?eye.sa:eye.ca,5)
    const [a,b]=edgeEnds(q,i,castWidth(id,i)*(i?n:1-n))
    shine(a,b,strength)
  }
}
function landing(g,id,q){
  const [x,y]=project(q)
  const active=id===g.p.at
  if(active)glow(x,y-14,142,'#ffe88b49')
  cap(g,q,1,1,.48,id==='J')
  switch(id){
    case 'C':fig(g,x,y);break
    case 'D':
      c.save()
      diagonal(q)
      lineOfWashing(g,0,0,.87,true)
      c.restore()
      break
    case 'I':trough(x,y);break
    case 'B':g.crop('lemon',0,0,475,500,x+20,y-65,66,68);break
    case 'K':
      glow(x,y-61,158,'#fed67069')
      g.crop('stoops',...arch,x-76,y-150,152,153)
      break
    case 'E':g.crop('lemon',485,0,536,498,x-67,y-57,61,60);break
    case 'J':
      for(let j=-3;j<=3;j++)ellipse(x+j*23,y-3,11,6,'#ca4932','#f9b156',2)
      break
  }
  glowSurface(g,id,q)
  cordEnd(g,id)
}
function rosa(g){
  box(-66,-144,132,145,gradient(0,-121,0,0,'#36496a','#924334'),ink,6,42)
  box(-59,-137,118,137,null,bronze,4,39)
  box(-73,-13,146,19,gold,ink,4,5)
  box(-56,4,112,11,bronze,ink,2,4)
  glow(29,-44,122,'#ffcf677b')
  g.crop('vendors',503,0,514,1024,-34,-113,64,113)
  ellipse(25,-62,9,15,gold,ink,2)
  glow(25,-62,61,'#fff99d')
}
function steps(){
  return Array.from({length:21},(_,j)=>blend(court.A,court.K,j/20))
}
function returnStairs(g){
  const walkway=steps(),t=ease(age(g,fold))
  const count=Math.round((walkway.length-1)*t)
  for(let j=20;j>=20-count;j--){
    slab(g,walkway[j],.5,.5,.16)
    if(j%2===0)line(project(walkway[j]),project(walkway[j].map((v,i)=>i===2?v+.56:v)),gold,3)
  }
  const base=project(walkway[20-count]),top=project(court.K)
  line([base[0],base[1]-53],[top[0],top[1]-53],ink,8)
  line([base[0],base[1]-53],[top[0],top[1]-53],gold,4)
}
function woman(g){
  box(-72,-143,144,143,'#201a3a',ink,5,21)
  box(-63,-134,126,127,gradient(0,-145,0,0,'#e78b4b','#643042'),bronze,5,15)
  c.save()
  c.clip(new Path2D('M-60 -136H60V0H-60Z'))
  g.crop('players',523,0,457,1001,-44,-121,100,230)
  shape('M7 -49L-11 -32L-3 -20L4 -26L0 32L43 29L37 -26L51 -21L55 -34L34 -49Q23 -34 7 -49Z',cream,'#aa6334',2)
  shape('M1 -38L29 -22M5 -21L4 -7',null,'#dfb573',2)
  c.restore()
  box(-83,-2,166,17,gold,ink,3,4)
  const t=g.s.reduced?0:Math.sin(g.t*.72)
  lineOfWashing(g,71,31+t*11,.89)
}
function windowScene(g){
  if(eye.ca<.01)return
  const q=high(g)?[4.9,0,4.18]:[3.19,0,1.49]
  c.save()
  c.transform(eye.ca*eye.u/187,-eye.rise*eye.sa/187,0,1,...project(q))
  if(high(g))rosa(g)
  else woman(g)
  c.restore()
}
function arrow(g,[x,z,h]){
  if(g.p.landing||eye.sa<.01)return
  const t=age(g,trail)
  c.save()
  c.transform(eye.u*eye.sa/wallUnit,eye.rise*eye.ca/wallUnit,0,1,...project([x-.75,z,h]))
  c.translate(-32,61)
  const trace=new Path2D('M-105 5Q-55 -52 18 -42L-8 -54L18 -42L-1 -23')
  c.setLineDash([226*t,240])
  shape(trace,null,'#8cfffeaa',6)
  c.setLineDash([])
  if(t<.65){
    const u=t/.65,a=-105+100*u+23*u*u,b=5-114*u+67*u*u
    ellipse(a,b,11,13,'#342038')
    for(let i=0;i<4;i++)ellipse(a-10+i*7,b-10,3,8,'#342038')
  }
  c.restore()
}
function cart(g,[x,z]){
  const {u,paving,ca,sa}=eye
  c.save()
  c.transform(u*ca,-paving*sa,u*sa,paving*ca,...floorPoint([x,z]))
  ellipse(0,0,.62,.49,'#240d2791')
  c.restore()
  const face=(offset,tint=0)=>{
    c.save()
    c.transform(u*ca/wallUnit,-paving*sa/wallUnit,0,1,...floorPoint([x,z+offset]))
    g.crop('stoops',...fruit,-138,-213,276,217)
    if(tint){
      c.globalAlpha*=tint
      mask(g,'cart','stoops',fruit,-138,-213,276,217)
    }
    c.restore()
  }
  face(-.34,.45)
  for(const d of [-.15,0,.15]){
    c.save()
    c.transform(u*ca/wallUnit,-paving*sa/wallUnit,0,1,...floorPoint([x,z+d]))
    if(d)c.scale(-1,1)
    g.crop('stoops',68,0,644,298,-113,d?-201:-215,234,90)
    c.restore()
  }
  for(const axle of [-.3,.35]){
    const ends=[-.34,.34].map(d=>floorPoint([x+axle,z+d]))
    for(const point of ends)point[1]-=49
    line(...ends,'#462135',13)
    line(...ends,'#ae6130',6)
  }
  c.save()
  c.transform(u*sa/wallUnit,paving*ca/wallUnit,0,1,...floorPoint([x-.47,z]))
  box(-72,-140,144,66,'#854127',ink,2)
  g.crop('stoops',235,248,312,184,-71,-140,142,63)
  box(-72,-140,144,66,'#3316373b')
  for(const d of [-1,1])box(63*d-6,-144,12,69,bronze,ink,2,2)
  line([-73,-137],[73,-137],gold,2)
  c.restore()
  face(.29,.62)
  face(.34)
}
function doorway(g,[x,z,h]){
  const top=new Path2D('M-115 0V-157A102 102 0 0 1 89 -157V0Z')
  c.save()
  diagonal([x+.2,z-.2,h])
  c.clip(top)
  shape(top,gradient(0,-267,0,0,'#f4c180','#8c4935','#bd7e52','#83422f'))
  c.globalAlpha*=.31
  g.image('calce',-116,-261,210,263)
  c.globalAlpha=1
  for(const y of [-182,-167,-141,-75,-38,-8])line([-115,y],[89,y],'#733823',2)
  c.restore()
  c.save()
  diagonal([x+.08,z-.08,h])
  g.crop('stoops',...arch,-139,-266,278,271)
  const {ca,sa,rise}=eye
  const opening=new Path2D('M-64 -6V-157A52 52 0 0 1 40 -157V-6Z')
  const jamb=new Path2D(opening)
  jamb.addPath(opening,{e:wallUnit*.12*(ca-sa)/(ca+sa),f:-rise*.24/(ca+sa)})
  c.clip(opening)
  c.fillStyle=gradient(0,-213,0,-6,'#7c2d19a6','#a4531e99','#fdc15f9c')
  c.fill(jamb,'evenodd')
  c.restore()
}
function fountain(g,q){
  const [x,y]=project(q)
  const bottom=floorPoint(q)[1]
  const {u,rise,ca,sa,s}=eye
  // The oval bowl projects to a radius of .75 on either wall, with the long axis across the corner.
  const r=Math.sqrt(.5625+.3125*s),rx=u*r,ry=rise*Math.sqrt(.875)*.5/r+6*(1-s)
  const slope=rise/u*.3125*(ca*ca-sa*sa)/(r*r)
  for(const d of [.33,.27]){
    c.save()
    diagonal([q[0]+d,q[1]-d,q[2]])
    g.crop('stoops',...carving,-99,-183,198,188)
    if(d>.27){
      c.globalAlpha*=.48
      mask(g,'carving','stoops',carving,-99,-183,198,188)
    }
    c.restore()
  }
  c.save()
  c.transform(1,slope,0,1,x,y-5*(1-s))
  ellipse(0,bottom-y-2,rx*.53,9+ry*.5,'#160b2654')
  g.crop('stoops',...basin,-rx,0,2*rx,bottom-y+8)
  const stone=gradient(-rx,0,rx,0,'#926456','#ecae76','#ffdb9a','#ffd797','#986353')
  ellipse(0,4,rx*.98,ry+4,'#835445')
  ellipse(0,0,rx*.98,ry+4,stone,'#ffe4a8',2)
  ellipse(0,-1,rx*.81,ry*.69,'#784947')
  ellipse(0,1,rx*.79,ry*.61,gradient(0,-ry,0,ry,'#302135','#346671','#75c6b8'))
  ellipse(-rx*.28,2,rx*.22,1,'#ddf3dcab')
  c.restore()
}
function frontYard(g,id,q){
  const p=g.p
  const [x,y]=project(q)
  const w=eye.u
  if(focus?.id===id&&age(g,focus)<1)glow(x,y,154,'#ffb67f8a')
  if(id===p.at)glow(x,y-7,149,'#ffe27767')
  if(id==='cart')cart(g,q)
  if(id==='stop'){
    slab(g,[q[0],q[1],-.79],1,1,null)
    cap(g,q,1.5,1.5,.59)
  }
  if(id==='rim')fountain(g,q)
  if(id==='shade'){
    const width=(.82*eye.ca+1.05*eye.sa)*w
    g.crop('props',809,0,723,353,x-width*.56,y-3,width*1.06,107)
  }
  if(id==='balcony'){
    glow(x,y-134,234,'#ffc84865')
    cap(g,q,1.5,1.5,.6)
    doorway(g,q)
    if(p.reached)arrow(g,q)
  }
  glowSurface(g,id,q)
  if(id!=='cart'&&id!=='shade')cordEnd(g,id)
}
function drawNina(g,who){
  const p=g.p,[x,y]=project(who)
  const moving=age(g,step)<1&&g.t>=step.t
  const direction=step&&moving?Math.sign(project(step.route.at(-1))[0]-project(step.route[0])[0]):p.at==='K'||p.fig?-1:1
  const h=ninaHeight(g)
  glow(x,y-h*.5,h,'#ffe6794f')
  if(!stone(g)&&age(g,step)>=1&&eye.s>.01){
    const q=cast(points(g)[p.at],p.wall)
    const [a,b]=edgeEnds(q,p.wall,castWidth(p.at,p.wall))
    shine(a,b,1)
  }
  if(p.tool)holdCord(g,x,y,h)
  else g.nina(x,y,h,direction,moving)
}
function draw(g){
  eye=lens(g)
  c.lineCap=c.lineJoin='round'
  g.cover('courtyard')
  wall(g,0);wall(g,1);ground(g)
  const p=g.p,items=Object.entries(points(g)).sort((a,b)=>depth(a[1])-depth(b[1]))
  for(const [id,q] of items)shadow(g,id,q)
  if(!high(g)||p.rosa||p.at==='J'||p.at==='K'||p.fig||g.s.stairs)windowScene(g)
  lamps(g)
  const who=travelPosition(g)
  const onWall=high(g)&&eye.s>.01&&(p.wall?who[0]===8:who[1]===0)
  if(onWall)drawNina(g,who)
  for(const [id,q] of items){
    if(high(g))landing(g,id,q)
    else frontYard(g,id,q)
  }
  if(high(g)&&g.s.stairs)returnStairs(g)
  // A dragged view can stop with Nina completely behind a ledge.
  c.save()
  if(onWall)c.globalAlpha=.3
  drawNina(g,who)
  c.restore()
  if(high(g)&&(g.keys.has('shift')||g.s.hints?.[1760]>=3))for(const [id] of entries)plaque(g,id)
  if(p.fig){
    const [u,v]=project(court.C)
    glow(u-35,v-75,158,'#f6ee6c5b')
  }
  if(!g.busy&&!inTransit(g)){
    if(p.landing)land(g)
    else if(step||fold){
      step=fold=null
      g.refresh()
    }
  }
  box(0,766,1672,175,gradient(0,766,0,941,'#190d2400','#190d24d9'))
}
function click(g,x,y){
  if(inTransit(g))return
  const p=g.p
  eye=lens(g)
  const near=q=>Math.hypot(x-q[0],y-q[1])
  if(p.tool){
    if(near(pullPoint(g,p.at))<49)cord(g,false)
    else pull(g,x>836?1:0)
    return
  }
  if(!high(g)&&(!p.under||!p.cable||p.landing)){use(g,'f');return}
  if(y<209&&(x<290||x>1382)){
    look(g,x<836?0:1)
    return
  }
  if(stone(g)&&near(pullPoint(g,p.at))<(high(g)?37:61)){cord(g,true);return}
  const options=Object.entries(points(g)).map(([id,q])=>{
    const [u,v]=project(q)
    return [id,near([u,v+(high(g)?26:0)])]
  }).sort((a,b)=>a[1]-b[1])
  const [id,d]=options[0]
  if(high(g)){
    if(p.at==='K'&&near(project([7,7,4.8]))<88)return door(g)
    if(d<88){
      if(id===p.at){if(p.edge)back(g);else cord(g,true)}
      else attempt(g,id)
      return
    }
  }else if(d<178){
    if(id===p.at&&id==='balcony')g.go('court')
    else if(id===p.at&&stone(g))cord(g,true)
    else goYard(g,id==='shade'?p.at==='balcony'?'rim':'balcony':id)
    return
  }
  orbit(g)
}
const common={mode:'echo',enter,actions,key,click,drag,draw,recovery,unsafe:g=>inTransit(g)||!stone(g)||!!g.p.tool||!!g.p.landing}
window.Sunset.scenes.yard={...common,title:'Station yard'}
window.Sunset.scenes.court={...common,title:'High court'}
})()
