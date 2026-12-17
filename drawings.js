;(()=>{
'use strict'
const game=window.Sunset
const lines={band:810,train:815,cinema:819}
const charcoal='#26364b', blue='#356679', sienna='#ac4b26', red='#b02b20', honey='#edb343'
const pi=Math.PI
function wash(c,d,color){c.fillStyle=color;c.fill(new Path2D(d))}
function oval(c,x,y,rx,ry,color){c.beginPath();c.ellipse(x,y,rx,ry,0,0,pi*2);c.fillStyle=color;c.fill()}
function mark(c,d,width=4,color=charcoal){
  c.lineCap=c.lineJoin='round';c.lineWidth=width;c.strokeStyle=color
  const path=new Path2D(d)
  c.stroke(path)
  c.save();c.translate(-1.9,1.55);c.globalAlpha*=.39;c.lineWidth=width*.5;c.stroke(path);c.restore()
}
function local(c,x,y,scale,angle,draw){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);draw();c.restore()
}
function text(c,label,x,y,size,color){
  c.textAlign='center';c.fillStyle=color;c.font='italic '+size+'px Georgia,serif';c.fillText(label,x,y)
}
game.hand=(g,x,y,scale=1)=>{
  const {c}=g
  local(c,x,y,scale,g.s.reduced?0:.045*Math.sin(g.t*2.3),()=>{
    const palm='M-28 98L-30 55Q-47 42 -55 18L-78 -9Q-87 -22 -77 -26Q-69 -31 -56 -16L-41 -6L-50 -69Q-50 -84 -38 -84Q-30 -83 -29 -71L-19 -16L-18 -90Q-18 -104 -6 -104Q4 -104 4 -89L5 -18L19 -75Q23 -91 33 -89Q44 -87 39 -69L27 -10L50 -48Q58 -61 66 -53Q73 -47 65 -31L51 12Q47 37 32 54L31 98Q3 111 -28 98Z'
    wash(c,palm,charcoal)
    mark(c,palm,3,'#202036')
    mark(c,'M-25 11Q-10 10 -10 35M-17 -3Q-6 3 21 3M19 16Q20 29 12 42M-11 62L23 57',2,'#64778b')
    for(const [px,py,r] of [[-74,-22,-.86],[-41,-80,-.15],[-7,-98,.025],[31,-83,.26],[61,-50,.5]]){
      local(c,px,py,.82,r,()=>{
        const peg='M-8 -33L-1 -35L0 -16L3 -34L10 -32L7 15L2 15L-1 4L-3 15L-9 14Z'
        wash(c,peg,'#e5a447');mark(c,peg,3,charcoal)
        mark(c,'M-6 -28V9',2,'#ffe897')
        oval(c,0,-6,5,5,charcoal);oval(c,-1,-7,2,2,'#ffe0a9')
      })
    }
  })
}

function bird(c){
  const roof='M-146 114L-6 5L148 111M-139 133L-8 31L136 130M-88 101V145M82 97V142'
  mark(c,roof,7,sienna)
  oval(c,-5,94,37,35,charcoal);oval(c,-5,94,30,30,'#edbb69')
  mark(c,'M-38 93H28M-5 63V126M-6 2V-57M-102 -36H98L74 -46M98 -36L73 -24',5)
  const body='M-60 -145Q-34 -139 -27 -103Q3 -87 28 -98Q43 -88 54 -83Q45 -55 26 -54Q-11 -41 -37 -61Q-55 -82 -42 -115L-68 -120L-51 -130Z'
  wash(c,body,blue);mark(c,body)
  mark(c,'M-48 -145Q-52 -168 -35 -154Q-30 -178 -21 -156Q-5 -169 -12 -146',8,red)
  mark(c,'M-26 -88Q-8 -65 23 -78Q5 -52 -23 -74M-40 -91L-35 -99',3,'#f5e2bb')
  mark(c,'M38 -89Q66 -161 122 -121Q91 -128 64 -86M46 -85Q98 -114 126 -63L98 -75L102 -50',6)
  oval(c,-44,-133,4,4,'#fff0cc')
  mark(c,'M-23 -57V-37M0 -52V-38',6)
}
function chimney(c){
  const flue='M-118 91L-84 -54L-94 -58L-91 -80L6 -63L3 -35L-11 -36L-13 51M-83 -54L-12 -39M-82 -29L-12 -14M-88 0L-11 14M-67 -50L-72 -28M-35 -20L-39 4'
  mark(c,flue,6,sienna)
  mark(c,'M-52 -87C-80 -152 55 -171 66 -124S148 -87 132 -16Q124 20 85 18C42 19 57 -41 92 -25Q105 -17 97 -7M-44 -89C-36 -135 12 -133 19 -124',5,blue)
  mark(c,'M-155 116L-12 54L153 48M-152 143L-11 78L148 73',7)
  for(let i=0;i<2;i++)local(c,52+i*49,57,.62+i*.25,-.04,()=>{
    mark(c,'M0 0V131M-11 2H9',5)
    for(let j=0;j<4;j++)local(c,(j%2?1:-1)*11,31+30*j,1,.1,()=>{
      const bulb='M0 -25C-1 -10 -18 -12 -17 5Q-12 27 11 19Q30 8 10 -8Z'
      wash(c,bulb,'#f1c46e');mark(c,bulb,3,sienna)
      mark(c,'M2 -8Q-7 4 0 17',2,sienna)
    })
  })
}
function skylight(c){
  wash(c,'M-78 -88L-12 -117L66 -70L-6 -40Z',red)
  mark(c,'M-143 -60L-12 -117L145 -22L-12 41ZM-78 -88L66 9M-78 -10L66 -70M-143 -57V-27L-14 66L146 1V-21M-12 41V65',6)
  mark(c,'M-138 -19L-129 135M134 7V140M-121 41L-13 95L136 51',6,sienna)
  const apron='M-53 77L-61 123L-67 170Q-2 181 57 146L45 80L19 75L9 92L-26 96Z'
  wash(c,apron,'#e6c188');mark(c,apron,4,blue)
  for(const x of [-34,-3,25])local(c,x,133-x*.26,.82,-.18,()=>{
    wash(c,'M0 -17L13 0L0 17L-13 0Z',red)
  })
}
const landmark={band:bird,train:chimney,cinema:skylight}

// The figure is split at the waist. Which landmark surrounds each half depends on the order of the errands.
function knees(c){
  const trousers='M-106 -12Q-162 32 -139 75L-208 94L-205 132L-69 110Q-16 115 -1 78L-18 22Z'
  wash(c,trousers,'#518091');mark(c,trousers)
  mark(c,'M-102 15Q-120 79 -61 87L-16 83M-133 75L-108 62M-180 96L-176 126M-150 96L-147 118',3,'#fcdd99')
  const shoe='M-208 90Q-231 51 -251 82L-242 138L-203 135Z'
  wash(c,shoe,sienna);mark(c,shoe)
  mark(c,'M-242 103L-209 99M-245 115L-209 111',3,'#f9c685')
  const glass='M-15 125L126 31L343 79L204 179Z'
  wash(c,glass,'#7faeb1a8')
  wash(c,'M238 63L335 80L272 124L174 103Z',red)
  mark(c,glass,5);mark(c,'M-12 125V145L202 203L342 100V81M53 82L275 127M235 56L95 152M202 177V201')
  mark(c,'M138 48L119 62M147 55L127 71M40 122L67 101M205 150L229 128',4,'#ffedc3')
}
function head(c){
  const blouse='M-108 -10Q-88 -67 -40 -100Q-5 -124 46 -93L80 -39L34 -37L-14 30Z'
  wash(c,blouse,'#e6ac4d');mark(c,blouse)
  mark(c,'M-85 -54L-43 1M-67 -76L-13 2',8,blue)
  const arms='M-15 -42L-2 37L49 98Q69 107 71 86L36 27L26 -60M44 -52L80 17L149 42Q159 40 156 28L103 -5L82 -73'
  wash(c,arms,'#e7985c');mark(c,arms)
  mark(c,'M47 94Q40 111 51 109L62 105L73 111Q87 112 70 87M147 41L160 53L173 50L158 32',4)
  const face='M42 -148Q123 -187 128 -95L136 -71L122 -72Q108 -35 65 -63Q40 -80 42 -148Z'
  wash(c,face,'#f4b878');mark(c,face)
  const hair='M38 -77Q-42 -67 -76 -101Q-33 -92 -28 -137C-11 -199 52 -203 83 -187Q125 -182 139 -111Q106 -108 95 -141Q91 -96 53 -96L58 -72Z'
  wash(c,hair,'#603627');mark(c,hair)
  mark(c,'M-41 -113Q-11 -111 -9 -146Q-1 -172 23 -174M24 -163Q10 -109 -20 -107M57 -173Q85 -181 105 -158',4,'#c77539')
  mark(c,'M104 -101L118 -98M102 -66Q109 -61 117 -65',3)
  oval(c,109,-88,4,6,charcoal);oval(c,95,-74,8,4,'#c54d34')
}
function scarf(c){
  const d='M42 -88L55 -68Q16 -55 -33 -83Q-129 -116 -214 -62L-171 -105L-229 -105Q-158 -166 -23 -99Z'
  wash(c,d,red);mark(c,d,3,sienna)
  mark(c,'M-173 -115Q-127 -129 -41 -97',3,'#f2a34b')
  const cat='M-371 126Q-390 86 -359 40L-372 -2L-346 17L-317 12L-300 -12L-305 4L-297 8L-305 16Q-275 57 -311 65Q-292 98 -300 123Z'
  wash(c,cat,charcoal)
  mark(c,'M-362 112Q-396 139 -411 96Q-427 41 -448 61',14)
  oval(c,-339,35,6,8,honey);oval(c,-310,31,6,8,honey)
  mark(c,'M-315 48L-292 43M-320 52L-290 53',2,'#eccda4')
}

function backdrop(g){
  const {c}=g
  c.save();c.lineJoin='round'
  const glow=c.createRadialGradient(830,399,50,824,380,901)
  glow.addColorStop(0,'#19536cc4');glow.addColorStop(1,'#0a1422f5')
  c.fillStyle=glow;c.fillRect(0,0,1672,941)
}
function parchment(g,opacity=1){
  const {c}=g
  c.save();c.globalAlpha*=opacity
  const paper='M364 132L529 137L650 131L842 134L878 130L1018 134L1170 131L1312 135L1306 307L1312 409L1309 580L1310 667L1094 664L1012 669L859 666L700 670L490 665L364 669L363 507L367 346Z'
  c.shadowColor='#0f172998';c.shadowBlur=21;c.shadowOffsetY=18
  const light=c.createLinearGradient(375,141,1270,669)
  light.addColorStop(0,'#e8c38c');light.addColorStop(.32,'#fff1cc');light.addColorStop(.76,'#ffecbd');light.addColorStop(1,'#ecbf83')
  wash(c,paper,light);c.shadowColor='transparent'
  c.clip(new Path2D(paper));c.globalCompositeOperation='multiply';c.globalAlpha*=.12
  g.crop('calce',200,100,917,533,350,120,980,560)
  c.restore()
}
function hole(c,x,lit){
  oval(c,x,182,12,12,'#845123')
  if(lit){
    c.save();c.shadowColor='#fff8b2';c.shadowBlur=25
    oval(c,x,182,11,11,'#fffff0')
    mark(c,`M${x} 150V214M${x-25} 182h50`,2,'#fffff6')
    c.restore()
  }else oval(c,x,182,9,9,'#28354b')
}
function light(c,turned){
  hole(c,412,true);hole(c,1262,!turned)
}
function vignette(c,id,x,y,k){
  local(c,x,y,k,-.05,()=>landmark[id](c))
}
function part(g,id,i){
  const {c}=g
  const [x,y,k]=[[526,283,.59],[1166,305,.56],[1213,540,.44]][i]
  vignette(c,id,x,y,k)
  local(c,862,404,.84,0,()=>[knees,head,scarf][i](c))
}
function arrow(g){
  const {c}=g
  mark(c,'M1006 528Q1014 564 1007 615M974 581L1007 616L1031 578',7,red)
}
function currentPage(g,id,complete,angle=0){
  backdrop(g)
  const {c,s}=g
  if(angle){
    c.translate(836,400);c.rotate(angle);c.translate(-836,-400)
  }
  parchment(g)
  if(id){hole(c,412,false);hole(c,1262,false)}
  else light(c,false)
  if(!id){
    s.traced.forEach((name,i)=>part(g,name,i))
    arrow(g)
  }else if(complete)part(g,id,s.traced.indexOf(id))
  else vignette(c,id,836,396,1.2)
  if(id)text(c,g.line(lines[id]+1),836,633,33,sienna)
  c.restore()
}
function present(g,list,draw){
  g.show({draw,actions:()=>list})
}
function store(g){
  g.close();g.mainGoal();g.save()
}
function putAway(g){return ['esc',1621,()=>g.close()]}
function prompt(g){return ['f',828,()=>game.align(g)]}

game.trace=(g,id)=>{
  const {s}=g
  if(s.traced.includes(id))return game.drawing(g)
  function onWall(){
    const t=g.s.reduced?0:g.t
    backdrop(g)
    const {c}=g
    c.save()
    const stop=Object.keys(lines).indexOf(id)
    const surface=['M424 132H1247V686H424Z','M836 100A310 310 0 1 0 836 720A310 310 0 1 0 836 100Z','M340 167H1332V662H340Z'][stop]
    wash(c,surface,'#bdd6cd')
    c.clip(new Path2D(surface))
    c.globalCompositeOperation='multiply';c.globalAlpha=.19
    g.crop('calce',0,0,1000,770,326,87,1050,687)
    c.restore()
    if(stop===1)for(let i=0;i<12;i++)local(c,836,410,1,i*pi/6,()=>mark(c,'M0 -289V-258',7,blue))
    if(stop===2)for(let i=0;i<22;i++)for(const y of [177,627]){c.fillStyle=charcoal;c.fillRect(355+44*i,y,28,21)}
    vignette(c,id,836,stop===2?380:414,1.32)
    game.hand(g,1085+14*Math.sin(t*1.6),(stop===2?500:556)+14*Math.sin(t*2.5),.91)
    c.restore()
  }
  function trace(){
    if(s.traced.includes(id))return g.close()
    const n=s.traced.push(id)
    if(n===1)g.note(1584)
    if(n===3)g.note(1586)
    if(n===2){s.procession=true;g.note(1627)}
    g.sound.page();store(g)
    const start=g.t
    present(g,n>=2&&!s.aligned?[prompt(g),putAway(g)]:[['f',1621,()=>g.close()]],()=>{
      currentPage(g,id,true)
      const u=g.s.reduced?1:Math.min(1,(g.t-start)/1.7)
      if(n===1){
        const others=Object.keys(lines).filter(name=>name!==id)
        for(let i=0;i<2;i++)vignette(g.c,others[i],1200,296+i*163,.34)
        if(u===1)game.hand(g,1125,397+(g.s.reduced?0:70*Math.sin(g.t*1.25)),.47)
      }
      if(u<1)game.hand(g,740+342*u,466+Math.sin(8*u)*27,.68)
    })
    g.say(n===1?[lines[id],824]:n===2?[lines[id]]:[lines[id],837])
  }
  function notebook(){
    g.sound.page()
    present(g,[['f',806,trace],putAway(g)],()=>{
      currentPage(g,id,false)
      game.hand(g,1110,526,.79)
    })
  }
  present(g,[['f',805,notebook],['esc','Step away',()=>g.close()]],onWall)
}

game.align=(g,done)=>{
  const {s,c}=g
  if(s.aligned)return done?done():game.drawing(g)
  if(s.traced.length<2)return game.drawing(g)
  let angle=s.pageTurn??2
  let missed=false
  function turn(d){
    angle=Math.max(-3,Math.min(3,angle+d))
    s.pageTurn=angle
    g.sound.page()
  }
  function view(){
    backdrop(g);parchment(g);part(g,s.traced[0],0)
    hole(c,1262,false)
    local(c,412,182,1,angle*.061,()=>{
      c.translate(-412,-182)
      if(angle)parchment(g,.51)
      part(g,s.traced[1],1)
      light(c,angle)
    })
    if(s.traced.length===3)part(g,s.traced[2],2)
    c.restore()
  }
  function lay(){
    if(angle){
      if(!missed)g.say([831])
      else g.sound.page()
      missed=true
      return
    }
    s.aligned=true;g.note(1585);s.notes=s.notes.filter(note=>note!==1627)
    store(g);g.sound.note(8)
    const start=g.t
    present(g,[['f',1621,()=>{g.close();done?.()}]],()=>{
      currentPage(g)
      if(!s.reduced&&g.t-start<1.45){
        c.save();c.globalAlpha=Math.min(1,(1.45-g.t+start)*2)
        game.hand(g,1035,583+66*(g.t-start),.61)
        c.restore()
      }
    })
    g.say(done?[833]:[833,834])
  }
  present(g,[['arrowleft','Turn left',()=>turn(-1)],['arrowright','Turn right',()=>turn(1)],['f','Lay it down',lay],putAway(g)],view)
}

game.drawing=(g,done)=>{
  const {s}=g
  const pages=[...s.traced]
  if(!pages.length)return g.close()
  if(s.aligned)pages.unshift(null)
  let index=0,tilt=0
  function rotate(d){
    tilt=Math.max(-3,Math.min(3,tilt+d))
  }
  function show(){
    const actions=[]
    if(pages.length>1)actions.push(['arrowleft',1619,()=>change(-1)],['arrowright',1620,()=>change(1)])
    else actions.push(['arrowleft','Turn left',()=>rotate(-1)],['arrowright','Turn right',()=>rotate(1)])
    if(!s.aligned&&pages.length>=2)actions.push(prompt(g))
    actions.push([done&&pages.length===1?'f':'esc',1621,()=>{g.close();done?.()}])
    present(g,actions,()=>currentPage(g,pages[index],true,tilt*.09))
  }
  function change(d){
    index=(index+pages.length+d)%pages.length
    g.sound.page();show()
  }
  show()
}
})()
