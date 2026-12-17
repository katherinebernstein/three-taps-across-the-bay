'use strict'
function rosaAcross(){
  const goal=V.main(s)
  if(goal==='report'){
    s.told=true;progress()
    say('Nina',[
      'There’s a little girl at the other lighthouse. She’s got a straw hat…',
      ['Aunt Rosa','With a red ribbon?'],
      'Tied in a great big bow.',
      ['Aunt Rosa','I tied it for her. That’s Lina.'],
      'She’s my age. How can it be forty years?',
      ['Aunt Rosa','All this time I’ve been looking for a woman with gray hair.'],
      ['Aunt Rosa','Come sit with me at the table. Take my mirror. I’ll show you how we used to say hello.']
    ])
    return
  }
  if(goal==='message'){
    say('Nina',[
      'Lina sent you her half of the ticket. She thinks you’ve been gone fifteen minutes.',
      ['Aunt Rosa','Did she ask about me?'],
      'She asked if you still laugh before you get to the end of a joke.',
      ['Aunt Rosa','Oh, the octopus buying gloves! I never get past the third pair.'],
      'Where did you keep your half all those years?',
      ['Aunt Rosa','In my apron. Wore through six pockets.']
    ],joinTicket)
    return
  }
  const lines={
    signal:'Look for her flashes through the telescope in the roof garden. You can get there from Laundry Lane.',
    mirror:'Catch the sun in my mirror. We’ll do it together at the table.',
    ride:town?'Ring the bell by the print shop in the piazza. Then step onto the carriage’s shadow and ring the hanging bell.':'Take the funicular from the piazza to the upper station.',
    chart:'We used to play with the tiny boat on the chart at the upper station. Can you still see its shadow?',
    door:'There’s a moon on the door at the upper station. Listen for the sea on the other side.',
    friend:'Show her my half of the ticket. She’ll know who sent you.',
    clocks:'There’s a pair of brass keys under the clock at each station. Lina knew how to turn them.',
    loggia:!town?'Have a look under the cat’s paw in the kitchen.':s.patio?.won?'What’s that cat got now? Last week she came in with somebody’s sock.':'Through the kitchen, love. Stand on the lemon tile and turn until you see one whole sun.',
    shade:!town?'Look under the carriage in the piazza.': 'That blue awning in the piazza. You’ll need moonlight to get there. Take our ticket with you.',
    supper:s.placed?'Come sit by me. If she plays first, we’ll play it back.':'Leave Lina’s spoon on her plate. She’s very particular about which side of the table she gets.',
    free:'I got all the way to the fourth pair of gloves before I started laughing.'
  }
  say('Aunt Rosa',[lines[goal]])
}
function joinTicket(){
  const half='<img alt="" src="'+Paint.image('passage')+'">'
  const halves='<span class="halves">'+half+half+'</span>'
  const ticket=button('advance',halves+'<span class="pill"><kbd>F</kbd> Fit the halves together</span>','ticketDesk','id="ticketDesk"')
  const scene={advance:fit,close:world}
  panel('ticket','<div class="veil">'+ticket+closeButton+'</div>',scene)
  Sound.page()
  function fit(){
    scene.advance=null
    const desk=$('ticketDesk')
    desk.classList.add('whole')
    desk.querySelector('.pill').hidden=true
    after(.65,()=>{
      if(actions!==scene)return
      Sound.song('terrace',.79)
      desk.insertAdjacentHTML('beforeend','<span class="inscription">“Save me the chair by the sea.” &nbsp;<kbd>F</kbd> ›</span>')
      scene.advance=read
    })
  }
  function read(){
    s.shared=true;progress()
    const next=town?[
      ['Nina','Look. The carriage is empty. But in the water, there she is.'],
      'See the moon down there? With the whole ticket we could swap daylight for moonlight.',
      ['Nina','Could we get something of hers across that way?'],
      'Try it in the Lemon Loggia, through the kitchen. Stand on the lemon tile and line up the two halves of the brass sun.'
    ]:['The cat’s sitting on something in the kitchen. Will you have a look?']
    say('Aunt Rosa',['I did.',...next],world,'<div class="veil"><div class="ticketDesk whole">'+halves+'</div></div>')
  }
}
function mirror(){
  const points={boat:['Fishing boat',268,405],near:['Near lighthouse',587,251],low:['Lower gull',626,120],bird:['High gull',732,78],sail:['White sail',944,362],far:['Far lighthouse',1358,300],lamp:['Wall lantern',1591,135]}
  const hints=['One white wing on the water.','Now a pair of wings on the wind.','The peppermint stick above the arches.','Its tiny twin, just past the glare.']
  const target=id=>id==='low'?'bird':id
  let selected=0
  const ids=Object.keys(points)
  const f={close:world,clue:()=>{$('mirrorNote').textContent=hints[s.mirrors]+' Try the '+points[V.mirrorOrder[s.mirrors]][0].toLowerCase()+'.'},
    left:()=>select(selected-1),right:()=>select(selected+1),advance:()=>aim(ids[selected])}
  function select(i){
    selected=(i+ids.length)%ids.length
    for(const id of ids)$('reflect-'+id).classList.toggle('aimed',id===ids[selected])
    $('aimName').textContent=points[ids[selected]][0].toLowerCase()
  }
  function aim(id){
    if(V.ticket(s))return
    if(target(id)!==V.mirrorOrder[s.mirrors]){
      $('mirrorNote').textContent='Rosa shakes her head. “'+hints[s.mirrors]+'”'
      return
    }
    Sound.note([0,1,2,5][s.mirrors],0,.5)
    s.mirrors++;save()
    for(const point of ids)if(target(point)===target(id))$('reflect-'+point).classList.add('lit')
    if(!V.ticket(s)){update();return}
    progress()
    panel('reply',picture('watch')+'<i class="glint answerFlash"></i>'+keyButton('advance','F','Look at the far shore &nbsp; ›','small reply'),{advance:finish,close:finish})
    Sound.spot(49.47,1.66,.64,1,.2)
    function finish(){
      say('Aunt Rosa',['Three flashes back. That’s our invitation.',
        ['Nina','How do I get over there?'],
        'Here’s my half of the ticket. Take the red funicular in the piazza.',
        'At the top, look for a door with a moon on it. That’s where I last saw her.'],world,picture('watch'))
    }
  }
  function update(){
    $('mirrorNote').textContent='“'+hints[s.mirrors]+'”'
    $('glints').textContent='✦ '.repeat(s.mirrors)+'○ '.repeat(4-s.mirrors)
  }
  const markers=ids.map(id=>{
    const [name,x,y]=points[id]
    f[id]=()=>{select(ids.indexOf(id));aim(id)}
    const active=V.mirrorOrder.slice(0,s.mirrors).includes(target(id))
    return button(id,'<span>'+name+'</span>','reflect'+(active?' lit':''),'id="reflect-'+id+'" style="left:'+x/16.72+'%;top:'+y/9.41+'%" aria-label="'+name+'"')
  }).join('')
  const controls=keyButton('left','ArrowLeft A ArrowUp W','Previous')+keyButton('right','ArrowRight D ArrowDown S','Next')+
    keyButton('advance','F','<span>Flash at the <span id="aimName"></span></span>','small confirm')+keyButton('clue','H','A clue','secondary')
  panel('mirror',picture('watch')+markers+closeButton+'<div class="tray puzzle mirror"><div class="task"><strong>Rosa’s mirror &nbsp; <span id="glints"></span></strong>'+
    '<div role="status" id="mirrorNote"></div></div><div class="tools">'+controls+'</div></div>',f)
  ids.forEach((id,i)=>$('reflect-'+id).onfocus=()=>select(i))
  select(0)
  update()
}
function stationSpots(add,exit,goal){
  const night=s.area==='night',ready=V.moored(s)
  function door(){
    if(!ready){say('Nina',['Locked. There’s a little boat on the chart table. I’ll try that.']);return}
    Sound.spot(31.04,.76,.36)
    travel(night?'station':'night',night?1320:346,false,night?-1:1)
  }
  if(night){
    add('lina',s.met?'Lina':'The girl in the straw hat',1246,371,1086,lina,{w:165,h:232,primary:goal==='friend'})
    add('nightcar','The empty carriage',1502,486,1487,()=>say('Nina',['There’s a little half-moon of dust on the seat. Just the size of a sleeping cat.']),{w:174,h:200})
  }else add('car','Down to the piazza',361,479,320,()=>funicular(true),{arrow:'↙',w:178,h:227})
  add('passage',night?'The sun door':'The moon door',night?203:1460,529,night?185:1470,door,{arrow:night?'←':'→',primary:goal==='door'||goal==='friend'&&!night||goal==='message'&&night,w:181,h:284})
  add('stationClock','The station clock',night?203:1467,197,night?291:1374,clockwork,{w:164,h:206,primary:goal==='clocks'})
  add('bell','Ring the bell',night?1080:588,408,night?970:531,()=>{
    Sound.note(night?2:0,.02,.62);Sound.note(night?0:2,V.synced(s)?.04:.86,.35)
    ping(V.synced(s)?'This time, both bells ring together.':'A second bell rings across the bay.')
  },{w:134,h:160})
  add('chart','The chart table',night?757:922,568,night?721:818,()=>{
    if(!ready){chart();return}
    if(V.synced(s)){postcard('passage');return}
    say('Nina',[s.met?'Lina said the drawer would open at four. I’ll try the station clock.':'The boat’s in port. The lock on the door is open.'])
  },{w:331,h:171,primary:goal==='chart'})
}
function lina(){
  if(s.met){
    const line=s.supper?'I could hear her laughing all the way over here. I’d know that laugh anywhere.':
      s.spoon?'Did you read my note? Her brother’s going to be furious.':
      s.loggia?'Don’t drop that parcel. It took me three goes to tie the bow.':
      s.shared?'Did she keep her half in her apron? That pocket had a hole in it.':
      V.synced(s)?'Tell her I still want the chair by the sea. And my apron.':'Try the keys underneath the clock. We used to turn them together.'
    say('Lina',[line]);return
  }
  say('The girl',['You’re not Rosa.',
    ['Nina','I’m her niece. Are you Lina?'],
    ['Lina','Yes. Rosa went through that door fifteen minutes ago. She said she’d be back by four.'],
    ['Nina','She’s been waiting for you for forty years.']
  ],()=>question('Lina','Forty years? Would I still know her?',
    s.apron?'She’s still wearing your apron.':'She bakes you a cake every year.',
    'She copied your lemon all round the tablecloth.',answer,world))
  function answer(first){
    s.met=true;s.lemon=!first;progress()
    say('Lina',[
      s.lemon?'Mine? I had to unpick it six times!':s.apron?'I only lent it to her till four!':'I used to lick the spoon. She’d leave a whole mouthful on it.',
      'Does she still start laughing halfway through her own jokes?',
      ['Nina','Sometimes I never hear the end.'],
      'Oh, good.',
      ['Nina','Come back with me. She’s saved you a seat.'],
      'I’ve tried. I go through that door and come out on this same platform.',
      'Take her my half of the ticket. The chart drawer opens when both clocks strike four.'
    ])
  }
}
function clockwork(){
  if(!s.met||V.synced(s)){
    say('Nina',[V.synced(s)?'Four o’clock. Both bells rang on the very same beat.':s.area==='night'?'Five to four. I’ve never seen a clock run this slowly.':'Ten past four. I’m sure it was ten past when I got here.'])
    return
  }
  const controls=pairedAdjustments(2,turn)
  const f={key:controls.key,close:world,reset:()=>{controls.select(0);s.clocks=V.fresh().clocks;save();show()},clue:()=>{$('clockHint').textContent='From Reset, turn the sun key back three times, then the moon key ahead four times.'}}
  function turn(i,d){
    if(V.synced(s))return
    const next=V.windClock(s.clocks,i,d)
    if(next===s.clocks){$('clockHint').textContent='That key won’t turn any farther. Try the other one.';return}
    s.clocks=next;save();show();Sound.spot(12.85,.39,.34,1+i*.15)
    if(!V.synced(s))return
    Sound.note(0);Sound.note(2,.04);Sound.note(8,.57,.58)
    progress()
    say('Nina',['Both bells at once! I heard the drawer click.'],()=>postcard('passage'))
  }
  function show(){
    s.clocks.forEach((v,i)=>{
      const mins=240+v*5
      $('time'+i).textContent=Math.floor(mins/60)+':'+String(mins%60).padStart(2,'0')
      $('hour'+i).setAttribute('transform','rotate('+mins/2+')')
      $('minute'+i).setAttribute('transform','rotate('+mins*6+')')
    })
    $('clockHint').textContent='The sun key moves the afternoon clock twice as fast. The moon key moves both equally.'
  }
  const dials=['Sun','Moon'].map((label,i)=>{
    const selector=controls.pair(f,i,label,label+' key')
    const ticks=Array.from({length:12},(_,j)=>'<path transform="rotate('+j*30+')" d="M0 -42v5"/>').join('')
    return '<section><svg viewBox="-51 -51 102 102"><circle r="48" fill="#fff1cb" stroke="#bf8238" stroke-width="4"/><g stroke="#704428" stroke-width="2">'+ticks+'</g><g stroke="#153b41" stroke-linecap="round"><path id="hour'+i+'" stroke-width="5" d="M0 3V-22"/><path id="minute'+i+'" stroke-width="2.6" d="M0 5V-35"/></g><circle r="3" fill="#bf4223"/></svg><div id="time'+i+'"></div><div>'+button('down'+i,'−','small','aria-label="'+label+' key back"')+selector+button('up'+i,'+','small','aria-label="'+label+' key forward"')+'</div></section>'
  }).join('')
  panel('clocks','<div class="veil"><div class="paper clocks">'+closeButton+'<div class="tag">The station bells</div><h2>Set both clocks to four</h2><div class="dials">'+dials+'</div><div class="puzzleHint">Choose a key, then <kbd>↓</kbd> turn back or <kbd>↑</kbd> turn ahead</div><p id="clockHint" role="status"></p><div class="actions">'+keyButton('reset','R','Reset','secondary')+keyButton('clue','H','Show me how','small')+'</div></div></div>',f)
  show()
}

