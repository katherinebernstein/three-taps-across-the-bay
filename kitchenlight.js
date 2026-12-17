;(()=>{
'use strict'
const S=window.Sunset,W=1672,H=941
const ink='#351830',shadow='#431c3c',gold='#ffbf54',cream='#fff2b5',silk='#d01f29'
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,u)=>a+(b-a)*u
const ease=x=>clamp(x)**2*(3-2*clamp(x))
const sweep=(t,a,b)=>ease((t-a)/(b-a))
const pulse=(t,a,b)=>Math.sin(Math.PI*clamp((t-a)/(b-a)))
let c,start,gesture,drag
function pose(g,name=''){gesture=name;start=g.t}
function age(g){return g.s.reduced?20:g.t-start}
function stage(g,name){g.p.stage=name;pose(g,name)}
function dot(x,y,r,color,h=r){
  c.beginPath();c.ellipse(x,y,r,h,0,0,Math.PI*2);c.fillStyle=color;c.fill()
}
function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function path(d,color,w=0){
  const shape=new Path2D(d)
  if(w){c.lineWidth=w;c.strokeStyle=color;c.stroke(shape)}
  else {c.fillStyle=color;c.fill(shape)}
}
function line(x,y,u,v,color,w){path('M'+x+' '+y+'L'+u+' '+v,color,w)}
function local(x,y,z,fn,a=0){
  c.save();c.translate(x,y);c.rotate(a);c.scale(z,z);fn();c.restore()
}
function grad(y,h,...colors){
  const f=c.createLinearGradient(0,y,0,y+h)
  colors.forEach((color,i)=>f.addColorStop(i/(colors.length-1),color))
  return f
}
function glow(x,y,r,color){
  const f=c.createRadialGradient(x,y,0,x,y,r)
  f.addColorStop(0,color);f.addColorStop(1,color.slice(0,7)+'00')
  rect(x-r,y-r,r*2,r*2,f)
}
function plaster(g){
  g.image('calce',0,-220,W,1410)
  rect(0,0,W,H,grad(0,H,'#531732b9','#ffb85541','#501739bd'))
  glow(804,350,790,'#fff19abd')
  path('M284 0H638L1321 914L746 949Z','#ffd68136')
  path('M710 -22H804L1112 407Z','#ffe79030')
}
function light(g){
  const t=g.s.reduced?0:g.t
  for(let i=0;i<31;i++)dot(291+(i*193)%981+21*Math.sin(i+t*.46),((i*119-t*12)%700+700)%700,1+i%3,'#ffeda987')
  rect(0,681,W,260,grad(681,260,'#29163200','#201132c5'))
}
const masks={}
function silhouette(g,key,sx,sy,w,h,x,y,z,clip){
  const source=g.art(key)
  if(!source)return
  const id=key+sx+':'+sy
  if(!masks[id]){
    const paper=document.createElement('canvas')
    paper.width=w;paper.height=h
    const brush=paper.getContext('2d')
    if(clip)brush.clip(new Path2D(clip))
    brush.drawImage(source,sx,sy,w,h,0,0,w,h)
    brush.globalCompositeOperation='source-in'
    brush.fillStyle=shadow;brush.fillRect(0,0,w,h)
    masks[id]=paper
  }
  c.drawImage(masks[id],x,y,w*z,h*z)
}
// Separating Lina's profile from her sleeves keeps the tilt and reach independent.
function mother(g,x,y,z,tilt=0){
  local(x,y,z,()=>{
    silhouette(g,'players',1000,234,538,785,-222,6,1,'M174 17H344V113L284 135L283 201L534 617V785H0V156H117L127 77Q150 16 174 17Z')
    path('M-36 49L-25 -50L20 -51L39 53Z',shadow)
  })
  local(x,y,z,()=>{
    silhouette(g,'players',1000,0,337,309,-222,-228,1,'M0 0H337V239H204L184 261Q153 257 139 299L126 309H0Z')
    path('M-87 72Q-64 41 -37 35L-14 10L-38 3L-98 22Z',shadow)
  },tilt)
}
function arm(x,y,ex,ey,wx,wy,r){
  line(x,y,ex,ey,shadow,r*2)
  line(ex,ey,wx,wy,shadow,r*1.55)
  dot(x,y,r*1.44,shadow)
}
function fingernail(x,y,size,angle){
  local(x,y,size,()=>{
    path('M-7 1Q-8 -6 -2 -7Q6 -9 7 -2L7 7Q6 13 0 13Q-6 13 -7 9Z',grad(-7,22,'#ffdfb0','#ffbd9d','#ee8168'))
    path('M-5 7Q-8 -5 -2 -5Q-4 -2 -3 4Z','#fff5cdcc')
    path('M-5 11Q1 15 6 10','#9f383685',1.2)
  },angle)
}
function finger(x,y,size,angle){
  local(x,y,size,()=>{
    path('M6 -10Q15 -6 17 13L18 119L5 128Q12 88 7 62Q10 53 7 36Q12 9 6 -10',grad(75,53,'#ad3a3759','#ad3a3700'))
    path('M-15 18Q-9 -20 4 -10Q-8 -8 -8 9L-8 26L-10 22L-9 49L-14 64ZM-13 72L-7 66L-9 107L-15 118Z','#ffdf8ea3')
    glow(-2,61,20,'#d63e385f')
    path('M-8 59Q-2 55 6 58M-5 63Q0 61 4 62M-6 25Q-2 24 3 25','#9d34334f',1.5)
    path('M-8 55Q-4 50 3 54L-6 56ZM-8 68L2 66L-6 71Z','#ffe0a28c')
    fingernail(0,1,1,0)
  },angle)
}
function littleFinger(g,hook,paint,edge){
  // The tip passes behind the ring finger and only the pad shows through the gap.
  const m=(a,b)=>mix(a,b,hook)
  const d=`M37 -31 Q${m(47,48)} -54 ${m(54,46)} -72
    C${m(57,43)} ${m(-79,-80)} ${m(65,26)} ${m(-91,-84)} ${m(70,13)} ${m(-111,-80)}
    C${m(72,1)} ${m(-126,-77)} ${m(90,0)} ${m(-125,-97)} ${m(89,12)} ${m(-110,-100)}
    Q${m(86,44)} ${m(-94,-106)} ${m(76,60)} ${m(-72,-86)}
    C${m(74,73)} ${m(-60,-75)} ${m(65,73)} -43 60 -14`
  if(g)path(d,edge,3.6)
  path(d+'L48 3L26 -15Z',paint)
  if(!g)return
  c.save();c.clip(new Path2D(d))
  path(`M${m(86,6)} ${m(-115,-94)} Q${m(83,51)} -81 ${m(69,57)} -65 Q65 -43 49 -13L75 -8L100 -111Z`,grad(-54,26,'#a0323655','#a0323600'))
  glow(m(68,61),-72,22,'#dd43367f')
  path(`M${m(72,52)} ${m(-115,-80)} Q${m(45,47)} -48 39 -30 L46 -33Z`,'#ffe59caf')
  if(hook>0){
    c.globalAlpha=hook
    glow(23,-90,40,'#7f1929ff')
    path('M45 -90Q55 -89 60 -80L54 -82Z','#ffdc8d')
    path('M51 -74Q56 -77 61 -75','#9331349c',1.6)
  }
  c.globalAlpha=1-sweep(hook,.05,.55)
  fingernail(m(79,13),m(-110,-91),.8,m(.33,-1.2))
  c.restore()
}
function palm(x,y,z,angle=0,g=null,hook=0,one=false,reach=null){
  local(x,y,z,()=>{
    const paint=reach?grad(-174,286,'#ffce8f','#ffbc81','#f39465','#ffb884'):
      g?grad(-174,272,'#ffce8f','#ffb36e','#e97850','#b84636'):shadow
    const edge=grad(-171,257,'#c45c3e','#a13b31','#772638')
    if(!one)littleFinger(g,hook,paint,edge)
    const wrist='M60 -14C63 41 31 53 31 79'+(reach?reach.outline:g?'L32 89Q3 94 -35 85':'Q-1 111 -35 77')+'Q-32 65 -50 45Q-56 36 -60 24'
    const index='C-60 -48 -69 -64 -70 -91C-74 -109 -79 -125 -80 -144C-81 -167 -60 -169 -57 -149L-48 -111C-41 -96 -46 -90 -41 -72L-36 -46Q-34 -40 -30 -46'
    const hand=wrist+(one?
      'C-77 -16 -66 -38 -55 -55Q-58 -119 -54 -165C-54 -187 -32 -187 -31 -164Q-29 -136 -29 -109L-26 -59Q-15 -77 2 -62Q21 -66 31 -52Q60 -51 60 -14':
      'C-68 3 -77 2 -93 -21C-107 -36 -130 -52 -117 -62C-106 -70 -94 -53 -79 -41Q-59 -21 -60 -33'+index+
      'C-30 -79 -28 -83 -28 -104L-27 -160C-26 -187 -3 -184 -3 -164C-2 -147 -3 -119 -1 -106C1 -94 -3 -63 1 -47Q3 -40 6 -46'+
      'L14 -97Q20 -121 23 -145C25 -168 47 -168 46 -144Q44 -121 40 -108C37 -96 40 -94 36 -76L31 -41Q31 -29 37 -31')
    if(g)path(hand,edge,3.6)
    else if(hook>0){
      c.save();c.globalAlpha=hook
      path('M14 -99L10 -79M40 -108Q37 -96 38 -77','#ffc36fa8',2.6)
      c.restore()
    }
    path(hand,paint)
    if(!g)return
    c.save();c.clip(new Path2D(hand))
    if(reach)reach.shade()
    glow(-41,-12,91,'#ffcd7be6')
    glow(66,44,87,'#701330a3')
    if(one){
      finger(-43,-165,1,0)
      path('M-27 -55L-18 -26M3 -57L8 -26M31 -48L33 -19M-49 -43Q-32 -25 -29 9','#a842356f',2)
    }else{
      finger(-69,-150,.98,-.19)
      finger(-15,-166,1.07,-.015)
      finger(35,-149,.96,.165)
      path('M-121 -50Q-84 -9 -57 0Q-45 4 -32 40Q-56 21 -60 14Z','#bd42364f')
      path('M-119 -56Q-112 -72 -95 -52Q-101 -56 -106 -55L-78 -29Z','#ffe2a1d9')
      fingernail(-111,-51,.87,-.67)
      path('M-92 -26Q-90 -31 -85 -33M-69 -26Q-59 -15 -53 -14','#ac403561',1.8)
    }
    if(!reach)path('M-62 6Q-50 34 -34 52L-31 85L-41 83ZM59 -10Q51 25 25 52L17 83L48 83Z','#87213343')
    for(const [a,b] of [[-43,-26],[-14,-31],[15,-27],[43,-18]]){
      glow(a,b,23,'#db463d8c')
      path(`M${a-9} ${b+4}q2 -10 15 -6l-5 3Z`,'#ffe5ab94')
      path(`M${a+9} ${b}q0 10 ${-a*.3} 45q${a*.32} -39 ${a*.3-3} -39Z`,'#9e353326')
    }
    c.globalAlpha=.24;c.globalCompositeOperation='overlay'
    g.crop('calce',180,231,453,652,-125,-183,213,303)
    c.restore()
    if(reach)return
    path('M-35 84Q-8 94 32 87','#792437',6)
    path('M-35 82Q-8 92 32 85',grad(81,10,'#ffdc7b','#ee952d','#a44225'),4.5)
    path('M-31 82Q-23 85 -15 85','#ffee9f',2)
  },angle)
}
function forearm(g,shape,shade){
  c.save();c.clip(new Path2D(shape))
  rect(-52,60,1010,1180,grad(83,302,'#b34635','#ffb96c','#ed7945'))
  path(shade,grad(70,285,'#82223698','#a32c3157','#8c2c3400'))
  c.globalAlpha=.23;c.globalCompositeOperation='overlay'
  g.image('calce',-58,70,624,625)
  c.restore()
}
function closeGlass(g,near){
  if(!near)return S.glass(g,1)
  c.save()
  c.translate(-118,-56);c.scale(1.42,1.24)
  S.glass(g,1)
  c.restore()
}
S.kitchenShadow=(g,chop,gaze,t)=>{
  c=g.c
  const wave=t!=null&&gesture==='wave',knock=t!=null&&gesture==='knock'
  const lift=knock?sweep(t,.26,.8):0
  const lower=t==null?0:wave||knock?1:sweep(t,0,.5)
  const release=t==null?0:sweep(t,.5,.85)
  c.save();c.beginPath();c.rect(315,14,413,389);c.clip()
  if(knock){
    const x=mix(756,543,sweep(t,0,.44))
    rect(x-70,335,140,86,shadow);line(x-73,333,x+73,333,shadow,10)
  }
  const x=476+58*lift, y=222-51*lift
  mother(g,x,y,.54,.27-.62*gaze)
  line(398,398,714,398,shadow,9)
  const tilt=-.98*chop
  const handle=371+19*lower
  const wrist=handle-41*release
  if(wave||knock){
    const up=wave?(g.s.reduced?1:sweep(t,.18,.62)-sweep(t,2.1,2.58)):lift
    const wristX=x+112+up*10,wristY=y+127-up*123-lift*49
    arm(x+29,y+41,x+88,y+94-up*9,wristX,wristY,13)
    if(up>.08){
      const tilt=wave?-.14+Math.sin(t*10)*(.36*pulse(t,.36,1.43)+.18*pulse(t,1.5,2.2)):0
      const beat=knock?pulse(t,.78,1)+pulse(t,1.05,1.27)+pulse(t,1.32,1.54):0
      palm(wristX,wristY-17-beat*9,.174,tilt,null,0,knock)
      if(beat>0)glow(wristX,wristY-59,37*beat,'#fff8b2e0')
    }else path('M565 348Q595 331 617 352L626 359L598 354Z',shadow)
  }else{
    const wx=564+24*Math.cos(tilt)-(wrist-316)*Math.sin(tilt)
    const wy=316+24*Math.sin(tilt)+(wrist-316)*Math.cos(tilt)
    arm(505,263,564,316,wx,wy,13)
    local(wx,wy,1,()=>path('M-15 -3Q-3 -16 18 -9L25 3Q24 11 10 11L-10 9Z',shadow),tilt)
  }
  local(564,316,1,()=>{
    local(595-564,handle-316,1,()=>path('M-34 -3H12L73 8Q38 11 5 7L3 2L-34 2Z',shadow),.28*(1-lower))
  },tilt)
  c.restore()
}
function greet(g){
  const t=age(g),wave=gesture==='wave',knock=gesture==='knock'
  c.save()
  c.translate(W/2,H/2);c.rotate(-.042);c.scale(1.57,1.57);c.translate(-655,-302)
  S.stillKitchen(g)
  S.wall(g)
  S.board(g)
  S.kitchenShadow(g,0,1,t)
  rect(-70,-155,1860,1120,'#40164436')
  c.restore()
  closeGlass(g,(wave||knock)&&(g.s.reduced||t<1.55))
  if(wave||knock){
    const hand=wave?sweep(t,0,.22)-sweep(t,1.12,1.55):1-sweep(t,.44,.75)
    if(hand>0||g.s.reduced){
      const y=g.s.reduced?498:855-357*hand
      local(1160,y,1.04,()=>{
        forearm(g,'M-34 81Q-15 238 186 688L395 604Q89 229 30 82Z','M17 79Q37 260 325 644H502L41 80Z')
        palm(0,0,1,0,g,0,knock)
      },-.24+(wave&&!g.s.reduced?.24*Math.sin(t*10):0))
    }
  }
}
S.terraceSign=g=>{
  c=g.c
  local(1088,405,1.12,()=>{
    const bent='M-34 81C-17 144 168 351 265 364Q365 384 343 267Q340 246 326 236Q311 227 298 232Q285 240 278 242Q271 249 252 255L231 269C190 267 60 136 30 82Z'
    path(bent,'#9c422b',3)
    forearm(g,bent,'M15 86Q55 187 217 268Q242 286 275 292Q300 278 351 255L330 215L290 204Z')
    c.save()
    c.clip(new Path2D(bent))
    const elbow=c.createRadialGradient(307,306,5,301,302,81)
    elbow.addColorStop(0,'#f4925cb9');elbow.addColorStop(.68,'#ec683779');elbow.addColorStop(1,'#d8492400')
    rect(139,191,239,211,elbow)
    c.restore()
    palm(0,0,1,0,g,1)
  },-.34)
}
function sign(g){
  const t=age(g),done=g.p.stage==='signed',curl=done?1:g.s.reduced?1:sweep(t,.17,.58)
  plaster(g)
  glow(785,421,412,'#ffe694bd')
  mother(g,386,464,1.3,-.19)
  arm(455,580,532,716,719,548,40)
  palm(748,434,1.46,.13,null,curl)
  const right=done?1:0
  const meet=right*sweep(t,.18,.95)
  local(1096-314*meet,456-20*meet,1.29,()=>{
    forearm(g,'M-34 81Q-45 236 33 436H198Q37 213 30 82Z','M15 83Q15 205 121 440H211L44 81Z')
    palm(0,0,1,0,g,right*sweep(t,0,.38))
  },-.17+.28*meet)
  light(g)
  closeGlass(g,true)
}
function measure(g){
  const {p}=g,t=age(g),low=p.stage==='child',count=p.stage==='count',standing=p.stage==='height'
  const sit=p.stage==='sit',lean=sit||p.stage==='rest'
  const rise=low?0:standing?sweep(t,0,.55):1
  const duck=standing?pulse(t,1.22,1.8):0
  const reach=low?0:standing?.78*sweep(t,.27,.87)+.22*sweep(t,.95,1.23):1
  const bend=sit?1:lean?sweep(t,0,.74):0
  const settle=sit?sweep(t,.24,1.57):0
  plaster(g)
  const ledge=794
  line(340,ledge,1322,ledge,shadow,9)
  const y=335+96*bend+136*settle, x=544+144*bend+70*settle
  mother(g,x,y,.94,low?.47-.64*sweep(t,.5,1.6):.45*bend+.25*settle)
  if(!low&&!lean){
    const h=535-52*duck
    local(982+57*duck,ledge-h+270*(1-rise),1,()=>{
      c.scale(-1,1)
      c.save();c.beginPath();c.rect(-400,-80,800,h+80-270*(1-rise));c.clip()
      silhouette(g,'nina',1006,0,304,504,-203,-19,h/469)
      c.restore()
    },standing?.035*Math.sin(t*19)*pulse(t,.63,1.07):0)
  }
  if(count){
    const extra=g.t-start>.97
    arm(x+41,y+95,678,522,748,374,24)
    palm(750,317,.63,.18,null,0,extra)
    local(290,315,1,()=>{
      c.scale(-1,1)
      arm(-211,114,-93,190,-12,55,24)
      palm(0,0,.63,.12)
    })
  }else if(lean){
    const wrist=826+111*settle
    arm(x+44,y+83,724+56*settle,705+58*settle,wrist,767,26)
    local(wrist,767,1,()=>path('M-9 -17Q25 -25 50 -7L94 11Q102 15 99 22H16L-10 17Z',shadow))
    const lower=sit?sweep(t,.06,1.24):0
    glow(838+59*lower,317+228*lower,212,'#ffc46831')
    local(917+45*lower,417+244*lower,1,()=>{
      forearm(g,'M-28 67Q-24 227 248 821L458 1210L853 1100L491 694Q87 221 25 67Z','M11 68Q43 215 354 667H524L34 67Z')
      palm(0,0,.83,0,g,1)
    },-.43-.22*lower)
  }else{
    const lineY=mix(494,263,reach)
    arm(x+33,y+82,mix(686,736,reach),lineY+64,884,lineY,26)
    local(884,lineY,1,()=>path('M-27 -10Q-6 -26 35 -18L86 -10Q109 -7 102 0H20L-8 12Z',shadow))
    if(low){
      line(906,509,1150,509,shadow,13)
      rect(1103,512,27,285,shadow)
    }
  }
  closeGlass(g,lean)
}
const rail=365,center=808,edge=1280,level=298
// The shadow endpoints also govern where Lina has to stop, including overshooting the pantry.
function projection(p){
  const width=350+50*p.lamp
  const gap=[36,14,-5,-10,-18][p.rack]*width/450
  const left=center-width,join=center+gap
  const last=join+width*(1-.22*Math.max(0,p.rack-2))
  const loop=1337-p.cord*45
  const miss=left>rail?951:join>center?952:last>edge?953:last<loop?954:0
  const stop=miss===951?rail:miss===952?center:miss===953?last-(last-join)/3:last
  return {width,left,join,last,loop,miss,stop}
}
function signal(g){
  const {p,s}=g,{miss}=projection(p)
  pose(g,'try')
  p.tried=true
  if(miss){
    if(!p.misses.includes(miss)){
      p.misses.push(miss)
      g.say([miss])
    }
    return
  }
  s.unbolted=true
  p.stage='tug'
  g.note(1633)
  const delay=s.reduced?0:1.47
  g.sound.spot(15.31,.24,.68,.92,delay)
  g.sound.spot(31.04,.63,.47,.97,delay+.19)
  if(s.reduced)boltOpens(g)
}
function boltOpens(g){
  g.p.stage='open'
  g.goal(960)
  start=Math.min(start,g.t-1.91)
  g.say([958,959])
}
const controls={
  rack:['arrowleft','Bring the wing forward','arrowright','Push the wing back','Leave it',4],
  lamp:['arrowdown','Farther away','arrowup','Closer to the rack','Park the lamp',4],
  cord:['arrowright','Toward the door','arrowleft','Toward the girls','Tie off',2]
}
function adjust(g,delta){
  const p=g.p,n=p.tool,old=p[n]
  p[n]=clamp(old+delta,0,controls[n][5])
  if(p[n]===old)return
  g.sound.spot(15.31,.15,.32,.81+.08*p[n])
  p.tried=false
}
function hold(g,tool){
  g.p.tool=tool
  drag=0
}
function rackActions(g){
  const p=g.p
  if(p.tool){
    const [k1,less,k2,more,letGo]=controls[p.tool]
    const down=[k1,less,()=>adjust(g,-1)],up=[k2,more,()=>adjust(g,1)]
    return [...(p.tool==='rack'?[down,up]:[up,down]),['f',letGo,()=>hold(g,'')]]
  }
  return [['1',936,()=>hold(g,'rack')],['2',939,()=>hold(g,'lamp')],['3',942,()=>hold(g,'cord')],['f',945,()=>signal(g)],back(g)]
}
function brass(x,y,r){
  dot(x,y+2,r+2,ink)
  dot(x,y,r,grad(y-r,r*2,cream,'#db9336','#894724',gold))
  line(x-r*.44,y+r*.4,x+r*.44,y-r*.4,'#803820',r*.27)
}
function beam(x,y,u,v,w){
  line(x,y,u,v,ink,w+8);line(x,y,u,v,'#883a21',w)
  line(x,y-3,u,v-3,'#d47835',w*.55)
  line(x,y-.37*w,u,v-.37*w,'#ffe288',w*.11)
}
function boltGuide(x,y,z){
  local(x,y,z,()=>{
    rect(-20,-60,45,118,ink)
    rect(-17,-56,39,110,grad(-58,112,gold,'#99502b','#faba4b','#773124'))
    brass(0,-43,7);brass(0,41,7)
    rect(-21,-32,42,64,ink)
    rect(-17,-29,34,59,grad(-25,50,'#6b341f','#ffcc63','#fff5b2','#cd7022','#854225'))
    rect(-17,-26,4,52,'#ffdb6a')
  })
}
function bolt(x,y,z,angle){
  local(x,y,z,()=>{
    const metal=grad(-25,50,'#6b341f','#ffcc63','#fff5b2','#cd7022','#854225')
    line(-100,0,135,0,ink,49);line(-100,0,135,0,metal,42)
    dot(0,0,35,ink);dot(0,0,31,metal)
    local(0,0,1,()=>{
      line(0,0,11,-53,ink,22);line(0,0,11,-53,gold,14)
      brass(11,-56,20)
      path('M9 -42C-20 -72 -35 -28 -22 -3Q-5 23 -20 53M10 -41L19 -12L6 12L16 49','#075172',7)
      path('M10 -42C-19 -72 -34 -28 -21 -3Q-4 23 -19 53M11 -41L20 -12L7 12L17 49','#71dce1',3)
    },angle)
  })
}
function loop(x,y,pin,taut=0){
  const shape='M'+pin+' '+(y-29)+'C'+(pin-50)+' '+(y-40)+' '+(x+40)+' '+(y-25)+' '+(x+32)+' '+(y-22)+
    'C'+(x-8)+' '+(y-30)+' '+(x-8)+' '+(y+34)+' '+(x+32)+' '+(y+23)+'Q'+(pin-43)+' '+(y+22)+' '+pin+' '+(y-29)
  for(const [color,w] of [['#581427',21],[silk,15],['#ff7144',4]])path(shape,color,w)
  local(x+42,y-23,1,()=>{
    path('M0 0L-8 -31L10 -20L17 -35L18 2Z','#bb2126')
    dot(6,-2,9,'#f0482b')
  },taut*.47)
}
function walker(x,y,z,t,angle=0){
  local(x,y,z,()=>{
    const a=Math.sin(t)*5
    path('M-6 -27Q-34 -16 -52 -53L-79 -100L-52 -114Q-42 -99 -22 -86Q-8 -81 -2 -65L-1 -48Z',shadow)
    path('M-33 -69Q-3 -62 0 -45Q5 -34 -11 -40L-26 -51',shadow,10)
    line(-28,-46,-25,-19+a,shadow,13);line(-25,-19+a,-39,-7+Math.max(a,0)+28*angle,shadow,12)
    line(-14,-45,-9,-20-a,shadow,13);line(-9,-20-a,0,-6-Math.min(a,0),shadow,12)
    path('M-56 -68Q-39 -51 -16 -58','#692848',3)
  },angle)
}
function pinScene(g){
  const t=age(g),testing=g.p.stage==='track'
  plaster(g)
  g.crop('doorway',567,443,185,523,1000,0,701,998)
  rect(1000,0,690,H,'#26123172')
  beam(994,-27,994,991,47)
  rect(0,565,W,14,ink)
  path('M574 -40H652L985 583H741Z','#fffcabbb')
  mother(g,336,387,1.27,-.07)
  const wrist=testing?558:777
  arm(349,490,495,525,wrist,testing?477:237,30)
  const shake=g.s.reduced?0:Math.sin(t*13)*pulse(t,0,1.43)
  line(616,337,979,358,'#35183073',19)
  if(!testing)walker(855+shake*8,368,1.23,0)
  path('M1130 -12V131Q1130 218 871 369','#701927',17)
  path('M1130 -12V131Q1130 218 871 369','#ef4e29',9)
  bolt(1084+shake*3.36,389,1.68,shake*.28)
  boltGuide(949,389,1.68);boltGuide(1240,389,1.68)
  loop(827,394,1081,0)
  if(testing){
    line(110,566,637,566,shadow,21)
    walker(628,556,.9,t<1.2?t*14:0)
  }
  if(testing&&t<1.3){
    local(1120+15*shake,109,1.27,()=>{
      path('M-48 -100L-25 82L21 80L57 -135Z',grad(-20,132,'#ffce81','#c25832'))
      palm(0,119,-.91,.09,g,0,true)
    },.16)
  }
  light(g)
  S.glass(g,1,!testing)
}
function paperGirl(x,y,span,index,real,kick,shoe){
  local(x,y,span/144,()=>{
    const fill=real?'#21203a':shadow
    dot(1,-40,22,fill);dot(-19,-44,12,fill)
    path('M-17 -43Q-30 -67 -9 -58L-7 -70L3 -58Q26 -67 21 -44Z',fill)
    path('M-14 -26L-42 54Q0 68 42 54L14 -26Z',fill)
    path('M-63 -6L-14 -20L14 -20L63 -6L63 8L0 -5L-63 8Z',fill)
    for(const dir of [-1,1]){
      line(dir*60,0,dir*66,0,fill,13)
      local(dir*16,52,1,()=>{
        line(0,0,5*dir,42,fill,12)
        const leftShoe=index===2&&dir<0
        if(real)local(5*dir,42,1,()=>S.paperFoot(c,dir,!leftShoe||shoe,leftShoe&&shoe))
        else line(5*dir,42,17*dir,42,fill,leftShoe&&!shoe?10:14)
      },dir<0?kick*1.18:0)
    }
    if(real){
      dot(0,8,5,gold)
      path('M-22 -30L18 -27L21 -19L-8 -16L-39 -9L-50 -19L-45 -30Z',silk)
      path('M-39 -28L-13 -23L18 -26','#ff8255',2)
      line(0,-66,0,-54,'#9c5824',6)
      dot(0,-52,3,cream)
    }
  })
}
function wing(g,start,end,y,dy,first,real,kick){
  const w=(end-start)/3,h=dy/3
  if(real){
    beam(start,y-65,end,y+dy-65,16)
    line(start,y-45,end,y+dy-45,ink,4)
    line(start,y-46,end,y+dy-46,cream,2)
    brass(end,y+dy-65,12)
  }
  for(let i=0;i<3;i++){
    const n=i+first
    const dip=n===5?kick*11:0
    paperGirl(start+w*(i+.5),y+h*(i+.5)+dip,w,n,real,kick,g.s.shoe)
  }
}
function lamp(g,y){
  local(center,y,1,()=>{
    if(g.p.tool==='lamp')glow(0,0,196,'#fff397de')
    for(const x of [-47,47])beam(x,-10,x,293,11)
    path('M-83 40L-68 71H68L83 40Z',ink)
    line(-69,52,69,52,gold,9)
    dot(1,6,78,ink,51);dot(0,-2,72,grad(-39,85,cream,'#cf6723','#672127'),47)
    dot(0,-11,63,ink,38)
    dot(0,-15,59,'#ffc549',37)
    dot(0,-20,51,cream,30)
    dot(0,-30,21,'#fffef5',16)
    glow(0,-23,95,'#fff9a0d9')
    brass(-48,42,9);brass(48,42,9)
  })
}
function rackScene(g){
  const {p,s}=g,t=age(g),{width,left,join,last,loop:eye,miss,stop}=projection(p)
  const open=p.stage==='open'||p.stage==='tug',reaching=p.tried||open
  const travel=reaching?sweep(t,0,open?1.26:.89):0
  const slide=open?sweep(t,1.33,1.91):0
  const kick=open?pulse(t,1.76,2.52):0
  const release=open?sweep(t,1.91,2.32):0
  const swing=open?sweep(t,2.02,2.68):0
  plaster(g)
  g.crop('atelier',14,32,391,580,0,0,215,524)
  rect(0,0,220,545,'#29163679')
  beam(220,-21,220,537,22)
  g.crop('wave',261,353,160,145,0,335,205,168)
  rect(221,0,edge-221,514,grad(0,518,'#38153461','#fff49030','#f8983903','#3615316e'))
  glow(848,291,537,'#fff58da1')
  c.save();c.beginPath();c.rect(0,0,edge,520);c.clip()
  line(16,level,rail-10,level,shadow,21)
  rect(245,level,14,130,shadow)
  dot(349,level,16,shadow)
  wing(g,left,center,level,0,0,false,kick)
  wing(g,join,last,level,0,3,false,kick)
  c.restore()
  g.crop('home',156,157,426,632,edge,0,W-edge,663)
  const seam=1470
  g.crop('doorway',557,414,210,603,edge,0,seam-edge,667)
  rect(edge,0,seam-edge,648,'#3b0f305e')
  beam(edge+13,-10,edge+13,670,24)
  beam(seam-3,-10,seam-3,670,6)
  const fixed=c.getTransform()
  c.save()
  c.translate(W,0)
  c.transform(1-.72*swing,-.16*swing,0,1,0,0)
  c.translate(-W,0)
  g.crop('doorway',767,378,224,639,seam,-40,W-seam,707)
  rect(seam,-40,W-seam,688,'#3b0f305e')
  if(swing)beam(seam,-40,seam,670,9*swing)
  if(last>edge&&!swing){
    c.save()
    c.beginPath();c.rect(edge,100,380,350);c.clip()
    c.translate(edge,level-31);c.transform(.58,-.86,0,1,0,0);c.translate(-edge,-level)
    wing(g,join,last,level,0,3,false,0)
    c.restore()
    rect(edge-22,194,44,240,'#40133769')
    rect(edge-2,169,3,281,'#fff6ba')
  }
  const x=eye+12*slide
  const loopX=mix(x,1464,swing)
  const cord='M1516 -40L1516 111Q1513 143 '+(loopX+41)+' '+(level-26)
  if(p.tool==='cord')glow(loopX+60,267,122,'#ffdf88b4')
  path(cord,ink,14);path(cord,silk,10);path(cord,'#ff8b4c',3)
  beam(1474,99,1557,99,16)
  brass(1516,104,15)
  const pin=1505+62*slide
  bolt(pin,level,.73,-slide*.85)
  boltGuide(1606,level,.73)
  c.save();c.setTransform(fixed)
  boltGuide(1440,level,.73)
  c.restore()
  loop(loopX,level,pin-22*slide,slide)
  c.restore()
  const handX=mix(Math.min(345,left+width/18-9),open?mix(x+5,last-7,release):stop-6,travel)
  const moving=travel>0&&travel<1
  walker(handX,level-5+11*kick+(moving?Math.sin(travel*65)*4:0),.78,moving?travel*55:0,.28*release)
  if(reaching&&miss&&travel===1){
    const gapX=miss===951?(rail+left)/2:miss===952?(join+center)/2:miss===953?edge:(last+eye)/2
    glow(gapX,level,31,'#fff3ae90')
  }
  rect(0,502,W,439,grad(502,378,'#632934','#492134','#281725'))
  g.crop('atelier',437,536,1111,241,0,530,W,440)
  rect(0,524,W,419,grad(524,400,'#ffac63ae','#ffcf76c9','#52152bc6'))
  beam(-24,510,1710,510,29)
  const lampY=781-p.lamp*19
  path('M'+(center-55)+' '+lampY+'L'+left+' 269H'+last+'L'+(center+55)+' '+lampY+'Z','#ffeb820d')
  const hinge=822,near=460,far=hinge+(last-join)*355/width,depth=(2-p.rack)*21
  if(p.tool==='rack')glow(hinge,525,144,'#ffde88bb')
  beam(405,514,475,556,17);beam(1259,514,far,554+depth,17)
  wing(g,near,hinge,620,0,0,true,kick)
  wing(g,hinge,far,620,depth,3,true,kick)
  brass(hinge,555,23)
  lamp(g,lampY)
  light(g)
}
function back(g){return ['esc','Step away',()=>g.go('garden')]}
function tap(g){
  pose(g,'knock')
  for(const offset of [0,.2,.4,.89,1.16,1.43])g.sound.spot(47.155,.14,.52,offset<.8?1.3:.88,offset)
  g.say([908,909])
}
function callDoor(g){
  g.say([923],()=>{
    stage(g,'pin')
    g.goal(925,1738)
    g.sound.spot(15.31,.14,.55)
  })
}
function meet(g){
  const {p,s}=g
  const action=(n,fn)=>[['f',n,fn],back(g)]
  switch(p.stage){
    case 'greet':
      return [['1',904,()=>pose(g,'wave')],['2',906,()=>tap(g)],['f',910,()=>stage(g,'sign')],back(g)]
    case 'sign':
      return action(912,()=>{
        s.recognized=true
        stage(g,'signed')
        g.say([913],()=>{g.note(1630);stage(g,'child')})
      })
    case 'child':return action(915,()=>stage(g,'height'))
    case 'height':
      return action('Continue',()=>{
        stage(g,'count')
        g.say([918],()=>{g.note(1632);stage(g,'rest');g.goal('')})
      })
    case 'rest':return [['1',920,()=>stage(g,'sit')],['f',921,()=>callDoor(g)],back(g)]
    case 'sit':return action(921,()=>callDoor(g))
    case 'pin':
      return action(929,()=>{
        stage(g,'track')
        for(const dt of [0,.45,.88])g.sound.spot(15.31,.17,.61,.91,dt)
        g.say([930,932])
      })
    case 'track':return action(934,()=>stage(g,'rack'))
    case 'rack':return rackActions(g)
    case 'tug':return [['f','Continue',()=>boltOpens(g)]]
    case 'open':return [['f',960,()=>{stage(g,'stairs');g.goal(961);g.sound.step(false)}]]
    case 'stairs':return [['f',961,()=>g.go('afterkitchen')]]
  }
  return []
}
function terraceDoor(g){
  const door=g.art('doorway')
  if(!door)return
  if(!masks.terraceDoor){
    const panel=document.createElement('canvas')
    panel.width=411;panel.height=1458
    const brush=panel.getContext('2d')
    // The far edge is shorter, so the top and bottom rails converge in opposite directions.
    for(let i=0;i<panel.width;i++){
      const u=i/panel.width,h=mix(371,486,u)
      brush.drawImage(door,777+200*u*486/h,377,1,625,i,159*(1-u),1,h*3)
    }
    masks.terraceDoor=panel
  }
  c.drawImage(masks.terraceDoor,1512,288,137,486)
  line(1512,341,1512,712,'#442021',14)
  brass(1533,526,11)
}
function terrace(g){
  const t=age(g)
  g.crop('home',0,0,1220,941,0,0,1220,941)
  g.crop('doorway',0,0,1160,1024,905,0,882,780)
  g.crop('home',174,799,890,142,905,780,767,161)
  rect(905,0,16,786,'#44212b56')
  g.crop('bloom',0,0,635,601,715,-181,480,445)
  g.crop('bloom',614,0,621,604,807,-142,387,377)
  rect(0,0,W,H,grad(0,H,'#7c18493e','#e25d1b32','#461936a7'))
  const opening='M1325 774V288H1649V774Z'
  c.save();c.clip(new Path2D(opening))
  rect(1325,288,330,490,'#291327')
  g.crop('atelier',0,80,426,802,1334,279,287,431)
  rect(1320,274,340,438,'#421e2e87')
  rect(1331,710,334,75,grad(710,75,'#844126','#ffba62'))
  path('M1325 288L1360 324V716L1325 778Z','#58262a')
  path('M1649 288L1512 341V711L1649 777Z','#306052')
  terraceDoor(g)
  glow(1398,645,172,'#ffb253ab')
  c.restore()
  path('M1324 774H1650L1548 941H839Z','#ffc06640')
  line(1318,777,1652,777,'#77462a',15)
  line(1318,772,1652,772,'#ffd99e',6)
  const step=g.s.scene==='afterkitchen'?1:sweep(t,0,1)
  g.nina(377+step*918,808+Math.sin(step*22)*8,381,1,step<1)
  light(g)
}
S.scenes.contact={
  mode:null,unsafe:()=>true,
  enter(g){
    const {p,s}=g
    p.stage??='greet';p.rack??=0;p.lamp??=0;p.cord??=0;p.misses??=[]
    pose(g,p.stage==='greet'?'enter':'')
    drag=0
    if(s.unbolted&&p.stage!=='tug')g.goal(p.stage==='stairs'?961:960)
    else if(['pin','track','rack'].includes(p.stage))g.goal(925,1738)
    else g.goal('',s.recognized?undefined:1734)
  },
  actions:meet,
  key(g,k){
    if(k==='esc'&&g.p.tool){hold(g,'');return true}
  },
  drag(g,dx,dy){
    const tool=g.p.tool
    if(!tool)return
    drag+=tool==='lamp'?-dy:tool==='cord'?-dx:dx
    if(Math.abs(drag)>29){adjust(g,Math.sign(drag));drag=0}
  },
  click(g,x,y){
    const p=g.p,list=meet(g)
    const use=key=>list.find(row=>row[0]===key)?.[2]()
    if(p.stage==='greet'){
      if(x<683)use('1')
      else if(x>1275)use('2')
      else use('f')
    }else if(p.stage==='rest'&&x<960)use('1')
    else if(p.stage==='rack'){
      if(p.tool){
        const dir=p.tool==='lamp'?781-p.lamp*19-y:p.tool==='cord'?projection(p).loop+42-x:x-822
        if(Math.abs(dir)<15)hold(g,'')
        else adjust(g,Math.sign(dir))
      }else if(y>670&&x>642&&x<978)use('2')
      else if(y>491&&x>377&&x<1312)use('1')
      else if(x>1206&&y<485)use('3')
      else if(y<474)use('f')
    }else use('f')
  },
  draw(g){
    c=g.c;c.lineCap=c.lineJoin='round'
    switch(g.p.stage){
      case 'greet':greet(g);break
      case 'sign':case 'signed':sign(g);break
      case 'child':case 'height':case 'count':case 'rest':case 'sit':measure(g);break
      case 'pin':case 'track':pinScene(g);break
      case 'tug':
        rackScene(g)
        if(age(g)>=1.91&&!g.busy)boltOpens(g)
        break
      case 'rack':case 'open':rackScene(g);break
      case 'stairs':terrace(g);break
    }
  }
}
let onAir,touchDuration
function kitchenGoal(g){
  const {s}=g
  if(s.reunited)g.mainGoal()
  else if(!s.sought)g.goal('',1742)
  else if(s.spotted||s.bulletin)g.goal(992)
  else g.goal(970,1742)
}
function playRadio(g){
  const {s}=g
  if(onAir===s||s.bulletin||s.reunited)return
  onAir=s
  g.broadcast(()=>{
    if(onAir===s)onAir=null
    if(g.s!==s||s.reunited)return
    s.bulletin=true
    g.note(1637)
    if(s.scene==='afterkitchen')kitchenGoal(g)
    g.refresh();g.save()
  },'evening')
}
function lookout(g){
  const {s}=g
  s.spotted=true
  g.note(1638)
  kitchenGoal(g)
  pose(g,'rosa')
  g.say([s.rooms.kitchen?.caseTag?977:975])
}
function pack(g){
  g.s.bread=g.p.packed=true
  pose(g,'bread')
  g.sound.page()
  g.say([990],()=>pose(g,'wrap'))
}
function afterActions(g){
  const {p,s}=g
  if(!p.touched)return [['f',963,()=>{
    p.touched=true
    pose(g,'touch')
    g.note(1634)
    g.say([965],()=>{
      touchDuration=age(g)
      pose(g,'cheek')
    })
  }]]
  if(!s.sought)return [['f',967,()=>{
    s.sought=true
    kitchenGoal(g)
    pose(g,'light')
    g.say([969],()=>pose(g,'search'))
  }]]
  const leave=['esc',142,()=>{p.out=true;pose(g,'outside')}]
  if(p.out)return [
    ['f',993,()=>g.go('lookout')],
    s.train&&['1',994,()=>{s.fromLookout=false;g.go('railway')}],
    ['2',485,()=>g.go('piazza')],
    ['3','Rosa’s terrace',()=>g.go('home')],
    ['esc',961,()=>{p.out=false;pose(g,'search')}]
  ].filter(Boolean)
  if(onAir===s)return [['f','Skip the broadcast',()=>g.skipRadio()]]
  const menu=[]
  if(!s.reunited&&!s.spotted)menu.push([s.bulletin?'3':'f',974,()=>lookout(g)])
  if(!s.reunited&&!s.bulletin)menu.push(['1',978,()=>playRadio(g)])
  if(!p.packed)menu.push(['2',988,()=>pack(g)])
  if(s.spotted||s.bulletin||s.reunited)return [['f',993,()=>g.go('lookout')],...menu,leave]
  return [...menu,leave]
}
function emptyHook(x,y,z){
  local(x,y,z,()=>{
    rect(-48,19,99,142,'#fff7b15c')
    rect(-42,22,93,132,'#fff7b12c')
    dot(1,0,14,ink);dot(-1,-1,10,'#ac592b')
    path('M-1 0V24Q16 40 21 16',ink,10)
    path('M-1 0V24Q16 40 21 16',gold,5)
    dot(21,16,4,cream)
  })
}
function ninaAtWall(g,x,fall){
  local(x,571,2.6,()=>{
    c.scale(-1,1);c.translate(-220,-198)
    c.clip(new Path2D('M0 0H441V118H318L293 153L285 174L303 187H441V430H0Z'))
    g.crop('steps',886,0,441,430,0,0,441,430)
    if(!fall)return
    // Paint at the sprite's native resolution so the new features soften with the face.
    if(!masks.worry){
      const face=document.createElement('canvas')
      face.width=39;face.height=59
      const brush=face.getContext('2d')
      brush.translate(-276,-67)
      brush.fillStyle='#fff9de';brush.fillRect(294,88,1.6,1.6)
      brush.clip(new Path2D('M284 80L299 68L303 86H284ZM284 99L304 106L303 112L301 118L292 126H284Z'))
      for(const [u,v,r,col] of [[294,76,6,'#f39970'],[299,113,7,'#f7a579']]){
        const paint=brush.createRadialGradient(u,v,r,u,v,r+4)
        paint.addColorStop(0,col);paint.addColorStop(1,col+'00')
        brush.fillStyle=paint;brush.fillRect(276,67,39,59)
      }
      brush.fillStyle='#49251b'
      brush.fill(new Path2D('M287 80Q295 77 298 73Q300 78 287 80Z'))
      brush.fillStyle='#6b2724'
      brush.fill(new Path2D('M292 115Q296 110 304 111L304 113Q296 112 292 115'))
      brush.fillStyle='#cf6254'
      brush.fill(new Path2D('M296 114Q300 116 302 113Z'))
      masks.worry=face
    }
    c.globalAlpha=fall
    c.drawImage(masks.worry,276,67)
  })
}
function handOnWall(g,x,y,angle,shoulder,cheek){
  const size=.52,cos=Math.cos(angle),sin=Math.sin(angle),elbow=mix(shoulder,x-43*sin,.46)
  // Trace from the wrist in the rotated hand's coordinates so both sides bend without a seam.
  const at=(u,v)=>`${((x-u)*cos+(y-v)*sin)/size} ${((x-u)*sin+(v-y)*cos)/size}`
  const reach={
    outline:`C31 105 ${at(elbow-23,555)} ${at(elbow+15,541)}
      Q${at(shoulder-20,519)} ${at(shoulder+34,491)} L${at(shoulder+19,447)}
      C${at(shoulder-29,460)} ${at(elbow+28,489)} ${at(elbow,493)}
      C${at(elbow-22,498)} -38 98 -35 81`,
    shade(){
      c.save()
      c.scale(-1/size,1/size);c.rotate(-angle);c.translate(-x,-y)
      glow(shoulder+5,479,65,'#952d267e')
      glow(elbow,571,89,'#d94e36aa')
      c.globalAlpha=.18;c.globalCompositeOperation='overlay'
      g.image('calce',595,300,658,636)
      c.restore()
    }
  }
  local(x,y,1,()=>{
    c.scale(-1,1)
    palm(0,0,size,0,g,0,false,reach)
    if(cheek){
      c.globalAlpha=.81*cheek
      path('M29 -12Q25 -9 11 -13Q12 -7 1 -6Q4 1 1 6Q5 21 23 17L29 5Z',shadow)
    }
  },angle)
}
function embrace(x,y,release){
  c.save()
  c.translate(528,627);c.rotate(1.45*release);c.translate(-528,-627)
  path(`M528 593Q599 608 689 630C749 647 ${x-103} ${y-6} ${x} ${y-18}
    q26 -20 48 -19l33 -2q8 1 5 9l-35 8l42 -2q10 4 3 10l-39 7l37 4q6 5 -2 10l-40 1
    l28 8q6 9 -7 9l-47 -4q-9 2 -27 0Q773 717 704 707Q598 704 501 674Z`,shadow)
  c.restore()
}
function kitchenRoom(g){
  S.stillKitchen(g);S.wall(g);S.board(g)
  rect(0,0,W,H,grad(0,H,'#33112da1','#6f223426','#18173b87'))
  emptyHook(661,210,.86)
  if(!g.p.packed)loaf(995,430,1.04)
}
function hands(g){
  const {p,s}=g,t=age(g)
  if(!p.touched){
    const run=sweep(t,0,1.05)
    kitchenRoom(g)
    path('M650 0H736L522 408L383 389Z','#ff744432')
    c.save();c.beginPath();c.rect(314,17,406,386);c.clip()
    mother(g,453,213,.57,.14)
    arm(473,270,544,313,608,275,14)
    palm(613,260,.21,.14)
    c.restore()
    g.nina(1438-791*run,737+6*Math.sin(run*26),338,-1,run<1)
    return
  }
  plaster(g)
  g.crop('atelier',11,53,248,500,0,0,191,775)
  beam(190,-57,190,796,22)
  const hugging=gesture==='touch'
  const held=hugging?t:touchDuration??20
  const elapsed=hugging?t:held+t
  const touch=sweep(elapsed,0,.42)
  const fall=sweep(elapsed,.41,.83)
  const release=hugging?0:sweep(t,0,.65)
  const reach=s.reduced?0:(pulse(held,.51,1.39)+pulse(held,1.54,2.53))*(1-release)
  const cheek=hugging?0:sweep(t,0,.83)
  path('M810 -65L953 -77L650 516L410 682Z','#ff633963')
  path('M817 -66L869 -69L596 474L524 495Z','#fff09351')
  const girlX=1270-88*touch-18*reach-52*cheek
  const handX=936-158*touch-118*cheek,handY=524-91*touch+9*cheek
  const angle=-.78+.49*touch-.30*cheek
  const hugX=845+169*reach,hugY=704-148*reach
  mother(g,519,509,1.36,.18-.31*cheek)
  arm(555,627,652+24*cheek,614-84*cheek,769,493-254*cheek,34)
  local(754+35*cheek,442-258*cheek,.56,()=>{
    c.scale(-1,1)
    palm(0,0,1,0,null,0,cheek>.48)
  },-.29+.29*cheek)
  embrace(hugX,hugY,release)
  c.save();c.globalAlpha=.12;c.globalCompositeOperation='screen'
  g.image('calce',202,-78,1470,1410)
  c.restore()
  const hit=hugging&&!s.reduced?pulse(t,.37,.72):0
  if(hit)glow(handX,handY,102*hit,'#ffef9cbd')
  handOnWall(g,handX,handY,angle,girlX-184,cheek)
  ninaAtWall(g,girlX,fall)
  if(reach>.52){
    // Only the projected fingers cross the blouse, breaking at each fold and button.
    c.save();c.translate(girlX,571);c.globalAlpha=.34*sweep(reach,.52,.98)
    c.clip(new Path2D('M-104 -74L-46 -56L-73 -20L-63 4L-85 36L-99 27ZM-75 -65L-31 -45L-23 -8L-50 22L-56 -21ZM-100 -5a10 10 0 1 0 20 0a10 10 0 1 0 -20 0'),'evenodd')
    c.translate(-girlX,-571)
    embrace(hugX,hugY,release)
    c.restore()
  }
  light(g)
}
function lightView(g){
  plaster(g)
  g.image('lens',385,68,1136,696)
  rect(385,68,1136,696,grad(68,696,'#74163a69','#d9462e30','#340e3f65'))
  for(const x of [372,1526])beam(x,47,x,785,32)
  beam(369,50,1528,50,32);beam(357,781,1546,781,38)
  path('M388 69H629L808 765H388Z','#a8012da8')
  beam(629,67,808,770,21)
  const u=sweep(age(g),0,.8)
  const x=921,y=158
  glow(x,y,70,'#ffffcaec')
  path('M'+x+' '+y+'L'+mix(x,377,u)+' '+mix(y,595,u)+'V'+mix(y,690,u)+'Z','#fff7b3a6')
  line(x,y,mix(x,380,u),mix(y,643,u),cream,4)
  emptyHook(211,355,1.57)
  light(g)
}
function rosa(g,x,y,z,cast){
  const col=cast?shadow:silk
  local(x,y,z,()=>{
    if(cast)silhouette(g,'supper',0,18,388,840,-158,-505,.591)
    else g.crop('supper',0,18,388,840,-158,-505,229,496)
    line(-41,-319,-81,-270,cast?shadow:'#d77037',22)
    line(-81,-270,-140,-277,cast?shadow:'#e39353',18)
    path('M-163 -251V-276H-121V-251',cast?shadow:gold,9)
    rect(-182,-254,82,125,ink)
    rect(-178,-250,74,117,col)
    for(const n of [0,1])rect(-186,-238+87*n,90,14,cast?shadow:gold)
    const a=g.s.reduced?0:Math.sin(g.t*4)*.24
    local(-110,-234,1,()=>{
      line(0,0,29,36,col,8)
      dot(29,47,11,cast?shadow:gold)
      path('M29 52V83H45M30 72H40',cast?shadow:gold,6)
    },a)
  })
}
function highWindow(g,close){
  c.save();c.beginPath();c.rect(707,68,442,307);c.clip()
  local(707,68,.46,()=>{
    c.translate(-659,-133)
    S.lookoutView(g,true,true)
  })
  for(let i=0;i<7;i++){
    const y=411-i*9
    silhouette(g,'nina',1006,0,304,504,722+i*37,y-79,.17)
    g.image('meridian',715+i*37,y-77,40,40)
  }
  c.restore()
  for(const x of [707,1151])beam(x,60,x,376,13)
  for(const y of [60,379])beam(701,y,1158,y,15)
  if(close)glow(941,210,41,'#fff7a982')
}
function loaf(x,y,z,slice=false){
  local(x,y,z,()=>{
    const h=slice?21:47
    dot(0,0,h+2,'#6b2f26',25)
    dot(0,-1,h,grad(-22,43,'#ffe397','#db802b','#923621'),23)
    if(slice){
      const crust='M-18 -11Q-15 -25 -1 -22Q11 -21 14 -9Q15 1 10 10Q1 17 -13 12Q-19 7 -18 -11Z'
      path(crust,'#bf6927',2)
      path(crust,grad(-22,36,'#ffebb3','#fff8ce','#ffc775'))
      for(let i=0;i<36;i++){
        const a=i*2.41,r=Math.sqrt(i)*2
        dot(-2+r*Math.cos(a),-4+r*Math.sin(a),.27+(i%7)*.17,'#a8541577')
      }
    }else for(let i=0;i<4;i++)line(-19+i*13,-18,-27+i*13,-6,'#9c4a23',4)
  },-.16)
}
function bread(g){
  const close=g.current===990
  const fold=close?0:sweep(age(g),0,.71)
  rect(0,0,W,H,'#2d132b8a')
  local(836,412,3.2,()=>{
    rect(-121,-65,244,139,'#2913296b')
    rect(-120,-67,240,134,cream)
    c.save()
    c.globalAlpha=.4;c.globalCompositeOperation='overlay'
    g.crop('calce',0,0,830,463,-120,-67,240,134)
    c.restore()
    for(let i=0;i<24;i++){
      rect(i*10-120,-67,3,134,'#dd62261f')
      if(i<13)rect(-120,-65+10*i,240,3,'#cd4c2419')
    }
    for(const i of [-1,1]){
      rect(103*i,-67,5,134,'#d83a24')
      rect(-120,53*i,240,4,'#d83a24')
    }
    for(let i=0;i<21;i++)dot(Math.cos(i*4.74)*(i*4),Math.sin(i*1.77)*38,.3+i%3*.42,'#a3541b')
    dot(-16,14,41,'#914b2a54',24);dot(24,10,36,'#914b2a54',23)
    loaf(-27,0,1.4,true);loaf(21,-3,1.4,true)
    for(const dir of [-1,1]){
      rect(dir*120,-67,-dir*125*fold,134,'#ffedbb')
      rect(dir*(120-117*fold),-67,dir*4,134,silk)
    }
  },-.09)
}
function onBoard(x,y){
  if(Math.hypot((x-995)/51,(y-430)/27)<=1)return true
  const top=426-.044*(x-730),bottom=530-.014*(x-742)
  return y>=top&&y<=bottom&&x>=730+.116*(y-426)&&x<=1048+.326*(y-412)
}
function kitchen(g){
  const {s,p}=g
  if(p.out){terrace(g);return}
  if(!s.sought){hands(g);return}
  if(g.current===969){lightView(g);return}
  const close=g.current===975||g.current===977
  c.save()
  if(close){c.translate(838,390);c.scale(2.15,2.15);c.translate(-902,-219)}
  kitchenRoom(g)
  path('M770 69L1095 112L649 402H317Z','#fff09f66')
  if(!s.reunited)rosa(g,537,428,.704,true)
  highWindow(g,close)
  if(onAir===s)glow(566,455,33,'#ffce55fb')
  g.nina(672,762,322,gesture==='bread'?1:-1)
  c.restore()
  if(g.current===990||gesture==='wrap'&&age(g)<.95)bread(g)
  light(g)
}
S.scenes.afterkitchen={
  mode:null, title:'The kitchen',
  enter(g){
    if(g.from!=='afterkitchen')g.p.out=false
    onAir=null
    g.p.touched??=!!g.s.sought
    pose(g,'inside')
    kitchenGoal(g)
    if(!g.p.touched)for(let i=0;i<4;i++)g.sound.spot(5.18,.14,.35-i*.05,1.16,i*.21)
  },
  unsafe:g=>!g.s.sought,
  actions:afterActions,
  click(g,x,y){
    const list=afterActions(g)
    const use=n=>list.find(row=>row[1]===n)?.[2]()
    if(!g.s.sought){list[0][2]();return}
    if(g.p.out){use(x>1183?961:485);return}
    if(x>1270)use(142)
    else if(onBoard(x,y))use(988)
    else if(y>=412&&y<496&&x>490&&x<607)use(978)
    else if(y<458&&x<1220)use(974)
  },
  draw(g){c=g.c;c.lineJoin=c.lineCap='round';kitchen(g)}
}
})()
