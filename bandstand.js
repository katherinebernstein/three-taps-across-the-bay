;(()=>{
'use strict'
const scenes=window.Sunset.scenes
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const pi=Math.PI,shade='#29224a',brass='#ffce75',ivory='#fff0c9',walnut='#562e21'
function box(c,color,...r){c.fillStyle=color;c.fillRect(...r)}
function pen(c,color,width,d){
  c.strokeStyle=color;c.lineWidth=width;c.stroke(new Path2D(d))
}
function ink(c,color,d){c.fillStyle=color;c.fill(new Path2D(d))}
function dot(c,color,x,y,w,h=w){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,2*pi);c.fill()
}
function words(c,text,x,y,size,color=walnut){
  c.textAlign='center';c.font='bold '+size+'px Georgia,serif';c.fillStyle=color;c.fillText(text,x,y)
}
function pin(c,x,y,r){
  dot(c,walnut,x,y,r+1);dot(c,'#ae5a20',x,y,r)
  dot(c,brass,x,y-2,r*.8);dot(c,ivory,x-r/4,y-r/2,r*.26)
}
function cord(c,path){
  pen(c,walnut,6,path);pen(c,brass,2,path)
}
function run(scene,g,k){
  const action=scene.actions(g).find(a=>a[0]===k)
  if(!action)return false
  action[2]();return true
}
function back(fn){return ['esc','Step away',fn]}
function piazza(g){return ['esc',547,()=>{g.mainGoal();g.go('piazza')} ]}
function ease(g,key,target,k=8){
  if(animation.scene!==g.p)animation={scene:g.p}
  const v=animation[key]??target
  return animation[key]=g.s.reduced?target:v+(target-v)*(1-Math.exp(-k*g.dt))
}
let animation={}
const players=[]
let crossing=-100,handAt=-100
function trio(g){
  const {c,s,t}=g
  const sheet=g.art('bandmates')
  if(!sheet)return
  const clock=g.sound.performance?.()
  for(let i=0;i<3;i++){
    const u=!s.concert?0:s.reduced?1:clamp((t-crossing-.36*(2-i))/2.35)
    const walking=u>0&&u<1
    const x=[70,172,286][i]+u*(1233+27*i),y=488
    const h=[153,163,176][i]
    dot(c,'#340e254f',x,y,55,8)
    c.save();c.translate(x,y)
    if(walking){
      const j=Math.floor(u*26)%4,frameHeight=[330,332,351][i]
      c.rotate(Math.cos(u*40)*.036)
      g.crop('march',[222,603,958,1338][j]-179,[0,334,670][i],358,frameHeight,-h*.52,-h-Math.abs(Math.sin(u*40))*6,h*1.04,h*1.03)
    }else{
      if(u===1)c.scale(-1,1)
      if(s.reduced||!s.concert&&g.busy)g.crop('bandmates',716*i,0,716,732,-.49*h,-h,.98*h,h)
      else{
        const actor=players[i]??=window.Platform.musician(sheet,i)
        actor.pose(t,clock)
        c.drawImage(actor.frame,-.49*h,-h,.98*h,h)
      }
    }
    c.restore()
  }
}
function bridge(g){
  const {c,p}=g
  const nudge=!g.s.reduced&&g.t-handAt<2?.05*Math.sin((g.t-handAt)*pi)**2:0
  const angle=ease(g,'bridge',p.turn)
  const turned=p.turn===4?(angle>=3.998?4:angle):angle+nudge
  c.save();c.translate(1188,487);c.rotate(pi*(1-turned/4)/2)
  box(c,walnut,-766,0,770,12)
  box(c,'#dea24b',-766,1,769,4)
  for(let i=0;i<13;i++){
    c.save();c.translate(-766+59*i,9)
    box(c,walnut,-1,0,60,43)
    box(c,['#439295','#eb9d58','#f6ce84'][i%3],1,2,56,39)
    c.save();c.globalCompositeOperation='overlay';c.globalAlpha=.55
    g.crop('calce',97*i,371,64,52,1,2,56,39);c.restore()
    ink(c,'#a53d2b','M-1 7L25 -4 60 7Z')
    box(c,ivory,6,13,12,14);box(c,walnut,9,15,7,11)
    box(c,walnut,32,16,14,26);box(c,'#704334',33,19,11,23)
    pin(c,53,6,3);c.restore()
  }
  c.restore()
  for(const x of [426,1188]){
    box(c,walnut,x-12,500,24,12)
    box(c,brass,x-6,471+24*clamp(turned-3),12,24)
    pin(c,x,475+24*clamp(turned-3),8)
  }
  return turned===4
}
const flagNames=['Sun','Moon','Star']
function flags(g){
  const {c,p}=g
  const gauze=c.createLinearGradient(400,0,1180,0)
  for(let i=0;i<=20;i++)gauze.addColorStop(i/20,i%2?'#ffffff29':'#fffadd69')
  const curtain=ease(g,'curtain',p.met?141:675)
  let moon
  box(c,gauze,416,92,780,curtain-92)
  cord(c,'M416 92H1196')
  pen(c,'#f3ddba',4,`M416 ${curtain}H1196`)
  for(let i=0;i<3;i++){
    const x=416+258*i,level=ease(g,'level'+i,p.levels[i])
    const y=488-52*level
    if(i===1)moon=y-213
    const rolled=i===1&&!p.open
    const selected=p.view==='winch'&&p.selected===i
    c.save();c.translate(x,y)
    pen(c,'#3b2c5377',12,'M115 '+(675-y)+'L0 0V-162')
    if(!rolled){
      ink(c,'#33244f99','M0 0V-57L258 -109V-52Z')
      pen(c,'#30224c',6,'M0 0L258 -52')
      pen(c,'#ffe0af',2,'M0 4L258 -48')
    }
    if(selected){c.shadowColor='#fff8a3';c.shadowBlur=22}
    const pole='M115 '+(670-y)+'L14 -148V-208'
    pen(c,walnut,9,pole);pen(c,'#d29d5b',4,pole)
    if(!rolled){
      g.crop('details',[738,1458,8][i],34,706,214,8,-215,247,77)
      if(i===2){
        dot(c,'#b22914',130,-179,27)
        ink(c,'#fff1b2','M130 -206L137 -188L158 -187L142 -174L148 -154L130 -166L113 -154L118 -174L102 -187L123 -188Z')
      }
    }else{
      g.crop('details',1458,34,706,214,7,-218,43,85)
      cord(c,'M42 -140Q90 -90 74 -35')
      ink(c,'#df4f23','M65 -40H84L95 -9L77 -17L57 -6Z')
    }
    pin(c,14,-213,8);pin(c,115,670-y,12)
    if(p.view==='winch'){
      dot(c,selected?brass:walnut,130,-247,22)
      words(c,i+1,130,-239,26,selected?walnut:ivory)
    }
    c.restore()
  }
  if(p.met){
    const end='688 '+moon
    cord(c,p.tied?'M377 439L'+end:'M377 439Q524 718 '+end)
    pin(c,377,439,13)
    if(p.tied)pen(c,'#fff4bd',3,'M369 437L384 439M369 443L384 445')
  }
  cord(c,p.tied?'M377 439Q355 455 362 418C375 377 387 440 359 424Q345 409 359 394':'M377 439Q389 560 324 637')
  g.crop('details',1136,283,607,418,330,495,113,77)
  cord(c,'M375 446L370 501')
}
function handle(g){
  const {c,p}=g
  box(c,walnut,1188,332,68,13)
  box(c,brass,1188,332,68,4)
  const held=['reach','crank','landing'].includes(p.view)
  const hand=!g.s.reduced&&g.t-handAt<3
  const angle=ease(g,'handle',p.turn)*2+(hand?.21*Math.sin((g.t-handAt)*pi):0)
  c.save();c.translate(1210,274);c.rotate(angle)
  const grip=held&&c.getTransform().transformPoint({x:-22,y:4})
  pen(c,shade,11,'M0 0L-22 4')
  dot(c,shade,-22,4,8)
  if(hand){
    c.translate(3,-1);c.scale(.48,.48)
    ink(c,shade,'M-43 10Q-25 5 -33 0L-50 2L-65 -6Q-72 -10 -67 1L-59 7Q-79 1 -72 12L-62 16Q-78 15 -66 22L-56 25L-57 43L-40 43Z')
  }
  c.restore()
  pin(c,1210,274,11)
  return grip
}
function turnCrank(g,x,y,grip){
  const {c}=g,z=133/397
  const lean=clamp((Math.hypot(grip.x-x-12,grip.y-y+85)-33)/91,0,.26)
  c.save();c.translate(x,y);c.scale(z,z)
  dot(c,'#30152e4f',0,-1,102,14)
  c.rotate(lean)
  c.save();c.translate(35,-253)
  const {x:dx,y:dy}=c.getTransform().inverse().transformPoint(grip)
  const reach=Math.hypot(dx,dy),bend=Math.acos(clamp(reach/107))
  const length=Math.max(107,reach)/2
  c.rotate(Math.atan2(dy,dx)+bend)
  g.crop('steps',1153,139,50,51,0,-26,length+4,51)
  c.translate(length,0);c.rotate(.31-2*bend)
  g.crop('steps',1196,127,82,63,-4,-38,82*length/60,63)
  c.restore()
  c.clip(new Path2D('M-231 -418H210V-292H85V-279H39V-226H210V22H-231Z'))
  g.crop('steps',887,0,441,440,-231,-418,441,440)
  c.restore()
}
function converse(g){
  const {p,s}=g
  const enzo=s.procession?2011:557
  const answer=lines=>g.say(lines,()=>{
    p.met=true;g.goal(575,1706);g.note(1606);g.music('rehearsal')
  })
  g.say([553],()=>{
    g.music(null)
    g.say([554,555,enzo,558,559],()=>{
    g.sound.note(1);g.sound.note(2,.5)
    g.say([560,561,562],()=>{
      handAt=g.t
      g.say([564],()=>g.choose(566,[[567,()=>answer([567,568,569])],[570,()=>answer([570,571,572,573])]]))
    })
    })
  })
}
function cross(g){
  const {p}=g
  const step=p.step
  if(step===1&&!p.open)return g.say([593])
  if(p.levels[step]!==step)return g.say([step===2?595:594])
  if(!p.tied&&!g.s.concert){
    p.levels[1]=0
    return g.say([597])
  }
  p.step++;g.sound.step?.(true)
}
function lower(g){
  if(++g.p.turn<4){g.sound.note(g.p.turn);return}
  g.p.view='landing'
}
function hop(g){
  g.p.step=0
  animation.jumping=true
}
function concert(g){
  g.s.concert=true;g.p.view=''
  hop(g)
  scenes.bandstand.title='The bandstand'
  crossing=g.t;g.note(1607);g.mainGoal();g.music(null);g.save()
  g.say([604,606,607],()=>{
    g.music('concert')
    g.say([609],()=>g.trace('band'))
  })
}
function walkBridge(g,level,grip){
  const {p,s,c}=g
  // Negative distance follows the deck from the stage to the foot of the shadows.
  const stage=-861,star=771
  const target=animation.jumping?star+280:s.concert&&!p.step?stage:p.step*257
  const prev=animation.distance??target
  const pace=g.dt*650
  const d=animation.distance=s.reduced?target:prev+clamp(target-prev,-pace,pace)
  const jump=clamp((d-star)/280)
  const x=386+Math.abs(Math.min(star,d))+90*jump
  const y=488-clamp((d-30)/258,0,3)*52*(1-jump)-68*Math.sin(pi*jump)
  const walking=d!==target
  if(jump===1){animation.distance=stage;animation.jumping=false}
  if(d>0&&jump===0)c.filter='brightness(.31) sepia(.35) hue-rotate(206deg)'
  if(p.view!=='encore'){
    if(jump>0&&jump<1){
      dot(c,'#30152e4f',x,488,33,5)
      c.save();c.translate(x,y);c.scale(133/397,133/397)
      g.crop('steps',444,445,441,440,-238,-415,441,440)
      c.restore()
    }else if(grip&&d===star)turnCrank(g,x+7,y,grip)
    else g.nina(x,y,133,walking&&Math.abs(prev)>Math.abs(d)?-1:1,walking)
  }
  if(p.view==='landing'&&level&&d===star&&!g.busy)concert(g)
}
scenes.bandstand={
  title:'The footbridge',
  unsafe(g){return !!(g.p.step||g.p.view)},
  enter(g){
    const {p,s}=g
    this.title=s.concert?'The bandstand':'The footbridge'
    p.levels??=[2,0,1];p.selected??=0;p.turn??=0;p.step??=0
    animation={scene:p}
    crossing=-100
    g.music(s.concert?'concert':'rehearsal')
    if(!s.concert)g.goal(p.met?575:482,p.open?1707:1706)
    else g.mainGoal()
  },
  draw(g){
    const {c,p}=g
    c.save()
    if(p.view==='encore'){c.scale(2.95,2.95);c.translate(-1105,-248)}
    g.cover('band')
    flags(g)
    const level=bridge(g)
    const grip=handle(g)
    trio(g)
    walkBridge(g,level,grip)
    c.restore()
  },
  actions(g){
    const {p,s}=g
    const leave=()=>p.view=''
    const alternate=(k,name,view)=>[k,name,()=>p.view=view]
    if(p.view==='landing')return []
    if(p.view==='encore')return [['f','Step away',leave]]
    if(p.view==='reach')return [alternate('f',601,'crank'),back(leave)]
    if(p.view==='crank')return [
      ['arrowleft','Raise',()=>{if(p.turn){p.turn--;g.sound.note(0)}}],
      ['arrowright','Lower',()=>lower(g)],['f','Let go',leave]]
    if(p.view==='winch'){
      const move=d=>{const i=p.selected;p.levels[i]=clamp(p.levels[i]+d,0,2);g.sound.note(i*2+p.levels[i])}
      return [['arrowleft','Previous flag',()=>p.selected=(p.selected+2)%3],['arrowright','Next flag',()=>p.selected=(p.selected+1)%3],
        ['arrowup','Raise '+flagNames[p.selected],()=>move(1)],['arrowdown','Lower '+flagNames[p.selected],()=>move(-1)],['f','Let go',leave]]
    }
    if(p.step)return [
      p.step<3?['f','Step onto the '+flagNames[p.step].toLowerCase(),()=>cross(g)]:
        s.concert?['f','Step onto the stage',()=>hop(g)]:alternate('f',599,'reach'),
      ['esc','Step back',()=>p.step--]]
    if(s.concert){
      const actions=[['f',610,()=>{p.view='encore';g.sound.song('concert')}],['2',612,()=>g.say([613])],['3',591,()=>cross(g)],piazza(g)]
      if(!s.below&&!s.traced.includes('band')){
        actions[0][0]='1';actions.unshift(['f',805,()=>g.trace('band')])
      }
      return actions
    }
    if(!p.met)return [['f',551,()=>converse(g)],['1',576,()=>g.say([577])],piazza(g)]
    const a=[alternate('f',586,'winch'),['1',591,()=>cross(g)]]
    if(!p.open)a.push(['2',p.examined?580:578,()=>{
      if(p.examined){p.open=true;g.sound.page();g.goal(575,1707)}
      else p.examined=true
    }])
    if(!p.tied)a.push(['3',581,()=>{p.tied=true;g.sound.step?.(false)}])
    return [...a,piazza(g)]
  },
  key(g,k){
    if(g.p.view==='landing')return k==='esc'
    if(g.p.view==='winch'&&['1','2','3'].includes(k)){g.p.selected=+k-1;return true}
    if(g.p.view==='encore'&&k.startsWith('arrow')||k==='esc'&&g.p.view){g.p.view='';return true}
  },
  click(g,x,y){
    const {p}=g
    if(p.view==='winch'&&x>=416&&x<1190){p.selected=Math.floor((x-416)/258);return true}
    if(p.view==='crank')return run(this,g,x>1120?'arrowright':'arrowleft')
    if(!p.view&&p.met&&!p.step&&!g.s.concert){
      if(x>674&&x<932&&!p.open)return run(this,g,'2')
      if(x<380&&y>568)return run(this,g,'3')
      if(x>=416&&y<493)return run(this,g,'1')
    }
    return run(this,g,'f')
  }
}

const sea='#14616b',rust='#b9391c'
const sheet={x:294,y:100,w:1030,h:515}
const rack={x:332,y:281,w:306}
let pressAt=-100
function stairs(c,x,y,scale,color){
  c.save();c.translate(x,y);c.scale(scale,scale)
  for(let i=0;i<10;i++){
    c.translate(40,-18)
    box(c,color,-40,0,40,18)
    ink(c,color,'M-40 17H2V49Z')
    box(c,color,-41,-3,43,5)
    if(i%2===0)box(c,color,-34,-37,4,40)
  }
  pen(c,color,5,'M-400 145L-30 -20')
  c.restore()
}
function proof(g,finished,rack=false){
  const {c,p}=g
  const x=812+(finished?0:58*ease(g,'model',p.slide))
  const scale=finished?1:.55+ease(g,'lamp',p.lamp)*.15
  const lx=1570-(scale-.55)*220
  box(c,walnut,sheet.x+6,sheet.y+10,sheet.w,sheet.h)
  box(c,ivory,sheet.x,sheet.y,sheet.w,sheet.h)
  if(!rack&&p.back){
    words(c,g.line(542),sheet.x+sheet.w/2,370,48,sea)
    return
  }
  box(c,sea,316,122,986,470)
  box(c,'#fff2c9',322,128,974,458)
  c.save();c.globalAlpha=.7
  g.crop('card',746,293,485,375,325,128,968,372)
  box(c,'#ffedbd77',325,128,968,372)
  c.restore()
  for(const [hx,hy,w] of [[327,460,285],[1012,280,281]]){
    box(c,sea,hx,hy,w,500-hy)
    for(let i=0;i<w-12;i+=15)box(c,rust,hx+i,hy+5,10,6)
    for(let i=0;i<w-30;i+=55){
      box(c,ivory,hx+14+i,hy+19,23,20)
      box(c,sea,hx+24+i,hy+19,3,20)
    }
  }
  ink(c,ivory,'M1044 399Q1112 326 1189 381L1232 344V428L1190 396Q1116 449 1044 399Z')
  dot(c,sea,1085,386,8)
  for(let i=0;i<5;i++)pen(c,sea,4,`M${1110+i*12} 374q20 20 0 30`)
  for(const [sx,sy] of [[612,460],[1012,280]])dot(c,rust,sx,sy,8)
  if(!rack&&!finished){
    const beam=c.createLinearGradient(lx-72,0,259,0)
    beam.addColorStop(0,'#fff28faa');beam.addColorStop(.42,'#ffeb744a');beam.addColorStop(1,'#fffca609')
    ink(c,beam,`M${lx-72} 276L1293 174L325 128V500H1293L${lx-72} 416Z`)
  }
  c.save();c.globalAlpha=finished?1:.73
  c.beginPath();c.rect(325,128,968,372);c.clip()
  if(!rack||finished)stairs(c,x-200*scale,370+90*scale,scale,finished?rust:shade)
  c.restore()
  words(c,g.line(541),815,561,38,sea)
  if(rack)return
  if(finished){
    c.save();c.translate(1257,547);c.rotate(-.41)
    for(let i=0;i<7;i++)pen(c,'#a82819a9',1.6,`M${i*2+2} 1a${i*2+3} ${i*3+3} 0 1 1 0 -6`)
    c.restore()
    if(g.t<pressAt+.65&&!g.s.reduced){
      const u=Math.sin((g.t-pressAt)*pi/.65)
      box(c,walnut,288,89,1051,537*u)
      box(c,brass,290,91+530*u,1046,5)
    }
    return
  }
  box(c,walnut,439,722,790,31);box(c,'#c88641',449,725,770,7)
  pen(c,walnut,20,`M1502 746L1610 486L${lx} 346`);pin(c,1610,486,19)
  pen(c,brass,3,`M1498 746L1606 486L${lx-4} 346`)
  dot(c,walnut,1500,749,86,18)
  c.save();c.translate(lx,346);c.rotate(pi/2)
  const porcelain=c.createLinearGradient(-70,0,70,0)
  porcelain.addColorStop(0,'#0c2f36');porcelain.addColorStop(.72,'#40978c');porcelain.addColorStop(1,'#14403a')
  ink(c,porcelain,'M-82 72Q-64 -20 0 -20Q60 -20 81 72Z')
  pin(c,0,-17,14)
  dot(c,brass,0,72,83,15)
  dot(c,ivory,0,72,67,11)
  c.restore()
  stairs(c,x-64,715,.32,walnut);stairs(c,x-64,710,.32,'#de9849')
}
function typeDrawer(g){
  const {c}=g
  box(c,walnut,340,120,993,540)
  box(c,'#af6738',355,135,963,510)
  box(c,brass,589,160,495,160)
  box(c,'#bbcdd0',603,174,467,132)
  words(c,g.line(531),836,271,86,shade)
  const letters='MIRELLAFNAOYRZANINSUTE'
  for(let i=0;i<22;i++){
    c.save();c.translate(414+i%11*84,399+Math.floor(i/11)*132)
    box(c,walnut,-40,-53,80,118);box(c,'#7d4420',-35,-50,70,101)
    c.scale(-1,1);words(c,letters[i],0,25,72,brass)
    c.restore()
  }
}
function print(g){
  const {p}=g
  if(p.slide||p.lamp!==3)return g.say([539])
  p.printed=true;pressAt=g.t;g.sound.page();g.note(1615);g.mainGoal()
  g.say([543,544])
}
function printer(g){
  const {c}=g
  function shadeAcross(x,y,w,h,...colors){
    const shade=c.createLinearGradient(x,y,x+w,y+h)
    colors.forEach((color,i)=>shade.addColorStop(i/(colors.length-1),color))
    return shade
  }
  const skin=shadeAcross(32,67,79,51,'#ffdb91','#f5ac6c','#ce6648','#934038')
  const dark=shadeAcross(4,19,116,68,'#371f23','#733924','#492319','#2e1e20')
  const cotton=shadeAcross(65,124,68,98,'#fff7cb','#ffdb96','#bf7447')
  function shape(color,path){
    ink(c,color,path)
    c.save();c.clip(new Path2D(path))
    c.globalAlpha=.42;c.globalCompositeOperation='overlay'
    g.crop('calce',410,196,520,990,-20,0,260,495)
    c.restore()
    pen(c,'#572519a6',1.8,path)
  }
  c.save();c.translate(1118,396);c.scale(1.12,1.12);c.translate(0,-113)
  dot(c,'#291d3088',112,495,127,17)
  shape(shadeAcross(0,405,0,68,'#81372d','#e08555','#f7ad6d'),'M72 365L61 469L86 479L123 372M138 389L170 481L194 470L174 374')
  shape(dark,'M54 460Q18 477 20 487L86 491L89 464Q72 472 54 460ZM161 466Q126 477 130 492L201 494L196 462Q179 471 161 466Z')
  pen(c,'#ae6540',3,'M31 480L60 472M148 480L171 475')
  const fabric=shadeAcross(48,290,186,2,'#6d211f','#a0301c','#d84921','#ee6b1d','#a6371d')
  shape(fabric,'M76 226Q39 269 28 410Q97 439 234 408Q209 302 157 223Z')
  ink(c,'#70182560','M132 280Q144 389 165 416L130 418ZM170 268Q203 373 213 411L192 415Z')
  pen(c,'#ffb856',4,'M31 395Q116 426 231 395')
  shape(cotton,'M91 109Q51 119 48 175L69 233L165 228Q187 134 122 111Z')
  shape(shadeAcross(38,266,98,22,'#36867a',sea,'#114653','#153139'),'M77 117L66 159L51 172L68 227Q23 287 22 369L116 389Q109 267 162 233L94 219L88 116Z')
  pen(c,brass,4,'M71 222L171 227M35 352L107 368')
  pen(c,'#e9d6a7',3,'M61 265L103 279L89 315Q44 312 61 265')
  c.save();c.translate(94,122);c.rotate(g.s.reduced?0:.038*Math.sin(g.t*2.4));c.translate(-94,-122)
  shape(skin,'M45 51Q27 75 33 85L20 102L35 103Q37 129 70 127L86 140L113 112L110 59Z')
  shape(dark,'M31 79C-1 33 60 -4 113 20Q164 51 116 112L91 91L69 54Q54 74 31 79Z')
  dot(c,dark,143,41,28)
  pen(c,'#cd7e3e75',3,'M36 64Q44 37 91 29M26 53Q46 20 83 21M76 47Q88 76 105 81M135 21Q157 18 165 41')
  shape('#e09a31','M115 21L140 4L146 17L129 26Q126 72 80 86Q114 51 115 21Z')
  dot(c,skin,88,91,10,12);pin(c,90,103,5)
  dot(c,'#fff0ce64',45,91,13,11);dot(c,dark,41,90,4,6)
  pen(c,dark,2,'M59 88L83 82M32 90A13 11 0 1 0 58 90A13 11 0 1 0 32 90')
  pen(c,rust,3,'M37 111Q47 116 57 106')
  dot(c,'#d43c303e',66,104,10,6)
  c.restore()
  shape(shadeAcross(44,129,-15,30,'#ffcb86','#ed935c','#9c4839'),'M130 161Q77 151 20 122L12 105Q8 94 -1 98L-14 109L-5 124L9 130Q99 206 136 193Z')
  shape(cotton,'M144 126Q185 143 151 202L93 196L100 142L115 145Q125 122 144 126Z')
  ink(c,'#ffedb4','M118 153Q145 101 161 155Q145 129 118 153M103 147L109 147L100 174Z')
  pen(c,'#c08c54',3,'M114 149L108 177M142 191L121 184M-6 108L4 115M-10 115L0 122')
  pin(c,0,113,10)
  c.restore()
}
scenes.printshop={
  title:'Ada’s Print Shop',
  unsafe(g){return !!g.p.view},
  enter(g){
    g.p.lamp??=0;g.p.slide??=-3
    if(!g.p.printed)g.goal(536,1831)
    else g.mainGoal()
  },
  draw(g){
    const {p,c}=g
    g.cover('shop')
    printer(g)
    g.nina(584,783,274)
    const scale=rack.w/sheet.w
    box(c,'#c19057',rack.x,269,rack.w,180)
    c.save();c.translate(rack.x,rack.y);c.scale(scale,scale);c.translate(-sheet.x,-sheet.y)
    proof(g,p.printed,true);c.restore()
    for(const x of [349,537,626])g.crop('shop',x-8,238,16,50,x-8,238,16,50)
    if(!p.view)return
    box(c,'#170f25aa',0,0,1672,941)
    if(p.view==='type')typeDrawer(g)
    if(p.view==='poster'){
      c.save();c.translate(835,363);c.rotate(-.04)
      box(c,ivory,-395,-252,790,504)
      box(c,sea,-380,-238,760,474);box(c,ivory,-372,-230,744,458)
      g.crop('stamp',0,57,1620,443,-359,-219,718,194)
      words(c,'Mirella’s Festival',0,58,66,sea);words(c,'of the Second Sunsent',0,140,60,rust)
      c.restore()
    }
    if(p.view==='press')proof(g,p.printed)
  },
  actions(g){
    const {p}=g,leave=()=>{p.view='';p.back=false}
    if(p.view==='press'){
      if(p.printed)return [['f',p.back?'Turn it back':332,()=>p.back=!p.back],
        ...p.kept?[]:[['1',545,()=>{p.kept=true;g.note(1614);leave()}]],back(leave)]
      return [['arrowleft','Slide left',()=>p.slide=clamp(p.slide-1,-4,4)],['arrowright','Slide right',()=>p.slide=clamp(p.slide+1,-4,4)],
        ['arrowup','Lamp closer',()=>p.lamp=clamp(p.lamp+1,0,5)],['arrowdown','Lamp back',()=>p.lamp=clamp(p.lamp-1,0,5)],['f','Print',()=>print(g)],back(leave)]
    }
    if(p.view)return [['f','Put it back',leave]]
    return [['f',p.printed?(p.kept?546:541):534,()=>p.view='press'],
      ['1',522,()=>g.say([523],()=>{p.view='poster';g.say([526,527])})],
      ['2',529,()=>{p.view='type';g.say([532])}],piazza(g)]
  },
  click(g,x,y){
    if(!g.p.view&&x>=rack.x&&x<=rack.x+rack.w&&y>=rack.y&&y<=rack.y+rack.w*sheet.h/sheet.w)return run(this,g,'f')
    if(g.p.view==='press'&&!g.p.printed)return run(this,g,x>1270?(y>552?'arrowdown':'arrowup'):x>812+g.p.slide*58?'arrowright':'arrowleft')
    return run(this,g,g.p.view?'f':x<290?'esc':x<660||x>1110&&x<1340?'1':x>1340?'2':'f')
  }
}

function sails(c,x,y,a,size,shadow){
  c.save();c.translate(x,y);c.rotate(a);c.scale(size,size)
  for(let i=0;i<4;i++){
    c.rotate(pi/2)
    ink(c,shadow?shade:ivory,'M69 0L257 -65L257 0Z')
    pen(c,shadow?shade:walnut,9,'M0 0H267')
    if(!shadow){
      pen(c,rust,7,'M230 -55V0M244 -59V0')
      pen(c,'#b77939',3,'M193 -42V0M153 -28V0M113 -14V0')
    }
  }
  if(shadow)dot(c,shade,0,0,24)
  else pin(c,0,0,24)
  c.restore()
}
function kite(c,x,y,a,shadow,tug=0){
  c.save();c.translate(x,y);c.rotate(a)
  ink(c,shadow?shade:ivory,'M0 -62L-67 -3L0 91L67 -3Z')
  ink(c,shadow?shade:'#d63329','M0 -62L-67 -3H67L0 91Z')
  pen(c,shadow?shade:walnut,2,'M0 -62V93M-67 -3H67')
  for(const dir of [-1,1]){
    c.save();c.scale(dir,1)
    if(dir===1)c.transform(1,0,-.48*tug,1+.28*tug,41*tug,-24*tug)
    const tail='M0 86C-10 124 64 122 40 158Q25 186 66 208'
    pen(c,shadow?shade:dir>0?'#1476bf':'#d63329',dir>0?19:11,tail)
    if(!shadow&&dir>0)for(const [xx,yy] of [[7,106],[33,127],[40,158],[42,186]])words(c,'★',xx,yy+6,18,ivory)
    c.restore()
  }
  c.restore()
}
let flightAt=-100,descentAt=-100
function gate(g){
  const {c}=g
  dot(c,'#601c296b',538,684,130,7)
  c.save();c.translate(538,684);c.scale(.43,.43);c.translate(-1151,-982)
  c.clip(new Path2D(`M878 982V921L854 919L868 885Q797 850 863 774L862 750
    Q779 752 830 685L874 649Q807 598 891 605L905 591Q892 542 920 543
    Q943 543 930 588L954 598Q984 524 1053 552L1104 582L1081 616
    L1127 582L1151 516L1175 582L1215 614L1199 580Q1255 536 1313 554
    L1351 592L1372 588Q1358 544 1385 543Q1408 543 1397 589L1424 608
    Q1487 613 1435 653Q1536 702 1458 765L1434 763Q1497 840 1431 867
    L1424 897V982H1338V961H966V982Z`))
  g.crop('porters',788,504,740,490,788,504,740,490)
  c.restore()
}
function holdKite(g,x,y,dir){
  const {c}=g
  c.save();c.translate(x,y);c.scale(dir*145/397,145/397)
  dot(c,'#30152e4f',0,-1,102,14)
  g.crop('steps',887,0,441,440,-231,-418,441,440)
  c.restore()
}
function tower(g,a){
  const {c}=g
  const walls='M102 690L171 359H354L420 690Z'
  c.save();c.clip(new Path2D(walls))
  g.crop('calce',215,579,450,470,100,358,330,350)
  const light=c.createLinearGradient(113,0,409,0)
  light.addColorStop(0,'#84331d8f');light.addColorStop(.58,'#fdebbea8');light.addColorStop(1,'#ffefc8de')
  box(c,light,100,360,335,330)
  box(c,'#75321486',100,358,340,18)
  c.restore()
  c.save();c.clip(new Path2D('M132 356L264 206L392 356Z'))
  for(let y=198;y<356;y+=13)for(let x=132;x<393;x+=18){
    const col=(y+x)%4?'#bc532f':'#e57e37'
    box(c,'#812a11',x,y,18,13)
    dot(c,col,x+9,y+4,9,7)
    dot(c,'#faae5b',x+12,y+2,5,2)
  }
  c.restore()
  pen(c,walnut,7,'M126 357H398')
  pin(c,264,206,10)
  ink(c,walnut,'M211 690V580A54 54 0 0 1 319 580V690Z')
  for(let i=0;i<6;i++){
    const x=218+i*16
    const y=585-Math.sqrt(2200-(x-257)**2)
    box(c,i%2?'#28616b':'#20545b',x,y,15,689-y)
  }
  for(const y of [582,658]){box(c,walnut,215,y,100,8);pin(c,225,y+3,4);pin(c,305,y+3,4)}
  pin(c,237,621,7)
  dot(c,walnut,264,454,24);dot(c,sea,264,454,20)
  pen(c,ivory,5,'M264 432V476M242 454H286')
  sails(c,261,363,a,.93,false)
}
function mill(g){
  const {c,p,s}=g
  const t=s.reduced?0:g.t
  const cut=s.reduced?1:clamp((g.t-descentAt)/.42)
  const upstairs=p.up||cut<.5
  const a=p.angle*pi/12
  g.cover('limonaia')
  g.image('calce',491,160,1181,800)
  g.crop('garden',502,728,845,74,491,134,1181,67)
  g.crop('garden',0,737,1672,204,0,676,1672,265)
  g.crop('garden',502,728,845,74,1010,248,662,66)
  g.crop('orchard',46,0,775,524,1213,-93,524,360)
  tower(g,a)
  gate(g)
  c.save();c.globalAlpha=.57
  sails(c,842,437,a,1,true);c.restore()
  cord(c,'M721 158Q713 455 746 642M1167 157L1168 240')
  pin(c,746,642,13);pin(c,1168,240,13)
  const x=p.riding?842+239*Math.cos(a):upstairs?1229:s.kite?586:757
  const y=p.riding?437+239*Math.sin(a):upstairs?268:s.kite?694:676
  if(s.kite||p.flight||p.tied){
    const flying=p.flight||p.tied
    const tied=p.tied&&!upstairs
    const tug=s.reduced?0:Math.max(0,1-Math.abs(g.t-flightAt-1.44)*3)
    const kx=flying?600+ease(g,'string',p.drift??0)+34*Math.sin(t):x+151
    const ky=flying?163+17*Math.cos(t)+23*tug:upstairs?162:y-128
    if(flying){
      c.save();c.globalAlpha=.48
      kite(c,kx+532,ky+181,-.24,true)
      kite(c,kx+818,ky+198,.24,true,tug)
      c.restore()
    }
    const handX=x+(flying?-48:48), handY=y-98
    const bend=flying?(upstairs?'812 289':'442 366'):`${x+89} ${y-89}`
    const string=`M${handX} ${handY}Q${bend} ${kx} ${ky}`
    pen(c,'#47293e8c',5,string);pen(c,ivory,3,string)
    if(tied){
      pin(c,handX,handY,6)
      g.nina(x,y,145,-1)
    }else holdKite(g,x,y,flying?-1:1)
    kite(c,kx,ky,-.22+.19*Math.sin(t),false,tug)
  }else{
    g.nina(x,y,145)
    kite(c,1382,162,-.38,false)
  }
  if(cut<1){
    c.save();c.globalAlpha=clamp(1.35-3*Math.abs(.5-cut))
    box(c,'#32162c',0,0,1672,941);c.restore()
  }
}
function dock(g){
  const {p}=g
  p.rotating=false
  if(!p.riding&&p.angle===6)p.view=''
  g.refresh();g.save()
}
scenes.windmill={
  title:'Windmill Hill',
  unsafe(g){return !!(g.p.riding||g.p.view||g.p.flight||g.p.up)},
  enter(g){
    descentAt=-100
    g.p.angle??=2
    if(!g.s.kite)g.goal(361,1827);else g.mainGoal()
  },
  draw(g){
    const {p}=g
    if(p.rotating&&!g.busy){
      const end=p.riding?-3:6
      p.angle+=Math.sign(end-p.angle)*Math.min(Math.abs(end-p.angle),g.dt*2.8)
      if(Math.abs(p.angle-end)<.001)dock(g)
    }
    mill(g)
  },
  actions(g){
    const {p,s}=g
    const exit=['esc',368,()=>{const name=s.windReturn||'garden';delete s.windReturn;g.mainGoal();g.go(name)}]
    const fly=()=>{p.flight=true;p.tied=false;s.kiteTied=false;flightAt=g.t}
    const descend=()=>{if(p.up)descentAt=g.t;p.up=false}
    const steer=d=>p.drift=clamp((p.drift??0)+60*d,-120,90)
    if(p.flight)return [['arrowleft','Tug left',()=>steer(-1)],['arrowright','Tug right',()=>steer(1)],
      ['f',366,()=>{descend();p.flight=false;p.tied=true;s.kiteTied=true}]]
    if(p.up)return [s.kite?['f',364,fly]:['f',361,()=>{s.kite=true;g.note(1603);g.mainGoal();g.say([363])}],
      ['esc',367,()=>{descend();p.angle=0}]]
    if(s.kite)return [['f',p.tied?370:364,fly],exit]
    if(p.view==='cord'||p.riding){
      const stop=()=>p.rotating=false
      const move=d=>{
        stop();p.angle=clamp(Math.round(p.angle)+d,p.riding?-3:0,6)
        if(p.angle===6&&!p.riding)p.view=''
      }
      return [
        ['arrowleft','Turn back',()=>move(-1)],['arrowright','Turn ahead',()=>move(1)],
        p.riding&&p.angle===-3?['f',360,()=>{p.riding=false;p.up=true;p.view=''}]:
          ['f',p.rotating?'Stop':359,()=>p.rotating=!p.rotating],
        ['esc',p.riding?'Back to the step':'Let go',()=>{stop();if(p.riding)p.angle=6;p.riding=false;p.view=''}]]
    }
    return [
      p.angle===6?['f',357,()=>{p.riding=true}]:['f',p.released?359:354,()=>{p.released=true;p.view='cord';p.rotating=true}],
      ['1',352,()=>g.say([353])],['2','Read the sign',()=>g.say([351])],exit]
  },
  click(g,x,y){
    return run(this,g,x>1220&&y<300&&!g.p.riding&&!g.p.up&&!g.s.kite?'1':'f')
  }
}

})()
