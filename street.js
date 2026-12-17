;(()=>{
'use strict'
const {scenes}=Sunset
const {clamp,spawn,walkInput,walk,safe,followCamera,altitude,roof,tip,seam,rise,shadeStart,upperShade}=Platform.streets
let world,resources,preview,canvas,hero,target,markers=[],mouseX,focus,walkClock=0
let still,turn=0,cardFrontAt=0
const ink='#192f42',paper='#ffedc9',blue='#84e5ff',tau=Math.PI*2
const here=(g,k)=>g.s.scene===k
const back=(g,label='Step away')=>['esc',label,()=>{g.p.detail='';g.mainGoal()}]
const go=(g,key,label,name)=>[key,label,()=>g.go(name)]
const opt=(g,key,label,id)=>[key,label,()=>{g.p.detail=id}]
const say=(g,key,label,...ids)=>[key,label,()=>g.say(ids)]
function type(c,x,y,text,size=32,color=paper){
  c.save();c.font='italic '+size+'px Georgia';c.textAlign='center';c.fillStyle=color;c.shadowColor=color===paper?'#140c22':'transparent';c.shadowBlur=color===paper?8:0;c.fillText(text,x,y);c.restore()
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
  g.p.detail='supper'
  s.bread=false
  g.say([403,404,405,407,408,409,410,411],()=>{
    g.music(null);g.note(1577)
    g.say([413,414,415,417],()=>{
      g.note(1579)
      ask(g,null,[[419,420,421],[422,423,424,425]],()=>{
        g.sound.note(4,0,.45)
        g.say([429,431,432,433,434,435,436,437,439,440,441,443,444,445,446,448,449,450],()=>{
          g.note(1580);g.sound.spot(15.31,.24,.5)
          g.say([452],()=>{g.p.detail='';s.told=true;g.mainGoal()})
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
const snapTime=.48,rollTime=1.65
function spill(g){
  g.p.drop=g.t+snapTime
  g.sound.spot(12.8,.61,.7)
  g.say([240,241],()=>{
    const timeToStop=Math.max(0,rollTime-(g.t-g.p.drop))
    g.say([243],()=>{
      g.say([247,248,249],()=>{g.mainGoal();g.note(1573)},1.96)
    },timeToStop+1.24)
  })
}
function wall(g){
  const {s,p}=g
  const exits=[go(g,'esc','The terrace','home')]
  if(s.festival)exits.unshift(go(g,'3','The piazza','piazza'))
  if(s.hatch)return [go(g,'f','Bruno’s iron steps','backstage'),go(g,'1',314,'garden'),...exits]
  if(s.cloth)return [go(g,'f',s.greeted?314:313,s.greeted?'garden':'home'),!p.peach&&['1',858,()=>{p.peach=true;g.say([860,861,862])}],...exits].filter(Boolean)
  if(!s.gust)return [['f',236,()=>{
    g.say([237,238],()=>{
      s.gust=true;s.red=2;s.green=-3
      spill(g)
    })
  }],...exits]
  if(!s.festival)exits.unshift(['3','Watch the peach again',()=>spill(g)])
  const inspect=['1',251,()=>{s.looked=true;g.mainGoal();g.say([252])}]
  const crank=['f',265,()=>g.go('line')]
  if(!s.looked)return [['f',251,inspect[2]],['1',265,crank[2]],say(g,'2',253,254),...exits]
  return [crank,inspect,say(g,'2',253,254),...exits]
}
function focusPoints(g){
  const {s,p}=g
  if(p.detail)return []
  if(here(g,'home'))return [
    [5.52,-.31,5.37,92,691,'gate',()=>p.detail='gate'],
    !s.calledDown&&[-5,-.02,4.31,1599,511,'cooking',()=>s.unbolted?g.go('afterkitchen'):s.procession?door(g):g.go('kitchen')],
    [-.55,-.38,5.81,1041,603,'table',()=>s.procession?g.say([173]):s.cloth&&!s.festival?home(g)[0][2]():g.say([194])],
    [2.32,-.24,6.9,633,515,'sea',()=>p.detail='rail'],
    s.cloth&&!s.procession&&[-2.49,.37,5.51,1340,545,'rosa',()=>home(g)[s.festival?2:0][2]()]]
  if(here(g,'wall'))return [
    (!s.cloth||!p.peach&&!s.hatch)&&[19.65,2.09,1.42,1421,340,'market',()=>wall(g)[s.cloth?1:0][2]()],
    !s.cloth&&[16.71,.99,.32,624,417,'handle',()=>s.gust?g.go('line'):wall(g)[0][2]()]]

  if(here(g,'garden'))return [
    [11.19,roof+.91,-4.63,145,522,'rooflight',()=>s.procession?garden(g)[0][2]():s.festival?garden(g)[1][2]():g.say([346])],
    [13.51,roof+.5,-4.81,542,528,'bench',()=>p.detail='bench'],[14.96,roof+1.37,-5.75,865,457,'swing',()=>p.detail='swing'],
    [18.33,roof+1.56,-5.11,1285,440,'lens',()=>p.detail='lens']]
  const {carriage,rail}=Platform.streets
  const car=carriage(hero.lift)
  return [[24.26,1.56,.42,412,420,'water',()=>p.detail='water'],!s.below&&[26.57,1.42,.2,1175,405,'prints',()=>g.go('printshop')],
    (!s.below||s.train)&&[car.x+rail.length/2,car.y+rail.length/2*rail.rise-1.49,rail.depth,1463,373,'train',()=>g.go('railway')]]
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
  if(id==='wall'){hero.x=17.25;g.art('walkcat');g.art('wall')}
  if(id==='home'){
    hero.x=.36
    for(const key of ['glass','vespers','meridian','harbor'])g.art(key)
  }
  if(id==='garden'){
    hero.yaw=.32
    for(const key of ['swing','pier','headlands','lens','bloom'])g.art(key)
  }
  if(id==='piazza'){
    hero.x=27.1;hero.yaw=-.56
    hero.lift=s.train?0:(s.rooms.railway?.at??.36)/2
  }
  if(g.from===id&&p.position){
    Object.assign(hero,p.position)
    Object.assign(hero,safe(hero,hero.x,hero.z,false))
  }
  hero.runner=-2;hero.dusk=0
  preview=a;target=null;focus=null;markers=[]
  p.lens??=1
  g.mainGoal()
  if(id==='home'&&s.cloth&&!s.greeted)greet(g)
  else if(id==='home'&&!s.titleSeen){s.titleSeen=true;g.say([30])}
  else if(id==='garden'&&!s.greeted)greet(g)
  else if(id==='piazza'&&!p.heard){p.heard=true;g.say([511,512])}
}
// The painted gate sits on the left and the kitchen takes up more of the frame than in 3D.
const terracePixel=x=>836-x*(x<0?170:94)
const terracePosition=pixel=>(836-pixel)/(pixel>836?170:94)
function step(g,id){
  const {p,s,dt,keys}=g
  const d=(a,b)=>Number(keys.has(a))-Number(keys.has(b))
  const right=d('d','a')+d('arrowright','arrowleft'),forward=d('w','s')+d('arrowup','arrowdown')
  const a=hero
  if(right||forward)target=null
  a.yaw+=(d('q','e')*dt*1.63)
  const {x,z}=a
  if(id==='home'&&(!resources||s.flat)){
    const pixel=terracePixel(x),pace=360*dt
    const dx=target?terracePixel(target.x)-pixel:Math.sign(right||-forward)*pace
    if(Math.abs(dx)<=pace)target=null
    walk(a,terracePosition(pixel+clamp(dx,-pace,pace)),z,false)
  }else if(target){
    const dx=target.x-x,dz=target.z-z,len=Math.hypot(dx,dz),ratio=clamp(dt*4/len,0,1)
    if(len<.03)target=null
    else walk(a,x+dx*ratio,z+dz*ratio,false)
  }else walkInput(a,right,forward,dt*3.61,false)
  const [lo,hi]=({home:[-4,7.95],wall:[8.06,21.95],piazza:[22.01,47.75],garden:[10.65,21.45]})[id]
  a.x=clamp(a.x,lo,hi)
  const movement=Math.hypot(a.x-x,a.z-z)
  a.walking=movement>.0001
  if(a.walking){
    const toe=!a.room?.47:0
    a.slope=Math.sign(altitude({...a,x:a.x+(a.x>x?toe:0)})-altitude({...a,x:x+(a.x<x?toe:0)}))
    a.heading=Math.atan2(a.x-x,z-a.z)
    if(Math.floor((a.distance+movement)/.47)!==Math.floor(a.distance/.47))g.sound.step(false)
    a.distance+=movement
  }
  if(a.walking||keys.has('q')||keys.has('e')){
    p.position={x:a.x,z:a.z,yaw:a.yaw,heading:a.heading}
    if(g.t-walkClock>.8){walkClock=g.t;g.save()}
  }
  if(id!=='garden'&&a.walking&&((a.x===hi&&(id!=='piazza'||!s.below||s.concert))||(a.x===lo&&id!=='home'))){
    if(a.x===hi&&id==='home'&&!s.gust){p.detail='gate';target=null;g.keys.clear();g.refresh();return}
    const dest=a.x===hi?(id==='home'?'wall':id==='piazza'?'bandstand':s.festival?'piazza':null):id==='piazza'?'wall':'home'
    if(dest){target=null;g.go(dest)}
  }
}
function art3d(g,id,view,pose=hero){
  if(!resources||g.s.flat)return false
  if(!world){
    try{world=Platform.view(canvas,resources)}catch(e){console.warn(e);resources=null;return false}
  }
  const {s}=g,a=preview
  Object.assign(a,{laid:!!s.spread,placed:s.set&&!s.spoon,cloth:!!s.cloth,indoors:!s.cloth||s.procession,gate:!!s.gate,concert:!!s.concert,platesOut:!!s.set})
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
function pavingCloseup(g){
  const {c}=g
  g.crop('calce',0,230,1254,327,0,0,1672,436)
  c.save()
  c.transform(1,-.033,-.36,1,0,416)
  g.image('pavers',0,0,1930,819)
  const edge=c.createLinearGradient(0,-88,0,104)
  edge.addColorStop(0,'#822a1200');edge.addColorStop(.45,'#772d2366')
  edge.addColorStop(.46,'#47111fbb');edge.addColorStop(.5,'#501a2959');edge.addColorStop(1,'#62233100')
  c.fillStyle=edge;c.fillRect(-50,-88,2000,192)
  c.restore()
}
function fruitShadow(g,x,floor,size,split,roll=0){
  const {c}=g
  c.save();c.translate(x,floor);c.scale(size,size)
  function shadow(angle,length,color){
    c.save();c.rotate(angle);c.scale(length/85,1)
    c.fillStyle=color
    c.fill(new Path2D('M-9 1Q-8 -9 34 -12C72 -15 91 -10 83 -2Q77 11 39 11Q-4 10 -9 1Z'))
    const leaf=Math.max(0,Math.cos(roll)-.5*Math.sin(roll))
    c.translate(68,-8);c.scale(leaf,leaf)
    c.fill(new Path2D('M0 0Q11 -11 23 -7Q14 1 0 0'))
    c.restore()
  }
  shadow(.13,75,'#581b35aa')
  if(split>0)shadow(.13-split*.78,75+split*9,'#1c2252de')
  contact(g,0,0,26)
  c.restore()
}
function peach(g,x,floor,size,roll,lift=0){
  const {c}=g
  c.save();c.translate(x,floor);c.scale(size,size)
  c.translate(0,-19-lift);c.rotate(roll)
  const peach=c.createRadialGradient(-13*Math.sin(roll+.78),-13*Math.cos(roll+.78),1,0,0,23)
  for(const [i,tone] of ['#ffeba4','#ffc358','#ff853e','#e33a28','#831931'].entries())peach.addColorStop(i/4,tone)
  const skin=new Path2D('M-2 -18C-13 -24 -24 -14 -22 -2C-21 8 -11 19 1 20C14 18 23 9 22 -6C21 -19 7 -24 -2 -18Z')
  c.fillStyle=peach;c.fill(skin)
  c.save();c.clip(skin);c.globalCompositeOperation='overlay';c.globalAlpha=.62
  g.crop('calce',823,270,168,154,-23,-22,46,43)
  c.restore()
  c.fillStyle='#9b26248c';c.fill(new Path2D('M-6 -18Q-2 -16 4 -18Q0 -16 1 -13Q9 4 2 16Q9 1 -6 -18'))
  stroke(c,'#733a1b',1.8,-2,-16,-1,-22,1,-24)
  c.fillStyle='#234522';c.fill(new Path2D('M0 -22Q6 -33 24 -27Q14 -16 0 -22'))
  c.fillStyle='#779334';c.fill(new Path2D('M0 -22Q6 -33 24 -27Q10 -28 0 -22'))
  stroke(c,'#e3c45a',.55,0,-22,10,-26,19,-27)
  c.restore()
}
function spillCloseup(g){
  pavingCloseup(g)
  const asking=g.current===243
  const age=g.s.reduced||asking&&!Number.isFinite(g.leadTime)?Infinity:g.t-g.p.drop
  const split=asking?clamp(Math.min(g.leadTime,age-rollTime)/.78,0,1):0
  g.nina(176,500,1360)
  const fruit=[
    [1510,-405,552,2.56,0],
    [1550,715,569,3.66,.08],
    [1800,-345,683,3.86,.12]
  ].map(([start,end,y,size,delay])=>{
    const t=clamp((age-delay)/(rollTime-.08),0,1)
    const d=(start-end)*(1-t)**2
    const bounce=24*Math.max(0,1-t*3)**2*Math.abs(Math.sin(6*t*Math.PI))
    const roll=d/(size*21)
    fruitShadow(g,end+d,y-d*.032,size,end>0?split:0,roll)
    return [end+d,y-d*.032,size,roll,bounce]
  })
  for(const item of fruit)peach(g,...item)
}
function shadowCat(g,right,top,ground){
  const {c}=g
  const t=g.current===247?g.leadTime:Infinity
  const slope=(ground-top)/(right-305),perch=right-162
  if([240,241,243].includes(g.current)){
    g.crop('props',1200,510,270,328,460,ground-100,90,108)
    return
  }
  const crossing=pipPosition(g)
  if(crossing>0){
    const dest=right+101,hem=(seam-shadeStart(g.s.red).x)*10
    const x=perch+(dest-perch)*crossing
    const y=top+slope*(right-perch)*(1-crossing)+hem*crossing-315*crossing*(1-crossing)
    if(crossing<1&&g.art('walkcat')){
      const returning=g.p.pos<2
      const index=Math.floor((returning?1-crossing:crossing)*4)
      c.save();c.translate(x,y);if(returning)c.scale(-1,1)
      g.crop('walkcat',443*index,443,442,443,-77,-117,150,150)
      c.restore()
    }else g.crop('props',1200,510,270,328,dest-46,top+hem-100,90,108)
    return
  }
  if(t<1.74&&g.art('walkcat')){
    const jump=clamp((t-.18)/.72,0,1),run=clamp((t-1.18)/.56,0,1)
    const landing=right-65
    const X=506+Math.min(1,t/.18)*21+(landing-527)*jump+(perch-landing)*run
    const Y=ground-slope*((landing-305)*jump+(perch-landing)*run)-422*jump*(1-jump)
    c.save();c.translate(X,Y)
    if(jump===1&&run===0&&g.art('pip')){
      const turn=clamp((t-.9)/.28,0,1)
      const view=Math.round(Math.abs(2*turn-1))
      if(turn<.5)c.scale(-1,1)
      g.crop('pip',view*434,0,434,724,-29,-81,58,86)
    }else{
      const frame=jump<1?4+Math.floor(jump*4):Math.floor(run*8)%4
      if(jump===1)c.rotate(-Math.atan(slope))
      c.scale(jump<1?.34:-.34,.34)
      g.crop('walkcat',443*(frame%4),443*Math.floor(frame/4),442,443,-226,-344,442,443)
    }
    c.restore()
  }else{
    const y=ground-slope*(perch-305)+12
    g.crop('props',1200,510,270,328,perch-46,y-94,90,108)
  }
}
function drawWorld(g,id){
  const {c,s,p,t}=g
  if(id==='home'){
    if(g.busy||p.detail){hero.walking=false;target=null}
    if((p.detail==='supper'||p.detail==='stay')&&g.art('glass')){
      atTable(g)
      return
    }
  }
  if(id==='wall'&&s.gust&&!s.cloth){
    markers=[]
    const fruit=[240,241,243].includes(g.current)
    const snapping=fruit&&!s.reduced&&t<p.drop&&(g.current!==243||Number.isFinite(g.leadTime))
    if(fruit&&!snapping)spillCloseup(g)
    else{
      c.save()
      const follow=g.current===247?clamp((g.leadTime-.14)/.83,0,1):1
      const zoom=g.current===252?2.96:[247,248,249].includes(g.current)?1+.52*follow*follow*(3-2*follow):1
      c.translate(820*(1-zoom),624*(1-zoom));c.scale(zoom,zoom)
      const red=snapping?2+6*((p.drop-t)/snapTime)**2:s.red??2
      scenes.line.draw({...g,p:{pos:0,mode:'',towel:s.rooms.line?.towel},s:{...s,red,green:s.green??-3}})
      c.restore()
    }
    return
  }
  if(!g.busy&&!p.detail)step(g,id)
  if(!here(g,id))return
  if(s.procession&&(id==='garden'||id==='home')&&s.called||s.procession&&id==='garden')Sunset.chop?.(g,id==='garden'?.43:.26)
  if(p.detail==='rail'||id==='home'&&g.current===173){
    markers=[]
    if(g.art('headlands')&&g.current===188)return brokenPier(g)
    const pose={...hero,x:1.95,z:6.3,yaw:Math.PI,heading:Math.PI}
    if(!art3d(g,id,null,pose))Sunset.harbor(g)
    if(g.current===182||g.current===183)festivalCard(g)
    if(g.current===173){
      c.save()
      c.fillStyle='#261532b8';c.fillRect(0,0,1672,941)
      c.lineCap='round'
      Sunset.shipPlate(c,836,385,2.06)
      c.restore()
    }
    return
  }
  if(p.detail==='water'&&art3d(g,id,{x:24.26,y:1.65,z:3.12,pitch:.153,yaw:0},{...hero,x:24.26,z:3.12})){
    markers=[]
    return
  }
  const native=art3d(g,id)
  if(!native){
    const bg=id==='home'&&s.spread?'dinner':id
    g.cover(bg)
    if(id==='home'&&!s.set){
      // Both paintings include the plates. Borrow the surface below the vase until Nina sets the table.
      for(const [plate,stem] of [[1003,1013],[1115,1104]]){
        c.save();c.beginPath();c.ellipse(plate,612,38,10,0,0,tau);c.clip()
        g.crop(bg,1038,615,38,7,plate-38,602,76,20)
        g.crop(bg,stem-2,603,4,5,stem-2,603,4,5)
        c.translate(stem,608);c.scale(1,.25)
        dot(c,-1,8,10,'#38132055');dot(c,0,0,9,'#faeaf5cf')
        c.restore()
      }
    }
    if(id==='home'&&(s.procession||!s.cloth)){
      // Both terrace paintings include Nonna in front of the open kitchen.
      c.save()
      c.shadowColor='#44162888';c.shadowBlur=18;c.shadowOffsetX=-7;c.shadowOffsetY=6
      g.crop('doorway',250,0,548,1024,1248,0,424,793)
      c.restore()
    }
    const h=hero,dir=Math.sin(h.heading)>=0?1:-1
    if(id==='home')g.nina(terracePixel(h.x),818,302,-dir,h.walking)
    else g.nina(836+((h.x-({wall:17,garden:14,piazza:27})[id])*71)%685,id==='garden'?720:865,302,dir,h.walking)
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
  if(!native&&id==='wall'){
    contact(g,1204,856,154)
    g.crop('vendors',0,0,511,1024,1084,386,240,480)
    if(!s.cloth){
      g.crop('props',877,27,794,413,763,390,423,219)
      g.crop('props',42,17,742,455,1154,102,317,192)
    }
  }
  if(id==='home'&&g.current===30)Sunset.harbor(g)
  if(p.detail)detail(g)
}
for(const [id,choices] of Object.entries({home,wall,garden,piazza})){
  scenes[id]={title:names[id],walk:true,enter:g=>enterWorld(g,id),draw:g=>drawWorld(g,id),
    inspection:g=>['rail','water','photo','wave','bench','lens'].includes(g.p.detail),
    actions(g){if(g.p.detail==='stay')return [['f',458,()=>ada(g)],back(g)];return choices(g)},
    drag(g,dx){
      if(g.p.detail==='rail')return
      if(g.p.detail==='lens'){g.p.lens=clamp(g.p.lens+Math.sign(-dx),0,2);return}
      hero.yaw+=dx*.0027
    },
    click(g,x,y){
      if(g.p.detail)return
      if(id==='wall'&&g.s.gust&&!g.s.cloth){
        if(nearHandle(x,y,redHandle))g.go('line')
        else if(!g.s.festival&&Math.hypot(x-433,y-850)<48)spill(g)
        else wall(g)[0][2]()
        return
      }
      const hit=markers.find(m=>Math.hypot(m.x-x,m.y-y)<38)
      if(hit){hit.fn();return}
      const where=!g.s.flat&&world?.pick(x/836-1,1-y/470.5)
      if(typeof where==='string'){focusPoints(g).find(item=>item&&item[5]===where)?.[6]();return}
      const dest=id==='home'&&(!resources||g.s.flat)?clamp(terracePosition(x),-4,7.95):hero.x+(x-836)/95
      target=where||safe(hero,dest,hero.z,false)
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
function atTable(g){
  if(g.current>=429&&g.current<=432)return Sunset.harbor(g,false,true)
  const {c}=g
  g.cover('glass')
  c.save()
  c.translate(1298,625)
  c.rotate(-.24)
  if(g.current===415||g.current===417)c.clip(new Path2D('M-296 -560H375V-19Q329 -12 274 14L165 29L130 79V433H-296Z'))
  g.crop('supper',45,75,314,738,-284,-560,659,1550)
  c.restore()
  g.crop('nina',1024,0,512,512,-173,149,1166,1166)
  c.save()
  c.clip(new Path2D('M44 940L134 682Q150 636 433 612V570Q389 550 407 453Q451 444 496 453Q512 550 470 570V612Q832 591 1204 612V570Q1160 550 1178 453Q1221 444 1265 453Q1280 550 1240 570V612Q1530 630 1549 690L1628 940Z'))
  g.cover('glass')
  c.restore()
  c.save()
  c.translate(706,629);c.scale(.79,.51)
  c.fillStyle='#70382066'
  c.beginPath();c.ellipse(-19,28,172,35,0,0,tau);c.fill()
  c.clip(new Path2D('M-178 0C-178 -58 178 -58 178 0C178 33 72 57 0 57C-86 57 -178 32 -178 0Z'))
  g.crop('glass',392,662,357,102,-178,-44,357,102)
  c.scale(1,.245)
  c.beginPath();c.arc(0,0,151,0,tau)
  c.strokeStyle='#2b5786';c.lineWidth=9;c.stroke()
  c.restore()
  if(!g.s.spoon){
    c.save()
    c.translate(623,702);c.rotate(-.19)
    const silver=c.createLinearGradient(0,-14,0,14)
    for(const [i,color] of ['#ffe9b7','#506477','#bfcfdf','#fff7d7','#816244'].entries())silver.addColorStop(i/4,color)
    c.fillStyle=silver;c.strokeStyle='#644c48';c.lineWidth=1.8
    c.shadowColor='#71442491';c.shadowBlur=6;c.shadowOffsetY=6
    const spoon=new Path2D('M-127 -6Q-137 0 -127 6L-30 3C-7 25 36 12 31 0C26 -15 -4 -19 -30 -3Z')
    c.fill(spoon);c.stroke(spoon)
    c.restore()
  }
  if(g.current===415||g.current===417)Sunset.terraceSign(g)
}
function festivalCard(g){
  const {c,t}=g
  if(g.current===182)cardFrontAt=t
  const face=g.current===182?1:g.s.reduced?-1:Math.cos(Math.PI*clamp((t-cardFrontAt)/.38,0,1))
  c.save()
  c.fillStyle='#14203888';c.fillRect(0,0,1672,941)
  c.translate(836,364);c.rotate(-.035*face);c.scale(Math.max(.009,Math.abs(face)),1)
  c.shadowColor='#20102abe';c.shadowBlur=30;c.shadowOffsetY=12
  c.fillStyle=paper;c.fillRect(-374,-266,748,532)
  c.shadowColor='transparent'
  if(face>0){
    g.image('vespers',-348,-245,696,464)
    type(c,0,249,g.line(182),27,'#973c24')
  }else{
    c.globalAlpha=.18;g.image('calce',-374,-266,748,532);c.globalAlpha=1
    c.strokeStyle='#ae5532';c.lineWidth=3;c.strokeRect(-354,-246,708,492)
    g.image('meridian',-64,-211,128,128)
    const lines=g.line(183).match(/.{1,32}(?:\s+|$)/g)
    lines.forEach((line,i)=>type(c,0,-17+i*46,line.trim(),34,ink))
  }
  c.restore()
}
function brokenPier(g){
  const {c}=g,t=g.s.reduced?0:g.t
  c.save()
  c.scale(1672/1286,941/724)
  g.crop('headlands',0,0,1286,724,0,0,1286,724)
  c.lineWidth=1.5;c.strokeStyle='#fffddf'
  for(const [x,y] of [[389,498],[414,473],[459,495],[565,474],[609,462]]){
    const wave=(t*.58+x*.031)%1
    c.globalAlpha=.75*Math.sin(Math.PI*wave)
    c.beginPath();c.ellipse(x,y,11+21*wave,3+5*wave,0,-.34,3.56);c.stroke()
  }
  c.restore()
}
function detail(g){
  const {p,c,t}=g
  switch(p.detail){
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
      if(p.detail==='hand')Sunset.hand(g,807+226*Math.sin(t),492,.85)
      break
    case 'swing':{
      const age=Math.max(0,t-(p.swing??-10))
      const angle=g.s.reduced?0:.41*Math.sin(age*2.74)*Math.exp(-age*.52)
      g.cover('lens')
      c.fillStyle='#35193228';c.fillRect(0,0,1672,941)
      g.crop('bloom',0,70,618,500,-165,-330,924,747)
      g.crop('bloom',0,70,618,500,957,-255,838,678)
      c.save();c.translate(836,-132);c.rotate(angle)
      g.image('swing',-348,0,696,1044);c.restore()
      break
    }
    case 'bench':case 'photo':{
      g.cover('garden')
      c.fillStyle='#241533a6';c.fillRect(0,0,1672,941)
      c.save();c.translate(836,423);c.rotate(-.033)
      c.shadowColor='#220f1fdb';c.shadowBlur=26;c.shadowOffsetY=11
      c.fillStyle=paper;c.fillRect(-508,-343,1016,686);c.shadowColor='transparent'
      if(p.detail==='bench')g.image('pier',-492,-328,984,656)
      else{
        c.globalAlpha=.16;g.image('calce',-508,-343,1016,686);c.globalAlpha=1
        type(c,0,-116,g.line(329),45,'#674434')
        stroke(c,'#a58b68',2,-332,-65,332,-65)
        type(c,0,68,'Mirella',49,'#794633')
      }
      c.restore();break
    }
    case 'wave':g.cover('wave');break
    case 'lens':{
      g.crop('headlands',[61,726,1448][p.lens],0,724,724,359,-2,954,954)
      c.save();c.fillStyle='#102534';c.beginPath();c.rect(0,0,1672,941);c.arc(836,471,461,0,tau,true);c.fill('evenodd');c.restore()
      type(c,836,824,g.line(338+p.lens),38);break
    }
    case 'water':g.crop('piazza',227,521,716,403,0,0,1672,941);break
  }
}
for(const id of ['bakery','memorial']){
  const bakery=id==='bakery'
  scenes[id]={title:names[id],
    enter(g){
      for(const key of ['piazza','bloom','ferry','vendors','baker','wall','booth','calce','pavers','doorway'])g.art(key)
      if(bakery&&!g.p.seen){g.say([210,211,212,213],()=>{g.note(1597);g.p.seen=true})}
    },
    draw(g){
      const {c,p}=g
      if(bakery){
        g.crop('piazza',773,435,895,504,0,0,1672,941)
        contact(g,780,838,138);contact(g,1110,838,118)
        if(p.bag&&g.art('baker'))g.crop('baker',504,0,526,1024,617,213,328,640)
        else g.crop('vendors',512,0,518,1024,618,213,324,640)
        g.crop('vendors',1030,0,506,1024,942,213,316,640)
        const drape=x=>20+91*Math.sin(x*Math.PI/1672)
        for(let x=-24;x<1672;x+=106){
          const y=drape(x),end=drape(x+106)
          stroke(c,'#553728',6,x,y,x+106,end)
          c.fillStyle=['#a22824','#184f54','#ffbd32'][Math.round((x+24)/106)%3]
          c.fill(new Path2D('M'+x+' '+y+'L'+(x+97)+' '+end+'l-48 93Z'))
          c.fillStyle='#571f2a45';c.fill(new Path2D('M'+(x+45)+' '+y+'L'+(x+97)+' '+end+'l-48 93Z'))
        }
        contact(g,767,855,191)
        g.crop('booth',396,40,357,389,571,540,390,312)
        g.crop('booth',382,508,773,73,550,504,433,41)
        for(const x of [571,942])g.crop('booth',382,508,773,73,x,544,20,309)
        g.crop('booth',382,508,773,73,570,819,393,32)
        g.crop('details',0,6,715,237,562,542,410,136)
      }else{
        g.crop('calce',65,154,1140,639,0,0,1672,941)
        g.image('pavers',0,757,1672,432)
        g.crop('doorway',0,0,390,1012,0,-10,293,767)
        c.fillStyle='#934b2d';c.fillRect(287,0,41,757)
        c.fillStyle='#f7c189';c.fillRect(288,0,26,757)
        c.fillStyle='#ffe5bc';c.fillRect(287,0,5,757)
        c.save();c.shadowColor='#54251fc9';c.shadowBlur=19;c.shadowOffsetY=10
        c.fillStyle='#7c4127';c.fillRect(535,108,642,592);c.restore()
        c.fillStyle=paper;c.fillRect(552,125,608,558)
        c.strokeStyle='#b38150';c.lineWidth=3;c.strokeRect(562,135,588,538)
        c.save();c.beginPath();c.ellipse(856,313,137,151,0,0,tau);c.clip()
        g.crop('ferry',254,65,566,620,719,162,274,302);c.restore()
        c.strokeStyle='#aa6e39';c.lineWidth=6;c.stroke()
        for(const [i,w] of ['In memory of Lina Bellini','Lost in the storm at the old pier, seven summers ago.','Beloved daughter and mother.'].entries())type(c,836,519+45*i,w,i===1?21:32,ink)
        if(!p.seen)g.crop('bloom',625,0,629,617,606,99,447,417)
        c.save();c.translate(1127,625);c.rotate(p.wet?.035:.56)
        c.shadowColor='#41202172';c.shadowBlur=5;c.shadowOffsetY=6
        stroke(c,'#795533',4,0,0,-6,-83,2,-148,1,-196)
        for(let i=0;i<26;i++){
          const d=i%2?1:-1,y=-31-6*i
          c.save();c.translate(-2-4*Math.sin(i*.22),y);c.rotate(d*(.31+.42*Math.sin(i*2.7)**2))
          const length=25+10*Math.cos(i*4)-.47*i,w=4+Math.sin(i*1.8)
          const leaf=c.createLinearGradient(-w,0,w,0)
          leaf.addColorStop(0,'#22382d');leaf.addColorStop(.48,'#708750');leaf.addColorStop(.6,'#bbbf6a');leaf.addColorStop(1,'#426644')
          c.beginPath();c.ellipse(0,-length*.5,w,length*.62,0,0,tau)
          c.fillStyle=leaf;c.fill();c.restore()
        }
        c.restore()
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
  if(progress(g)<1){
    // Several drag events can arrive before the last foot is planted.
    const turns=(stride.turns??0)+d
    stride.turns=turns
    stride.finish=()=>{if(p.mode===(green?'green':'red'))change(g,turns)}
    return
  }
  const key=green?'green':'red',before=s[key]
  s[key]=clamp(before+d,green?-4:0,green?3:8)
  if(s[key]!==before)g.sound.spot(12.88,.21,.35,1.14)
  if(green?s.green>=0:s.red===8)g.sound.note(green?5:2)
}
const redHandle=[366,766],greenHandle=[1054,330]
const nearHandle=(x,y,[u,v])=>Math.hypot(x-u,y-v)<44
let pipMove,stride
function pipPosition(g){
  const dest=+(g.p.pos>=2)
  if(!pipMove||g.s.reduced)return dest
  return clamp(pipMove.start+(g.t-pipMove.at)*(dest?1:-1)/.42,0,1)
}
function progress(g){
  return !stride||g.s.reduced?1:clamp((g.t-stride.at)/stride.duration,0,1)
}
function foothold(g){
  const fraction=progress(g)
  return fraction===1?g.p.pos:stride.start+(g.p.pos-stride.start)*fraction
}
function onLanding(g,action){
  return ()=>{
    if(progress(g)===1)action()
    else stride.finish=action
  }
}
function climb(g,d){
  const {s,p}=g
  if(d>0&&p.pos===0&&s.red<8)return g.say([285])
  if(d>0&&p.pos===5&&s.green<0)return g.say([298])
  if(d>0&&p.pos===7&&!p.towel)return
  if(d>0&&p.pos===1||d<0&&p.pos===2)pipMove={start:pipPosition(g),at:g.t}
  // Match a quick series of taps without accumulating a queue of unfinished strides.
  const start=foothold(g),target=clamp(p.pos+d,0,8)
  const duration=stride?clamp(Math.max(g.t-stride.at,Math.abs(target-start)*.085),.07,.22):.22
  stride={at:g.t,start,direction:Math.sign(target-start)||d,duration}
  p.pos=target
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
    g.s.red??=2;g.s.green??=-3;g.p.pos??=0
    if(!g.p.pos&&g.from==='wall'&&!g.s.cloth)g.p.mode='red'
    if(g.from!=='wall'||g.p.pos)pipMove=null
    stride=null
    g.goal(281,g.p.pos>0?1688:1684);turn=0
  },
  unsafe:g=>!!(g.p.pos||g.p.mode),
  actions(g){
    const {s,p}=g
    const down=['arrowleft',p.pos===1?282:'Step back',()=>climb(g,-1)]
    const out=['esc','Step away',onLanding(g,()=>g.go('wall'))]
    if(p.mode){
      const drop=()=>{p.mode=''}
      return [['arrowleft','Roll in',()=>change(g,-1)],['arrowright','Roll out',()=>change(g,1)],['f','Let go',drop],['esc','Step away',drop]]
    }
    if(s.cloth)return [go(g,'f',314,'garden'),go(g,'1',315,'wall')]
    if(!p.pos)return [['f',269,()=>climb(g,1)],['1',265,()=>p.mode='red'],out]
    if(p.pos===5&&s.green<0)return [['f',293,()=>p.mode='green'],['arrowright',299,()=>climb(g,1)],down]
    if(p.pos===7&&!p.towel)return [['f',300,onLanding(g,()=>{
      g.sound.spot(12.8,.42,.5);g.say([301,302],()=>{p.towel=true;g.note(1575);g.say([304])})
    })],down]
    if(p.pos===8)return [
      ['f',307,onLanding(g,()=>{s.cloth=true;g.mainGoal();g.sound.page();g.say([309])})],
      ['1',311,onLanding(g,()=>g.say([312]))],down
    ]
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
    if(p.pos===0&&nearHandle(x,y,redHandle)){p.mode='red';return}
    if(p.pos===5&&nearHandle(x,y,greenHandle)){p.mode='green';return}
    const cloth=x>1330&&x<1638&&y>87&&y<290
    if(p.pos===8){
      if(cloth)this.actions(g)[0][2]()
      else if(Math.hypot(x-1506,y-394)<98)this.actions(g)[1][2]()
      else if(x<1320)climb(g,-1)
      return
    }
    if(p.pos===7&&!p.towel&&x>1105&&x<1615&&y>72&&y<289)this.actions(g)[0][2]()
    else if(x<180+(p.pos*140)&&p.pos)climb(g,-1)
    else if(p.pos===5&&s.green<0)p.mode='green'
    else if(p.pos===0&&s.red!==8)p.mode='red'
    else if(p.pos!==7||p.towel)climb(g,1)
  },
  draw(g){
    const {c,p,s,t}=g
    g.cover('wall')
    const ground=865,x=u=>305+(u-tip)*132,y=v=>ground-v*(102+(ground-800)/roof)
    const red=shadeStart(s.red),green=upperShade([0,s.green])
    const a=x(red.x),b=y(red.y),j=x(seam),h=y(rise(seam)),k=x(green.end.x),l=y(green.end.y)
    const ax=x(18.1),ay=y(roof)
    function path(X,Y,u,v){
      c.fillStyle='#201b49b5'
      c.beginPath();c.moveTo(X,Y);c.lineTo(u,v);c.lineTo(u,v+54)
      const count=Math.max(3,Math.round(Math.hypot(X-u,Y-v)/35))
      for(let i=0;i<count;i++){
        const w=(i+.5)/count,q=(i+1)/count
        c.quadraticCurveTo(u+(X-u)*w,v+(Y-v)*w+75,u+(X-u)*q,v+(Y-v)*q+54)
      }
      c.closePath();c.fill()
      c.save()
      c.shadowColor='#9be7ff';c.shadowBlur=9
      stroke(c,blue,3,X,Y,u,v)
      c.restore()
    }
    function awning(X,Y,len,color){
      stroke(c,'#653722',14,X-23,Y,X+208,Y)
      stroke(c,'#d58d48',4,X-23,Y-4,X+208,Y-4)
      const drop=len*50
      for(let i=0;i<7;i++){
        const a=X+i*29
        const tone=c.createLinearGradient(a,Y,a,Y+drop+18),dye=i%2?paper:color
        tone.addColorStop(0,'#682f22');tone.addColorStop(.14,dye)
        tone.addColorStop(.8,dye);tone.addColorStop(1,i%2?'#d3985e':'#4e2720')
        c.fillStyle=tone
        const stripe=new Path2D('M'+a+' '+Y+'h30l'+(-drop*.42)+' '+drop+'v17q-15 15 -30 0v-17Z')
        c.fill(stripe)
        c.save();c.clip(stripe)
        c.globalCompositeOperation='soft-light';c.globalAlpha=.54
        g.crop('calce',267+i*44,265,90,155,a-drop*.42,Y,32+drop*.42,drop+26)
        c.restore()
        c.strokeStyle='#edbb785e';c.lineWidth=1.3;c.stroke(stripe)
      }
      stroke(c,ink,6,X-5-drop*.42,Y+drop,X+209-drop*.42,Y+drop)
    }
    c.fillStyle='#a4522933';c.fillRect(0,0,1672,941)
    contact(g,305,ground,63)
    path(a,b,j,h)
    path(k,l,ax,ay)
    stroke(c,paper,12,j-17,h+6,j+14,h+6)
    awning(j,h,(seam-red.x)/2.5,'#bd3127');awning(ax,ay,green.depth,'#175d54')
    stroke(c,'#713e20',5,1148,132,1390,141,1602,138)
    stroke(c,'#edb364',2,1148,130,1390,139,1602,136)
    if(!s.cloth)g.crop('props',42,17,742,455,1354,111,262,161)
    for(const [x,y,color,n] of [[...redHandle,'#b32b24',s.red],[...greenHandle,'#08614c',s.green]]){
      const metal=c.createLinearGradient(x,y-24,x,y+24)
      ;['#ffda82','#a55920','#6d3216','#f6b653','#8c401a'].forEach((v,i)=>metal.addColorStop(i/4,v))
      dot(c,x-6,y+7,27,'#56152364')
      dot(c,x,y,26,'#452528');dot(c,x,y,24,metal);dot(c,x,y,18,'#3d1927')
      dot(c,x,y+2,16,color)
      const angle=n*.82,u=x+22*Math.cos(angle),v=y+22*Math.sin(angle)
      stroke(c,'#321421',9,x,y+2,u,v+2)
      stroke(c,metal,7,x,y,u,v)
      dot(c,x,y,7,metal);dot(c,x,y,3,paper)
      dot(c,u,v,7,'#4f2417');dot(c,u,v-2,6,metal);dot(c,u-1,v-5,2,paper)
    }
    if(p.towel){path(ax,ay,1455,187);for(let i=0;i<5;i++)stroke(c,'#93c8ef96',5,ax+27*i,ay+14-i*6,ax+27*i,ay+47-i*6)
      if(!s.cloth)Sunset.hand(g,1506,394+(s.reduced?0:Math.sin(t*2)*7),.69)}
    const active=s.scene==='line'
    const fraction=active?progress(g):1
    const facing=active&&stride?stride.direction:1
    const pos=active?foothold(g):p.pos
    const px=pos<5?305+(j-305)*pos/5:pos<7?j+(ax-j)*(pos-5)/2:ax+(1445-ax)*(pos-7)
    const py=pos<5?ground+(h-ground)*pos/5:pos<7?h+(ay-h)*(pos-5)/2:ay+(187-ay)*(pos-7)
    shadowCat(g,j,h,ground)
    if(![240,241,243].includes(g.current)){
      fruitShadow(g,433,ground,.72,1)
      peach(g,433,ground,.72,0)
    }
    if(fraction<1){
      const run=pos<5?(j-305)/5:pos<7?(ax-j)/2:1445-ax
      const rise=pos<5?(ground-h)/5:pos<7?(h-ay)/2:ay-187
      const step=facing>0?pos-Math.floor(pos):Math.ceil(pos)-pos
      g.crossingNina(px,py,154,facing,step,run,facing*rise)
    }else g.nina(px,py,154,facing)
    if(active&&fraction===1&&stride?.finish&&!g.busy){
      const finish=stride.finish
      stride.finish=null
      finish();g.refresh();g.save()
    }
    if(p.mode)type(c,836,785,g.line(p.mode==='red'?266:294),34)
  }
}
})()
