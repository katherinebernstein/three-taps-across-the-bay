'use strict'
function paintings(media,decode){
  // Share each sheet across the village and the illustrated scenes to limit peak decode memory.
  const sheets=new Map(),decoders=Array(4).fill(Promise.resolve()),recovered=new Map()
  const image=name=>media?.[name]??recovered.get(name)??'art/'+name+'.png'
  async function load(name){
    const src=image(name)
    try{return await decode(src)}catch(error){
      if(media?.[name])throw error
      // A single failed sheet would otherwise switch the whole visit to the illustrated village.
      const retry=src+'?retry=1'
      const img=await decode(retry)
      recovered.set(name,retry)
      return img
    }
  }
  function picture(name){
    if(!sheets.has(name)){
      const task=decoders.shift().then(()=>load(name))
      sheets.set(name,task)
      decoders.push(task.catch(()=>sheets.delete(name)))
    }
    return sheets.get(name)
  }
  return {image,picture}
}
if(typeof module!=='undefined')module.exports=paintings
const Paint = typeof document!=='undefined' && (() => {
  const W=1672,H=941, canvas=document.getElementById('scene'), c=canvas.getContext('2d',{alpha:false})
  const names='summer nina climb march walkcat shop proof details home landing dinner garden band wall piazza props steps bandmates concert stamp card lens glass wave signal watch station night passage'.split(' ')
  const art={},silhouettes={}, V=Village, {clamp}=V, tau=2*Math.PI
  const {image,picture}=paintings(window.MEDIA,async src=>{
    const img=new Image()
    img.src=src
    try{await img.decode()}catch(error){
      if(!img.complete||!img.naturalWidth)throw error
    }
    return img
  })
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const sprites=[[0,0,443,440,248,417],[444,0,442,440,689,417],[887,0,440,440,1118,418],[1328,0,446,440,1511,403],[0,445,443,442,235,860],[444,445,442,442,682,860],[887,445,440,442,1122,860],[1328,445,446,442,1560,860]]
  const climbing=[[226,395],[668,395],[1109,398],[1557,391],[218,817],[655,832],[1103,826],[1547,835]].map(([x,y],i)=>[Math.floor(i%4*443.5),i<4?0:444,443,443,x,y])
  const load=Promise.all(names.map(async name=>{
    const img=art[name]=await picture(name)
    if(['steps','props','climb','walkcat'].includes(name)){
      const shade=document.createElement('canvas')
      shade.width=img.width;shade.height=img.height
      const ctx=shade.getContext('2d')
      ctx.drawImage(img,0,0)
      ctx.globalCompositeOperation='source-in'
      ctx.fillStyle='#452241';ctx.fillRect(0,0,img.width,img.height)
      silhouettes[name]=shade
    }
  }))
  const ellipse=(x,y,w,h,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill()}
  const stroke=(path,color,width)=>{c.strokeStyle=color;c.lineWidth=width;c.stroke(path)}
  // The crouching frame includes another cat at ground level. Only its petting arm fits the slope.
  const petArm=new Path2D('M-6 -12L24 -29H100V1L82 -2L72 -4L58 0L30 25H-6Z')
  const petBody=new Path2D('M887 0H1210V140H1185L1175 178V440H887Z')
  function pose(image,frame,armAngle,c=canvas.getContext("2d")){
    const [sx,sy,w,h,px,py]=frame
    if(armAngle===null){
      c.drawImage(image,sx,sy,w,h,sx-px,sy-py,w,h)
      return
    }
    c.save()
    c.translate(1173-px,162-py)
    c.rotate(armAngle)
    c.clip(petArm)
    c.drawImage(image,1559,239,106,54,-6,-29,106,54)
    c.restore()
    c.save()
    c.translate(-px,-py)
    c.clip(petBody)
    c.drawImage(image,sx,sy,w,h,sx,sy,w,h)
    c.restore()
  }
  function cast(x,y,sheet,scale,frame,mirror,wall,armAngle){
    c.save();c.translate(x,y)
    c.globalAlpha=wall?.36:.29
    if(wall)c.transform(.84,-.09,.55,.55,-29,18)
    else c.transform(.90,0,.99,-.19,0,0)
    c.scale(scale*mirror,scale)
    pose(silhouettes[sheet],frame,armAngle)
    c.restore()
  }
  function girl(s,a,t){
    const high=s.area==='wall'&&s.high
    const h={home:252,wall:188,band:143,garden:190,piazza:164,shop:202,station:317,night:334}[s.area]
    const x=s.x,y=V.floor(s)+(a.lift||0)
    const stride=a.walking?4+Math.floor(a.distance/(h*.189))%4:0
    const sloped=high||(s.area==='piazza'&&x>1450)||(s.area==='wall'&&x<235)||(s.area==='home'&&x<V.terraceLanding)
    const stairs=sloped&&stride&&!a.pet&&!a.reach
    const rising=V.floor(s,x+s.facing)<V.floor(s,x)
    const sheet=stairs?'climb':'steps'
    const frame=stairs?climbing[stride%4+(rising?0:4)]:sprites[a.pet||a.reach?2:stride || (a.look?1:0)]
    const armAngle=a.pet?-.65+(reduced?0:.085*Math.sin((t-a.petStarted)*7.66)):null
    const scale=h/397
    const step=(stride===4||stride===6)?1:0
    const yy=y+step*2
    cast(x,yy,sheet,scale,frame,s.facing,high,armAngle)
    c.save();c.translate(x,yy)
    ellipse(0,y-yy,scale*100,scale*12,'#36193234')
    c.scale(scale*s.facing,scale)
    const shift=(!stride&&!reduced)?Math.sin(t*2)*1.85:0
    c.translate(0,shift)
    if(s.area==='night')c.filter='brightness(.86) saturate(.9)'
    pose(art[sheet],frame,armAngle)
    c.restore()
  }
  function cat(x,y,moving,t){
    const j=Math.floor(t*8)%4
    const sh=moving?[Math.floor(j*443.5),444,443,443,-75,-101,144,144]:[1200,510,270,328,-43,-117,104,126]
    const sheet=moving?'walkcat':'props'
    c.save();c.translate(x,y-(moving?Math.abs(Math.sin(t*10))*5:0))
    c.save();c.transform(.81,0,.51,.65,-17,11);c.globalAlpha=.38
    c.drawImage(silhouettes[sheet],...sh);c.restore()
    c.drawImage(art[sheet],...sh);c.restore()
  }
  function cloth(x,y,size,t=0){
    c.save();c.translate(x,y);c.rotate(.047*Math.sin(t*1.56))
    c.drawImage(art.props,42,17,742,455,-size*.5,0,size,size*.613)
    c.restore()
  }
  function wheel(x,y,r,angle){
    c.save();c.translate(x,y);c.rotate(angle)
    c.shadowColor='#3c1a2270';c.shadowOffsetX=-7;c.shadowOffsetY=6;c.shadowBlur=5
    c.drawImage(art.details,1136,283,607,418,-1.12*r,-1.095*r,3.15*r,2.17*r)
    c.restore()
  }
  const mask=document.createElement('canvas')
  mask.width=W;mask.height=H
  const m=mask.getContext('2d')
  let maskAt=-1
  function awning(q){
    const {tip,hinge,height,width,far,z}=V.canopy(q)
    if(q!==maskAt){
      maskAt=q;m.clearRect(0,0,W,H)
      m.save();m.lineCap='round';m.lineJoin='round'
      m.fillStyle=m.strokeStyle='#45296d'
      m.beginPath();m.moveTo(hinge,height);m.lineTo(tip.x,tip.y)
      m.lineTo(tip.x,tip.y+39)
      for(let i=0;i<8;i++)m.quadraticCurveTo(tip.x+width/8*(i+.5),tip.y+66,tip.x+width/8*(i+1),tip.y+39)
      m.lineTo(tip.x+width,tip.y);m.lineTo(hinge+width,height+13);m.closePath();m.fill()
      for(const dx of [0,width-8]){
        m.lineWidth=7;m.beginPath()
        m.moveTo(hinge+dx,height+211);m.lineTo(tip.x+dx,tip.y+11);m.stroke()
        m.beginPath();m.arc(tip.x+dx,tip.y+11,7,0,tau);m.fill()
      }
      m.restore()
    }
    c.save();c.globalCompositeOperation='multiply'
    c.globalAlpha=.34
    if('filter' in c)c.filter='blur(3px)'
    c.drawImage(mask,0,0)
    c.globalCompositeOperation='source-over';c.globalAlpha=.28
    if('filter' in c)c.filter='blur(1px)'
    c.drawImage(mask,0,0)
    c.restore()
    // Unroll the painted stripes from the fixed axle. The hem travels with the outer bar.
    const exposed=z/375
    const supports=new Path2D()
    for(const dx of [0,343]){
      supports.moveTo(hinge+dx,height+10);supports.lineTo(hinge+dx,height+207)
      supports.lineTo(far.x+dx,far.y+12)
    }
    stroke(supports,'#48271c',8);stroke(supports,'#a3652b',3)
    c.drawImage(art.props,929,40,798,180,1109,95,550,far.y-94)
    c.drawImage(art.props,1125,216,615,98,far.x-12,far.y-2,411,65)
    c.drawImage(art.props,930,40,97,146,1106,82,66,90)
    const axle=new Path2D();axle.moveTo(hinge+7,110);axle.lineTo(hinge+365,123)
    stroke(axle,'#572d1b',10);stroke(axle,'#d29a5e',3)
    const flank=new Path2D()
    flank.moveTo(hinge+6,126);flank.lineTo(far.x+2,far.y+3)
    stroke(flank,'#493020',8)
    wheel(1155,121,21,exposed*9)
  }
  function spark(x,y,r,alpha=1){
    c.save();c.translate(x,y);c.globalAlpha=clamp(alpha,0,1)
    c.fillStyle='#ffffda';c.beginPath()
    for(let j=0;j<4;j++){c.lineTo(0,-r);c.quadraticCurveTo(.08*r,-.04*r,r,0);c.rotate(tau/4)}
    c.fill();c.restore()
  }
  function wall(s,a,t){
    const {tip,reachable}=V.canopy(a.crank)
    awning(a.crank)
    if(!s.cloth){
      const cord=new Path2D('M1154 140 Q1144 185 1052 204 M1154 140 Q1160 208 1289 201')
      stroke(cord,'#693b1c',4);stroke(cord,'#ffcf78',1.5)
      cloth(1163,176,358,t)
    }else if(a.flight<1){
      const k=a.flight;cloth(1163-1260*k,176+330*k+104*Math.sin(tau*k),358-132*k,t*2)
    }
    if(!s.cloth){
      const guide=new Path2D('M1162 144L1207 714Q1208 773 1265 773')
      stroke(guide,'#56312494',4);stroke(guide,'#fdcb83',1.6)
      wheel(1211,722,43,a.crank*1.55)
      spark(1233,696,10,Math.sin(t*2.3))
    }
    if(s.cloth && a.hand>0){
      const k=clamp(Math.min(a.hand,4-a.hand),0,1)
      c.save();c.translate(1088,-157+k*157);c.rotate(.31)
      c.fillStyle='#442643';c.globalAlpha=.74
      c.fill(new Path2D('M-28 -48L-24 91Q-62 124 -53 136Q-46 142 -34 124L-27 156Q-23 179 -14 160L-13 138L-6 170Q3 183 6 163L4 133L14 159Q24 171 26 149L20 121L31 139Q43 152 40 129L20 90L24 -48Z'))
      c.restore()
    }
    if(s.trail&&(a.flight===1||a.hand>.93)){
      c.save();c.translate(1044,135);c.rotate(.09)
      c.shadowColor='#34183966';c.shadowOffsetX=-22;c.shadowOffsetY=15
      c.drawImage(art.details,520,245,315,458,-20,-23,92,139)
      c.restore()
    }
    const k=clamp(a.cat,0,1)
    const x=tip.x+(V.catX-tip.x)*(1-(1-k)**2)
    if(a.cat<0){
      const n=clamp(a.cat+1,0,1), p=Math.max(0,(n-.52)/.48)
      const cx=337+(tip.x-337)*n,cy=V.floor({...s,high:false},cx)*(1-p)+tip.y*p-96*Math.sin(Math.PI*p)
      if(n<.52){
        const j=Math.floor(t*9)%4
        c.drawImage(art.walkcat,Math.floor(j*443.5),0,443,388,cx-77,cy-116,151,132)
      }else cat(cx,cy,true,t)
    }else cat(x,V.ramp(x),k<1,t)
    if(reachable&&!s.high)spark(tip.x,tip.y,13,.58+.4*Math.sin(t*4))
  }
  function flag(i,z,t,shadowOnly){
    const {x,y,edge,width}=V.mast(i,z),w=width
    const col=[8,738,1458][i]
    if(shadowOnly){
      c.save();c.beginPath();c.rect(390,249,826,578);c.clip()
      c.translate(edge.x,edge.y);c.fillStyle='#48244480'
      if('filter' in c)c.filter='blur(2px)'
      c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w,58)
      for(let j=0;j<6;j++)c.quadraticCurveTo(w-w/6*(j+.5),78,w-w/6*(j+1),58)
      c.closePath();c.fill();c.restore()
      if(!z)spark(edge.x+3,edge.y,10,.8+Math.sin(t*3)*.2)
      return
    }
    c.save();c.translate(x,y)
    const lines=new Path2D()
    for(const dx of [6,w-6]){lines.moveTo(dx,-y);lines.lineTo(dx,0)}
    stroke(lines,'#57331d',3);stroke(lines,'#e6b978',1.5)
    c.drawImage(art.details,col,34,706,214,-4,-3,w+8,77)
    c.fillStyle='#734018';c.fillRect(0,-4,w,7);c.fillStyle='#ffca6d';c.fillRect(0,-3,w,2)
    for(const dx of [6,w-6])ellipse(dx,0,6,6,'#ffd686')
    c.restore()
  }
  const musicians=[]
  function band(s,a,t){
    a.levels.forEach((z,i)=>flag(i,z,t,true))
    a.levels.forEach((z,i)=>flag(i,z,t,false))
    if(!s.concert)wheel(380,454,28,t*.02)
    const sizes=[155,164,178]
    sizes.forEach((h,i)=>{
      const u=clamp((a.band-i*.13)/.74,0,1),moving=u>0&&u<1
      const x=310-i*99+u*(1260-i*9), w=716/732*h
      const y=488-(moving?Math.abs(Math.sin(u*37))*8:0)
      ellipse(x-8,487,48,7,'#341e2a55')
      c.save();c.translate(x,y)
      c.scale(u>=1?-1:1,1)
      if(moving){
        c.rotate(Math.cos(u*37)*.047)
        const j=Math.floor(u*24)%4, row=[0,334,670][i],height=[330,332,351][i]
        const centre=[222,603,958,1338][j]
        const frameWidth=358*h/height
        c.drawImage(art.march,centre-179,row,358,height,-frameWidth*.49,-h,frameWidth,h*1.03)
      }else if(reduced)c.drawImage(art.bandmates,i*716,0,716,732,-w/2,-h,w,h)
      else{
        const player=musicians[i]??=Platform.musician(art.bandmates,i)
        player.pose(t,a.score)
        c.drawImage(player.frame,-w/2,-h,w,h)
      }
      c.restore()
    })
    if(!reduced&&a.score?.name==='concert')for(let j=0;j<12;j++){
      const u=(t*.21+j*.618)%1
      c.save();c.globalAlpha=.77*Math.sin(u*Math.PI)
      c.fillStyle='#fff7b5';c.font='24px Georgia'
      c.fillText(j%2?'♪':'♫',1430-416*u+45*Math.sin(j),332-197*u+32*Math.cos(j));c.restore()
    }
  }
  const carriagePane=new Path2D('M1051 202L1084 191V234L1051 246Z')
  function passenger(){
    const seat=[1227,533,222,288,1049,199,37,48]
    c.save()
    c.clip(carriagePane)
    c.drawImage(art.props,...seat)
    c.restore()
    // Project into the matching rectangle of light in the painted carriage shadow.
    c.save()
    c.translate(1125,375)
    c.transform(.76,-.14,.02,.49,0,0)
    c.translate(-1051,-202)
    c.clip(carriagePane)
    c.globalAlpha=.51
    c.drawImage(silhouettes.props,...seat)
    c.restore()
  }
  function sea(area,t){
    if(area==='shop')return
    const box={station:[833,428,346,75],night:[502,406,527,106],home:[706,424,559,161],wall:[0,521,151,161],garden:[1070,420,167,54],piazza:[685,317,192,59],band:[999,226,274,18]}[area]
    const [x,y,w,h]=box
    for(let i=1;i<98;i++){
      const v=Math.sin(t*2.15+i*548.212)
      const px=x+(i*.62379%1)*w+v*3,py=y+(i*.4493%1)*h
      if(i%7===0)spark(px,py,2+v*4,.67*v)
      else ellipse(px,py,Math.max(0,3+v*3),.87,'rgba(255,255,212,'+Math.max(0,v*.56)+')')
    }
    if(area==='piazza'){
      passenger()
      for(let i=0;i<30;i++)ellipse(609+Math.sin(i*77)*4,720+(i*13+t*200)%53,1.4,4,'#fffed9a6')
      ellipse(609,773,12+t*34%26,2,'#fff9d75e')
      c.save();c.translate(891,720);c.rotate(-.039)
      c.drawImage(art.concert,-36,-53,72,106);c.restore()
    }
  }
  function petals(t){
    for(let i=1;i<=22;i++){
      const phase=(i*.346516+t*(.035+(i%3)*.012))%1
      const x=1690-(i*.724%1)*1640-phase*326+43*Math.sin(phase*18+i)
      const y=phase*965
      c.save();c.translate(x,y);c.rotate(phase*17+i*3)
      c.globalAlpha=Math.min(.76,phase*7,(1-phase)*12)
      ellipse(0,0,2+i%6,1.5+Math.sin(i+phase*31),i%3?'#ffe395':'#df1d58')
      c.restore()
    }
  }
  function flash(x,y,t){
    const beat=t%5
    const light=Math.max(...[0,.64,1.28].map(at=>Math.max(0,1-Math.abs(beat-at)*4)))
    const r=17+light*25
    const glow=c.createRadialGradient(x,y,0,x,y,r)
    glow.addColorStop(0,'#ffffff');glow.addColorStop(.3,'#ffdb6bba');glow.addColorStop(1,'#ffad2000')
    ellipse(x,y,r,r,glow);spark(x,y,r*.95)
  }
  function stationDial(s){
    const night=s.area==='night',minutes=240+5*s.clocks[night?1:0]
    c.save()
    c.translate(night?203:1467,night?174:177)
    const ivory=c.createRadialGradient(-14,-24,8,0,0,73)
    ivory.addColorStop(0,'#fff7cf');ivory.addColorStop(.84,'#ffdf99');ivory.addColorStop(1,'#cb8643')
    const ink=night?'#271f35':'#4b2615'
    ellipse(0,0,76,76,ink);ellipse(0,0,73,73,ivory)
    c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle';c.font='bold 14px Georgia'
    for(let i=0;i<60;i++){
      const a=i*tau/60
      c.save();c.rotate(a);c.fillRect(-.85,-69,1.7,i%5===0?6:3);c.restore()
      if(i%5===0)c.fillText(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i/5],54*Math.sin(a),-54*Math.cos(a))
    }
    for(const [period,length,width] of [[720,37,6],[60,55,3]]){
      c.save();c.rotate(tau*minutes/period);c.strokeStyle=ink;c.lineWidth=width;c.lineCap='round'
      c.beginPath();c.moveTo(0,8);c.lineTo(0,-length);c.stroke();c.restore()
    }
    ellipse(0,0,6,6,ink);ellipse(0,0,3,3,'#d48632')
    c.restore()
  }
  function render(s,a,t){
    c.save()
    if(a.carriage){c.scale(2.5,2.5);c.translate(-697,-49)}
    c.drawImage(art[s.area==='home'&&s.laid?'dinner':s.area],0,0,W,H)
    if(s.area==='home')c.drawImage(art.landing,0,548,371,H-548,0,548,371,H-548)
    if(reduced)t=0
    sea(s.area,t)
    if(s.area==='home'&&s.answered&&!s.sighted)flash(1134,409,t)
    if(s.area==='station'||s.area==='night')stationDial(s)
    if(s.area==='night')flash(1174,494,t)
    if(s.area==='station'&&V.moored(s))spark(1465,414,21,.63+.36*Math.cos(t*2))
    if(s.area==='wall')wall(s,a,t)
    if(s.area==='band')band(s,a,t)
    if(a.started&&!a.carriage)girl(s,a,t)
    if(s.area==='garden'){
      spark(251,550,13,Math.sin(t*1.68));spark(1342,378,9,Math.cos(t))
      if(!s.letter)spark(646,553,13,.6+.4*Math.sin(t*3))
    }
    if(s.area==='shop'){
      for(let i=0;i<89;i++)ellipse(880+(i*17.46%590)+71*Math.sin(i+t*.28),175+(i*49.29%467)+39*Math.cos(i+t*.44),1.52,1.52,'rgba(255,238,161,'+(.23+.21*Math.sin(t+i*471))+')')
      if(s.proof)c.drawImage(art.proof,762,520,188,58)
    }else if(!reduced&&!a.carriage&&s.area!=='night')petals(t)
    c.restore()
    if(a.veil>0){c.fillStyle='rgba(255,234,192,'+a.veil+')';c.fillRect(0,0,W,H)}
  }
  return {load,render,image,picture,proof:()=>art.proof}
})()
