;(()=>{
'use strict'
const tau=Math.PI*2,ink='#32182a',brass='#de9038',gold='#ffdc80',ivory='#fff3cd',blue='#74f8ff'
const fresh=()=>({fold:[false,false],aim:[1,6],side:false,back:false,tool:'',test:'',reverse:false})
const both=p=>p.fold.every(Boolean),flat=p=>!p.fold.some(Boolean)
const sign=i=>i?1:-1
// The lighthouse track runs in the opposite direction to the first one.
const offset=(i,aim,fold)=>(aim-(i?4:3))*-sign(i)-2*fold
const miss=(p,i)=>offset(i,p.aim[i],p.fold[i])
const joined=(p,i)=>miss(p,i)===0
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
const lerp=(a,b,f)=>a+(b-a)*f
const between=(a,b,f)=>a.map((v,i)=>lerp(v,b[i],f))
let c,move,drag,flight,step,glide,rewind
function settle(){
  move=flight=step=glide=rewind=null
  drag=0
}
function progress(g,motion){
  return !motion||g.s.reduced?1:clamp((g.t-motion.t)/motion.duration,0,1)
}
function goal(g){
  const p=g.p
  if(p.place==='table')g.goal(p.test==='crossed'?1303:1260,p.test==='crossed'?null:p.hinges||p.fell?1787:1783)
  else if(p.place==='signal')g.goal(1234,1779)
  else g.goal('')
}
function enter(g){
  c=g.c
  g.art('lanternsupper')
  g.art('afterglow')
  const p=g.p
  settle()
  if(!p.place)Object.assign(p,fresh(),{place:'meet',tilt:4})
  if(p.test==='rolling')run(g,p.trial)
  if(p.place==='meet')g.say([1211,1213,1214,1215,1216],()=>{p.place='paper';g.note(1654)})
  goal(g)
}
function change(g,name){
  g.p.place=name
  g.p.tool=''
  goal(g)
}
function restore(g,state){
  settle()
  Object.assign(g.p,state,{undo:null})
  goal(g);g.resume()
}
function snapshot(p){
  const {fold,aim,side,back,reverse}=p
  p.undo={fold:fold.slice(),aim:aim.slice(),side,back,reverse,test:'',tool:''}
}
function recovery(g){
  const p=g.p
  if(p.place!=='table'||p.test==='crossed')return []
  const list=[]
  if(p.undo)list.push(['u','Undo last move',()=>restore(g,p.undo)])
  list.push(['r','Start this puzzle over',()=>g.panel(1920,[
    ['1','Start over',()=>restore(g,fresh())],['esc','Keep going',g.resume]
  ])])
  return list
}
function tilt(g,d){
  const p=g.p,from=p.tilt
  p.tilt=clamp(from+d,0,6)
  if(from===p.tilt)return
  glide={from,t:g.t,duration:.36}
  g.sound.spot(12.85,.22,.42,1.24)
  if(p.tilt===1&&!p.spoon){
    g.say([1242],()=>{p.spoon=true;g.note(1655)})
  }else if(p.spoon&&!p.away&&p.tilt!==1){
    g.say([1245,1246],()=>{p.away=true;p.tool=''})
  }
}
function take(g,tool){
  g.p.tool=tool
  rewind=null
  drag=0
}
function signalActions(g){
  const p=g.p
  const close=()=>take(g,'')
  if(p.tool)return [['arrowleft','Tilt left',()=>tilt(g,-1)],['arrowright','Tilt right',()=>tilt(g,1)],['f','Hold it there',close]]
  const mirror=()=>take(g,'signal')
  const list=p.away?[['f',1259,()=>change(g,'table')],['t',1239,mirror]]:
    [['f',p.spoon?1243:1239,p.spoon?()=>tilt(g,1):mirror]]
  if(p.away&&g.s.bread&&!p.shared)list.push(['b',1248,()=>{p.feast=true;g.say([1250,1251],()=>{p.feast=false;p.shared=true})}])
  if(p.away&&g.s.kite&&!p.kite)list.push(['k',1253,()=>{p.thread=true;g.say([1254,1255,1256],()=>{p.thread=false;p.kite=true;g.note(1657)})}])
  return list
}
function operate(g,d){
  const p=g.p,i=+p.tool[1],hinge=p.tool[0]==='h'
  const from=hinge?+p.fold[i]:p.aim[i],to=hinge?+(d>0):clamp(from+d,0,7)
  if(from===to)return
  snapshot(p)
  move={hinge,i,from,t:g.t,duration:hinge?.65:.2}
  if(hinge){
    p.fold[i]=!!to
    g.sound.spot(12.81,.56,.56,.83)
    if(both(p)&&!p.boat)g.say([1292],()=>{p.boat=true})
  }else{
    p.aim[i]=to
    g.sound.spot(47.155,.21,.44,.78+to*.06)
  }
}
function sidelong(g){
  const p=g.p
  p.side=!p.side
  p.back=false
  if(p.side&&both(p)&&p.aim.some((_,i)=>miss(p,i)===1)&&p.aim.every((_,i)=>[0,1].includes(miss(p,i)))&&!p.parallax){
    g.say([1298],()=>{p.parallax=true})
  }
}
function around(g){
  const p=g.p
  p.back=!p.back
  if(p.back){
    p.side=true
    if(!p.hinges)g.say([1285],()=>{p.hinges=true;goal(g)})
  }
}
function launch(g,reverse){
  const p=g.p
  snapshot(p)
  rewind=null
  p.reverse=reverse
  const first=+reverse
  const partial=p.fold[0]!==p.fold[1]
  const state=!joined(p,first)?'short':partial?(p.fold[first]?'long':'corner'):!joined(p,1-first)?'long':flat(p)?'holding':'crossed'
  run(g,state)
}
function run(g,state){
  const p=g.p
  p.trial=state
  p.test='rolling'
  const duration={fall:1.08,short:1.1,corner:1.1,holding:1.38,long:1.86,crossed:2.85}
  flight={state,t:g.t,duration:duration[state]}
  g.sound.spot(47.155,.17,.3,1.18)
}
function stop(g){
  const p=g.p
  if(!flight)return
  p.test=flight.state
  flight=null
  if(p.test==='holding')g.say([1271],()=>run(g,'fall'))
  else if(p.test==='fall'){
    g.sound.spot(47.155,.32,.68,.6)
    g.sound.spot(47.155,.18,.41,1.2,.15)
    g.say(p.fell?[1273]:[1273,1274,1275,1276],()=>{p.fell=true;g.note(1659);goal(g)})
  }else if(p.test==='crossed'){
    g.sound.spot(47.155,.17,.64,1.33)
    g.sound.spot(47.155,.17,.64,1.08,.24)
    g.say([1300,1301],()=>{g.s.seawall=true;g.note(1660);p.undo=null;goal(g)})
  }else if(p.test==='long'&&both(p)&&!p.second)g.say([1297],()=>{p.second=true})
}
function tableActions(g){
  const p=g.p
  if(p.test==='crossed')return [['f',1303,()=>{p.leg=0;change(g,'walk')}]]
  if(p.test==='rolling')return [['f','Watch the gull',()=>stop(g)]]
  if(p.test)return [['f',1278,()=>{
    rewind={state:p.test,t:g.t,duration:.72}
    p.test=''
    p.undo=null
    g.sound.spot(12.81,.44,.39,1.34)
  }]]
  if(p.tool==='gull')return [['f','Start here',()=>{take(g,'');launch(g,false)}],['r','Start at the lighthouse',()=>{take(g,'');launch(g,true)}],['esc','Let go',()=>take(g,'')]]
  if(p.tool){
    const turn=d=>()=>operate(g,d)
    return p.tool[0]==='h'?[['arrowup','Fold in',turn(1)],['arrowdown','Lay flat',turn(-1)],['f','Set the hinge',()=>take(g,'')]]:
      [['arrowleft','Along the track',turn(-1)],['arrowright','Back along the track',turn(1)],['f','Lock the mirror',()=>take(g,'')],['v',p.side?1264:1295,()=>sidelong(g)]]
  }
  if(p.back)return [['1',1288,()=>take(g,'h0')],['2',1289,()=>take(g,'h1')],['f',1295,()=>{p.back=false;p.side=true}],['esc',1264,()=>{p.back=p.side=false}]]
  return [['f',1269,()=>take(g,'gull')],['1',1265,()=>take(g,'m0')],['2',1266,()=>take(g,'m1')],
    ['b',1283,()=>around(g)],['v',p.side?1264:1295,()=>sidelong(g)]]
}
function actions(g){
  const p=g.p
  switch(p.place){
    case 'paper':return [['f',1219,()=>{p.read=true;g.say([1218,1220,1221,1223,1224,1225,1226,1227,1228],()=>change(g,'bay'))}]]
    case 'bay':return [['f',1230,()=>{change(g,'lantern');g.say([1231,1233])}]]
    case 'lantern':return [['f',1235,()=>change(g,'signal')]]
    case 'signal':return signalActions(g)
    case 'table':return tableActions(g)
    case 'walk':
      if(progress(g,step)<1)return []
      if(p.laugh)return [['f','Continue',()=>g.say([1309],()=>g.go('boathouse'))]]
      if(p.leg===3)return [['f',1305,()=>g.say([1306,1307],()=>{p.laugh=true;step={t:g.t,duration:.85}})]]
      return [['f',1303,()=>{p.leg++;step={t:g.t,duration:1.28}}]]
  }
  return []
}
function use(g,k){
  const a=actions(g).find(row=>row[0]===k)
  if(a)a[2]()
  return !!a
}
function key(g,k){
  const p=g.p
  if(p.tool&&k==='esc'){take(g,'');return true}
  if(p.place==='walk'&&p.leg<3&&['arrowright','arrowup','d','w'].includes(k))return use(g,'f')
  if(p.place==='table'&&!p.test&&!p.tool){
    if(['q','e'].includes(k))return use(g,'v')
    if(p.back&&k==='b'){around(g);return true}
    if(flat(p)&&k==='arrowdown'){edge(g);return true}
  }
  return false
}
function edge(g){
  g.p.edge=true
  g.say([1281],()=>{g.p.edge=false})
}
function scroll(g,dx,dy){
  const p=g.p
  if(!p.tool||p.tool==='gull')return
  const hinge=p.tool[0]==='h'
  drag+=hinge?-dy:dx
  if(Math.abs(drag)<44)return
  if(p.place==='signal')tilt(g,Math.sign(drag))
  else operate(g,Math.sign(drag))
  drag=0;g.refresh()
}

function tone(x,y,u,v,...stops){
  const gradient=c.createLinearGradient(x,y,u,v)
  stops.forEach((s,i)=>gradient.addColorStop(i/(stops.length-1),s))
  return gradient
}
const metal=(y,h)=>tone(0,y,0,y+h,'#ffedad','#d57926','#91411c','#ffce60','#875023','#462330')
function shape(d,fill,stroke=ink,width=0){
  const p=typeof d==='string'?new Path2D(d):d
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(width){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
}
function oval(x,y,w,h,color,line,wid){
  const p=new Path2D();p.ellipse(x,y,w,h,0,0,tau);shape(p,color,line,wid)
}
function box(x,y,w,h,col,line,wid,r=0){
  const p=new Path2D();p.roundRect(x,y,w,h,r);shape(p,col,line,wid)
}
function path(points,col,w){
  const p=new Path2D()
  points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y))
  shape(p,null,col,w)
}
function glow(x,y,r,color){
  const gradient=c.createRadialGradient(x,y,0,x,y,r)
  gradient.addColorStop(0,color);gradient.addColorStop(1,'transparent')
  oval(x,y,r,r,gradient)
}
function at(x,y,angle=0,z=1,d=1){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(z*d,z)
}
function texture(g,d,x,y,w,h,alpha=.26,key='calce'){
  c.save();c.clip(new Path2D(d));c.globalAlpha*=alpha
  g.image(key,x,y,w,h)
  c.restore()
}
function screw(x,y,r=8,angle=-.54){
  at(x,y,angle)
  oval(0,0,r,r,metal(-r,2*r),ink,2)
  path([[-r*.6,-.12*r],[r*.6,-.12*r]],ink,.3*r)
  c.restore()
}
function beam(a,b,w=22,col='#ffe778'){
  const [x,y]=a,[u,v]=b
  at(x,y,Math.atan2(v-y,u-x))
  const len=Math.hypot(u-x,v-y)
  shape('M0 -4L'+len+' '+-w+'v'+2*w+'L0 4Z',tone(0,0,len,0,col+'93',col+'57',col+'12'))
  path([[0,0],[len,0]],col+'65',2.5)
  c.restore()
}
function lens(g,x,y,r,inside){
  at(x,y)
  oval(0,16,r+27,r+27,'#1a102a9e')
  oval(0,0,r+25,r+25,metal(-r,r*2),ink,5)
  oval(0,0,r+16,r+16,null,ivory,2)
  oval(0,0,r+9,r+9,'#3c2034','#772f1a',2)
  for(let i=0;i<12;i++)screw(Math.cos(i*tau/12)*(r+18),Math.sin(i*tau/12)*(r+18),5,i*2)
  const p=new Path2D();p.arc(0,0,r,0,tau);c.clip(p)
  inside()
  shape('M-260 -276L80 250H142L-154 -276M-125 -275L173 246H192L-101 -277Z','#fffadc19')
  oval(0,0,r,r,null,'#24152b66',11)
  c.restore()
}
function headland(g,x,y,z){
  at(x,y,0,z)
  const rock='M-225 97L-192 70L-161 62L-145 30L-104 18L-89 -7L76 -8L114 11L146 30L179 38L197 66L228 77L248 104Q98 126 -225 97Z'
  shape(rock,tone(0,0,0,121,'#9f573b','#60364b','#201d3c'),ink,4)
  for(const [a,b,w] of [[-189,73,53],[-137,37,49],[-86,22,70],[-29,63,80],[57,13,57],[121,44,60],[158,81,49]]){
    at(a,b)
    shape('M0 0L25 -17L'+w+' -11L28 3L10 25Z','#da9663')
    shape('M10 25L28 3L'+w+' -11L33 23L12 30Z','#59344a')
    c.restore()
  }
  texture(g,rock,-230,-10,484,139,.48)
  box(-82,-8,164,18,brass,ink,3,4)
  for(let i=0;i<5;i++)path([[-190+84*i,101+4*i],[-122+84*i,101+4*i]],'#e6c3b4bd',3)
  c.restore()
}
function lighthouse(g,x,y,z,lit=true){
  at(x,y,0,z)
  const d='M-62 0L-35 -277H35L62 0Z'
  shape(d,'#ffebbb',ink,4)
  shape('M-48 -145L-42 -203H42L48 -145ZM-57 -42L-52 -100H52L57 -42Z','#bd302d')
  shape(d,tone(-58,0,60,0,'#301a3fb2','#a0324322','#ffe16a00','#fffacf5e','#50234777'))
  texture(g,d,-62,-300,124,300)
  for(let i=0;i<3;i++)box(-7,-235+i*77,14,24,ink,brass,2,6)
  box(-19,-41,38,45,'#24203a',gold,4,12)
  for(let i=-3;i<=3;i++)path([[i*16,-275],[i*16,-306]],ink,3)
  box(-51,-310,102,5,brass,ink,2,3)
  box(-49,-282,98,14,metal(-283,15),ink,3,4)
  box(-32,-337,64,53,lit?gold:'#415081',ink,4)
  shape('M-42 -337Q0 -390 42 -337Z','#a62c28',ink,4)
  path([[0,-364],[0,-384]],ink,3);screw(0,-377,6)
  for(let i=-1;i<=1;i+=2)box(i*16,-336,3,50,'#82332b')
  if(lit){
    glow(0,-311,106,'#ffe756cf');oval(0,-311,9,16,ivory)
  }
  c.restore()
}
function windowBay(g,close){
  if(close)g.crop('indigo',690,249,570,412,0,-13,1672,989)
  else g.cover('indigo')
  box(0,0,1672,941,tone(0,10,0,941,'#3722447e','#38193110','#23152c8a'))
  for(const side of [-1,1]){
    at(836,0,0,1,side)
    const d='M-4 -48Q535 -38 653 299V917H880V-54Z'
    shape(d,'#381934');texture(g,d,0,0,836,941,.43)
    for(const [w,col] of [[60,ink],[42,'#924624'],[28,'#68332b'],[9,brass],[2,ivory]])shape('M-4 -59Q539 -40 652 295V922',null,col,w)
    for(let j=0;j<4;j++)screw(654,350+j*121,10)
    c.restore()
  }
  box(0,650,1672,300,'#35192e',ink,5)
  g.crop('booth',0,500,1672,288,0,663,1672,284)
}
function peg(x,y,a,z=1){
  at(x,y,a,z)
  for(let i=0;i<2;i++){
    at(i*10,0,i?-.1:.08)
    box(-5,-18,10,57,'#e6a760','#742c24',2,3)
    box(-3,-16,2,44,ivory)
    c.restore()
  }
  screw(5,1,6)
  c.restore()
}
function nico(g,x,y,h){
  oval(x,y-9,h*.18,h*.025,'#26122f70')
  at(x,y,0,h/1536)
  if(g.p.feast||g.p.thread)c.clip(new Path2D('M-512 -1205H-202V-1536H512V0H-512Z'))
  g.image('nico',-512,-1536,1024,1536)
  c.restore()
}
function sketch(g,x,y,d){
  at(x,y,d*.047,1,d)
  box(-273,-170,556,364,'#31192a99')
  box(-280,-181,560,360,d>0?'#ffe4af':'#f5d19c',ink,3)
  texture(g,'M-280 -181H280V179H-280Z',-290,-210,580,403,.19)
  for(let i=0;i<2;i++){
    at(i*3,-i*2,.008*i)
    const color=i?'#57372564':'#4b3040'
    shape('M-211 4L-175 -73L-21 -120L137 -114L190 -11L-211 4M-75 -99L-107 -160H-125L-108 -87M-44 -116L-66 0M-8 -31L8 -87L98 -88L122 -39Z M63 -87L79 -35M-164 0L-158 24H126L133 -8',null,color,4)
    for(let j=0;j<8;j++)path([[-165+11*j,-70-j*3],[-188+12*j,-9]],color,2)
    shape('M161 -93Q174 -63 201 -89Q210 -125 175 -133M194 -61L209 -51L192 -50M159 -94L147 -72L168 -77',null,color,3)
    c.restore()
  }
  c.fillStyle='#3b2232';c.textAlign='center';c.font='bold italic 39px Georgia'
  const text=g.line(1218),split=text.indexOf('.')+1
  c.fillText(text.slice(0,split),0,86);c.fillText(text.slice(split).trim(),0,138)
  peg(4,-168,.07,1.45)
  c.restore()
}
function glimpse(g){
  const p=g.p,n=g.current
  const late=p.place==='bay'||(n>=1223&&n<=1228)
  windowBay(g,late)
  if(p.place==='paper'&&(!p.read||n===1218)){
    box(0,0,1672,941,'#1b102a75')
    at(1188,394,-.026)
    box(-322,-257,644,514,metal(-257,514),ink,6,38)
    box(-300,-235,600,470,tone(-300,0,300,0,'#24517a','#9bcbce','#295070'),ink,8,24)
    sketch(g,0,0,1)
    shape('M-290 -206L-74 221H-14L-190 -225ZM15 -219L232 230H267L87 -227Z','#fffdec42')
    c.restore()
    sketch(g,464,404,-1)
    return
  }
  if(late){
    shape('M400 0H1232L672 662H234Z','#ccf7ff1c')
    shape('M1330 0H1395L910 662H845Z','#dffff730')
    headland(g,848,507,1.03)
    lighthouse(g,848,507,1.03)
    lina(g,858,214,44)
    const flash=g.s.reduced?.9:.48+.45*Math.sin(g.t*4)
    c.save();c.globalAlpha=flash
    beam([845,187],[208,510],84)
    glow(847,187,194,'#ffe355');c.restore()
    for(let j=0;j<7;j++)box(889+j*28,504+j*13,43,18,'#974f38',gold,2)
    const swell=g.s.reduced?0:Math.cos(g.t*3)*3
    for(let j=0;j<5;j++)shape('M'+(987+j*19)+' '+(606+j*5+swell)+'q39 6 63 -3',null,'#ffde7a97',3)
    g.crop('nina',0,0,478,495,142,242,628,649)
    nico(g,1304,850,570)
    return
  }
  glow(865,388,627,'#ed936b8a')
  const close=n===1213||n===1214||n===1221
  const handover=close||p.feast||p.thread
  oval(623,809,94,21,'#26122f70')
  if(handover)g.crop('steps',882,0,441,440,214,69,791,789)
  else g.crop('steps',0,0,441,440,202,65,800,784)
  nico(g,handover?1014:1116,824,695)
  if(p.feast){
    at(1261,683,-.12)
    box(-78,-41,156,75,'#e2a34b','#864421',3,18)
    shape('M-72 -35L33 -39L64 21L-58 31Z',ivory)
    shape('M-11 -38L-6 27M-59 2L55 -1',null,'#9d4e26',3)
    c.restore()
    for(let i=0;i<2;i++){
      at(i?901:876,i?268:303,i?.22:-.22,.76,i?-1:1)
      const crust=i?'M-42 45L-44 -33Q-38 -58 -21 -52Q-10 -29 0 -44L3 39Q-23 48 -42 45Z':'M-42 45L-44 -33Q-41 -58 -2 -53L3 39Q-23 48 -42 45Z'
      shape(crust,'#ffce7c','#993f1c',6)
      texture(g,crust,-46,-56,50,110,.41)
      shape('M-36 36L-39 -31Q-38 -43 -25 -44',null,'#ffedac',3)
      for(let k=0;k<11;k++)oval(-19+Math.sin(37*k)*12,-31+k*6,1+(k%3),2,'#ad5024b0')
      shape('M-35 46Q-47 28 -27 24L-7 19Q2 19 -3 28L-23 35L-17 42Z','#e7975d','#ac5737',2)
      c.restore()
    }
    for(let k=0;k<4;k++)oval(963+k*6,268+Math.sin(k*4)*5,2.5,2,'#ffcc7a')
  }else if(p.thread){
    const ribbon='M797 331Q900 257 1038 375T1383 512'
    shape(ribbon,null,'#122b48',34)
    shape(ribbon,null,tone(820,263,1380,541,'#189bcd','#1b5c9a','#219ecc'),31)
    c.save();c.setLineDash([4,6]);shape(ribbon,null,'#fedb9290',2);c.restore()
    for(const [x,y] of [[837,309],[946,316],[1057,390],[1178,469],[1314,504]]){
      at(x,y)
      shape('M0 -13L4 -4L14 -4L6 4L9 13L0 7L-9 13L-6 4L-14 -4L-4 -4Z',ivory)
      c.restore()
    }
  }else if(n===1211)peg(1068,250,1.18,.74)
  else if(n===1221)peg(853,310,-.58,.66)
  const count=n===1211||n===1221?2:3
  for(let i=0;i<count;i++)peg(727+34*i,676+(i%2)*13,Math.sin(i*1.3)-1.32,.66)
}
function spoon(x,y,a,color,outline){
  at(x,y,a)
  path([[0,10],[0,-83]],outline,15)
  path([[0,10],[0,-83]],color,10)
  oval(0,12,12,22,color,outline,3)
  c.restore()
}
function farKitchen(g,phase){
  g.image('lanternsupper',-225,-225,450,450)
  glow(172,-61,86+Math.sin(phase)*7,'#ffdf894d')
  glow(-151,-107,46+Math.sin(phase)*6,'#ffc16442')
}
function kitchen(g,phase,tilt){
  g.crop('wave',183,51,380,445,-277,-230,517,553)
  box(-245,-232,490,457,'#4825364a')
  const pot=tone(-137,0,137,0,'#361726','#9d3522','#e6902b','#ac4126','#492238')
  for(let i of [-1,1])oval(i*137,97,38,10,pot,ink,4)
  shape('M-137 47L-118 165Q0 214 118 165L137 47Z',pot,ink,4)
  oval(0,47,137,46,'#571b21',gold,5)
  oval(0,56,121,33,'#ca6a24','#74311c',3)
  for(let i=0;i<23;i++)oval(100*Math.sin(i*55),53+15*Math.cos(i*13),4,2,'#f8ce65')
  const x=(tilt-1)*270+48*Math.cos(phase)
  const y=41-Math.abs(tilt-1)*178+Math.sin(phase)*11
  c.save();c.globalAlpha=.88
  spoon(x,y,.27+Math.cos(phase)*.2,'#301333','#27172f')
  c.restore()
  if(Math.abs(tilt-1)<.3){
    oval(x,58+Math.sin(phase)*7,41,7,null,'#ffdd9265',3)
    oval(x,58+Math.sin(phase)*7,30,3,null,'#ffed9e7d',2)
  }
}
function house(g,x,y,lit){
  at(x,y)
  const wall='M-105 17H105V119H-105Z'
  shape(wall,'#fcb966',ink,4);texture(g,wall,-106,16,215,124,.48)
  for(let j=-1;j<=1;j++)box(-17+j*67,56,34,52,j===0?'#713420':'#1b3b49',ivory,3,9)
  g.crop('props',815,0,715,354,-155,19,271,66)
  const roof='M-131 27L-84 -46H89L133 27Z'
  shape(roof,'#bf4827',ink,4);texture(g,roof,-127,-46,266,93,.62,'pavers')
  for(let j=-3;j<=3;j++)path([[j*28,-44],[j*41,25]],'#ffae5e',4)
  box(-71,-83,24,56,'#e09d57',ink,3)
  box(-77,-86,36,12,'#a7422d',ink,3)
  shape('M-42 13L-30 -35H30L42 13Z',lit?'#fff49c':'#c70027',gold,6)
  path([[-33,-13],[33,-13]],'#f76438',4)
  path([[0,-33],[0,10]],'#f76438',3)
  if(lit)glow(0,-12,106,'#ff693bbe')
  c.restore()
}
function signal(g){
  const p=g.p
  const phase=g.s.reduced?0:g.t*2.4
  if(p.feast||p.thread)return glimpse(g)
  g.cover('booth')
  box(0,0,1672,941,'#170f2388')
  if(p.place==='lantern'){
    glow(836,429,793,'#ee85205e')
    lens(g,836,406,352,()=>{c.scale(1.58,1.58);farKitchen(g,phase)})
    return
  }
  const tilt=glide?lerp(glide.from,p.tilt,progress(g,glide)):p.tilt
  const kitchenX=522,hit=[kitchenX+146*(tilt-1),612],pivot=[836,244]
  for(const x of [212,1459]){
    box(x-18,483,36,480,tone(x-18,0,x+18,0,'#6d3525',gold,brass,'#481c29'),ink,3)
    for(let i=0;i<4;i++)box(x-29,559+i*77,58,18,metal(560+i*77,18),ink,3,6)
  }
  box(724,481,224,41,metal(481,41),ink,4,14)
  box(812,235,48,258,tone(812,0,860,0,'#aa562c',gold,'#70291d'),ink,4)
  lens(g,325,303,211,()=>kitchen(g,phase,tilt))
  lens(g,1347,303,211,()=>farKitchen(g,phase))
  const base='M341 552H1326L1461 762H197Z'
  shape('M197 756H1461V827H197Z',metal(750,85),ink,5)
  shape(base,'#213f57',brass,11)
  texture(g,base,194,535,1278,281,.32,'indigo')
  shape('M341 552H1326L1461 762H197Z',null,gold,2)
  for(let k=0;k<7;k++)screw(kitchenX+146*(k-1),731,10)
  at(375,0,0,.58);fishingBoat(g,1185);c.restore()
  lighthouse(g,1250,706,.39)
  house(g,kitchenX,624,Math.abs(tilt-1)<.07)
  if(p.tool||g.keys.has('shift'))glow(...pivot,231,'#ffbe517a')
  beam([1162,275],pivot,14)
  beam(pivot,hit,40)
  path([pivot,hit],ivory,3)
  glow(...hit,65,'#ffbe59c0')
  oval(...hit,26,7,ivory)
  const theta=(Math.atan2(hit[1]-pivot[1],hit[0]-pivot[0])+Math.atan2(31,326))/2+Math.PI/2
  at(...pivot,theta)
  box(-135,-21,270,42,metal(-21,42),ink,4,16)
  box(-129,-28,258,21,tone(-129,0,129,0,'#867fc1',ivory,'#378495',ivory),'#42233b',3,10)
  if(p.tool)path([[-115,-29],[115,-29]],ivory,5)
  c.restore()
  screw(...pivot,25)
  glow(...pivot,76,'#ffee8fbb')
  if(Math.abs(tilt-1)<.05)beam([510,611],[386,485],18,'#ff8767')
}

// Both the model and the full-sized stonework use these same hinge and track positions.
function geometry(g){
  const p=g.p
  return [0,1].map(i=>{
    const d=sign(i),active=move?.i===i,f=progress(g,move)
    const fold=active&&move.hinge?lerp(move.from,+p.fold[i],f):+p.fold[i]
    const aim=active&&!move.hinge?lerp(move.from,p.aim[i],f):p.aim[i]
    const a=tau*fold/4,cos=Math.cos(a),sin=Math.sin(a)
    const pivot=[836+d*252,p.side?427:483]
    const base=[pivot[0]+d*(443*cos+157*sin),pivot[1]+(p.side?226:146)*sin]
    const m=offset(i,aim,fold)
    // One stop past a corner is hidden in projection from the brass eyepiece.
    const over=Math.max(0,m),under=Math.max(0,-m)
    const end=between(pivot,base,under*.121)
    end[0]+=d*over*(p.side?13:0)
    end[1]-=p.side?Math.min(1,over)*30+over*16:Math.max(0,over-1)*23
    const track=[836+d*(554+80*sin),682-71*sin]
    const slide=[76-43*sin,-d*57*sin]
    const mirror=between(track,[track[0]+slide[0],track[1]+slide[1]],(aim-3.5)/2.5)
    const shore=[836+d*254,130],tower=[836+d*443,261]
    const realEnd=between([836+d*(152-m*28),260],between(shore,tower,-m*.14),fold)
    const missing=!p.fold[i]&&!flat(p)
    const span=missing?[pivot[0]-d*82,pivot[1]]:pivot
    const joint=missing?[shore[0]-d*62,shore[1]]:shore
    return {i,d,fold,pivot,span,base,end,track,slide,mirror,shore,joint,tower,realEnd,angle:(aim-3.5)*.164}
  })
}
function course(g,edges){
  const p=g.p
  const [a,b]=p.reverse?[edges[1],edges[0]]:edges
  return [a.base,a.end,b.span,between(b.base,b.span,39/Math.abs(b.span[0]-b.base[0]))]
}
function lightEdge(a,b){
  path([a,b],'#28192d',27)
  path([a,b],'#10304a',22)
  path([a,b],'#277a9b',13)
  path([a,b],blue,7)
  path([a,b],ivory,2)
}
function masonry(g,a,b,h,lit){
  const [x,y]=a,[u,v]=b
  const face='M'+x+' '+y+'L'+u+' '+v+'v'+h+'L'+x+' '+(y+h)+'Z'
  shape(face,tone(x,y,x,y+h,lit?'#d88743':'#77515b',lit?'#793a2e':'#463044'),ink,3)
  texture(g,face,Math.min(x,u)-5,Math.min(y,v)-5,Math.abs(x-u)+11,Math.abs(y-v)+h+15,.25)
  const n=Math.ceil(Math.hypot(u-x,v-y)/Math.min(89,h)*.97)
  const rows=Math.max(3,Math.round(h/46))
  for(let i=0;i<rows;i++){
    const y0=h*i/rows
    path([[x,y+y0],[u,v+y0]],'#35162785',2)
    for(let j=1;j<n;j++){
      const [xx,yy]=between(a,b,(j-(i%2)*.48)/n)
      path([[xx,yy+y0],[xx,yy+y0+h/rows]],'#3214256b',2)
    }
  }
  path([a,b],ink,29)
  path([a,b],lit?'#ffc66b':'#c48154',23)
  path([[x,y-6],[u,v-6]],lit?ivory:'#e9ac7a',7)
}
function mirror(x,y,a,scale,focus){
  at(x,y,a,scale)
  if(focus)glow(0,0,110,'#ffee7590')
  box(-50,-31,100,62,metal(-31,64),focus?ivory:ink,4,10)
  box(-41,-24,82,48,tone(-48,20,40,-20,'#445177','#c8ffe6','#90bfcd','#604274'),ink,3,5)
  shape('M-39 21L-8 -23H6L-23 21ZM-2 22L25 -23H32L7 22Z','#fefff7af')
  screw(-46,1,5);screw(46,1,5)
  c.restore()
}
function woodenSun(g,x,y,z,fault){
  at(x,y,fault*-.21,z)
  glow(0,-57,121,'#ffbc4199')
  g.image('meridian',-71,-125,142,142)
  box(-218,1,436,45,metal(0,47),ink,4,9)
  for(let i=0;i<8;i++)screw(-193+i*55,23,6)
  c.restore()
}
function outside(g,edges,fault){
  g.image('indigo',0,-365,1672,837)
  box(0,0,1672,331,tone(0,0,0,331,'#141332a0','#321d373a','#29182e76'))
  const p=g.p
  const [a,b]=edges
  masonry(g,a.shore,b.shore,46,p.fold.some(Boolean))
  if(!flat(p))lightEdge(a.joint,b.joint)
  if(flat(p)){
    if(flight?.state==='holding'||p.test==='holding'||fault){
      const wake=flight?.state==='holding'?progress(g,flight):1
      const x=424+229*wake+fault*130
      for(let j=0;j<3;j++)shape('M'+(x-j*34)+' 212q67 45 0 82',null,'#d1ffffc2',4-j)
    }
    woodenSun(g,836,263,.7,fault)
    at(836,263,-fault*.21)
    lightEdge([-152,0],[152,0])
    c.restore()
  }
  for(const e of edges){
    masonry(g,e.shore,e.tower,51,e.fold)
    lightEdge(e.tower,e.realEnd)
    const m=[836+e.d*644,174]
    path([[m[0],m[1]],[m[0],320]],ink,17)
    path([[m[0],m[1]],[m[0],320]],brass,10)
    if(p.tool==='m'+e.i)glow(m[0],249,112,'#fed8667c')
    for(let j=0;j<3;j++)screw(m[0],237+27*j,9,e.angle*3)
    beam(m,e.realEnd,23)
    mirror(...m,e.angle,.77,p.tool==='m'+e.i)
    lighthouse(g,e.tower[0]+e.d*24,e.tower[1],.51,!!e.i)
    if(e.fold)glow(...e.shore,63,'#ffde773f')
  }
  for(const d of [-1,1]){
    at(836,0,0,1,d)
    shape('M-8 -38Q739 -72 763 172V326H849V-52Z','#582b26',ink,6)
    shape('M-4 -38Q739 -72 763 172V326',null,brass,9)
    c.restore()
  }
  box(-12,301,1696,37,metal(301,37),ink,4)
  for(let k=0;k<21;k++)screw(36+80*k,318,7,k)
}
function table(g,edges){
  const p=g.p
  g.crop('booth',41,506,1589,328,0,332,1672,623)
  const surface='M97 342H1575L1729 824H-56Z'
  shape(surface,tone(0,350,0,814,'#3c2236','#165169','#172938'),ink,16)
  c.save()
  c.clip(new Path2D(surface));c.globalAlpha=.35
  g.crop('indigo',748,559,1010,319,-88,332,1848,504)
  c.restore()
  at(836,639)
  c.scale(1,.5)
  for(let i=0;i<16;i++){
    at(0,0,i*tau/16,i%2?.53:1)
    shape('M0 -282L28 -71L0 0L-28 -71Z','#ffce6b21','#ffd17342',2)
    shape('M0 -282V0L-28 -71Z','#ffc97230')
    c.restore()
  }
  for(const r of [81,92,204,217])oval(0,0,r,r,null,'#ffd87842',3)
  c.restore()
  shape(surface,null,brass,9)
  shape('M106 353H1565L1705 808H-33Z',null,gold,2)
  for(let j=0;j<60;j++){
    const x=128+(j*337)%1420,y=366+(j*129)%404
    shape('M'+x+' '+y+'q13 7 26 0q13 6 26 0',null,'#ebcb9638',2)
  }
  for(const e of edges){
    const x=836+e.d*644
    const [mx,my]=e.mirror
    path([[mx,my],[x,744],[x,954]],ink,23)
    path([[mx,my],[x,744],[x,954]],brass,15)
    path([[mx,my],[x,744],[x,954]],gold,4)
    if(p.tool==='m'+e.i)glow(x,742,117,'#fcee8866')
    for(let j=0;j<4;j++)screw(x,737+j*38,11,e.angle*3)
    if(p.back){
      at(...e.pivot,0,1,e.d)
      const d='M441 0Q377 188 157 226'
      shape(d,null,'#2a1824',8);shape(d,null,'#ddb45e',3)
      for(let j=0;j<=10;j++){
        const t=j/10,x=lerp(lerp(441,377,t),lerp(377,157,t),t),y=lerp(188*t,lerp(188,226,t),t)
        path([[x-7,y-4],[x+7,y+4]],gold,2)
      }
      c.restore()
    }
  }
}
function hinge(e,focus){
  at(...e.pivot,0,1,e.d)
  if(focus)glow(0,36,122,'#ffe767b3')
  for(const d of [-1,1]){
    at(0,0,d===1?e.fold*.71:0,1,d)
    box(2,24,61,47,metal(24,47),focus?ivory:ink,3,6)
    screw(43,47,8)
    c.restore()
  }
  box(-13,17,26,65,tone(-13,0,13,0,'#753615','#ffc75c','#56231c'),ink,3,6)
  for(let k=0;k<4;k++)path([[-12,25+k*15],[12,25+k*15]],ink,2)
  c.restore()
}
function rig(g,e){
  const [x,y]=e.track,[dx,dy]=e.slide
  const u=[x-2*dx,y-2*dy],v=[x+2*dx,y+2*dy]
  const a=g.p.tool==='m'+e.i||(!g.p.tool&&!g.p.back&&g.keys.has('shift'))
  path([u,v],ink,47)
  path([u,v],a?gold:'#b37831',39)
  path([u,v],'#55352c',30)
  path([u,v],'#241725',20)
  for(let j=0;j<8;j++){
    const [xx,yy]=between(u,v,.15+j*.1)
    path([[xx-3,yy-16],[xx+3,yy+16]],'#ffe090c7',3)
  }
  screw(...u,12);screw(...v,12)
  beam(e.mirror,e.end,20)
  mirror(...e.mirror,e.angle,1.17,a)
}
function miniature(g,edges,fault){
  const p=g.p
  const [a,b]=edges
  if(!flat(p)){
    masonry(g,a.pivot,b.pivot,88,true)
    lightEdge(a.span,b.span)
  }else{
    const y=a.pivot[1]
    const drift=g.s.reduced?0:Math.sin(g.t)*3
    at(836,y+drift,-.21*fault)
    woodenSun(g,0,0,1.15,0)
    lightEdge([-252,0],[252,0])
    c.restore()
  }
  for(const e of edges){
    masonry(g,e.pivot,e.base,88,e.fold)
    if(p.back||e.fold)hinge(e,p.tool==='h'+e.i||(p.back&&!p.tool&&g.keys.has('shift')))
    lightEdge(e.base,e.end)
    if(!joined(p,e.i)&&(p.side||miss(p,e.i)!==1))oval(...e.end,10,7,'#e4ffff','#226479',2)
    if(joined(p,e.i)||(!p.side&&miss(p,e.i)===1))glow(...e.pivot,35,'#c2ffff6a')
    const [x,y]=e.base
    at(x,y,0,1,e.d)
    const d='M0 -106H75V51H0Z'
    shape(d,'#e3934e',ink,4);texture(g,d,0,-106,75,162)
    box(11,-81,44,79,'#491936',brass,4,15)
    box(17,-73,32,68,e.i?'#ffe378':'#99eaea','#422035',3,12)
    shape('M-12 -105L36 -144L91 -105Z','#b73834',ink,3)
    path([[32,-72],[32,-6]],'#601d29',4)
    path([[15,-38],[50,-38]],'#601d29',4)
    if(e.i)glow(35,-46,70,'#ffdb6273')
    c.restore()
  }
  for(const e of edges)rig(g,e)
}
function bird(x,y,d,angle,wheels){
  at(x,y,angle,1,d)
  for(const j of [-1,1]){
    oval(23*j,-12,12,12,brass,ink,3)
    screw(23*j,-12,9,wheels)
  }
  box(-44,-30,88,11,'#c65c20',ink,4,4)
  const body='M-54 -68Q-23 -60 8 -64Q11 -105 39 -92Q56 -88 50 -63L27 -55Q26 -20 -19 -31Q-39 -40 -54 -68Z'
  shape(body,tone(0,-90,0,-26,ivory,'#fff2c6','#ce9457'),ink,4)
  shape('M-13 -37Q-37 -47 -46 -60Q-13 -64 10 -52L-13 -37Z','#578290',ink,3)
  path([[-29,-57],[-12,-51]],'#ccc78f',3)
  oval(34,-78,5,5,ink);oval(36,-80,2,2,ivory)
  shape('M47 -74L74 -65L48 -63Z','#ffa625',ink,3)
  c.restore()
}
function net(y){
  const d='M592 '+y+'q250 138 488 0l-74 125q-184 100 -338 0Z'
  shape(d,'#4c272662','#e3ad61',5)
  c.save();c.clip(new Path2D(d))
  for(let i=-3;i<=21;i++){
    const x=540+i*29
    path([[x,y],[x+168,y+201]],'#ffcc80ac',3)
    path([[x,y],[x-168,y+201]],'#ffd795ac',3)
  }
  c.restore()
  for(const x of [592,1080])screw(x,y,10)
}
function gull(g,fault,edges){
  const p=g.p,route=course(g,edges)
  if(rewind&&progress(g,rewind)>=1)rewind=null
  const state=flight?.state||rewind?.state||p.test
  const t=rewind?1-progress(g,rewind):progress(g,flight)
  const distance=({short:1,corner:1,long:2,holding:1.5,fall:1.5,crossed:3})[state]||0
  const s=state==='fall'&&rewind?Math.min(1.5,2.6*t):state==='fall'?1.5:distance*t
  const k=Math.min(2,Math.floor(s))
  const dir=p.reverse?-1:1
  const [x,y]=between(route[k],route[k+1],s-k)
  const [dx,dy]=route[k+1].map((v,i)=>v-route[k][i])
  const slope=Math.atan2(dir*dy,dir*dx)
  const angle=p.test&&t===1&&!g.s.reduced&&['short','long','corner'].includes(state)?.083*Math.sin(g.t*5):0
  const drop=state==='fall'?fault*fault*201:0
  const tip=[x,y+drop]
  if((p.test||rewind)&&!['crossed','holding'].includes(p.test)){
    const cord=route.slice(0,k+1).map(([a,b])=>[a,b+6])
    path([...cord,tip],'#f8d899bd',2)
  }
  if(p.tool==='gull'||(!p.tool&&!p.test&&g.keys.has('shift')))glow(x,y-53,116,'#ffef897d')
  bird(x,y+drop,dir,slope+angle+fault*.72,s*14)
}
function fishingBoat(g,y){
  const bob=g.s.reduced?0:Math.sin(g.t*1.43)*3
  at(836,y+bob)
  oval(0,4,163,21,'#16152c83')
  path([[-118,-12],[-225,-110]],'#edc693',3)
  path([[-5,-11],[-5,-211]],ink,11)
  path([[-5,-11],[-5,-211]],brass,5)
  path([[-100,-31],[-5,-182],[113,-23]],ivory,2)
  shape('M-5 -207L65 -187L-5 -174Z','#e94b3d',ink,3)
  box(-77,-73,109,55,'#ffcb79',ink,5)
  for(let j=0;j<3;j++)box(-68+j*31,-63,24,19,'#29526a',ivory,2)
  box(-89,-81,134,9,brass,ink,3)
  shape('M-163 -48Q0 -12 160 -58L102 -1Q0 15 -96 2Z','#751f28',ink,5)
  shape('M-131 -35Q0 -8 132 -42L110 -19Q0 3 -111 -16Z','#118e8d',gold,3)
  for(let j=-1;j<=1;j++)screw(j*57,-24-j*j*5,7)
  c.restore()
}
function harbour(g){
  const p=g.p
  if(p.edge){walk(g,true);return}
  const edges=geometry(g)
  const fault=flight?.state==='fall'?progress(g,flight):rewind?.state==='fall'?Math.max(0,1-2.3*progress(g,rewind)):p.test==='fall'?1:0
  outside(g,edges,fault)
  table(g,edges)
  if(flat(p)&&!p.back)net(edges[0].pivot[1]+64)
  miniature(g,edges,fault)
  gull(g,fault,edges)
  if(!flat(p)||p.back){
    const docked=both(p)?1:0
    const wasDocked=move?.hinge&&p.fold[1-move.i]?move.from:docked
    const t=lerp(wasDocked,docked,progress(g,move))
    const drift=1-t*t*(3-2*t)
    at(836+193*drift,(p.side?593:647)+130*drift,.15*drift,.8)
    c.translate(-836,0)
    fishingBoat(g,0)
    c.restore()
  }
  if(!p.side){
    for(const side of [-1,1]){
      at(836,0,0,1,side)
      const d='M457 310Q849 379 825 548Q833 741 420 819H878V310Z'
      shape(d,'#21132f8a',brass,7)
      c.restore()
    }
  }
  if(flight&&progress(g,flight)>=1&&!g.busy){
    stop(g)
    g.refresh();g.save()
  }
}
function lina(g,x,y,h){
  at(x,y,0,h/1010,-1)
  g.crop('players',1004,0,532,1018,-248,-1009,532,1018)
  c.restore()
}
function walk(g,edge=false){
  const p=g.p,f=progress(g,step)
  if(!edge&&step&&f===1){step=null;g.refresh()}
  if(!edge&&p.leg===3&&(f>=1||p.laugh||g.current===1306||g.current===1307)){tube(g);return}
  g.cover('indigo')
  box(0,0,1672,941,'#361c4042')
  const feet=[[159,684],[504,452],[1168,452],[1513,684]]
  headland(g,1471,575,1.38)
  lighthouse(g,1471,575,1.38)
  glow(1463,146,153,'#fbda6b55')
  if(edge){
    feet[0]=[55,628];feet[1]=[545,628];feet[2]=[1127,628];feet[3]=[1617,628]
    woodenSun(g,836,651,1.05,g.s.reduced?0:Math.sin(g.t)*.15)
  }
  for(let i=0;i<3;i++){
    if(edge&&i===1)continue
    const a=feet[i],b=feet[i+1]
    masonry(g,a,b,424,true)
    lightEdge(a,b)
    for(let j=0;j<=7;j++){
      const [x,y]=between(a,b,j/7)
      path([[x,y+14],[x,y+75]],'#713b29',9)
      path([[x-2,y+14],[x-2,y+75]],gold,3)
    }
    path([[a[0],a[1]+71],[b[0],b[1]+71]],ink,10)
    path([[a[0],a[1]+69],[b[0],b[1]+69]],brass,6)
  }
  if(edge){
    g.nina(451,628,332)
    return
  }
  const k=p.leg
  const [x,y]=k?between(feet[k-1],feet[k],f):feet[0]
  const steps=[0,2,3,5]
  const u=k?lerp(steps[k-1],steps[k],f):0
  for(let j=0;j<=5;j++){
    box(1424+j*23,574+j*22,89,33,metal(560+j*22,46),ink,3)
  }
  path([[1406,487],[1525,603]],ink,10)
  path([[1406,487],[1525,603]],gold,5)
  for(let j=0;j<4;j++)path([[1406+j*39,488+j*38],[1406+j*39,586+j*38]],brass,6)
  g.lina(1475+23*u,574+22*u,224,u?1:-1,u,[23,22])
  g.nina(x,y,141+(y-452)*.21,1,f<1)
  if(f<1)g.sound.step(true)
}
function tube(g){
  const p=g.p,f=progress(g,step)
  const laugh=p.laugh?Math.sin(f*Math.PI):0
  g.cover('afterglow')
  box(0,0,1672,941,tone(0,0,0,941,'#371438ac','#5b2a2f3b','#381432c6'))
  for(const d of [-1,1]){
    at(836,0,0,1,d)
    g.image('calce',619,0,445,947)
    box(596,0,43,942,metal(0,682),ink,5)
    c.restore()
  }
  glow(836,382,512,'#ffe69c9b')
  const retreat=p.laugh?188*f:0
  at(612-retreat,388,-.08,2)
  g.crop('nina',976,0,360,484,-295,-105,360,484)
  c.restore()
  c.save();c.beginPath();c.rect(846,0,840,941);c.clip()
  at(1030+24*laugh-(p.laugh?28*f:0),251-18*laugh,.08-(.19*laugh),1.66,-1)
  g.crop('players',1004,0,532,1018,-241,-158,532,1018)
  c.restore();c.restore()
  box(823,0,26,941,'#341b33aa')
  box(832,0,6,941,'#f7fcdfb8')
  shape('M281 -12L827 732V639L424 -12ZM852 -4L1324 741H1413L994 -4Z','#e7fdff19')
  for(const d of [-1,1]){
    at(836,370,0,1,d)
    const stem=d<0?'M13 580V91Q13 10 82 10H146':'M13 580V91Q13 10 82 10H205Q270 10 270 -49'
    for(const [w,col] of [[50,ink],[43,'#b86822'],[30,'#83342a'],[19,brass],[7,gold]])shape(stem,null,col,w)
    if(d>0){c.translate(260,94);c.rotate(-Math.PI/2)}
    shape('M130 -10L204 -58V79L130 32Z',metal(-58,137),ink,4)
    oval(204,10,24,68,ink,gold,6)
    oval(204,10,17,53,'#591d29')
    c.restore()
  }
  if(p.laugh&&g.current!==1309){
    for(let i=0;i<3;i++){
      at(921,270,2.73+i*.35)
      path([[83,0],[113,0]],ivory,6)
      c.restore()
    }
  }
}
function click(g,x,y){
  const p=g.p
  if(p.place==='signal'){
    if(p.tool){
      if(Math.hypot(x-836,y-244)<105)use(g,'f')
      else tilt(g,x<522+146*(p.tilt-1)?-1:1)
    }else if(p.away&&y>562&&(x<325||x>1347))use(g,'f')
    else take(g,'signal')
    return
  }
  if(p.place!=='table'||p.test){use(g,'f');return}
  if(p.tool==='gull'){use(g,x>836?'r':'f');return}
  const i=x>836?1:0
  const edges=geometry(g),e=edges[i]
  const near=point=>Math.hypot(x-point[0],y-point[1])
  if(p.tool){
    const held=edges[+p.tool[1]]
    if(p.tool[0]==='h')operate(g,y<held.pivot[1]+100?1:-1)
    else if(near(held.mirror)<50)take(g,'')
    else operate(g,x<held.mirror[0]?-1:1)
  }else if(near(e.mirror)<110||y<250&&Math.abs(x-(836+e.d*644))<100)take(g,'m'+i)
  else if(near(e.pivot)<115){
    if(!p.back)around(g)
    else take(g,'h'+i)
  }else if(y<301&&flat(p))edge(g)
  else if(near(e.base)<140)launch(g,!!i)
  else if(p.back){p.back=false;p.side=true}
  else if(y>662)around(g)
  else sidelong(g)
}
function draw(g){
  c.lineJoin=c.lineCap='round'
  box(0,0,1672,941,'#241a32')
  switch(g.p.place){
    case 'lantern':case 'signal':signal(g);break
    case 'table':harbour(g);break
    case 'walk':walk(g);break
    default:glimpse(g)
  }
  box(0,714,1672,227,tone(0,714,0,941,'#160f2500','#160f258d'))
}
window.Sunset.scenes.gallery={
  title:'Signal gallery',mode:'nocturne',enter,draw,actions,click,key,recovery,drag:scroll,
  unsafe:g=>!!g.p.tool||!!g.p.test||g.p.place==='walk'
}
})()
