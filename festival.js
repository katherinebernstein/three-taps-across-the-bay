;(()=>{
'use strict'
const {scenes}=window.Sunset

// The two notebooks stay independent across crossings, while the player's settings travel with them.
function preferences({subtitles,captions,voices,large,reduced}){
  return {subtitles,captions,voices,large,reduced}
}
window.Sunset.visits={
  cross(s){
    if(s.festivalSave)return
    const {finishedStory,...visit}=s
    s.festivalSave=structuredClone({...visit,below:false,inside:false})
  },
  revisit(s){
    const {festivalSave,...finishedStory}=structuredClone(s)
    return {...festivalSave,...preferences(s),revision:s.revision,finishedStory}
  },
  ending({finishedStory,festivalSave,...visit}){
    return {...finishedStory,...preferences(visit),festivalSave:festivalSave||visit}
  }
}
const ink='#233554',sky='#88effa',gold='#f7bd47',cream='#fff1c0',red='#b83425'
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t
const ease=v=>clamp(v)**2*(3-2*clamp(v))
const leave=['esc',641]
const go=(g,name='piazza')=>{g.mainGoal();g.go(name)}
const bell=(g,n=1)=>{for(let i=0;i<n;i++)g.sound.note(6,i*.27)}
const trace=(g,id)=>g.s.below||g.s.traced.includes(id)?[]:[['t',805,()=>g.trace(id)]]
const look=(g,action)=>g.say([action])
const stage=(g,pos)=>{g.p.pos=pos;g.sound.step(true)}
const hit=(g,x,y,items)=>{
  for(const [a,b,w,h,n] of items)if(x>=a&&x<a+w&&y>=b&&y<b+h){
    const action=scenes[g.s.scene].actions(g).find(row=>row[1]===n)
    if(action){action[2]();return}
  }
}
function paint(g){
  const c=g.c
  c.lineJoin=c.lineCap='round'
  function draw(color,edge,w=2){
    if(color){c.fillStyle=color;c.fill()}
    if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}
  }
  function rect(color,x,y,w,h,r=0,edge,lw){
    c.beginPath();c.roundRect(x,y,w,h,r);draw(color,edge,lw)
  }
  function dot(color,x,y,r,h=r,edge,lw){
    c.beginPath();c.ellipse(x,y,r,h,0,0,2*Math.PI);draw(color,edge,lw)
  }
  function path(...v){
    c.beginPath();c.moveTo(v[0],v[1])
    for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1])
  }
  function line(color,w,...v){path(...v);draw(null,color,w)}
  function poly(color,...v){path(...v);c.closePath();draw(color)}
  function seam(...v){
    line(ink,10,...v)
    c.setLineDash([6,7]);line(sky,3,...v);c.setLineDash([])
  }
  function light(y,h,...colors){
    const grad=c.createLinearGradient(0,y,0,y+h)
    colors.forEach((col,i)=>grad.addColorStop(i/(colors.length-1),col))
    return grad
  }
  function text(words,x,y,size,color=cream){
    c.fillStyle=color;c.font='bold '+size+'px Georgia';c.textAlign='center';c.fillText(words,x,y)
  }
  function pin(x,y,r=7){
    dot(gold,x,y,r,r,'#652e1e',3)
    dot(cream,x-r*.2,y-r*.35,r*.4)
  }
  function ring(x,y){
    dot(null,x,y,14,16,'#6e3326',9)
    dot(null,x,y,14,16,gold,5)
    line(cream,2,x-8,y-13,x-12,y-9)
  }
  function woman(x,y,h,blue,dir=1){
    const offset=g.s.reduced?0:Math.sin(g.t*2+x)*h*.009
    dot('#39152b4d',x,y,h*.23,h*.04)
    c.save()
    c.translate(x+offset,y);c.scale(dir,1)
    g.crop('players',blue?0:512,0,blue?512:478,1015,-.25*h,-h,(blue?.504:.47)*h,h)
    c.restore()
  }
  function stone(x,y,w){
    poly('#4923384a',x,y,x+w,y,x+w-53,y+51,x+15,y+51)
    rect(light(y,22,'#ffebb2','#e2a365','#9b553e'),x,y,w,24,3,'#8e4e3c')
    for(let i=x+55;i<x+w;i+=61)line('#ac7046',2,i,y+3,i-2,y+20)
    line(cream,4,x+2,y+2,x+w-2,y+2)
  }
  function ladder(x,y,h,w,shade=false){
    for(const i of [-1,1]){
      const a=x+i*w*.55,b=x+i*w*.43
      line(shade?ink:'#653521',15,a,y,b,y-h)
      if(!shade)line('#de9642',8,a,y,b,y-h)
    }
    const steps=Math.round(h/31)
    for(let i=0;i<=steps;i++){
      const a=(.55-i/steps*.12)*w,b=y-h*i/steps
      if(shade)seam(x-a,b,x+a,b)
      else{line('#67351d',11,x-a,b,x+a,b);line('#f6be66',5,x-a,b-3,x+a,b-3)}
    }
  }
  function tree(x,y,w,h){
    g.crop('orchard',0,0,839,544,x,y,w,h)
  }
  function hand(x,y,angle=0){
    c.save();c.translate(x,y);c.rotate(angle)
    dot(ink,0,0,11,16)
    for(let i=0;i<4;i++)line(ink,5,-8+i*5,-7,i*7-10,-28+Math.abs(1-i)*4)
    line(ink,6,7,3,21,-6)
    c.restore()
  }
  return {c,rect,dot,line,seam,poly,light,text,pin,ring,woman,stone,ladder,tree,hand}
}
// The car passes under the lintel before rising to the upper stop.
function carriage(at){
  const r=clamp(at-1)
  return [508+394*clamp(at)+318*r,607-137*clamp(at)-35*r-101*ease((r-.62)/.38)]
}
function ride(g,at){
  const p=g.p
  p.from=p.at;p.at=at;p.trip=g.s.reduced?1:0;p.rack=false
  if(at===0)p.sheet=true
  bell(g,at>p.from?2:1)
}
function railActions(g){
  const {p,s}=g,place=x=>stage(g,x),exit=[...leave,()=>go(g)]
  const street=()=>{place('street');g.goal(628,1710)}
  if(s.train){
    if(p.trip<1)return []
    if(p.pos==='riding')return [['f',710,()=>place(p.at?'platform':'street')]]
    const travel=at=>{ride(g,at);place('riding')}
    if(p.pos==='platform')return [['f',707,()=>go(g,'lookout')],['1',709,()=>travel(0)],...trace(g,'train')]
    return [['f',708,()=>travel(2)],exit]
  }
  switch(p.pos){
    case 'street':
      if(!p.talked)return [['f',619,()=>{
        g.say([620],()=>{
          bell(g);p.nudge=g.t
          g.say([622,623,624,625,627],()=>{p.talked=true;g.goal(628,1710)})
        })
      }],['1',629,()=>look(g,631)],['2',617,()=>look(g,618)],exit]
      return [['f',634,()=>place('steps')],
        ['1',632,()=>p.at===0?look(g,637):ride(g,0)],
        ['2',645,()=>{if(p.at===0)ride(g,1);else{bell(g,2);look(g,631)}}],
        ['3',629,()=>look(g,631)],exit]
    case 'steps':return p.at===0?[['f',635,()=>place('board')],['esc','Back down the steps',street]]:
      [['1',632,()=>ride(g,0)],['2',645,()=>{bell(g,2);look(g,631)}],['esc','Back down the steps',street]]
    case 'board':return [['1',632,()=>{bell(g);g.say([2006])}],['2',645,()=>{
      ride(g,1);place('stop');g.goal(628,1714);g.note(1608)
      if(!p.greeted)g.say([646,647,649],()=>{p.greeted=true})
    }],['esc','Back to the steps',()=>place('steps')]]
    case 'stop':return [['f',651,()=>{place('balcony');p.sheet=true}],
      ['1',652,()=>{ride(g,2);place('top');look(g,655)}],
      ['esc',653,()=>{ride(g,0);street()}]]
    case 'top':return [['f',656,()=>{ride(g,1);place('stop')}],['esc',653,()=>{ride(g,0);street()}]]
    case 'tin':return [['f',662,()=>place('balcony')]]
    case 'cleat':return [['arrowleft','Draw the sheet aside',()=>p.sheet=false],
      ['arrowright','Pull it across',()=>p.sheet=true],['f','Tie off',()=>place('balcony')]]
    case 'ring':return [['arrowup','Raise the rack',()=>p.rack=true],['arrowdown','Fold it flat',()=>p.rack=false],['f','Let go',()=>place('balcony')]]
    case 'balcony':{
      const send=()=>{
        if(p.rack){bell(g,2);p.bump=g.s.reduced?0:1;g.say([677,680,681,682])}
        else{ride(g,2);look(g,677)}
      }
      return [
        ['f',668,()=>place('cleat')],
        ...(!p.sheet?[['1',674,()=>place('ring')]]:[]),
        ['2',p.at===1?676:664,()=>p.at===1?send():ride(g,1)],
        ...(p.at===1?[['3',658,()=>{place('tin');g.say([660,661])}]]:p.sheet?[['3',685,()=>place('sheet')]]:[]),
        ['esc',653,()=>{ride(g,0);street()}]
      ]
    }
    case 'sheet':return [...(p.rack?[['f',686,()=>place('rack')]]:[]),['esc',688,()=>place('balcony')]]
    case 'rack':return [['f',694,()=>place('platform')],['esc',688,()=>place('balcony')]]
    case 'platform':return [
      ...(!p.catchUp?[['f',695,()=>{p.catchUp=true;g.sound.note(4)}]]:[]),
      [p.catchUp?'f':'1',696,()=>{
        if(!p.catchUp){p.jump=g.t;look(g,698);return}
        p.fixed=true;ride(g,0)
        g.say([700,701,702,703],()=>{
          s.train=true;ride(g,2);g.note(1609);g.mainGoal();g.trace('train')
        })
      }]
    ]
  }
}
function railway(g){
  const {p,s}=g,{c,line,text,poly,dot,rect,light,pin,ring,seam,tree,hand,ladder,woman,stone}=paint(g)
  const t=s.reduced?0:g.t
  const moving=p.trip<1
  p.trip=s.reduced?1:clamp((p.trip??1)+g.dt*.8)
  if(s.train&&moving&&p.trip===1)g.refresh()
  const at=mix(p.from??p.at,p.at,ease(p.trip))+(p.bump?Math.sin(p.bump*Math.PI)*.18:0)+(!s.reduced&&g.t-p.nudge<1?.04*Math.sin((g.t-p.nudge)*Math.PI):0)
  p.bump=Math.max(0,(p.bump||0)-g.dt)
  const [x,y]=carriage(at),cx=575+at*389,cy=696-at*114
  p.cloth=s.reduced?+p.sheet:mix(p.cloth??1,+p.sheet,1-Math.exp(-g.dt*9))
  p.lift=s.reduced?+p.rack:mix(p.lift??0,+p.rack,1-Math.exp(-g.dt*10))
  const rack=p.lift
  g.cover(s.procession?'peachsky':'marina')
  g.image('headland',-17,7,373,779)
  g.image('calce',317,90,1360,651)
  g.image('pavers',0,728,1672,350)
  g.crop('station',1347,0,325,750,1463,0,306,739)
  line('#78392b',8,322,94,1460,94)
  line('#ffe39f',4,322,100,1462,100)
  g.crop('station',0,0,444,219,0,0,444,219)
  poly(light(140,560,'#f0c68f','#fff3cc','#f5d1a1'),310,140,1463,140,1463,539,310,704)
  c.save();c.clip();c.globalAlpha=.13;g.image('calce',300,100,1164,635);c.restore()
  for(let i=0;i<19;i++)line('#6d392311',1,324+i*64,143,324+i*64,698-10*i)
  line('#73392a',8,306,139,1463,139)
  for(let i=0;i<19;i++){
    const a=339+60*i
    poly([red,'#205952',gold][i%3],a-21,140,a+21,140,a,169+i%3*4)
  }
  line('#5d3929',2,286,210,1360,305)
  for(let i=0;i<4;i++){
    const u=342+(t*30+238*i)%946,v=240+(u-286)*.089
    line('#89512f',1,u,v-30,u,v+5)
    c.save();c.globalAlpha=.36
    if(i===2)rect(ink,u-27,v+4,54,35,4,ink)
    else{dot(ink,u,v,11);dot(ink,u,v-6,18,3);poly(ink,u-14,v+12,u+14,v+12,u+23,v+61,u-23,v+61)}
    c.restore()
  }
  for(let i=0;i<9;i++)stone(213+i*23,735-16*i,65)
  stone(630,470,182)
  for(let i=0;i<5;i++)line(ink,4,640+i*34,470,640+i*34,438)
  line(ink,5,639,438,779,438)
  rect('#988067',649,447,44,23,4,cream)
  stone(1330,219,370)
  stone(950,373,135)
  poly('#7d4637',949,373,990,343,1113,343,1085,373)
  line(ink,11,1432,217,1432,171)
  line('#763f2a',10,1432,175,p.fixed?1479:1398,p.fixed?194:132)
  dot(red,p.fixed?1479:1398,p.fixed?194:132,14,14,cream)
  line(red,8,1418,184-(g.t-p.jump<.45?11:0),p.catchUp?1412:1449,p.catchUp?155:183)
  pin(1432,176)
  const baseX=x-74-7*rack,baseY=y+60*rack
  const endX=x+111+34*rack,endY=y-115*rack
  c.save();c.globalAlpha=.84
  rect(ink,x-110,y-90,220,92,4)
  for(let i=-2;i<=2;i++)rect('#ffedc5',x+i*41-16,y-78,32,73,5)
  line(ink,11,x-115,y-92,x+115,y-92)
  seam(x-112,y,x+110,y)
  for(let k=0;k<=11;k++){
    const a=mix(baseX,endX,k/11),b=mix(baseY,endY,k/11)
    line(ink,8,a,b,a+8,b+18)
  }
  line(ink,4,baseX+8,baseY+18,endX+8,endY+18);seam(baseX,baseY,endX,endY)
  c.restore()
  line(ink,3,x+28,y-89,x+28,y-57)
  ring(x+28,y-48)
  if(!p.talked||g.current===627)hand(x+50,y-47+8*Math.sin(t*3),-1)
  if(at>.89&&!s.train){
    const rx=829+clamp(at-1)*29
    line('#7e4931',4,baseX,baseY,rx,431)
    ring(rx,445);pin(rx,429)
    if(p.pos==='stop')hand(rx+29,409+7*Math.sin(t*4),-1)
  }
  const cloth=p.cloth,left=mix(593,782,cloth),edge=782+367*cloth
  line('#6c3927',5,590,227,left+53,245)
  line('#663426',5,781,243,778,421)
  const hem=mix(372,465,cloth)
  poly('#fff3cd',left+32,362,left+118,365,left+103,hem-7,left+24,hem)
  c.save();c.clip()
  g.crop('props',281,161,170,143,left+24,359,94,106)
  c.restore()
  line('#e1be88',2,left+27,hem-8,left+103,hem-15)
  // Tuck the fabric between each pair of pegs behind the neighbouring fold.
  let fold=left
  const panels=[[50,mix(262,351,cloth)],[mix(453,351,cloth),mix(523,566,cloth),1-cloth],[mix(622,566,cloth),805]]
  for(const [a,b,tuck=0] of panels){
    const width=(b-a)*367/755
    g.crop('props',a,24,b-a,479,fold,229-9*tuck,width+.5,219-29*tuck)
    fold+=width
  }
  line('#6c3927',5,fold-38,245,1158,227)
  pin(590,227);pin(1158,227)
  if(cloth>.02){
    poly('#303963a8',782,468,edge,470-76*cloth,edge,507-76*cloth,782,511)
    seam(782,470,edge,470-76*cloth)
  }
  line('#7d462a',10,761,415,791,415);pin(777,415)
  for(const v of [0,19]){
    line(ink,14,363,779+v,1586,421+v)
    line(gold,4,362,774+v,1585,416+v)
  }
  for(let i=0;i<31;i++)line('#5d372b',8,366+i*40,778-i*11.7,375+i*40,805-i*11.7)
  c.save();c.translate(cx,cy);c.transform(1,-.293,0,1,0,0)
  for(const i of [-1,1]){dot(ink,i*83,12,17);pin(i*83,12)}
  rect(light(-119,119,'#e69535','#e34b22','#a32721'),-122,-121,244,124,4,'#632932',5)
  rect('#fbe3a8',-120,-115,240,69)
  for(let i=-2;i<=2;i++){
    const u=i*47
    rect(light(-111,69,'#143d5b','#4d9796','#f8d08b'),u-19,-111,38,61,8,'#5c3627')
    if(!i&&p.pos==='riding'){
      c.save();c.clip()
      c.transform(1,.293,0,1,0,0)
      g.nina(0,-17,88,p.at?1:-1)
      c.restore()
      rect('#72d3d41f',-19,-111,38,61,8,'#5c3627')
    }
    if(i)line('#f8d38f',3,u-17,-86,u+17,-86)
    line('#fffedf75',4,u-13,-63,u-1,-87)
    rect(null,u-19,-39,38,34,2,'#efae53')
    if(!i)g.image('meridian',-15,-37,30,30)
    else pin(u,-22,4)
  }
  line('#622924',14,-129,-122,129,-122);line(cream,7,-128,-125,128,-125)
  for(let i=0;i<=8;i++)line('#6e4029',9,-110+i*27,-128,-110+i*27,-136-i*rack*8)
  line(gold,6,-114,-136,110,-136-rack*64)
  c.restore()
  rect('#235251',42,234,344,62,8,cream,4)
  text(g.line(617),214,274,31)
  g.crop('porters',224,0,308,482,217,307,94,153)
  line('#b48737',5,258,449,258,545);ring(258,550)
  rect('#e8ac46',202,570,66,42,3,'#51261b')
  text('I · II',235,599,23,ink)
  ladder(154,751,108,75)
  g.crop('details',1123,266,612,440,11,545,121,95)
  rect(ink,143,324,54,42,6,gold);text(s.train?'1':'0',170,356,29)
  woman(151,650,182,true)
  if(p.pos==='riding')return
  const points={street:[329,757,177],steps:[390,607],board:[x-20,y],stop:[x-20,y],top:[x-20,y],
    balcony:[735,470],tin:[735,470],ring:[781,470],cleat:[751,470],sheet:[1105,403],rack:[1344,230],platform:[1371,219]}
  const [nx,ny,h=106]=points[p.pos]
  c.save()
  if(['board','stop','top','sheet','rack'].includes(p.pos))c.filter='brightness(.37) sepia(1) hue-rotate(165deg) saturate(2)'
  g.nina(nx,ny,h,p.pos==='street'&&!s.train?-1:1)
  c.restore()
  if(p.pos==='tin'){
    rect('#614b44',496,215,650,329,26,'#f1cf7d',7)
    rect('#ffeaba',525,233,593,174,15)
    rect(null,656,308,159,58,8,ink,4);line(ink,6,658,305,775,255)
    for(let i=0;i<5;i++)text('✦',815+i*36,269+18*(i%2),24,ink)
    text('II     I',925,354,38,ink);text('Mirella',810,475,32,gold)
  }
}
scenes.railway={
  title:'Lower station',
  enter(g){
    const {p,s}=g
    p.pos??='street';p.at??=.36;p.sheet??=true;p.rack??=false
    delete p.nudge;delete p.jump
    if(s.train&&g.from!=='railway'){p.pos=s.fromLookout?'platform':'street';p.at=s.fromLookout?2:0;p.trip=1}
    delete s.fromLookout
    if(!s.train&&p.talked)g.goal(628,['street','steps','board'].includes(p.pos)?1710:1714)
    else g.mainGoal()
  },
  actions:railActions,draw:railway,
  unsafe:g=>!['street','platform'].includes(g.p.pos)||(!g.s.train&&g.p.pos==='platform'),
  drag(g,dx,dy){
    if(g.p.pos==='cleat')g.p.sheet=dx>0
    if(g.p.pos==='ring')g.p.rack=dy<0
  },
  click(g,x,y){
    const {pos,at,sheet}=g.p
    const [a,b]=carriage(at)
    if(pos==='balcony'&&sheet&&x>803&&x<892&&y>=395&&y<470){look(g,672);return}
    if(pos==='cleat'){g.p.sheet=x>838;return}
    if(pos==='ring'){g.p.rack=y<420;return}
    hit(g,x,y,[
      [88,368,162,341,619],[196,550,85,87,629],[203,294,123,259,632],[202,299,129,245,639],
      [249,579,177,209,634],[42,218,345,76,617],[1300,100,241,115,y>=175?695:696],
      [647,427,65,58,658],[786,379,125,73,sheet?670:674],[sheet?726:593,209,sheet?438:226,238,668],[807,411,352,84,685],
      [1129,165,248,233,686],[1328,189,312,107,694],[1348,104,275,349,707],
      [596,302,219,208,651],[a-118,b-129,242,145,635],[a-118,b-129,242,145,645],
      [a-118,b-129,242,145,652],[a-118,b-129,242,145,656],[a-118,b-129,242,145,at===1?676:664],
      [375,337,1174,490,at===0?708:709],[342,312,1174,490,710]
    ])
  }
}
function lamp(p,dx,dz){
  p.aim=clamp(p.aim+dx,-2,6);p.depth=clamp(p.depth+dz,0,6)
}
function cinemaActions(g){
  const {s,p}=g,move=pos=>stage(g,pos)
  const exit=['esc',766,()=>{
    if(!p.ladderTalk&&s.train&&s.cinema){
      p.ladderTalk=true
      g.say([s.procession?2013:866,867],()=>go(g))
    }else go(g)
  }]
  const booth=()=>{move('booth');if(!s.cinema)g.goal(790)}
  const start=()=>{
    if(!p.film){p.flutter=g.t;look(g,792);return}
    p.time=0;move('showing');g.goal(null);g.music(null)
  }
  switch(p.pos){
    case 'showing':return []
    case 'gate':return [['f',744,()=>g.say([745],()=>{
      p.open=g.t
      g.say([747,s.procession?2012:749,750,751],()=>{
        move('seats');g.note(1610);g.goal(757,1718)
      })
    })],['1',742,()=>look(g,743)],exit]
    case 'seats':return s.booth?[['f','Up the booth stairs',booth],...(s.cinema?trace(g,'cinema'):[]),exit]:
      [['f',p.rocked?762:760,()=>{if(p.rocked)move('lamp');else{p.rocked=true;p.rock=g.t;look(g,761)}}],
        ['1',752,()=>look(g,753)],['2',754,()=>{p.drop=g.t;look(g,756)}],['3',770,()=>move('bench')],exit]
    case 'lamp':return [['arrowup','Closer',()=>lamp(p,0,1)],['arrowdown','Farther',()=>lamp(p,0,-1)],
      ['arrowleft','Aim left',()=>lamp(p,-1,0)],['arrowright','Aim right',()=>lamp(p,1,0)],['f','Park the lamp',()=>move('seats')]]
    case 'bench':return [['f',771,()=>{
      if(p.depth>4)return look(g,776)
      move('climb');p.climb=g.t
      if(p.depth<3)look(g,772)
      else if(Math.abs(p.aim-4)>1)look(g,774)
    }],['esc','Step down',()=>move('seats')]]
    case 'climb':return [...(p.depth>=3&&Math.abs(p.aim-4)<=1?[['f',777,()=>g.say([779,780],booth)]]:[]),
      ['esc','Climb down',()=>move('bench')]]
    case 'booth':return [
      ...(!p.film?[['f',786,()=>{p.film=true;g.say([787,788,789])}]]:[]),
      [p.film?'f':'1',s.cinema?801:790,start],['2',784,()=>look(g,785)],
      ...(!s.booth?[['3',783,()=>{s.booth=true;g.sound.note(4)}]]:[]),
      ...(s.cinema?trace(g,'cinema'):[]),
      ['esc',800,()=>{s.booth=true;move('seats');if(!p.ladderTalk&&s.train&&s.cinema)exit[2]()}]]
  }
}
function wedding(g){
  const {p,s}=g,{c,rect,dot,line,poly,text}=paint(g)
  if(!g.busy)p.time+=g.dt
  const t=p.time
  rect('#151828',0,0,1672,941)
  c.save()
  c.translate(246,107)
  rect('#efe1b8',0,0,1180,699,26);c.clip()
  if(t<1.4){
    rect(ink,20,20,1140,659,15)
    rect(null,35,35,1110,629,6,cream,3)
    text('✦',590,243,83);text(g.line(794),590,379,64);text('❦',590,520,64)
  }else{
    c.save();c.filter='grayscale(1) sepia(.55)';c.globalAlpha=.68;g.image('marina',0,0,1180,717);c.restore()
    const bob=s.reduced?0:Math.sin(t*5)*8
    poly(ink,22,424+bob,505,424+bob,462,529+bob,139,529+bob)
    line(cream,8,45,450+bob,475,450+bob)
    line(ink,13,151,112+bob,151,439+bob)
    poly(cream,165,137+bob,385,396+bob,165,396+bob)
    rect('#573e31',470,504,727,40,0,ink,5)
    for(let i=0;i<6;i++)rect(ink,500+i*124,540,29,177)
    const step=ease((t-1.55)/1.6),lift=ease((t-3.53)/.8),skirt=ease((t-3)/.45)
    const brideX=355+step*293,brideY=mix(421+bob,504,step)-Math.sin(step*Math.PI)*61
    c.save();c.translate(brideX,brideY)
    line(ink,21,-15,-86,-15,-7,4,-7);line(ink,21,15,-62,29,-15,42,-15)
    poly(cream,-36,-217,-162,-66,-55,-113,8,-210)
    poly(cream,-32,-189,26,-181,20,-136,82,-10-skirt*83,-77,-4-skirt*30,-26,-147)
    dot(ink,-12,-225,45);dot('#e5c294',5,-218,32);dot(ink,21,-223,4)
    dot(cream,-23,-255,17);dot(cream,-43,-235,12)
    line(ink,4,11,-204,18,-201,23,-206)
    line(cream,22,-22,-168,4,-102,45,-74-skirt*37)
    c.restore()
    c.save();c.translate(796-63*lift,373-140*lift);c.rotate(-lift*1.33)
    line(ink,39,0,-62,0,38);line(ink,22,-11,22,-14,115,-38,115)
    line(ink,21,11,22,19,87,56,129)
    dot(ink,-7,-99,42);dot('#e1ae76',-18,-97,29)
    dot(ink,-30,-104,4);dot(ink,-34,-85,13,5)
    rect(ink,-43,-166,70,47);line(ink,10,-73,-130,54,-130)
    line(ink,20,0,-55,-45,-32,-84,-66+lift*118)
    c.restore()
    line(cream,24,brideX+7,brideY-164,brideX+63,brideY-144-72*lift,brideX+136,brideY-168-92*lift)
  }
  c.restore()
  if(t>=6&&!g.busy){
    p.pos='booth';g.music('terrace')
    if(s.cinema){g.mainGoal();g.refresh();g.save()}
    else g.say([795,796,797,798],()=>{s.cinema=true;g.note(1611);g.mainGoal();g.trace('cinema')})
  }
}
function cinema(g){
  const {p,s}=g,{c,line,rect,dot,text,pin,tree,ladder,stone,hand,poly,woman,light}=paint(g)
  const t=s.reduced?0:g.t
  if(p.pos==='showing'){wedding(g);return}
  if(p.pos==='booth'){
    if(!g.art('booth'))return
    g.cover('booth')
    dot(ink,836,287,223,223,gold,12)
    dot(cream,836,287,196)
    if(s.cinema)text(g.line(794),836,175,19,ink)
    c.save();c.translate(0,-60)
    dot('#34112380',566,599,217,13)
    rect(light(449,139,'#366069','#122e3c','#231b31'),370,449,393,152,21,gold,5)
    for(let i=0;i<9;i++)line('#9d7c46',4,402+i*9,500,402+i*9,562)
    rect('#b98f52',512,495,104,83,9,ink,4)
    rect(light(462,98,'#dcad64','#673a27','#daa84d'),732,475,95,97,12,ink,6)
    rect(ink,697,487,120,63);dot('#627c84',826,519,14,39,gold,4)
    if(p.film)line(ink,7,454,366,450,482,469,528,566,484,658,527,699,490,698,376)
    else line(cream,8,469,364,446,456,427+19*Math.sin(t*26)*(g.t-p.flutter<1),479)
    for(const x of [445,696]){
      dot(light(246,245,'#fec65d','#bd7024','#673a27','#e0ae66'),x,358,114,114,ink,7);dot(null,x,358,102,102,'#ffe592',3)
      for(let i=0;i<6;i++){
        const a=i*Math.PI/3
        dot('#37272b',x+66*Math.cos(a),358+66*Math.sin(a),26,26,'#e1a14b',3)
      }
      dot(ink,x,358,25,25,cream,2);pin(x,358,15)
    }
    pin(566,539,21)
    if(!s.booth){
      dot('#34112380',1220,591,95,22)
      dot(cream,1219,583,89,23,ink,4)
      line('#c28520',12,1199,563,1257,578,1252,589)
      dot(null,1181,558,20,16,gold,8)
    }
    c.restore()
    g.nina(951,868,336,-1)
    return
  }
  g.cover('wall')
  tree(-115,72,642,632);tree(1265,35,780,683)
  g.image('pavers',0,690,1672,355)
  rect(light(669,166,'#41142c00','#50293870','#381d3124'),0,669,1672,222)
  dot('#32162d5a',1374,707,103,12)
  dot('#32162d48',365,734,116,14)
  rect(ink,50,301,265,60,6,gold,5);text(g.line(742),182,341,26)
  const behind=['bench','climb'].includes(p.pos)
  const lay=p.pos!=='gate'||g.current===747||p.open!=null
  const cover=lay?s.reduced?1:ease((g.t-(p.open??-5))/.74):0
  const drop=s.reduced?0:Math.sin(clamp((g.t-(p.drop??-5))/.9)*Math.PI)*50
  line('#56281c',9,357,241+drop,1317,241)
  const z=p.depth+(g.t-p.rock<1.2&&!s.reduced?1.38*Math.sin((g.t-p.rock)*5):0)
  const base=631-65*Math.max(0,z-4),x=745+p.aim*68,y=Math.max(103,394-z*48)
  const lampX=1010-p.aim*58,lampY=781-z*15
  poly('#fff19985',lampX,lampY,x-182,y-70,x+185,y-70)
  c.save();c.transform(1,-drop/960,0,1,0,1317*drop/960)
  rect(light(229,435,'#fff6ce','#ffe8b4','#fdecbd'),410,246,900,36+cover*366,9,'#81492f',4)
  c.globalAlpha=.10;g.image('calce',415,246,891,29+cover*366);c.restore()
  for(const a of [746,1017]){
    rect('#623628',a-83,102,166,145,6,'#ffe7b8',7)
    rect(a>800?light(116,121,'#8a5036','#edac57','#ffe9a8'):'#155258',a-71,116,142,121)
    if(a<800)for(let i=0;i<9;i++)line('#478e79',7,a-63,126+i*13,a+63,126+i*13)
    stone(a-94,241,188)
  }
  if(lay&&g.t-p.open<2.8){rect('#eebd77',952,120,130,114);hand(993,190,.4);hand(1047,193,-.3)}
  stone(530,631,719)
  if(lay){
    ladder(x,base,base-y,97+z*9,true)
    const scale=1+z*.24
    c.save();c.translate(x+54,y+46);c.scale(scale,scale)
    poly(ink,0,0,49,-19,57,-11,69,-10,56,-6,47,9,10,7,-8,18)
    line(ink,4,23,5,23,17,18,17);c.restore()
    if(behind){
      const k=p.pos==='bench'?0:s.reduced?1:ease((g.t-(p.climb??-1))/.8)
      c.save();c.filter='brightness(.35) sepia(.8) hue-rotate(155deg)'
      const atWindow=p.depth>=3&&Math.abs(p.aim-4)<=1
      const bottom=mix(631,atWindow?247:Math.max(270,y+36),k)
      if(k===1&&atWindow)g.crop('nina',0,0,512,512,mix(x,1017,.24)-85,bottom-130,138,138)
      else if(p.pos==='bench'||k===1)g.nina(x,bottom,125)
      else g.crop('climb',443*(Math.floor(k*12)%4),0,442,440,x-65,bottom-132,134,134)
      c.restore()
    }
  }
  ladder(390,733,494-drop,97)
  poly('#c24824',392,360,477,323,491,340,514,344,489,352,473,376,405,372,383,398)
  poly('#ff9651',419,351,455,367,476,343,435,332)
  dot(ink,480,338,3)
  line('#692c25',4,432,373,432,389,422,389)
  line(ink,14,lampX,lampY,lampX-19,804);dot(ink,lampX,805,50,13)
  dot('#ac5725',lampX,lampY-48,42,38,ink,5);dot(cream,lampX,lampY-61,33,21,gold,6)
  woman(1366,707,244,false,-1)
  if(s.train&&s.cinema)woman(1518,743,226,true,-1)
  if(!behind)g.nina(p.pos==='gate'?1155:550,753,205,1)
  for(let i=0;i<7;i++){
    const a=45+i*253
    for(const side of [-1,1])line('#703521',15,a+side*73,784,a+side*55,946)
    rect(i%2?'#22696b':'#ad3726',a-84,784,168,68,10,'#f3bd66',6)
  }
}
scenes.cinema={
  title:'Orchard cinema',actions:cinemaActions,draw:cinema,
  enter(g){
    const {p,s}=g
    g.art('booth');g.art('marina')
    p.pos??='gate';p.depth??=0;p.aim??=0
    for(const effect of ['climb','open','drop','flutter','rock'])delete p[effect]
    if(g.from!=='cinema'&&s.booth)p.pos=s.toBooth?'booth':'seats'
    delete s.toBooth
    if(p.pos==='showing')g.goal(null)
    else if(!s.cinema&&(s.booth||p.pos==='booth'))g.goal(790)
    else if(p.pos!=='gate'&&!s.cinema)g.goal(757,1718)
    else g.mainGoal()
  },
  unsafe:g=>!['gate','seats'].includes(g.p.pos),
  drag(g,dx,dy){if(g.p.pos==='lamp')lamp(g.p,-dx/58,-dy/56)},
  click(g,x,y){
    const p=g.p
    if(p.pos==='lamp'){p.aim=clamp((x-745)/68,-2,6);p.depth=clamp((394-y)/48,0,6);return}
    hit(g,x,y,[
      [54,281,316,119,742],[350,190,1132,433,744],[623,91,543,165,752],[272,189,190,533,754],
      [488,581,761,92,770],[412,84,828,575,771],[781,88,468,220,777],[430,652,818,150,p.rocked?762:760],
      [307,154,523,255,786],[307,397,545,169,g.s.cinema?801:790],[1073,420,423,160,783]
    ])
  }
}
function turnViewer(g){
  const {p}=g
  p.turn=g.t-Math.max(0,1.9-(g.t-(p.turn??-3)))
  p.flipped=!p.flipped
}
function pipX(s){return s.unbolted?1339:1195}
function lookoutPip(g,x){
  const {c,p,s}=g,{dot,line}=paint(g)
  const elapsed=g.t-(p.pip??-5),awake=g.current===733||elapsed<2
  const rise=s.reduced?+awake:awake?ease(elapsed/.32):1-ease((elapsed-2)/.42)
  c.save();c.translate(x,782);c.scale(.38,.38)
  dot('#15274485',0,0,126-18*rise,22)
  c.translate(-137,-310)
  c.save()
  c.translate(0,310);c.scale(1,.72+.28*rise)
  c.clip(new Path2D('M35 0V-71C35 -212 145 -196 190 -133H270V25H35Z'))
  g.crop('props',1200,622,270,205,0,-188,270,205)
  c.restore()
  c.translate(108-6*rise,257-133*rise);c.rotate(-.88*(1-rise))
  g.crop('props',1200,500,165,146,-102,-124,165,146)
  if(!awake){
    dot('#362c2c',-30,-33,10,8)
    line('#100f16',4,-37,-33,-32,-30,-25,-31)
  }
  c.restore()
}
const unlitViews={}
function darkenTower(g,x,view){
  // Both paintings include the reflection, and only the daytime tower has no halo.
  if(!unlitViews[view]){
    const day=g.art('marina'),bay=g.art(view)
    if(!day||!bay)return
    const layer=unlitViews[view]=document.createElement('canvas')
    layer.width=104;layer.height=260
    const c=layer.getContext('2d')
    if(view==='peachsky'){
      c.drawImage(day,655,325,104,104,0,0,104,104)
      c.globalCompositeOperation='multiply'
      c.fillStyle='#ecabd6';c.fillRect(0,0,104,104)
      c.globalCompositeOperation='screen'
      c.fillStyle='#1b0000';c.fillRect(0,0,104,104)
      c.globalCompositeOperation='destination-in'
      const edge=c.createRadialGradient(52,52,28,52,52,52)
      edge.addColorStop(0,'black');edge.addColorStop(1,'transparent')
      c.fillStyle=edge;c.fillRect(0,0,104,104)
      c.globalCompositeOperation='source-over'
    }
    c.drawImage(bay,830,527,104,58,0,202,104,58)
    c.globalCompositeOperation='destination-out'
    const sides=c.createLinearGradient(0,0,104,0)
    sides.addColorStop(0,'black');sides.addColorStop(.34,'transparent')
    sides.addColorStop(.74,'transparent');sides.addColorStop(1,'black')
    c.fillStyle=sides;c.fillRect(0,202,104,58)
  }
  g.c.drawImage(unlitViews[view],x-112,263,208,521)
}
scenes.lookout={
  title:'Upper lookout',
  enter(g){
    const {p}=g
    delete p.pip;delete p.turn
    g.art('station');g.art('marina');if(g.s.procession||g.s.unbolted)g.art('peachsky')
    if(g.from!=='lookout'){p.visits=(p.visits||0)+1;p.pos='terrace'}
    g.mainGoal()
  },
  actions(g){
    const {p,s}=g,back=()=>p.pos='terrace'
    if(p.pos==='viewer')return [['f',718,()=>turnViewer(g)],['esc',719,back]]
    if(p.pos==='walk')return [
      ...(s.train?[['f',736,()=>{s.fromLookout=true;go(g,'railway')}],...(!s.below||s.kite?[['1',735,()=>{s.windReturn='lookout';go(g,'windmill')}]]:[])]:[]),
      ...(s.procession?[['2',641,()=>go(g)]]:[]),
      ['esc','Back to the arch',back]]
    return [
      s.unbolted?['f','Approach Nonna',()=>go(g,'station')]:['f',727,()=>{g.note(1617);g.say([728,729])}],
      ['1',716,()=>{p.pos='viewer';g.note(1616);look(g,s.procession?2005:721)}],
      ['2',723,()=>look(g,725)],
      ...(p.visits>1?[['3',731,()=>{p.pip=g.t;g.sound.purr();look(g,733)}]]:[]),
      ['esc','Leave the lookout',()=>p.pos='walk']
    ]
  },
  click(g,x,y){
    const p=g.p
    if(p.pos==='viewer'){turnViewer(g);return}
    hit(g,x,y,[[1220,39,450,260,723],[pipX(g.s)-55,672,110,124,731],[650,397,557,348,716],[40,280,461,446,736],
      [1190,304,488,418,g.s.unbolted?'Approach Nonna':727]])
  },
  draw(g){
    const {p,s}=g,{c,rect,line,dot,poly}=paint(g)
    const t=s.reduced?0:g.t
    if(p.pos!=='viewer')Sunset.lookoutView(g,false,s.procession||s.unbolted)
    if(!s.train){
      const rope=[168,608,192,624,226,638,258,643,290,638,324,624,348,608]
      line('#372135',14,...rope)
      line('#a92f25',10,...rope)
      line('#ffbb6d',2,...rope.map((n,i)=>i%2?n-4:n))
      for(const x of [168,348])dot(gold,x,608,8,8,ink,3)
    }
    line('#236080a1',6,1468,175,1468+57*Math.sin(-t*.61),175-57*Math.cos(t*.61))
    for(let i=0;i<4;i++){
      rect('#fff8dc',847+i*2,566-i*5,136,26,6,'#633b2a',2)
      for(let j=0;j<2;j++)dot(ink,883+j*61,578-i*5,15,8)
    }
    if(p.visits>1)lookoutPip(g,pipX(s))
    g.nina(660,776,245)
    if(p.pos==='viewer'){
      const turn=s.reduced?1:clamp((g.t-(p.turn??-3))/1.9)
      const view=s.procession?'peachsky':'marina'
      rect('#33252b',0,0,1672,941)
      for(const i of [-1,1]){
        const x=836+i*(p.flipped?350:-350)*Math.cos(Math.PI*turn)
        c.save()
        dot(null,x,452,326,326,'#c78c52',15);c.clip()
        g.image(view,x-1425,-388,3555,1778)
        const lit=i===1&&(!s.procession||s.reduced||Math.floor(t*4)%12<6&&Math.floor(t*4)%2===0)
        const lens=x-9
        if(!lit)darkenTower(g,x,view)
        rect(lit?'#fff3ae':'#272243',lens-20,355,40,24,1,'#762e22',3)
        for(let j=-1;j<=1;j++)line(lit?'#ffb24c':'#524262',3,lens+j*11,357,lens+j*11,377)
        if(lit){
          const shine=c.createRadialGradient(lens,367,6,lens,367,115)
          shine.addColorStop(0,'#fffff8');shine.addColorStop(.21,'#ffd661c2');shine.addColorStop(1,'#ffd56100')
          dot(shine,lens,367,116)
        }
        c.restore()
      }
    }
  }
}
})()
