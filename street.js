;(()=>{
'use strict'
const {scenes}=Sunset
const {clamp,spawn,walkInput,walk,safe,followCamera,altitude,roof,tip,seam,rise,shadeStart,upperShade}=Platform.streets
let world,resources,preview,canvas,hero,target,markers=[],mouseX,focus,walkClock=0
let still,turn=0
const ink='#192f42',paper='#ffedc9',blue='#84e5ff',tau=Math.PI*2
const here=(g,k)=>g.s.scene===k
const back=(g,label='Step away')=>['esc',label,()=>{g.p.detail='';g.mainGoal()}]
const go=(g,key,label,name)=>[key,label,()=>g.go(name)]
const opt=(g,key,label,id)=>[key,label,()=>{g.p.detail=id}]
const say=(g,key,label,...ids)=>[key,label,()=>g.say(ids)]
function type(c,x,y,text,size=32,color=paper){
  c.save();c.font='italic '+size+'px Georgia';c.textAlign='center';c.fillStyle=color;c.shadowColor='#140c22';c.shadowBlur=color===paper?8:0;c.fillText(text,x,y);c.restore()
}
function dot(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function stroke(c,color,w,...xy){
  c.beginPath();c.lineCap='round';c.moveTo(xy[0],xy[1])
  for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1])
  c.strokeStyle=color;c.lineWidth=w;c.stroke()
}
const names={home:'Rosa’s terrace',wall:'Laundry Lane',garden:'Roof garden',piazza:'The piazza',bakery:'Bakery steps',memorial:'The lookout walk'}
Sunset.mainGoal=g=>{
  const {s}=g
  if(s.passage)return g.goal(1077)
  if(s.reunited)return ['open','knocked','offset'].includes(s.rooms.station?.place)?g.goal('Go through',1750):g.goal('Open the service door',1746)
  if(s.unbolted)return s.sought?g.goal(s.spotted||s.bulletin?992:970,1742):g.goal(961)
  const [n,h]=s.metShadow?[892]:s.triedDoor&&s.aligned?[888,1726]:s.aligned?[835,1726]:s.procession?[827,1722]:
    s.traced.length?[825,1702]:s.festival?[481,1702]:s.spoon?[458,1696]:s.told?[453]:s.set?['Sit with Nonna']:s.spread?[s.plates?'Set the table':398,1696]:
    s.greeted?[396,1696]:s.cloth?[313,1692]:s.firstStep?[281,1688]:s.gust?[s.looked?281:250,1684]:[140,1680]
  g.goal(n,h)
}
Sunset.reachable=(g,id)=>{
  const s=g.s
  const below=['yard','court','backstage','store','gallery','boathouse']
  if(s.inside)return below.includes(id)
  if(below.includes(id))return false
  if(s.below&&({bandstand:!s.concert,cinema:!s.cinema,railway:!s.train,windmill:!s.kite,printshop:true})[id])return false
  if(['kitchen','bedroom'].includes(id))return !s.procession&&!s.calledDown&&(!s.cloth||s.greeted)
  if(['skylight','line'].includes(id))return false
  if(['piazza','railway','cinema','lookout','bandstand','printshop'].includes(id))return !!s.festival
  return true
}
function ask(g,q,answers,done){
  g.choose(['Nina','…'],answers.map(([n,...rest])=>[n,()=>g.say([n,...rest],()=>done(n))]))
}
const handChoice=[[384,385,386,387],[388,389,390,391]]
function greet(g){
  const {s}=g
  g.say([s.calledDown?374:375,376,377,379,380,381,382],()=>ask(g,null,handChoice,n=>{
    s.other=handChoice.find(a=>a[0]!==n)
    g.say([393,394,395],()=>{
      s.greeted=true;s.calledDown=false;g.mainGoal()
    })
  }))
}
function pier(g){
  const {s}=g
  s.bread=false
  g.say([403,404,405,407,408,409,410,411],()=>{
    g.music(null);g.note(1577)
    g.say([413,414,415,417],()=>{
      g.note(1579)
      ask(g,null,[[419,420,421],[422,423,424,425]],()=>{
        g.sound.note(4,0,.45)
        g.say([429,431,432,433,434,435,436,437,439,440,441,443,444,445,446,448,449,450],()=>{
          g.note(1580);g.sound.spot(15.31,.24,.5)
          g.say([452],()=>{s.told=true;g.mainGoal()})
        })
      })
    })
  })
}
function ada(g){
  g.p.detail='poster'
  g.say([462])
}
function hold(g){
  g.p.detail='hand'
  g.say([464,465,467,470,472,473,474,475,476,477,478,479],()=>{
    g.p.detail='';g.s.festival=true;g.note(1581);g.sound.page();g.music('terrace');g.mainGoal()
  })
}
function door(g){
  const {s}=g
  if(!s.called){s.called=true;g.say([876,879]);return}
  if(!s.triedDoor){
    s.triedDoor=true;g.note(1588);g.mainGoal()
    g.say([881,s.caseSeen?884:882]);return
  }
  g.say([886])
}
function home(g){
  const {s,p}=g
  const fork=opt(g,'1','Terrace gate','gate'), kitchen=go(g,'2',203,'kitchen')
  const extra=opt(g,'3','By the rail','rail'),stairs=go(g,'1',889,'garden')
  if(p.detail==='gate')return [go(g,'f',201,'bakery'),go(g,'1',202,'memorial'),s.cloth&&go(g,'2',889,'garden'),s.festival&&go(g,'3',485,'piazza'),back(g)].filter(Boolean)
  if(p.detail==='rail')return [['f',181,()=>{g.note(1599);g.say([182,183,184])}],say(g,'1',186,188),say(g,'2',189,190),say(g,'3',s.set?172:192,s.set?173:194),back(g)]
  if(p.detail==='poster'||p.detail==='hand')return [['f',463,()=>hold(g)]]
  if(s.unbolted)return [go(g,'f',961,'afterkitchen'),go(g,'1',993,'lookout'),opt(g,'2','Terrace gate','gate'),extra]
  if(s.procession){
    return [[ 'f',s.triedDoor?889:s.called?880:875,()=>s.triedDoor?g.go('garden'):door(g)],
      s.triedDoor?['1',885,()=>door(g)]:stairs,opt(g,'2','Terrace gate','gate'),extra]
  }
  if(!s.cloth)return [s.gust&&!s.calledDown?['f',257,()=>{s.calledDown=true;g.say([258,259])}]:opt(g,'f','Terrace gate','gate'),s.gust&&go(g,'1','Back to Bruno’s','wall'),!s.calledDown&&kitchen,extra].filter(Boolean)
  if(!s.greeted)return [['f',93,()=>greet(g)],stairs]
  let main
  if(!s.spread)main=['f',396,()=>{s.spread=true;g.sound.page();g.mainGoal()}]
  else if(!s.plates)main=go(g,'f',398,'kitchen')
  else if(!s.set)main=['f','Set the table',()=>{s.set=true;g.sound.spot(15.31,.23,.53);g.mainGoal()}]
  else if(!s.told)main=['f','Sit with Nonna',()=>pier(g)]
  else if(!s.spoon)main=['f',453,()=>{s.spoon=true;g.mainGoal()}]
  else if(!s.festival)main=['f',458,()=>ada(g)]
  else main=go(g,'f',485,'piazza')
  const other=s.other&&['4',s.other[0],()=>{g.say(s.other);s.other=null}]
  if(s.spoon&&!s.festival)return [main,['1',456,()=>{p.detail='stay'}],other].filter(Boolean)
  if(s.festival)return [main,stairs,['2',s.traced.length?842:847,()=>s.traced.length?g.say([843],()=>Sunset.drawing(g,()=>g.say([845]))):g.say([848,849])],opt(g,'3','Terrace gate','gate'),other].filter(Boolean)
  return [main,fork,kitchen,extra,other].filter(Boolean)
}
function garden(g){
  const {p,s}=g
  const look=['f',s.unbolted?961:s.procession?892:s.festival?852:344,()=>{
    if(s.procession){
      const next=()=>g.go(s.unbolted?'afterkitchen':s.metShadow?'contact':'skylight')
      if(s.aligned)next()
      else Sunset.align(g,next)
    }else if(s.festival){p.paw=true;p.detail='wave';g.say([854,855])}
    else g.say([346])
  }]
  if(p.detail==='wave')return [back(g)]
  if(p.detail==='swing')return [['w','Swing',()=>p.swing=g.t],back(g,'Hop off')]
  if(p.detail==='bench')return [['f',332,()=>{p.detail='photo';g.say([331])}],back(g)]
  if(p.detail==='photo')return [['f',333,()=>{g.note(1602);p.detail=''}],back(g)]
  if(p.detail==='lens')return [['arrowleft','Look left',()=>p.lens=clamp(p.lens-1,0,2)],['arrowright','Look right',()=>p.lens=clamp(p.lens+1,0,2)],['esc','Lower the telescope',()=>{p.detail='';if(p.lens===0&&!s.notes.includes(1604)){g.note(1604);g.say([342])}}]]
  if(p.detail==='explore')return [opt(g,'f',328,'bench'),opt(g,'1',324,'swing'),opt(g,'2',335,'lens'),...(!s.below||s.kite?[go(g,'3',350,'windmill')]:[]),back(g)]
  const down=go(g,'1',s.greeted?'Down to the terrace':323,'home')
  const route=s.festival?['2',s.gate?322:321,()=>{if(s.gate)g.go('piazza');else{s.gate=true;g.sound.note(4)}}]:go(g,'2',315,'wall')
  if(!s.greeted)return [['f',93,()=>greet(g)],down,route]
  if(!s.procession)return [[ 'f',down[1],down[2]],['1',look[1],look[2]],route,opt(g,'3','Explore the roof','explore')]
  return [look,down,route,opt(g,'3','Explore the roof','explore')]
}
function piazza(g){
  const {s,p}=g
  if(p.detail==='square')return [...(s.below?[]:[go(g,'f','Print shop','printshop')]),opt(g,'1','Lion fountain','water'),say(g,'2',513,514,515),s.gate?go(g,'3',497,'garden'):say(g,'3',499,500),back(g)]
  if(p.detail==='water')return [say(g,'f',502,504),say(g,'1',506,507,508),back(g)]
  const paths=[go(g,'1','Bandstand','bandstand'),go(g,'2','Red funicular','railway'),go(g,'3','Orchard cinema','cinema')]
  if(s.procession)paths.unshift(go(g,'f',993,'lookout'))
  return [...paths.filter(a=>!s.below||a[0]==='f'||({1:s.concert,2:s.train,3:s.cinema})[a[0]]),opt(g,'4','The shops','square'),go(g,'5',496,'wall'),go(g,'esc','Home','home')]
}
function wall(g){
  const {s,p}=g
  const exits=[go(g,'esc','The terrace','home')]
  if(s.festival)exits.unshift(go(g,'3','The piazza','piazza'))
  if(s.hatch)return [go(g,'f','Bruno’s iron steps','backstage'),go(g,'1',314,'garden'),...exits]
  if(s.cloth)return [go(g,'f',s.greeted?314:313,s.greeted?'garden':'home'),!p.peach&&['1',858,()=>{p.peach=true;g.say([860,861,862])}],...exits].filter(Boolean)
  if(!s.gust)return [['f',236,()=>{
    g.say([237,238],()=>{
      s.gust=true;s.red=2;s.green=-3;p.drop=g.t;g.sound.spot(12.8,.61,.7)
      g.say([240,241,243,247,248,249],()=>{g.mainGoal();g.note(1573)})
    })
  }],...exits]
  const inspect=['1',251,()=>{s.looked=true;g.mainGoal();g.say([252])}]
  const crank=['f',265,()=>g.go('line')]
  if(!s.looked)return [['f',251,inspect[2]],['1',265,crank[2]],say(g,'2',253,254),...exits]
  return [crank,inspect,say(g,'2',253,254),...exits]
}
function focusPoints(g){
  const {s,p}=g
  if(p.detail)return []
  if(here(g,'home'))return [
    [5.52,-.31,5.37,226,440,'gate',()=>p.detail='gate'],
    [-5,-.02,4.31,1546,511,'cooking',()=>s.unbolted?g.go('afterkitchen'):s.procession?door(g):!s.calledDown&&g.go('kitchen')],
    [-.55,-.38,5.81,1041,603,'table',()=>s.procession?g.say([173]):s.cloth&&!s.festival?home(g)[0][2]():g.say([194])],
    [2.32,-.24,6.9,573,410,'sea',()=>p.detail='rail'],
    s.cloth&&!s.procession&&[-2.49,.37,5.51,1312,437,'rosa',()=>home(g)[s.festival?2:0][2]()]]
  if(here(g,'wall'))return [[20,1.45,.72,1421,559,'market',()=>wall(g)[0][2]()],[16.71,.99,.32,624,417,'handle',()=>s.gust&&!s.cloth?g.go('line'):wall(g)[0][2]()]]
  if(here(g,'garden'))return [
    [11.19,roof+.91,-4.63,145,522,'rooflight',()=>s.procession?garden(g)[0][2]():s.festival?garden(g)[1][2]():g.say([346])],
    [13.51,roof+.5,-4.81,542,528,'bench',()=>p.detail='bench'],[14.96,roof+1.37,-5.75,865,457,'swing',()=>p.detail='swing'],
    [18.33,roof+1.56,-5.11,1285,440,'lens',()=>p.detail='lens']]
  return [[24.26,1.56,.42,412,420,'water',()=>p.detail='water'],!s.below&&[26.57,1.42,.2,1175,405,'prints',()=>g.go('printshop')],
    (!s.below||s.train)&&[41,4,1.65,1463,373,'train',()=>g.go('railway')]]
}
function setup(){
  canvas=document.createElement('canvas')
  if(!canvas.getContext('webgl2',{antialias:true,alpha:false}))return
  Platform.loadArt(Paint.picture).then(data=>{resources=data})
}
function enterWorld(g,id){
  const {p,s}=g
  if(!canvas)setup()
  const a=Village.fresh()
  a.area=id
  hero=spawn(a)
  if(id==='wall')hero.x=17.25
  if(id==='home')hero.x=.36
  if(id==='garden')hero.yaw=.32
  if(id==='piazza'){hero.x=27.1;hero.yaw=-.56}
  if(g.from===id&&p.position)Object.assign(hero,p.position)
  hero.runner=-2;hero.dusk=0
  preview=a;target=null;focus=null;markers=[]
  p.lens??=1
  g.mainGoal()
  if(id==='home'&&s.cloth&&!s.greeted)greet(g)
  else if(id==='home'&&!s.titleSeen){s.titleSeen=true;g.say([30])}
  else if(id==='garden'&&!s.greeted)greet(g)
  else if(id==='piazza'&&!p.heard){p.heard=true;g.say([511,512])}
}
function step(g,id){
  const {p,s,dt,keys}=g
  const d=(a,b)=>Number(keys.has(a))-Number(keys.has(b))
  const right=d('d','a')+d('arrowright','arrowleft'),forward=d('w','s')+d('arrowup','arrowdown')
  const a=hero
  if(right||forward)target=null
  a.yaw+=(d('q','e')*dt*1.63)
  const {x,z}=a
  if(target){
    const dx=target.x-x,dz=target.z-z,len=Math.hypot(dx,dz),ratio=clamp(dt*4/len,0,1)
    if(len<.03)target=null
    else walk(a,x+dx*ratio,z+dz*ratio,false)
  }else walkInput(a,right,forward,dt*3.61,false)
  const [lo,hi]=({home:[-4,7.95],wall:[8.06,21.95],piazza:[22.01,43.91],garden:[10.65,21.45]})[id]
  a.x=clamp(a.x,lo,hi)
  const movement=Math.hypot(a.x-x,a.z-z)
  a.walking=movement>.0001
  if(a.walking){
    a.heading=Math.atan2(a.x-x,z-a.z)
    if(Math.floor((a.distance+movement)/.47)!==Math.floor(a.distance/.47))g.sound.step(false)
    a.distance+=movement
  }
  if(a.walking||keys.has('q')||keys.has('e')){
    p.position={x:a.x,z:a.z,yaw:a.yaw,heading:a.heading}
    if(g.t-walkClock>.8){walkClock=g.t;g.save()}
  }
  if(id!=='garden'&&a.walking&&((a.x===hi&&id!=='piazza')||(a.x===lo&&id!=='home'))){
    if(a.x===hi&&id==='home'&&!s.gust){p.detail='gate';target=null;g.keys.clear();g.refresh();return}
    const dest=a.x===hi?(id==='home'?'wall':s.festival?'piazza':null):id==='piazza'?'wall':'home'
    if(dest){target=null;g.go(dest)}
  }
}
function art3d(g,id,view,pose=hero){
  if(!resources||g.s.flat)return false
  if(!world){
    try{world=Platform.view(canvas,resources)}catch(e){console.warn(e);resources=null;return false}
  }
  const {s}=g,a=preview
  Object.assign(a,{laid:!!s.spread,placed:!!s.set,cloth:!!s.cloth,indoors:!s.cloth||s.procession,gate:!!s.gate,concert:!!s.concert,platesOut:!!s.set})
  const anim={cat:s.gust?1:0,flight:1,crank:s.gust?s.red??2:8,line:[0,s.green??-3],levels:a.levels,band:s.concert?1:0,score:g.sound.performance()}
  const r=pose.room?5.3:6.6
  pose.camera=view||followCamera(pose.x,altitude(pose),pose.z,pose.yaw,.235,r,1.14+r*.336,!pose.room,pose.room)
  world.draw(pose,a,anim,s.reduced?0:g.t,view?'crank':'world')
  g.c.drawImage(canvas,0,0,1672,941)
  return true
}
function contact(g,x,y,w){
  const c=g.c
  c.save();c.translate(x,y);c.scale(1,.18)
  const fade=c.createRadialGradient(0,0,4,0,0,w)
  fade.addColorStop(0,'#381125a1');fade.addColorStop(1,'#25142700')
  dot(c,0,0,w,fade);c.restore()
}
function drawWorld(g,id){
  const {c,s,p,t}=g
  if(id==='wall'&&s.gust&&!s.cloth){
    markers=[]
    scenes.line.draw({...g,p:{pos:0,mode:''},s:{...s,red:s.red??2,green:s.green??-3}})
    return
  }
  if(!g.busy&&!p.detail)step(g,id)
  if(!here(g,id))return
  if(s.procession&&(id==='garden'||id==='home')&&s.called||s.procession&&id==='garden')Sunset.chop?.(g,id==='garden'?.43:.26)
  const native=art3d(g,id)
  if(!native){
    const bg=id==='home'&&s.spread?'dinner':id
    if(id==='home'&&(s.procession||!s.cloth)){
      g.crop('home',0,0,1227,690,0,0,1672,941)
      g.crop('pavers',0,0,1200,380,0,741,1672,390)
      g.crop('doorway',0,0,890,1012,1232,-7,641,749)
      g.crop('supper',s.spread?986:380,155,565,554,795,411,449,421)
    }else g.cover(bg)
    const h=hero;g.nina(836+((h.x-({home:0,wall:17,garden:14,piazza:27})[id])*71)%685,id==='garden'?720:id==='piazza'||id==='wall'?865:773,302,Math.sin(h.heading)>=0?1:-1,h.walking)
  }
  markers=[]
  for(const item of g.busy?[]:focusPoints(g).filter(Boolean)){
    const [x,y,z,u,v,key,fn]=item
    const mark=native?world.project(x,y,z,key):{x:u/16.72,y:v/9.41,visible:true}
    if(!mark.visible||mark.x<3||mark.x>97||mark.y<12||mark.y>86)continue
    const a=mark.x*16.72,b=mark.y*9.41
    markers.push({x:a,y:b,fn,key})
    const lit=g.keys.has('shift')||focus===key
    dot(c,a,b,lit?15:10,'#512814a3');dot(c,a,b,lit?12:7,paper);dot(c,a,b,lit?6:4,'#c66523')
    if(lit)type(c,clamp(a,150,1510),b-28,({water:'Lion fountain',sea:'The bay',gate:'Gate',cooking:'Kitchen',rosa:'Nonna',table:'Table',handle:'Awning',market:'Bruno’s stall',rooflight:'Skylight',bench:'Envelope',swing:'Swing',lens:'Telescope',prints:'Print shop',train:'Funicular'})[key],27)
  }
  if(id==='wall'&&(!s.gust||s.cloth)){
    const pt=native?world.project(19.65,0,1.95,'player'):{x:72,y:91,visible:true}
    const head=native?world.project(19.65,1.94,1.95,'player'):{y:40}
    const h=(pt.y-head.y)*9.41
    if(pt.visible&&h>0&&h<790){
      const x=pt.x*16.72,y=pt.y*9.41
      contact(g,x,y,h*.32)
      g.crop('vendors',0,0,511,1024,x-h*.25,y-h*.98,h*.5,h)
    }
    if(!native&&!s.cloth){
      g.crop('props',877,27,794,413,763,390,423,219)
      g.crop('props',42,17,742,455,1154,102,317,192)
    }
  }
  if(id==='home'&&g.current===30)Sunset.harbor(g)
  if(id==='home'&&g.current>=413&&g.current<=452)evening(g)
  if(p.detail)detail(g)
}
for(const [id,choices] of Object.entries({home,wall,garden,piazza})){
  scenes[id]={title:names[id],walk:true,enter:g=>enterWorld(g,id),draw:g=>drawWorld(g,id),
    inspection:g=>['rail','water','photo','wave','bench','lens'].includes(g.p.detail),
    actions(g){if(g.p.detail==='stay')return [['f',458,()=>ada(g)],back(g)];return choices(g)},
    drag(g,dx){
      if(g.p.detail==='lens'){g.p.lens=clamp(g.p.lens+Math.sign(-dx),0,2);return}
      hero.yaw+=dx*.0027
    },
    click(g,x,y){
      if(g.p.detail)return
      if(id==='wall'&&g.s.gust&&!g.s.cloth){wall(g)[0][2]();return}
      const hit=markers.find(m=>Math.hypot(m.x-x,m.y-y)<38)
      if(hit){hit.fn();return}
      const where=world?.pick(x/836-1,1-y/470.5)
      if(typeof where==='string'){markers.find(m=>m.key===where)?.fn();return}
      target=where||safe(hero,hero.x+(x-836)/95,hero.z,false)
    }
  }
}


Sunset.harbor=(g,upstairs=false,evening=false)=>{
  const {c,s}=g,t=s.reduced?0:g.t
  c.save()
  if(g.art('harbor'))g.cover('harbor')
  else g.crop('home',0,0,1230,692,0,0,1672,941)
  if(evening){
    const haze=c.createLinearGradient(0,0,0,941)
    haze.addColorStop(0,'#fc963452');haze.addColorStop(1,'#46205f50')
    c.fillStyle=haze;c.fillRect(0,0,1672,941)
  }
  c.globalCompositeOperation='screen'
  const middle=evening?1080:1120, top=evening?98:104
  const count=evening?162:55
  for(let i=0;i<count;i++){
    const k=i/count,x=middle+(evening?-9:18)*k+Math.sin(43*i+t*.72)*(14+k*50)
    const y=top+k*(evening?300:153)+Math.sin(i+t)*2
    const glow=.5+.4*Math.sin(i*14+2*t)
    c.globalAlpha=glow
    stroke(c,evening?'#ffc365':'#ffffea',1+k*3,x,y,x+k*(14+11*glow),y)
  }
  c.restore()
  if(!upstairs)return
  for(const right of [false,true]){
    c.save()
    if(right){c.translate(1672,0);c.scale(-1,1)}
    c.shadowColor='#1b1024a6';c.shadowBlur=16;c.shadowOffsetX=right?-5:5
    g.crop('shutters',182,386,85,347,-66,0,154,941)
    c.shadowBlur=0;c.shadowOffsetX=0
    const edge=c.createLinearGradient(0,0,88,0)
    edge.addColorStop(0,'#1c152890');edge.addColorStop(.93,'#29172857');edge.addColorStop(1,'#9352277a')
    c.fillStyle=edge;c.fillRect(0,0,88,941)
    c.restore()
  }
}
function evening(g){
  const {c,s,t}=g
  if(g.current>=429&&g.current<=432){
    Sunset.harbor(g,false,true)
  }else if(g.current===417||g.current===415){
    c.fillStyle='#191c2f55';c.fillRect(0,0,1672,941)
    sign(c,837,541,1.35)
  }
}
function sign(c,x,y,r){
  c.save();c.translate(x,y);c.scale(r,r)
  c.beginPath();c.fillStyle='#dd9361';c.ellipse(0,8,69,88,-.1,0,tau);c.fill()
  for(const [a,b,u,v] of [[-47,15,-95,-48],[-42,-39,-49,-154],[-11,-54,-12,-177],[22,-48,27,-145],[55,-19,74,-75]]){
    stroke(c,'#ba6f52',25,a,b,u,v);stroke(c,'#efa575',20,a-2,b,u-2,v)
  }
  stroke(c,'#ffb87f',19,74,-75,12,-117)
  stroke(c,'#ffb87f',17,26,-141,59,-103)
  c.restore()
}
function detail(g){
  const {p,c,t}=g
  switch(p.detail){
    case 'stay':g.cover('dinner');g.nina(1189,768,368);break
    case 'poster':case 'hand':
      c.fillStyle='#12233980';c.fillRect(0,0,1672,941)
      c.save();c.translate(836,408);c.rotate(-.044)
      c.fillStyle=paper;c.fillRect(-404,-286,808,572);c.strokeStyle='#994325';c.lineWidth=4;c.strokeRect(-388,-271,776,542)
      type(c,0,-187,g.line(475),39,'#9d3124')
      type(c,0,206,g.line(476),20,ink)
      stroke(c,ink,16,-305,90,-199,-105);for(let i=0;i<6;i++)dot(c,-220-i*10,-66+i*20,4,'#ffc958')
      dot(c,223,0,86,ink);for(let i=0;i<6;i++)dot(c,223+48*Math.cos(i*tau/6),48*Math.sin(i*tau/6),17,paper)
      c.rotate(-.3);c.fillStyle='#a63720';c.fillRect(-82,-53,164,112)
      for(let i=0;i<4;i++){c.fillStyle=paper;c.fillRect(-75+i*39,-45,32,54)}
      stroke(c,ink,8,-98,74,98,74);c.restore()
      if(p.detail==='hand')Sunset.hand(g,807+226*Math.sin(t),550,.85)
      break
    case 'swing':{
      g.cover('garden');const u=g.s.reduced?0:Math.max(0,1-(t-(p.swing??-10))/5)*Math.sin((t-p.swing||0)*3)
      g.nina(794+u*165,630-u*u*56,246);break
    }
    case 'bench':case 'photo':g.cover('summer');break
    case 'wave':g.cover('wave');break
    case 'lens':{
      g.crop('home',p.lens===1?370:p.lens===0?680:480,104,503,490,357,-23,970,980)
      c.save();c.fillStyle='#102534';c.beginPath();c.rect(0,0,1672,941);c.arc(836,447,404,0,tau,true);c.fill('evenodd');c.restore()
      if(!p.lens){stroke(c,'#ffffe2',9,740,430,769,419,809,440,851,416,877,422);dot(c,809,437,12,paper)}
      type(c,836,160,g.line(338+p.lens),38);break
    }
    case 'water':g.cover('piazza');g.crop('fiera',906,0,638,580,452,60,770,712);Sunset.hand(g,815,564,.73);break
  }
}
for(const id of ['bakery','memorial']){
  const bakery=id==='bakery'
  scenes[id]={title:names[id],
    enter(g){if(bakery&&!g.p.seen){g.say([210,211,212,213],()=>{g.note(1597);g.p.seen=true})}},
    draw(g){
      const {c,p}=g
      g.cover('wall')
      if(bakery){
        contact(g,780,838,138);contact(g,1110,838,118)
        g.crop('vendors',512,0,1024,1024,618,213,640,640)
        for(let i=0;i<16;i++){
          c.fillStyle=['#a22824','#184f54','#ffbd32'][i%3];const h=53+Math.sin(i*.2)*67
          c.fill(new Path2D('M'+i*110+' '+h+'l98 3 -48 100Z'))
        }
      }else{
        c.fillStyle='#8e523b';c.fillRect(542,120,627,566);c.fillStyle=paper;c.fillRect(560,139,592,528)
        g.crop('ferry',192,118,486,578,729,168,248,296)
        for(const [i,w] of ['In memory of Lina Bellini','Lost in the storm at the old pier, seven summers ago.','Beloved daughter and mother.'].entries())type(c,856,519+45*i,w,i===1?22:32,ink)
        if(!p.seen)g.crop('fiera',1004,0,550,164,486,210,700,222)
        stroke(c,'#4d742b',10,1122,621,p.wet?1122:1240,424)
      }
      g.nina(442,862,421)
    },
    actions(g){
      const {s,p}=g
      const pick=bakery?!p.bag?['1',215,()=>{s.bread=p.bag=true;g.say([216,217,218])}]:s.bread?['1',220,()=>{s.bread=false;g.ping('A sparrow gets the last crumb.')}]:null:
        !p.seen?['1',224,()=>{p.seen=true;g.say([225,s.photo?226:228])}]:!p.wet?['1',229,()=>{p.wet=true;g.note(1596);g.say([230])}]:null
      return [go(g,'f','Bruno’s fruit stall','wall'),pick,go(g,'2',bakery?202:201,bakery?'memorial':'bakery'),go(g,'esc','The terrace','home')].filter(Boolean)
    }
  }
}
function change(g,d){
  const {s,p}=g, green=p.mode==='green'
  const key=green?'green':'red',before=s[key]
  s[key]=clamp(before+d,green?-4:0,green?3:8)
  if(s[key]!==before)g.sound.spot(12.88,.21,.35,1.14)
  if(green?s.green>=0:s.red===8)g.sound.note(green?5:2)
}
function climb(g,d){
  const {s,p}=g
  if(d>0&&p.pos===0&&s.red<8)return g.say([285])
  if(d>0&&p.pos===5&&s.green<0)return g.say([298])
  if(d>0&&p.pos===7&&!p.towel)return
  p.pos=clamp(p.pos+d,0,8)
  p.mode=''
  g.goal(281,p.pos===0?1684:1688)
  g.sound.step(true)
  if(!s.firstStep&&p.pos===1){
    g.say([271,273,274,276,277],()=>{s.firstStep=true;g.note(1574);g.mainGoal();g.ping(280)})
  }
  if(!p.pos&&!p.back){p.back=true;g.say([288,289])}
  if(d>0&&p.pos<=3)g.sound.note(p.pos-1)
}
scenes.line={
  mode:'echo',
  enter(g){
    if(!canvas)setup()
    g.s.red??=2;g.s.green??=-3;g.p.pos??=0;g.p.mode??='red'
    g.goal(281,g.p.pos>0?1688:1684);turn=0
  },
  unsafe:g=>!!(g.p.pos||g.p.mode),
  actions(g){
    const {s,p}=g
    const down=['arrowleft',p.pos===1?282:'Step back',()=>climb(g,-1)]
    const out=go(g,'esc','Step away','wall')
    if(p.mode){
      const drop=()=>{p.mode=''}
      return [['arrowleft','Roll in',()=>change(g,-1)],['arrowright','Roll out',()=>change(g,1)],['f','Let go',drop],['esc','Step away',drop]]
    }
    if(s.cloth)return [go(g,'f',314,'garden'),go(g,'1',315,'wall')]
    if(!p.pos)return [['f',269,()=>climb(g,1)],['1',265,()=>p.mode='red'],out]
    if(p.pos===5&&s.green<0)return [['f',293,()=>p.mode='green'],['arrowright',299,()=>climb(g,1)],down]
    if(p.pos===7&&!p.towel)return [['f',300,()=>{
      g.sound.spot(12.8,.42,.5);g.say([301,302],()=>{p.towel=true;g.note(1575);g.say([304])})
    }],down]
    if(p.pos===8)return [['f',307,()=>{s.cloth=true;g.mainGoal();g.sound.page();g.say([309])}],say(g,'1',311,312),down]
    const forward=p.pos===4?283:p.pos===5?299:p.pos===7?306:'Step up'
    return [['f',forward,()=>climb(g,1)],...(p.pos===5?[['1',293,()=>p.mode='green']]:[]),down]
  },
  key(g,k){
    if(g.p.mode||g.s.cloth)return false
    if(['arrowup','d','w','arrowright'].includes(k)){
      if(g.p.pos===7&&!g.p.towel||g.p.pos===8)return false
      climb(g,1);return true
    }
    if(g.p.pos&&['arrowdown','s','a'].includes(k)){climb(g,-1);return true}
  },
  drag(g,dx){if(!g.p.mode)return;turn+=dx;if(Math.abs(turn)>39){change(g,Math.sign(turn));turn=0}},
  click(g,x,y){
    const {p,s}=g
    if(p.mode||s.cloth)return
    if(x<180+(p.pos*140)&&p.pos)climb(g,-1)
    else if(p.pos===5&&s.green<0)p.mode='green'
    else if(p.pos===0&&s.red!==8)p.mode='red'
    else if(p.pos===7&&!p.towel||p.pos===8)this.actions(g)[0][2]()
    else climb(g,1)
  },
  draw(g){
    const {c,p,s,t}=g
    g.cover('wall')
    const x=u=>305+(u-tip)*132,y=v=>800-v*102
    const red=shadeStart(s.red),green=upperShade([0,s.green])
    const a=x(red.x),b=y(red.y),j=x(seam),h=y(rise(seam)),k=x(green.end.x),l=y(green.end.y)
    const ax=x(18.1),ay=y(roof)
    function path(X,Y,u,v){
      c.fillStyle='#252048a8';c.fill(new Path2D('M'+X+' '+Y+'L'+u+' '+v+'v62L'+X+' '+(Y+62)+'Z'))
      for(let i=0;i<8;i++){const w=(i+.5)/8;dot(c,X+(u-X)*w,Y+(v-Y)*w+60,12,'#29254cbc')}
      c.save();c.setLineDash([8,6]);stroke(c,blue,5,X,Y,u,v);c.restore()
    }
    function awning(X,Y,len,color){
      stroke(c,'#804121',13,X-23,Y,X+200,Y)
      const drop=len*50
      for(let i=0;i<7;i++){
        c.fillStyle=i%2?paper:color
        const a=X+i*29
        c.fill(new Path2D('M'+a+' '+Y+'h30l'+(-drop*.42)+' '+drop+'v17q-15 15 -30 0v-17Z'))
      }
      stroke(c,ink,6,X-5-drop*.42,Y+drop,X+209-drop*.42,Y+drop)
    }
    c.fillStyle='#a4522933';c.fillRect(0,0,1672,941)
    dot(c,305,800,28,paper);dot(c,305,800,21,'#215392');dot(c,305,800,16,'#ffc027')
    path(a,b,j,h)
    path(k,l,ax,ay)
    stroke(c,paper,12,j-17,h+6,j+14,h+6)
    awning(j,h,(seam-red.x)/2.5,'#bd3127');awning(ax,ay,green.depth,'#175d54')
    if(!s.cloth){
      stroke(c,'#713e20',4,1284,138,1602,138)
      g.crop('props',42,17,742,455,1354,107,262,161)
    }
    for(const [x,y,color,n] of [[349,740,'#b32b24',s.red],[j+45,h-32,'#08614c',s.green]]){
      dot(c,x,y,26,'#633116');dot(c,x,y,22,'#fed585');dot(c,x,y,18,color)
      const angle=n*.82
      stroke(c,paper,5,x,y,x+16*Math.cos(angle),y+16*Math.sin(angle))
      dot(c,x,y,6,'#f4c354')
    }
    if(p.towel){path(ax,ay,1455,187);for(let i=0;i<5;i++)stroke(c,'#93c8ef96',5,ax+27*i,ay+14-i*6,ax+27*i,ay+47-i*6)
      if(!s.cloth)Sunset.hand(g,1506,394+Math.sin(t*2)*7,.69)}
    const px=p.pos<6?305+(j-305)*p.pos/5:p.pos<8?j+(ax-j)*(p.pos-5)/2:1445
    const py=p.pos<6?800+(h-800)*p.pos/5:p.pos<8?h+(ay-h)*(p.pos-5)/2:187
    g.crop('props',1200,510,270,328,p.pos>0?ax+76:a+4,(p.pos>0?ay:b)-103,100,108)
    const pxFruit=clamp(680-(s.reduced?0:Math.max(0,t-(s.rooms.wall?.drop??0))*160),289,680)
    stroke(c,'#7138327a',14,pxFruit,786,pxFruit+109,798)
    stroke(c,'#14234891',12,pxFruit,785,pxFruit-62,756)
    dot(c,pxFruit,767,21,'#e97531');dot(c,pxFruit-4,762,14,'#ffac50')
    stroke(c,'#3a6624',6,pxFruit,749,pxFruit+12,742)
    g.nina(px,py,154)
    if(p.mode)type(c,836,785,g.line(p.mode==='red'?266:294),34)
  }
}
})()