function chart(){
  const f={close:world,clue:()=>{$('portNote').textContent='Steer the red boat '+V.bearing(s)+'. Ask again for the next move.'},
    key:key=>{if(!key.startsWith('arrow'))return false;steer(key.slice(5));return true}}
  const vessel='<svg viewBox="0 0 56 50" aria-hidden="true"><path d="M3 36H53L44 46H12Z" fill="#aa2b1c"/><path d="M27 32L27 3L8 32Z" fill="#fff9cd"/><path d="M31 5V32H48Q44 17 31 5" fill="#ef4725"/></svg>'
  const reef='<svg viewBox="0 0 60 54" aria-hidden="true"><path fill="#163541" d="M1 43L9 23L20 20L30 5L40 12L53 35L59 44L12 48Z"/><path fill="#90543b" d="M8 35L16 21L20 24L30 7L42 13L51 36L38 32L30 37L18 32Z"/><path fill="#e3b779" d="M22 20L30 7L42 13L47 26L34 18L30 23Z"/><path stroke="#ffedbc" stroke-width="2" d="M2 45h14m3 4h24m-4-6h19"/></svg>'
  const lantern='<svg viewBox="0 0 50 52" aria-hidden="true"><path fill="#653a2d" stroke="#ffd37a" stroke-width="2" d="M18 12V5H32V12L42 19H38L35 41H39V46H11V41H15L12 19H8Z"/><path class="flame" d="M17 21H33L31 38H19Z"/></svg>'
  const dock='<svg viewBox="0 0 50 50" aria-hidden="true"><path stroke="#653926" stroke-width="3" fill="#ffe5a1" d="M9 45L14 16L24 4L36 16L41 45Z"/><path fill="#a73e23" d="M12 24H38V31H12Z"/><circle fill="#663117" cx="25" cy="15" r="4"/></svg>'
  function map(night){
    const cells=Array.from(V.seaMap,(_,p)=>{
      const i=night?V.reflection(p):p,rock=V.seaMap[i]===(night?'N':'D')
      const lamp=V.lights.indexOf(i)
      const marker=rock?reef:i===6?dock:lamp>=0?lantern:''
      return '<span data-cell="'+i+'" '+(lamp>=0?'data-lamp="'+lamp+'"':'')+'>'+marker+'</span>'
    }).join('')
    return '<section><h3>'+(night?'The shadow':'The boat')+'</h3><div class="seaChart '+(night?'dark':'sunny')+'">'+cells+'<i id="'+(night?'shadeBoat':'boat')+'">'+vessel+'</i></div></section>'
  }
  function position(){
    for(const [id,i] of [['boat',s.boat],['shadeBoat',V.reflection(s.boat)]]){
      $(id).style.transform='translate('+i%7*100+'%,'+Math.floor(i/7)*100+'%)'
    }
    for(const el of $('harbors').querySelectorAll('[data-lamp]'))el.classList.toggle('bright',Boolean(s.lanterns&(1<<el.dataset.lamp)))
    $('count').textContent=V.lights.filter((_,i)=>s.lanterns&(1<<i)).length+' of 3 lanterns lit'
  }
  function steer(dir){
    if(V.moored(s))return
    const next=V.sail(s,dir)
    if(!next){
      const p=s.boat+V.headings[dir]
      const why=Math.abs(p%7-s.boat%7)>1?null:V.seaMap[p]
      $('portNote').textContent=why==='D'?'The boat would hit a rock.':why==='N'?'A rock blocks the shadow in the night harbor.':'That’s the edge of the chart.'
      return
    }
    const fresh=next.lanterns!==s.lanterns
    Object.assign(s,next);position();save()
    if(fresh)Sound.note([0,1,2][V.lights.indexOf(s.boat)],0,.6)
    $('portNote').textContent=s.lanterns===7?'Bring the red boat to the striped lighthouse.':fresh?s.lanterns&(s.lanterns-1)?'Two lit. One to go.':'One lantern in each harbor!':'The shadow goes left when I steer right.'
    if(V.moored(s)){
      progress();Sound.spot(31.04,.76,.5);Sound.note(8,.31,.58)
      world();ping('Click! The moon door is unlocked.',4.2)
    }
  }
  const pad=['up','left','down','right'].map((dir,i)=>{
    f[dir]=()=>steer(dir)
    return button(dir,['↑','←','↓','→'][i],'small '+dir,'aria-label="Sail '+dir+'"')
  }).join('')
  panel('chart','<div class="veil"><article id="harbors" class="paper">'+closeButton+'<div class="tag">The upper station</div><h2>One boat, two harbors</h2><p>Light all three lanterns, then steer the red boat to the striped lighthouse. Watch for rocks on both charts.</p><div class="maps">'+map(false)+'<section><div id="count"></div><div class="pad">'+pad+'</div>'+keyButton('clue','H','Next move','secondary')+'</section>'+map(true)+'</div><p id="portNote" role="status">Use the arrows to steer the red boat. Its shadow moves with it.</p></article></div>',f)
  position()
  if(s.lanterns===7)$('portNote').textContent='Bring the red boat to the striped lighthouse.'
  $('harbors').addEventListener('click',e=>{
    const el=e.target.closest('[data-cell]')
    if(!el)return
    const to=Number(el.dataset.cell)
    const dir=Object.keys(V.headings).find(k=>to===s.boat+V.headings[k])
    if(dir)steer(dir)
    else $('portNote').textContent='Select a square next to the boat, or use the arrows.'
  })
}
function funicular(down=false,preview=false){
  const canRide=V.ticket(s)
  const aboard=town&&!preview
  let view
  const leave=()=>{view?.stop();if(preview)settings();else world()}
  const arrive=()=>{if(preview){leave();return}view?.stop();travel(down?'piazza':'station',down?1030:382)}
  const f={close:leave,ride:()=>{
    if(!canRide&&!preview)return
    if(!view||view.riding||!preview&&matchMedia('(prefers-reduced-motion: reduce)').matches){arrive();return}
    view.ride();$('rideLabel').textContent='Step out';$('lookHint').textContent=down||preview&&town?'Next stop · The piazza':'Next stop · The upper station'
    Sound.note(2,0,.32);Sound.note(0,.57,.32)
  },key:(k,interact)=>{
    if(k==='escape'){leave();return true}
    if(interact&&document.activeElement.tagName!=='BUTTON'&&(canRide||preview)){f.ride();return true}
    if(view&&view.key(k)){keys.add(k);return true}
    return false
  },tick:dt=>view?.update(dt,keys),timetable:()=>{view?.stop();timetable()}}
  const label=preview?'Try the ride':down?'Ride down':'Ride up'
  const ride=canRide||preview?keyButton('ride','F','<span id="rideLabel">'+label+'</span>','small confirm','id="ride"'):keyButton('timetable','F','Read the timetable')
  const back=keyButton('close','Escape',preview?'Back to settings':down?'Back to the station':'Back to the piazza','secondary')
  panel('platform','<div id="platform" aria-label="Inside the funicular"></div><div class="tray puzzle" id="platformTray"><div id="lookHint">'+(aboard?'Drag or use Q and E to look around':'WASD to walk · Q/E or drag to turn')+'</div>'+ride+back+'</div>',f)
  try{
    if(town)view=preview?town.lookout($('platform'),arrive):town.ride($('platform'),down,arrive)
    else{
      $('platform').outerHTML='<canvas id="platform" aria-label="The funicular platform"></canvas>'
      view=Platform.create($('platform'),down,arrive,()=>Sound.step(false),()=>Sound.note(4,0,.44))
    }
  }catch(err){
    console.warn('The 3D platform is unavailable.',err)
    $('platform').outerHTML=picture(down?'station':'piazza')
    $('lookHint').textContent=preview?'This browser can’t show the 3D lookout. You can still ride in the story.':'The funicular'
    if(preview)$('ride').remove()
  }
}
