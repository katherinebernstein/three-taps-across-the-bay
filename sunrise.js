;(()=>{
'use strict'
const scenes=window.Sunset.scenes
window.Sunset.recordings={33:'nonna'}
const W=1672,H=941, clip=(x,a,b)=>Math.max(a,Math.min(b,x))
let interior, spatial, target, near, start, kick, walk, turn, aim, onAir, rise, scratch, song, shutters, served, showTitle
function close(g){g.p.view='';g.refresh()}
function view(g,id){g.p.view=id;g.refresh()}
function comment(g,id,lines,done){
  if(g.p[id]){done?.();return}
  g.p[id]=true
  g.say(lines,done)
}
function call(g,done){
  if(g.p.called){done?.();return}
  g.p.called=true
  g.say([33,34,35],done)
}
function down(g){
  call(g,()=>{
    g.s.notebook=g.s.pencil=g.s.down=true
    g.p.pipGone=true
    g.go('kitchen')
  })
}
function look(g){
  showTitle=!g.s.titleSeen
  if(!g.p.open){
    shutters=g.t
    g.sound.spot?.(31.04,.55,.38)
  }
  g.p.open=true
  g.s.titleSeen=true
  view(g,'bay')
  if(showTitle)comment(g,'sun',[30],()=>call(g))
  else call(g)
}
function upSpots(g){
  const {s,p}=g
  return [
    [270,402,124,42,()=>{view(g,'photo');s.photo=true;comment(g,'fish',[44])}],
    !s.down&&[470,229,168,58,()=>{kick=g.t;view(g,'girls');comment(g,'kick',[60])}],
    [740,265,175,p.open?29:26,()=>look(g)],
    [1000,414,121,p.pipGone?65:'Pip',()=>{
      view(g,'sketch')
      if(!p.pipGone)comment(g,'desk',[['Nina','Pip, you’re sitting on my drawing.']])
    }],
    [1226,334,103,50,()=>{view(g,'wardrobe');comment(g,'book',[55])}],
    [1486,428,145,37,()=>down(g)]
  ].filter(Boolean)
}
function tune(g){
  if(g.s.broadcastDone||onAir===g.s)return
  const s=g.s
  onAir=s
  g.broadcast(()=>{
    onAir=null
    if(g.s!==s)return
    s.broadcastDone=s.radioHeard=true
    g.note(97)
    if(s.captions&&s.scene==='kitchen')g.ping(g.line(87))
    g.sound.spot?.(15.31,.17,.35)
    g.refresh();g.save()
  })
}
function greet(g){
  if(!g.s.broadcastDone){tune(g);return}
  if(!g.p.hello){
    g.say([88,89,90,91],()=>{served=g.t;g.p.hello=true;g.refresh()})
  }else if(!g.p.chat){
    g.say([108,109,110,111,112],()=>{g.p.chat=true;g.goal(114);g.refresh()})
  }else plates(g)
}
function plates(g){
  const {p}=g
  if(p.promise){view(g,'plate');comment(g,'mast',[173]);return}
  if(!p.chat)return greet(g)
  const reply=lines=>g.say([...lines,130,131,133],()=>{
    kick=g.t
    g.say([135,137,138,139],()=>{
      p.promise=true
      g.goal(140,1680)
      g.note(1572)
      g.ping(g.line(141))
      g.refresh()
    })
  })
  g.say([115,116,117,118],()=>g.choose(['Nina','…'],[
    [120,()=>reply([120,121,122])],[123,()=>reply([123,124,125,126,127])]
  ]))
}
function collect(g){
  g.sound.spot?.(15.31,.32,.5)
  g.s.plates=true
  g.go('home')
}
function ready(s){return s.spread&&!s.plates&&!s.set}
function kitchenSpots(g){
  const {s,p}=g
  return [
    [109,420,102,'Go upstairs',()=>g.go('bedroom')],
    [286,337,90,156,()=>{s.caseSeen=true;view(g,'pantry')}],
    [437,469,64,150,()=>{view(g,'soup');comment(g,'soup',[151,152,153])}],
    [585,398,87,102,()=>{if(s.broadcastDone)g.say([103])}],
    !p.promise&&[761,319,94,p.chat?114:93,()=>greet(g)],
    p.hello&&!p.crust&&[725,508,83,146,()=>comment(g,'crust',[148,149])],
    !s.plates&&!s.set&&[1008,485,115,ready(s)?398:p.promise?172:p.chat?114:93,()=>ready(s)?collect(g):plates(g)],
    [1200,563,92,165,()=>{
      view(g,'flour')
      if(!s.flour){s.flour=true;g.note(1598);g.say([167,168,169])}
    }],
    [1485,391,146,p.promise?142:p.chat?114:93,()=>{
      if(!p.promise)return greet(g)
      s.started=true
      g.go('home')
    }]
  ].filter(Boolean)
}
function inspect(g){
  const {p,s}=g, back=['esc',p.view==='wardrobe'?56:p.view==='flour'?170:'Step away',()=>close(g)]
  const a=(label,fn)=>[['f',label,fn],back]
  switch(p.view){
    case 'photo':return a(45,()=>{g.sound.page?.();view(g,'back');g.note(1595);comment(g,'caught',[47])})
    case 'back':return [['f','Put it down',()=>close(g)],['1',48,()=>{g.sound.page?.();view(g,'photo')}],back]
    case 'girls':return s.shoe?[back]:a(61,()=>{s.shoe=true;g.sound.note(5);close(g)})
    case 'sketch':
      return [...(!p.pipGone?[['f',68,()=>{
        p.pipGone=true;scratch=g.t;g.sound.purr?.()
        if(s.captions)g.ping(g.line(69))
        g.refresh()
      }]]:[]),...(!s.pencil?[[p.pipGone?'f':'1',71,()=>{
        s.pencil=true;g.say([['Nina','There’s my pencil. I’ve been looking for that.']])
      }]]:[]),back]
    case 'pantry':return a(158,()=>{view(g,'tag');comment(g,'caseTag',[160,161,162,163])})
    default:return [back]
  }
}
function scene(up){
  const spots=up?upSpots:kitchenSpots
  function next(g){
    if(up)return 37
    if(ready(g.s))return 398
    return g.p.promise?142:g.p.chat?114:93
  }
  function nearest(g){
    return spots(g).reduce((a,b)=>Math.abs(g.p.x-a[0])<=Math.abs(g.p.x-b[0])?a:b)
  }
  function moveTo(g,spot){
    const offset=spot[3]===165?0:g.p.x<spot[0]?-50:50
    const door=spatial&&(spot[0]>1400||spot[0]===109)
    target={x:spot[0]+(door?0:offset),y:door?625:spatial?702:726,action:spot[3],at:spot[0]}
    if(door&&Math.abs(g.p.x-spot[0])>78)target={x:spot[0],y:688,then:target}
  }
  return {
    title:up?'Nina’s room':'The kitchen',
    enter(g){
      const {s,p}=g
      start=g.t;song=0;rise=scratch=kick=shutters=served=-99
      walk=false;target=null;turn=aim=0;near=null
      p.x??=up?355:156;p.y??=724;p.dir??=1
      if(up&&!p.awake){
        g.sound.spot?.(1.32,.95,.41)
        if(s.captions)g.ping(g.line(20))
      }else if(up&&!s.started&&s.goal!==140)g.goal(36,1676)
      if(!up){
        if(s.started||s.cloth||s.spread||s.plates||s.set){
          p.promise=p.chat=p.hello=s.radioHeard=s.broadcastDone=true
        }
        if(!p.promise)g.goal(p.chat?114:93,p.chat?undefined:1676)
        tune(g)
      }
    },
    actions(g){
      if(up&&!g.p.awake)return [['f',23,()=>{
        g.p.awake=true;rise=g.t;g.sound.note(7);g.goal(36,1676);g.ping(g.line(24))
      }]]
      if(g.p.view)return inspect(g)
      if(!up&&!g.s.broadcastDone)return [['f','Skip the broadcast',()=>g.skipRadio()],['1','Go upstairs',()=>g.go('bedroom')]]
      const item=nearest(g),goal=next(g)
      const actions=[['f',item[3],()=>moveTo(g,item)]]
      if(!up){
        if(item[0]===761&&g.p.hello&&!g.p.crust)actions.push(['1',146,()=>moveTo(g,spots(g).find(i=>i[3]===146))])
        if(item[3]===398)actions.push(['1',172,()=>plates(g)])
      }
      if(goal!==item[3]){
        const main=spots(g).find(i=>i[3]===goal)
        if(main)actions.push(['2',goal,()=>moveTo(g,main)])
      }
      return actions
    },
    key(g,k){
      const p=g.p
      if(up&&!p.awake)return false
      const rotate=k==='q'||k==='e'
      if(p.view&&(rotate||['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown'].includes(k)))close(g)
      if(!rotate)return false
      aim=clip(aim+(k==='q'?.315:-.315),-.72,.72)
      return true
    },
    drag(g,dx){
      if(up&&!g.p.awake)return
      if(g.p.view)close(g)
      aim=clip(aim+dx*.0028,-.72,.72)
    },
    click(g,x,y){
      if(up&&!g.p.awake){this.actions(g)[0][2]();g.refresh();return}
      if(g.p.view){
        const {p,s}=g
        const options=inspect(g)
        if(p.view==='sketch'){
          if(!p.pipGone&&x>592&&x<1077&&y>125&&y<692)return options[0][2]()
          if(!s.pencil&&x>1200&&x<1470&&y>378&&y<716)return options.find(a=>a[1]===71)?.[2]()
        }else if(p.view!=='bay'){
          const [w,h]=({wardrobe:[400,315],girls:[750,245],pantry:[252,315]})[p.view]||[455,310]
          if(Math.abs(x-836)<w&&Math.abs(y-407)<h)return options[0][2]()
        }
        close(g)
        return
      }
      if(spatial){
        const hit=interior.pick(x,y,spots(g))
        if(hit?.item)moveTo(g,hit.item)
        else if(hit)target=hit
        return
      }
      const sn=Math.sin(turn),cs=Math.cos(turn)
      const wallX=(x-836-323*sn)/cs+836,wallY=y-(wallX-836)*sn*.133
      const dx=x-836-323*sn, dz=(y-646)/.26
      const floorX=836+(cs*dx+sn*dz)/(cs*cs+.133/.26*sn*sn)
      const floorY=646+(cs*dz*.26-.133*sn*dx)/(cs*cs+.133/.26*sn*sn)
      x=wallX;y=wallY
      const hit=spots(g).filter(([u,v,r])=>Math.abs(u-x)<r&&Math.abs(v-y)<r*1.7)
        .sort(([u,v],[a,b])=>Math.hypot(u-x,v-y)-Math.hypot(a-x,b-y))[0]
      if(hit)moveTo(g,hit)
      else target={x:clip(floorX,90,1572),y:clip(floorY,682,784)}
    },
    draw(g){
      const {p,s,t,keys}=g, dt=Math.min(.08,g.dt)
      const held=(a,b)=>+(keys.has(a)||keys.has(b))
      let dx=held('d','arrowright')-held('a','arrowleft'),dy=held('s','arrowdown')-held('w','arrowup')
      const rot=held('q','q')-held('e','e')
      walk=false
      if(up&&!p.awake&&!g.busy){
        const age=t-start
        if(song===0&&age>1.1){g.sound.spot?.(15.31,.29,.4,.8);song++}
        if(song===1&&age>1.5){g.sound.spot?.(15.31,.29,.4,1.15);song++}
        if(song===7&&age>4&&s.captions&&!g.p.awake)g.ping(g.line(21))
        if(song>=2&&song<12&&age>2+(song-2)*.44)g.sound.note([0,1,2,3,4,5,6,4,6,5][song++-2],0,.27)
      }
      if((!up||p.awake)&&!g.busy){
        if((dx||dy||rot)&&p.view==='bay')close(g)
        if(!p.view){
          aim=clip(aim+rot*dt*1.36,-.72,.72)
          turn+=s.reduced?aim-turn:(aim-turn)*(1-Math.exp(-dt*11))
          if(dx||dy)target=null
          if(target){
            dx=target.x-p.x;dy=(target.y-p.y)*(spatial?5:1)
            if(Math.hypot(dx,dy)<Math.max(1,dt*405)){
              const here=target
              target=here.then||null
              p.x=here.x;p.y=here.y;dx=dy=0
              if(here.at){
                p.dir=Math.sign(here.at-p.x)||p.dir
                const item=spots(g).find(i=>i[0]===here.at&&i[3]===here.action)
                if(item){
                  item[4]()
                  if(p!==g.p)return
                  g.refresh();g.save()
                }
              }
            }
          }
          if(dx||dy){
            const v=dt*405/Math.hypot(dx,dy)
            const x=clip(p.x+dx*v,75,1580)
            const entrance=spatial&&(x>1400||!up&&x<165)
            const y=clip(p.y+dy*v/(spatial?5:1),entrance?625:682,784)
            if(Math.abs(dx)>0.05)p.dir=Math.sign(dx)
            if(p.x!==x||p.y!==y){g.sound.step?.(false);walk=true}
            p.x=x;p.y=y
          }
          const action=nearest(g)[0]
          if(action!==near){near=action;g.refresh()}
          if(up&&!p.called&&p.x>1330&&!target&&!g.busy)call(g)
          if(!up&&s.broadcastDone&&!p.hello&&!g.busy&&(Math.abs(p.x-761)<94||Math.abs(p.x-1008)<115||p.x>1350)){
            target=null;greet(g)
          }
        }
      }
      paint(g,up,spots(g))
    }
  }
}
scenes.bedroom=scene(true)
scenes.kitchen=scene(false)

const ink='#392138',milk='#fff0c0', brass='#ffce62',green='#236263'
let c
function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function oval(x,y,w,h,color){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=color;c.fill()}
function path(d,color,width){
  const p=new Path2D(d)
  if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke(p)}
  else{c.fillStyle=color;c.fill(p)}
}
function local(x,y,s,fn,a=0){
  c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore()
}
function shade(y,h,...colors){
  const v=c.createLinearGradient(0,y,0,y+h)
  colors.forEach((color,i)=>v.addColorStop(i/(colors.length-1),color))
  return v
}
function line(x,y,str,size,color=ink){
  c.font='italic bold '+size+'px Georgia';c.textAlign='center';c.fillStyle=color;c.fillText(str,x,y)
}
function wood(x,y,w,h){
  rect(x-3,y-3,w+6,h+6,'#4b2030')
  rect(x,y,w,h,shade(y,h,'#fee08b','#bc6033','#773025'))
  rect(x,y+3,w,2,'#fff3b8')
}
function girls(g,x,y,s,all){
  const f=g.s.reduced?0:Math.sin(Math.PI*clip((g.t-kick)*1.4,0,1))
  local(x,y,s,()=>{
    path('M-420 0Q0 32 420 0',milk,4)
    for(let i=0;i<6;i++)local(i*125-314,10+6*Math.sin(i*.65),1,()=>{
      oval(0,17,18,18,ink);oval(-17,16,10,10,ink)
      path('M-13 29L-31 85L33 85L13 29Z',ink)
      path('M-47 50L0 37L47 50 M11 82L18 119H27',ink,12)
      local(-12,80,1,()=>{
        path('M0 0L-3 39',ink,11)
        if(all||g.s.shoe||i!==2)path('M-3 39L-16 39',ink,13)
      },f*1.1)
      path('M-16 29L23 29L-11 39L-55 30L-38 20Z','#e13a23')
    },-.03+f*.09)
    if(!all&&!g.s.shoe)oval(-98,183,14,8,ink)
  })
}
function plate(x,y,s,ship){
  local(x,y,s,()=>{
    oval(0,7,153,153,ink);oval(0,0,153,153,shade(-150,300,'#fffdcf','#d4c794'))
    for(let i=0;i<32;i++)local(0,0,1,()=>oval(0,136,9,4,green),i*Math.PI/16)
    oval(0,0,115,115,green);oval(0,0,110,110,milk)
    if(!ship)return
    path('M-82 31H82L53 60H-44Z M-5 -74H1V35H-5Z M-11 -49L-65 23H-11Z M9 -58L61 23H11Z M-13 -72H9V-64H-13Z',green)
    path('M-69 64Q-45 74 -19 64T24 64T65 64',green,5)
    oval(-5,-84,4,5,ink);path('M-7 -70V-79L-13 -84M-6 -77L3 -80',ink,3)
    path('M-10 -87H1',green,3)
  })
}
function paint(g,up,spots){
  c=g.c
  const {p,s,t}=g, z=s.reduced?0:t,age=t-start
  if(interior===undefined)interior=Platform.interior?.()??null
  const opening=p.open?(s.reduced?1:clip((g.t-shutters)*2.4,0,1)):0
  const waking=up&&!p.awake?1:up&&!s.reduced?clip(1-(t-rise)*1.35,0,1):0
  spatial=interior?.draw(g,up,z,spots,turn,walk,opening,waking,served,kick)
  if(spatial){
    const veil=c.createRadialGradient(836,427,392,836,441,1020)
    veil.addColorStop(0,'#37133800');veil.addColorStop(1,'#280f3277')
    rect(0,0,W,H,veil)
    if(up&&!p.awake&&!s.reduced)rect(0,0,W,H,'rgba(22,8,34,'+clip(1.2-age*.5,0,1)+')')
    if(p.view&&(p.view!=='bay'||opening===1))detail(g,z)
    return
  }
  c.save()
  c.lineCap='round'
  if(up&&!s.reduced){
    const r=p.awake?clip(1-(t-rise)*1.35,0,1):1
    const scale=1+r*r*(3-2*r)*.84
    c.translate(0,530*(1-scale));c.scale(scale,scale)
  }
  const sn=Math.sin(turn),cs=Math.cos(turn),tilt=.133*sn
  const X=x=>836+(x-836)*cs+323*sn,Y=x=>646+(x-836)*tilt
  rect(0,0,W,H,'#391d32')
  c.save();c.transform(cs,tilt,-sn,.26*cs,X(0),Y(0))
  g.image('pavers',-2100,-2,6100,3260)
  rect(-2100,0,6100,3260,shade(0,1750,'#341635a8','#3620394f','#241336a1'))
  c.restore()
  if(Math.abs(sn)>.00001){
    const left=sn>0,x=left?0:W
    c.save()
    c.transform(-sn,.26*cs,0,1,X(x),Y(x)-646)
    rect(0,-581,1700,1228,'#773d38')
    g.image('calce',0,-580,1700,1228)
    g.crop('atelier',left?0:1050,55,479,890,4,43,410,603)
    wood(437,185,249,320)
    g.image(left?'summer':'ferry',448,198,227,294)
    wood(0,605,1700,42)
    const corner=c.createLinearGradient(0,0,800,0)
    corner.addColorStop(0,'#1e1031bf');corner.addColorStop(.4,'#4722405e');corner.addColorStop(1,'#170c29bc')
    rect(0,-580,1700,1228,corner)
    c.restore()
  }
  c.save();c.transform(cs,tilt,0,1,X(0),Y(0)-646)
  c.beginPath();c.rect(-1,-242,1674,890);c.clip()
  g.image('calce',-80,-241,1840,941)
  rect(-80,-241,1840,941,shade(-242,941,'#34113688','#67213825','#331c45a6'))
  wood(-80,605,1840,42)
  g.image('atelier',up?220:308,-1,up?940:1010,646)
  if(up){
    g.crop('atelier',25,71,408,677,-118,8,338,600)
    rect(219,0,16,660,'#10062852')
  }
  for(let i=0;i<4;i++)rect(-78,647+i*4,1828,10,'#3c123d29')
  if(up){
    const closed=p.open?(s.reduced?0:clip(1-(g.t-shutters)*2.4,0,1)):1
    if(closed>0){
      g.crop('shutters',142,380,122,375,508,62,183*closed,337)
      g.crop('shutters',264,380,121,375,874-183*closed,62,183*closed,337)
    }
    wood(1107,128,244,515);wood(1093,96,272,38)
    g.crop('doorway',540,360,446,657,1116,142,225,476)
    g.crop('atelier',30,0,402,174,1105,0,244,96)
    for(let i=0;i<2;i++){
      rect(1126+i*111,157,90,345,'#0a2f3a49')
      oval(1220+22*i,428,8,10,brass)
    }
    wood(231,345,86,101);g.image('ferry',239,353,70,84)
    if(!s.down)girls(g,459,199,.43,!p.kick)
    g.crop('workshop',64,213,729,342,810,433,312,214)
    g.image('rooftops',901,451,184,39)
    if(!p.pipGone)g.crop('props',1200,510,270,328,929,329,128,154)
    wood(1360,68,268,573)
    rect(1373,83,242,562,shade(95,546,ink,'#8c4031','#ffcd70'))
    g.crop('calce',250,230,388,914,1373,83,242,549)
    rect(1373,83,242,562,shade(95,546,'#321327e0','#4e182989','#ffb7521a'))
    wood(1430,171,125,161)
    g.crop('vespers',25,21,1460,975,1438,181,109,142)
    for(let i=0;i<6;i++){
      wood(1374,551+i*16,239,16)
      if(i<5)rect(1374,563+i*16,239,4,'#59193290')
    }
    c.save();c.beginPath();c.rect(1363,80,260,563);c.clip()
    stairs(1389,414,207,182)
    c.restore()
    rect(1368,80,252,27,shade(80,26,'#251128aa','#25112800'))
    rect(1351,635,277,12,'#2a122e8f')

  }else kitchen(g,z)
  c.restore()
  if(up){
    c.save();c.transform(cs,tilt,0,1,X(0)-sn*112,Y(0)-646+29*cs-29)
    bed(g);c.restore()
  }
  c.save();c.transform(cs,tilt,0,1,X(0),Y(0)-646)
  if(!up||p.open)path('M530 385L890 385L1422 941H685Z',shade(390,525,'#ffefab00','#febe4b36','#fff3ad66'))
  else{
    const dx=s.reduced?0:Math.max(0,6-age)*48
    local(dx,0,1,()=>path('M587 244L631 243L-131 663L-281 673Z','#ffefae39'))
    rect(-1000,-240,3800,1700,shade(0,941,'#14103159','#220e3238','#29122b42'))
  }
  c.restore()
  const dark=c.createRadialGradient(826,404,375,826,404,931)
  dark.addColorStop(0,'#20163500');dark.addColorStop(1,'#21102f92');rect(-65,0,1802,941,dark)
  if(!s.reduced)for(let i=0;i<42;i++)oval(604+i*9+43*Math.sin(i+t*.42),125+(i*59-t*17%570+570)%570,i%3+1,2,'#fff7b788')
  if(!up||p.awake){
    const x=X(p.x)-(p.y-646)*sn/.26
    const y=p.view==='flour'?476:Y(p.x)+(p.y-646)*cs
    c.save();c.translate(x-p.x,0)
    oval(p.x-27,y-3,p.view==='flour'?45:126,11,'#2f143e69')
    g.nina(p.x,y,272+(p.y-682)*.63,p.dir,walk)
    c.restore()
  }
  if(!p.view&&!g.busy&&(!up||p.awake)){
    c.save();c.transform(cs,tilt,0,1,X(0),Y(0)-646)
    for(const [x,cy] of spots){
      const y=!up&&x===761?205:cy
      const near=Math.abs(p.x-x)<110
      if(near||g.keys.has('shift')){
        oval(x,y,12,12,ink);oval(x,y,8,8,milk);oval(x,y,4,4,'#cd5d20')
      }
    }
    c.restore()
  }
  c.restore()
  if(up&&!p.awake){
    rect(0,0,W,H,'rgba(22,8,34,'+(s.reduced?0:clip(1.2-age*.5,0,1))+')')
  }
  if(p.view&&(p.view!=='bay'||s.reduced||g.t-shutters>=.42))detail(g,z)
}
function bed(g){
  wood(-72,334,94,358);wood(-72,609,460,70)
  oval(172,675,288,35,'#33183886')

  oval(111,497,168,73,shade(439,139,'#fffbdc','#d4925d'))
  if(!g.p.awake)local(116,471,.83,()=>{
    g.crop('nina',185,500,240,161,-124,-86,240,161)
    if(!g.s.reduced&&g.t-start<5){
      oval(25,6,15,15,'#f5a973');oval(54,4,9,12,'#ffc580')
      path('M15 8Q26 16 34 7M49 7Q55 11 61 6','#643233',3)
    }
  },-1)
  const quilt='M-66 540Q120 553 192 463Q277 453 385 515L426 666Q342 707 205 665T-66 684Z'
  path(quilt,shade(450,230,'#ffc451','#d34029','#70162c'))
  c.save();c.clip(new Path2D(quilt))
  for(let i=-2;i<14;i++)path('M'+(i*40)+' 455l-70 247','#ffdc78bb',6)
  g.crop('details',0,14,713,230,-48,532,452,138)
  c.globalAlpha=.27;c.globalCompositeOperation='overlay';g.image('calce',-40,440,500,300)
  c.restore()
  wood(377,460,26,233);oval(390,451,21,21,brass)
}
function stairs(x,y,w,h){
  local(x,y,1,()=>{
    for(let i=0;i<5;i++){
      const a=i*w/5,b=i*h/5
      rect(a-5,b,11,172,'#67362a');rect(a-3,b+2,2,168,brass)
      oval(a,b+29,10,14,'#7b4725');oval(a,b+24,9,9,'#df9237')
    }
    const d='M0 0L'+w+' '+h
    path(d,ink,18);path(d,'#a95933',13);path(d,'#f9b955',4)
    oval(0,0,14,16,brass)
  })
}
window.Sunset.stillKitchen=g=>{
  c=g.c
  c.save()
  c.lineCap='round'
  g.image('calce',-80,-330,1840,1070)
  g.image('pavers',-80,640,1840,625)
  g.image('atelier',308,-1,1010,646)
  kitchen(g,g.s.reduced?0:g.t,true)
  c.restore()
}
function kitchen(g,z,quiet=false){
  const {s,p}=g
  g.crop('home',384,124,318,743,1343,46,300,603)
  wood(1320,25,24,625);wood(1641,25,24,625)
  wood(1319,36,335,23)
  wood(-56,95,376,557)
  rect(-20,121,211,519,ink)
  for(let i=0;i<9;i++)wood(-11,570-i*38,198-i*12,37)
  stairs(-4,120,186,337)
  g.crop('doorway',550,374,210,644,203,118,122,507);oval(300,382,9,10,brass)
  if(quiet)girls(g,930,192,.45,false)
  else {
    if(p.hello)girls(g,843,171,.5,false)
    g.crop('workshop',113,597,570,380,504,336,171,125)
    if(!s.broadcastDone)oval(623,393,20,20,'#ffe475c7')
    if((!s.broadcastDone&&Math.abs(p.x-761)<150)||[89,90,91].includes(g.current)){
      c.save()
      c.clip(new Path2D('M678 475Q725 439 697 369L672 340Q663 318 669 294L686 309L708 324L727 384L750 379L743 355L727 322L740 277L767 265Q807 271 823 298L840 331L868 344L886 383L898 478Z'))
      g.crop('visitor',928,238,464,469,647,250,254,248)
      c.restore()
    }else if(!s.cloth)g.crop('supper',0,18,388,840,663,198+1.5*Math.sin(z*2),210,449)
  }
  wood(353,490,789,151)
  g.crop('atelier',537,523,903,230,363,522,770,114)
  wood(337,479,820,49)
  c.save()
  c.clip(new Path2D('M369 438Q385 410 419 405Q423 394 432 404Q488 403 492 431L484 446L480 475Q451 503 390 482L379 452Z'))
  g.crop('wave',263,358,153,132,368,401,129,91)
  c.restore()
  for(let i=0;i<6;i++)oval(440+13*Math.cos(z+i*5),400-(z*38+13*i)%68,8,19,'#fff6de33')
  if(!quiet){
    path('M873 494L950 497L914 507L870 506Z','#dce3cc')
    path('M826 499L875 500','#4b2932',13)
    for(let i=0;i<3;i++)local(794+i*28,475+12*(i%2),1,()=>{
      c.save()
      c.clip(new Path2D('M-17 -1Q-17 -13 -6 -16L-4 -23L3 -16Q17 -11 16 4Q9 20 -7 16Q-20 10 -17 -1Z'))
      g.crop('wave',823,724,59,65,-22,-27,41,46)
      c.restore()
    },i*.32)
    const bread=p.crust?733:!p.hello?1009:698+(s.reduced?0:311*clip(1-(g.t-served)*1.8,0,1))
    oval(bread,489,p.crust?37:53,24,shade(465,50,'#ffde83','#b55320'))
    for(let i=0;i<3;i++)path('M'+(bread-17+i*17)+' 472l-9 15','#a95422',4)
    if(!s.plates&&!s.set&&p.hello){local(0,480,1,()=>{c.scale(1,.35);plate(926,40,.2,false);plate(988,40,.2,false);plate(1065,38,.26,true)})}
  }
  rect(1140,503,136,138,milk);wood(1132,477,155,27)
  rect(1141,505,134,132,shade(505,135,'#b9773999','#ffd76611','#81382191'));line(1208,578,'Farina',26,green)
  for(let i=0;i<2;i++)rect(1141,513+i*105,134,4,green)
  wood(1156,164,127,15)
  c.save()
  c.clip(new Path2D('M1188 178H1203L1209 201L1230 209L1237 239L1223 305L1201 322L1182 302L1188 248L1177 216Z'))
  g.crop('doorway',1113,154,137,292,1177,178,62,145)
  c.restore()
  path('M1287 228V355Q1291 402 1323 351L1356 330',ink,5)
  path('M1323 352Q1368 310 1369 350T1323 352','#c52422',9)
}
function detail(g,z){
  const {p,s}=g
  c.save()
  c.lineCap='round'
  rect(0,0,W,H,'#261532b8')
  switch(p.view){
    case 'bay':
      g.crop('home',0,0,1230,692,0,0,W,H)
      oval(785,425,78,78,'#e75925');oval(785,418,73,73,brass)
      for(let i=0;i<24;i++)local(785,418,1,()=>path('M-8 -69L6 -102L8 -67','#ffba29'),Math.PI*i/12)
      oval(762,401,6,7,ink);oval(806,401,6,7,ink)
      path('M785 428Q750 403 733 429Q739 454 785 430Q830 454 835 423Q810 407 785 428',ink)
      if(!showTitle)break
      rect(0,45,W,270,shade(45,270,'#28224700','#27234788','#28224700'))
      Sunset.mark(c,836,54,.6)
      break
    case 'photo':
      local(836,402,1,()=>{
        rect(-408,-294,816,577,milk)
        g.image('ferry',-382,-262,764,510)
      },-.036)
      break
    case 'back':
      local(836,409,1,()=>{
        rect(-425,-285,850,570,milk)
        line(0,-65,'Nina’s first fish.',52)
        line(0,10,'I only held the bucket.',49)
        line(132,134,'Love, Mamma.',44)
      },.05)
      break
    case 'wardrobe':
      wood(447,96,778,602)
      rect(478,122,708,551,shade(122,553,'#dd8846','#ffd18a','#e6a86a'))
      for(let i=0;i<3;i++){
        const y=540-157*i
        path('M469 '+y+'l141 '+(i===2?-12:0),ink,4)
        line(870,y+9,g.line(52+i),37)
      }
      break
    case 'girls':
      rect(83,217,1506,446,shade(217,446,'#f0cf8d','#fff6c7','#d6b57a'))
      girls(g,835,303,1.6,false);break
    case 'sketch':
      local(826,416,1,()=>{
        c.shadowColor='#120d23c9';c.shadowBlur=25;c.shadowOffsetY=18
        wood(-694,-339,1388,688)
        c.shadowColor='transparent'
        c.save();c.globalAlpha=.22;c.globalCompositeOperation='multiply'
        g.image('pavers',-694,-339,1388,688);c.restore()
        for(let y=-216;y<330;y+=131)path('M-693 '+y+'h1386','#5d291f70',3)
        c.shadowColor='#44202ad0';c.shadowBlur=10;c.shadowOffsetY=5
        rect(-455,-300,910,602,milk)
        c.shadowColor='transparent'
        g.image('rooftops',-455,-300,910,602)
        local(160,46,1,()=>{
          c.globalAlpha=.57
          for(let j=0;j<5;j++){
            oval(j,5+j*.6,19,14,'#301e305a')
            for(let i=0;i<4;i++)oval(-18+i*13+j,-10-10*Math.sin(i*1.1),5,8,'#33213760')
          }
        },-.41)
        if(!s.pencil)local(493,232,1,()=>{
          rect(-5,-6,190,31,'#44202688');rect(-3,-3,182,24,ink);rect(0,0,175,17,brass)
          rect(0,11,175,6,'#db772f');rect(0,2,175,2,'#fff4a2')
          path('M-33 8L0 0V17','#f6d7a0');path('M-33 8L-20 5V12',ink)
        },-1.1)
        if(!p.pipGone){
          oval(2,216,197,37,'#522e3347')
          g.crop('props',1200,510,270,328,-182,-212,348,464)
        }else if(!s.reduced&&g.t-scratch<1.1){
          const f=(g.t-scratch)/1.1
          c.save()
          c.translate(-80-1040*f,168-82*Math.sin(Math.PI*f));c.scale(-1,1)
          g.crop('walkcat',443*(Math.floor(f*8)%4),0,442,443,-232,-312,469,469)
          c.restore()
        }
      },-.035)
      break
    case 'plate':plate(836,395,1.9,true);break
    case 'flour':
      g.image('calce',330,93,1012,308)
      wood(304,91,1063,29);wood(304,371,1063,29)
      for(let i=0;i<3;i++){
        oval(772+i*58,242-16*Math.sin(i*1.2),14,12,milk)
        oval(770+i*58,238-16*Math.sin(i*1.2),14,12,ink)
      }
      break
    case 'soup':
      oval(836,410,363,269,ink)
      oval(836,396,353,261,brass)
      oval(836,396,328,239,shade(156,480,'#7e301b','#dd611d','#ffbe19'))
      for(let i=0;i<38;i++){
        const a=i*2.41+z*.12,r=Math.sqrt(i)*46
        local(836+r*Math.cos(a),396+r*.66*Math.sin(a),.62+.24*Math.sin(i*6),()=>{
          path('M0 -22L6 -7L20 -5L11 4L13 20L0 12L-13 20L-11 4L-20 -5L-6 -7Z',milk)
        },a)
      }
      break
    case 'pantry':
    case 'tag':
      wood(680,127,275,512)
      rect(691,144,253,482,shade(142,484,'#9f231e','#c5452b','#6e1a26'))
      path('M758 125V92H877V125',brass,15)
      for(let i=0;i<2;i++)wood(670,217+331*i,293,33)
      for(let i=0;i<2;i++)local(1040,120,1,()=>{
        wood(0,0,41,433)
        for(let j=0;j<39;j++)rect(0,14+j*10,j%5===0?27:13,3,ink)
      },.17*i)
      path('M892 249L920 384','#ed452c',12)
      oval(920,391,22,23,brass);oval(920,391,12,13,ink)
      path('M920 410V475H944M920 451H940',brass,12)
      oval(849,671,152,18,'#180f20d3')
      if(p.view==='tag')local(832,365,1,()=>{
        rect(-490,-81,980,170,milk)
        line(0,23,g.line(159),34)
      },-.07)
      break
  }
  c.restore()
}
})()
