;(()=>{
'use strict'
const S=window.Sunset, pi=Math.PI, tau=2*pi
const ink='#261934', iron='#172536', honey='#ffc858', gold='#9a4b21', ivory='#fff0ba', night='#211844'
const sat=x=>Math.max(0,Math.min(1,x))
const mix=(a,b,v)=>a+(b-a)*v
const smooth=t=>t*t*(3-2*t)
function rect(c,col,...box){c.fillStyle=col;c.fillRect(...box)}
function fill(c,col,d){c.fillStyle=col;c.fill(new Path2D(d))}
function line(c,col,w,d){c.strokeStyle=col;c.lineWidth=w;c.stroke(new Path2D(d))}
function dot(c,col,x,y,r,h=r){
  c.beginPath();c.ellipse(x,y,r,h,0,0,tau);c.fillStyle=col;c.fill()
}
function colors(gr,...stops){stops.forEach((color,i)=>gr.addColorStop(i/(stops.length-1),color));return gr}
function glow(c,x,y,r,color='#ffd154a0'){dot(c,colors(c.createRadialGradient(x,y,0,x,y,r),color,'#f1863900'),x,y,r)}
function cord(c,d,w=5){line(c,'#381d22',w,d);line(c,'#eeb96e',w*.42,d)}
function rod(c,d,w=10){line(c,iron,w,d);line(c,'#7f7981',w*.38,d)}
function rivet(c,x,y,r=7){
  dot(c,ink,x,y,r+2);dot(c,gold,x,y,r);dot(c,honey,x,y-r*.18,r*.8);dot(c,ivory,x-.3*r,y-.45*r,r*.29)
}
function wash(g,x,y,w,h,a=.49){
  const {c}=g
  c.save();c.globalCompositeOperation='overlay';c.globalAlpha=a
  g.crop('calce',0,0,1240,1210,x,y,w,h);c.restore()
}
function stone(g,x,y,w){
  const {c}=g
  rect(c,'#29152e9c',x+8,y+19,w+8,38)
  for(let i=0,n=Math.ceil(w/72);i<n;i++){
    const left=x+i*w/n
    g.crop('stone',662+80*(i%5),42+144*(i%4),133,60,left,y,w/n+.5,32)
    rect(c,'#64303d9a',left,y+19,w/n,13)
    rect(c,'#442539a0',left,y,2,32)
  }
  rect(c,ivory,x,y,w,4);rect(c,'#f48b44',x,y+4,w,4)
  rect(c,'#4d2035',x,y+32,w,5)
  for(let i=x+43;i<x+w-10;i+=126){
    fill(c,'#46213d',`M${i-21} ${y+37}h48l-14 53h-21Z`)
    fill(c,'#ba654b',`M${i-21} ${y+37}h33l-11 47h-12Z`)
    rivet(c,i-6,y+53,5)
  }
}
function wheel(g,x,y,angle=0,r=52,active=false){
  const {c}=g
  c.save();c.translate(x,y)
  if(active)glow(c,0,0,r*2.3,'#fffac1')
  dot(c,'#33192a7a',6,13,r+7)
  c.rotate(angle)
  g.crop('details',1136,282,606,422,-r,-r,r*3.05,r*2.07)
  c.restore()
}
function crank(g,x,y,amount,held){
  const a=3.45-.87*sat(amount)
  wheel(g,x,y,a,39,held)
  if(held)return [x+59*Math.cos(a)-7*Math.sin(a),y+59*Math.sin(a)+7*Math.cos(a)]
}
function wind(g,x,y,h,grip){
  const {c}=g,z=h/397
  const dx=(grip[0]-x)/z-36,dy=(grip[1]-y)/z+253
  c.save();c.translate(x,y);c.scale(z,z)
  dot(c,'#30152e4f',0,-1,102,14)
  c.save();c.translate(36,-253);c.rotate(Math.atan2(dy,dx)+.18)
  c.scale(Math.hypot(dx,dy)/103,1)
  g.crop('steps',1153,127,125,63,-1,-38,125,63)
  c.restore()
  c.clip(new Path2D('M-231 -418H210V-290H39V-226H210V22H-231Z'))
  g.crop('steps',887,0,441,440,-231,-418,441,440)
  c.restore()
}
function finish(g){
  const {c}=g
  const shade=colors(c.createRadialGradient(832,393,320,829,428,970),'#130e2a00','#1d0d3006','#130b2fbc')
  rect(c,shade,0,0,1672,941)
  rect(c,colors(c.createLinearGradient(0,735,0,941),'#1d103500','#130e26eb'),0,735,1672,206)
}
function dust(g){
  const {c}=g,t=g.s.reduced?0:g.t
  for(let i=0;i<74;i++){
    const x=(i*931)%1610+18*Math.sin(i*45+t*.5),y=112+((i*83+t*10)%630)
    dot(c,i%4?'#ffde8680':'#ffffe1c0',x,y,.7+i%3*.68)
  }
}
function flash(c,x,y,r){
  glow(c,x,y,r*1.5,'#fff599')
  fill(c,'#fffedf',`M${x} ${y-r}l${r*.12} ${r*.9} ${r*1.35} ${r*.1} ${-r*1.35} ${r*.1} ${-r*.12} ${r*.9} ${-r*.12} ${-r*.9} ${-r*1.35} ${-r*.1} ${r*1.35} ${-r*.1}Z`)
}
function peg(c,x,y,angle=0,k=1){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k)
  const shape='M-9 -24L-2 -24L0 -7L4 -24H11L8 24L1 26L0 17L-1 26H-10Z'
  line(c,'#573021',4,shape);fill(c,'#f3b24a',shape)
  line(c,ivory,2,'M-7 -21V23M6 -21L5 -5')
  line(c,'#8d431e',3,'M1 0L1 22');rivet(c,0,2,4)
  c.restore()
}

let motion={}
function wait(g,duration,after){
  if(g.s.reduced)return after?.()
  motion.start=g.t;motion.until=g.t+duration;motion.after=after
}
function progress(g){
  return g.s.reduced||!motion.until?1:sat((g.t-motion.start)/(motion.until-motion.start))
}
function advance(g){
  if(!motion.until||g.busy||progress(g)<1)return
  const next=motion.after||motion.queued
  motion.after=motion.queued=motion.route=motion.until=null
  if(next){next();g.refresh();g.save()}
}
function ease(g,k,to,speed=7){
  const old=motion[k]??to
  return motion[k]=g.s.reduced||Math.abs(old-to)<.002?to:mix(old,to,1-Math.exp(-speed*g.dt))
}
function walk(g,place,route=[],after){
  g.p.place=place;g.p.tool=''
  if(route.length<2)return
  if(motion.approach&&route[0]===shutter){
    route=[[mix(shutter[0],haul,motion.approach),shutter[1]],...route.slice(1)]
    motion.approach=0
  }
  g.sound.step(true)
  if(g.s.reduced)return after?.()
  const distance=route.slice(1).map(([x,y],i)=>Math.hypot(x-route[i][0],y-route[i][1]))
  const total=distance.reduce((a,b)=>a+b,0)
  motion.route={path:route,distance,total}
  wait(g,Math.min(1.6,total/560),after)
}
function roofStep(g,x,y,next,dir,t,h){
  const {c}=g,down=next>y,stride=t>.2&&t<.8
  const [frame,foot,sole]=down?(stride?[0,250,415]:[2,192,411]):(stride?[0,222,427]:[1,223,404])
  const floor=mix(y,next,down?t*t:1-(1-t)**2)
  c.save();c.translate(x,floor);c.scale(dir*h/397,h/397)
  g.crop('climb',443*frame,down?445:0,442,440,-foot,-sole,442,440)
  c.restore()
}
function walker(g,at,h=162,dir=1,towel=false,grip){
  let [x,y]=at,walking=false
  if(motion.route){
    const {path,distance,total}=motion.route
    ;[x,y]=path.at(-1)
    let d=total*progress(g)
    for(let i=0;i<distance.length;i++){
      if(d<distance[i]){
        const [a,b]=path[i],[u,v]=path[i+1]
        x=mix(a,u,d/distance[i]);y=mix(b,v,d/distance[i])
        dir=Math.sign(u-a)||dir
        if(g.s.scene==='store'&&b!==v)return roofStep(g,x,b,v,dir,d/distance[i],h)
        walking=true;break
      }
      d-=distance[i]
    }
  }
  const pull=g.p.tool==='loop'
  if(grip)wind(g,x,y,h,grip)
  else if(pull){
    const z=h/397
    g.crop('steps',887,0,441,440,x-231*z,y-418*z,441*z,440*z)
  }else g.nina(x,y,h,dir,walking)
  if(towel){
    const {c}=g
    c.save();c.translate(x+(pull?-10:dir*14),y-(pull?78:68));c.rotate(-dir*.19)
    fill(c,'#fbe8b6','M-13 2L3 -6L26 27L17 30L20 42L-20 39Z')
    line(c,'#ca3b25',5,'M-17 32L14 35L13 25L20 24M-16 23L6 26')
    c.restore()
  }
}
function use(scene,g,key){
  const action=scene.actions(g).find(a=>a[0]===key)
  if(!action)return false
  action[2]();return true
}
function tools(g,axis,negative,positive,stop,move){
  const drop=()=>{g.p.tool=''}
  return [[axis?'arrowdown':'arrowleft',negative,()=>move(-1)],
    [axis?'arrowup':'arrowright',positive,()=>move(1)],['f',stop,drop],['esc','Step away',drop]]
}
function drag(g,dx,dy){
  if(!g.p.tool)return
  const vertical=g.p.tool==='rope'
  motion.drag=(motion.drag||0)+(vertical?-dy:dx)
  if(Math.abs(motion.drag)<47)return
  const positive=motion.drag>0
  motion.drag=0
  use(this,g,vertical?(positive?'arrowup':'arrowdown'):(positive?'arrowright':'arrowleft'))
  g.refresh();g.save()
}
function signal(g,bruno){
  const {s}=g
  if(!s.signalFlash){
    g.sound.note(6,0,.37)
    g.say([...(bruno?[bruno]:[]),1177],()=>{s.signalFlash=true;g.goal(1178,1773)})
  }else if(bruno)g.say([bruno])
}
const spots={laundry:[248,603],crank:[767,705],hatch:[1464,393]}
const railing=[[424,603],[697,574],[1055,393]]
function railPoint(p){return p.rail===2?[1094,393]:[652,574]}
function route(g,from,to,...via){walk(g,to,[spots[from],...via,spots[to]])}
function aim(g){
  const {p,s}=g
  if(s.mirror)g.goal('')
  else if(s.hatch)g.goal(s.signalFlash?1178:1168,s.signalFlash?1773:undefined)
  else g.goal(1139,p.place==='rail'||p.place==='hatch'?1769:1765)
}
function moveRail(g,n){
  const {p,s}=g
  if(n===p.rail)return
  motion.fromRail=p.rail
  p.rail=n;s.sunFruit=n===2
  wait(g,.62)
  g.sound.spot(12.84,.43,.56,n===2?.82:1.1)
  if(p.place==='rail'&&n===2&&p.towel==='low'&&!p.forgot){
    p.forgot=true;g.say([1154])
  }
}
function cloth(g,where){
  const {p}=g
  p.towel=where;g.sound.spot(15.31,.24,.5)
  if(where==='hand')g.note(1649)
  if(where==='high')g.note(1650)
  if(where==='hand'&&p.place==='laundry'&&!p.early&&!g.s.hatch){
    p.early=true;g.say([2002])
  }
}
function ironSteps(g,down){
  const {s}=g
  s.inside=!down
  walk(g,down?'bruno':'hatch')
  g.music(down&&s.concert?'concert':'echo')
  g.sound.step(false);aim(g)
}
function backstageActions(g){
  const {s,p}=g
  const hold=tool=>()=>{motion.drag=0;p.tool=tool}
  const low=p.towel==='low',high=p.towel==='high'
  const recall=n=>['1',1169,()=>moveRail(g,n)]
  const step=(from,...via)=>()=>{walk(g,'rail',[spots[from],...via,railPoint(p)]);aim(g)}
  if(p.tool==='crank')return tools(g,false,'Wind in','Wind out','Let go',d=>moveRail(g,d>0?1:0))
  if(p.tool==='loop')return tools(g,false,'Toward the crank','Toward the hatch','Stop',d=>moveRail(g,d>0?2:1))
  if(p.tool==='opening')return [['f','Step back',()=>{p.tool=''}],['esc','Back to the laundry',()=>{p.tool=''}]]
  switch(p.place){
    case 'laundry':return [
      ...(s.hatch?[['f',1179,()=>route(g,'laundry','hatch',[514,603],[695,705],[947,705],[1394,393])]]:
        low?[['f',1134,()=>{
          motion.lift=g.t
          if(!p.lifted){p.lifted=true;g.say([1136])}
        }]]:[]),
      ['1',1137,()=>{p.tool='opening';motion.peek=g.t}],
      ...(!high?[[low?'2':s.hatch?'2':'f',low?1140:1142,()=>cloth(g,low?'hand':'low')]]:[]),
      ...(s.hatch||low&&p.rail===0?[['arrowright',1145,()=>route(g,'laundry','crank',[514,603],[695,705])]]:[]),
      ['esc','High court',()=>g.go('court')]
    ]
    case 'crank':return [
      ['f',1146,hold('crank')],
      ...(p.rail===1?[['arrowup',1149,step('crank',[789,574])]]:p.rail===2?[recall(1)]:[]),
      ...(s.hatch||low&&p.rail===0?[['arrowleft','Back to the laundry',()=>route(g,'crank','laundry',[695,705],[514,603])]]:[]),
      ...(s.hatch?[['arrowright',1179,()=>route(g,'crank','hatch',[947,705],[1394,393])]]:[])
    ]
    case 'rail':{
      const near=p.rail===1
      const grab=near?low:high
      const reach=grab||p.towel==='hand'
      return [
        ...(reach?[['f',grab?1140:near?1142:1155,()=>cloth(g,grab?'hand':near?'low':'high')]]:[]),
        [reach?'1':'f',1151,hold('loop')],
        ...(near?[['arrowdown','Step down to the crank',()=>{
          walk(g,'crank',[railPoint(p),[789,574],spots.crank]);aim(g)
        }]]:high?[['arrowright',1156,()=>walk(g,'hatch',[railPoint(p),spots.hatch])]]:[])
      ]
    }
    case 'hatch':{
      const back=['arrowleft','Back onto the rail',step('hatch')]
      if(!s.hatch)return [['f',1161,()=>{
        s.hatch=true;g.note(1651);aim(g);g.sound.spot(12.84,.44,.53)
        g.say([1162,1163,1164,1166])
      }],back]
      return [['f',1168,()=>g.go('store')],['arrowdown',1167,()=>ironSteps(g,true)],
        ...(p.rail!==2?[recall(2)]:high?[back]:[]),
        ['esc','Down to the laundry',()=>route(g,'hatch','laundry',[1394,393],[947,705],[695,705],[514,603])]]
    }
    case 'bruno':return [
      ...(!s.crate&&(s.sunFruit||!p.shade)?[['f',1172,()=>{
        if(s.sunFruit)s.crate=true
        else p.shade=true
        signal(g,s.sunFruit?1174:1175)
      }]]:[]),
      ['1',1181,()=>{motion.look=g.t;signal(g)}],
      ['arrowup',1179,()=>ironSteps(g,false)],['esc','Laundry Lane',()=>g.go('wall')]
    ]
  }
}
const laundryStart={place:'laundry',towel:'low',rail:0}
const storeStart={place:'near',open:false,high:false,up:false,door:false}
function puzzle(actions,start){
  const keys=Object.keys(start)
  const done=g=>start===laundryStart?g.s.hatch:g.p.ladder
  function restore(g,state){
    motion={peek:g.t,look:-10}
    Object.assign(g.p,state,{tool:'',undo:null})
    if(start===laundryStart){g.s.sunFruit=g.p.rail===2;aim(g)}
    else check(g)
    g.resume()
  }
  return {
    advance,
    actions(g){
      if(motion.after||motion.queued)return []
      return actions(g).map(([k,label,act])=>{
        const perform=()=>{
          if(done(g))return act()
          const before=Object.fromEntries(keys.map(key=>[key,g.p[key]])),room=g.p
          act()
          if(g.p===room&&!done(g)&&keys.some(key=>before[key]!==room[key]))room.undo=before
        }
        return [k,label,()=>{
          if(motion.until)motion.queued=perform
          else perform()
        }]
      })
    },
    recovery(g){
      if(done(g))return []
      const options=[]
      if(g.p.undo)options.push(['u','Undo last move',()=>restore(g,g.p.undo)])
      options.push(['r','Start this puzzle over',()=>g.panel(1920,[
        ['1','Start over',()=>restore(g,start)],['esc','Keep going',g.resume]
      ])])
      return options
    }
  }
}
S.scenes.backstage={
  mode:'echo',title:'The laundry',unsafe:g=>!!motion.until||!!g.p.tool||g.p.place!=='laundry',
  enter(g){
    const {p,s}=g
    motion={}
    motion.peek=g.t;motion.look=-10
    p.towel??='low';p.rail??=0
    if(g.from!=='backstage'||!p.place){
      p.place=s.toHatch?'hatch':s.hatch&&!s.inside?'bruno':'laundry'
      delete s.toHatch
      p.tool=''
    }
    s.inside=p.place!=='bruno'
    if(!s.inside&&s.concert)g.music('concert')
    aim(g)
  },
  ...puzzle(backstageActions,laundryStart),drag,
  click(g,x,y){
    const {p}=g
    const hit=k=>use(this,g,k)
    switch(p.tool){
      case 'opening':return hit('f')
      case 'crank':return hit(x>882?'arrowright':'arrowleft')
      case 'loop':return hit(x>railing[p.rail][0]?'arrowright':'arrowleft')
    }
    switch(p.place){
      case 'laundry':
        if(y<409&&x<650)return hit('1')
        if(x>1300&&g.s.hatch)return hit('f')
        if(y<574&&x>310&&x<628)return hit(p.towel==='hand'&&!g.s.hatch?'f':y<493||g.s.hatch?'2':'f')
        return hit(x<190?'esc':'arrowright')
      case 'crank':
        if(x>1040)return hit('arrowright')
        if(x>798&&y>493)return hit('f')
        if(x<510)return hit('arrowleft')
        return hit(p.rail===2?'1':'arrowup')
      case 'rail':
        if(p.rail===1&&y>586)return hit('arrowdown')
        if(p.rail===2&&x>1149&&y>347)return hit('arrowright')
        if(p.rail===1&&x<625||p.rail===2&&x>1116)return hit('f')
        return hit('1')||hit('f')
      case 'hatch':
        if(x<1300&&y>460)return hit('esc')
        if(x<1320)return hit('arrowleft')||hit('1')
        return hit(y>419?'arrowdown':'f')
      case 'bruno':return hit(x<150?'esc':x<780?y<400?'1':'arrowup':'f')
    }
  },
  draw(g){
    const {p,c}=g
    c.lineJoin=c.lineCap='round'
    if(p.place==='bruno'||p.tool==='opening'||[1162,1163,1164,1166].includes(g.current))outside(g)
    else laundry(g)
    finish(g)
    this.advance(g)
  }
}
function arch(g,x,y,w,h,draw){
  const {c}=g
  c.save();c.translate(x,y);c.scale(w/300,h/400)
  const d='M0 401V137C0 -40 300 -49 300 137V401Z'
  line(c,'#28112ff0',40,d);line(c,'#b76d54',28,d)
  line(c,'#ebba77',20,d);line(c,'#672d3f',11,d)
  for(let i=0;i<=14;i++){
    const a=i*pi/14
    line(c,'#7e3d35',2,`M${150-144*Math.cos(a)} ${137-127*Math.sin(a)}l${-24*Math.cos(a)} ${-22*Math.sin(a)}`)
  }
  c.clip(new Path2D(d));rect(c,ink,0,0,301,402)
  c.scale(300/w,400/h)
  draw(c)
  rect(c,colors(c.createLinearGradient(0,0,0,h),'#4813320e','#35113023','#35113081'),0,0,w,h)
  c.restore()
}
function balcony(c,x,y,n){
  rod(c,`M${x} ${y}v-66h${n*39}v66Z`,7)
  for(let i=0;i<=n;i++){
    const a=x+39*i
    rod(c,`M${a} ${y}v-69`,5)
    if(i<n){
      line(c,iron,4,`M${a} ${y-62}q39 27 0 58M${a+39} ${y-62}q-39 27 0 58`)
      rivet(c,a+19,y-34,4)
    }
    if(!i||i===n)rivet(c,a,y-70,7)
  }
}
function flights(c,x,y,a,b,n){
  const w=(a-x)/n,h=(y-b)/n
  rod(c,`M${x} ${y+14}L${a} ${b+14}M${x} ${y-65}L${a} ${b-65}`,9)
  for(let i=0;i<=n;i++){
    const u=x+i*w,v=y-i*h
    if(i%2===0||i===n){rod(c,`M${u} ${v+16}v-81`,6);rivet(c,u,v-65,5)}
    if(i<n){
      rect(c,iron,u-3,v-h,w+6,10)
      rect(c,'#f2b676',u-3,v-h,w+6,3)
    }
  }
}
function towel(g,high,lift){
  const {p,c,s}=g,x=high?1148:320,y=high?226:433,w=high?205:287
  const up=high?p.towel==='high':p.towel==='low'
  c.save();c.translate(x,y);c.scale(w/287,1)
  cord(c,'M-43 -2Q144 10 332 -5')
  rivet(c,-42,-2);rivet(c,332,-5)
  if(up){
    const sway=s.reduced?0:Math.cos(g.t*2.4)*3
    const hem=121+sway-57*lift
    c.save()
    const d=`M5 1Q137 11 283 0L303 ${hem}Q233 132 162 127q-6 -13 -9 0h-7q-4 -13 -9 0h-7q-4 -13 -9 0h-7q-4 -13 -9 0h-7q-4 -13 -9 0Q35 123 -6 ${112+sway}Z`
    c.shadowBlur=9;c.shadowColor='#261234a6';c.shadowOffsetX=8;c.shadowOffsetY=12
    fill(c,ivory,d);c.shadowColor='transparent';c.clip(new Path2D(d))
    for(let i=0;i<9;i++){
      const a=6+i*33
      fill(c,i%2?'#d53528':'#fcecca',`M${a-9} -3h16l${(i-3)*5} 136h-20Z`)
    }
    for(let i=0;i<4;i++){
      const a=lift*39
      line(c,i<2?'#bf2425':'#195681',i%2?3:6,`M-8 ${13+i*7}Q129 ${21+i*7} 291 ${11+i*7}M-8 ${107-i*7}Q170 ${137-i*7} 315 ${hem-13-i*7-a*.42}`)
    }
    fill(c,'#fff2c24c','M15 0Q9 62 92 133L48 131ZM248 0Q174 60 120 74L195 12Z')
    fill(c,'#72274947','M13 -12Q41 63 143 25Q47 76 13 -12M274 0Q208 94 87 80Q224 114 274 0')
    wash(g,-5,-4,320,146,.36)
    c.restore()
  }
  peg(c,19,0,-.14);peg(c,269,-1,.13)
  c.restore()
}
function shadow(c,x,y,X,Y,striped){
  c.save();c.translate(x,y);c.transform(1,(Y-y)/(X-x),0,1,0,0)
  const w=X-x
  const d=striped?`M0 0H${w}v31Q${w*.5} 69 0 39Z`:`M0 0h${w}v33H0Z`
  fill(c,'#211643ca',d);line(c,'#160d35',4,`M0 1H${w}`)
  if(striped){
    for(let i=0;i<6;i++){
      const a=w*(i+.18)/6
      line(c,'#6b69a9',w*.048,`M${a} 4v${31+12*Math.sin(i*.6)}`)
    }
  }
  line(c,'#a1e6ff',3,`M0 -1H${w}`)
  c.restore()
}
function cat(c,x,y,k=1){
  c.save();c.translate(x,y);c.scale(k,k)
  const silhouette='M-30 -13Q-48 -64 -12 -64L-17 -89L1 -81L16 -95L21 -67Q18 -53 10 -52L17 -19L4 -14L-5 -36L-14 -14Z'
  line(c,'#49202b',5,silhouette);fill(c,'#d37328',silhouette)
  line(c,'#ffce6e',4,'M-31 -39Q-34 -57 -12 -61L-14 -84L-1 -79')
  line(c,'#422132',6,'M-34 -43L-23 -46M-31 -34L-24 -37M-33 -24L-20 -29')
  dot(c,ivory,10,-69,5);dot(c,ink,11,-69,3)
  c.save();c.translate(-26,-26);c.rotate(-.21)
  const d='M0 0Q-37 6 -37 -29Q-36 -53 -52 -47'
  line(c,'#52202b',12,d);line(c,'#f7932b',7,d);c.restore()
  for(const u of [-19,12])rivet(c,u,-9,10)
  rivet(c,-26,-27,6)
  c.restore()
}
function track(g,x,y){
  const {c,p}=g
  const r=p.rail
  const d='M264 347H425L697 318L1055 137H1190'
  rod(c,d,13);line(c,'#ffbe71',2,d)
  cord(c,'M267 362H425L697 333L1055 152H1194L907 591L876 601')
  for(const [a,b] of [[267,347],[425,347],[697,318],[1055,137],[1194,136],[907,591]])rivet(c,a,b,11)
  const top=y-256
  c.save();c.translate(x,top)
  rod(c,'M-92 0H92',21);line(c,honey,6,'M-92 -6H92')
  cat(c,-42,-9,.86)
  for(const a of [-84,84])rivet(c,a,0,11)
  if(p.tool==='loop')glow(c,40,165,72,'#ffea83ef')
  const tilt=g.s.reduced?0:Math.sin(g.t*2.6)*3
  const loop=`M45 1L${45+tilt} 129c-38 55 -14 69 1 69s34 -18 -1 -69`
  cord(c,loop,10);rivet(c,45+tilt,129,7);rivet(c,45,0,9)
  c.restore()
  shadow(c,x-93,y,x+93,y,false)
  const chalk='#fff1c6d9'
  line(c,chalk,4,'M786 290L783 337M792 298L791 331M789 547L789 595M800 568L779 575')
  if(r===1)flights(c,739,705,791,574,6)
}
function laundry(g){
  const {c,p,s}=g,t=s.reduced?0:g.t
  const pos=motion.until&&!motion.route?mix(motion.fromRail,p.rail,smooth(progress(g))):p.rail
  const i=pos<1?0:1
  const [x,y]=railing[i].map((a,j)=>mix(a,railing[i+1][j],pos-i))
  const dt=g.t-(motion.lift??-20)
  const lift=p.towel!=='low'?0:s.reduced?+(g.current===1136||dt<.85):Math.sin(Math.min(2,dt*1.23)*pi)**2
  rect(c,night,0,0,1672,941)
  g.crop('wall',319,240,842,487,20,0,1660,943)
  rect(c,'#4220508c',0,0,1672,941)
  fill(c,'#311c50af','M0 380L455 70L753 0H1710V356L0 908Z')
  fill(c,'#ffc36670','M38 0H620L1176 794L405 934Z')
  fill(c,'#fff5b62d','M439 0H511L980 791Z')
  fill(c,'#25143c83','M1300 0L1672 0V941H1032L1262 401Z')
  wash(g,0,0,1672,941,.34)
  arch(g,52,-57,457,438,()=>{
    g.crop('wall',0,40,1054,811,0,0,481,451)
    g.crop('props',877,27,794,413,114,168,282,146)
    glow(c,175,211,223,'#ffd57499')
    if(p.towel==='low')shadow(c,209,362-lift*35,386,391,true)
  })
  stone(g,18,375,512)
  balcony(c,32,371,8)
  c.save();c.translate(421,379);c.rotate(-lift*.14);c.scale(-1,1)
  if(p.lifted)g.crop('props',1200,510,270,328,-52,-136+lift*12,115,137)
  c.restore()

  arch(g,1378,117,218,276,()=>{
    if(s.hatch){
      g.crop('lens',1,47,1488,722,-123,-28,598,303)
      flash(c,91,85,14+Math.sin(t)*5)
    }else{
      for(let i=0;i<6;i++){
        rect(c,i%2?'#305061':'#305a5f',i*37,0,36,283)
        rect(c,'#afd5b540',i*37,0,2,283)
      }
      line(c,'#203238',21,'M0 82H220M0 226H220M14 87L206 217')
      line(c,'#8a9c77',4,'M0 78H220M0 222H220')
      rivet(c,50,165,15);line(c,honey,6,'M50 165q-21 29 1 33t-1 -33')
      wash(g,0,0,226,290)
    }
  })
  if(s.hatch){
    flights(c,947,705,1394,393,13)
    flights(c,514,603,695,705,6)
    rod(c,'M292 603H514L694 705');balcony(c,321,603,5)
  }
  fill(c,'#291c49b2','M0 609H323L178 942H0ZM687 711H945L805 942H547ZM1351 405H1672V942H1090Z')
  stone(g,-2,603,333);stone(g,691,705,259);stone(g,1349,393,340)
  if(p.towel==='low')shadow(c,517,603-lift*33,695,705,true)
  if(p.towel==='high')shadow(c,1148,393,1352,393,true)
  towel(g,false,lift);towel(g,true,0)
  if(lift){
    const y=438-lift*23
    fill(c,ivory,`M338 454L360 ${y}L419 462Z`)
    line(c,'#b93727',5,`M345 450L360 ${y+4}L403 454`)
    line(c,'#211d2a',13,`M401 338q-36 7 -41 ${12+66*lift}`)
  }
  track(g,x,y)
  const grip=crank(g,875,601,pos,p.tool==='crank')
  if(s.hatch){
    if(p.rail!==2){cord(c,'M1300 119V294',6);rivet(c,1300,294,10)}
    if(p.rail===2){cord(c,'M966 483V641',6);rivet(c,966,641,10)}
  }
  dust(g)
  const near=p.tool==='loop'?.32:pos<=1?0:pos-1
  walker(g,p.place==='rail'?[x-45+near*84,y]:spots[p.place],162,p.place==='rail'&&p.rail===1?-1:1,p.towel==='hand',grip)
  g.crop('bloom',620,0,615,620,1372,-194,446,428)
  g.crop('lemon',35,7,431,488,-118,453,302,335)
  g.crop('bloom',0,680,589,512,1347,694,403,329)
}
function peach(c,x,y,r,shaded){
  const palette=shaded?['#eed978','#ce8233','#b24723','#7b283b','#482238']:[ivory,'#ffbf52','#ff8730','#dd3921','#8c2131']
  const shade=colors(c.createRadialGradient(x-r*.4,y-r*.45,1,x,y,r),...palette)
  dot(c,shade,x,y,r,r*.96)
  line(c,'#98303497',r*.1,`M${x} ${y-r*.74}q${r*.33} ${r} 0 ${r*1.55}`)
  dot(c,'#48651c',x+r*.4,y-r*.84,.45*r,.17*r)
}
function crate(g,x,y,k=1){
  const {c}=g
  const shaded=!g.s.sunFruit||g.s.crate
  c.save();c.translate(x,y);c.scale(k,k)
  dot(c,'#3411296e',121,66,146,19)
  rect(c,'#682834',2,-30,218,94)
  for(let j=0;j<3;j++)for(let i=0;i<6+j;i++){
    const h=22*Math.sin(i*pi/(5+j))
    peach(c,39+28*i-11*j,j*21-22-h,17,shaded)
  }
  for(const v of [1,36]){
    rect(c,'#6b2e23',0,v,224,34);rect(c,'#df8534',0,v,224,29)
    rect(c,'#ffc975',0,v,224,4)
    for(const u of [10,213])rivet(c,u,v+12,3)
  }
  wash(g,0,1,224,66,.57)
  if(shaded)rect(c,'#30113969',0,0,224,70)
  c.restore()
}
function awning(g,x,y,w,tint,depth){
  const {c}=g
  c.save();c.translate(x,y);c.scale(w/300,1)
  const length=49+depth
  for(let i=0;i<9;i++){
    const a=i*33
    const path=`M${a} 0h34l40 ${length}v18q-17 24 -34 0v-18Z`
    fill(c,i%2?'#ffedc7':tint,path)
    line(c,'#ffe497a5',2,path)
  }
  fill(c,'#6d1a2f44',`M40 ${length}H338v21H40Z`)
  rod(c,'M-10 0H305');rivet(c,-7,0,12)
  c.restore()
}
function square(g){
  const {c,s}=g
  arch(g,394,464,304,324,()=>{
    g.crop('piazza',463,98,1136,832,0,6,346,322)
    rect(c,'#35184252',0,0,317,328)
    if(s.cinema){
      rect(c,ink,65,75,164,94)
      rect(c,'#ffe4a8',71,81,152,82)
      const sway=s.reduced?0:Math.sin(g.t*3.3)*4
      dot(c,'#76422b',132,105+sway,11)
      fill(c,'#fffde6',`M124 ${113+sway}l-15 44 48 -3 -19 -42Z`)
      line(c,ivory,6,'M118 93L99 133L120 124')
      dot(c,ink,169,107,11)
      line(c,ink,13,'M169 117L176 143')
      line(c,ink,5,'M153 102H183M173 139L164 157M173 139L184 155M169 123L148 128')
      rect(c,ink,160,88,17,16)
    }else{
      for(let i=0;i<4;i++){
        line(c,'#4d2f3f',7,`M${66+i*15} 202l18 -63M${77+i*15} 202l-2 -67`)
        line(c,'#f49b36',4,`M${79+i*15} 152l5 -21`)
      }
    }
    if(!s.concert){
      rect(c,'#2d192b',97,216,113,71)
      rect(c,'#9f5435',103,220,100,45)
      for(let i=0;i<13;i++)rect(c,ivory,99+i*8,248,7,12)
      line(c,'#331527',8,'M97 216l76 -34')
    }
    for(let i=0;i<3;i++){
      if(!s.concert&&i===1)continue
      const x=69+i*85
      c.save();c.translate(x,291)
      if(i===2)c.scale(-1,1)
      if(s.concert){
        if(!s.reduced)c.rotate(Math.sin(g.t*4+i)*.05)
        g.crop('bandmates',716*i,0,716,732,-54,-105,107,108)
      }else{
        if(!s.reduced)c.rotate(.18+Math.sin(g.t*2+i)*.09)
        dot(c,'#db9251',4,-79,12)
        dot(c,ink,3,-86,16,6)
        line(c,ink,19,'M4 -66L1 -34')
        line(c,iron,10,'M-9 -3L0 -34L18 -3M4 -64L14 -51L27 -54')
      }
      c.restore()
    }
  })
}
function outside(g){
  const {c,s,p}=g,t=s.reduced?0:g.t
  const looking=p.tool==='opening',up=p.place!=='bruno'
  g.crop('wall',219,16,1450,912,0,0,1673,941)
  arch(g,-157,68,508,581,()=>{
    g.crop('lens',335,0,807,935,0,0,578,588)
  })
  stone(g,-8,648,387)
  rect(c,'#ec4f1b22',0,0,1672,941)
  g.crop('bloom',0,0,606,588,241,-217,490,510)
  g.crop('pavers',0,0,1240,386,0,787,1672,236)
  dot(c,'#62223d68',231,796,74,11)
  g.crop('lemon',519,0,493,506,103,545,247,254)
  awning(g,690,75,307,'#bc3128',10*(s.red??8))
  awning(g,1224,67,299,'#145a50',14*(3+(s.green??1)))
  arch(g,447,126,204,266,()=>{
    g.crop('booth',421,32,782,450,-4,-4,230,280)
    if(s.hatch)flash(c,73,77,17+8*Math.sin(t*3))
  })
  if(up&&!looking)g.nina(569,391,196)
  balcony(c,400,394,8);stone(g,377,394,349)
  square(g)
  if(s.hatch)flights(c,87,786,468,394,15)
  const gust=looking?(s.reduced?1:smooth(sat((t-motion.peek)*1.6))):0
  const left=s.sunFruit?1482+gust*10:806+gust*34
  cord(c,'M730 451L1142 279H1507')
  wheel(g,748,451,1.28+gust*.37,53)
  rod(c,'M710 263H1558',14)
  const rack=left+27
  cat(c,rack,258,.91)
  for(let i=0;i<11;i++){
    const w=(1551-left)/11, u=left+i*w
    const h=s.sunFruit?16:99
    fill(c,i%2?'#ffebc3':'#be2925',`M${u} 269h${w+1}l${h*.37} ${h}v13q${-w*.5} 23 ${-w} 0v-13Z`)
  }
  line(c,ivory,5,'M867 234V312M855 242L875 242')
  cord(c,`M${rack+32} 265v143q-30 44 0 46q29 -2 0 -46`,10)
  if(!s.sunFruit)fill(c,'#31205772','M855 382H1600L1490 818H699Z')
  rect(c,'#4c2634',1177,590,389,199)
  for(const x of [1173,1518]){rect(c,'#7e3521',x,594,52,197);rect(c,'#c3612d',x,594,15,197)}
  rect(c,'#5c2327',1141,567,441,64);rect(c,'#c0692d',1141,579,441,43);rect(c,'#ffcd72',1141,567,441,12)
  wash(g,1141,575,439,46)
  if(s.crate)crate(g,1249,698,1.08)
  else crate(g,1237,493,1.08)
  if(s.sunFruit&&!s.crate)glow(c,1335,456,149,'#fff27c77')
  dot(c,'#62223d68',1032,783,129,19)
  g.crop('vendors',0,0,511,1024,907,336,232,462)
  if(!up)g.nina(812,788,273)
  if(s.hatch&&(g.current===1177||g.t-motion.look<3)){
    flash(c,168,143,33+13*Math.sin(t*4))
    line(c,'#fffbb991',7,'M168 143L519 203')
    flash(c,519,203,56+9*Math.sin(t*4))
  }
  if(looking){
    const vignette=colors(c.createRadialGradient(880,400,477,880,400,822),'#21143000','#27103069','#180d25')
    rect(c,vignette,0,0,1672,941)
  }
  g.crop('lemon',0,0,477,530,-173,525,302,326)
  dust(g)
}
const shore=[330,680],shutter=[1349,680],haul=1513
const houseSteps=[]
for(let i=0;i<=9;i++)houseSteps.push([425+i*45,680-i*41])
for(let i=8;i>=0;i--)houseSteps.push([1235-i*45,680-i*41])
const treads=houseSteps.map(([x,y])=>[x+(x<=830?-22.5:22.5),y])
treads.splice(10,0,[852.5,311])
const stairs=treads[14]
const firstSteps=[shutter,...treads.slice(14).reverse()]
const overRoof=[...treads.slice(0,15).reverse(),shore]
const lit=p=>p.open&&p.high&&p.up&&p.door
function check(g){
  const {p}=g
  if(p.ladder)return
  g.goal(lit(p)?'Reach the mirror':1178,lit(p)?undefined:1773)
  if(lit(p)&&!p.called){
    p.called=true
    g.say([1200])
  }
}
function crossing(g){
  const {p}=g
  if(!lit(p)||p.ladder)return walk(g,'near',overRoof)
  // A reload during the crossing must still let Nina trigger the ladder.
  walk(g,'steps',overRoof,()=>{
    p.place='near';p.ladder=true
    g.note(1652);g.sound.spot(12.83,.51,.6)
    wait(g,.4,()=>g.goal(1204))
    g.say([1203])
  })
}
function atMirror(g){
  g.goal(S.act>2?'':'End of Act II · Progress saved')
}
function climb(g){
  const {s}=g
  walk(g,'mirror')
  g.sound.spot(15.31,.24,.5)
  g.say([1206],()=>{
    s.mirror=true;atMirror(g);g.save()
    if(S.act>2)g.go('gallery')
  })
}
function storeActions(g){
  const {p}=g
  const tool=name=>()=>{motion.drag=0;p.tool=name}
  if(p.tool==='shutter')return tools(g,false,'Close','Open','Let go',d=>{
    if(p.open===(d>0))return
    p.open=d>0;g.sound.spot(12.85,.32,.47);check(g)
  })
  if(p.tool==='rope')return tools(g,true,'Lay it down','Fold the street away','Tie off',d=>{
    if(p.high===(d>0))return
    p.high=d>0;g.sound.spot(12.81,.52,.6,.86)
    if(p.high&&!p.up&&!p.stranded){p.stranded=true;g.say([1192])}
    check(g)
  })
  const roof=()=>{p.up=!p.up;g.sound.spot(12.88,.54,.45,.8);check(g)}
  switch(p.place){
    case 'near':return [
      ...(p.ladder?[['f',1204,()=>climb(g)]]:[]),
      ...(!p.high?[['f',1185,()=>walk(g,'far',[shore,shutter])]]:[]),
      ...(p.up?[[p.high&&!p.ladder?'f':'arrowup',1196,()=>walk(g,'steps',overRoof.slice().reverse())]]:[]),
      ['esc','Back through the hatch',()=>{g.s.toHatch=true;g.go('backstage')}]
    ]
    case 'far':return [
      ...(!p.ladder?[['f',1186,tool('shutter')],['1',1189,tool('rope')],['2',p.up?1194:1193,roof]]:[]),
      ...(p.up?[[p.ladder?'f':'arrowup',1196,()=>walk(g,'steps',firstSteps)]]:[]),
      ...(!p.high?[['arrowleft','Back across the street',()=>walk(g,'near',[shutter,shore])]]:[])
    ]
    case 'steps':return [
      ...(!p.ladder?[['f',p.door?1198:1197,()=>{
        if(p.high&&!p.door){
          g.sound.spot(15.31,.13,.42,.64)
          g.say([2003])
          return
        }
        p.door=!p.door;g.sound.spot(15.31,.24,.55);check(g)
      }]]:[]),
      [p.ladder?'f':'arrowleft',1201,()=>crossing(g)],
      ['arrowdown','Step down to the crank',()=>walk(g,'far',firstSteps.slice().reverse())]
    ]
    case 'mirror':return S.act>2?[['f',1204,()=>g.go('gallery')]]:
      [['f','Return to title',()=>g.title()],['esc','Back to the scenery store',()=>{walk(g,'near');g.goal(1204)}]]
  }
}
S.scenes.store={
  mode:'nocturne',title:'Scenery store',unsafe:g=>!!motion.until||g.p.place!=='near'||!!g.p.tool,
  enter(g){
    motion={}
    const {p,s}=g
    g.art('climb')
    p.place??='near'
    p.open??=false;p.high??=false;p.up??=false;p.door??=false
    if(g.from!=='store'){p.place='near';p.tool=''}
    if(p.place==='mirror'&&s.mirror)atMirror(g)
    else if(p.ladder)g.goal(1204)
    else{
      check(g)
      signal(g)
    }
  },
  ...puzzle(storeActions,storeStart),drag,
  click(g,x,y){
    const {p}=g
    const hit=k=>use(this,g,k)
    if(p.tool==='rope')return hit(y<475?'arrowup':'arrowdown')
    if(p.tool==='shutter')return hit(x<1447?'arrowleft':'arrowright')
    if(p.place==='near'){
      if(x<126)return hit('esc')
      if(p.ladder&&x<453)return hit('f')
      if(p.up&&y<601)return hit('arrowup')||hit('f')
      if(!p.high)return hit('f')
    }
    if(p.place==='far'){
      if(p.ladder)return hit('f')
      if(x>1543||y<134)return hit('1')
      if(x>=1360)return hit('f')
      if(x>=1227)return hit('2')
      if(y>611)return hit('arrowleft')
      if(!p.up)return hit('2')
      return hit('arrowup')
    }
    if(p.place==='steps'){
      if(x>1170)return hit('arrowdown')
      if(x>772&&y>373&&!p.ladder)return hit('f')
      return hit('arrowleft')||hit('f')
    }
    if(p.place==='mirror')hit('f')
  },
  draw(g){
    g.c.lineCap=g.c.lineJoin='round'
    if(g.p.place==='mirror')grip(g)
    else scenery(g)
    finish(g)
    this.advance(g)
  }
}
function curtain(g,x,side){
  const {c}=g
  c.save();c.translate(x,0);c.scale(side,1)
  const d='M0 0H458Q419 92 319 175Q217 253 106 266Q180 347 169 545Q161 603 197 747L0 793Z'
  c.save();c.clip(new Path2D(d))
  rect(c,'#922336',0,0,493,798)
  for(let i=0;i<8;i++){
    const u=5+63*i
    const color=colors(c.createLinearGradient(u-64,0,u+4,0),'#4c1126','#a12638','#cf443f','#67142b')
    fill(c,color,`M${u-79} 0H${u}Q${u*.7} 226 60 266Q${u*.27} 380 ${u*.52} 770h-43Q26 420 39 267Z`)
  }
  wash(g,0,0,486,794,.43);c.restore()
  line(c,'#6a2631',12,d);line(c,'#e19536',6,d);line(c,ivory,1.6,d)
  for(let i=0;i<3;i++)cord(c,`M0 ${239+i*7}q66 40 129 ${8+i*6}l12 117`,8)
  rivet(c,141,355,12)
  fill(c,honey,'M134 364l-11 39h37l-13 -39Z')
  c.restore()
}
function theatre(g){
  const {c}=g
  g.cover('calce')
  rect(c,colors(c.createLinearGradient(80,0,1152,874),'#241d4bbe','#4f2144af','#31366cbe','#172c4ee3'),0,0,1672,941)
  fill(c,'#41224fa6','M0 0H1672V146L0 563ZM0 874L1369 0H1672V150L210 929Z')
  fill(c,'#ffb77549','M1490 0H1012L396 866H1224Z')
  fill(c,'#ffc26521','M1303 0L362 854H566L1355 0Z')
  for(let i=0;i<10;i++){
    const x=382+i*112,y=156+Math.sin(i*19)*45
    line(c,'#30112e99',2,`M${x} 0V${y}`)
    const r=i%3===0?19:12
    c.save();c.translate(x,y);c.rotate(i*.61)
    fill(c,'#e7a14b',`M0 ${-r}L${r/4} ${-r/4}L${r} 0L${r/4} ${r/4}L0 ${r}L${-r/4} ${r/4}L${-r} 0L${-r/4} ${-r/4}Z`)
    dot(c,ivory,0,0,3);c.restore()
  }
  g.crop('meridian',3,3,1244,1244,1185,25,333,333)
  g.crop('pavers',145,17,1100,290,0,777,1672,206)
  rect(c,colors(c.createLinearGradient(0,770,0,941),'#251132a0','#100e2c29'),0,776,1672,165)
  for(const x of [0,1235]){
    g.crop('corte',0,0,1020,565,x,683,429,258)
    rect(c,'#291434b3',x,685,429,256)
    stone(g,x,680,429)
  }
  g.crop('workshop',900,540,607,415,6,662,246,168)
  g.crop('workshop',12,0,764,524,1379,684,318,218)
  curtain(g,0,1);curtain(g,1672,-1)
  stone(g,1450,680,177)
}
function cutout(g,amount,door,streetY){
  const {c,p}=g
  dot(c,'#190c2899',827,794,165,21)
  rod(c,'M752 789L830 665L908 789M830 789V665',20)
  line(c,'#623328',12,'M732 789H927')
  for(const x of [751,830,909])rivet(c,x,786,7)
  const sx=.24+.76*amount,sy=.84+.16*amount
  c.save();c.translate(830,680);c.scale(sx,sy);c.translate(-830,-680)
  const shape='M425 680'+houseSteps.slice(1).map(([x,y])=>x<=830?'V'+y+'H'+x:'H'+x+'V'+y).join('')+'Z'
  fill(c,'#1a163bdf',shape)
  c.save();c.clip(new Path2D(shape))
  const color=colors(c.createLinearGradient(482,670,1155,521),'#26465d','#165265','#35305a','#152341')
  rect(c,color,509,360,644,326)
  fill(c,'#391b48b3','M470 683L839 341L1229 686L1183 687L840 409L542 684Z')
  fill(c,'#332245','M616 660V521L830 371L1047 521V670Z')
  fill(c,'#89555175','M646 681V508L830 392L1016 508V681Z')
  for(const [x,y] of [[700,523],[794,453],[799,534],[1085,583],[559,600]]){
    const d=`M${x} ${y+69}v-50a22 22 0 0 1 44 0v50Z`
    line(c,'#dc8750',7,d);fill(c,night,d);line(c,'#a15642',4,`M${x+22} ${y}v69m-21 -43h42`)
  }
  for(const x of [505,638,858,1031,1141])line(c,'#daae7c49',3,`M${x} 310V686`)
  wash(g,425,315,810,374,.41)
  c.restore()
  const roof=shape.slice(0,-1)
  line(c,'#211331',17,roof);line(c,'#a9423c',10,roof);line(c,'#9ef0fa',3,roof)
  for(const [x,y] of houseSteps)rivet(c,x,y+7,3)
  if(amount>.84){
    c.save();c.translate(-75,-22)
    const frame='M920 547V442Q976 394 1032 442V547Z'
    line(c,'#371329',17,frame);line(c,'#e9bd72',9,frame)
    fill(c,'#251030',frame)
    const f=1-.96*door
    if(Math.abs(f)>.03){
      c.save();c.translate(920,0);c.scale(f,1);c.translate(-920,0)
      fill(c,'#126469',frame)
      line(c,'#72acab',3,'M944 432V542M967 424V540M988 424V540M1013 432V541')
      line(c,'#082a40',10,'M924 446H1029M924 531H1029')
      line(c,honey,7,'M995 469H1028');rivet(c,1010,469,10)
      c.restore()
    }
    if(!p.door&&(p.high||streetY<447)){
      // The street moves in stage coordinates while the door scales with the house.
      const anchorX=830+75+(1166-830)/sx,anchorY=680+22+(streetY+2-680)/sy
      const latch=920+93*f
      cord(c,`M${anchorX} ${anchorY}L${latch} 469L1137 591`,9)
      rivet(c,1137,591)
      rivet(c,latch,469,12)
    }
    if(p.ladder)fill(c,honey,'M908 557L919 533L929 557Z')
    c.restore()
  }
  rivet(c,830,663,16)
  c.restore()
  if(amount<.4){
    rod(c,'M758 661L895 440L906 653',15)
    rivet(c,894,442,10)
  }
  cord(c,'M1290 286V580',8)
  rod(c,'M1260 680V570H1318V680',8)
  rivet(c,1290,572,18)
  line(c,honey,10,`M1290 571l${amount*47-24} -51`)
  dot(c,'#df4030',1266+47*amount,520,13)
}
function street(g,fold,y){
  const {c,p}=g
  c.save();c.translate(426,y)
  for(const x of [64,738])cord(c,`M${x} -6V-650`,6)
  for(let i=0;i<11;i++){
    const x=i*73.5,h=57+(i*17)%24
    const tint=['#f7c572','#a83937','#378789','#e37f39','#edb87c'][i%5]
    rect(c,ink,x,-h-2,74,68);rect(c,tint,x+2,-h,70,h)
    const roof=`M${x-3} ${-h}l36 -19 43 19Z`
    line(c,'#472031',6,roof);fill(c,'#b33d37',roof)
    line(c,'#fbb162',3,`M${x} ${-h-2}l34 -17 38 17`)
    for(const a of [11,47]){
      rect(c,ivory,x+a,-h+7,16,18);rect(c,ink,x+a+2,-h+9,12,14)
      rect(c,'#f5aa4b',x+a+7,-h+10,2,14)
    }
    rect(c,ink,x+26,-31,20,31);rect(c,'#783032',x+29,-28,14,28)
  }
  rect(c,'#472030',-10,-6,830,17);rect(c,'#e89847',-10,-5,830,5)
  wash(g,0,-77,809,85,.43)
  for(const x of [0,68,740,809])rivet(c,x,2)
  c.restore()
  if(fold<.91){
    c.save();c.globalAlpha=1-fold
    shadow(c,424,680,1237,680,false)
    for(let i=0;i<11;i++){
      const x=424+i*74
      fill(c,'#241c43cd',`M${x} 709h71l-35 19Z`)
      rect(c,'#6b5272',x+9,691,12,13);rect(c,'#6b5272',x+50,691,12,13)
    }
    c.restore()
  }
  const loop=mix(508,566,fold)
  cord(c,`M1164 48H1581V${loop}`,8)
  for(const x of [1164,1581])rivet(c,x,48,13)
  if(p.tool==='rope')glow(c,1575,loop+34,62,'#ffeb9aba')
  cord(c,`M1581 ${loop}q-51 72 0 68q45 0 0 -68`,12)
  for(let i=0;i<3;i++)rivet(c,1581,loop-18+i*10)
  return [1557,loop+38]
}
const start=[1498,744],end=[289,184]
function beamHit(streetY,up,door){
  const slope=(start[1]-end[1])/(start[0]-end[0])
  const edge=end[0]+(streetY+11-end[1])/slope
  const x=Math.max(edge>=416?Math.min(edge,1246):0,up<.8?892:door<.8?937:289)
  return [x,end[1]+(x-end[0])*slope]
}
function light(g,open,[x,y]){
  const {c,p}=g
  c.save()
  c.globalCompositeOperation='lighter'
  const ray=`M${start[0]} ${start[1]}L${x} ${y}`
  const power=x===289?open:.25+.75*open
  c.globalAlpha=sat(power)
  line(c,'#fd621a24',47,ray);line(c,'#ffab2b43',27,ray)
  line(c,'#ffce6957',13,ray);line(c,'#fff599a2',4,ray)
  glow(c,x,y,79,'#ff681ad1');dot(c,'#ff6c13cf',x,y,25,14)
  dot(c,'#fff8bc',x,y,9)
  if(x===289&&open>.8){
    fill(c,'#ffd86029','M289 184L380 298L274 397Z')
    glow(c,312,351,135,'#ffe9a52a')
    flash(c,289,184,34)
  }
  c.restore()
  for(const [r,col] of [[61,iron],[54,honey],[47,gold],[41,'#442039']])dot(c,col,...start,r)
  const h=5+open*36
  dot(c,ivory,...start,39,h)
  line(c,'#782933',6,`M1462 ${start[1]-h}h72M1462 ${start[1]+h}h72`)
  if(open>.5)glow(c,...start,78,'#fff87abd')
  else rod(c,`M1497 ${start[1]-38}v76`,6)
  cord(c,`M1457 573L1497 ${start[1]}`)
  return crank(g,1457,573,open,p.tool==='shutter')
}
function glass(g,lever){
  const {c}=g
  arch(g,185,35,168,189,()=>{
    g.crop('booth',438,8,690,487,0,-7,168,198)
  })
  stone(g,149,223,238)
  reachLever(g,lever)
  line(c,'#462339',34,'M215 131Q222 160 266 174')
  line(c,'#ca785b',22,'M228 148Q236 167 267 174')
  c.save();c.translate(289,184);c.rotate(-.29)
  rect(c,'#5c2332',-25,-35,50,70)
  rect(c,honey,-23,-33,46,66)
  rect(c,colors(c.createLinearGradient(-17,-24,18,21),'#ffebbd','#9bcfea','#667ba4','#fffbdd'),-19,-28,38,56)
  line(c,ivory,3,'M-13 -2L5 -21M-8 3L5 -10')
  for(let i=0;i<3;i++)line(c,'#f4a26c',6,`M-28 ${-14+8*i}h12`)
  c.restore()
  if(g.current===1177)flash(c,289,184,55)
}
function leverPosition(g,hit){
  const {p}=g
  const turn=p.ladder?1:motion.after?smooth(sat(1+(g.t-motion.until)*5)):0
  const drop=!p.ladder?0:motion.after?smooth(progress(g)):1
  return {angle:turn*1.37,drop,ready:lit(p)&&hit[0]===end[0]}
}
function reachLever(g,{angle,drop,ready}){
  const {c}=g
  if(!ready||drop===1)return
  const x=mix(309+46*Math.cos(angle),289,drop),y=mix(350+46*Math.sin(angle),179,drop)
  const arm=mix(399-angle*15,289,drop),elbow=mix(271,179,drop)
  const sleeve=`M289 179L${arm} ${elbow}L${x} ${y}`
  line(c,ink,25,sleeve);line(c,'#1a3050',19,sleeve)
  line(c,'#3e6382',4,`M287 182L${arm-6} ${elbow}L${x-2} ${y-9}`)
  line(c,honey,5,`M${x+3} ${y-24}l16 8`)
  dot(c,'#ce7957',x,y,12)
}
function releaseLever(g,{angle,drop,ready}){
  const {p,c}=g
  c.save()
  c.translate(309,350)
  c.rotate(angle)
  for(const [r,col] of [[36,iron],[31,gold],[26,'#763421']])dot(c,col,0,0,r)
  line(c,iron,20,'M-46 0H46');line(c,honey,11,'M-46 0H46')
  rivet(c,0,0,11)
  if(ready&&!p.ladder){
    for(let i=0;i<4;i++)line(c,'#ef976b',6,'M'+(35+6*i)+' -9v13')
  }
  c.restore()
  if(p.ladder){
    for(const x of [219,314])cord(c,`M${x} 219v${462*drop}`,12)
    for(let i=0;i<13;i++){
      const y=228+i*36
      if(y>225+drop*462)break
      line(c,'#3a162a',15,`M209 ${y}h116`)
      line(c,'#edb45f',9,`M209 ${y}h116`)
      for(const x of [220,314])rivet(c,x,y,5)
    }
  }
}
function scenery(g){
  const {p}=g
  const rope=p.tool==='rope'
  const approach=motion.approach=g.s.reduced?+rope:sat((motion.approach||0)+(rope?1:-1)*g.dt*5)
  const open=ease(g,'open',+p.open)
  const high=rope&&approach<1?motion.high??+p.high:ease(g,'high',+p.high,4.8)
  const streetY=mix(595,86,high)
  const up=ease(g,'up',+p.up,5),door=ease(g,'door',+p.door)
  theatre(g)
  cutout(g,up,door,streetY)
  const hit=beamHit(streetY,up,door)
  const lever=leverPosition(g,hit)
  glass(g,lever)
  const grip=light(g,open,hit)
  const loop=street(g,high,streetY)
  releaseLever(g,lever)
  dust(g)
  if(approach===1)wind(g,haul,shutter[1],166,loop)
  else if(approach)g.nina(mix(shutter[0],haul,approach),shutter[1],166,rope?1:-1,true)
  else walker(g,p.place==='near'?shore:p.place==='far'?shutter:stairs,166,p.place==='steps'?-1:1,false,grip)
}
function grip(g){
  const {c}=g
  g.cover('indigo')
  rect(c,'#160e38a0',0,0,1672,941)
  glow(c,497,209,820,'#ffac5991')
  c.save();c.translate(826,396);c.rotate(-.13)
  for(const u of [-492,505]){
    const d=`M${u} -612V829`
    line(c,'#311626',72,d);line(c,'#a45828',59,d)
    for(let j=-12;j<=15;j++){
      line(c,'#fdc06a',15,`M${u-21} ${36*j}l41 -21`)
      line(c,'#6d3927',7,`M${u-21} ${36*j+14}l41 -21`)
    }
  }
  for(const y of [315,-176]){
    const path=`M-613 ${y}h1218v95H-613Z`
    const wood=colors(c.createLinearGradient(0,y,0,y+95),'#f8c577','#bf6529','#9a4523','#511f25')
    line(c,'#411c27',13,path);fill(c,wood,path)
    for(let i=0;i<11;i++)line(c,'#791f1c77',3,`M${-558+i*94} ${y+19+(i*13)%52}q52 -9 121 0`)
    for(const u of [-492,505]){
      rivet(c,u,y+48,26)
      line(c,'#622d23',8,`M${u-12} ${y+51}l24 -8`)
    }
    if(y===315){
      const light=colors(c.createLinearGradient(-332,246,4,312),'#9a372d','#ed8759','#ffa676','#df744e','#8b2d2b')
      const arm='M-534 606Q-280 333 -232 32Q-305 -73 -218 -157L47 -116Q77 -20 -43 68L-145 689Z'
      line(c,'#652531',12,arm);fill(c,light,arm)
      fill(c,'#f9cb83aa','M-491 589Q-264 285 -219 27Q-203 142 -300 372Z')
    }
  }
  for(const [x,y,h] of [[-233,-124,66],[-172,-136,91],[-110,-133,98],[-50,-132,81]]){
    const d=`M${x} ${y-h+33}v${h-32}`
    line(c,'#692537',67,d);line(c,'#ed8552',58,d)
    line(c,'#ffbc75',14,`M${x-20} ${y-h+42}v23`)
    dot(c,'#f9bc95',x+4,y-3,16,18)
  }
  line(c,'#8a342d',71,'M-57 27Q65 -13 47 -91')
  line(c,'#ffa169',56,'M-57 27Q65 -13 47 -91')
  dot(c,'#ffcf9d',46,-84,16,21)
  const held=g.current===1206
  if(held){
    const hand='M880 -499Q610 -203 160 -33Q66 -27 -29 1Q-95 42 -23 199Q31 244 148 142Q571 57 928 -81Z'
    const cool=colors(c.createLinearGradient(171,-52,310,156),'#e5a573','#aa5851','#5a3751','#341f47')
    line(c,'#311734',14,hand);fill(c,cool,hand)
    c.save();c.clip(new Path2D(hand));wash(g,-29,-600,985,821,.17);c.restore()
    fill(c,'#1a3050','M325 -97L777 -395L917 8L464 87Z')
    line(c,honey,14,'M332 -99L439 95')
    line(c,'#cb603d',14,'M359 -117L469 88')
    for(const [a,b,u,v,angle] of [[43,-2,-222,-8,-1.28],[27,39,-185,60,-1.7],[22,85,-157,116,-1.84],[35,116,-123,166,-2.03],[58,145,-84,209,-2.21]]){
      const d=`M${a} ${b}Q${u+60} ${v-43} ${u} ${v}`
      line(c,'#52223e',53,d);line(c,'#c77658',45,d)
      line(c,'#f5b879',8,`M${u} ${v-15}l32 -14`)
      peg(c,u,v,angle,1.55)
    }
  }
  c.restore()
  dust(g)
}
})()
