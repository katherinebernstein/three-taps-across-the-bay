;(()=>{
'use strict'
const S=window.Sunset,W=1672,H=941,pi=Math.PI
const hoofbeats=[.23,.46,.79,1.02,1.44]
const ink='#2a1831',cream='#fff0b3',sun='#ffbe47',sea='#1e5b62'
const limit=(n,a=0,b=1)=>Math.max(a,Math.min(b,n))
const ease=x=>limit(x)**2*(3-2*limit(x))
const mix=(x,y,t)=>x+(y-x)*t
const ramp=(t,a=0,b=1)=>ease((t-a)/(b-a))
const arc=(t,a,b)=>Math.sin(pi*limit((t-a)/(b-a)))
let c,time,dragX,dragY,lastMove,failed
function local(x,y,k,fn,angle=0){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);fn();c.restore()
}
function wash(x,y,u,v,...colors){
  const gradient=c.createLinearGradient(x,y,u,v)
  colors.forEach((s,i)=>gradient.addColorStop(i/(colors.length-1),s))
  return gradient
}
const vertical=(y,h,...colors)=>wash(0,y,0,y+h,...colors)
const brass=(y,h)=>vertical(y,h,'#ffdf85','#bd641e','#ffea91','#c57027','#672a24','#d07930')
function fill(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function shape(d,color,edge,width=2){
  const p=typeof d==='string'?new Path2D(d):d
  if(color){c.fillStyle=color;c.fill(p)}
  if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke(p)}
  return p
}
function oval(x,y,w,h,...style){
  const p=new Path2D();p.ellipse(x,y,w,h,0,0,2*pi);return shape(p,...style)
}
function box(x,y,w,h,r,...style){
  const p=new Path2D();p.roundRect(x,y,w,h,r);return shape(p,...style)
}
function line(x,y,u,v,col,w){shape('M'+x+' '+y+'L'+u+' '+v,null,col,w)}
function glow(x,y,r,color){
  const f=c.createRadialGradient(x,y,0,x,y,r)
  f.addColorStop(0,color);f.addColorStop(1,color.slice(0,7)+'00')
  fill(x-r,y-r,r*2,r*2,f)
}
function vignette(){
  const f=c.createRadialGradient(836,412,415,836,412,935)
  f.addColorStop(0,'#1b0e3000');f.addColorStop(1,'#190b2fa9')
  fill(0,0,W,H,f)
}
function motes(g){
  const z=g.s.reduced?0:g.t
  for(let i=0;i<45;i++){
    const x=335+i*231%1075,y=730-(i*91+z*(8+i%7))%678
    oval(x+21*Math.sin(i+z*.45),y,i%3+1,1.7,'#ffe1a185')
  }
}
function light(x,y,r){
  glow(x,y,r,'#ffbd47e0');glow(x,y,r*.46,'#fffdb9')
  local(x,y,r/70,()=>{
    shape('M-41 0Q-4 -2 0 -51Q3 -4 40 0Q3 2 0 50Q-2 4 -41 0','#ffffd9')
    oval(0,0,7,7,'#fff')
  })
}
function peg(x,y,k,angle){
  local(x,y,k,()=>{
    shape('M-13 -47L-3 -49L0 -18L5 -49L15 -47L12 20L8 35H-10L-13 20Z',brass(-47,116),ink,3)
    line(0,-16,0,25,'#924521',2);line(-9,-41,-8,27,cream,2)
    oval(1,-5,8,8,'#574754',ink,2);oval(1,-5,4,4,null,cream)
    line(-11,5,12,4,ink,4);line(-10,4,11,3,cream,1.5)
  },angle)
}
function rosa(g,x,y,h,dir=-1,step=0){
  oval(x,y,h*.18,h*.025,'#31123462')
  local(x,y,h/700,()=>{
    c.scale(-dir,1)
    c.translate(-213,-795)
    if(!step)return g.crop('supper',50,76,326,740,50,76,326,740)
    // The nearer shoe overlaps the other one, so only its outline is complete.
    for(const side of [-1,1]){
      const dx=side*58*Math.sin(step),dy=-Math.max(0,-side*Math.cos(step))*22
      local(dx+(side<0?-44:0),dy+(side<0?-14:0),1,()=>{
        g.crop('supper',229,700,39,30,229,664,39,66)
        c.clip(new Path2D('M229 729H282V803H174V783L184 778L199 774Q207 770 212 760L221 747L229 744Z'))
        g.crop('supper',174,729,108,74,174,729,108,74)
      })
    }
    c.translate(0,-5*Math.sin(step)**2)
    c.clip(new Path2D('M50 76H376V702H271V691L251 693L233 691Q210 700 185 691L178 690V702H50Z'))
    g.crop('supper',50,76,326,626,50,76,326,626)
  })
}
function lina(g,x,y,h,dir,step=0,lean=0,ground=y){
  oval(x,ground,h*.24,h*.03,'#31123462')
  local(x,y,1,()=>g.lina(0,0,h,dir,step/(2*pi)),lean*dir)
}
function knock(g,pitch=1,volume=.54){g.sound.spot(47.155,.19,volume,pitch)}
function scrape(g,speed=.86,volume=.43){g.sound.spot(31.04,.58,volume,speed)}
function chink(g,speed=1){g.sound.spot(15.31,.2,.42,speed)}
function stage(g,name){
  g.p.stage=name
  time=0
  if(g.s.scene==='lenses'){
    if(['sleeve','adjust'].includes(name))g.goal(1461,1812)
    else g.goal('')
  }else if(g.s.scene==='homeward'){
    if(['stairs','square','bread'].includes(name))g.goal(1501,1817)
    else g.goal(name==='wick'?1482:'',1817)
  }else if(g.s.scene==='supper'){
    const arriving=['stairs','jump','place','chair'].includes(name)
    g.goal(arriving?1501:'',arriving?1817:null)
  }else{
    S.scenes.lastknock.cinematic=name==='sleep'
    g.goal('',name==='sleep'?null:1821)
  }
}
function action(g,n,key='f'){
  return [key,n,()=>actions[n](g)]
}
function choose(g,n){options(g).find(a=>a[1]===n)?.[2]()}
function move(g,x,r){
  const p=g.p
  const dx=limit(p.x+x,-3,3),angle=limit(p.angle+r,-3,3)
  if(dx===p.x&&angle===p.angle)return
  lastMove={x:p.x,angle:p.angle,t:time}
  if(!dx&&!angle)failed=-10
  if((!dx&&p.x)||(!dx&&!angle))chink(g,angle?1.1:1.28)
  else knock(g,.82,.34)
  p.x=dx;p.angle=angle
}
const actions={
  1465(g){stage(g,'adjust');chink(g,.87)},
  1466(g){
    if(g.p.x||g.p.angle){failed=time;knock(g,.76,.35);return}
    stage(g,'together');chink(g);lastMove=null
  },
  1470(g){g.s.homeward=true;stage(g,'reach')},
  1480(g){stage(g,'cross')},
  1482(g){stage(g,'lower');chink(g,.78)},
  1493(g){stage(g,'kids');g.say([1495,1496,1497])},
  1499(g){stage(g,'stairs');chink(g);scrape(g)},
  1504(g){stage(g,'bread');g.say([1505],()=>stage(g,'square'))},
  1502(g){stage(g,'square')},
  1515(g){stage(g,'jump')},
  1519(g){stage(g,'chair');scrape(g)},
  1520(g){stage(g,'ladle')},
  1528(g){g.p.sliding=false;stage(g,'leaf');g.say([1529,1530],()=>stage(g,'lean'))},
  1532(g){g.p.sliding=false;stage(g,'sailor');g.say([1534,1535],()=>stage(g,'table'))},
  1537(g){stage(g,'linger');chink(g,.88)},
  1538(g){stage(g,'dishes')},
  1542(g){g.p.scarf=g.p.settled=true;stage(g,'room');knock(g,1.25)},
  1544(g){g.p.settled=true;stage(g,'marks');scrape(g,1.16)},
  56(g){stage(g,'room');scrape(g)},
  1547(g){stage(g,'bed');scrape(g,.96,.24)},
  1549(g){stage(g,'call');g.say([1551])},
  1555(g){stage(g,'again');g.say([1556])},
  1557(g){stage(g,'sleep')}
}
function options(g){
  const a=(n,key)=>action(g,n,key)
  switch(g.p.stage){
    case 'sleeve':return [a(1465)]
    case 'adjust':return [
      ['arrowleft','Slide',()=>move(g,-1,0)],['arrowright','Slide',()=>move(g,1,0)],
      ['arrowup','Turn',()=>move(g,0,1)],['arrowdown','Turn',()=>move(g,0,-1)],
      ['f','Hold the two pictures together',()=>actions[1466](g)]]
    case 'open':return [a(1470)]
    case 'againTogether':return [['f','Squeeze her hand again',()=>stage(g,'held')]]
    case 'goodbye':return [a(1480)]
    case 'wick':return [a(1482)]
    case 'step':return [a(1493),a(1499,'1')]
    case 'kids':return [a(1499)]
    case 'stairs':return g.s.scene==='supper'?[a(1515)]:g.s.bread?[a(1504),a(1502,'1')]:[a(1502)]
    case 'place':return [a(1519)]
    case 'chair':return [a(1520)]
    case 'linger':case 'table':return [a(1528),a(1532,'1'),a(1537,'2'),a(1538,'3')]
    case 'room':return [...(!g.p.scarf?[a(1542,'1')]:[]),a(1544,'2'),a(1547)]
    case 'marks':return [a(56,'esc')]
    case 'bed':return [a(1549)]
    case 'answered':return [a(1555),a(1557,'1')]
    default:return []
  }
}
// A saved transition replays from its first frame. A menu freezes both the movement and its sounds.
const rhythm=[.17,.5,1.54]
// Stop the tracking shot when Nina’s outstretched hand meets the peg on the column.
const crossing={start:2156,stop:1234+132,end:811,reach:1.53,grip:1.75,leave:2.81,arrive:3.82}
function advance(g){
  if(g.busy&&!g.current)return
  const {p,s}=g,was=time
  time+=g.dt
  const cue=t=>was<=t&&time>t
  const until=(length,done)=>{
    if(time<length||g.busy)return
    done()
    g.refresh();g.save()
  }
  switch(p.stage){
    case 'together':return until(.84,()=>{stage(g,'mist');g.say([1468],()=>stage(g,'open'))})
    case 'reach':return until(1.12,()=>{
      stage(g,'squeeze')
      g.say([1472,1473,1474],()=>stage(g,'againTogether'))
    })
    case 'held':return until(s.reduced?.3:1.2,()=>{
      g.note(1668)
      stage(g,'turn')
      g.say([1476,1477],()=>{stage(g,'horse');g.say([1479])})
    })
    case 'horse':
      for(const t of hoofbeats)if(cue(t))knock(g,1.35-t*.16)
      return until(1.83,()=>stage(g,'goodbye'))
    case 'cross':
      if(cue(crossing.grip))knock(g,1.35)
      if(time<crossing.reach||time>crossing.leave&&time<crossing.arrive)g.sound.step(time<crossing.reach)
      return until(s.reduced?.64:crossing.arrive+.27,()=>{
        s.inside=false;s.peg=true;g.go('homeward')
      })
    case 'lower':
      if(cue(.61))g.sound.spot(20.14,1.91,.59,.88)
      return until(1.12,()=>{stage(g,'harbor');g.say([1486],()=>{
        stage(g,'wipe')
      })})
    case 'wipe':return until(1.22,()=>{
      stage(g,'speech')
      g.say([1488,1489,1490,1491],()=>stage(g,'step'))
    })
    case 'square':
      if(cue(.03)){
        if(s.concert)g.music('concert')
        else for(const [i,n] of [4,5,6,7,8].entries())g.sound.note(n,i*.29,.49)
      }
      if(time<2.65)g.sound.step(false)
      return until(1.3,()=>{
        stage(g,'lane')
        g.say([s.concert?1509:1510],()=>g.go('supper'))
      })
    case 'jump':
      if(cue(.59)){g.sound.step(false);knock(g,.7,.24)}
      return until(.89,()=>{stage(g,'door');g.say([1517],()=>stage(g,'place'))})
    case 'ladle':
      if(cue(.42))chink(g,.95)
      return until(1.55,()=>{
        stage(g,'salt')
        g.say([1523,1524,1525],()=>{g.note(1670);g.p.sliding=true;stage(g,'table')})
      })
    case 'lean':return until(1.38,()=>stage(g,'table'))
    case 'dishes':
      if(cue(.08))chink(g)
      if(cue(.42))chink(g,1.21)
      if(cue(.85))scrape(g,.7,.31)
      return until(1.56,()=>g.go('lastknock'))
    case 'bed':
      if(cue(.51))chink(g,.76)
      break
    case 'call':
      for(const t of rhythm)if(cue(t))knock(g,1,.67)
      if(cue(2.25))scrape(g,.55,.51)
      if(cue(3.45))g.sound.spot(31.16,.31,.4,.62)
      return until(4.27,()=>{stage(g,'reply');g.say([1553])})
    case 'reply':
      for(const t of rhythm)if(cue(t))knock(g,.76,.67)
      return until(2.39,()=>stage(g,'answered'))
    case 'again':
      if(cue(.17))knock(g,1,.67)
      if(cue(.99))knock(g,.76,.67)
      return until(1.62,()=>stage(g,'answered'))
    case 'sleep':return until(2.35,()=>g.finish())
  }
}

function pinky(dir,join){
  const arch=Math.sin(pi*join),swing=Math.sin(2*pi*join),left=dir>0
  const finger=new Path2D()
  finger.moveTo(38,3)
  finger.quadraticCurveTo(mix(58,left?42:48,join),mix(-68,left?-90:-65,join),
    mix(56,left?73:72,join)-5*arch,mix(-83,left?-89:-59,join))
  finger.quadraticCurveTo(mix(53,104,join)-16*arch-10*swing,mix(-100,left?-88:-59,join)-15*arch,
    mix(21,left?106:107,join)-16*swing,mix(-90,left?-51:-31,join)-54*arch)
  return finger
}
function palm(x,y,scale,dir,angle=0,join=0){
  const edge='#813837'
  local(x,y,scale,()=>{
    c.scale(dir,1)
    const skin=wash(-72,-73,57,125,'#fff0b8','#ffc078','#ec864a','#bd4b2d')
    shape('M-34 52Q-43 149 -192 536L-60 552Q19 141 34 54Z',skin,edge,3)
    const fingers=[
      'M-39 -1Q-46 -66 -53 -125',
      'M-11 -14Q-17 -100 -13 -148',
      'M16 -11Q19 -81 24 -127',
      pinky(dir,join),
      'M-36 23Q-76 -27 -94 -39'
    ]
    const body='M-50 -29Q-49 -43 4 -41L48 -19Q59 40 32 67L29 89L-37 89L-34 68Q-60 39 -50 -29Z'
    shape(body,skin,edge,3)
    for(let i=0;i<5;i++){
      const f=fingers[i],w=i===3?22:25
      shape(f,null,edge,w+3);shape(f,null,skin,w)
    }
    shape('M-51 -17Q-28 -36 0 -38Q28 -27 48 -11Q58 43 31 66L29 92L-37 92L-34 65Q-63 25 -51 -17Z',skin)
    shape('M-52 -52L-59 -122M-22 -54L-19 -146M13 -108L19 -127M-87 -39L-60 -14',null,'#fff3bfbd',6)
    if(!join)shape('M31 -96Q55 -107 57 -77',null,'#fff3bfbd',6)
    if(join===1)shape(dir>0?'M47 -77Q56 -100 83 -94':'M59 -59Q77 -74 98 -58',null,'#fff3bfbd',6)
    shape('M-53 -83l9 -1M-16 -92l10 -2M14 -67l8 2M43 -43l10 4M-42 4Q-15 11 -15 41M-34 -14Q-5 -1 29 -16M15 6L-9 29M33 20Q28 38 17 51M-31 73Q-10 82 23 75',null,'#ae442c99',2.2)
    shape('M-47 29Q-21 59 -4 50Q-25 65 -47 29M5 55Q25 46 39 10Q32 61 5 55','#bd503a65')
    if(dir>0)shape('M-43 97Q-9 109 27 100',null,'#be2929',4)
  },angle)
}
S.palm=(g,...args)=>{c=g.c;palm(...args)}
function sleeve(g,side,lifted){
  local(side*295,0,1,()=>{
    oval(0,8,302,302,'#170d24b0')
    oval(0,0,297,297,brass(-294,588),ink,6)
    oval(0,0,287,287,null,'#802c20',3)
    for(let i=0;i<80;i++)local(0,0,1,()=>{
      line(0,-285,0,i%5?-278:-268,'#692727',i%5?2:4)
      if(i%10===0)oval(0,-275,6,6,sun,ink)
    },2*pi*i/80)
    oval(0,0,266,266,'#34192a',cream,3)
    c.save()
    c.clip(oval(0,0,256,256,ink))
    g.image('indigo',-783-side*295,-449,1640,891)
    fill(-260,-260,520,520,vertical(-260,520,...(side===1?['#10243a3f','#f59048a3','#24103199']:['#172d4c5a','#38aaa0b0','#241637bd'])))
    glow(0,-16,283,side===1?'#ffcf74ca':'#a0faffb5')
    if(!lifted)palm(-side*24,86,side===1?1.81:1.58,-side,-side*.19)
    shape('M-249 -181L-201 -244L214 169L159 207ZM-142 -250H-118L240 125L228 142Z','#fffedd24')
    shape('M-221 -53Q-208 -185 -78 -221M-229 -6V-26',null,'#fff7bbbe',8)
    shape('M226 49Q202 190 73 223',null,'#ffe7b7b8',3)
    c.restore()
    local(side*298,0,1,()=>{
      box(-14,-88,71,176,20,brass(-88,176),ink,5)
      for(let i=-5;i<=5;i++)line(-4,i*13,46,i*13,'#59232c',5)
      if(side===1&&g.p.stage==='sleeve')light(30,-40,55)
    })
  })
}
function lenses(g){
  const {p,s}=g
  const f=lastMove&&!s.reduced?ramp(time-lastMove.t,0,.16):1
  const x=40*(lastMove?mix(lastMove.x,p.x,f):p.x),angle=(lastMove?mix(lastMove.angle,p.angle,f):p.angle)*.071
  const locked=['together','mist'].includes(p.stage)
  const join=locked?(s.reduced||p.stage==='mist'?1:ramp(time,0,.85)):0
  const lift=ramp(join,0,.16)
  g.cover('portonight')
  fill(0,0,W,H,vertical(0,H,'#261327b3','#23132aea','#390e1bcf'))
  glow(836,464,743,'#ff804466')
  local(836,446,1,()=>{
    for(const y of [-224,224]){
      box(-742,y-27,1484,54,19,brass(y-27,54),ink,5)
      box(-719,y-13,1438,26,11,ink)
      line(-706,y,706,y,'#c88138',3)
    }
    const first=Math.abs(x)<.01,both=first&&Math.abs(angle)<.001
    for(const side of [-1,1]){
      c.save()
      if(side>0){c.translate(x,-224);c.rotate(angle);c.translate(0,224)}
      sleeve(g,side,lift===1)
      for(const y of [-224,224]){
        const lit=side===1&&(y<0?first:both)
        box(side<0?-138:-39,y-32,177,64,31,brass(y-37,78),ink,4)
        line(47*side,y,113*side,y,'#83391d',4)
        oval(side*94,y,12,12,brass(y-14,28),ink)
        line(side*88,y+6,side*100,y-6,ink,3)
        oval(0,y,24,24,'#78341e',cream,3)
        oval(0,y,17,17,lit?'#fffdd5':side<0?sun:'#23132b',ink)
        if(lit)light(0,y,68)
        else if(side<0)glow(0,y,39,'#ffbf5dbe')
      }
      c.restore()
    }
    if(!both&&!locked&&time-failed<1.9){
      const direction=first?Math.sign(angle)*pi/2:x>0?pi:0
      const holeX=first?-448*Math.sin(angle):x,holeY=first?448*Math.cos(angle)-224:-224
      local(holeX,holeY,1,()=>{
        const gap=s.reduced?32:36+5*Math.cos(9*(time-failed))
        c.translate(-gap,0)
        glow(-26,0,63,'#ffbc3fa6')
        shape('M0 0L-27 -25V-10H-69V10H-27V25Z','#fff6b3',ink,5)
      },direction)
    }
    if(join){
      glow(0,0,468*join,'#ffffcfef')
      const reach=ramp(join,.16,1),curl=ramp(join,.16,.89)
      if(lift<1){
        const outside=new Path2D()
        outside.rect(-836,-446,W,H)
        // Overlap the lens edge by one pixel so antialiasing leaves no seam at the wrist.
        for(const x of [-295,295]){
          outside.moveTo(x+255,0)
          outside.arc(x,0,255,0,2*pi)
        }
        c.clip(outside,'evenodd')
        c.globalAlpha=lift
      }
      palm(-271+126*reach,86-2*reach,1.58-.12*reach,1,.19,curl)
      palm(271-112*reach,86-14*reach,1.81-.19*reach,-1,-.19,curl)
    }
  })
  vignette()
}
function panes(g,t){
  const {p}=g
  const opening=p.stage==='open',lift=opening&&!g.s.reduced?ramp(t,0,1.18):1
  const zoom=opening?0:p.stage==='reach'?ramp(t,.02,1.02):1
  const held=p.stage==='held'?arc(t,0,1.15):0
  const w=mix(895,W,zoom)-held*55
  g.crop('handclasp',(W-w)/2,68*(1-zoom)+held*32,w,w*H/W,0,0,W,H)
  if(held)glow(832,683,held*251,'#ffdf8b60')
  if(lift<1)for(const side of [1,-1])local(836+side*655,0,1,()=>{
    c.scale(side*(1-lift),1)
    fill(-655,0,655,H,'#73dcea3d')
    shape('M-650 -4H-491L0 670V914ZM-401 -4H-358L0 442V508Z','#fffbec46')
    fill(-666,0,18,H,brass(0,H))
    fill(-652,0,65,H,wash(-652,0,-587,0,'#fffdd4e8','#ffffdd00'))
  })
  motes(g);vignette()
}
function horse(g,a){
  const x=mix(633,1114,a),y=mix(476,232,a)
  const bob=Math.sin(a*5*pi)
  local(x,y-28*Math.abs(bob),1.01,()=>{
    const shadow='#3b1938'
    for(const i of [-1,1])for(const j of [-1,1]){
      const leg=(i===j?1:-1)*bob
      local(i*51,8,1,()=>{
        shape('M0 0L6 39L-12 83L1 85',null,shadow,14)
      },leg*.54+i*.13)
    }
    shape('M-73 5Q-130 -56 -151 13Q-106 -13 -75 36Q-91 -1 -53 2M-79 -12Q-51 -61 -6 -35Q30 -34 50 -78L81 -100L89 -121L96 -104L109 -114L103 -89L142 -61Q142 -39 123 -41L89 -54L71 10Q68 30 25 22H-41Q-83 31 -79 -12Z',shadow)
    oval(96,-80,4,4,sun)
    line(-201,36,-59,4,shadow,7)
    box(-277,4,102,39,6,shadow)
    oval(-227,49,19,19,null,shadow,8)
    for(let i=0;i<4;i++)local(-227,49,1,()=>line(-17,0,17,0,shadow,3),i*pi/4+a*13)
  },-.34)
}
function silhouette(g,t){
  g.cover('calce')
  fill(0,0,W,H,vertical(0,H,'#3e215a75','#fa983225','#371336aa'))
  glow(858,370,626,'#fff4accd')
  g.crop('bloom',632,5,621,617,-66,-123,547,437)
  g.crop('lemon',0,578,493,445,1238,-103,492,450)
  const u=g.p.stage==='turn'?0:g.p.stage==='goodbye'?1:ramp(t,.01,1.71)
  const img=g.art('nico')
  if(img){
    const w=717*img.width/img.height
    g.image('nico',1434-w*.54,223,w,717)
  }
  {
    for(const x of [942,1234])local(x,680,1,()=>{
      shape('M-9 61V0H46Q13 23 9 61Z','#813e2c',ink,3)
    })
    box(897,662,389,28,6,vertical(662,28,'#ffcb82','#9e462c','#531c28'),ink)
    line(904,666,1280,666,'#ffd184',3)
    hoofbeats.forEach((beat,i)=>{
      const tap=g.p.stage==='horse'&&!g.s.reduced?arc(t,beat-.15,beat):0
      peg(957+i*64,656-10*tap,.67,1.48-.1*i+.21*tap)
    })
    if(g.p.stage!=='turn')horse(g,u)
  }
  g.crop('nina',976,0,360,480,-17,324,538,717)
  motes(g);vignette()
}

function lamp(g,lit){
  oval(0,0,88,14,'#39133882')
  oval(0,-7,75,13,brass(-20,26),'#50221d')
  g.crop('station',1085,660,22,54,-12,-222,24,200)
  for(const y of [-212,-189,-43,-23])box(-20,y,40,13,4,brass(y,13),'#61301d')
  oval(0,-14,47,8,brass(-22,16),'#71351a')
  c.save()
  c.clip(box(-76,-333,153,120,14,brass(-333,120),'#682711'))
  g.crop('workshop',128,650,418,279,-76,-333,153,120)
  c.restore()
  c.save()
  c.clip(box(-61,-318,111,88,9,sea,'#fab449',3))
  g.crop('lenscase',1025,325,158,180,-61,-318,111,88)
  fill(-61,-318,111,88,vertical(-318,88,'#122235be','#2c98802a','#06213391'))
  for(let y=-303;y<=-279;y+=8){
    line(-49,y+1,-11,y+1,'#ccb675',4)
    line(-49,y,-11,y,'#101023',4)
  }
  c.restore()
  local(-30,-254,1,()=>{
    c.clip(oval(0,0,16,16,'#a66521','#532610'))
    g.crop('workshop',176,834,67,69,-16,-16,32,32)
    line(0,-5,0,-13,'#673413',2)
  },lit*1.75)
  const hood='M38 -317L112 -347V-201L38 -231Z'
  shape(hood,vertical(-347,146,'#863813','#f79a2e','#ffed99','#d4791a','#6d2618','#351624','#cd6b21'),'#672619')
  shape('M41 -315L105 -341M43 -302L99 -322M43 -232L105 -207',null,'#ffe392ab',2)
  for(const x of [36,44])box(x,-321,7,95,3,brass(-321,95),'#7a321d')
  oval(111,-274,36,74,brass(-348,148),'#69241a')
  oval(113,-274,30,69,vertical(-343,138,'#34121a','#813b16','#e3a643'),'#ffdf85')
  c.save()
  c.clip(oval(114,-274,26,64,'#1c3348'))
  g.crop('afterglow',730,110,361,741,87,-339,54,130)
  fill(87,-339,54,130,vertical(-339,130,'#122234ed','#324776a1','#081428eb'))
  shape('M95 -292Q98 -325 113 -328M134 -258Q132 -234 122 -226',null,'#ffe9bca3',4)
  c.restore()
  if(lit){
    c.globalAlpha=lit
    oval(114,-274,26,64,'#fff4a9')
    shape('M110 -322L2158 -611V-18L110 -219Z',wash(110,-312,2148,-317,'#fff8bbce','#ffcb5666','#f9944611'))
    light(125,-274,122)
  }
}
function takePeg(g,x,t){
  const reach=ramp(t,crossing.reach,crossing.grip),grip=ramp(t,crossing.grip,1.9)
  const pull=ramp(t,1.88,2.48),tuck=ramp(t,2.46,2.74)
  const shoulder=.58*(1-reach)+1.54*pull,arm=shoulder+1.84*ramp(t,1.88,2.33)
  const scale=341/397
  oval(x,761,76,10,'#38152a6f')
  local(x,763,scale,()=>{
    c.scale(-1,1);c.translate(-1118,-418)
    local(1151,163,1,()=>{
      g.crop('steps',1153,141,47,48,2,-22,47,48)
    },shoulder)
    c.save()
    c.clip(new Path2D('M887 0H1210V141H1154L1156 182V440H887Z'))
    g.crop('steps',887,0,441,440,887,0,441,440)
    c.restore()
    c.save()
    if(tuck)c.clip(new Path2D('M1020 120H1280V265H1020Z'))
    local(1151+45*Math.cos(shoulder),163+45*Math.sin(shoulder),1,()=>{
      oval(0,1,10,10,'#ef9866')
      g.crop('steps',1196,126,80,53,0,-37,80,53)
      if(reach===1)local(60,-14,1,()=>{
        c.scale(-1,1)
        peg(-16*(1-grip)+7*pull,-13+76*tuck,.8/scale,.3-.42*grip+.2*pull)
      },-arm)
    },arm)
    c.restore()
    // The near arm and satchel flap cover the peg as it slips inside.
    c.clip(new Path2D('M1020 206L1080 222L1081 196L1088 178L1113 145Q1145 136 1134 181L1105 201L1118 218Q1135 214 1138 226L1132 235L1115 290H1020Z'))
    g.crop('steps',1020,136,122,155,1020,136,122,155)
  })
  if(reach<1)peg(1234,521,.8,.3)
}
function arch(g,u,lit,pickup=false,approaching=false){
  c.save();c.translate(-1391*(1-u),0)
  g.image('afterglow',-46,-3,1774,881)
  g.image('calce',1117,-368,2120,1217)
  fill(1117,0,2120,800,vertical(0,800,'#3c154ba3','#7319283f','#401837b5'))
  const doorway='M1241 745V312C1241 3 1677 3 1677 312V745Z'
  shape(doorway,'#341734','#411e30',45);shape(doorway,null,'#ffb956',22)
  c.save();c.clip(new Path2D(doorway))
  g.crop('calce',10,98,980,1023,1235,12,450,741)
  c.globalAlpha=lit
  g.image('limonaianight',1239,0,1220,762);c.restore()
  for(let i=0;i<2;i++){
    const x=1843+i*670
    const d='M'+x+' 560v-300a250 205 0 0 1 500 0v300Z'
    shape(d,ink,ink,23);shape(d,null,'#e9a04e',10)
    c.save();c.clip(new Path2D(d))
    g.image('portonight',1770,-90,1320,656);c.restore()
  }
  for(let i=0;i<2;i++)local(1632,703,1,()=>{
    if(i)c.scale(-1,1)
    g.crop('station',12,769,1645,169,-1632,0,1632,246)
  })
  fill(0,704,3333,238,vertical(700,250,'#b1393952','#261634c5'))
  for(const x of [1234,1689,2413]){
    box(x-45,0,90,701,8,wash(x-45,0,x+45,0,'#7d4338','#ec9855','#a84122','#3d1a29'),ink,5)
    for(const y of [32,621,665])box(x-57,y,114,34,5,brass(y,34),ink,3)
  }
  local(244,592,.83,()=>{
    oval(0,49,108,10,'#39133882')
    g.image('meridian',-83,-135,166,166)
    c.clip(shape('M-98 11H95L75 41H-69Z','#9a3323','#672810'))
    g.crop('station',785,641,267,54,-98,11,193,30)
  })
  g.crop('bloom',630,0,617,607,-56,-177,547,523)
  oval(1177,739,68,8,'#39133882')
  g.crop('lemon',516,0,488,506,1025,419,301,325)
  rosa(g,439,739,454,1)
  oval(251,745,116,13,'#39133885')
  local(156,624,1,()=>{
    c.clip(box(0,0,191,123,12,'#9a3323','#682717'))
    g.crop('lenscase',487,794,308,98,0,76,191,47)
    g.crop('lenscase',487,205,308,142,0,0,191,80)
    g.crop('lenscase',563,715,82,89,47,53,51,46)
  })
  local(567,738,.81,()=>lamp(g,lit))
  const {start,stop,end}=crossing
  const a=mix(start,end,u),b=a+215
  if(u<1&&!pickup&&!g.s.reduced){
    const from=approaching?start:stop
    const run=from-(approaching?stop:end),cycles=approaching?5:4
    const fraction=(from-a)/run
    oval(b,752,111,14,'#31123462')
    g.lina(b,752,464,-1,fraction*cycles,[run/cycles,0])
    g.crossingNina(a,763,341,-1,fraction,run,0)
    if(approaching)peg(1234,521,.8,.3)
  }else{
    lina(g,b,752,464,-1)
    if(pickup)takePeg(g,a,time)
    else g.nina(a,763,341,-1)
  }
  c.restore()
  if(!lit)fill(0,0,W,H,'#4b19441c')
  motes(g);vignette()
}
function cheek(g,t){
  g.cover('afterglow');fill(0,0,W,H,'#3012385c')
  local(1090,339,2.35,()=>{
    c.scale(-1,1);g.crop('players',1004,0,532,520,-314,-168,532,520)
  },-.23)
  const reach=ramp(t,0,.43),wipe=ramp(t,.43,.73),back=ramp(t,.76,1.13)
  const x=1258,y=270,px=mix(1048,x,reach)+47*wipe-361*back,py=mix(507,y,reach)+26*wipe+126*back
  const flour=()=>{
    for(let i=0;i<39;i++)oval(Math.sin(i*1.61)*15,(i%16)-9,2+i%3,2.5,'#fff6d998')
  }
  c.save();c.globalAlpha=1-wipe
  local(x+23*wipe,y+13*wipe,1,flour,.26)
  c.restore()
  // Keep both bones at a fixed length as the thumb follows the cheek.
  const sx=693,sy=595,upper=241,fore=468,d=Math.hypot(px-sx,py-sy)
  const a=Math.atan2(py-sy,px-sx)+Math.acos(limit((d*d+upper*upper-fore*fore)/(2*d*upper),-1,1))
  const ex=sx+Math.cos(a)*upper,ey=sy+Math.sin(a)*upper
  const b=Math.atan2(py-ey,px-ex)-Math.atan2(34,142)
  local(ex,ey,upper/69,()=>{
    c.scale(.85,.87);c.translate(-1238,-418)
    c.clip(new Path2D('M1180 367L1223 351Q1232 373 1245 398Q1260 420 1244 431Q1226 441 1218 426Z'))
    g.crop('players',1176,348,89,92,1176,348,89,92)
    fill(1176,348,89,92,wash(1201,363,1227,402,'#76222799','#a0372100'))
  },a-Math.atan2(55,42))
  local(ex,ey,fore/Math.hypot(142,34),()=>{
    c.translate(-1238,-418)
    const edge='M1222 415Q1225 396 1245 400C1273 409 1299 432 1328 442Q1343 435 1355 441L1383 446Q1389 450 1383 456Q1376 461 1359 453C1362 465 1382 486 1400 477Q1417 473 1417 485Q1417 493 1408 493Q1394 499 1380 497C1358 496 1348 474 1325 468Q1275 457 1230 433Q1220 427 1222 415Z'
    c.save()
    c.beginPath();c.rect(1310,425,130,100);c.clip()
    c.shadowColor='#721e218c';c.shadowBlur=15;c.shadowOffsetY=6
    shape(edge,'#a44b2c')
    c.restore()
    c.clip(new Path2D(edge))
    g.crop('players',1216,394,206,109,1216,394,206,109)
    c.globalAlpha=wipe
    local(1381,452,.27,flour,.3)
  },b)
  local(sx,sy,3.1,()=>{
    c.scale(1,1-.33*limit(a));c.translate(-261,-308)
    c.clip(new Path2D('M240 256Q255 239 284 266L310 307L298 324Q271 325 250 346Q233 325 232 310Z'))
    g.crop('supper',208,238,106,111,208,238,106,111)
  },a-1.25)
  local(657+41*(reach-back),390+21*back,2.85,()=>{
    c.scale(-1,1);g.crop('supper',48,72,320,440,-117,-136,320,440)
  },.16+.07*back)
  vignette()
}
function littleOnes(g,x,y,step){
  for(const i of [1,0]){
    const cx=x-152*i,stride=step?Math.sin(step-i*1.3):0
    oval(cx,y,69,9,'#230e3277')
    local(cx,y,.44,()=>{
      const top=i?495:397,mid=i?316:300
      const open=i?.59:.64
      const angle=open-stride*(i?.52:.6)
      const heel=top+(i?133:244)*Math.cos(open-angle)
      c.translate(-314,-heel)
      for(const d of [1,-1])local(mid+d*(i?69:14),top,1,()=>{
        const sx=d<0?68:mid,sw=d<0?mid-68:571-mid
        g.crop('return',627*i+sx,top,sw,627-top,sx-mid-d*(i?69:14),0,sw,627-top)
      },d*angle)
      g.crop('return',627*i,0,627,top+22,0,0,627,top+22)
    })
  }
}
function lane(g,t){
  const stage=g.p.stage
  const idle=stage==='stairs'
  const u=idle?0:stage==='square'?.5*ramp(t,0,1.3):.5+.5*ramp(t,0,1.35)
  g.image('piazza',-322*u,-386,2018,1136)
  g.crop('station',12,762,1640,177,-147*u,722,1821,219)
  fill(0,695,W,82,vertical(695,82,'#31193200','#23102e99','#57173500'))
  fill(0,0,W,H,vertical(0,H,'#061544d8','#49144186','#53112a25'))
  for(const [x,y] of [[174,376],[504,353],[1684,125],[1876,66]]){
    glow(x-u*322,y,238,'#ffb4398b')
    light(x-u*322,y,38)
  }
  const walking=!idle&&u<1&&!g.s.reduced,step=walking?(stage==='square'?t:t+1.3)*10:0
  const x=489+438*u
  littleOnes(g,x-252,742,step)
  rosa(g,x+382,737,492,1,step)
  lina(g,x,754,505,1,step)
  g.nina(x+161,768,361,1,walking)
  motes(g);vignette()
}
function station(g,t){
  const key=g.p.stage
  if(key==='wick'||key==='lower')arch(g,1,key==='wick'?1:1-ramp(t,.07,.8))
  else if(key==='harbor'){
    g.cover('afterglow')
    local(-32,-695,2.5,()=>arch(g,1,0))
  }else if(key==='wipe')cheek(g,g.s.reduced?.6:t)
  else if(['speech','step','kids','bread'].includes(key)){
    if(key==='kids')g.cover('corner')
    else if(key==='bread')g.cover('bread')
    else g.cover('embrace')
    motes(g);vignette()
  }else lane(g,t)
}

function star(x,y,k,angle){
  local(x,y,k,()=>{
    shape('M0 -19L5 -6L18 -6L8 3L11 16L0 8L-11 16L-8 3L-18 -6L-5 -6Z','#ffe788','#c96426',1.4)
    oval(0,0,3,3,'#ca5a16')
    line(-2,-6,0,-13,cream,2)
  },angle)
}
function ship(x,y,k,turn=0,soup=0,u=0){
  local(x,y,k,()=>{
    oval(0,9,155,155,'#6330337f')
    oval(0,0,153,153,vertical(-156,312,'#fff9db','#b8cbad','#fff1c7'),sea,2)
    for(let i=0;i<32;i++)local(0,0,1,()=>{
      oval(0,136,9,4,sea);oval(0,136,6,1,'#8eb7a4')
    },i*pi/16)
    oval(0,0,115,115,sea)
    oval(0,0,110,110,'#fff4d1')
    local(0,0,1,()=>{
      shape('M-82 31H82L53 60H-44Z M-5 -74H1V35H-5Z M-11 -49L-65 23H-11Z M9 -58L61 23H11Z M-13 -72H9V-64H-13Z',sea)
      shape('M-69 64Q-45 74 -19 64T24 64T65 64',null,sea,5)
      oval(-5,-84,4,5,ink);shape('M-7 -70V-79L-13 -84M-6 -77L3 -80',null,ink,3)
      shape('M-10 -87H1',null,sea,3)
    },turn)
    if(!soup)return
    c.save()
    c.clip(oval(0,0,108,108,'#ffc03538'))
    c.globalAlpha=.86*soup;oval(0,0,108,108,vertical(-108,216,'#cc5a19','#f99817','#ffc332'))
    c.globalAlpha=u;oval(-5,-83,30,25,'#fff1b0')
    oval(-5,-84,4,5,ink);shape('M-7 -70V-79L-13 -84M-6 -77L3 -80',null,ink,3)
    shape('M-10 -87H1 M-13 -68H9 M-3 -69V-53',null,sea,4)
    c.globalAlpha=1
    for(let i=0;i<55*soup;i++){
      const r=Math.sqrt(i)*14.2,a=i*2.4
      const px=r*Math.cos(a),py=r*Math.sin(a)
      star(px+u*(i%4),py+(py<0?u*45:0),.47+(i%3)*.08,a+u)
    }
    c.restore()
    shape('M-80 -52Q-94 -31 -94 -7M76 58L65 69',null,'#ffedaccc',3)
  })
}
function spoon(x,y,k,angle){
  const silver=wash(-29,0,25,0,'#974f33','#ffefb5','#fff9e2','#558492','#845035')
  local(x,y,k,()=>{
    box(-9,18,18,237,8,silver,ink)
    oval(0,0,28,47,silver,ink)
    oval(0,-2,22,38,wash(-18,-20,20,31,'#474e62','#b3a78f','#eeddb2','#7a4530'))
    shape('M-16 -13Q-23 25 4 29M0 211V242',null,'#fff5cb',4)
  },angle)
}
function closePlate(g,t){
  const eating=g.p.stage==='sailor',u=eating?ramp(t,.09,1.08):0
  g.crop('glass',343,752,678,186,0,0,W,H)
  fill(0,0,W,H,'#f0ca84ab');glow(842,394,804,'#fffad0')
  ship(836,418,2.21,eating?0:-pi*(1-ramp(t,.04,.67)),eating?1:ramp(t,.66,1.47),u)
  spoon(836+245*u,220+337*u,1.13,-1.38+u*.67)
  if(eating){
    const lift=g.current===1535||!g.current
    local(1281,213,1.28,()=>{
      if(!lift)star(0,75,1.8,.47)
      shape('M-56 -278Q-76 -33 -51 73Q-30 126 21 82Q42 61 31 -15L53 -281Z',vertical(-216,320,'#97462f','#f09760','#ffbd84'),'#8d4231',4)
      oval(-8,50,30,44,'#ffdab0','#da7966')
      shape('M-36 55Q-12 75 21 55',null,'#fff4cd',4)
    },.49)
    if(lift)star(1209,312,1.76,.48)
  }
  vignette()
}
function crooked(g){
  g.crop('glass',395,730,882,204,-80,0,1832,941)
  for(let i=0;i<W;i+=4)line(i,0,i+24,H,'#fff7dc35',1)
  for(let i=0;i<H;i+=4)line(0,i,W,i-17,'#92532427',1)
  fill(0,0,W,H,'#fbcb7d47')
  const leaf='M878 380Q935 274 1098 262Q1033 301 1038 345Q978 365 931 354L921 388Z'
  shape(leaf,'#62702a','#373e1a',4)
  shape('M782 423Q837 391 898 371L919 356L941 364L957 327L1088 266',null,'#38411f',7)
  for(let i=0;i<17;i++){
    const x=915+i*8
    line(x,346-i*3.4,x+13,314-i*2.5,i%2?'#869337':'#a7aa51',6)
  }
  c.save();c.setLineDash([7,10]);shape(leaf,null,'#e4c862',3);c.restore()
  local(746,508,1.4,()=>{
    shape('M-130 646L-131 312Q-99 50 -27 -148Q-16 -181 12 -157Q25 -146 17 -119L-14 56Q63 25 92 81L102 221L134 637Z',vertical(-173,412,'#ffce8e','#ed9151','#ba472d'),'#8b3b2e',3)
    oval(-4,-130,14,24,'#ffe2b4','#cf7164')
    shape('M-21 52L-34 120M-4 32L2 117M33 53L49 110M66 70L87 112',null,'#b54632',3)
  },.64)
  vignette()
}
function chair(g,x,y,k,blue){
  local(x,y,k,()=>{
    g.crop('return',119,665,387,582,-143,-407,286,430)
    if(blue)for(let j=0;j<7;j++){
      line(13+j*6,-193,21+j*6,-150,j%2?'#123766':'#436ca6',6)
      line(15+j*6,-190,21+j*6,-163,'#9ac1eb',1.5)
    }
  })
}
function cloth(g){
  g.cover('glass')
  fill(0,0,W,H,vertical(0,H,'#08062ce3','#170e448a','#550f2226'))
  glow(1144,147,154,'#fff8ba40');oval(1144,147,37,37,'#fff9d4')
  for(let i=0;i<53;i++)oval(656+i*133%702,16+i*23%187,.9+i%3,1.4,'#fff4c9a2')
  for(let i=0;i<29;i++){
    const x=1145+Math.sin(i)*23,y=363+i*4.1
    line(x,y,x+Math.cos(i)*47,y+1,'#ffe49b72',2)
  }
  c.save();c.translate(866,714);c.scale(1,.36);ship(0,0,.92,-pi);c.restore()
  glow(1553,135,170,'#ffb957be')
}
function terrace(g,t){
  const {p}=g
  if(p.stage==='chair'||p.stage==='place'){
    cloth(g)
    chair(g,1422,1085,1.16,true)
    const u=p.stage==='chair'?ramp(t,0,.62):0
    chair(g,402-162*u,1105+29*u,1.32,false)
  }else{
    const jump=p.stage==='jump'?ramp(t,0,.62):p.stage==='door'?1:0
    const h=p.stage==='jump'&&t<.62?arc(t,0,.62)*121:0
    g.cover('indigo')
    g.crop('home',176,624,496,179,0,442,1377,355)
    fill(0,441,W,504,vertical(441,504,'#2419519b','#4d235a6b','#381f3dad'))
    box(-13,432,1415,41,2,vertical(431,40,'#e69873','#935035','#3b2541'),ink,2)
    g.crop('bloom',634,0,615,605,-121,-118,503,497)
    g.crop('atelier',52,54,326,676,1338,0,365,685)
    box(1316,-2,36,722,4,brass(0,721),ink)
    for(let i=2;i>=0;i--){
      const x=i?310+i*137:-60,y=794-i*64
      g.crop('stone',9,733,574,161,x,y,1680-x,H-y)
      fill(x,y,1680-x,H-y,vertical(y,122,'#55234187','#340f2ace'))
      line(x,y,1680,y,'#e59963',6)
      line(x,y+13,1680,y+13,'#622d26',6)
    }
    glow(1482,483,504,'#ffb947aa')
    rosa(g,1280,671,491)
    lina(g,212+511*jump,797-141*jump-h,476,1,h/111,-h*.0016,797-141*jump)
    const x=406+531*jump,y=804-143*jump
    if(h>0){
      oval(x,y,72,10,'#30152e4f')
      g.crop('steps',0,445,441,440,x-191,y-h-338,358,358)
    }else g.nina(x,y,323)
  }
  motes(g);vignette()
}
function passSalt(g,t){
  const u=ramp(t,0,.4)-ramp(t,.62,1.25),dx=-16*u,dy=23*u
  if(u){
    const shaker=new Path2D('M918 734C917 712 962 707 964 732Q973 736 967 742Q976 770 972 808C969 821 912 821 909 809Q904 778 914 744Q909 735 918 734Z')
    c.save()
    c.clip(new Path2D('M913 735Q917 729 918 722C929 717 935 716 933 705L941 696Q947 701 959 695Q948 717 966 730Q972 732 976 724V811Q958 824 928 820L905 810V760L913 745Z'))
    c.translate(1952,0);c.scale(-1,1)
    g.crop('family',976,694,72,130,976,694,72,130)
    fill(976,694,72,130,wash(976,763,1018,757,'#ffcf7900','#ffcb7560','#ffca7ce5'))
    fill(976,694,72,54,vertical(694,54,'#df936c96','#fbb0825a','#ffbd7800'))
    glow(1037,719,33,'#973709b0')
    c.restore()
    local(dx,dy,1,()=>{
      c.shadowColor='#50202a98';c.shadowBlur=10;c.shadowOffsetX=13;c.shadowOffsetY=3
      oval(944,809,35,11,'#6b292436')
      c.shadowColor='transparent'
      c.clip(shaker)
      g.crop('family',904,713,73,108,904,713,73,108)
    })
  }
  const enter=1-ramp(t,.13,.58)+ramp(t,1.31,1.94)
  if(enter<1)local(911+dx-100*enter,770+dy+210*enter,.54,()=>{
    c.translate(-1092,-800)
    const hand=new Path2D('M450 565Q481 454 603 497L790 565Q814 571 845 596Q935 653 996 668Q1006 672 1012 684L1055 724L1092 800Q1091 813 1077 807Q1061 799 1054 778L1031 743L1059 824Q1050 843 1034 827L1000 751L982 740L1008 824Q991 840 981 821L949 751L920 728L905 729Q922 749 934 807Q925 820 911 807L882 751L864 736Q789 697 773 660L519 615Z')
    c.shadowColor='#7b331389';c.shadowBlur=13;c.shadowOffsetY=8
    shape(hand,'#ae4e27')
    c.shadowColor='transparent'
    c.clip(hand)
    g.crop('lastlight',433,461,672,380,433,461,672,380)
  },-1.26)
}
function family(g,t){
  const {p}=g
  const slide=p.stage==='table'&&p.sliding
  const close=p.stage==='lean'||p.stage==='linger'?1:0
  const approach=slide?arc(t,0,2.18):0
  const z=close*(.32+.05*ramp(t,.16,3))
  c.save()
  c.translate(-909*z-1044*approach,-64*z-928*approach)
  c.scale(1+z+1.1*approach,1+z+1.1*approach)
  g.cover('family')
  const flame=g.s.reduced?0:Math.sin(g.t*4)*9+Math.cos(g.t*2)*5
  glow(634,613,139+flame,'#ffbd3e47')
  light(1309,172,21+flame*.36)
  for(const [x,y] of [[445,669],[821,599],[1130,639]])for(let i=0;i<13;i++){
    const h=(i*11+t*29)%94
    oval(x+23*Math.sin(i*2+h*.05),y-h,6+i%5,9+i%6,'#fff5dc0c')
  }
  if(slide)passSalt(g,t)
  c.restore()
  motes(g)
}
function supper(g,t){
  switch(g.p.stage){
    case 'stairs':case 'jump':case 'door':case 'place':case 'chair':return terrace(g,t)
    case 'ladle':case 'sailor':return closePlate(g,t)
    case 'leaf':return crooked(g)
    case 'dishes':
      S.stillKitchen(g)

      fill(0,0,W,H,'#260e3657')
      glow(786,522,577,'#ffbd427d')
      oval(895,479,98,15,'#35122789')
      for(let j=0;j<3;j++)oval(895,470-j*11,78,15,cream,sea,3)
      rosa(g,1040,668,382,1)
      lina(g,1454,703,412,-1)
      g.nina(758,721,311,1)
      break
    default:family(g,t)
  }
  vignette()
}

function scarf(){
  shape('M479 335C519 423 433 453 495 578L514 542L547 555C476 459 561 435 516 329Z',vertical(322,253,'#ec5129','#a91e2c','#f7461f','#a91d29'),ink,3)
  shape('M482 338Q502 406 481 462Q458 531 494 561M489 370Q536 417 498 485',null,'#ff9a4d',4)
  shape('M505 335Q468 303 452 342L471 378Q527 388 518 346Z','#b71f21',ink,3)
  shape('M457 346Q479 327 510 344',null,'#fc6435',4)
  peg(488,329,.79,-.22)
}
function kite(t){
  local(721,315-ramp(t,.18,1.45)*145,.55,()=>{
    shape('M0 -62L-67 -3L0 91L67 -3Z',cream,ink,3)
    shape('M0 -62L-67 -3H67L0 91Z','#d63329')
    line(0,-62,0,90,ink,2)
    for(const sign of [-1,1])local(0,0,1,()=>{
      c.scale(sign,1)
      shape('M0 86C-10 124 64 122 40 158Q25 186 66 208',null,sign===1?'#1476bf':'#d63329',sign===1?20:12)
      if(sign===1)for(const [x,y] of [[7,106],[34,125],[40,159],[42,186]])star(x,y,.39,.2)
    })
  },-.42)
}
function wardrobe(g){
  fill(0,0,W,H,'#170e28aa')
  local(836,409,1,()=>{
    box(-526,-334,1052,665,7,vertical(-335,666,'#c5803b','#854224','#562522'),ink,6)
    box(-493,-307,986,601,3,wash(-486,-67,480,120,'#d9803d','#ffc981','#ffdf9e','#f6bb71','#e89e50'),'#73372a',5)
    c.save();c.globalAlpha=.17;c.globalCompositeOperation='multiply'
    g.image('calce',-492,-307,985,600);c.restore()
    for(let i=0;i<60;i++){
      const x=-478+i*16.2
      shape('M'+x+' -300q-12 88 2 208t-7 376',null,i%2?'#fff8c32f':'#922d1523',1+i%3)
    }
    for(let i=0;i<4;i++){
      const y=[204,35,-218,-131][i]
      const label=i<3?52+i:1546
      line(-505,y,-288,y-(i===2?14:2),'#5e3831',4)
      line(-432,y+3,-290,y+(i===2?-11:3),'#50263287',2)
      c.fillStyle=ink;c.font=(i===3?'bold ':'')+'italic 34px Georgia';c.textAlign='left'
      c.fillText(g.line(label),-251,y+11,707)
    }
    local(-347,-131,1,()=>{
      for(let i=0;i<10;i++)oval(i,-3+i*1.3,26,11,'#421c3214')
      for(let i=0;i<7;i++)oval(0,0,14+i*3,6+i*2,null,'#361e311f',1)
    },.63)
  },-.018)
}
function room(g,t){
  g.image('calce',0,-198,W,965)
  g.image('atelier',220,-1,946,661)
  g.crop('atelier',25,71,408,677,-119,8,338,617)
  g.crop('indigo',579,72,899,785,498,65,388,345)
  if(g.s.kiteTied){
    c.save();c.beginPath();c.rect(530,65,318,337);c.clip();kite(g.p.settled?10:t);c.restore()
  }
  g.crop('atelier',449,56,202,431,432,42,105,359)
  c.save();c.translate(1377,0);c.scale(-1,1)
  g.crop('atelier',449,56,202,431,432,42,105,359);c.restore()
  box(1106,111,259,560,2,brass(100,540),ink)
  g.crop('doorway',540,360,446,657,1116,127,238,517)
  for(let i=0;i<2;i++)oval(1229+22*i,444,8,10,sun)
  g.crop('workshop',64,213,729,342,814,442,307,222)
  g.image('rooftops',903,462,189,36)
  g.crop('signal',670,164,246,408,242,358,68,85)
  box(1404,87,258,605,2,brass(86,627),ink)
  fill(1414,104,239,559,vertical(104,560,'#100e31','#6a3045','#ffc862'))
  g.image('vespers',1443,207,177,137)
  for(let i=0;i<6;i++)box(1414,577+i*15,240,18,2,brass(578+i*15,18),ink)
  fill(0,660,W,281,vertical(660,281,'#a84823','#c77839','#a44722'))
  for(let i=0;i<8;i++){
    const y=662+16*i+3.6*i*i
    line(0,y,W,y,'#562128',4)
    line(0,y+3,W,y+3,'#ecad63',2)
    for(let j=0;j<5;j++){
      const x=(i*177+j*462)%1762
      line(x,y,x+(x-836)*.04,y+18+i*7,'#612c23',3)
      line(x+19,y+10,x+201,y+10,'#71311c54',2)
    }
  }
  fill(0,658,W,284,vertical(659,288,'#361f49de','#49213966','#260e2e61'))
  box(-51,375,79,313,3,'#532d23',ink)
  box(-42,605,488,82,2,'#693a28',ink)
  c.save();c.beginPath();c.ellipse(125,509,176,81,-.14,0,pi*2);c.clip()
  g.crop('lastlight',1192,452,356,140,-62,411,375,192);c.restore()
  const quilt='M-49 539Q118 565 202 467Q319 457 379 522L435 672Q333 701 197 679T-56 681Z'
  c.save();c.clip(shape(quilt,'#c13a2c'))
  g.crop('lastlight',0,421,386,364,-51,450,361,250)
  local(310,450,1,()=>{c.scale(-1,1);g.crop('lastlight',0,421,174,364,-158,0,158,250)})
  c.restore()
  g.crop('lastlight',1572,570,91,262,381,453,49,244)
  oval(405,447,28,28,wash(380,426,422,471,'#593227','#b86a37','#422118'),ink)
  fill(0,0,W,H,vertical(0,H,'#13153c90','#2214367d','#0c1236bc'))
  shape('M562 391L884 389L1104 936H145Z','#95cdff19')
  line(8,742,877,742,wash(8,0,877,0,'#fda93d00','#ffda74','#ffc64c00'),4)
  glow(526,742,276,'#ff982e67')
  line(457,339,535,339,'#633620',8)
  oval(457,339,9,9,brass(330,18),ink)
  if(g.p.scarf)scarf()
  else peg(488,329,.79,-.22)
  if(!g.p.scarf)g.nina(834,739,352,-1)
  else local(834,739,1,()=>{
    oval(0,-1,91,12,'#28143270')
    c.scale(-1,1)
    g.crop('return',633,628,621,626,-180,-360,352,374)
  })
  glow(1464,579,304,'#ffb75a53')
  vignette()
  if(g.p.stage==='marks')wardrobe(g)
}
function bed(g,t){
  const {stage}=g.p
  const repeat=stage==='again',asleep=stage==='sleep',listen=stage==='answered'
  const asking=stage==='call'||repeat,answer=stage==='reply'||repeat
  const taps=repeat?[.17]:rhythm,echoes=repeat?[.99]:rhythm
  const tap=asking?taps.reduce((h,b)=>h+arc(t,b-.17,b)+.22*arc(t,b,b+.17),0):0
  const jump=answer?echoes.reduce((h,b)=>h+arc(t,b,b+.31),0):0
  const flour=stage==='bed'?0:stage==='call'?ramp(t,2.42,3.87):1
  const close=stage==='bed'||asleep?0:listen?1-ramp(t,.26,2.41):1
  c.save()
  if(!g.s.reduced){
    c.translate(-1858*close,-1699*close)
    c.scale(1+1.83*close,1+1.83*close)
  }
  g.cover('lastlight')
  glow(1214,834,181,'#ffcf431f')
  if(flour)for(let i=0;i<139*flour;i++){
    const x=1183+Math.sin(i*13)*i*.67,y=833+Math.cos(i*41)*i*.124
    const h=(9+(i*139)%48)*jump
    oval(x,y,1.2,.55,'#4712225b')
    oval(x+h*Math.sin(i)*.12,y-h,.75+i%4*.48,.6+i%3*.38,'#fffad4ed')
  }
  if(tap&&!g.s.reduced){
    glow(1035,832,97*tap,'#ffcb7180')
    for(let i=0;i<18;i++){
      const x=1041+Math.sin(i*9.4)*(42+32*tap)
      const y=832-tap*(3+i*5%19)
      oval(x,y,.83+i%2,.82,'#ffd48ca0')
    }
  }
  c.restore()
  vignette()
  if(asleep)fill(0,0,W,H,'rgba(0,0,0,'+ramp(t,.03,1.1)+')')
}
function night(g,t){
  const key=g.p.stage
  if(key==='room'||key==='marks')room(g,t)
  else bed(g,time)
}
function drag(g,x,y){
  const p=g.p
  if(p.stage==='adjust'){
    dragX+=x;dragY+=y
    if(Math.max(Math.abs(dragX),Math.abs(dragY))<40)return
    if(Math.abs(dragX)>Math.abs(dragY)){
      const n=Math.trunc(dragX/40)
      move(g,n,0);dragX-=n*40;dragY=0
    }else{
      const n=Math.trunc(dragY/40)
      move(g,0,-n);dragY-=n*40;dragX=0
    }
  }
}
function click(g,x,y){
  const {p}=g
  const list=options(g)
  if(!list.length)return
  if(p.stage==='adjust'){
    if(x>1310&&y<340)return move(g,0,1)
    if(x>1310&&y>540)return move(g,0,-1)
    if(x<410||x>1310)return move(g,x<410?-1:1,0)
    return actions[1466](g)
  }
  if(p.stage==='room')return choose(g,x<464?1547:x<1105?1542:1544)
  if(['table','linger'].includes(p.stage)){
    if(y>700)return choose(g,1528)
    return choose(g,x>582&&x<1202?1532:1537)
  }
  list[0][2]()
}
function lensScene(g,t){
  switch(g.p.stage){
    case 'open':case 'reach':case 'squeeze':case 'againTogether':case 'held':return panes(g,t)
    case 'turn':case 'horse':case 'goodbye':return silhouette(g,t)
    case 'cross':{
      const {start,stop,end,reach,leave,arrive}=crossing
      const catchAt=(start-stop)/(start-end)
      const u=t<reach?catchAt*ramp(t,0,reach):mix(catchAt,1,ramp(t,leave,arrive))
      return arch(g,u,1,t>=reach&&t<leave,t<reach)
    }
    default:return lenses(g)
  }
}
function scene(start,mode,images,draw){
  return {
    mode,unsafe:()=>true,actions:options,click,drag,
    enter(g){
      c=g.c
      lastMove=null;failed=-10;dragX=dragY=0
      images.forEach(g.art)
      if(start==='sleeve'){g.p.x??=2;g.p.angle??=-2}
      if(start==='room')g.sound.coast(.21)
      stage(g,g.p.stage||start)
    },
    draw(g){
      c=g.c;c.lineJoin=c.lineCap='round'
      fill(0,0,W,H,ink)
      draw(g,g.s.reduced?10:time)
      advance(g)
    },
    leave(g){if(start==='room')g.sound.coast(1)}
  }
}
const archArt=['station','afterglow','meridian','limonaianight','portonight','lemon','bloom','lenscase','workshop']
S.scenes.lenses=scene('sleeve','nocturne',['handclasp','indigo','nico','embrace',...archArt],lensScene)
S.scenes.homeward=scene('wick','nocturne',['return','embrace','corner','bread','piazza',...archArt],station)
S.scenes.supper=scene('stairs','terrace',['return','indigo','glass','family','lastlight','home','stone','bloom','atelier'],supper)
S.scenes.lastknock=scene('room',null,['return','lastlight','indigo','doorway'],night)
})()
