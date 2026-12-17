'use strict'
const V=Village, $=id=>document.getElementById(id), {clamp}=V
const AfternoonSave=afternoonProfile(location.hash,Village)
let town=null,townArt=null
const goals={cloth:'Get the good tablecloth down',return:'Bring Rosa the tablecloth',rosa:'Tell Rosa the table is set',music:'Help the band cross the bridge',home:'Tell Rosa the music is playing',glass:'Try the glass at Rosa’s table',signal:'Use the rooftop telescope',report:'Tell Rosa about the girl',mirror:'Answer with Rosa’s mirror',ride:'Ride the funicular in the piazza',chart:'Sail the two harbors',door:'Open the moon door',friend:'Meet the girl in the straw hat',clocks:'Set both clocks to four',message:'Take Lina’s ticket to Rosa',loggia:'Find the brass sun past the kitchen',shade:'Find Lina’s parcel in the piazza',supper:'Set Lina’s spoon on the table',free:'Nina’s notebook',roof:'Explore the roof garden',secret:'Open the fountain’s drawer',proof:'Finish the harbor print'}
function memory(goal){
  switch(goal){
    case 'cloth':return ['Rosa on the terrace','home','Rosa’s friend sewed the first lemon on her good tablecloth. I’ll find the cloth by the red awning in Laundry Lane.']
    case 'return':return ['The clothesline in Laundry Lane','wall','The cloth’s in my bag. I’ll take it to the terrace and see if I can pick out the lemon Rosa’s friend stitched.']
    case 'rosa':return ['The table on the terrace','dinner','The table’s set. I’ll ask Rosa which lemon her friend stitched.']
    case 'music':return !s.concert&&V.level(s.levels)?['The band at the footbridge','band','I lined up the three banner shadows. I’ll go first. The clarinet player looks relieved.']:s.bandFirst?['The broken footbridge','band','I found the musicians stranded across the gap from the bandstand. They need a way to get their instruments across.']:['Rosa on the terrace','dinner','Rosa wants to surprise her friend with “Three Taps,” the song they wrote together. The band is stuck at the broken footbridge.']
    case 'home':return ['The concert at the bandstand','concert','The musicians made it across! They’re playing “Three Taps,” the song Rosa and her friend wrote. I’ll go tell Rosa on the terrace.']
    case 'glass':return ['Rosa at the dinner table','dinner','Rosa and her friend used to play their song with teaspoons. I get to make up three taps on the left glass.']
    case 'signal':return ['Three taps at Rosa’s table','glass','The other glass rang all by itself. Then I saw three flashes across the bay. I can look for them with the telescope in the roof garden.']
    case 'report':return ['The rooftop telescope','signal',s.letter?'That big red bow is in the old picture, too. I’ll tell Rosa about the girl at the far lighthouse.':'A girl at the far lighthouse flashed a mirror at me. I’ll tell Rosa about her straw hat and the red bow.']
    case 'mirror':return ['Rosa’s pocket mirror','watch','Rosa’s going to teach me their secret greeting. I’ll take her mirror to the table and follow her directions.']
    case 'ride':return ['The light across the bay','watch','Lina signaled back. Rosa gave me her old ticket for the red funicular in the piazza. At the top there’s a way across to Lina.']
    case 'chart':return ['Rosa on the terrace','station','Rosa last saw Lina at the moon door. There’s a little red boat on the chart table at the station. I’ll take a closer look.']
    case 'door':return ['The chart table','station','The boat reached the harbor. I heard the latch click on the door with the gold moon at the upper station.']
    case 'friend':return ['Beyond the moon door','night','It’s night here. The girl with the mirror is standing by the red carriage.']
    case 'clocks':return ['Lina at the moonlit station','night','Lina’s ticket is locked in the chart table. She says it opens at four. The keys under either station clock turn both sets of hands.']
    case 'message':return ['The drawer under the chart','passage','Lina kept the other half of Rosa’s ticket. She asked me to take it to Rosa on the terrace. It’s still the day they said goodbye here.']
    case 'loggia':
      if(!town)return ['Rosa on the terrace','home','Rosa saw something under the cat’s paw. The kitchen’s just off the terrace.']
      if(s.patio?.won)return ['The Lemon Loggia','passage',s.patio.found?'I found a postcard under the cat’s paw. I left it in the Loggia, through Rosa’s kitchen.':'When the two halves of the sun met, the lighthouse lit up. I saw something glint under the cat’s paw in the Loggia.']
      return ['Rosa on the terrace','passage','With the whole ticket I can borrow Lina’s moonlight. I’ll go through Rosa’s kitchen to the Lemon Loggia and line up the two halves of the brass sun.']
    case 'shade':return !town?['The postcard in the kitchen','vespers','Lina left Rosa a parcel in the piazza, below the red carriage.']:['The card under the cat’s paw','vespers','Lina left a parcel on the blue awning in the piazza. She says to ride the funicular’s shadow to the lemon tile and hold our ticket up to the sun.']
    case 'supper':return s.placed?['Rosa’s table','keepsake','Lina’s spoon is on her plate. I’ll sit beside Rosa and wait for the first tap.']:['The parcel over the piazza','keepsake','Lina sent her teaspoon. I’ll put it on the empty plate at Rosa’s table.']
    case 'roof':return ['Above Laundry Lane','garden',s.visits.includes('garden')?'I saw an envelope on the bench by the lemon tree. I can go back to the roof garden from Places.':'From the clothesline I spotted a garden on the roof. I can climb straight up from the line.']
    case 'secret':return ['The envelope on the rooftop bench','card','Inside was a print of two girls. The verse on the back is a clue to opening the little drawer under the lion fountain in the piazza.']
    case 'proof':return s.press?['The press in the print shop','shop','I found a half-finished picture of the harbor. The three colors are out of line.']:['The green door in the piazza','piazza','There’s a concert poster by the green door in the piazza. I wonder what else they print in there.']
  }
}
function loggiaGoal(patio){
  return patio.found?'Read the cat’s postcard':'Look under the cat’s paw'
}
function goalTitle(goal,state=s){
  if(goal==='cloth'&&state.high&&state.walkedShadow&&(town||townArt))return state.line.some(Boolean)?'Join the awning shadows':'Walk up to the tablecloth'
  if(goal==='loggia'&&!town&&!townArt)return 'Look in Rosa’s kitchen'
  if(goal==='loggia'&&state.patio?.won)return loggiaGoal(state.patio)
  const p=(town||townArt)&&state.position
  if(goal==='supper'&&state.placed)return 'Sit with Rosa at the table'
  if(goal==='shade'&&p?.path==='gold'&&state.runner)return 'Get the blue shadow to my tile'
  if(goal==='shade'&&p?.path==='moon')return 'Open the parcel on the blue awning'
  if(goal==='music'&&!state.concert&&V.level(state.levels))return state.walkedShadow?'Lead the band across the shadows':'Try the first banner’s shadow'
  if(['shade','supper'].includes(goal)&&['silk','gold','moon'].includes(p?.path))return state.spoon?'Follow the tiles back to the carriage':p.path==='moon'?'Follow the blue awning’s shadow':'Climb to the blue awning'
  if(p?.path==='car'&&p.lift===1&&goal==='shade')return 'Hold up the ticket on the lemon tile'
  if(p?.path==='car'&&!p.lift&&['shade','ride'].includes(goal))return 'Ring the bell on the shadow'
  return goal==='proof'&&!state.press?'Try the printing press':goals[goal]
}
const prints={
 vespers:['loggia','Wish you were here','Under the cat’s paw','“Rosa! I left a parcel on the blue awning in the piazza. Ride the red car’s shadow to the lemon tile.”','“Hold our ticket to the sun. I’ll lend you my moon.”'],
 keepsake:['spoon','The silver spoon','A note tied with red ribbon','“Rosa, this is the one I pinched out of your kitchen. You can stop blaming your brother.”','“Put it on my plate. I want to try something.”'],
 visitor:['supper','Supper for two','At the last light','Lina tapped my three notes on her glass. Even the pauses were mine.','They’ve played it six times now. The soup’s gone cold.'],
 passage:['shared','The return ticket','Two halves of one ticket','I put the edges together. Every little tear matched.','Lina wrote “Save me the chair by the sea.” Rosa kept it empty for forty years.'],
 proof:['proof','The two ports','Fresh off the press','I thought I’d printed the lighthouse twice. Then I saw the moon.','One little boat, and its shadow reaches both shores.'],
 card:['letter','The last summer','On the back, in faded pencil','“Rosa, remember how we opened the lion’s drawer? The sun wakes the flower. The moon puts it to bed. The flower dreams of the sun.”','Below the verse is a sketch of the lion fountain in the piazza. There are three blue tiles on the basin.'],
 concert:['print','Three Taps','Tonight in the piazza','Local musicians. One night only. Children, old friends, and cats admitted free.','I bet I know who put the accordion right in the middle.'],
 stamp:['fountain','The singing lion','Inside the fountain’s drawer','On the back, a promise signed with an R and a backwards L.','“We’ll meet when our shadows touch.”']
}
const a={started:false,line:[...V.fresh().line],walking:false,look:false,pet:false,reach:false,crank:2,levels:[...V.fresh().levels],distance:0,cat:0,band:0,flight:1,hand:0,veil:0,lift:0}
let s=V.fresh(), mode='title', time=0, previous=0, target=null, nearby=null, spots=[], keys=new Set(), actions={}, jobs=[], lastSave=0
let toastUntil=0, quietAt=90, hintAt=38, idled=false, hintLevel=0, hintKey='', storeOK=true, ready=false, audioOK=true, cursor=0, ropeTip=false
function saved(){try{return AfternoonSave.load()}catch{storeOK=false;return null}}
function save(){
  if(!a.started||!s.intro)return
  if(actions.checkpoint&&!s.loggia)s.patio=actions.checkpoint()
  try{town?.sync();AfternoonSave.write(s)}catch{
    if(storeOK)ping('Couldn’t save here. Check whether the game is open in another tab.',6,true)
    storeOK=false
  }
  lastSave=time
}
function after(t,fn){jobs.push({when:time+t,fn})}
function ping(text,seconds=3.9,top=false){
  $('toast').textContent=text;$('toast').className='on'+(top?' top':'')
  toastUntil=time+seconds
}
function resetHelp(){hintAt=time+46;idled=false}
function button(id,word,kind='pill',other=''){return '<button class="'+kind+'" data-do="'+id+'" '+other+'>'+word+'</button>'}
function keyButton(id,shortcut,label,kind='small',attrs=''){
  const key=shortcut.split(' ')[0]
  const glyph={ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Escape:'Esc',Backspace:'⌫'}[key]||key
  return button(id,'<kbd>'+glyph+'</kbd> '+label,kind,'aria-keyshortcuts="'+shortcut+'" '+attrs)
}
function useShortcut(k){
  for(const el of $('layer').querySelectorAll('button[aria-keyshortcuts]:enabled')){
    if(!el.closest('[hidden]')&&el.getAttribute('aria-keyshortcuts').toLowerCase().split(' ').includes(k)){
      el.click()
      return true
    }
  }
  return false
}
const closeButton=button('close','×','close','aria-label="Close"')
const picture=id=>'<img alt="" class="picture" src="'+Paint.image(id)+'">'
function panel(now,html,functions={}){
  if(mode==='world'&&now!=='world')town?.pause()
  a.embroidery=!!functions.embroidery
  const restoreFocus=mode===now&&document.activeElement?.matches('button:focus-visible')?document.activeElement.dataset.do:null
  $('layer').classList.toggle('instant',mode===now);mode=now;actions=functions
  target=null;a.walking=false;keys.clear()
  $('toast').className=''
  $('hud').hidden=now!=='world'
  $('hotspots').hidden=now!=='world'
  const previousPicture=$('layer').querySelector('.picture')
  $('layer').innerHTML=html
  const nextPicture=$('layer').querySelector('.picture')
  if(nextPicture&&nextPicture.src===previousPicture?.src)nextPicture.style.animation='none'
  if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur()
  if(restoreFocus)$('layer').querySelector('[data-do="'+restoreFocus+'"]')?.focus()
}
$('layer').addEventListener('click',event=>{
  const el=event.target.closest('[data-do]')
  if(el&&!el.disabled&&actions[el.dataset.do])actions[el.dataset.do]()
})
function chooseReply(k){
  const options=[...$('layer').querySelectorAll('button[data-do]:not(.close)')]
  const result=V.choiceKey(k,options.indexOf(document.activeElement),options.length)
  if(!result)return false
  if(result.prompt)ping('Click a choice or press its number.',3,true)
  else if(result.focus!=null)options[result.focus].focus()
  else options[result.select].click()
  return true
}
function world(){
  panel('world','')
  refresh()
  resetHelp()
}
function savedArea(prior){
  return ['moon','silk'].includes(prior.position?.path)?'The moonlit piazza':V.names[prior.area]
}
function savedPlace(prior){
  const patio=prior.patio?.inside?prior.patio:null
  const place=patio?'The Lemon Loggia':savedArea(prior)
  const active=V.active(prior)
  const goal=patio?(patio.won?loggiaGoal(patio):'Make the sun whole'):
    active==='free'?'Supper for two':goalTitle(active,prior)
  return '<span class="bookmark"><i>'+place+'</i> &nbsp;·&nbsp; '+goal+'</span>'
}
function title(){
  const prior=saved()
  a.started=false
  panel('title',picture('summer')+'<div class="cover"><i class="beacon" aria-hidden="true"></i><svg viewBox="0 0 180 52" class="flourish" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M10 40q10-6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0 M55 48q9-5 18 0t18 0t18 0t18 0"/><path d="M60 33A31 31 0 0 1 120 33 M48 31l-9-2 M132 31l9-2 M51 21l-7-4 M129 21l7-4"/></g><g fill="currentColor"><circle cx="74" cy="27" r="3.5"/><circle cx="90" cy="21" r="4.2"/><circle cx="106" cy="27" r="3.5"/></g></svg><h1>Three Taps <i>Across the Bay</i></h1>'+(prior?savedPlace(prior):'')+button('begin',prior?'Continue &nbsp; ›':'Begin &nbsp; ›','choice')+(prior?button('new','Start again','secondary'):'')+'</div>',{begin:()=>begin(prior),new:()=>restart(title)})
}
function makeTown(){
  return Platform.town({canvas:$('town'),art:townArt,keys,sound:Sound,save,refresh,resetHelp,names:V.names,
    mode:()=>mode,ping,talk:lines=>say('Nina',lines),
    arrive(area){
      const first=!s.visits.includes(area)
      if(area==='wall')a.cat=first?0:1
      if(first)s.visits.push(area)
      setCoast();Sound.water(0);save()
      if(first&&area==='band'&&!s.concert)ping('The middle of the bridge is gone.',2.1)
      if(first&&area==='wall'&&Math.cos(s.position.yaw)<-.33)ping('Turn toward the red awning   ·   Drag or use Q and E',5.2)
    },
    story(id,preview,crossing){
      if(id==='line')moveLine(preview)
      if(id==='takeCloth')release()
      if(id==='balance')firstStep(preview)
      if(id==='lookUp')lookUp()
      if(id==='gallery')postcard(preview)
      if(id==='awning')blueAwning(preview,crossing)
      if(id==='borrow'){
        const ticket=document.createElement('div')
        ticket.className='borrowedLight'
        ticket.innerHTML='<img alt="" src="'+Paint.image('passage')+'"><i class="glint"></i>'
        $('hud').append(ticket)
        after(2.4,()=>ticket.remove())
      }
      if(id==='advance')actions.advance?.()
      if(id==='garden')travel('garden',114)
      if(id==='board')funicular()
      if(id==='train')V.ticket(s)?funicular():timetable()
      if(id==='parcel')parcel()
      if(id==='cross')cross()
      if(id==='supper')supper()
      if(id==='echo')withLina()
    }})
}
function begin(prior){
  s=prior||V.fresh()
  if(townArt&&!town){
    try{town=makeTown()}catch(e){console.error(e);$('town').hidden=true}
  }
  town?.enter(s,a)
  Object.assign(a,{started:true,line:[...s.line],cat:1,flight:1,hand:0,crank:s.crank,levels:[...s.levels],distance:0,band:s.concert?1:0,pet:false,reach:false,lift:0,veil:0})
  jobs=[];quietAt=time+95;hintKey=''
  Sound.start(!prior);Sound.water(0);setCoast()
  if(prior?.patio?.inside&&town){kitchen();return}
  Sound.song(s.area==='night'||['moon','silk'].includes(s.position?.path)?'nocturne':s.answered?'echo':s.concert?'concert':'terrace',.94,prior?.6:2.8)
  if(prior&&!town&&V.canDiscover(s)&&s.high){firstStep(done=>{target={x:565,then:done}});return}
  if(prior){
    world()
    if(V.active(s)==='shade'&&!s.position?.path)ping('Lina left a parcel above the piazza.',4)
    else if(V.active(s)==='signal')ping('Three flashes across the bay. I need the telescope in the roof garden.',4)
    else if(!town)ping(savedArea(s),4)
    return
  }
  function start(){
    s.intro=true;world()
    ping(town?'WASD to walk   ·   Q/E or drag to turn   ·   F to interact':'Click to walk, or use the left and right arrows.',5.9)
    save()
  }
  function ask(){
    question('Aunt Rosa','I’m hoping an old friend will come to supper. It’s been forty years.',
      'Forty years? Who’s coming?', 'What if your friend doesn’t come?',answer,start)
    function answer(apron){
      s.apron=apron
      say('Aunt Rosa',[
        apron?'The girl who lent me this apron. I promised to give it back by four.':'Then we’ll eat her cake on the steps, just like last year. With forks this time.',
        'She stitched the first lemon on my good tablecloth. She was six.',
        'Will you fetch the cloth? It’s stuck on the line by the red awning in Laundry Lane.'
      ],start)
    }
  }
  say('Nina',[
    'Aunt Rosa! The good glasses! Who’s getting married?',
    ['Aunt Rosa','Nobody. I’d have baked a much bigger cake.']
  ],ask)
}
const speakers={
  'Nina':['left','#a23623','nina',209,508,207],
  'Lina':['right','#63397d','signal',556,104,499],
  'The girl':['right','#63397d','signal',556,104,499],
  'Aunt Rosa':['right','#145479','home',1271,394,143],
  'The clarinet player':['left','#36582e','bandmates',181,19,308],
  'The guitarist':['right','#842456','bandmates',844,0,307],
  'The woman in red':['left','#85373e','piazza',212,734,68]
}
function question(who,words,first,second,answer,close){
  const [side,color,...crop]=speakers[who]
  const line=Paint.portrait(...crop)+'<span class="speaker">'+who+'</span>'+words
  const choice=(id,n,reply)=>button(id,'<kbd>'+n+'</kbd>'+reply,'replyLine')
  const replies=choice('first',1,first)+choice('second',2,second)
  panel('question','<div class="bubble '+side+'" style="--voice:'+color+'">'+line+'<div class="replies">'+replies+'</div></div>',{
    first:()=>answer(true),second:()=>answer(false),close,key:chooseReply
  })
}
function say(speaker,lines,end=world,visual='',above=false){
  let i=0
  function display(){
    const item=lines[i], [who,words]=Array.isArray(item)?item:[speaker,item]
    const [side,color,...crop]=speakers[who]||['sign','#705029']
    const face=crop.length?Paint.portrait(...crop):''
    const text=face+'<span class="speaker">'+who+'</span>'+words+'<span class="go" aria-hidden="true">›</span>'
    const placement=who==='Lina'&&speaker==='Lina'&&visual?'left':side
    const card=button('advance',text,'bubble '+placement+(above?' above':''),'style="--voice:'+color+'"')
    const image=Array.isArray(item)&&item[2]
    const embroidery=image==='hem'
    const scene=image&&!embroidery?picture(image):visual
    panel('talk',scene+card,{embroidery,advance:()=>{i++;if(i===lines.length)end();else display()},close:end})
  }
  display()
}
function setCoast(){Sound.coast(({garden:.88,wall:.63,shop:.26})[s.area]??1)}
function travel(area,x,high=false,direction=1){
  if(area==='garden'&&!s.cloth)return
  const first=!s.visits.includes(area)
  if((s.area==='night'||['moon','silk'].includes(s.position?.path))&&area!=='night'){Sound.fade(2);quietAt=time+18}
  if(first)s.visits.push(area)
  Object.assign(s,{area,x,high,facing:direction,position:null})
  town?.enter(s,a)
  Object.assign(a,{veil:.79,pet:false,reach:false,lift:0,cat:area==='wall'&&first?-1:1,hand:0,flight:1})
  Sound.water(area==='piazza'?.32:0)
  setCoast()
  save();world()
  if(first&&area==='shop'){Sound.fade(1.72);quietAt=time+89;ping('The print shop',2.5)}
  else if(first&&area==='wall')ping('Laundry Lane',2.3)
  else if(first&&area==='garden'){Sound.song('echo',.79);quietAt=time+84;ping('A garden above the kitchen',3.8)}
  else if(first&&area==='band')ping('The footbridge is gone.',3.6)
  else if(area==='night'){Sound.song('nocturne',.82);quietAt=time+89;ping(first?'The same station. But it’s night.':V.names[area],3.6)}
  else if(first&&area==='station')ping('The chart table is just past the bell.',3.7)
  else if(!town)ping(V.names[area],2.2)
}
function refresh(){
  const goal=V.active(s)
  $('goal').textContent=goalTitle(goal)
  $('scene').setAttribute('aria-label',V.names[s.area]+'. '+$('goal').textContent)
  spots=[]
  function add(id,label,x,y,stand,go,opt={}){
    spots.push({id,label,x,y,stand,go,...opt})
  }
  const exit=(id,name,x,y,stand,to,at,arrow,primary=false,high=false,dir=1)=>
    add(id,name,x,y,stand,()=>travel(to,at,high,dir),{arrow,primary,w:128,h:128})
  function steps(id,name,to,primary){
    const up=to==='wall'
    const arrow='<svg viewBox="0 0 32 32" width="80%" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+(up?'M4 18H10V23H16V28H25 M20 5V18 M14 11L20 5L26 11':'M28 18H22V23H16V28H7 M12 5V18 M6 12L12 18L18 12')+'"/></svg>'
    add(id,name,83,up?566:582,80,()=>{
      travel(to,80)
      target={x:up?350:375}
    },{arrow,primary,w:140,h:145})
  }
  if(s.area==='home'){
    steps('lane','Laundry Lane','wall',['cloth','music','signal','ride','chart','door','friend','clocks','roof','secret','proof'].includes(goal))
    add('rosa','Aunt Rosa',1331,349,1195,rosa,{w:155,h:285,primary:['return','rosa','home','report','message'].includes(goal)})
    add('table',s.spoon?s.supper?'Supper for two':s.placed?'Sit with Rosa':'Set down Lina’s spoon':V.main(s)==='mirror'?'Use the mirror':s.answered?'Hear the glasses again':s.returned?'Tap the left glass':s.cloth&&!s.laid?'Lay the tablecloth':'The table',1040,599,952,table,{w:245,h:158,primary:goal==='glass'||goal==='mirror'})
    if(goal==='signal')add('sea','Look for the flashes',625,395,598,()=>say('Nina',['Three flashes, just to the right of our lighthouse. I need a better look from the roof.']),{w:94,h:153})
    add('cooking',town&&goal==='loggia'?'Enter the Lemon Loggia':'The kitchen',1583,536,1546,kitchen,{w:134,h:253})
  }
  if(s.area==='wall'){
    const tip=V.canopy(s.crank).tip
    if(!s.high){
      steps('terrace','Rosa’s terrace','home',['return','rosa','home','report','mirror','message'].includes(goal))
      exit('square','The piazza',1577,565,1568,'piazza',121,'→',['music','ride','chart','door','friend','clocks','secret','proof'].includes(goal))
      if(!s.cloth)add('handle','Turn the crank',1210,722,1108,crank,{w:142,h:147,primary:!V.canopy(s.crank).reachable})
      add('slope',V.canopy(s.crank).reachable?s.walkedShadow?'Climb the shadow':'Try one foot':'The shadow',tip.x,tip.y,Math.min(tip.x,700),ascend,{w:124,h:129,primary:V.canopy(s.crank).reachable&&!s.cloth})
      if(!s.cloth)add('linen','The good tablecloth',1096,299,929,()=>ascend('linen'),{w:286,h:200,remote:true,primary:!s.peek})
      if(s.trail)add('garden','The roof',1044,181,915,()=>ascend('garden'),{remote:true,arrow:'↗',primary:goal==='signal'||goal==='roof'})
      add('market','The fruit stall',1409,632,1330,()=>say('Sign on the figs',['“One coin each. Two if you squeeze them.”']),{w:130,h:119})
    }else{
      add('down','Climb down',tip.x,tip.y,tip.x,descend,{arrow:'↙',w:155,h:150})
      if(!s.cloth)add('linen','Free the clothesline',1124,295,946,pulley,{w:308,h:201,primary:true})
      if(s.trail)exit('garden','The roof',1069,147,1024,'garden',114,'↗',goal==='signal'||goal==='roof')
      add('cat','Pet the cat',V.catX,V.ramp(V.catX)-55,V.catX-65,pet,{w:123,h:113})
      add('window','The high window',617,151,606,()=>say('Nina',['I could leave a saucer there. She’d have a sea view.']))
    }
  }
  if(s.area==='garden'){
    exit('lane','Laundry Lane',63,429,79,'wall',1008,'↙',['return','rosa','home','report','mirror','message'].includes(goal),true,-1)
    add('rooflight','Look through',244,553,349,skylight,{w:294,h:165})
    add('bench','The envelope',635,552,521,readCard,{w:178,h:130,primary:goal==='roof'})
    add('swing','The old swing',860,456,770,()=>say('Nina',['Two sets of initials, cut into the bark.','R + L. The L is backwards.']),{w:112,h:128})
    add('lens','The telescope',1292,411,1218,telescope,{w:155,h:185,primary:goal==='signal'})
    add('gate',s.gate?'The piazza':'Unbolt the gate',1546,484,1499,gate,{w:145,h:203,arrow:'→'})
  }
  if(s.area==='piazza'){
    exit('lane','Laundry Lane',91,686,96,'wall',1525,'←',['cloth','return','rosa','home','report','mirror','message','signal','roof'].includes(goal),false,-1)
    add('cafe','The café',331,720,466,cafe,{w:192,h:180})
    add('water','The lion fountain',605,720,734,fountain,{w:143,h:176,primary:s.letter&&!s.fountain})
    add('poster','The poster',891,720,831,poster,{w:96,h:132})
    add('prints','The print shop',1000,700,1050,()=>travel('shop',165),{w:112,h:175,arrow:'↗'})
    if(!town&&s.loggia&&!s.spoon)add('parcel','Open Lina’s parcel',999,448,1008,parcel,{primary:true})
    add('train','The funicular',1048,279,1008,funicular,{w:242,h:276,primary:['ride','chart','door','friend','clocks'].includes(goal)})
    add('gate','The garden gate',252,173,230,()=>s.gate?travel('garden',1477,false,-1):say('Nina',['Bolted. I’ll have to open it from the roof garden.']),{w:148,h:139})
    exit('stairs',s.concert?'The bandstand':'The footbridge',1541,482,1604,'band',V.bandStairs,'↗',!s.concert)
  }
  if(s.area==='station'||s.area==='night')stationSpots(add,exit,goal)
  if(s.area==='shop')shopSpots(add,exit)
  if(s.area==='band'){
    exit('square','The piazza',59,297,V.bandStairs,'piazza',1576,'←',s.concert,false,-1)
    if(!s.concert){
      add('trio','The musicians',208,331,146,trio,{w:197,h:165,primary:!s.trio})
      add('rig','The banner ropes',385,447,356,rig,{w:121,h:125,primary:s.trio})
      add('gap','The broken bridge',1172,520,373,()=>say('Nina',['Nobody’s jumping that with an accordion.']),{w:123,h:146,remote:true})
    }else add('encore','Ask for an encore',1460,296,1301,()=>{Sound.song('concert');quietAt=time+91;ping('Three Taps   ·   Live at the bandstand')},{w:258,h:202})
  }
  if(town){town.update(spots,goal);return}
  $('hotspots').innerHTML=spots.map(p=>'<button id="spot-'+p.id+'" aria-label="'+p.label+'" class="spot'+(p.arrow?' exit':'')+(p.primary?' primary':'')+'" style="left:'+p.x/16.72+'%;top:'+p.y/9.41+'%;width:'+(p.w||106)/16.72+'%;height:'+(p.h||106)/9.41+'%"><span class="mark">'+(p.arrow||'')+'</span><span class="caption '+(p.x<210?'left':p.x>1420?'right':'')+'">'+p.label+'</span></button>').join('')
  for(const p of spots){
    p.el=$('spot-'+p.id)
    p.el.onclick=()=>walkTo(p)
  }
  nearby=null
  proximity()
}
function proximity(){
  let best=null,dist=117
  for(const p of spots){
    const d=Math.abs(s.x-p.stand)
    if(d<dist&&!p.remote){best=p;dist=d}
  }
  if(best!==nearby){
    nearby?.el.classList.remove('near')
    nearby=best;best?.el.classList.add('near')
  }
  a.look=s.area==='wall'&&(!s.high||s.x>883)
}
function walkTo(p){
  if(mode!=='world')return
  resetHelp()
  if(p.remote|| (s.area==='wall'&&!s.high&&p.id==='slope'&&!V.canopy(s.crank).reachable)){p.go();return}
  target={x:p.stand,then:()=>{s.facing=p.x<s.x?-1:1;p.go()}}
}
function lookUp(){
  const first=!s.peek&&!s.walkedShadow
  s.peek=true;save()
  if(s.crank===7){say('Nina',['Nearly! One more turn of the crank should do it.']);return}
  say('Nina',[first?'Hang on. How did that cat get up there? There’s nothing under her paws but shade.':'Still too high. I’ll roll the red awning out a bit farther.'])
}
function firstStep(stride,resume=world){
  if(!V.canDiscover(s)){resume();return}
  const lane=s.area==='wall'
  a.wonder=true
  Sound.fade(.38);quietAt=time+16;Sound.note(3,0,.54)
  const [side,color,...crop]=speakers.Nina
  const text=Paint.portrait(...crop)+'<span class="speaker">Nina</span>Wait. What’s holding me up? <span class="tryStep"><kbd>F</kbd> Take another step</span>'
  function move(){
    panel('stride','')
    Sound.note(1,0,.36)
    stride(()=>{
      V.discover(s)
      save()
      Sound.note(2);Sound.note(5,.19,.6);Sound.note(8,.48,.7)
      say('Nina',[lane?'Aunt Rosa! I’m walking on a <em>shadow!</em>':'I’m standing on a <em>shadow!</em> Come on, bring the band!'],()=>{
          a.wonder=false;resume()
        },'',true)
    })
  }
  panel('balance',button('advance',text,'bubble '+side+' above balance','style="--voice:'+color+'"'),
    {advance:move,close:move,key:k=>{if(['w','d','arrowup','arrowright'].includes(k)){move();return true}}})
  save()
}
function ascend(dest){
  if(!V.canopy(s.crank).reachable){
    lookUp()
    return
  }
  target={x:V.canopy(s.crank).tip.x,then:()=>{
    s.high=true;s.facing=1
    a.lift=V.floor({...s,high:false})-V.floor(s)
    Sound.step(true);refresh();save()
    if(!s.walkedShadow)target={x:365,then:()=>firstStep(done=>{target={x:565,then:done}})}
    else if(dest==='linen'||dest==='garden')walkTo(spots.find(p=>p.id===dest))
    else target={x:Math.max(s.x+100,438)}
  }}
}
function descend(){
  a.lift=V.floor(s)-V.floor({...s,high:false})
  s.high=false;refresh();save();Sound.step(false)
}
function pet(){
  s.pet=true;save();a.pet=true;a.petStarted=time
  panel('pet','',{close:finish,advance:finish})
  function finish(){if(actions.close===finish){a.pet=false;world();ping('A low, rusty purr.',2.4)}}
  Sound.purr()
  after(1.64,finish)
}


