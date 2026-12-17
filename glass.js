;(()=>{
'use strict'
const S=window.Sunset, W=1672, H=941, clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const rhythm=[.49,.47,.81,.43,.53,.45,1.03,.6,.51,.76]
let index=0,previous=-10,hit=-10,lastSave,focus,turn,looking
// The arm reaches the board on the same frame as the sound, even after a pause.
S.chop=(g,volume)=>{
  if(g.s.metShadow)return 0
  if(g.t-previous>.4||g.t<previous||lastSave!==g.s){
    lastSave=g.s
    hit=g.t-.14
  }
  previous=g.t
  if(g.t-hit>=rhythm[index]){
    hit=g.t
    index=(index+1)%rhythm.length
    g.sound.spot(47.155,.19,volume,.86+.07*(index%4))
  }
  const step=(g.t-hit)/rhythm[index]
  return Math.sin(Math.PI*clamp((step-.14)/.86,0,1))**1.6
}
function knife(g){
  g.p.pan=0
  g.p.knife=true
  g.goal('')
  g.say([895],()=>{if(g.p.wall)follow(g)})
}
function follow(g){
  if(g.s.metShadow||looking)return
  g.p.pan=0
  if(!g.p.knife){g.p.wall=true;g.refresh();return}
  looking=true
  turn=g.t
  g.say([899],()=>{
    g.s.metShadow=true
    g.note(1589)
    if(S.act>1)return g.go('contact')
    g.save()
  })
}
function aim(g,n){
  g.p.pan=clamp(g.p.pan+n,-330,340)
}
function exit(g){
  g.save()
  if(S.act>1)g.go('contact')
  else g.title()
}
function frame(g){
  const {s,p}=g
  const setting=s.metShadow||looking?[655,302,1.57]:
    p.knife?[835,383,1.84]:p.wall?[618,292,1.73]:[785,349,1.24]
  const dest=[clamp(setting[0]+p.pan,600,1060),setting[1],setting[2]]
  const a=s.reduced?1:1-Math.exp(-g.dt*5.3)
  focus=focus.map((v,i)=>v+(dest[i]-v)*a)
}
S.scenes.skylight={
  mode:null,
  enter(g){
    looking=false
    turn=-100
    g.p.pan??=0
    focus=[830,377,1.03]
    if(g.s.metShadow)focus=[655,302,1.57]
    g.goal('')
  },
  unsafe:g=>g.s.metShadow,
  actions(g){
    if(g.s.metShadow)return S.act>1?[['f','Stay at the glass',()=>exit(g)]]:
      [['f','Explore the festival',()=>g.go('garden')],['esc','Return to title',()=>exit(g)]]
    if(g.p.knife)return [['f',897,()=>follow(g)]]
    return [['f',894,()=>knife(g)],...(!g.p.wall?[['1',897,()=>follow(g)]]:[])]
  },
  drag(g,dx){if(!g.s.metShadow)aim(g,-dx/focus[2])},
  click(g,x,y){
    if(g.s.metShadow)return
    const [cx,cy,k]=focus
    const u=cx+(x-W/2)/k, v=cy+(y-H/2)/k
    if(u>700&&u<1090&&v>361&&v<596&&!g.p.knife)knife(g)
    else if(u>303&&u<=731&&v>66&&v<487)follow(g)
    else aim(g,(x-W/2)*.6/k)
  },
  draw(g){
    const {c,p,s,keys}=g
    if(!s.metShadow&&!g.busy){
      const right=keys.has('arrowright')||keys.has('e')||keys.has('d')
      const left=keys.has('arrowleft')||keys.has('q')||keys.has('a')
      aim(g,(Number(right)-Number(left))*g.dt*472)
    }
    frame(g)
    const [cx,cy,k]=focus
    const still=looking||s.metShadow
    const gaze=still?(s.reduced?1:clamp((g.t-turn)*1.25,0,1)):0
    const chop=still?0:S.chop(g,.73)
    c.save()
    c.lineCap='round'
    c.fillStyle='#261027';c.fillRect(0,0,W,H)
    c.translate(W/2,H/2)
    c.rotate(-.042)
    c.scale(k,k)
    c.translate(-cx,-cy)
    S.stillKitchen(g)
    wall(g,chop,gaze,still||p.knife||p.wall||p.pan<-40)
    board(g)
    c.fillStyle='rgba(64,22,68,.23)';c.fillRect(-70,-155,1860,1120)
    c.restore()
    glass(g,gaze)
  }
}
function brush(c,d,color,width){
  const p=new Path2D(d)
  if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke(p)}
  else{c.fillStyle=color;c.fill(p)}
}
function wall(g,chop,gaze,reveal){
  const {c,s,t}=g
  g.crop('calce',40,30,1080,1060,316,12,413,390)
  const plaster=c.createRadialGradient(544,298,14,530,290,341)
  plaster.addColorStop(0,'#ffdf86af')
  plaster.addColorStop(.6,'#ffbd5855')
  plaster.addColorStop(1,'#4e1649c0')
  c.fillStyle=plaster;c.fillRect(315,12,414,391)
  brush(c,'M305 -12L433 6L361 404H308Z','#431c485e')
  brush(c,'M496 10L592 10L727 156L729 348Z','#ffe69766')
  brush(c,'M725 20L728 401','#ffbd65',6)
  brush(c,'M669 8L729 8L718 289L708 199Z','#6733406f')
  if(reveal){
    c.save()
    c.beginPath();c.rect(313,18,416,384);c.clip()
    const breathe=s.reduced?0:Math.sin(t*2)*1.2
    const ink='#431c3c'
    c.translate(471,396+breathe)
    brush(c,'M-57 12Q-52 -36 -40 -57Q-75 -139 -27 -156L-14 -163L-15 -192L21 -193L14 -167Q46 -151 54 -114L44 -70Q67 -11 79 11Z',ink)
    brush(c,'M-42 -59Q-69 -65 -88 -26Q-72 -37 -57 -45L-76 -14L-39 -47',ink)
    brush(c,'M31 -126Q56 -103 53 -70L113 -23L119 -13L90 -19L33 -52L23 -82',ink)
    c.save()
    c.translate(-4,-177)
    c.rotate(.29-gaze*.87)
    brush(c,'M-16 10Q-47 -12 -45 -45Q-34 -84 11 -76Q45 -72 45 -39L41 -32L50 -22Q53 -19 43 -18L41 -13L37 -12Q42 -10 38 -8Q41 -1 35 3Q27 5 13 0L15 18Z',ink)
    brush(c,'M21 -74Q-5 -107 -33 -70Q-53 -75 -60 -52Q-52 -45 -60 -29Q-73 -35 -70 -9Q-76 12 -100 4Q-81 25 -56 11Q-64 26 -88 28Q-34 40 -22 -5Q-16 -14 -4 -27Z',ink)
    brush(c,'M-47 -35Q-48 -7 -72 7Q-99 21 -110 -7M-17 -67Q9 -96 45 -66',ink,3)
    c.restore()
    brush(c,'M-22 -136Q-8 -106 28 -54L50 -73L3 -143Z',ink)
    c.save()
    c.translate(33,-66)
    c.rotate(-chop*.86)
    brush(c,'M-13 -5Q-4 -23 20 -9L84 20L100 17Q111 18 110 35L92 43L69 39L-5 11Z',ink)
    brush(c,'M74 21L107 30L173 66Q127 66 101 54L104 41L76 31Z',ink)
    c.restore()
    brush(c,'M-75 3H240',ink,10)
    c.restore()
  }
  g.crop('workshop',113,597,570,380,493,391,111,78)
}
function board(g){
  const {c}=g
  c.save()
  c.translate(903,475)
  c.rotate(.039)
  const shape='M-175 -42L142 -69L183 43L-159 61Z'
  brush(c,shape,'#451536',17)
  brush(c,shape,'#bc6227',9)
  c.save();c.clip(new Path2D(shape))
  g.crop('calce',0,0,1148,543,-175,-73,370,141)
  c.fillStyle='#79311391';c.fillRect(-181,-72,382,150)
  for(let i=0;i<37;i++){
    const a=Math.sin(i*46)*90
    brush(c,'M'+a+' -25l'+(9+Math.sin(i)*10)+' 57','#f3bc7b73',.9)
  }
  c.restore()
  c.save()
  c.translate(-101,1)
  c.beginPath();c.ellipse(0,0,31,40,.25,0,Math.PI*2);c.clip()
  g.crop('wave',902,642,76,85,-33,-42,67,84)
  c.restore()
  for(let i=0;i<18;i++){
    c.fillStyle=i%2?'#ffe6ab':'#f9f8c2'
    c.fillRect(-133+Math.sin(i*21.25)*19,29+Math.cos(i*1.29)*9,3+i%3,3)
  }
  c.rotate(-.12)
  brush(c,'M-59 22L65 8L143 21L149 36L71 30Q-12 51 -59 22','#51152d89')
  const steel=c.createLinearGradient(0,-13,0,30)
  steel.addColorStop(0,'#6c7a84');steel.addColorStop(.22,'#edf7fa')
  steel.addColorStop(.8,'#87abbd');steel.addColorStop(1,'#fbf7d1')
  brush(c,'M-73 3L55 -10L61 24Q-14 34 -73 3Z',steel)
  brush(c,'M-69 3L56 -10','#fff1ba',2.5)
  brush(c,'M59 -11Q92 -13 139 -6Q159 -3 147 15L61 10Z','#371a2a')
  brush(c,'M57 -9V12','#d8bb7d',6)
  for(let i=0;i<3;i++){c.beginPath();c.arc(79+i*27,.5,3.2,0,Math.PI*2);c.fillStyle='#fcdf90';c.fill()}
  c.restore()
}
function glass(g,gaze){
  const {c,s}=g
  const t=s.reduced?0:g.t
  c.save()
  const sky=c.createLinearGradient(0,0,0,H)
  sky.addColorStop(0,'#3e124a88');sky.addColorStop(.45,'#f64d1a05');sky.addColorStop(1,'#2e194cc9')
  c.fillStyle=sky;c.fillRect(0,0,W,H)
  c.globalAlpha=.09
  c.globalCompositeOperation='screen';g.cover('peachsky')
  c.globalAlpha=1;c.globalCompositeOperation='source-over'
  const shift=Math.sin(t*.57)*15
  c.translate(shift,0)
  brush(c,'M1096 -50L1524 -42L1802 730L1560 641Z','#dbf7ff1c')
  brush(c,'M1196 -66L1254 -41L1572 551Z','#fff4cf30')
  brush(c,'M-14 63L333 973L486 965L110 73Z','#ffcad122')
  for(let i=0;i<40;i++){
    c.fillStyle=i%3?'#ffe7907a':'#fff2d87c'
    c.beginPath();c.arc(51+(i*179)%1570+11*Math.sin(t*.48+i),100+((i*51-t*11)%686+686)%686,1+i%3,0,Math.PI*2);c.fill()
  }
  c.translate(-shift,0)
  const dark=c.createRadialGradient(798,420,363,817,461,887)
  dark.addColorStop(0,'#230c3900');dark.addColorStop(1,'#1b0d32b9')
  c.fillStyle=dark;c.fillRect(0,0,W,H)
  brush(c,'M-5 0H110L365 941H-5Z','#b3122289')
  for(const path of ['M105 -70L390 985','M1402 -70L1633 965','M-52 151L1730 16','M-40 948L1742 783']){
    brush(c,path,'#26112b',33)
    brush(c,path,'#ba6c2e',24)
    brush(c,path,'#87422a',14)
    brush(c,path,'#ffda76',3)
  }
  for(const [x,y] of [[159,135],[1445,37],[375,906],[1597,796]]){
    for(const [r,col] of [[25,'#462334'],[22,'#e8a942'],[18,'#a05a26'],[12,'#f7cc68']]){
      c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
    }
    brush(c,'M'+(x-7)+' '+(y+6)+'l14 -12','#6c3328',4)
  }
  c.save()
  c.translate(1566-gaze*60,921+Math.sin(t*1.38)*3);c.rotate(-.19);c.scale(-1.2,1.2)
  g.crop('nina',550,0,365,490,-208,-400,389,523)
  c.restore()
  const edge=c.createLinearGradient(0,697,0,945)
  edge.addColorStop(0,'#2c132200');edge.addColorStop(1,'#220e35e9')
  c.fillStyle=edge;c.fillRect(0,697,W,244)
  c.restore()
}
Object.assign(S,{wall,board,glass})
})()
