;(()=>{
'use strict'
const W=1672,H=941,tau=Math.PI*2
const ink='#291a36',gold='#ffbe46',cream='#fff4bd',blue='#93f6ff'
const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v))
const mix=(a,b,v)=>a+(b-a)*v
const ease=x=>clamp(x)**2*(3-2*clamp(x))
let c,pose,begin,walk,dragX,dragY,liftedAt
const shutterLine=2004
function shape(d,fill,stroke,w=1){
  const path=typeof d==='string'?new Path2D(d):d
  if(fill){c.fillStyle=fill;c.fill(path)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(path)}
  return path
}
function box(x,y,w,h,col,r=0,edge,lw){
  const p=new Path2D();p.roundRect(x,y,w,h,r)
  return shape(p,col,edge,lw)
}
function oval(x,y,w,h,col,edge,lw){
  const p=new Path2D();p.ellipse(x,y,w,h,0,0,tau)
  return shape(p,col,edge,lw)
}
function line(x,y,a,b,col,w=1){
  const path=new Path2D();path.moveTo(x,y);path.lineTo(a,b)
  shape(path,null,col,w)
}
function local(x,y,k,draw,angle=0){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);draw();c.restore()
}
function stops(grad,colors){
  colors.forEach((s,i)=>grad.addColorStop(i/(colors.length-1),s))
  return grad
}
function wash(y,h,...colors){return stops(c.createLinearGradient(0,y,0,y+h),colors)}
function glow(x,y,r,col){
  const color=stops(c.createRadialGradient(x,y,0,x,y,r),[col,'#ffcd4800'])
  c.fillStyle=color;c.fillRect(x-r,y-r,2*r,2*r)
}
function beam(x,y,u,v,w,color){
  const d=Math.atan2(v-y,u-x)
  const sx=Math.sin(d),sy=Math.cos(d)
  const cone=new Path2D()
  cone.moveTo(x-sx*9,y+sy*9);cone.lineTo(u-sx*w,v+sy*w)
  cone.lineTo(u+sx*w,v-sy*w);cone.lineTo(x+sx*9,y-sy*9);cone.closePath()
  shape(cone,stops(c.createLinearGradient(x,y,u,v),[color,'#ffeda247']))
}
function brass(y,h){return wash(y,h,'#8f411f','#ffe895','#d88d28','#79331f','#e39737')}
function screw(x,y,r=6){
  oval(x,y,r,r,brass(y-r,2*r),'#502425',1.8)
  line(x-r*.5,y+r*.55,x+r*.5,y-r*.55,'#643435',1.6)
}
function pin(x,y,angle,r=15){
  local(x,y,r/15,()=>{
    oval(0,0,16,16,ink,'#eca945',2)
    oval(0,0,12,12,brass(-12,24),'#723519',2)
    shape('M-16 5Q-18 -2 -18 -6Q-11 -10 10 -6L21 -3V4L11 6L-12 7Z',gold,'#723519',2)
    line(-9,-3,13,-1,cream,2)
    screw(0,0,4)
  },angle)
}
function caseOfLenses(x,y,k){
  local(x,y,k,()=>{
    oval(4,0,125,15,'#340d3259')
    shape('M-29 -126V-136Q-29 -148 -14 -148H18Q30 -148 30 -137V-126',null,ink,12)
    shape('M-29 -126V-136Q-29 -148 -14 -148H18Q30 -148 30 -137V-126',null,gold,6)
    box(-99,-127,198,127,wash(-127,127,'#ff663a','#a81e1b','#811721'),12,ink,5)
    box(-93,-121,186,114,null,7,'#f57036',2)
    for(const u of [-77,61]){
      box(u,-126,16,124,'#76211a',3,'#ea6732',2)
      for(const v of [-16,-112])screw(u+8,v,4)
    }
    line(-97,-84,97,-84,ink,4)
    box(-15,-99,30,33,brass(-99,33),4,'#59211d',3)
    screw(0,-84)
    for(const u of [-1,1])for(const v of [0,-101]){
      box(84*u-13,v-23,26,21,brass(v-23,23),3,'#582621',2);screw(84*u,v-11,4)
    }
    shape('M-24 -37Q-6 -57 4 -38Q-4 -21 -24 -37ZM-12 -38L-19 -52M13 -31L16 -45L35 -41Z',null,'#f6b354a0',2)
  })
}
const pivotHeight=316,glassCenter=115
function lantern(g,x,y,z,angle,reverse,lit,turn=0){
  local(x,y,z,()=>{
    if(reverse)c.scale(-1,1)
    oval(0,0,100,12,'#35143460')
    box(-83,-18,170,17,brass(-18,17),7,ink,3)
    shape('M-56 -17Q-33 -23 -23 -49L-20 -65L20 -65L26 -46Q34 -24 56 -17Z',brass(-65,45),ink,3)
    box(-15,-263,30,201,'#7b3621',5,ink,4)
    box(-10,-263,6,201,gold)
    box(2,-263,4,201,'#d17229')
    for(const y of [-60,-86,-218,-234,-260])box(-26,y-7,52,15,brass(y-7,15),3,ink,2)
    local(0,-pivotHeight,1,()=>{
      if(lit)glow(107,0,151,'#ffde76e0')
      box(-118,-44,35,89,brass(-44,89),11,ink,4)
      box(-95,-67,175,134,wash(-67,134,'#7a3218','#ffc052','#ffe898','#ab501e','#501f25','#933a24'),25,ink,5)
      box(-82,-55,137,109,wash(-55,109,'#113c46','#4f8080','#144455','#0f2535'),12,ink,4)
      for(let i=0;i<4;i++){
        line(-67,-39+i*8,-24,-39+i*8,'#0e2338',5)
        line(-67,-37+i*8,-24,-37+i*8,'#adbc8d',1.3)
      }
      box(10,-65,14,130,brass(-65,130),3,ink,3)
      shape('M43 -51L112 -81V81L43 51Z',brass(-81,162),ink,4)
      oval(110,0,45,82,brass(-82,164),ink,5)
      oval(113,0,37,72,lit?'#ffcf58':'#184550',ink,5)
      if(lit){
        oval(glassCenter,0,31,65,'#fff7b2','#ff961b',4)
        oval(117,0,24,58,'#ffffe9','#ffcd55',4)
        glow(133,0,75,'#fffcb8f0')
      }
      for(const y of [-61,0,61])screw(y?78:61,y,5)
      pin(-1,29,turn,21)
      if(turn!==null)local(-11,30,1,()=>{
        shape('M-11 6C-1 37 -50 59 -99 42Q-103 74 -122 91L-95 87L-77 107Q-65 72 -31 64Q13 36 -11 6Z','#c5231d','#7e1d24',3)
        shape('M-10 10C-12 36 -47 58 -81 54L-98 79',null,'#ff7d35',4)
        oval(-10,9,16,16,null,'#743216',11);oval(-10,9,16,16,null,gold,7)
        line(-10,24,-10,72,ink,11);line(-10,24,-10,72,gold,7)
        line(-10,68,4,68,gold,9);line(-10,57,1,57,gold,5)
      },turn)
    },angle)
    shape('M-70 -273V-250Q-66 -231 -20 -230H20Q62 -234 62 -256V-269',null,ink,18)
    shape('M-70 -273V-250Q-66 -231 -20 -230H20Q62 -234 62 -256V-269',null,'#d98631',10)
    line(-54,-240,28,-240,cream,2.4)
  })
}
function arm(g,x,y,u,v,rest=false){
  const dir=u<x?-1:1
  c.save();c.translate(x,y);c.scale(dir,1)
  c.rotate(Math.atan2(v-y,Math.abs(u-x))-Math.atan2(130,190))
  const size=Math.hypot(v-y,u-x)/230
  c.scale(size,size);c.translate(-1200,-360)
  if(rest)oval(1200,360,21,21,wash(339,24,'#b45523','#eb8840','#f69a50'))
  else shape('M1179 366Q1199 334 1224 357L1228 376L1193 383Z',wash(350,29,'#ab5024','#ea934e','#f7ac57'))
  c.save()
  const cuff=rest?'M1187 375L1226 356':'M1181 366L1224 347'
  c.clip(new Path2D(cuff+'L1241 395L1326 440L1321 468Q1220 442 1218 426Z'))
  g.crop('players',1160,337,272,178,1160,337,272,178)
  c.restore()
  if(rest){
    c.translate(1320,453);c.rotate(1.23);c.scale(1,-1);c.translate(-1320,-453)
  }
  c.clip(new Path2D('M1313 431L1326 440L1349 438L1387 448L1419 478L1414 495L1382 499L1356 492L1307 466Z'))
  g.crop('players',1290,417,136,95,1290,417,136,95)
  c.restore()
}
function rosa(g,x,y,h,dir=-1,holding=false){
  oval(x+5,y,h*.18,h*.027,'#30152e5a')
  local(x,y,h/700,()=>{
    c.scale(-dir,1)
    if(holding)c.clip(new Path2D('M-164 -735H171V-485L63 -455L42 -450L50 -416L80 -365L130 -297L161 -13H-167Z'))
    g.crop('supper',50,76,326,740,-163,-724,326,740)
  })
}
function reaching(g,x,y,h,dir,recoil=null){
  oval(x,y,h*.27,h*.04,'#30152e58')
  local(x,y,h/397,()=>{
    c.scale(dir,1)
    // The walking frame has a closed fist. Swap the forearm at the elbow for the knock.
    if(recoil!==null){
      local(75,-254,1,()=>g.crop('steps',271,642,65,29,-4,-12,65,29),-.28-.63*recoil)
      c.clip(new Path2D('M-231 -418H210V-292H78V22H-231Z'))
    }
    g.crop('steps',887,0,441,440,-231,-418,441,440)
  })
}
function dusk(){
  box(0,0,W,H,wash(0,H,'#3d124a36','#ed581307','#a429321e','#34163888'))
  const edge=stops(c.createRadialGradient(852,392,482,852,435,976),['#48173300','#21081e80'])
  box(0,0,W,H,edge)
}
const raft='M278 344Q268 327 303 302L319 295Q309 250 338 259Q380 268 348 277L350 298Q377 316 358 345L365 361L391 355V315H411L416 338L431 336V347L440 349Q437 274 506 281Q530 269 543 299L530 309L518 310L519 319Q561 316 594 331L621 326Q614 302 643 296Q631 309 668 319L675 302L682 320H706L726 309L752 301L743 318L767 310V295H786V316L798 334Q820 323 849 329L840 334L855 334L879 284Q847 283 871 259Q887 248 902 269Q940 265 956 309L944 322L951 393L974 394L978 352H994V400L1002 413L1060 482L1056 557L513 625L460 610L435 568L323 561Q295 543 323 516L317 485Q293 481 302 420L299 361Z'
function paintedSun(g,met){
  const drift=g.s.reduced?0:(1-met)*2.7*Math.sin(g.t*1.33)
  local(mix(1373,1550,met),604+drift,1,()=>{
    oval(9,57,123,12,'#240f3a95')
    for(let i=0;i<9;i++){
      line(-61+Math.sin(i*93)*12,63+i*7,58+Math.sin(i*37)*33,63+i*7,i%2?'#ff7837a0':'#ffcf407c',4)
    }
    local(-237,-160,.36,()=>{
      c.clip(new Path2D(raft))
      g.image('harbor',0,0,1672,941)
      box(242,247,861,411,wash(248,386,'#fa62324f','#ff741d0a','#36134494'))
    })
    if(met>0){
      c.globalAlpha=met
      glow(47,43,74,'#ffd45d8c')
      glow(47,43,25,'#fffdb6f0')
      line(17,43,79,43,'#fffdbac7',2)
      line(34,47,60,47,cream,1)
    }
  })
}
function sea(g,x,y,k,met,flash=0){
  local(x,y,k,()=>{
    g.image('peachsky',0,0,1774,887)
    if(flash){
      beam(711,371,1197,276,26,'#fffefac4')
      glow(711,371,126*flash,'#fff9a7')
      oval(711,371,9*flash,10*flash,'#ffffff')
      line(679,371,745,371,'#fffce9',2)
    }
    paintedSun(g,met)
  })
}
let foreground
function lookoutForeground(g){
  const view=g.art('station')
  if(!view)return
  if(!foreground){
    // The roof, flowers and model boat share a layer with the daytime sky and water.
    foreground=document.createElement('canvas')
    foreground.width=900;foreground.height=590
    const brush=foreground.getContext('2d')
    brush.translate(-500,0)
    const eaves='M510 0H866V267H748V305H633V342H510ZM1120 0H1400V145H1150V80H1120Z'
    const boat='M874 536H885L926 463L920 456L931 459V439H936L963 461V466H953V482L992 537H997L985 558H882Z'
    const flowers='M980 576V535H1030V520L1115 490V534H1140V420H1214V590H1102V576Z'
    brush.clip(new Path2D(eaves+boat+flowers))
    brush.drawImage(view,0,0)
    const pixels=brush.getImageData(0,0,foreground.width,foreground.height),d=pixels.data
    for(let i=0;i<d.length;i+=4){
      if(!d[i+3])continue
      const red=d[i],green=d[i+1],blue=d[i+2]
      const y=i/(foreground.width*4)
      if(y>=420)d[i+3]*=clamp((red-blue+25)/40)
      else{
        const sky=y<145?clamp((blue-red+10)/45):clamp((blue-135)/60)
        d[i+3]*=1-sky*clamp((green-45)/75)
      }
    }
    brush.putImageData(pixels,0,0)
  }
  c.drawImage(foreground,500,0)
}
window.Sunset.lookoutView=(g,fromKitchen,evening)=>{
  c=g.c
  g.cover('station')
  c.save()
  c.clip(new Path2D('M510 0H1398L1218 132L1211 407V590H1102V571H723L702 553L673 554L650 572L569 580L554 552L543 544L536 503L546 491L557 482L553 471L542 467L538 414Q554 392 566 359Q578 336 592 349L592 342L542 332L518 235Z'))
  g.image(evening?'peachsky':'marina',491,-20,1260,630)
  lookoutForeground(g)
  c.restore()
  c.save()
  const bell='M586 345H597V363L602 365V372Q616 375 615 391Q616 414 632 432V437Q616 441 598 441L600 450L595 456V525L598 534L595 538L601 555Q591 561 582 555L587 538L584 532L588 525L586 456L582 449L585 441Q563 441 548 437L550 430Q565 413 567 385Q567 377 580 372L582 364H586Z'
  const globe='M762 488H768V494A36 36 0 0 1 800 526L807 529L800 533A36 36 0 0 1 770 566L772 578H756L759 566A36 36 0 0 1 728 533L720 530L728 526A36 36 0 0 1 762 494Z'
  const sails='M887 535L926 463L932 467V534Q910 531 887 535ZM934 481L945 533H934ZM947 538L951 484L983 539Z'
  const telescope='M1039 527L1050 524H1056L1104 501Q1111 501 1113 516L1058 533L1055 536L1046 537Q1039 545 1039 527Z'
  c.clip(new Path2D(bell+globe+sails+telescope))
  g.cover('station')
  c.restore()
  shape('M879 537L933 445L951 461L994 539M933 445L950 497',null,'#fbd897ba',1)
  if(!evening)return
  c.save()
  c.globalCompositeOperation='multiply'
  box(0,0,518,546,wash(0,546,'#f5bbff50','#ff9447d5','#ff7f4880','#df6a3700'))
  c.restore()
  box(0,0,W,H,wash(0,H,'#59114048','#ec6b301b','#c2433a46','#28103375'))
  g.crop('bloom',628,0,618,618,488,-61,344,353)
  g.crop('lemon',1024,515,509,502,1154,93,233,312)
  if(fromKitchen?!g.s.reunited:g.s.unbolted){
    const lamp=fromKitchen?1281:1196
    rosa(g,1281,753,390,-1,true)
    caseOfLenses(1449,768,.75)
    lantern(g,lamp,751,fromKitchen?.89:.81,-.16,true,true,g.s.reduced?0:Math.sin(g.t*2.63)*.54)
    if(!fromKitchen)arm(g,1308,500,1211,539)
  }
  dusk()
}
function sill(g,y){
  g.crop('station',4,761,1663,180,0,y,W,H-y+4)
  box(0,y,W,H-y,wash(y,H-y,'#f18b4642','#5a185680'))
  line(0,y,W,y,'#ffd17a',6)
}
function arch(g,stoneX){
  g.image('calce',stoneX,0,865,772)
  box(stoneX,0,900,772,wash(0,770,'#72264065','#ffbc3834','#671d4375'))
  c.save();c.beginPath();c.rect(stoneX-28,0,133,727);c.clip()
  g.crop('station',1323,411,66,331,stoneX-29,-76,136,809)
  c.restore()
  g.crop('lemon',497,0,526,502,stoneX-212,346,381,383)
}
function canopy(g){
  g.crop('lemon',1030,512,506,512,-66,-14,485,471)
  g.crop('bloom',632,5,621,617,-54,-105,431,395)
}
function parade(g){
  for(const [x,h,n] of [[235,312,1],[121,309,0],[370,342,2]]){
    oval(x,713,76,11,'#2711376f')
    g.crop('players',n*512,0,512,1020,x-h*.25,714-h,h*.5,h)
    if(n!==2)g.image('meridian',x-51,714-h-7,124,124)
  }
}
function reunion(g,elapsed){
  const n=g.current,shoe=n>=1012&&n<=1021||g.s.reunited&&!n
  const seated=n>=1023
  const flashed=n===1026||n===1027
  const light=flashed?(g.s.reduced?.8:.22+.78*Math.max(0,Math.cos(Math.min(elapsed,1.38)*11.5))):0
  sea(g,-38,-20,.911,0,light)
  arch(g,1541)
  sill(g,675)
  parade(g)
  canopy(g)
  g.crop('bloom',633,2,621,619,1315,-134,475,448)
  if(seated){
    const girl=`M80 550Q156 546 166 523Q235 506 277 572L378 596L436 613L450 600
      Q394 601 380 550Q358 568 352 534Q349 510 403 491
      Q340 501 326 545Q309 538 332 503L311 503Q353 492 363 477Q322 476 308 498
      Q316 457 369 461Q407 461 418 416Q445 373 489 376Q534 366 574 389
      Q630 399 615 449Q620 483 604 501Q621 552 565 578L552 591Q575 600 586 625
      Q612 628 630 655Q653 606 658 579Q653 548 672 536Q678 521 687 533Q706 524 705 543
      Q712 574 683 592Q680 710 646 716Q642 764 619 764L405 701L417 655
      Q250 701 215 589L129 569Z`
    const grandmother=`M1016 677L1032 606Q1055 562 1100 565L1071 549Q1058 550 1058 535
      Q1040 518 1038 469Q1018 446 1034 403Q1014 360 1063 352
      Q1077 323 1107 329Q1138 316 1156 330Q1197 332 1231 372Q1265 392 1257 418
      Q1273 441 1267 479Q1280 514 1244 526L1274 532Q1305 525 1305 531
      Q1340 495 1415 571L1420 618L1450 680L1062 785Z`
    c.save();c.translate(0,156);c.clip(new Path2D(girl+grandmother))
    g.image('watch',0,0,W,H)
    shape('M678 536Q679 522 689 529L696 534L690 540L676 546Z',wash(526,19,'#ffd19a','#ffaf74','#f99456'))
    c.restore()
    if(flashed)beam(704,549,609,319,8,'#ffeb8dc9')
    lantern(g,831,933,1.14,-.27,true,flashed,-.32)
    caseOfLenses(1470,908,1.29)
    box(0,740,W,201,wash(740,201,'#24173300','#241733e8','#1b1430'))
  }else{
    caseOfLenses(1307,728,1.13)
    if(shoe){
      oval(740,707,108,17,'#2b103645')
      g.crop('nina',1038,508,395,501,570,221,386,489)
      local(1110,466,.87,()=>{
        shape('M-94 -34Q-29 -77 27 -38L65 41L-92 99Z',wash(-58,85,'#f6b675','#fffbe3','#df9e56'))
        shape('M-9 -36Q27 -28 42 -4M-7 -26Q13 -20 24 -9',null,'#a5644a',2)
        c.save();c.clip(new Path2D('M-154 -4H45L69 46L136 144V285H-161Z'))
        g.crop('supper',50,354,327,343,-151,-6,320,279)
        c.restore()
        local(-39,11,1,()=>{
          c.clip(new Path2D('M-138 -282H178L170 -49L67 -27L28 22H-141Z'))
          g.crop('supper',48,72,310,309,-137,-282,310,309)
        },-1.03)
      })
      const shift=(g.s.reduced?0:Math.sin(g.t*4.7))*4
      arm(g,1066,416,875+shift,561)
      local(860+shift,555,1,()=>{
        shape('M-1 14Q-36 -6 -38 19Q-36 28 -4 14Q18 -5 24 11Q28 22 0 14L-8 46M-1 14L37 33',null,cream,4)
      })
    }else{
      if(n>=1005)g.crop('steps',443,1,440,440,372,246,493,493)
      else g.nina(630,720,458)
      rosa(g,1062,722,584,-1,true)
    }
    const key=g.s.reduced||n>=1007?0:Math.sin(g.t*2.63)*.54
    lantern(g,shoe?1425:839,745,.94,-.16,true,true,key)
    if(!shoe)arm(g,1103,343,884,461)
  }
  dusk()
}
const nearEye=453,highEye=217,reach=1154,radius=48
function projection({aim,depth,side,travel}){
  const r=108+depth*34
  return {
    x:1020+aim*37,y:367,r,
    ex:reach-travel*74,ey:mix(highEye,nearEye,+side),
    lampX:685-aim*14-depth*22,lampY:700-depth*34
  }
}
function lit(q,x,y){
  const u=(x-q.x)/q.r,v=(y-q.y)/q.r
  return u*u+v*v<=1&&(u-.61)**2+(v+.19)**2>=.93**2
}
function miss(p){
  const q=projection(p)
  if(!p.side)return 1044
  const covered=!lit(q,q.ex-90,q.ey)||!lit(q,q.ex-78,q.ey)
  for(let i=0;i<72;i++){
    const a=i*tau/72
    if(lit(q,q.ex+radius*Math.cos(a),q.ey+radius*Math.sin(a)))return 1046
  }
  return covered?1045:0
}
function patch(q){
  const a=Math.atan2(-.19,.61),d=Math.hypot(.61,.19)
  const u=Math.acos((1+d*d-.93**2)/(2*d)),v=Math.acos((1-.93**2-d*d)/(2*.93*d))
  const p=new Path2D()
  p.arc(q.x,q.y,q.r,a+u,a-u+tau)
  p.arc(q.x+.61*q.r,q.y-.19*q.r,.93*q.r,a-v,a+v,true)
  p.closePath()
  return p
}
function shutter(q,turn,blocked,free){
  c.save()
  if(free){
    const cut=new Path2D()
    cut.rect(0,0,W,H);cut.rect(921,nearEye-38,351,76)
    c.clip(cut,'evenodd')
  }
  local(1109,465,1,()=>{
    c.scale(.69,1)
    box(-116,-733,213,1037,'#301849cf',6)
    for(const x of [-113,79])box(x,-735,21,1039,'#18193d5e')
    for(let i=0;i<17;i++){
      const y=-716+i*62
      shape('M-96 '+y+'l181 -10v39l-183 13Z','#29123a3b')
      line(-94,y+32,79,y+22,'#2f1c4778',4)
    }
  },.39)
  c.restore()
  const moon=patch(q)
  c.save()
  c.shadowBlur=24;c.shadowColor='#ffd45c'
  shape(moon,wash(q.y-q.r,q.r*2,'#ffd85a','#fffde0','#fff89c'),'#ffffd2',3)
  c.restore()
  if(free){
    for(const d of [-1,1])line(1035-d*16,nearEye+d*38,1183-d*16,nearEye+d*38,'#ffeca6',3)
    return
  }
  c.save();c.clip(moon)
  local(q.ex,q.ey,1,()=>{
    box(-357,-24,252,48,'#503049',9)
    shape('M-110 -26L-98 -12H-50V12H-98L-110 26Z','#503049')
    pin(-122,0,turn,19)
    line(-100,-9,-55,-9,'#e5a555',4)
  })
  c.restore()
  if(q.ey!==nearEye)return
  const x=q.ex-84,y=q.ey
  if(blocked===1045){
    local(x,y,1,()=>{
      box(-13,-45,26,90,'#281534',4,'#7d4e42',3)
      for(const v of [-31,31])screw(0,v,5)
      line(-7,-15,-7,15,'#5b4358',4)
    },.39)
  }else if(blocked===1046){
    c.save()
    c.clip(moon)
    oval(q.ex,q.ey,radius,radius,null,'#fffef1',18)
    c.restore()
  }
}
function bolt(q,angle,turn,ajar,lift=0){
  const x=q.ex,y=q.ey
  local(x,y,1,()=>{
    c.shadowColor='#260e31b3';c.shadowBlur=6
    box(-357,-24,252,48,'#2d2039',9)
    shape('M-106 -26L-97 -12H-45V12H-97L-106 26Z','#2d2039')
    c.shadowBlur=0
    for(const u of [-290,-147])box(u,-32,13,64,'#281c35',4)
    shape('M-341 -25H-113L-98 -13H-46',null,'#95633c',2.5)
    line(-96,-12,-55,-12,'#ffc267',2.3)
    c.save();c.setLineDash([7,6])
    line(-261,0,-104,0,'#72b4da',2)
    c.restore()
    if(!ajar)pin(-122,0,turn+angle,19)
    if(lift){
      line(-96,0,-63,0,cream,3)
      for(const x of [-93,-75])line(x,-9,x,9,cream,3)
    }
    local(-48,0,1,()=>{
      c.translate(radius,0);c.scale(1+.13*lift,1+.12*lift)
      c.shadowColor='#260e31aa';c.shadowOffsetY=lift*11;c.shadowBlur=5+lift*7
      oval(0,0,radius,radius,lift?'#45273b':null,'#25182e',20)
      c.shadowColor='transparent'
      oval(0,0,58,58,null,lift?'#fff2a6':'#fab259',lift?4:2)
      oval(0,0,38,38,null,lift?'#dc913b':'#1e162d',3)
      c.setLineDash([7,6])
      oval(0,0,radius,radius,null,lift?blue:'#76b8cd',lift?3:2)
    },-.23*lift-.18*Math.sin(lift*Math.PI))
  })
  for(const u of [862,942]){
    box(u-19,y-51,38,102,'#191831',6)
    for(const v of [-39,39])oval(u,y+v,4,4,'#dc995d')
  }
}
function doorFace(g,lit,travel){
  c.save()
  c.translate(-145,85);c.scale(289/179,636/397);c.translate(-1377,-339)
  g.crop('station',1377,339,179,397,1377,339,179,397)
  // The original crescent spans the joint. Restore the wood so the fitting can move with one leaf.
  g.crop('station',1437,385,59,6,1437,385,59,43)
  g.crop('station',1449,455,35,10,1449,428,35,20)
  g.crop('station',1422,428,15,21,1434,428,15,21)
  g.crop('station',1496,428,15,21,1484,428,15,21)
  // The handles only show on the other side, so extend the stiles from the lower panels.
  g.crop('station',1450,618,34,80,1450,531,34,80)
  c.restore()
  line(0,269,0,728,ink,4)
  box(-136,298,132,37,'#122f34',8,ink,3)
  box(5,298,55,37,'#122f34',8,ink,3)
  box(-76-26*travel,306,120,18,brass(306,18),3,ink,2)
  for(const x of [-100,-24,31]){
    box(x-12,288,24,57,'#184052',6,'#48242a',3)
    for(const h of [296,337])screw(x,h,4)
  }
  pin(-7-26*travel,315,-travel*1.12,12)
  if(lit)local(-51,0,1,()=>{
    glow(0,211,105,'#fcce5ed5')
    shape('M13 178A34 34 0 1 0 37 221A30 30 0 0 1 13 178Z','#ffffc5','#ffbc3a',3)
  })
}
function door(g,opening,lit,travel){
  c.save()
  c.translate(497,0)
  g.crop('station',1321,288,293,466,-229,3,458,742)
  c.save()
  const aperture=new Path2D('M-141 714V229A142 142 0 0 1 143 229V715Z')
  c.clip(aperture)
  box(-148,73,299,655,'#2c1a33')
  if(opening){
    box(-123,91,277,623,wash(91,623,'#21132a','#481e3b','#ffac51'))
    for(const side of [-1,1]){
      c.save()
      c.translate(side*143*opening,0)
      c.scale(1-opening,1)
      c.beginPath();c.rect(0,0,side*146,727);c.clip()
      doorFace(g,lit,travel)
      c.restore()
      const edge=side*143*opening
      line(edge,90,edge,714,side<0?'#8f5834':'#3a2129',5)
    }
  }else doorFace(g,lit,travel)
  c.restore()
  g.crop('lemon',1021,516,515,490,-303,-89,589,515)
  c.restore()
}
function openDoors(g){
  const leaf='M0 723V233C0 145 65 71 149 71V743Z'
  for(const side of [-1,1]){
    c.save()
    c.translate(side<0?848:1355,0);c.scale(side,1)
    shape(leaf,'#231926','#361c2a',12)
    c.save()
    c.clip(new Path2D(leaf))
    c.transform(1,20/149,0,1,0,0)
    if(side>0){c.translate(149,0);c.scale(-1,1)}
    g.crop('station',side<0?1378:1466,339,88,397,0,50,149,675)
    box(0,50,150,675,wash(50,675,'#29133360','#ed963413','#361e3870'))
    c.restore()
    shape(leaf,null,'#472430',6)
    line(145,78,145,736,'#e9a051',3)
    for(const y of [302,647])box(-6,y,13,41,brass(y,41),4,ink,2)
    c.restore()
  }
}
function ironShutter(x){
  local(x,40,.98,()=>{
    box(-130,-100,248,177,'#3b2b36',4,ink,6)
    for(let i=0;i<5;i++){
      const v=-84+i*31
      box(-107,v,203,23,wash(v,23,'#64a59c','#215056','#192735'),3,'#151b2d',2)
      line(-105,v,94,v,'#ecd081',2)
    }
    for(const u of [-131,97]){
      box(u,-100,23,174,'#244953',3,ink,4)
      screw(u+10,46,6)
    }
    box(-131,72,250,19,'#16434a',2,ink,5)
    line(-128,74,111,74,'#ffbb4c',3)
  },.09)
}
function workLamp(g,q,tilt){
  const lampX=q.lampX
  shape('M469 570H726L851 751H494Z',wash(566,188,'#8c5e41','#e7b560','#9a5638'),ink,4)
  shape('M495 751H850V774H497Z','#61322a',ink,4)
  for(let j=0;j<15;j++){
    const yy=585+10*j
    line(488+j*1.4,yy,718+j*6,yy,'#ffce8337',1.4)
  }
  for(let i=0;i<5;i++){
    const u=685-22*i,v=714-34*i
    line(u-122,v+2,u+80,v+2,'#5a3025',6)
    line(u-122,v+4,u+80,v+4,'#fae08c',2)
  }
  line(579,575,663,710,'#612a29',11)
  line(579,575,663,710,'#ffda7d',4)
  if(g.p.tool==='lamp')glow(lampX,q.lampY-85,151,'#fff6ab')
  lantern(g,lampX,q.lampY+14,.45,tilt,true,true,null)
}
function boltRoom(g,a){
  const {p,s}=g,t=s.reduced?0:g.t
  const ajar=p.place==='ajar',q=projection(p)
  const moving=walk!==+p.near
  const x=mix(896,1397,walk)
  g.image('calce',0,0,W,767)
  box(0,0,W,781,wash(0,700,'#401535a6','#782e394b','#3b102795'))
  for(let i=0;i<7;i++){
    g.crop('stone',633,647,602,590,30+i*271,625,113,113)
    g.crop('corte',239,21,171,163,140+i*271,625,162,113)
  }
  line(0,620,W,620,'#9b4e37',13)
  line(0,626,W,626,'#ffd69a',4)
  line(746,6,746,735,'#6d28317e',16)
  line(755,6,755,728,'#fbe28dab',4)
  for(let i=0;i<6;i++)line(740,72+i*107,673,62+i*107,'#66213f5e',4)
  sill(g,725)
  door(g,ajar?.21:0,true,p.travel)
  const d=p.side?0:1
  const angle=!s.reduced&&(p.tool==='hold'||g.current===shutterLine)?Math.sin(a*5)*.14:0
  const moonX=446-(ajar?92*.21:0)
  beam(336,365-d*58,moonX,205,21,'#ffeb97eb')
  beam(moonX,210,729,291,35,'#fff9b58a')
  beam(729,291,1142,q.ey,203,'#ffdc7693')
  glow(1002,q.ey,426,'#fff590d7')
  oval(1046,q.ey,323,173,'#ffda7859','#fff5a05c',3)
  const tilt=-.85+p.aim*.07
  beam(q.lampX-51*Math.cos(tilt),q.lampY-128+51*Math.sin(tilt),moonX,211,16,'#fff69aac')
  beam(moonX,211,q.x,q.y,q.r,'#ffe09880')
  const blocked=miss(p),free=!blocked||p.tool==='hold'||ajar
  if(free)liftedAt??=g.t
  else liftedAt=null
  if(!free)bolt(q,angle,-p.travel*1.12,ajar)
  shutter(q,angle-p.travel*1.12,blocked,free)
  if(free)bolt(q,angle,-p.travel*1.12,ajar,s.reduced?1:ease((g.t-liftedAt)*3))
  ironShutter(1196)
  local(738,282,1,()=>{
    oval(0,0,26,71,brass(-68,134),ink,4)
    oval(0,0,17,58,'#9bdbe5','#fff9d9',3)
    line(-10,-13,11,-38,cream,6)
    line(-12,16,13,-18,'#fffff8',3)
    glow(0,-16,56,'#ffffacf7')
  },-.29)
  canopy(g)
  rosa(g,118,729,520,1)
  if(p.tool==='lens')glow(279,368,173,'#fff3a6b5')
  lantern(g,262,742,1.19,-.10-.47*d,false,true,-.23)
  caseOfLenses(161,746,.74)
  workLamp(g,q,tilt)
  g.crop('lemon',513,0,511,505,1467,422,315,312)
  if(!moving&&(p.tool==='hold'||g.current===shutterLine||g.current===1046||g.current===1038||p.brush)){
    reaching(g,q.ex+(p.tool==='hold'?198:249),744,428,-1)
  }else if(g.current===1044){
    local(1397,771,414/397,()=>{
      c.scale(-1,1)
      g.crop('steps',444,0,441,440,-245,-417,441,440)
    })
  }else g.nina(x,771,414,moving&&p.near?1:-1,moving)
  if(ajar)glow(497,411,98,'#ffbd533b')
  dusk()
}
function peg(x,y,k,rot){
  local(x,y,k,()=>{
    shape('M-13 -49L-4 -51L0 -16L5 -51L14 -50L12 19L8 35H-10L-13 19Z',wash(-50,85,'#fed88c','#ec9642','#ffd989'),ink,3)
    line(0,-17,0,26,'#8d451d',2)
    line(-8,-44,-7,27,cream,2)
    oval(1,-6,8,8,'#5d515b',ink,2)
    oval(1,-6,4,4,null,cream,1.8)
    line(-11,5,12,4,ink,4)
    line(-10,4,11,3,cream,1.5)
  },rot)
}
function stitches(p,t){
  shape(p,null,'#1e355b',10)
  c.save();c.setLineDash([11,10]);c.lineDashOffset=-t*15
  shape(p,null,blue,3.5)
  c.restore()
}
const pegX=947,stance=789,reachHeight=448
function takePeg(g,reach,drop){
  const k=reachHeight/397
  oval(stance,744,107,15,'#30152e58')
  local(pegX,437,k,()=>{
    c.translate(-1255,-145)
    // The peg and hand must turn about the same point on the painted sleeve.
    local(1160,162,1,()=>{
      if(drop)peg(95,-17,1/k,mix(.11,2,drop))
      g.crop('steps',1155,125,125,63,-5,-37,125,63)
    },.78*(1-reach)-.46*drop)
    c.clip(new Path2D('M887 0H1328V134H1154L1158 185H1328V440H887Z'))
    g.crop('steps',887,0,441,440,887,0,441,440)
  })
}
function laundry(g,u,t,fall){
  const offset=502*(1-u)
  local(pegX+offset,438,1,()=>{
    shape('M-537 -147Q-120 -9 7 0Q350 21 722 -85',null,'#362345',7)
    shape('M-537 -149Q-120 -11 7 -2Q350 19 722 -87',null,'#ffa860',2)
    for(const x of [218,354,429])peg(x,-8-(x-218)*.12,.78,-.11)
    local(214,-6,1,()=>{
      const contour='M-223 -1L-145 3Q-122 43 -81 4L-3 4L55 79L6 112L-9 74L-4 216Q-92 207 -111 222Q-146 239 -212 209L-207 82L-222 128L-278 82Z'
      shape(contour,wash(0,221,'#fffbe8','#d2e7f5','#98a5c9','#fff3cf'),'#392748',4)
      shape('M-205 77Q-174 90 -202 190Q-138 128 -173 29M-147 17Q-103 84 -81 9Q-112 51 -147 17M-8 74Q-43 136 -27 207L-59 97Z','#7484ae77')
      shape('M-252 94L-218 117M10 100L48 73M-205 199Q-144 225 -122 207Q-89 195 -9 205',null,'#a3313c',6)
      shape('M-203 190Q-160 221 -129 197Q-114 187 -19 195',null,'#c54841',3)
      shape('M-79 53H-39L-41 86L-59 99L-82 88Z',null,'#656882',2)
      for(let i=0;i<4;i++)oval(-116,58+i*27,3,3,ink)
    },-.69*fall+.045*Math.sin(t*3))
    if(!fall)peg(0,-1,1,.11)
    peg(215,-4,1,-.14)
  })
}
const rooftops='M431 506H582L657 527V534H646V563L680 554V542H689V555L744 550V543H752V551L826 571L820 575V598L880 577L923 591V552L985 536L1043 554V583L1069 573V549L1160 523V887H431Z'
const knockGap=.19
function recess(g,a){
  const {p,s}=g,t=s.reduced?0:g.t
  const contact=p.place!=='open',passed=s.passage
  const slip=g.current===1074?(s.reduced?.3:Math.sin(Math.PI*clamp(a/.92))):0
  const knot=g.current===1059&&!s.reduced?ease(a*1.5):1
  const u=p.place==='offset'&&g.current===1063?(s.reduced?1:ease(a*1.1)):p.place==='offset'||passed?1:0
  const taking=g.current===1068
  const drop=taking?(s.reduced?1:ease((a-.54)*1.7)):+!!passed
  const back=g.current===1081||p.hug&&!s.reduced&&a<.8
  if(p.place==='festival'){
    g.cover('campanile')
    box(0,0,W,H,wash(0,H,'#d6494850','#f977380e','#43234780'))
    g.crop('bloom',0,0,626,552,1210,419,563,443)
    g.crop('nina',115,0,359,489,389,319,491,670)
    canopy(g);dusk()
    return
  }
  c.save();c.translate(1111,-13);c.scale(-1,1.16)
  sea(g,0,0,.629,contact?knot:0);c.restore()
  sill(g,598)
  g.image('calce',784,-2,924,773)
  box(784,0,910,767,wash(0,766,'#4519479f','#fb9d362d','#63233e5d'))
  c.save()
  c.beginPath();c.rect(737,0,712,758);c.clip()
  g.crop('station',1321,279,292,467,711,-5,783,762)
  box(737,0,712,758,'#381a3633')
  c.restore()
  box(711,0,29,758,wash(0,758,'#e5ac7d','#c0774d','#8a492d'))
  box(735,0,6,758,'#ffd799')
  box(1449,0,20,748,'#aa582d')
  box(1466,0,5,748,'#ffc985')
  const portal='M860 727V234C860 47 1343 47 1343 234V727Z'
  c.save();c.clip(new Path2D(portal))
  g.image('calce',854,62,509,676)
  box(851,55,503,699,wash(60,677,'#6c2445bf','#fffbc698','#ed99746d'))
  shape('M839 755V120H1373L1315 181L935 250V673Z','#6e2e4339')
  shape('M843 748L925 669L1319 680L1389 760Z','#e3a865')
  if(u>0){
    c.save();c.beginPath()
    c.rect(1343-u*490+slip*214,44,533,709);c.clip()
    g.image('portonight',756-u*32,62,920,483)
    local(345+u*96,-8,.884,()=>{
      c.clip(new Path2D(rooftops))
      g.image('campanilenight',0,0,1774,887)
    })
    shape('M828 713L1075 578H1340L1399 732Z','#24183699')
    g.crop('corte',0,0,1155,394,850,620+slip*115,512,111)
    box(850,620+slip*115,512,113,'#46134496')
    for(let k=0;k<6;k++)line(851,623+k*21+slip*115,1344,623+k*21+slip*115,'#e99c7266',2)
    laundry(g,u,t,drop)
    c.restore()
  }
  c.restore()
  shape(portal,null,'#542032',16)
  if(contact)stitches(portal,t)
  else shape(portal,null,'#eb9454',3)
  openDoors(g)
  canopy(g)
  g.crop('lemon',515,521,501,503,1204,-55,526,524)
  g.crop('lemon',0,2,507,500,564,536,218,219)
  g.crop('lemon',0,2,507,500,1443,512,258,254)
  const facing=passed&&g.current>=1070&&g.current<=1072
  const beside=p.place==='offset'
  const lampX=335,lampY=735,scale=.865
  const pivotY=lampY-pivotHeight*scale,reach=887-lampX
  const tilt=Math.atan2(278-pivotY,reach)+slip*.71
  if(contact)local(lampX,pivotY,1,()=>{
    beam(glassCenter*scale,0,reach/Math.cos(tilt),0,98,'#fff5aed3')
  },tilt)
  rosa(g,565,741,469,1,true)
  lantern(g,lampX,lampY,scale,tilt,false,true,-.35)
  caseOfLenses(445,761,.81)
  if(back){
    reaching(g,682,746,reachHeight,-1)
    arm(g,523,432,714,481)
  }else if(g.current===1055||!s.captions&&g.current===1060&&a<.42){
    const recoil=s.reduced?0:Math.sin(Math.PI*clamp(a/knockGap))
    reaching(g,1084,745,reachHeight,1,recoil)
  }else if(taking){
    takePeg(g,s.reduced?1:ease(a/.52),drop)
    if(!s.reduced&&drop)for(let i=0;i<3;i++){
      const b=clamp((a-.59-i*.18)*1.2)
      if(b>0&&b<1)oval(1010+b*(88+i*11),612+134*b*b,4,9,'#bee4ff')
    }
  }else if(facing)g.nina(stance,745,reachHeight,-1)
  else if(passed)g.crop('nina',560,0,350,498,829,290,341,463)
  else if(beside)g.nina(mix(1021,stance,u),745,reachHeight,u<1?-1:1,u<1)
  else if(contact)g.nina(1021,745,reachHeight,-1)
  else g.crop('nina',119,1,328,496,912,292,305,462)
  if(!back){
    const away=beside?1-ease(u):taking&&!s.reduced?ease(a/.49):1
    const rotation=-.026+3.03*away-.75*slip
    arm(g,522,436,522+158*Math.cos(rotation),436+158*Math.sin(rotation),away<.5)
  }
  if(passed&&!back&&!facing&&!taking)glow(882,397,38,'#ffce5f55')
  dusk()
}
function goal(g){
  if(g.p.place==='festival')g.goal(1861)
  else if(g.s.passage)g.goal(1077)
  else if(g.p.place==='bolt'||g.p.place==='ajar')g.goal('Open the service door',1746)
  else g.goal('Go through',1750)
}
function checkIn(g){
  const {s,p}=g
  s.reunited=true
  g.goal('')
  function reply(id){
    p.answer=id
    const lines=id===1012?[1012,1013,1014]:[1015,1016,1017,1018]
    g.say([...lines,1020,1021,1023,1024],()=>{
      for(const dt of [0,.33,.66])g.sound.spot(15.31,.15,.47,.88,dt)
      g.say([1026,1027],()=>{p.place='bolt';g.note(1639);goal(g)})
    })
  }
  g.say([999,1000,s.bulletin?1001:1003,1004,1005,1007,1008,1009],()=>{
    g.choose(['Nina','…'],[[1012,()=>reply(1012)],[1015,()=>reply(1015)]])
  })
}
function move(g,near){
  if(g.p.near!==near)g.sound.step(false)
  g.p.near=near;g.p.brush=false
}
function tool(g,name){
  if(name)move(g,name!=='lamp')
  dragX=dragY=0
  g.p.tool=name
}
function lens(g,side){
  const p=g.p
  if(p.side===side)return
  p.side=side
  g.sound.spot(15.31,.15,.46,.74)
  if(side){p.brush=true;g.sound.spot(15.31,.13,.32,1.14,.12)}
}
function light(g,dx,dy){
  const p=g.p
  const x=clamp(p.aim+dx,-4,5),d=clamp(p.depth+dy,0,4)
  if(x!==p.aim||d!==p.depth)g.sound.spot(15.31,.12,.32,.93+d/12)
  p.aim=x;p.depth=d
}
function tryRing(g){
  move(g,true)
  const why=miss(g.p)
  if(why){g.say([why===1045?shutterLine:why]);return}
  g.sound.spot(15.31,.15,.45,1.1)
  tool(g,'hold')
}
function boltTravel(g,amount){
  const p=g.p
  const distance=clamp(p.travel+amount,0,2)
  if(distance===p.travel)return
  p.travel=distance
  g.sound.spot(15.31,.24,.48,.84)
  if(p.travel===2){
    tool(g,'')
    p.place='ajar'
    g.note(1640)
    g.sound.spot(31.04,.63,.55,.75,.12)
    g.say([1050])
  }
}
function open(g){
  g.p.place='open'
  goal(g)
  g.sound.spot(31.04,.57,.35,.95)
  g.say([1053])
}
function knock(g){
  for(const d of [0,knockGap])g.sound.spot(47.155,.14,.5,.77,d)
  g.say([1055],()=>{
    g.p.place='knocked'
    g.say([1059,1060])
  })
}
function sideways(g){
  g.p.place='offset'
  g.sound.step(false)
  g.note(1641)
  g.say([1063,1064,1065])
}
function unfinished(g){return !g.s.below&&g.s.traced.length<3}
function take(g){
  g.sound.spot(15.31,.19,.43,1.23)
  g.s.passage=true
  g.p.place='peg'
  g.say([1068],()=>{
    g.sound.spot(15.31,.17,.4,.99)
    g.say([1070,1071,1072,1074,1075],()=>{
      g.note(1642)
      goal(g)
    })
  })
}
function through(g){
  g.s.below=true;g.s.inside=true
  g.p.hug=false
  g.sound.step(true)
  g.go('yard')
}
function actions(g){
  const {p}=g
  const leave=['esc','Back to the arch',()=>g.go('lookout')]
  switch(p.place){
    case 'ajar':return [['f',1051,()=>open(g)],leave]
    case 'open':return [['f',1054,()=>knock(g)],leave]
    case 'knocked':return [['f',1061,()=>sideways(g)],leave]
    case 'offset':return [['f',1066,()=>take(g)],leave]
    case 'peg':return [
      ['f',1078,()=>through(g)],
      ...(unfinished(g)?[['1',1859,()=>{p.place='festival';g.goal(1861)}]]:[]),leave]
    case 'festival':return [['f',1862,()=>{p.place='peg';g.go('piazza')}],['esc','Back to the peg',()=>{p.place='peg';goal(g)}]]
  }
  const release=()=>tool(g,'')
  if(p.tool==='lens')return [
    ['arrowleft','Face the door',()=>lens(g,false)],['arrowright','Face the side wall',()=>lens(g,true)],['f','Set the lens',release]]
  if(p.tool==='lamp')return [
    ['arrowup','Closer to the door',()=>light(g,0,1)],['arrowdown','Farther back',()=>light(g,0,-1)],
    ['arrowleft','Aim left',()=>light(g,-1,0)],['arrowright','Aim right',()=>light(g,1,0)],['f','Park the lamp',release]]
  if(p.tool==='hold')return [
    ['arrowleft','Slide the bolt',()=>boltTravel(g,1)],['arrowright','Slide it back',()=>boltTravel(g,-1)],['f','Let go',release]]
  return [
    ['f',p.tried?1042:1031,()=>p.tried?tryRing(g):tryDoor(g)],
    ['1',1034,()=>tool(g,'lens')],['2',1039,()=>tool(g,'lamp')],
    ['3',p.tried?1037:1042,()=>p.tried?look(g):tryRing(g)],leave]
}
function look(g){
  move(g,true)
  g.say([1038])
}
function tryDoor(g){
  g.p.tried=true
  move(g,false)
  g.say([1032,1033])
}
function click(g,x,y){
  const p=g.p
  if(p.place!=='bolt'){
    if(p.place==='festival'){actions(g)[0][2]();return}
    if(p.place==='peg'&&unfinished(g)&&x<720&&y<455){actions(g)[1][2]();return}
    if(p.place==='ajar'?x>306&&x<703:x>715&&x<1556)actions(g)[0][2]()
    return
  }
  const q=projection(p)
  if(p.tool==='hold'){
    if(Math.abs(x-q.ex)<34)tool(g,'')
    else boltTravel(g,x<q.ex?1:-1)
    return
  }
  if(p.tool==='lens'){
    if(x<351)tool(g,'')
    else lens(g,x>738)
    return
  }
  if(p.tool==='lamp'){
    if(x<785&&Math.abs(x-q.lampX+18)<90&&y>q.lampY-218&&y<q.lampY+21)tool(g,'')
    else if(x<785)light(g,0,y<q.lampY?1:-1)
    else light(g,Math.round((x-q.x)/37),Math.round((y-q.y)/-85))
    return
  }
  if(x<379&&y>159)tool(g,'lens')
  else if(x<777&&Math.abs(x-q.lampX+18)<100&&y>q.lampY-219)tool(g,'lamp')
  else if(x<756)tryDoor(g)
  else if(Math.hypot(x-q.ex,y-q.ey)<135)tryRing(g)
  else if(y<630)look(g)
  else move(g,x>995)
}
window.Sunset.scenes.station={
  title:'Upper arch',mode:'echo',
  unsafe:g=>!!g.p.tool,
  enter(g){
    const {p,s}=g
    pose=liftedAt=null;walk=p.near?1:0;dragX=dragY=0
    p.place??=s.passage?'peg':s.reunited?'bolt':'reunion'
    p.travel??=0;p.side??=false;p.depth??=3;p.aim??=4;p.near??=false
    s.inside=false
    if(p.place==='reunion'){checkIn(g);return}
    goal(g)
    if(s.returnPeg){
      delete s.returnPeg
      p.hug=true
      if(!p.returned){p.returned=true;g.say([1081])}
    }
  },
  actions,click,
  key(g,k){
    const {p}=g
    if(p.place==='bolt'){
      if(p.tool&&k==='esc'){tool(g,'');return true}
      if(!p.tool&&(k==='arrowleft'||k==='arrowright')){move(g,k==='arrowright');return true}
    }
    if(p.place==='knocked'&&(k==='arrowleft'||k==='arrowright')){sideways(g);return true}
    return false
  },
  drag(g,dx,dy){
    const {p}=g
    if(p.place!=='bolt')return
    dragX+=dx;dragY+=dy
    if(p.tool==='lamp'){
      const x=Math.trunc(dragX/37),y=Math.trunc(dragY/39)
      if(x||y){light(g,x,-y);dragX-=37*x;dragY-=39*y}
    }else if(Math.abs(dragX)>45){
      if(p.tool==='hold')boltTravel(g,-Math.sign(dragX))
      else if(p.tool==='lens')lens(g,dragX>0)
      else move(g,dragX>0)
      dragX=0
    }
  },
  draw(g){
    c=g.c;c.lineJoin=c.lineCap='round'
    const id=g.current||g.p.place
    if(pose!==id){pose=id;begin=g.t}
    const a=g.t-begin
    box(0,0,W,H,ink)
    if(g.p.place==='reunion')reunion(g,a)
    else if(g.p.place==='bolt'||g.p.place==='ajar'){
      const dest=+g.p.near
      walk=g.s.reduced?dest:walk+clamp(dest-walk,-g.dt*2.6,g.dt*2.6)
      boltRoom(g,a)
    }else recess(g,a)
  }
}
})()