function awningPanel(color,hint,controls){
  const name={red:'Red awning',green:'Green awning',blue:'Blue awning'}[color]
  const icon='<svg class="canopy '+color+'" aria-hidden="true" viewBox="0 0 48 40">'+
    '<path fill="#fff8df" stroke="#874921" stroke-width="1.5" d="M3 23 10 7h28l7 16v5q-3.5 7-8.4 1-4.2 7-8.4 0-4.2 7-8.4 0-4.2 7-8.4 0Q7 35 3 28Z"/>'+
    '<path fill="currentColor" d="M3 23 10 7h5.6l-4.2 16v6Q7 35 3 28Zm16.8 0L21.2 7h5.6l1.4 16v6q-4.2 7-8.4 0Zm16.8 0L32.4 7H38l7 16v5q-4 7-8.4 1Z"/>'+
    '<path fill="none" stroke="#753d22" stroke-linecap="round" stroke-width="2" d="M2 23h44M8 6h32"/></svg>'
  return '<div class="tray puzzle canopyPanel">'+icon+'<div class="task"><strong>'+name+'</strong><div role="status">'+hint+'</div></div><div class="tools">'+controls+'</div></div>'
}
function crank(){
  let good=V.canopy(s.crank).reachable
  function adjust(d){
    const n=clamp(s.crank+d,0,8)
    if(s.crank===n)return
    s.crank=n;save();Sound.spot(12.79,.62,.61,d>0?1:.87)
    if(!good&&V.canopy(n).reachable)Sound.note(1,.23,.43)
    good=V.canopy(n).reachable
    render()
  }
  function leave(){a.reach=false;world();if(good)ping(s.walkedShadow?'The shadow reaches the paving.':'It touches the ground! I wonder…',3,true)}
  function render(){
    a.reach=true;s.facing=1
    const hint=good?'It touches the ground!':s.crank===7?'Almost there…':'Watch the tip of the shadow.'
    const controls=keyButton('less','ArrowLeft A ArrowDown S','Roll in','small',s.crank===0?'disabled':'')+
      keyButton('more','ArrowRight D ArrowUp W','Roll out','small',s.crank===8?'disabled':'')+
      keyButton('close','F','Done','small confirm')
    panel('crank',awningPanel('red',hint,controls),{less:()=>adjust(-1),more:()=>adjust(1),close:leave,advance:leave})
  }
  render()
}
function moveLine(cross){
  const joined=()=>s.line.every(n=>n===0)
  const finish=()=>{world();if(joined())cross()}
  function adjust(index,delta){
    const n=clamp(s.line[index]+delta,-2,2)
    if(n===s.line[index])return
    s.line[index]=n;save()
    Sound.spot(12.79,.52,.55,index===0?.88:1.1)
    if(joined()){Sound.note(2,.14);Sound.note(5,.33)}
    render()
  }
  function render(){
    const [slide,roll]=s.line
    const control=(id,key,label,disabled)=>keyButton(id,key,label,'small',disabled?'disabled':'')
    const hint=joined()?'The shadows meet!':!roll?'The tips are level.':'Join the glowing corners of shade.'
    const choices=control('left','ArrowLeft A','Slide left',slide===-2)+control('right','ArrowRight D','Slide right',slide===2)+
      control('inn','ArrowUp W','Roll in',roll===-2)+control('out','ArrowDown S','Roll out',roll===2)+
      (joined()?keyButton('advance','F','Cross the shadows','small confirm'):keyButton('close','Escape','Back','small back'))
    panel('line',awningPanel('green',hint,choices),{
      close:world,left:()=>adjust(0,-1),right:()=>adjust(0,1),inn:()=>adjust(1,-1),out:()=>adjust(1,1),
      advance:()=>{if(joined())finish()}
    })
  }
  render()
}
function cord(path,threaded){
  const colors=threaded?['#861f16','#df2520','#ff9471']:['#6b411b','#ba905d','#f9d99f']
  return '<g fill="none"><path d="'+path+'" stroke="'+colors[0]+'" stroke-width="17"/><path d="'+path+'" stroke="'+colors[1]+'" stroke-width="12"/><path d="'+path+'" stroke="'+colors[2]+'" stroke-width="3" stroke-dasharray="3 4"/></g>'
}
function spool(connected){
  return `<svg class="spool" aria-hidden="true" viewBox="0 0 80 60">
    ${cord('M27 42C43 42 43 30 63 30H80',true)}
    ${connected?'':'<circle cx="80" cy="30" r="8.5" fill="#861f16"/><circle cx="80" cy="30" r="6" fill="#df2520"/><path d="M76 28L81 26" stroke="#ff9471" stroke-width="2.5"/>'}
    <g transform="rotate(-12 22 30)" stroke-linejoin="round">
      <path d="M3 44V49C3 58 41 58 41 49V44Z" fill="#ba7736" stroke="#693b1c" stroke-width="2"/>
      <ellipse cx="22" cy="44" rx="19" ry="7" fill="#ffcf75" stroke="#693b1c" stroke-width="2"/>
      <path d="M7 14V44C7 51 37 51 37 44V14Z" stroke="#8e201a" stroke-width="2" fill="#df2520"/>
      <path d="M7 22Q20 30 37 21M7 29Q23 36 37 28M7 36Q20 43 37 35M7 42Q22 49 37 41" fill="none" stroke="#95181b" stroke-width="2.5"/>
      <path d="M11 21L19 23M11 28L19 30M11 35L19 37M11 41L19 43" stroke="#ff8861" stroke-width="3" stroke-linecap="round"/>
      <path d="M3 10V15C3 24 41 24 41 15V10Z" fill="#bc7535" stroke="#693b1c" stroke-width="2"/>
      <ellipse cx="22" cy="10" rx="19" ry="7" fill="#ffd583" stroke="#693b1c" stroke-width="2"/>
      <ellipse cx="22" cy="10" rx="7" ry="3" fill="#693b1c"/>
    </g>
  </svg>`
}
function pulley(){
  const tip=V.thread(s.tiles)
  if(mode!=='pulley')cursor=tip.path.at(-1)??6
  function turn(i){
    cursor=i
    const was=tip.path.length
    s.tiles=V.turn(s.tiles,i)
    Sound.spot(15.31,.3,.38,.91+i*.035)
    const now=V.thread(s.tiles)
    if(now.free){release();return}
    if(now.path.length>was)Sound.note([7,0,1,4,2][Math.min(4,now.path.length>>1)],.06,.29)
    save();pulley()
  }
  function select(i){
    cursor=i
    for(const tile of $('mechanism').querySelectorAll('.tile'))tile.classList.toggle('selected',tile.dataset.do==='tile'+i)
  }
  const f={close:world,help:()=>{ropeTip=!ropeTip;pulley()},advance:()=>turn(cursor),key:k=>{
    if(!['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(k))return false
    select(V.puzzleCursor(cursor,k,3,3))
    $('mechanism').querySelector('.selected').focus()
    return true
  }}
  const tiles=s.tiles.map((z,i)=>{
    const [one,two]=V.ports(i,z), ends=['100 50','50 100','0 50','50 0']
    const path='M'+ends[one]+' Q50 50 '+ends[two]
    const live=tip.path.includes(i)
    const line=cord(path,live)
    f['tile'+i]=()=>turn(i)
    return button('tile'+i,'<svg viewBox="0 0 100 100"><g fill="#194e78">'+[0,1,2,3].map(j=>'<path transform="rotate('+j*90+' 50 50)" d="M6 7Q25 6 28 21Q10 28 6 7Z M8 29L13 34L8 39L3 34Z"/>').join('')+'</g>'+line+'</svg>','tile','aria-label="Turn tile '+(i+1)+'"')
  }).join('')
  const progress=tip.path.length?tip.path.length+' of 9 tiles threaded':'Start with the tile beside the spool.'
  const clue='Follow the bottom row to the right, the middle row to the left, and the top row to the arrow.'
  panel('pulley','<div class="veil"><div class="paper" id="mechanism">'+closeButton+'<div><div class="tag">The clothesline</div><h2>A tangled line</h2><p>Turn the tiles to guide the red cord from the spool to the arrow. Use all nine tiles.</p><p>'+(ropeTip?clue:'<i>'+progress+'</i>')+'</p><div class="puzzleHint"><kbd>↑ ↓ ← →</kbd> Select a tile &nbsp; <kbd>F</kbd> Turn</div><div class="actions">'+keyButton('help','H',ropeTip?'Hide clue':'A clue','small')+'</div></div><div class="board">'+spool(tip.path.length>0)+tiles+'</div></div></div>',f)
  $('mechanism').querySelectorAll('.tile').forEach((tile,i)=>tile.onfocus=()=>select(i))
  select(cursor)
}
function release(){
  s.cloth=true;s.trail=true;s.pinned='main'
  a.flight=0;a.reach=true;a.hand=-.43;after(.46,()=>{a.reach=false})
  save();Sound.spot(20.14,1.91,.67);Sound.note(8,.69)
  panel('release','',{close:finish,advance:finish})
  function finish(){
    if(mode!=='release')return
    a.reach=false;a.flight=1;a.hand=0
    if(!town){say('Nina',['Got it! I can see a garden up on the roof.'],world);return}
    const garden=()=>{s.pinned='roof';save();world();town.highlight('garden')}
    const home=()=>travel('home',420)
    panel('foundCloth','<div class="tray puzzle awning"><span>The cloth’s in my bag. There’s a garden just above me!</span><div>'+
      button('garden','<kbd>1</kbd> Explore the roof garden','small')+button('home','<kbd>2</kbd> Go straight to Rosa','small')+
      button('close','<kbd>3</kbd> Stay here','small')+'</div></div>',{
        garden,home,close:world,key:chooseReply
      })
  }
  after(3.87,finish)
}
function layCloth(){
  s.laid=true;s.pinned='main'
  Sound.spot(20.45,1.34,.6);Sound.note(8)
}
const bandDirections='Through Laundry Lane, past the red funicular, and up the steps to the bandstand.'
function rosa(){
  s.talk=true
  if(!s.cloth){
    if(s.walkedShadow&&s.crank===8){say('Aunt Rosa',['Did you find the cloth? It’s by the striped awning in Laundry Lane.']);return}
    say('Aunt Rosa',[s.peek?'The brass crank makes the red awning longer. The cat loves it.':'Up the steps. Look for the red awning in Laundry Lane.','If you see a cat on my washing, send her a bill.']);return
  }
  if(!s.delivered){
    const lines=s.walkedShadow?[
      ['Nina','I walked right up the wall, Aunt Rosa. On a shadow!'],
      ['Aunt Rosa','Let me see your knees.'],
      ['Nina','Still got both.']
    ]:[]
    lines.push(
      ['Nina','Which lemon did your friend sew?','hem'],
      ['Aunt Rosa','I used to know! Then I copied hers all the way round.','hem'])
    if(!s.laid)layCloth()
    s.delivered=true;s.pinned='main';save()
    if(s.letter)lines.push(
      ['Aunt Rosa','Oh, you found our picture! That’s me in red. My dinner guest is the one in the straw hat.','card'])
    if(!s.concert){
      lines.push('We made up a song at this table. “Three Taps.” I hired the band to play it for her.')
      if(V.level(s.levels))lines.push(['Nina','I lined up the shadows for the band. Now they want me to go first.'],
        'I’d come with you, but somebody has to mind the soup.')
      else if(s.trio)lines.push(['Nina','I met them! They’re stuck at the broken bridge. I think I can get them across.'],
        'Oh, Nina. She’ll know it from the first three notes.')
      else lines.push('Now they’re stuck at a broken bridge. Think you can get them across to the bandstand?',bandDirections)
    }
    say('Aunt Rosa',lines,()=>s.concert?homecoming():world())
    return
  }
  if(s.concert&&!s.returned){homecoming();return}
  if(s.answered){rosaAcross();return}
  if(!s.returned&&V.level(s.levels)){say('Aunt Rosa',['The band’s waiting for you by the bridge. Off you go!']);return}
  say('Aunt Rosa',s.returned?['Tap the left glass three times. I’ve only got two of those left.']:['I want to surprise my friend with our song, “Three Taps.” Can you help the band cross the broken bridge?',bandDirections])
}
function homecoming(){
  s.returned=true;s.pinned='main';save()
  say('Aunt Rosa',['There it is! “Three Taps.” We used to play it right here, with two teaspoons and two glasses.','One summer we broke seven glasses. My mother started serving water in jam jars.','Try three taps on the left glass. Any rhythm you like. Gently.'])
}
function table(){
  if(s.spoon){supper();return}
  if(V.main(s)==='mirror'){mirror();return}
  if(s.returned){glasses();return}
  if(s.cloth){
    if(!s.laid){layCloth();save()}
    const line=s.delivered?'Rosa even copied the little leaves.':'They all look alike! I’ll have to ask Rosa which one her friend sewed.'
    say('Nina',[['Nina',line,'hem']])
    return
  }
  say('Nina',['Two glasses. Rosa polished one so carefully I thought she’d rub a hole in it.'])
}
function rim(id){
  return '<span class="rim" id="'+id+'" aria-hidden="true"><i></i><i></i><i></i></span>'
}
function ringGlass(id,beat,lina){
  const glass=$(id)
  glass.children[beat].classList.add('struck')
  const ripple=document.createElement('b')
  glass.append(ripple)
  after(.75,()=>ripple.remove())
  Sound.spot(47.155,.19,lina?.47:.54,(lina?1.14:1)*[1,1.04,1.12][beat])
  if(lina)Sound.note(beat,0,.29)
}
function playKnock(glass,gaps,done){
  const scene=actions
  const [first,second]=gaps||[190,510]
  const delay=glass==='farGlass'?1.15:.88
  const beats=[0,first,first+second]
  beats.forEach((ms,i)=>after(delay+ms/1000,()=>{
    if(actions===scene)ringGlass(glass,i,true)
  }))
  after(delay+beats[2]/1000+.85,()=>{if(actions===scene)done()})
}
function glasses(){
  Sound.fade(.86);quietAt=time+56
  const taps=[]
  function tap(){
    if(taps.length>=3)return
    ringGlass('myGlass',taps.length,false)
    taps.push(performance.now())
    if(taps.length<3){
      $('tapcount').textContent=taps.length===1?'Two more…':'One last tap…'
      return
    }
    $('strikeGlass').hidden=$('glassControls').hidden=true
    const gaps=V.rhythm(taps)
    playKnock('farGlass',gaps,()=>{
      Sound.song('echo',.87)
      if(s.answered){world();return}
      s.rhythm=gaps;s.answered=true;progress()
      say('Nina',[['Nina','I didn’t touch that one.','glass'],
        ['Aunt Rosa','I’ve tapped on that glass every summer for forty years.','glass'],
        ['Aunt Rosa','That’s the first time she’s tapped back.','glass'],
        ['Nina','There! Across the bay. Three flashes.'],
        ['Aunt Rosa','Her little mirror! Nina, can you see her through the telescope in the roof garden?']],world,picture('watch')+'<i class="glint answerFlash"></i>')
    })
  }
  const strike=button('tap','','','id="strikeGlass" aria-label="Tap the left glass"')
  const prompt='<div class="tray puzzle" id="glassControls"><span id="tapcount" role="status">Three taps, any rhythm.</span>'+
    keyButton('tap','F','Tap the left glass','small confirm')+'</div>'
  panel('glass',picture('glass')+'<div id="glass">'+closeButton+strike+rim('myGlass')+rim('farGlass')+'</div>'+prompt,{close:world,advance:tap,tap})
}
function blueAwning(preview,crossing){
  let moon=false,checked=false
  function move(direction){
    const next=clamp(s.runner+direction,-2,2)
    if(moon||next===s.runner)return
    s.runner=next
    Sound.spot(12.79,.47,.38,1+direction*.08)
    save()
    render()
  }
  function leave(){
    preview(false)
    world()
  }
  function turn(){
    if(moon&&!s.runner){leave();crossing();return}
    moon=!moon
    checked=true
    preview(moon)
    Sound.note(moon?s.runner?2:8:0,0,.47)
    render()
  }
  function render(){
    const clue=moon?s.runner===0?'It touches my tile!':
      s.runner<0?'Too short. Slide right in daylight.':'Too far. Slide left in daylight.':
      checked?'Slide in daylight. Check in moonlight.':'Can the moonlit shadow reach my tile?'
    const control=moon?s.runner?'Back to daylight':'Step onto the shadow':'Borrow the moon'
    const shift=moon?'':keyButton('less','ArrowLeft A','Slide left','small',s.runner===-2?'disabled':'')+
      keyButton('more','ArrowRight D','Slide right','small',s.runner===2?'disabled':'')
    panel('awning',awningPanel('blue',clue,shift+keyButton('turn','F',control,'small confirm')+keyButton('close','Escape','Back','small back')),
      {close:leave,less:()=>move(-1),more:()=>move(1),turn,advance:turn})
  }
  render()
}
function parcel(){
  if(!s.loggia)return
  if(!s.spoon){s.spoon=true;progress();Sound.note(8)}
  postcard('keepsake',()=>{
    world()
    ping(town?'Back down the shadows, or straight to Rosa’s terrace from Places.':'I’ll take this to the table on the terrace.',4.6)
  })
}
function supper(){
  const view=picture('visitor')
  function linger(){
    const invite=town?keyButton('withLina','2','Make up a tune with Lina'):''
    const options=keyButton('again','1','Play with the glasses again')+invite+keyButton('close','Escape','Back to the village','small back')
    panel('supper',view+'<div class="tray puzzle">'+options+'</div>',{
      again:play,withLina:()=>{world();town.highlight('echo')},advance:world,close:world
    })
  }
  function duet(){
    if(!s.supper){s.supper=true;progress()}
    Sound.song('duet',.94,.16);quietAt=time+112
    linger()
  }
  function play(){
    Sound.fade(.68);quietAt=time+86
    let taps=0
    function tap(){
      if(taps===3)return
      ringGlass('rosaRim',taps++,false)
      if(taps<3){$('tapsLeft').textContent=taps===1?'Two more…':'One last tap…';return}
      $('lastTap').hidden=$('rosaGlass').hidden=true
      after(.68,()=>{
        if(actions.advance!==tap)return
        if(s.supper){duet();return}
        say('Lina',[
          'Rosa? Am I too late?',
          ['Aunt Rosa','Forty years late. Just in time for supper.'],
          ['Aunt Rosa','I was afraid you wouldn’t know me.'],
          s.lemon?'Who else would sew a whole grove to keep my lemon company?':s.apron?'Rosa. You’re wearing my apron.':'Who else would bake me a cake every summer?',
          ['Aunt Rosa',s.lemon?'It looked lonely.':s.apron?'I was going to give it back at four.':'Nina, fetch the cake. We’ll need three forks.']
        ],duet,view)
      })
    }
    const prompt='<div class="tray puzzle" id="lastTap" hidden><span id="tapsLeft" role="status">Answer Lina with three taps.</span>'+
      keyButton('advance','F','Tap Rosa’s glass','small confirm')+'</div>'
    const glass=button('advance','','','id="rosaGlass" aria-label="Tap the glass by Rosa" hidden')
    panel('lastSong',view+rim('linaRim')+rim('rosaRim')+glass+prompt+closeButton,{close:world})
    playKnock('linaRim',s.rhythm,()=>{
      $('lastTap').hidden=$('rosaGlass').hidden=false
      actions.advance=tap
    })
  }
  if(s.supper){linger();return}
  if(s.placed){play();return}
  s.placed=true;progress()
  say('Nina',['There. One teaspoon for the girl in the straw hat.',
    ['Aunt Rosa','My brother got grounded for a week over that spoon.']],play)
}
function progress(){
  s.pinned='main';hintKey='';save()
}
function follow(id){
  s.pinned=id
  hintKey=''
  save();notebook()
}
function gate(){
  if(!s.gate){s.gate=true;save();Sound.spot(31.04,.76,.5)
    say('Nina',['Just a bolt. Now I can come straight up from the piazza.'],()=>travel('piazza',248))
  }else travel('piazza',248)
}
function readCard(){
  const newClue=!s.letter&&!s.fountain
  s.letter=true;save()
  postcard('card',()=>{
    world()
    if(newClue)ping('New in my notebook · Open the fountain’s drawer',4.8)
  })
}
function postcard(id,back=world){
  Sound.page()
  const torn=id==='passage'&&!s.shared
  const [,title,where,words,ps]=torn?['','Lina’s half','The drawer under the chart','The bottom half of their ticket. That’s Lina in the window!','She asked me to take it to Rosa on the terrace.']:prints[id]
  const simple=id==='vespers'&&!town
  const caption=id==='visitor'&&!s.rhythm?'Lina went first this time. We tapped back.':words
  panel('print','<div class="veil"><article class="paper postcard'+(torn?' torn':'')+'">'+closeButton+'<img alt="'+title+'" src="'+Paint.image(id)+'"><div><div class="tag">In my notebook</div><h2>'+title+'</h2><h3>'+where+'</h3><p>'+(simple?'“Rosa! Look below the red carriage in the piazza. I left you a parcel.”':caption)+'</p><p><i>'+(simple?'“Try to act surprised.”':ps)+'</i></p><div class="actions">'+button('close','Put away')+'</div></div></article></div>',{advance:back,close:back})
}
function skylight(){
  const first=V.wave(s)
  save()
  if(first)Sound.spot(34.1,1.78,.24)
  say('Nina',[first?'She’s waving! She’s got flour right up to her knuckles.':'How does she always know when to look up?'],world,picture('wave'))
}
function kitchen(){
  if(V.main(s)==='loggia'){
    const collect=()=>{s.loggia=true;s.patio=null;progress()}
    if(!town){collect();postcard('vespers');return}
    Platform.loggia({image:Paint.image,picture:Paint.picture,sound:Sound,panel,button,keys,story:true,resume:s.patio,save,foundCard:collect,
      exit:()=>{setCoast();world();quietAt=time+6
        if(s.loggia)ping('The red funicular is in the piazza. I’ll need its shadow.',4.7)
      }})
    return
  }
  const moment=V.kitchen(s)
  save()
  if(!moment){ping('The smell of warm bread and rosemary.',2.3);return}
  if(moment==='wave'){say('Aunt Rosa',['I nearly put the flour in the soup when I saw your nose up there.']);return}
  const observations={
    cloth:'Onions. My eyes are watering all the way out here.',
    return:'I’d better keep the good cloth away from that tomato sauce.',
    rosa:'Rosa’s tied her apron in a double knot. She means business.',
    music:'There’s a pot of soup in there big enough for the whole band.',
    home:'The pot lids rattle along with the music.',
    glass:'Two little teaspoons are missing from the rack.',
    free:s.apron?'I’d better find Rosa an apron of her own.':'I’ll cut the cake. Three slices this time.'
  }
  say('Nina',[observations[moment]||'Rosa left the soup on the smallest flame. Two bowls are warming by the stove.'])
}
function telescope(){
  let pos=47,found=false
  function move(v){
    pos=clamp(v,17,83)
    $('lens').style.setProperty('--x',pos+'%')
    if(pos>=76&&!found){
      found=true;s.beacon=true;save()
      Sound.note(3);Sound.note(0,.45)
    }
    const focused=s.answered&&pos>=76
    $('focus').hidden=!focused
    $('lensnote').hidden=focused
    $('lensnote').textContent=s.answered?'Find the flashes across the bay':found?'Two lighthouses. I can barely see the far one.':'Look across the bay'
  }
  function focus(){
    if(!s.answered||pos<76)return
    if(!s.sighted){s.sighted=true;progress()}
    Sound.fade(.8);Sound.note(0,.1,.43);Sound.note(1,.36,.41);Sound.note(2,.96,.38)
    const sight=picture('signal')+'<i class="glint mirrorFlash"></i>'
    if(s.told){
      say('Nina',[s.supper?'There she is. And her shadow’s still at supper.':'Lina’s still up there with her mirror.'],world,sight)
      return
    }
    function closer(){
      const photo=s.letter?'<img class="oldPhoto" alt="Rosa and the girl in the straw hat beneath the lemon tree" src="'+Paint.image('card')+'">':''
      const ribbon=s.letter?'That’s the girl from Rosa’s picture. She hasn’t grown an inch.':'A straw hat with a big red bow. I’ll ask Rosa if she knows her.'
      say('Nina',[ribbon],world,'<div class="nearLight passthrough">'+sight+'</div>'+photo)
    }
    const look=s.letter?'Hold up the old picture':'Look closer'
    panel('sighting',sight+keyButton('advance','F',look+' &nbsp; ›','pill reply')+closeButton,{advance:closer,close:world})
  }
  const light=s.answered?'<i class="glint farFlash"></i>':''
  const controls=keyButton('left','ArrowLeft A','Look left')+'<span id="lensnote" role="status"></span>'+
    keyButton('focus','F','Focus on the far lighthouse','small confirm','id="focus" hidden')+keyButton('right','ArrowRight D','Look right')
  panel('lens',picture('lens')+light+'<div id="lens"></div>'+closeButton+'<div class="tray puzzle">'+controls+'</div>',
    {close:world,left:()=>move(pos-9),right:()=>move(pos+9),advance:focus,focus})
  move(pos)
  const aim=e=>{const rect=$('lens').getBoundingClientRect();move((e.clientX-rect.left)/rect.width*100)}
  $('lens').onpointermove=e=>{if(e.buttons||!found)aim(e)}
  $('lens').onpointerdown=aim
  $('lens').onclick=e=>{aim(e);focus()}
}
function cafe(){
  s.cafe=true;save()
  say('The woman in red',s.fountain?['Those girls played that tune till midnight. I could hum it in my sleep.']:s.letter?['You found their picture! Read me the verse on the back. Slowly, so I can play along.']:['The lion knows a song. If you get it right, a little drawer opens behind the tiles.','Rosa’s friend wrote it on the back of a picture. They used to hide their treasures up by the lemon tree.'])
}
function timetable(){
  if(town){say('Nina',['No driver. No ticket office. How do people get on that thing?']);return}
  a.carriage=true
  say('Chalk on the timetable',['“Passengers must have a ticket. Cats ride free.”',['Nina','See those ears in the window? She’s got a whole carriage to herself.']],()=>{a.carriage=false;world()})
}
function poster(){s.print=true;save();postcard('concert')}
const noteNames=['Flower','Sun','Moon'],noteSigns=['✿','☀','☾']
function withLina(){
  Sound.fade(.68)
  const notes=[],voices=['Nina','Lina']
  let last=0,listening=true
  const pads=noteSigns.map((symbol,i)=>button('key'+i,'<kbd>'+(i+1)+'</kbd>'+symbol,'playnote','aria-label="'+noteNames[i]+'"')).join('')
  function finish(){quietAt=time+36;a.chime=0;world()}
  const handlers={close:finish,replay:()=>play(s.tune,false),
    key:k=>{
      if(!['1','2','3'].includes(k))return false
      strike(Number(k)-1)
      return true
    }}
  for(let i=0;i<3;i++)handlers['key'+i]=()=>strike(i)
  const lines=voices.map((name,i)=>'<span class="voice'+i+'">'+name+' <b id="part'+i+'">· · ·</b></span>').reverse().join('')
  panel('echo','<div class="tray puzzle jam"><div class="response">'+lines+'</div><div class="tools"><span role="status" id="invitation">Play any three notes</span>'+
    pads+keyButton('replay','R','Play our tune','small','id="listen"')+keyButton('close','Escape','Go back','small back')+'</div></div>',handlers)
  $('listen').hidden=!s.tune
  const keys=[...document.querySelectorAll('.jam .playnote')]
  function later(delay,fn){after(delay,()=>{if(actions===handlers)fn()})}
  function clear(){for(let i=0;i<2;i++)$('part'+i).textContent='· · ·'}
  function flash(index,n,tune,lina){
    $('part'+Number(lina)).textContent=noteSigns.map((_,i)=>i<=n?noteSigns[tune[i][0]]:'·').join(' ')
    const pad=keys[index]
    pad.classList.add('lit')
    later(.15,()=>pad.classList.remove('lit'))
    if(lina)a.chime=1
    Sound.answer(index,lina)
  }
  function play(tune,lina){
    if(!tune||(!listening&&!lina))return
    listening=false
    $('listen').disabled=true
    for(const pad of keys)pad.disabled=true
    if(!lina)clear()
    $('invitation').textContent=lina?'Lina’s turn':'My turn'
    let at=lina?.42:.06
    tune.forEach(([pitch,pause],n)=>{
      at+=pause
      later(at,()=>flash(pitch,n,tune,lina))
    })
    later(at+.18,()=>{
      if(!lina){play(V.backwards(tune),true);return}
      $('invitation').textContent='Play another three notes'
      $('listen').hidden=false
      $('listen').disabled=false
      for(const pad of keys)pad.disabled=false
      listening=true
      notes.length=0
    })
  }
  function strike(pitch){
    if(!listening)return
    if(!notes.length)clear()
    notes.push([pitch,notes.length?clamp(time-last,.18,.85):0])
    last=time
    flash(pitch,notes.length-1,notes,false)
    $('listen').disabled=true
    $('invitation').textContent=notes.length===1?'Two more notes':'One more note'
    if(notes.length===3){
      s.tune=notes.slice()
      save()
      play(V.backwards(s.tune),true)
    }
  }
}
function fountain(){
  if(s.fountain){postcard('stamp');return}
  const taps=[],answer=[1,0,2,0,1],names=noteNames,symbols=noteSigns
  const prompt='Press the tiles on the fountain. Five notes open the drawer.'
  function showNotes(){
    $('progress').innerHTML=answer.map((_,i)=>'<span>'+(symbols[taps[i]]||'·')+'</span>').join('')
    $('progress').setAttribute('aria-label',taps.length+' of 5 notes. '+taps.map(i=>names[i]).join(', '))
    $('clearNotes').disabled=!taps.length||s.fountain
  }
  function clear(){
    taps.length=0
    $('fmsg').textContent=prompt
    showNotes()
  }
  function strike(i){
    if(s.fountain)return
    if(taps.length===answer.length)clear()
    taps.push(i)
    Sound.note([1,0,2][i])
    const el=$('bell'+i)
    el.classList.add('lit');after(.21,()=>el.classList.remove('lit'))
    if(taps.length===answer.length){
      const success=taps.every((v,i)=>v===answer[i])
      if(success){
        s.fountain=true
        if(s.pinned==='secret')s.pinned='main'
        save()
        $('fmsg').textContent='Look! They hid a print of the fountain in the fountain.'
        $('lion').classList.add('open')
        $('lionClue').hidden=$('clearNotes').hidden=true
        $('printInside').hidden=$('takePrint').hidden=false
        for(const tile of document.querySelectorAll('.porcelain'))tile.disabled=true
        Sound.spot(31.08,.59,.36,1,.33)
        Sound.note(8,.74)
      }else{
        $('fmsg').textContent='The drawer is still shut. Play a note to start a new tune.'
      }
    }
    showNotes()
  }
  const bells=names.map((name,i)=>button('bell'+i,'<kbd>'+(i+1)+'</kbd>','porcelain','id="bell'+i+'" aria-label="'+name+'"')).join('')
  const verse=s.letter?keyButton('verse','H','Reread the rooftop verse','secondary','id="verse"')+'<i id="lyric" hidden>'+prints.card[3]+'</i>':s.cafe?'The woman in red said to look by the lemon tree in the roof garden.':'I’ll ask the woman in red at the café. She’s got a good view of the lion.'
  const reveal=()=>{$('verse').hidden=true;$('lyric').hidden=false}
  const buttons=keyButton('clear','Backspace','Clear notes','small','id="clearNotes"')+
    keyButton('take','F','Take the print','small','id="takePrint" hidden')+button('close','Back to piazza','small')
  const stamp=picture('stamp')
  const drawer=button('take',stamp,'hiddenPrint','id="printInside" aria-label="Look inside the drawer" hidden')+
    '<div class="drawer">'+stamp+bells+'</div>'
  const clue='<div class="paper score"><div class="tag">Piazza del Leone</div><h2>The singing lion</h2>'+
    '<p id="fmsg" role="status">'+prompt+'</p><div id="progress" role="status"></div><p id="lionClue">'+verse+'</p><div class="actions">'+buttons+'</div></div>'
  const take=()=>{if(s.fountain)postcard('stamp')}
  panel('fountain','<div id="lion">'+stamp+drawer+clue+closeButton+'</div>',{
    close:world,clear,verse:reveal,take,advance:take,
    bell0:()=>strike(0),bell1:()=>strike(1),bell2:()=>strike(2),
    key:k=>{
      if(['1','2','3'].includes(k)){strike(+k-1);return true}
    }
  })
  showNotes()
}
function meetBand(){
  if(!s.trio){
    s.bandFirst=!s.delivered
    if(s.bandFirst)s.pinned='music'
  }
  s.trio=true;save()
}
function trio(){
  if(s.trio){say('The clarinet player',[V.level(s.levels)?'After you, Nina. I insist.':'Have a go at the brass winch. I can play a waltz if it helps you count.']);return}
  meetBand()
  say('The clarinet player',[s.delivered?'Rosa sent you? We’ve been rehearsing her song, “Three Taps,” all week.':'See that bandstand? We’re meant to be playing over there.',
    'Last night’s storm took the middle of the bridge. Left us three banners and a winch.',
    ['Nina',s.walkedShadow?'I walked on a shadow in Laundry Lane. Look where the banners cast theirs.':'Those shadows reach almost all the way across…'],
    ['The guitarist','Make it level, will you? I’ve only just tuned this thing.']],()=>{world();ping('The brass winch turns the banner ropes.',3.6,true)})
}
let rigClue=0
function pairedAdjustments(count,adjust){
  let selected=0
  function select(i){
    selected=i
    for(const el of $('layer').querySelectorAll('.pair'))el.setAttribute('aria-pressed',String(el.dataset.do==='pair'+i))
  }
  function key(k){
    if(['arrowleft','arrowright','a','d'].includes(k))select(V.puzzleCursor(selected,k,count))
    else if(['arrowup','w','arrowdown','s'].includes(k))adjust(selected,k==='arrowup'||k==='w'?1:-1)
    else return false
    return true
  }
  function pair(handlers,i,name,label){
    handlers['pair'+i]=()=>select(i)
    handlers['up'+i]=()=>{select(i);adjust(i,1)}
    handlers['down'+i]=()=>{select(i);adjust(i,-1)}
    return keyButton('pair'+i,String(i+1),name,'pair','aria-label="'+label+'" aria-pressed="'+(selected===i)+'"')
  }
  return {key,pair,select}
}
function rig(){
  meetBand()
  if(V.level(s.levels)){cross();return}
  const labels=['✿ &nbsp; ☀','☀ &nbsp; ☾','✿ &nbsp; ☾']
  const controls=pairedAdjustments(3,(i,d)=>shift(i,-d))
  function shift(i,d){
    const ls=V.wind(s.levels,i,d)
    if(ls===s.levels){$('rigmsg').textContent='That pair has reached the end of its rope.';return}
    s.levels=ls;save();Sound.spot(12.85,.39,.49,1+i*.06)
    if(V.level(ls)){
      if(!town){
        if(s.walkedShadow)cross()
        else {
          s.x=535
          firstStep(done=>{target={x:763,then:done}},cross)
        }
        return
      }
      Sound.note(2);Sound.note(4,.42)
      say('The clarinet player',s.walkedShadow?['Splendid. After you, Nina. I insist.']:[['Nina','They fit! Just like the missing planks. I’m going to try something.']],()=>{
        world();ping(s.walkedShadow?'Walk the shadows to the bandstand.':'Try the edge of the first shadow.',4.2)
      })
      return
    }
    drawRig()
  }
  function drawRig(){
    const msg=['Line up the three shadows with the broken bridge.','Each rope moves the two banners shown. Watch the top edges of the shadows.','After Reset, raise flower + sun three times. Raise sun + moon once. Lower flower + moon twice.'][rigClue]
    const f={key:controls.key,close:world,clue:()=>{rigClue=(rigClue+1)%3;drawRig()},reset:()=>{controls.select(0);s.levels=V.fresh().levels;save();drawRig()}}
    const knobs=labels.map((name,i)=>{
      const pair=['flower and sun','sun and moon','flower and moon'][i]
      const selector=controls.pair(f,i,name,pair)
      return '<div>'+button('up'+i,'↑','small','aria-label="Raise '+pair+'"')+selector+button('down'+i,'↓','small','aria-label="Lower '+pair+'"')+'</div>'
    }).join('')
    const back=keyButton('close','Escape','Back','secondary')
    const hint='<span class="puzzleHint">Choose a rope, then <kbd>↑</kbd> raise or <kbd>↓</kbd> lower</span>'
    panel('rig','<div class="tray puzzle" id="bannertray"><div id="rigmsg" role="status">'+msg+'</div><div class="rig">'+knobs+
      '</div><div class="actions">'+hint+keyButton('reset','R','Reset','secondary')+keyButton('clue','H',['A clue','Show me how','Hide clue'][rigClue],'secondary')+back+'</div></div>',f)
  }
  drawRig()
}
function cross(){
  s.concert=true;s.pinned='main';s.print=true;s.trio=true;save()
  if(!town)a.band=0
  rigClue=0
  Sound.song('concert',1,1.1);quietAt=time+78
  world()
  ping(s.delivered?'We did it! I bet Rosa can hear “Three Taps” from the terrace.':'We did it! They’re playing a song called “Three Taps.”',4.6)
  after(4.31,()=>{if(mode==='world'&&s.area==='band')ping('I tucked the concert poster into my notebook.',3.6)})
}


function route(goal) {
  const here=s.area,p=town&&s.position,high=s.high
  const towardHome={station:'Ride back to the piazza.',night:'Take the sun door, then the funicular down.',piazza:'Pass the lion fountain and the fruit stall. The stairs beyond the awning lead to Rosa.',band:'Go back through the piazza and Laundry Lane.',garden:'Go back to Laundry Lane. Climb down the shadow and take the steps.',wall:high?'Climb down. The terrace steps start at the foot of the shadow.':'The steps beside the shadow lead down to the terrace.',shop:'Go out to the piazza, then through Laundry Lane.',home:'I’m already on the terrace.'}
  const toSquare={home:'Climb the steps, then walk past the fruit stall in Laundry Lane.',wall:high?'Climb down, then pass the fruit stall.':'Go past the fruit stall.',garden:'The gate by the telescope opens onto the piazza.',band:'Take the steps back to the piazza.',shop:'Leave the shop through the door beside the rack.',station:towardHome.station,night:towardHome.night,piazza:'I’m in the piazza.'}
  const toLane={...toSquare,home:'Take the stairs to Laundry Lane.',wall:'I’m in Laundry Lane.',piazza:'The fruit stall is just past the garden gate.'}
  const home=towardHome[here],piazza=toSquare[here]
  if(p?.path==='gold'&&s.runner)return ['Walk up to the top of the red awning’s shadow.','The blue awning slides in daylight. Borrow the moon to see where the shadow falls.', 'Slide the awning all the way left, then two places right. Borrow the moon again and step onto the shadow.']
  if(['silk','gold','moon'].includes(p?.path)){
    return s.spoon?['The way down starts at the lemon tile below me.','Use the ticket at each tile. The shadows will lead back to the bell.','Ride down, step off at the paving, and take the spoon to Rosa’s table. I can also take the shortcut under Places.']:
      ['Look for another lemon tile at the high end of the shadow.','The ticket works on every lemon tile. Turning the light around will give me a new path.','Climb left in moonlight, right in sunlight, then left again to the parcel.']
  }
  if(p?.path==='car'&&!['ride','shade'].includes(goal))return [p.lift?'Ring the hanging bell to ride down.':'Step off at the paving.',home,'Use Places for a shortcut.']
  if(goal==='loggia'&&!town)return [home,'Choose Rosa’s terrace under Places.','Look in the kitchen.']
  if(goal==='loggia')return [home,'Go through the kitchen door on Rosa’s terrace.',s.patio?.won?'Select the yellow notebook in the Loggia to '+(s.patio.found?'read the postcard.':'walk over to the cat.'):'Stand on the lemon tile and turn until the two pieces of the sun line up. Check under the cat’s paw.']
  if(goal==='signal'||goal==='roof'){
    const end=goal==='signal'?'the telescope by the gate':'the envelope on the bench'
    const gate=s.gate&&['piazza','shop','band','night','station'].includes(here)
    return [here==='garden'?'Look for '+end+'.':gate&&here==='piazza'?'Take the garden gate beside the lion fountain.':gate?piazza:toLane[here],
      here==='garden'?'The bench is under the lemon tree. The telescope is beside the gate.':gate?'Once you’re in the garden, look for '+end+'.':'Climb the awning’s shadow to the roof garden. Look for '+end+'.',
      goal==='signal'?'Aim the telescope all the way to the right. Focus on the far lighthouse.':'Read the back of the picture in the envelope.']
  }
  if(goal==='cloth'&&town&&high)return s.line.some(Boolean)?['Climb up to the cat and move the green awning.','Roll it until the two glowing tips are level. Slide it sideways until they touch.', 'Use the middle setting for both, then cross the shadows.']:['The shadows meet above the cat.','Keep walking up the green awning’s shadow.','Take the cloth with the lemons.']
  if(goal==='cloth')return [toLane[here],high?'I can reach the cloth from the top of the shadow.':'The cat’s sitting on the edge of the shadow.',
    high?'Thread the red cord in three rows, right, left, then right.':'Roll the striped awning all the way out with the brass crank below it. Step onto the shadow where it touches the paving.']
  if(goal==='ride'||goal==='shade'){
    const collect=goal==='shade'
    if(!town)return [piazza,collect?'The parcel is below the carriage.':'Select the red carriage.',collect?'Open Lina’s parcel.':'Ride up to the station.']
    const finish=collect?'Hold up the ticket on the lemon tile, then climb left in the moonlight.':'Walk to the gate, board the funicular, and choose Ride up.'
    if(p.path==='car')return p.lift?[collect?'Walk to the glowing lemon tile.':'Walk to the gate at the high end of the shadow.',finish,collect?'Use the ticket at each tile. Climb left, then right, then left again.':'At the upper station, look for the chart table.']:['Walk to the hanging bell.','Ring it to ride up.',finish]
    return [here==='piazza'?p.lift?'Ring the brass bell beside the print shop.':'Step onto the shadow where it touches the paving.':piazza,
      here==='piazza'&&!p.lift?'Ring the hanging bell to ride up.':'Call the car down by the print shop. Step onto its shadow and ring the hanging bell.',finish]
  }
  if(['chart','door','friend','clocks'].includes(goal)){
    const next=goal==='chart'?'Look for the model boat on the chart table.':goal==='door'?'Look for a gold crescent below the clock.':goal==='friend'?'The girl is next to the red carriage.':'Use the clock over either door.'
    const station=goal==='friend'?'moonlit':'upper'
    return [here===(goal==='friend'?'night':'station')||here==='night'&&goal==='clocks'?next:'Choose the '+station+' station under Places.',goal==='clocks'?'Each key moves both clocks. The sun key moves one twice as fast.':next,
      {chart:'Steer around the rocks in both harbors. Choose Next move at the chart table.',door:'Select the moon door under the clock.',friend:'Talk to the girl in the straw hat.',clocks:'From Reset, turn the sun key back three times, then turn the moon key forward four times.'}[goal]]
  }
  if(goal==='proof')return [here==='shop'?'The screen is on the middle table.':piazza,'The door beside the concert poster leads to the print shop.','At the press, move each colored cross into the circle on the paper.']
  if(goal==='secret')return [piazza,'Find the lion fountain beside the garden gate. Press the three tiles in the order you read them in the verse.','Play sun, flower, moon, flower, and sun.']
  if(goal==='music'&&V.level(s.levels))return [here==='band'?'The banner shadows reach the other side. I’ll go first.':'Go to the bandstand by way of the piazza.','Start by the winch. Step onto the dark strip along the wall.','Walk across all three shadows. The band will follow you.']
  if(goal==='music')return [here==='band'?s.trio?'Turn the brass winch beside the musicians.':'Talk to the musicians by the winch.':here==='piazza'?'Take the stairs beyond the funicular.':piazza,'The banners can cast a level path across the broken bridge.','At the brass winch, choose “A clue,” then “Show me how” for the moves.']
  const help={glass:'Tap the left glass three times.',mirror:'Aim at the white sail, either gull, the near lighthouse, and the far lighthouse.',supper:s.placed?'Wait for three taps, then answer on Rosa’s glass.':'Put Lina’s spoon on the empty plate.'}
  return [home,'Choose Rosa’s terrace under Places for a shortcut.',help[goal]?'Select the table. '+help[goal]:'Talk to Rosa beside the table.']
}
const places={
  home:[50,210,795],wall:[61,130,335],garden:[62,49,503],piazza:[157,128,774],
  shop:[156,46,445],band:[265,63,77],station:[249,160,424],night:[164,244,388]
}
function placePages(f){
  const visited=V.areas.filter(area=>s.visits.includes(area))
  f.key=k=>{
    if(k==='p'){world();return true}
    const area=visited[Number(k)-1]
    if(!area)return false
    f[area]()
    return true
  }
  const rows=[],pins=[]
  for(const [i,area] of visited.entries()){
    const [x,y,landing]=places[area],here=area===s.area
    const name=area==='band'&&!s.concert?'The footbridge':V.names[area]
    f[area]=here?world:()=>travel(area,landing)
    const mark=here?'aria-current="location"':''
    const number='<kbd>'+(i+1)+'</kbd>'
    rows.push(button(area,number+name+(here?'<i>Here</i>':''),'place',mark))
    pins.push(button(area,'<img alt="" src="'+Paint.image(area)+'">'+number,'pin',
      mark+' aria-label="'+name+'" title="'+name+'" style="left:'+x/3.2+'%;top:'+y/2.9+'%"'))
  }
  const roads=[['home','wall'],['wall','garden'],['wall','piazza'],['piazza','shop'],['piazza','band'],['piazza','station'],['station','night']]
  if(s.gate)roads.push(['garden','piazza'])
  const paths=roads.filter(pair=>pair.every(a=>visited.includes(a))).map(([a,b])=>{
    const [x,y]=places[a],[u,v]=places[b]
    return '<path d="M'+x+' '+y+' Q'+((x+u)/2-14)+' '+((y+v)/2-9)+' '+u+' '+v+'"/>'
  }).join('')
  const coast=`<svg viewBox="0 0 320 290" aria-hidden="true">
    <defs>
      <linearGradient id="wash" x2=".3" y2="1"><stop stop-color="#c9dfbe"/><stop offset=".5" stop-color="#9dd5cf"/><stop offset="1" stop-color="#72b7ce"/></linearGradient>
      <path id="waves" d="M0 0q5 5 10 0q5 5 10 0q5 5 10 0"/>
    </defs>
    <path fill="url(#wash)" d="M2 38Q2 8 30 6L297 2Q316 2 317 27L314 272Q311 285 295 284L19 286Q3 284 4 269Z"/>
    <path fill="#f3dfa7" stroke="#fffae3" stroke-width="5" d="M2 3H318V101Q281 93 272 130T296 173Q257 220 204 180T103 170Q77 183 98 211T6 250Z"/>
    <path fill="#b6bf7f" opacity=".72" d="M2 3H318L315 38Q276 8 239 40T161 59Q117 22 76 68T2 98Z"/>
    <g fill="none" stroke="#6a8666" stroke-width="1.6" opacity=".7"><path d="M8 86Q35 88 66 62T137 38T222 41T310 28 M5 111Q32 110 76 84T126 68"/></g>
    <g fill="#507d58" stroke="#765432" stroke-width="1.3" transform="translate(101 72)">
      <path d="M-7 0v-14M1 -3v-16M10 0v-14"/><path stroke="none" d="M-7 -27Q-16 -3 -7 -5T-7 -27 M1 -36Q-9 -6 1 -8T1 -36 M10 -24Q3 -3 10 -5T10 -24"/>
    </g>
    <g fill="none" stroke="#966f42" stroke-width="1.6" stroke-linecap="round"><path d="M201 28q6 -1 9 4q3 -6 8 -6M218 18q4 -1 7 3q2 -5 6 -5"/></g>
    <g fill="none" stroke="#fffadc" stroke-width="2"><use href="#waves" x="106" y="200"/><use href="#waves" x="84" y="252"/><use href="#waves" x="265" y="228"/><use href="#waves" x="257" y="238"/><use href="#waves" x="22" y="266"/></g>
    <g transform="translate(232 247) rotate(8)" stroke="#245668" stroke-linejoin="round"><path fill="#ba4026" d="M-15 5H15L8 11H-8Z"/><path fill="#fff8d8" d="M-1 -19L-12 2H-1ZM2 -13V2H12Z"/></g>
    <g fill="none" stroke="#97502b" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="3 6">${paths}</g>
  </svg>`
  const list='<div class="tag">My map</div><h2>Places I’ve been</h2><div class="tasks">'+rows.join('')+'</div>'
  const tip=visited.length===1?'I’ll draw the next place when I get there.':'Click a place or press its number to go there.'
  return {list,map:'<div class="villageMap">'+coast+pins.join('')+'</div><p class="desc">'+tip+'</p>'}
}
function notebook(tab='notes'){
  if(mode!=='book')Sound.page()
  const goal=V.active(s)
  const point=[goal,s.area,s.high,s.position?.path,s.position?.lift,s.crank,s.runner].join('/')
  if(hintKey!==point){hintLevel=0;hintKey=point}
  const guide=route(goal),items=[]
  const f={close:world,notes:()=>notebook(),places:()=>notebook('places'),prints:()=>notebook('prints'),hint:()=>{hintLevel=(hintLevel+1)%4;notebook()}}
  function task(id,key,done=false,label=done?goals[key]:goalTitle(key)){
    if(done)items.push('<span class="task"><s>✓ &nbsp;'+label+'</s></span>')
    else{
      f['pin'+id]=()=>follow(id)
      const origin='<small>'+memory(key)[0]+'</small>'
      items.push(button('pin'+id,(key===goal?'✦':'○')+' &nbsp;'+label+origin,key===goal?'on':''))
    }
  }
  if(V.main(s)!=='free')task('main',V.main(s))
  if(s.trio&&!s.concert&&V.main(s)!=='music')task('music','music')
  if(s.trail&&!s.letter)task('roof','roof')
  if(s.letter&&!s.fountain)task('secret','secret')
  if(!s.proof&&(s.press||V.nextLead(s)==='proof'||goal==='proof'))task('proof','proof')
  if(s.proof)task('proofdone','proof',true)
  if(s.cloth)task('got','cloth',true)
  if(s.letter)task('old','roof',true,'Find the garden print')
  if(s.concert)task('done','music',true)
  if(s.fountain)task('song','secret',true)
  if(s.answered)task('glass','glass',true,'Answer the glass')
  if(s.sighted)task('signal','signal',true)
  if(V.ticket(s))task('mirror','mirror',true)
  if(s.visits.includes('station'))task('ride','ride',true)
  if(V.moored(s))task('chart','chart',true)
  if(s.met)task('friend','friend',true)
  if(V.synced(s))task('clocks','clocks',true)
  if(s.shared)task('message','message',true)
  if(s.loggia)task('loggia','loggia',true,town?'Put the brass sun together':'Find Lina’s postcard')
  if(s.spoon)task('shade','shade',true)
  if(s.supper)task('supper','supper',true)
  const choices=items.filter(item=>item.startsWith('<button')).length
  const tip=goal==='free'?(choices?'Choose a note if you feel like exploring.':''):choices>1?'Choose a note to follow it.':'The star marks my current note.'
  let page='<div class="tag">31 August &nbsp; / &nbsp; '+(s.area==='night'?'Across the water':s.supper?'Supper time':'Late afternoon')+'</div><h2>'+(goal==='free'?'Today’s notes':'Things to do')+'</h2><div class="tasks log">'+items.join('')+'</div><p class="desc">'+tip+'</p>'
  const margin=s.supper?(s.tune?'Lina can play my tune backwards. Show-off.':s.lemon?'I’m going to ask Lina to teach me to sew a lemon.':s.apron?'I hope Rosa likes the apron I’m going to make her.':'Three forks. I counted twice.'):s.met?'Forty years here. A few minutes for Lina.':s.sighted?'It’s night on the other side of the bay.':s.answered?'Three taps, then three flashes.':s.beacon?'Why can I see two lighthouses from the roof?':s.trail?'The cat got up there without turning a single crank.':s.walkedShadow?'I walked on a shadow. Me. In my ordinary shoes.':s.cafe?'The lion in the piazza knows a song.':'Forty years is a very long time between dinners.'
  let right=''
  if(tab==='notes'){
    const entry=goal==='free'?null:goal
    if(entry){
      const [source,art,reason]=memory(entry)
      const print=['card','concert','vespers','keepsake','passage'].includes(art)
      const link=print?'<u>Read the '+({card:'verse',concert:'poster',vespers:'postcard',keepsake:'note',passage:'ticket'}[art])+' &nbsp;›</u>':''
      const clipping='<img '+(entry==='message'?'class="ticketHalf" ':'')+'alt="" src="'+Paint.image(art)+'"><span>'+source+link+'</span>'
      const keepsake=print?button('reread',clipping,'memory'):'<div class="memory">'+clipping+'</div>'
      f.reread=()=>postcard(art,()=>notebook())
      const unpin=['roof','secret','proof'].includes(entry)
      right='<h3>'+goalTitle(entry)+'</h3>'+keepsake+'<p class="desc">'+reason+'</p>'
      if(hintLevel)right+='<p class="desc hint">'+guide[hintLevel-1]+'</p>'
      if(unpin)f.unpin=()=>follow('main')
      const guideMe=town&&hintLevel?button('walk','Walk me there','small'):''
      f.walk=()=>{world();town.guide()}
      right+='<div class="back">'+button('hint',['Where do I go?','A little clue','Show me how','Hide clues'][hintLevel],'small')+' '+guideMe+(unpin?button('unpin','Unpin','secondary'):'')+'</div>'
    }else{
      f.ticket=()=>postcard('visitor',()=>notebook())
      right='<h3>Supper for two</h3>'+button('ticket','<img alt="" src="'+Paint.image('visitor')+'"><span>Rosa and Lina<br><u>See them again &nbsp;›</u></span>','memory')+'<p class="desc">'+(town?(s.tune?'I can play our tune again by the shutters on Rosa’s terrace.':'Lina’s shadow is still by the shutters on Rosa’s terrace. I can play her a tune of my own.'):'I can go back to the table and play the glasses with Lina.')+'</p>'
    }
    if(!hintLevel)right+='<div class="margin"><h3>In the margins</h3><p>'+margin+'</p></div>'
  }
  if(tab==='places'){
    const spread=placePages(f)
    page=spread.list
    right=spread.map
  }
  if(tab==='prints'){
    right='<div class="prints">'+Object.entries(prints).filter(([id])=>!['passage','visitor','keepsake','vespers'].includes(id)||s[prints[id][0]]).map(([id,[key,title]])=>{
      f[id]=()=>postcard(id,()=>notebook('prints'))
      return button(id,(s[key]?'<img alt="" src="'+Paint.image(id)+'">':'<div class="empty">?</div>')+'<span>'+(s[key]?title:({proof:'In the print shop',card:'Above the lane',stamp:'Under the lion',concert:'On the wall'})[id])+'</span>','',s[key]?'':'disabled')
    }).join('')+'</div>'
  }
  panel('book','<div class="veil"><div class="book">'+closeButton+'<section>'+page+'</section><section><div class="tabs">'+['notes','places','prints'].map(name=>button(name,name[0].toUpperCase()+name.slice(1),name===tab?'selected':'')).join('')+'</div>'+right+'</section></div></div>',f)
}
function openLoggia(){
  const fromSettings=mode==='settings'
  Platform.loggia({image:Paint.image,picture:Paint.picture,sound:Sound,panel,button,keys,exit:()=>{
    if(location.hash==='#loggia')history.replaceState(null,'',location.pathname+location.search)
    if(fromSettings){
      setCoast();Sound.water(s.area==='piazza'?.32:0)
      quietAt=time+1
      settings()
    }else title()
  }})
}
function settings(){
  const slider=(k,label)=>'<label class="setting">'+label+'<input type="range" id="'+k+'" min="0" max="1" step=".01" value="'+Sound.mix[k]+'"></label>'
  panel('settings','<div class="veil"><article class="paper">'+closeButton+'<h2>Three Taps Across the Bay</h2>'+slider('music','Music')+slider('effects','Village sounds')+'<div class="actions">'+button('mute',Sound.muted()?'Turn sound on':'Mute sound','small')+(document.fullscreenEnabled?button('fullscreen',document.fullscreenElement?'Exit full screen':'Full screen','small'):'')+'</div><div class="controls">Click a spot to walk over and interact.<br>'+(town?'WASD or arrows to walk. Drag or use Q and E to turn.':'← → Walk')+' &nbsp; <kbd>F</kbd> Interact'+(town?' &nbsp; <kbd>P</kbd> Places':'')+' &nbsp; <kbd>J</kbd> Notebook &nbsp; <kbd>Esc</kbd> Back<br>Hold <kbd>Shift</kbd> to reveal things you can explore.</div><div class="actions">'+button('close','Resume')+button('loggia','The Lemon Loggia','small')+button('lookout','3D lookout','small')+button('new','Start again','secondary')+'</div><p class="controls">'+(storeOK?'Progress saves on this device.':'Progress isn’t saving here. Check browser storage and other game tabs.')+(audioOK?'':' Open the standalone edition for audio.')+'</p></article></div>',{close:world,loggia:openLoggia,lookout:()=>funicular(false,true),new:()=>restart(settings),mute:()=>{Sound.mute();settings()},fullscreen:async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{} settings()}})
  for(const k of ['music','effects'])$(k).oninput=e=>Sound.volume(k,Number(e.target.value))
}
function restart(cancel){
  panel('restart','<div class="veil"><div class="paper"><h2>Start again?</h2><p>This will replace the saved afternoon on this device.</p><div class="actions">'+button('close','Keep my place')+button('new','Start again','secondary')+'</div></div></div>',{close:cancel,new:()=>{
    try{AfternoonSave.reset()}catch{
      if(storeOK){cancel();ping('The save changed in another tab. Reload to see it.',5,true);return}
    }
    ropeTip=false;rigClue=0;begin(saved())
  }})
}
$('journal').onclick=()=>notebook()
$('places').onclick=()=>notebook('places')
$('menu').onclick=settings
$('scene').onclick=e=>{
  if(mode==='talk'||mode==='balance'||mode==='release'||mode==='pet'){actions.advance?.();return}
  if(mode!=='world')return
  const r=$('scene').getBoundingClientRect()
  const x=(e.clientX-r.left)*1672/r.width,y=(e.clientY-r.top)*941/r.height
  resetHelp()
  if(s.area==='home'&&x<V.terraceLanding&&y>752){walkTo(spots.find(p=>p.id==='lane'));return}
  if(s.area==='wall'){
    if(!s.high&&x<155&&y>700){walkTo(spots.find(p=>p.id==='terrace'));return}
    if(!s.high&&x>V.canopy(s.crank).tip.x-50&&x<1130&&Math.abs(y-V.ramp(x))<136){ascend(s.cloth?'garden':'linen');return}
    if(s.high&&y>V.ramp(x)+137){walkTo(spots.find(p=>p.id==='down'));return}
    if(!s.high&&!s.cloth&&x>1150&&y<270){walkTo(spots.find(p=>p.id==='handle'));return}
  }
  if(s.area==='band'&&!s.concert&&x>430&&y>180){walkTo(spots.find(p=>p.id==='rig'));return}
  target={x}
}
document.addEventListener('keydown',e=>{
  if(!ready||e.altKey||e.ctrlKey||e.metaKey)return
  const k=e.key.toLowerCase()
  if(k==='tab')return
  if(e.target.tagName==='INPUT'&&k!=='escape')return
  if(k==='enter'||k===' '){
    if(document.activeElement?.tagName==='BUTTON'&&document.activeElement.matches(':focus-visible'))return
    e.preventDefault()
  }
  if(k.startsWith('arrow'))e.preventDefault()
  if(e.repeat)return
  const interact=['f','enter',' '].includes(k)
  if(k==='m'){const muted=Sound.mute();if(mode==='settings')settings();else ping(muted?'Sound off':'Sound on',1.4);return}
  if((mode!=='world'&&useShortcut(k))||actions.key?.(k,interact)){e.preventDefault();return}
  if(mode==='world'){
    if(town?.key(k,interact)){e.preventDefault();return}
    if(k==='escape'){settings();return}
    if(k==='j'){notebook();return}
    if(k==='p'){notebook('places');return}
    if(k==='shift'){for(const p of spots)p.el.classList.add('show');return}
    if(['arrowleft','arrowright','a','d'].includes(k)){target=null;keys.add(k);resetHelp()}
    if(interact||k==='arrowup'||k==='arrowdown'){
      if(nearby)walkTo(nearby)
      else if(s.area==='wall'&&s.high&&k==='arrowdown')walkTo(spots.find(p=>p.id==='down'))
      else ping('Walk closer, or select a marker.   ·   J opens the notebook.',2.5,true)
    }
    return
  }
  if(mode==='book'&&k==='p'){actions.places();return}
  if(k==='escape'||k==='j'&&mode==='book'){actions.close?.();return}
  if(mode==='title'&&interact){actions.begin();return}
  if(mode==='press'&&k.startsWith('arrow')){actions[k]();return}
  if(interact)actions.advance?.()
})
document.addEventListener('keyup',e=>{
  keys.delete(e.key.toLowerCase())
  if(e.key==='Shift')town?.release()
  if(!town&&e.key==='Shift')for(const p of spots)p.el.classList.remove('show')
})
window.addEventListener('blur',()=>{keys.clear();town?.release();if(!town)for(const p of spots)p.el.classList.remove('show');save()})
window.addEventListener('pagehide',save)
window.addEventListener('hashchange',()=>location.reload())
document.addEventListener('audiofailed',()=>{audioOK=false;ping('The sound files couldn’t load. Open the standalone edition for sound.')})
function tick(dt){
  time+=dt
  const due=jobs.filter(j=>j.when<=time)
  jobs=jobs.filter(j=>j.when>time)
  for(const j of due)j.fn()
  if(time>=toastUntil)$('toast').className=''
  const step=(v,to,n)=>Math.abs(v-to)<n?to:v+Math.sign(to-v)*n
  a.chime=Math.max(0,(a.chime||0)-dt*3.6)
  a.lift=step(a.lift,0,dt*444)
  a.veil=Math.max(0,a.veil-dt*2.9)
  a.crank=step(a.crank,s.crank,dt*5.1)
  for(let i=0;i<2;i++)a.line[i]=step(a.line[i],s.line[i],dt*6)
  a.levels=a.levels.map((z,i)=>step(z,s.levels[i],dt*3.85))
  a.flight=Math.min(1,a.flight+dt*.52)
  if(a.hand!==0&&a.hand<4)a.hand+=dt
  if(s.concert)a.band=Math.min(1,a.band+dt*.247)
  if(s.area==='wall'&&!town)a.cat=Math.min(1,a.cat+dt*(a.cat<0?.66:.5))
  if(mode!=='world'&&mode!=='stride'){
    actions.tick?.(dt)
    if(actions.checkpoint&&time-lastSave>.85)save()
    return
  }
  if(!town&&s.area==='piazza')Sound.water(.11+.71* Math.exp(-(((s.x-600)/334)**2)))
  if(time>quietAt&&!Sound.playing()){
    Sound.song(s.area==='night'||['moon','silk'].includes(s.position?.path)?'nocturne':s.area==='garden'?'echo':s.concert?'concert':'terrace',s.area==='band'?.95:.61)
    quietAt=time+104+(time%24)
  }
  if(town){
    if(time>=hintAt&&!idled&&V.active(s)!=='free'){idled=true;ping('Stuck? Choose “Where do I go?” in the yellow notebook.',5.2,true)}
    return
  }
  const dir=(keys.has('arrowright')||keys.has('d')?1:0)-(keys.has('arrowleft')||keys.has('a')?1:0)
  const speed=dt*(s.high?229:s.area==='piazza'?295:323)
  const start=s.x, wanted=target?target.x:s.x+dir*speed
  const move=V.walk(s,wanted,speed)
  s.x=move.x
  a.walking=start!==s.x
  $('hotspots').classList.toggle('moving',a.walking)
  if(a.walking){
    s.facing=s.x>start?1:-1
    const last=Math.floor(a.distance/69)
    a.distance+=Math.abs(s.x-start)
    if(Math.floor(a.distance/69)!==last)Sound.step(s.high||s.area==='band'&&s.x>420&&s.x<1190)
    proximity()
    if(time-lastSave>.86)save()
  }
  if(target&&move.arrived){
    const then=target.then;target=null;a.walking=false;save()
    then?.()
  }
  if(mode==='world'&&time>=hintAt&&!idled&&V.active(s)!=='free'){
    idled=true;ping('Need a lead? Your yellow notebook has directions and clues.',5.7,true)
  }
}
function animate(stamp){
  if(!document.hidden){
    const dt=Math.min(.067,(stamp-previous)/1000)
    tick(dt)
    if(town&&a.started)town.tick(dt,time)
    else if(mode!=='platform'&&mode!=='loggia')Paint.render(s,a,time)
  }
  previous=stamp;requestAnimationFrame(animate)
}
$('layer').innerHTML='<div class="cover"><i style="font-size:2cqw">Opening the shutters…</i></div>'
Promise.all([Paint.load,Platform.loadArt(Paint.picture).then(art=>{townArt=art}).catch(error=>console.error(error))]).then(()=>{ready=true;if(location.hash==='#loggia')openLoggia();else title();requestAnimationFrame(animate)}).catch(error=>{
  $('layer').innerHTML='<div class="veil"><div class="paper">The paintings couldn’t be loaded. Please open the complete standalone file.</div></div>'
  console.error(error)
})


function shopSpots(add,exit){
  exit('shopdoor','The piazza',90,495,110,'piazza',1078,'←')
  add('rack','The drying rack',497,347,404,()=>say('Nina',[s.proof?(town?'One copy on the wall, one in my notebook. Good thing I made two.':'I ought to hang mine here. Except I want to keep it.'):'Each ink gets its own screen. You line up the little crosses on the press.']),{w:286,h:188})
  add('press','Work the press',893,430,734,printing,{w:247,h:216,primary:!s.proof})
  add('ink','Jars of ink',1115,524,1064,()=>say('Nina',['Three open jars. Three fingerprints on my bag.']),{w:134,h:112})
  add('radio','The old radio',1441,502,1332,radio,{w:167,h:151})
}
function radio(){
  const choose=(name)=>{
    if(name)Sound.song(name,.79);else Sound.fade(.63)
    quietAt=time+105;world()
    ping(name?({terrace:'Three Taps',echo:'Across the water',concert:'Three Taps   ·   Live'})[name]:'The sea again.',2.88)
  }
  const station=(id,number,title,enabled=true)=>button(id,'<span>'+number+'</span> '+title,'pill',enabled?'':'disabled')
  const stations=station('one','I','Three Taps')+station('two','II','Across the water')+
    station('three','III',s.concert?'The bandstand':'Off air until the concert',s.concert)
  panel('radio','<div class="veil"><div class="paper">'+closeButton+'<div class="tag">Radio Marina</div><h2>The old radio</h2><p>The tuning dial has three little pencil marks.</p><div class="stations">'+stations+'</div>'+button('off','Switch off','small')+'</div></div>',{close:world,one:()=>choose('terrace'),two:()=>choose('echo'),three:()=>choose('concert'),off:()=>choose(null)})
}
let inks=null
function screens(){
  if(inks)return inks
  const tmp=document.createElement('canvas')
  tmp.width=1080;tmp.height=720
  const ctx=tmp.getContext('2d')
  ctx.drawImage(Paint.proof(),0,0,1080,720)
  const rgb=ctx.getImageData(0,0,1080,720).data
  const sheets=[0,1,2].map(()=>{
    const ink=tmp.cloneNode(false), pen=ink.getContext('2d')
    return {ink,pen,dots:pen.createImageData(1080,720)}
  })
  for(let n=0;n<rgb.length;n+=4){
    const r=rgb[n],g=rgb[n+1],b=rgb[n+2]
    if(r>218&&g>158&&b>110)continue
    const selected=sheets[r>g?0:g>128?1:2].dots.data
    selected[n]=r;selected[n+1]=g;selected[n+2]=b;selected[n+3]=255
  }
  for(const p of sheets)p.pen.putImageData(p.dots,0,0)
  inks=sheets.map(s=>s.ink)
  return inks
}
function printing(){
  if(s.proof){postcard('proof');return}
  s.press=true;save()
  const colors=['#b5361a','#007574','#183457'],names=['Vermilion','Turquoise','Midnight']
  let selected=s.plates.findIndex(([x,y])=>x||y)
  const actions={close:world,clue:()=>{$('instructions').textContent='Move each colored cross into the little circle at the top left. When a check mark appears, choose the next ink.'},
    arrowleft:()=>slide(-1,0),arrowright:()=>slide(1,0),arrowup:()=>slide(0,-1),arrowdown:()=>slide(0,1)}
  const tabs=names.map((name,i)=>{
    actions['ink'+i]=()=>{selected=i;draw()}
    return keyButton('ink'+i,String(i+1),'<span>'+name+'</span>','ink','id="ink'+i+'" style="--dye:'+colors[i]+'"')
  }).join('')
  const pad=['up','left','down','right'].map((d,i)=>button('arrow'+d,['↑','←','↓','→'][i],'small '+d,'aria-label="Move '+d+'"')).join('')
  panel('press','<div class="veil"><div class="paper" id="press">'+closeButton+'<canvas width="1370" height="980" id="paper" aria-label="A misaligned print of two lighthouses"></canvas><div><div class="tag">The print shop</div><h2>Three inks</h2><p id="instructions">Choose an ink. Use the arrows or drag to line up its color with the picture.</p><div class="inks">'+tabs+'</div><div class="pad">'+pad+'</div>'+keyButton('clue','H','A clue','secondary')+'</div></div></div>',actions)
  const board=$('paper'),ctx=board.getContext('2d')
  function draw(){
    ctx.fillStyle='#ffe7ad';ctx.fillRect(0,0,1370,980)
    const plates=screens()
    for(let i=0;i<3;i++){
      const [x,y]=s.plates[i],control=$('ink'+i)
      control.classList.toggle('chosen',i===selected)
      control.querySelector('span').textContent=names[i]+(!x&&!y?'  ✓':'')
      ctx.globalCompositeOperation='multiply'
      ctx.drawImage(plates[i],145+x*19,130+y*19)
      ctx.globalCompositeOperation='source-over'
    }
    ctx.lineWidth=3;ctx.strokeStyle='#3d291d'
    for(const [px,py] of [[104,86],[1266,894]]){
      ctx.beginPath();ctx.arc(px,py,16,0,Math.PI*2);ctx.stroke()
      for(const i of [(selected+1)%3,(selected+2)%3,selected]){
        const [x,y]=s.plates[i]
        ctx.save();ctx.translate(px+x*19,py+y*19)
        ctx.fillStyle=colors[i];ctx.globalAlpha=i===selected?1:.56
        ctx.fillRect(-14,-3,28,6);ctx.fillRect(-3,-14,6,28);ctx.restore()
      }
    }
  }
  function slide(dx,dy){
    const was=s.plates[selected]
    s.plates=V.place(s.plates,selected,dx,dy)
    const [x,y]=s.plates[selected]
    if(x===was[0]&&y===was[1])return
    s.proof=V.aligned(s.plates)
    draw();save()
    if(!x&&!y){
      Sound.spot(15.33,.26,.4);Sound.note(selected,.08)
      if(s.proof){Sound.note(8,.35);postcard('proof',()=>{world();if(town)ping('I hung a copy on the wall by the radio.',3.8)})}
    }else Sound.spot(20.82,.24,.28,.76)
  }
  let from=null
  board.onpointerdown=e=>{board.setPointerCapture(e.pointerId);from=[e.clientX,e.clientY]}
  board.onpointerup=board.onlostpointercapture=()=>{from=null}
  board.onpointermove=e=>{
    if(!from||mode!=='press')return
    const unit=board.getBoundingClientRect().width*19/1370
    const dx=Math.trunc((e.clientX-from[0])/unit),dy=Math.trunc((e.clientY-from[1])/unit)
    if(dx||dy){from=[from[0]+dx*unit,from[1]+dy*unit];slide(dx,dy)}
  }
  draw()
}

if(document.fullscreenEnabled){
  $('wide').hidden=false
  $('wide').onclick=async()=>{
    try{await document.documentElement.requestFullscreen()}
    catch{$('wide').textContent='Widen the window for a larger view.'}
  }
}
