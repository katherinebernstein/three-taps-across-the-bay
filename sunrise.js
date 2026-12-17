;(()=>{
'use strict'
const scenes=window.Sunset.scenes
const W=1672,H=941, clip=(x,a,b)=>Math.max(a,Math.min(b,x))
let interior, spatial, target, near, start, kick, walk, turn, aim, onAir, rise, scratch, song, shutters, served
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
  const firstLook=!g.s.titleSeen
  if(!g.p.open){
    shutters=g.t
    g.sound.spot?.(31.04,.55,.38)
  }
  g.p.open=true
  g.s.titleSeen=true
  view(g,'bay')
  if(firstLook)comment(g,'sun',[30],()=>call(g))
  else call(g)
}
function upSpots(g){
  const {s,p}=g
  return [
    [270,402,124,42,()=>{view(g,'photo');s.photo=true;comment(g,'fish',[44])}],
    !s.down&&[470,229,168,58,()=>{kick=g.p.kick?-99:g.t;view(g,'girls');comment(g,'kick',[60])}],
    [740,265,175,p.open?29:26,()=>look(g)],
    [1000,414,121,p.pipGone?65:'Pip',()=>{
      view(g,'sketch')
      if(!p.pipGone)comment(g,'desk',[2000])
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
    case 'girls':return s.shoe?[back]:a(61,()=>{s.shoe=true;g.sound.note(5);g.refresh()})
    case 'sketch':
      return [...(!p.pipGone?[['f',68,()=>{
        p.pipGone=true;scratch=g.t;g.sound.purr?.()
        if(s.captions)g.ping(g.line(69))
        g.refresh()
      }]]:[]),...(!s.pencil?[[p.pipGone?'f':'1',71,()=>{
        s.pencil=true;g.say([2001])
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
    inspection:g=>!!g.p.view,
    title:up?'Nina’s room':'The kitchen',
    enter(g){
      const {s,p}=g
      g.art?.(up?'harbor':'lenscase')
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
      aim+=(k==='q'?1:-1)*Math.PI/10
      return true
    },
    drag(g,dx){
      if(up&&!g.p.awake)return
      if(g.p.view)close(g)
      aim+=dx*Math.PI/1000
    },
    click(g,x,y){
      if(up&&!g.p.awake){this.actions(g)[0][2]();g.refresh();return}
      if(g.p.view){
        const {p}=g
        const options=inspect(g)
        if(p.view==='sketch')return sketchClick(g,x,y,options)
        if(p.view==='pantry'&&x>=405&&x<=980&&y<897)return options[0][2]()
        if(p.view!=='bay'&&p.view!=='pantry'){
          const [w,h]=({wardrobe:[400,315],girls:[750,245]})[p.view]||[455,310]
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
          aim+=rot*dt*1.65
          if(!spatial)aim=clip(aim,-.72,.72)
          turn+=s.reduced?aim-turn:(aim-turn)*(1-Math.exp(-dt*11))
          const cs=Math.cos(turn),sn=Math.sin(turn)
          if(dx||dy){
            target=null
            if(spatial)[dx,dy]=[dx*cs+dy*sn,dy*cs-dx*sn]
          }
          if(target){
            dx=target.x-p.x;dy=(target.y-p.y)*(spatial?3.2:1)
            if(Math.hypot(dx,dy)<Math.max(1,dt*405)){
              const here=target
              target=here.then||null
              p.x=here.x;p.y=here.y;dx=dy=0
              if(here.at){
                p.dir=Math.sign((here.at-p.x)*cs+sn*200)||p.dir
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
            const y=clip(p.y+dy*v/(spatial?3.2:1),spatial?625:682,784)
            const across=spatial?dx*cs-dy*sn:dx
            if(Math.abs(across)>.05)p.dir=Math.sign(across)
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
      if(!up&&g.current&&!p.view&&!s.cloth){
        const angle=clip((p.x-761)*.0008,-.42,.42)
        if(Math.cos(turn-angle)<.88)turn=aim=angle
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
function slipper(ctx){
  const shoe=new Path2D('M-22 2Q-21 -4 -13 -4H-9Q-3 0 2 -3L6 -7Q9 -6 8 6Q4 10 -19 8Q-24 8 -22 2Z')
  ctx.fillStyle='#cc2419';ctx.fill(shoe)
  ctx.strokeStyle='#591c27';ctx.lineWidth=1.5;ctx.stroke(shoe)
  ctx.strokeStyle='#601523';ctx.lineWidth=2.7;ctx.stroke(new Path2D('M-21 6Q-13 9 7 7'))
  ctx.strokeStyle='#ae1c19';ctx.lineWidth=3;ctx.stroke(new Path2D('M-9 1Q-10 -12 4 -5L6 -2'))
  ctx.strokeStyle='#ff9571';ctx.lineWidth=1.7;ctx.stroke(new Path2D('M-18 0Q-16 -2 -13 -1'))
  ctx.fillStyle='#ffce64';ctx.fill(new Path2D('M0 -4a2 2 0 1 0 4 0a2 2 0 1 0 -4 0'))
}
window.Sunset.paperFoot=(ctx,dir,shod,patched)=>{
  ctx.save()
  ctx.scale(-dir,1)
  const sock=new Path2D('M-6 -19H6V1Q7 6 1 6L-16 5Q-21 4 -18 0Q-15 -3 -6 -4Z')
  ctx.fillStyle='#fffae0';ctx.fill(sock)
  ctx.strokeStyle=ink;ctx.lineWidth=1.6;ctx.stroke(sock)
  ctx.fillStyle='#d78254';ctx.fillRect(-5,-16,10,1.8)
  if(shod){
    if(patched)ctx.rotate(-.21)
    slipper(ctx)
  }
  ctx.restore()
}
function girls(g,x,y,s,all){
  const age=g.s.reduced?2:g.t-kick
  const f=Math.sin(Math.PI*clip(age*1.4,0,1))
  const fall=clip((age-.27)*2.3,0,1)
  const loose=!all&&!g.s.shoe&&g.p.view==='girls'
  local(x,y,s,()=>{
    path('M-420 0Q0 32 420 0',milk,4)
    for(let i=0;i<6;i++){
      const offset=i*125-314, drop=16-offset*offset/11025
      local(offset,drop,1,()=>{
        oval(0,17,18,18,ink);oval(-17,16,10,10,ink)
        path('M-13 29L-31 85Q-2 90 33 85L13 29Z',ink)
        path('M-47 50L0 37L47 50',ink,12)
        for(const dir of [-1,1])local(13*dir,80,1,()=>{
          path('M0 0L'+(dir*6)+' 38',ink,11)
          oval(0,0,3.3,3.3,brass)
          const missing=dir<0&&i===2
          local(dir*6,39,1,()=>Sunset.paperFoot(c,dir,!missing||all||g.s.shoe||loose&&!fall,missing&&g.s.shoe))
        },dir<0?f*1.1:0)
        path('M-16 29L23 29L-11 39L-55 30L-38 20Z','#d32b21')
        path('M-47 29L-25 31L-11 35L14 30','#ff814b',1.7)
        path('M-3 -4V6H3V-4Z','#b7773a')
        oval(0,3,2,2,brass)
      },-.03+f*.09)
    }
    if(loose&&fall){
      const bounce=Math.abs(Math.sin(clip((age-.707)*3.9,0,1)*Math.PI))*8
      local(-116-19*fall,106+77*fall*fall-bounce,1,()=>slipper(c),1.05-1.17*fall)
    }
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
window.Sunset.shipPlate=(ctx,x,y,k)=>{c=ctx;plate(x,y,k,true)}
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
    if(waking>0&&waking<1)rect(0,0,W,H,'rgba(34,11,29,'+clip(1.23-Math.abs(waking-.58)*3,0,1)+')')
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
window.Sunset.stillKitchen=(g,nudge=0)=>{
  c=g.c
  c.save()
  c.lineCap='round'
  g.image('calce',-80,-330,1840,1070)
  g.image('pavers',-80,640,1840,625)
  g.image('atelier',308,-1,1010,646)
  kitchen(g,g.s.reduced?0:g.t,true,nudge)
  c.restore()
}
function kitchen(g,z,quiet=false,nudge=0){
  const {s,p}=g
  g.crop('home',384,124,318,743,1343,46,300,603)
  wood(1320,25,24,625);wood(1641,25,24,625)
  wood(1319,36,335,23)
  wood(-56,95,376,557)
  rect(-20,121,211,519,ink)
  for(let i=0;i<9;i++)wood(-11,570-i*38,198-i*12,37)
  stairs(-4,120,186,337)
  g.crop('doorway',550,374,210,644,203,118,122,507);oval(300,382,9,10,brass)
  if(s.scene==='supper'){
    g.crop('indigo',542,93,762,727,624,52,393,368)
    g.crop('portonight',490,10,430,862,1344,60,296,591)
  }
  if(quiet)girls(g,930,192,.45,false)
  else {
    if(p.hello)girls(g,843,171,.5,false)
    g.crop('workshop',113,597,570,380,504,362,171,125)
    if(!s.broadcastDone)oval(623,419,20,20,'#ffe475c7')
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
  c.save();c.translate(nudge,0)
  rect(1140,503,136,138,milk);wood(1132,477,155,27)
  rect(1141,505,134,132,shade(505,135,'#b9773999','#ffd76611','#81382191'));line(1208,578,'Farina',26,green)
  for(let i=0;i<2;i++)rect(1141,513+i*105,134,4,green)
  c.restore()
  wood(1156,164,127,15)
  c.save()
  c.clip(new Path2D('M1188 178H1203L1209 201L1230 209L1237 239L1223 305L1201 322L1182 302L1188 248L1177 216Z'))
  g.crop('doorway',1113,154,137,292,1177,178,62,145)
  c.restore()
  path('M1287 228V355Q1291 402 1323 351L1356 330',ink,5)
  path('M1323 352Q1368 310 1369 350T1323 352','#c52422',9)
}
let desktop,projection,deskTilt
function sketchAngle(g){
  if(!g.p.pipGone)return 0
  const f=g.s.reduced?1:clip((g.t-scratch-1)/.65,0,1)
  return f*f*(3-2*f)
}
function pencilPose(tilt){
  const far=.82+.16*tilt,near=1.23-.15*tilt
  const project=(x,y)=>{
    const f=y*far/(952*near-y*(near-far))
    return [836+(x-800)*(far+(near-far)*f),246-288*tilt+f*(522+377*tilt)]
  }
  const [x,y]=project(1315,772),[u,v]=project(1440,467)
  return [(x+u)/2,(y+v)/2,Math.atan2(v-y,u-x),Math.hypot(u-x,v-y)/262]
}
function sketchClick(g,x,y,options){
  const inside=(u,v,w,h)=>Math.hypot((x-u)/w,(y-v)/h)<1
  if(!g.p.pipGone&&(inside(744,202,113,146)||inside(808,337,130,168)||inside(869,473,187,148)))return options[0][2]()
  const [u,v,a,length]=pencilPose(sketchAngle(g)),cs=Math.cos(a),sn=Math.sin(a)
  if(!g.s.pencil&&Math.abs((x-u)*cs+(y-v)*sn)<132*length+37&&Math.abs((y-v)*cs-(x-u)*sn)<57)return options.find(item=>item[1]===71)?.[2]()
  close(g)
}
function drawingBoard(g){
  const picture=g.art('rooftops'),texture=g.art('calce')
  if(!picture||!texture)return
  const board=document.createElement('canvas')
  board.width=1600;board.height=952
  const b=board.getContext('2d')
  const glow=b.createRadialGradient(432,170,80,591,384,1150)
  glow.addColorStop(0,'#ffa853');glow.addColorStop(.6,'#bb6029');glow.addColorStop(1,'#692e24')
  b.fillStyle=glow;b.fillRect(0,0,1600,952)
  b.lineCap='round'
  for(let i=0;i<1300;i++){
    const y=i*67.73%952,x=i*117.7%1940-340
    b.lineWidth=1+i%6;b.strokeStyle=['#ffe7aa31','#6c1d1f30','#8b391c24'][i%3]
    b.beginPath();b.moveTo(x,y);b.bezierCurveTo(x+91,y+13*Math.cos(i),x+215,y+7*Math.sin(i*5),x+385,y+4*Math.sin(i));b.stroke()
  }
  for(const y of [158,364,535,732,889]){
    b.fillStyle='#74242a88';b.fillRect(0,y,1600,4)
    b.fillStyle='#ffda8d88';b.fillRect(0,y+4,1600,2)
  }
  b.save();b.globalCompositeOperation='overlay';b.globalAlpha=.36
  b.drawImage(texture,0,0,1600,952);b.restore()
  b.fillStyle='#5220313b'
  b.beginPath();b.moveTo(0,60);b.lineTo(560,952);b.lineTo(0,952);b.fill()
  b.beginPath();b.moveTo(1040,0);b.lineTo(1600,720);b.lineTo(1600,0);b.fill()
  b.translate(770,477);b.rotate(-.063)
  b.shadowColor='#331329ad';b.shadowBlur=15;b.shadowOffsetY=9;b.shadowOffsetX=4
  b.fillStyle=milk;b.fillRect(-510,-340,1020,685);b.shadowColor='transparent'
  b.drawImage(picture,-510,-340,1020,680)
  b.translate(-54,145);b.rotate(-.41)
  b.fillStyle='#33213781'
  b.beginPath();b.ellipse(0,6,21,15,0,0,Math.PI*2);b.fill()
  for(let i=0;i<4;i++){
    b.beginPath();b.ellipse(-21+i*14,-10-10*Math.sin(i*1.1),5,8,0,0,Math.PI*2);b.fill()
  }
  return board
}
function deskSurface(g,tilt,back,front){
  desktop??=drawingBoard(g)
  if(!desktop){rect(0,back,W,front-back,'#a9572b');return}
  if(!projection){
    projection=document.createElement('canvas')
    projection.width=W;projection.height=H
  }
  if(tilt!==deskTilt){
    deskTilt=tilt
    const b=projection.getContext('2d'),far=.82+.16*tilt,near=1.23-.15*tilt
    b.clearRect(0,0,W,H)
    // Sample each screen row in perspective so the planks and paper share a vanishing point.
    for(let y=Math.max(0,back);y<front;y++){
      const f=(y-back)/(front-back),scale=far+(near-far)*f
      const sy=952*near*f/scale,dy=952*near*far/((front-back)*scale*scale)
      b.drawImage(desktop,0,sy,1600,dy,836-800*scale,y,1600*scale,1)
    }
  }
  c.drawImage(projection,0,0)
}
function pip(g){
  const walking=g.p.pipGone,f=(g.t-scratch)/1.1
  if(walking&&(g.s.reduced||f>=1))return
  const x=walking?798-1100*f:836
  const sprite=walking?['walkcat',443*(Math.floor(f*9)%4),0,442,443,-226,-344,442,443]:['props',1200,510,270,328,-144,-281,270,328]
  function cat(){
    local(0,0,walking?1.44:1.8,()=>{
      if(walking)c.scale(-1,1)
      g.crop(...sprite)
    })
  }
  local(x,539,1,()=>{
    c.save();c.transform(1,0,-.94,-.29,0,2)
    c.globalAlpha=walking?.43*clip((1-f)*6,0,1):.43
    c.filter='blur(6px)';cat();c.restore()
    c.save();c.filter='blur(7px)'
    oval(14,5,walking?196:154,28,'#3013298a')
    if(!walking){
      oval(40,31,115,16,'#331528b0')
      oval(-81,1,47,11,'#1f1026ed')
    }
    c.restore()
    cat()
  })
}
function sketch(g){
  const tilt=sketchAngle(g),back=Math.round(246-288*tilt),front=Math.round(768+89*tilt)
  g.art('walkcat')
  g.image('calce',0,back-462,W,1100)
  c.save();c.filter='blur(3px)'
  g.crop('atelier',1604,202,345,512,-332,back-490,649,988)
  c.restore()
  rect(0,0,W,front,shade(0,front*.68,'#2a153653','#45173525','#321736bf'))
  path('M-200 -300L605 -300L1230 485L373 485Z','#fff3c73d')
  path('M658 -300L718 -300L1203 310L1142 310Z','#ffedba2c')
  rect(0,front,W,H-front,'#512426')
  g.crop('workshop',249,345,312,59,0,front+29,W,193)
  g.crop('workshop',226,322,532,21,-8,front-3,W+16,59)
  rect(0,front+42,W,H-front,shade(front+42,165,'#210f22ad','#32112844','#160e20ae'))
  deskSurface(g,tilt,back,front)
  rect(0,front-2,W,3,'#fff1a676')
  local(1345+32*tilt,back+85+32*tilt,.69,()=>{
    c.save();c.filter='blur(7px)'
    oval(17,0,134,27,'#230d24a3')
    oval(-5,-6,74,16,'#280f28cd')
    path('M-64 10L169 67L198 15L40 -13Z','#3315275e')
    c.restore()
    g.crop('workshop',810,561,222,430,-135,-420,222,430)
  })
  if(!g.s.pencil){
    const [x,y,a,length]=pencilPose(tilt)
    local(x,y,1,()=>{
      c.scale(length,1)
      c.save();c.shadowColor='#482032c9';c.shadowBlur=9;c.shadowOffsetX=10;c.shadowOffsetY=8
      path('M-132 0L-91 -15H129V15H-91Z',ink);c.restore()
      path('M-124 0L-90 -12V12Z','#ffdfa2')
      path('M-133 0L-115 -6V6Z',ink)
      rect(-91,-12,218,24,brass);rect(-91,5,218,7,'#d9661d');rect(-91,-8,218,4,'#fff5b9')
      rect(93,-12,34,24,shade(-12,24,'#be4d26','#ff9884','#c7332b'))
      rect(76,-12,19,24,shade(-12,24,'#7a5134','#ffedb9','#796239'))
      rect(79,-12,2,24,'#5b3825');rect(90,-12,2,24,'#5b3825')
    },a)
  }
  pip(g)
  const edge=c.createRadialGradient(836,425,452,836,425,953)
  edge.addColorStop(0,'#39213800');edge.addColorStop(1,'#200e2d85')
  rect(0,0,W,H,edge)
}
function detail(g,z){
  const {p}=g
  c.save()
  c.lineCap='round'
  rect(0,0,W,H,'#261532b8')
  switch(p.view){
    case 'bay':
      Sunset.harbor(g,true)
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
        path('M469 '+y+'l106 '+(i===2?-12:0),ink,4)
        line(876,y+9,g.line(52+i),35)
      }
      break
    case 'girls':
      rect(83,217,1506,446,shade(217,446,'#f0cf8d','#fff6c7','#d6b57a'))
      girls(g,835,303,1.6,false);break
    case 'sketch':sketch(g);break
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
      g.cover('lenscase')
      if(p.view==='tag')local(1301,391,1,()=>{
        const tag='M-230 -181L232 -181L267 -147V170L-258 169V-143Z'
        c.save();c.shadowColor='#170b1aba';c.shadowBlur=23;c.shadowOffsetY=15
        path(tag,shade(-180,356,'#cf9a59','#ffedc0','#f7d8a0','#d5974f'));c.restore()
        c.save();c.clip(new Path2D(tag));c.globalCompositeOperation='multiply';c.globalAlpha=.22
        g.image('calce',-310,-212,697,404);c.restore()
        path('M-215 -164H220L249 -135V153H-240V-136Z','#9b622c',2)
        oval(0,-138,19,19,'#9e5b27');oval(0,-138,15,15,brass);oval(0,-138,10,10,'#403125')
        const words=g.line(159).split('. ')
        line(0,-52,words[0]+'.',39,'#343643')
        path('M-186 -27H188','#aa6635',2)
        line(0,39,words[1]+'.',54,'#7a2e1e')
        line(0,112,words[2],36,'#343643')
      },.037)
      break
  }
  c.restore()
}
})()
