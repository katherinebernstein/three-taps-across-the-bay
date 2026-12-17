;(()=>{
'use strict'
const {scenes,lines}=Sunset, $=id=>document.getElementById(id), layer=$('layer'), screen=$('scene'), c=screen.getContext('2d')
const storage='mirella.second-sunset', keys=new Set(), images={}, width=1672,height=941
const line=n=>typeof n==='number'?lines[n]?.[1]||'':n
const unpack=n=>Array.isArray(n)?n:typeof n==='string'?['',n]:lines[n]||['','']
const captions=document.createElement('div')
captions.id='bulletin';captions.hidden=true;$('game').append(captions)
const frames=[[0,0,248,417],[444,0,245,417],[887,0,231,418],[1328,0,183,403],[0,445,235,415],[444,445,238,415],[887,445,235,415],[1328,445,232,415]]
const art=k=>{
  let img=images[k]
  if(!img){img=images[k]=new Image();img.src=window.MEDIA?.[k]||'art/'+k+'.png'}
  return img.naturalWidth&&img.complete?img:null
}
function image(k,x,y,w,h){const i=art(k);if(i)c.drawImage(i,x,y,w??i.width,h??i.height)}
function cover(k){const i=art(k);if(i){const r=Math.max(width/i.width,height/i.height);image(k,(width-i.width*r)/2,(height-i.height*r)/2,i.width*r,i.height*r)}}
function crop(k,...args){const i=art(k);if(i)c.drawImage(i,...args)}
function nina(x,y,h,dir=1,walk=false,ground=y){
  const [sx,sy,dx,dy]=frames[walk?4+Math.floor(g.t*9)%4:0]
  c.save();c.translate(x,ground);c.scale(Math.sign(dir||1)*h/397,h/397)
  c.fillStyle='#30152e4f';c.beginPath();c.ellipse(0,-1,102,14,0,0,Math.PI*2);c.fill()
  crop('steps',sx,sy,441,440,-dx,-dy+(y-ground)*397/h,441,440);c.restore()
}
// Advance the planted shoe in ground coordinates, independently of the camera and the easing of the crossing.
function crossingNina(x,y,h,dir,fraction,run,rise){
  const scale=h/397,beats=Math.round(run/(scale*122)),phase=fraction*beats
  const bob=4*Math.cos(phase*Math.PI*2)
  c.save();c.translate(x,y);c.scale(dir*scale,scale)
  c.fillStyle='#30152e4f';c.beginPath();c.ellipse(0,-1,97,14,-rise/run,0,Math.PI*2);c.fill()
  c.lineCap='round'
  for(const side of [1,0]){
    const beat=2*Math.floor((phase+.5-side)/2)+side
    const from=Math.max(0,beat-.5),to=Math.min(beats,beat+.5)
    const t=Math.min(1,Math.max(0,(phase-from)/(to-from)))
    const start=Math.max(0,beat-1),end=Math.min(beat+1,beats)
    const advance=(start+(end-start)*t*t*(3-2*t)-phase)/(beats*scale)
    const ankle=advance*run+(side?9:-9),sole=-advance*rise-34*Math.sin(t*Math.PI)
    const hip=side?9:-9,top=bob-141
    const dx=ankle-hip,dy=sole-51-top
    const bend=Math.sqrt(Math.max(0,53**2/(dx*dx+dy*dy)-.25))
    const knee=hip+dx*.5+dy*bend,mid=top+dy*.5-dx*bend
    c.beginPath();c.moveTo(hip,top)
    c.arcTo(knee,mid,ankle,sole-50,14)
    c.lineTo(ankle,sole-50)
    c.lineJoin='round'
    c.strokeStyle='#9a4c2f';c.lineWidth=28;c.stroke()
    const light=c.createRadialGradient(knee+6,mid-4,0,knee,mid,55)
    light.addColorStop(0,side?'#e79467':'#ffbc8c')
    light.addColorStop(.22,side?'#d87b59':'#f89871')
    light.addColorStop(.52,side?'#e5936a':'#ffad7e')
    light.addColorStop(1,side?'#aa573e':'#c77755')
    c.strokeStyle=light;c.lineWidth=25;c.stroke()
    crop('steps',650,798,78,64,ankle-24,sole-62,78,64)
  }
  const frame=Math.round(phase*2)%4
  const [sx,sy,dx]=frames[frame+4]
  c.translate(-sx-dx,bob-860)
  const hem=['M166 706L233 741L288 710','M641 713L655 738L727 713','M1058 712L1116 742L1169 713','M1519 712L1533 738L1598 718'][frame]
  c.clip(new Path2D(hem+'H'+(sx+441)+'V445H'+sx+'V706Z'))
  crop('steps',sx,sy,441,300,sx,sy,441,300)
  c.restore()
}
function lina(x,y,h,dir,cycle=0,stair){
  const z=h/984,t=cycle%1,phase=t*2*Math.PI
  c.save();c.translate(x,y);c.scale(dir*z,z);c.translate(-1252,-1006)
  if(!cycle){
    crop('players',1004,0,532,1018,1004,0,532,1018)
    c.restore();return
  }
  for(const side of [1,-1]){
    let dx=side*102*Math.sin(phase),dy=-Math.max(0,side*Math.cos(phase))*44
    if(stair){
      const f=Math.max(0,Math.min(1,t*2-(side<0?1:0)))
      const offset=(f*f*(3-2*f)-t)/z
      dx=stair[0]*offset;dy=stair[1]*offset-30*Math.sin(f*Math.PI)
    }
    // The back shoe is partly hidden in the painting, so use the complete front shoe for both feet.
    c.save();c.translate(dx+(side>0?53:0),dy-(side>0?9:0))
    // Pivot the calf at the ankle so it meets the moving hem without shifting the planted shoe.
    const reach=160+dy,length=Math.hypot(dx,reach)
    c.save();c.translate(1185,926);c.rotate(Math.atan2(-dx,reach))
    crop('players',1155,878,55,50,-30,-length,55,length+2)
    c.restore()
    c.clip(new Path2D('M1140 935H1166L1169 926A16 16 0 0 1 1201 926L1210 947Q1219 950 1222 965Q1231 982 1255 990Q1261 993 1262 1005V1018H1140Z'))
    crop('players',1140,866,122,152,1140,866,122,152)
    c.restore()
  }
  c.translate(0,-8*Math.sin(phase)**2)
  c.clip(new Path2D('M1004 0H1536V889H1270V877L1210 875L1201 866H1153V889H1004Z'))
  crop('players',1004,0,532,889,1004,0,532,889)
  c.restore()
}
function node(kind,cls='',txt=''){const e=document.createElement(kind);e.className=cls;e.textContent=txt;return e}
let scene,modal,overlay,playing=false,actions=[],song,toast,conflict=false,revision=0,broadcast,voice,dirty=false
const fresh=()=>({scene:'bedroom',rooms:{},notes:[],heard:[],visited:[],traced:[],hints:{},reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,subtitles:true,captions:true,voices:.86})
function read(){try{return JSON.parse(localStorage.getItem(storage))}catch{return null}}
function save(){
  if(!playing||conflict||modal?.story||overlay)return
  const s=g.s
  if(!scenes[s.scene])return
  try{
    if((read()?.revision||0)>revision){stale();return}
    s.revision=++revision
    localStorage.setItem(storage,JSON.stringify(s))
    dirty=false
  }catch{if(!g.noStorage)ping(1882);g.noStorage=true}
}
function stale(){
  conflict=true;keys.clear()
  panel(1883,[['f',1884,()=>location.reload()]],null)
}
addEventListener('storage',e=>{if(e.key===storage&&playing&&read()?.revision>revision)stale()})
function music(name){
  if(song===name)return
  song=name
  if(song)Sound.song(song)
  else Sound.fade(.45)
}
function ping(text){$('toast').textContent=line(text);$('toast').className='on top';clearTimeout(toast);toast=setTimeout(()=>$('toast').className='',4200)}
function goal(n,hint){g.s.goal=n;g.s.hint=hint;$('goal').textContent=line(n)||''}
function note(n){if(!g.s.notes.includes(n))g.s.notes.push(n)}
function go(name){
  if(!scenes[name])throw Error('Missing destination '+name)
  keys.clear()
  modal=overlay=null
  const s=g.s
  $('toast').className=''
  if(name==='yard'&&s.scene==='station')Sunset.visits.cross(s)
  g.from=s.scene
  scene?.leave?.(g)
  scene=scenes[name];s.scene=name
  g.p=s.rooms[name]??={}
  if(!s.visited.includes(name))s.visited.push(name)
  $('town').hidden=true;$('hotspots').replaceChildren();$('walkControls').hidden=true;$('game').classList.remove('roaming')
  if(!scene.walk)Sound.water(0)
  music(scene.mode===undefined?(s.started?'terrace':null):scene.mode)
  scene.enter?.(g)
  refresh();save()
}
function act(fn){if(conflict&&fn!==actions[0]?.[2])return;fn();refresh();save()}
const pretty={arrowleft:'←',arrowright:'→',arrowup:'↑',arrowdown:'↓',esc:'Esc',' ':'Space'}
function controls(parent,list,cls='verbs'){
  const row=node('div',cls)
  for(const [key,label,fn] of list){
    const b=node('button')
    b.type='button';b.append(node('kbd','',pretty[key]||key.toUpperCase()),node('span','',line(label)))
    b.onclick=()=>act(fn);b.onpointerenter=()=>{if(modal?.options)select([...row.children].indexOf(b))}
    row.append(b)
  }
  parent.append(row)
}
function select(i){
  const items=layer.querySelectorAll('button')
  if(!items.length)return
  modal.selection=(i+items.length)%items.length
  items.forEach((b,n)=>b.classList.toggle('selected',n===modal.selection))
  items[modal.selection].scrollIntoView({block:'nearest'})
}
function refresh(){
  const s=g.s
  if(modal||overlay||g.p?.view||g.p?.detail)$('toast').className=''
  layer.replaceChildren()
  $('hud').hidden=!playing||!!modal||!!overlay||!!scene?.cinematic||s.scene==='skylight'
  $('hotspots').hidden=$('hud').hidden
  $('journal').hidden=!s.notebook&&!s.goal
  $('places').hidden=!s.started||s.scene==='line'
  $('goal').textContent=line(s.goal)||''
  $('game').classList.toggle('bigText',!!s.large)
  if(modal){
    const m=modal
    actions=m.list
    if(m.story&&!m.options){
      const b=node('button','speech')
      if(m.lead){
        b.style.opacity=0
        b.setAttribute('aria-label','Continue')
      }
      if(m.name)b.append(node('strong','',m.name))
      b.append(node('span','',m.title),node('small','',scene.inspection?.(g)?'Esc   ·   F   ›':'F   ›'))
      b.onclick=()=>act(m.list[0][2]);layer.append(b)
    }else{
      const wrap=node('div',m.style||'decide')
      if(m.name)wrap.append(node('strong','',m.name))
      if(m.title)wrap.append(node('h2','',m.title))
      if(m.body){const body=node('section','reading');body.tabIndex=0;body.append(m.body);wrap.append(body)}
      controls(wrap,m.list,'options');layer.append(wrap)
      const page=wrap.querySelector('.reading')
      if(page&&page.scrollHeight>page.clientHeight+1)
        page.after(node('small','scrollHint','Scroll or use Page Up / Page Down'))
      select(m.selection||0)
    }
  }else if(overlay){
    actions=overlay.actions(g);controls(layer,actions)
  }else if(playing){
    actions=scene.actions?.(g)||[]
    if(actions.length===1&&actions[0][0]==='esc'&&!scene.inspection?.(g))actions=[['f',actions[0][1],actions[0][2]]]
    if(actions.length)controls(layer,actions)
    scene.refresh?.(g)
  }else actions=[]
}
function stopVoice(){
  voice?.pause()
  voice=null
}
function speak(entry){
  const file=Sunset.recording(entry)
  if(!file||Sound.muted()||!g.s.voices)return
  const clip=voice=audio(file)
  clip.volume=g.s.voices
  const release=()=>{if(voice===clip)voice=null}
  clip.onended=clip.onerror=release
  clip.play().catch(release)
}
function say(list,done,lead=0){
  keys.clear()
  let index=0
  function next(){
    stopVoice()
    modal=null
    while(index<list.length){
      const entry=list[index++]
      let [name,text]=unpack(entry)
      if(!text||name==='Caption'&&!g.s.captions)continue
      if(name.startsWith('Reply'))name='Nina'
      if(name==='Caption')name=''
      if(name==='Radio'||name==='Subtitle')name='Radio Mirella'
      g.current=entry
      speak(entry)
      g.s.heard.push([name,text]);if(g.s.heard.length>900)g.s.heard.shift()
      modal={story:true,title:text,name,list:[['f','Continue',next]]};refresh();return
    }
    g.current=null
    done?.();refresh();save()
  }
  if(lead&&!g.s.reduced){
    // Keep the silent action skippable without recording or speaking the reaction early.
    g.current=list[0]
    modal={story:true,lead,start:g.t,list:[['f','Continue',next]]}
    refresh()
  }else next()
}
function choose(question,choices){
  keys.clear()
  const [speaker,title]=unpack(question)
  speak(question)
  modal={story:true,options:true,name:speaker,title:title==='…'?'':title,list:choices.map(([label,fn],i)=>[String(i+1),label,()=>{stopVoice();modal=null;fn()}])}
  refresh()
}
function panel(title,list,back=resume,body=null,style='bookPage'){
  keys.clear()
  modal={title:line(title),options:true,list,back,body,style}
  refresh()
}
function resume(){
  if(!playing)return title()
  modal=null;refresh()
}
function pause(){
  const list=[['f','Resume',resume],['j','Notebook',journal],...(g.s.started?[['p','Places',places]]:[]),['s','Settings',settings]]
  if(!overlay&&scene.recovery)list.push(...scene.recovery(g))
  if(g.s.finishedStory)list.push(['e',1872,returnEnding])
  list.push(['t','Return to title',()=>{save();title()}])
  panel('Until the Sun Sets Twice',list)
}
function settings(back=pause){
  const s=g.s
  const sw=(k,label)=>[k==='captions'?'c':k[0],label+' · '+(s[k]?'On':'Off'),()=>{s[k]=!s[k];settings(back)}]
  const body=node('div','volumes')
  for(const [name,text] of [['music','Music'],['voices','Voices'],['effects','Village sounds']]){
    const label=node('label','',text),input=node('input')
    input.type='range';input.min=0;input.max=1;input.step=.05;input.value=name==='voices'?s.voices:Sound.mix[name]
    input.oninput=()=>{if(name==='voices')s.voices=+input.value;else Sound.volume(name,+input.value);save()}
    label.append(input);body.append(label)
  }
  panel('Settings',[['m',Sound.muted()?'Turn sound on':'Mute sound',()=>{Sound.mute();settings(back)}],sw('subtitles','Subtitles'),sw('captions','Sound captions'),sw('reduced','Reduced motion'),['l',s.large?'Standard text':'Large text',()=>{s.large=!s.large;settings(back)}],['v','Full screen',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()],['esc','Back',back]],back,body)
}
function journal(){
  Sound.page()
  const s=g.s,body=node('div')
  for(const n of s.notes.slice().reverse())body.append(node('p','',line(n)))
  const list=[]
  if(!s.finished&&s.passage&&!s.below){
    for(const [id,completed,task,print] of [['band',s.concert,482,811],['train',s.train,483,816],['cinema',s.cinema,484,820]]){
      if(!s.traced.includes(id))body.prepend(node('p','clue',completed?'Trace · '+line(print):line(task)))
    }
  }
  if(s.hint&&lines[s.hint]){
    const h=s.hints[s.hint]||0,n=s.hint+h-1
    const more=()=>{s.hints[s.hint]=h+1;journal()}
    if(h){
      let text=line(n)
      if(s.hint===1797)text=text.slice(text.indexOf('. ')+2)
      if(n===1806)text=line(1805)+' '+line(1810)
      body.prepend(node('p','clue',text))
    }
    if(n===1805&&h)list.push(['f',1806,more])
    else if(!h||lines[n]?.[0]!=='Solution'&&n!==1806){
      const type=lines[n+1]?.[0]
      if(type==='Clue'||type==='Solution')list.push(['f',type==='Solution'?'Tell me how':h?'Another clue':'Give me a clue',more])
    }
  }
  if(s.started&&!s.finished)list.push(['p','Places',places])
  list.push(['i','Prints',prints],['h','Things I’ve heard',heard],['esc','Close notebook',resume])
  panel(line(s.goal)||'Nina Bellini',list,resume,body)
  modal.shortcut='j'
}
function heard(){
  const body=node('div'),list=[]
  if(playing&&g.s.radioHeard&&!broadcast)list.push(['1',98,()=>panel(96,[['esc','Back',heard]],heard,[84,85,80,81,82].map(line).join('\n\n'))],['2',99,()=>{resume();radio(null)}])
  if(playing&&g.s.bulletin&&!broadcast)list.push(['3',987,()=>{resume();radio(null,'evening')}])
  for(const [who,words] of g.s.heard.slice().reverse()){const p=node('p');p.append(node('b','',who+'  '),words);body.append(p)}
  panel('Things I’ve heard',[...list,['esc','Back',journal]],journal,body)
}
function prints(){
  const s=g.s, list=[]
  if(s.traced.length>1&&!s.aligned)list.push(['f',828,()=>{resume();Sunset.align(g)}])
  if(s.traced.length&&playing)list.push(['v','View my drawings',()=>{resume();Sunset.drawing(g)}])
  if(s.photo)list.push(['1',1594,()=>panel(1594,[['esc','Back',prints]],prints,line(46))])
  if(s.notes.includes(1602))list.push(['2',1601,()=>panel(1601,[['esc','Back',prints]],prints,line(331))])
  if(s.notes.includes(1614))list.push(['3',1614,()=>panel(1614,[['esc','Back',prints]],prints,line(542))])
  panel('Prints',[...list,['esc','Back',journal]],journal,s.traced.map(id=>line({band:811,train:816,cinema:820}[id])).join('\n'))
}
function places(){
  const s=g.s
  const safe=!overlay&&!broadcast&&!scene.unsafe?.(g)
  const list=safe?s.visited.filter(id=>scenes[id]?.title&&id!==s.scene&&Sunset.reachable(g,id)).map((id,i)=>['1234567890abcdeghiklnortuvwxyz'[i],scenes[id].title,()=>go(id)]):[]
  panel(s.inside?1854:1836,[...list,['esc',1839,resume]],resume,safe?(scene.title||'Mirella')+'  ·  '+line(1837):line(1847))
  modal.shortcut='p'
}
function audio(name){return new Audio(window.MEDIA?.['sound/'+name]||'sound/'+name+'.mp3')}
function radio(done,name='radio'){
  if(broadcast?.done)return
  broadcast?.clip.pause()
  const clip=audio(name)
  broadcast={clip,done,start:g.t,name}
  clip.volume=Sound.muted()?0:g.s.voices
  clip.play().catch(()=>{})
}
function listen(){
  if(voice)voice.volume=Sound.muted()?0:g.s.voices
  if(!broadcast)return
  const {clip,done}=broadcast
  if(voice||modal){
    if(broadcast.hold==null){
      broadcast.hold=g.t
      clip.pause()
    }
    captions.hidden=true
    return
  }
  if(broadcast.hold!=null){
    broadcast.start+=g.t-broadcast.hold
    delete broadcast.hold
    clip.play().catch(()=>{})
  }
  clip.volume=Sound.muted()?0:g.s.voices*(scene===scenes.bedroom?.25:1)
  const t=clip.paused?g.t-broadcast.start:clip.currentTime
  const evening=broadcast.name==='evening'
  const n=evening?(t<1.45?979:t<9?985:t<14.5?981:t<22.7?982:984):t<2?77:t<4?84:t<9?85:t<16.3?80:t<25?81:82
  captions.hidden=!!modal||(n===77||n===979?!g.s.captions:!g.s.subtitles&&!Sound.muted())
  if(captions.textContent!==line(n))captions.textContent=line(n)
  if(clip.ended||(clip.paused&&t>=(evening?27.55:30))){clip.pause();broadcast=null;captions.hidden=true;done?.()}
}
function start(s){
  modal=overlay=null;keys.clear();Sound.start()
  g.s=s;playing=true
  revision=s.revision??read()?.revision??0;go(s.scene)
}
function confirmStart(back){panel(1880,[['esc','Keep playing',back],['1','Start again',()=>start(fresh())]],back)}
function finish(){
  const s=g.s
  if(s.finishedStory)return returnEnding()
  s.finished=true
  s.goal=s.hint=null
  save()
  title()
}
function festivalVisit(){
  start(Sunset.visits.revisit(g.s))
}
function returnEnding(){
  if(!g.s.finishedStory)return
  g.s=Sunset.visits.ending(g.s)
  modal=overlay=null
  save()
  title()
}
function credits(){
  panel('Until the Sun Sets Twice',[['esc','Back to the title',title]],title,
    'Mirella, on the night of the Second Sunset\n\n'+
    'Nina Bellini, her mother Lina and her nonna Rosa\nWith Pip, Nico and the people of Mirella\n\n'+
    'Music from the village\nThree Taps · Rooftops · The Bandstand · Nocturne · Duet\n\n'+
    'Original illustrations made with OpenAI image generation. Synthetic voices recorded locally with Qwen3-TTS.\n\n'+
    'Thank you for playing.')
}
function title(){
  scene?.leave?.(g);scene=null;playing=false;overlay=null;music(null)
  $('town').hidden=true;$('hotspots').replaceChildren();$('game').classList.remove('roaming')
  broadcast?.clip.pause();broadcast=null;captions.hidden=true;stopVoice()
  const s=read()
  if(s?.finished){
    g.s=s
    const choices=[['j','Nina’s notebook',journal],...(s.festivalSave?[['f','Back to the festival',festivalVisit]]:[]),
      ['c','Credits',credits],['n','Start again',()=>confirmStart(title)]]
    panel(1559,choices,null,null,'opening')
    return
  }
  const list=s?[['f','Continue',()=>start(read()||fresh())],['n','Start again',()=>confirmStart(title)]]:[['f','Begin',()=>read()?title():start(fresh())]]
  panel(1878,[...list,['m',Sound.muted()?'Turn sound on':'Mute sound',()=>{Sound.mute();title()}]],null,null,'opening')
}
function key(e){
  if(e.metaKey||e.altKey||e.ctrlKey)return
  if(e.target.tagName==='INPUT'&&!['Escape','m','M'].includes(e.key))return
  const k=e.key==='Escape'?'esc':e.key.toLowerCase()
  if(k==='tab')return
  if(modal?.body){
    const reading=layer.querySelector('.reading')
    if(reading&&['pageup','pagedown','home','end'].includes(k)){
      e.preventDefault()
      if(k==='home'||k==='end')reading.scrollTop=k==='end'?reading.scrollHeight:0
      else reading.scrollTop+=(k==='pageup'?-1:1)*reading.clientHeight*.86
      return
    }
    if(e.target===reading&&['arrowup','arrowdown',' '].includes(k))return
  }
  if(k==='enter'&&document.activeElement.tagName==='BUTTON'&&document.activeElement.matches(':focus-visible'))return
  e.preventDefault()
  if(e.repeat)return
  keys.add(k)
  if(k==='esc'&&modal?.story&&!modal.options&&!overlay&&scene.inspection?.(g)){
    const exit=scene.actions(g).find(([key])=>key==='esc')
    if(exit){stopVoice();modal=null;g.current=null;act(exit[2]);return}
  }
  if(modal?.shortcut===k){act(modal.back);return}
  if(modal?.options&&k.startsWith('arrow')){modal.explicit=true;select((modal.selection||0)+(['arrowleft','arrowup'].includes(k)?-1:1));return}
  if(modal?.options&&k==='esc'&&modal.back){act(modal.back);return}
  const direct=actions.find(a=>a[0]===k)
  if(direct){act(direct[2]);return}
  if(modal?.options&&['f','enter',' '].includes(k)){if(modal.story&&!modal.explicit){ping(1889);return}act(actions[modal.selection||0][2]);return}
  if(['f','enter',' '].includes(k)){
    const primary=actions.find(a=>a[0]==='f')||(!modal&&scene?.inspection?.(g)&&actions.find(a=>a[0]==='esc'))
    if(primary){act(primary[2]);return}
  }
  if(k==='m'){Sound.mute();ping(Sound.muted()?'Sound off':'Sound on');return}
  if(modal||!playing)return
  if(!overlay&&scene.key?.(g,k)){refresh();save();return}
  if(k==='esc'){
    const exit=scene.actions?.(g).find(a=>a[0]==='esc')
    if(exit)return act(exit[2])
    pause()
  }
  if(k==='j')journal()
  if(k==='p'&&g.s.started)places()
}
const g=Sunset.game={s:fresh(),c,art,image,cover,crop,nina,crossingNina,lina,keys,go,goal,note,say,choose,line,refresh,save,music,sound:Sound,ping,t:0,dt:0,broadcast:radio,skipRadio(){if(broadcast){const {clip,done}=broadcast;clip.pause();broadcast=null;captions.hidden=true;done?.()}},
  get leadTime(){return modal?.lead?g.t-modal.start:Infinity},get busy(){return !!(modal||overlay)},get overlay(){return overlay},
  show(o){keys.clear();overlay=o;refresh()},close(){overlay=null;refresh()},
  trace:id=>Sunset.trace(g,id),mainGoal:()=>Sunset.mainGoal(g),
  panel,resume,title,finish
}
$('menu').onclick=pause;$('journal').onclick=journal;$('places').onclick=places
addEventListener('keydown',key)
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
addEventListener('blur',()=>keys.clear())
addEventListener('pagehide',save)
let swipe,moved
screen.onpointerdown=e=>{
  if(modal||!playing)return
  swipe={x:e.clientX,y:e.clientY}
  moved=false;screen.setPointerCapture(e.pointerId)
}
screen.onpointermove=e=>{
  if(!modal&&playing&&scene.hover){
    const r=screen.getBoundingClientRect()
    scene.hover(g,(e.clientX-r.x)*width/r.width,(e.clientY-r.y)*height/r.height)
  }
  if(!swipe||modal||!playing)return
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y
  if(!moved&&Math.hypot(dx,dy)<5)return
  const handler=overlay||scene
  if(!handler.drag)return
  moved=true
  handler.drag(g,dx*width/screen.clientWidth,dy*height/screen.clientHeight)
  swipe={x:e.clientX,y:e.clientY}
}
screen.onlostpointercapture=()=>{swipe=null;if(moved)save()}
screen.onclick=e=>{
  if(moved){moved=false;return}
  if(modal||!playing)return
  const r=screen.getBoundingClientRect()
  act(()=>(overlay||scene).click?.(g,(e.clientX-r.x)*width/r.width,(e.clientY-r.y)*height/r.height))
}
let last=0
function frame(ms){
  g.dt=Math.min(.1,(ms-last)/1000);g.t=ms/1000;last=ms
  c.save()
  if(!playing)Sunset.cover(g)
  else{
    if(song&&!Sound.playing())Sound.song(song)
    if(modal?.lead&&g.leadTime>=modal.lead)modal.list[0][2]()
    scene.draw?.(g);listen()
    overlay?.draw?.(g)
  }
  c.restore()
  requestAnimationFrame(frame)
}
;['summer','players','vendors','ferry','home','steps','atelier','calce','pavers','props','supper','shutters','nina','leftward','leftwalk','bloom','pip'].forEach(art)
title();requestAnimationFrame(frame)
})()
