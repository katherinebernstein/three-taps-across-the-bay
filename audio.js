'use strict'
const Sound = (() => {
  const clips={}, files=['bay','concert','rehearsal','terrace','echo','nocturne','duet','answers','sounds','notes','page','water','purr']
  let audio, music, effects, tune, surf, fountain, waterVolume=0, pending, ready=false, lastStep=-1, muted=false, coastLevel=1
  const mix={music:.82, effects:.8}
  try{ const value=JSON.parse(localStorage.getItem('afternoon.sound')); if(value)Object.assign(mix,value) }catch{}
  try{muted=localStorage.getItem('afternoon.muted')==='1'}catch{}
  window.addEventListener('storage',event=>{
    if(event.key!=='afternoon.muted')return
    muted=event.newValue==='1'
    levels()
  })
  function mute(){
    muted=!muted
    try{localStorage.setItem('afternoon.muted',muted?'1':'0')}catch{}
    levels()
    return muted
  }
  function volume(key,v) {
    if(key)mix[key]=v
    levels()
    try{localStorage.setItem('afternoon.sound',JSON.stringify(mix))}catch{}
  }
  function levels(){
    if(audio){
      music.gain.setTargetAtTime(muted?0:mix.music,audio.currentTime,.08)
      effects.gain.setTargetAtTime(muted?0:mix.effects,audio.currentTime,.08)
    }
  }
  function clip(name,at=0,len,vol=1,speed=1,delay=0,bus=effects,loop=false,attack=.01){
    if(!clips[name])return
    const node=audio.createBufferSource(),gain=audio.createGain(),t=audio.currentTime+delay
    node.buffer=clips[name]
    node.playbackRate.value=speed
    node.loop=loop
    node.connect(gain).connect(bus)
    gain.gain.setValueAtTime(0,t)
    gain.gain.linearRampToValueAtTime(vol,t+attack)
    if(len) {
      gain.gain.setValueAtTime(vol,t+len/speed*.72)
      gain.gain.linearRampToValueAtTime(0,t+len/speed)
      node.start(t,at,len)
    }else node.start(t,at)
    return {node,gain,name,start:t}
  }
  function fade(duration=1.4){
    pending=null
    if(!tune)return
    const t=audio.currentTime,g=tune.gain.gain
    g.cancelScheduledValues(t)
    g.setTargetAtTime(0,t,duration/4)
    tune.node.stop(t+duration)
    tune=null
  }
  function song(name,vol=1,delay=0){
    if(!ready){pending=[name,vol,delay];return}
    fade()
    tune=clip(name,0,null,vol,1,delay,music,false,.29)
    const live=tune
    live.node.onended=()=>{if(tune===live)tune=null}
  }
  function performance(){
    if(tune&&(tune.name==='concert'||tune.name==='rehearsal')){
      return {name:tune.name,time:audio.currentTime-tune.start}
    }
    return null
  }
  function start(newAfternoon){
    if(audio){audio.resume();if(newAfternoon)spot(1.32,.95,.41,1,1.23);return}
    if(!(window.AudioContext||window.webkitAudioContext))return
    audio=new (window.AudioContext||window.webkitAudioContext)()
    audio.resume()
    music=audio.createGain();effects=audio.createGain()
    music.connect(audio.destination);effects.connect(audio.destination)
    volume()
    Promise.all(files.map(async key=>{
      const raw=window.MEDIA?.['sound/'+key]
      const buf=raw?Uint8Array.from(atob(raw.split(',')[1]),c=>c.charCodeAt(0)).buffer:await (await fetch('sound/'+key+'.mp3')).arrayBuffer()
      clips[key]=await audio.decodeAudioData(buf)
    })).then(()=>{
      ready=true
      surf=clip('bay',0,null,coastLevel,1,0,effects,true,2.7)
      if(newAfternoon)spot(1.32,.95,.41,1,1.23)
      fountain=clip('water',0,null,waterVolume,1,0,effects,true,1)
      if(pending)song(...pending)
    }).catch(()=>{document.dispatchEvent(new Event('audiofailed'))})
  }
  function spot(a,b,v=1,speed=1,delay=0){clip('sounds',a,b,v,speed,delay)}
  // Start after the heavy heel strike so only the softer brush of the sole comes through.
  const paving=[5.18,5.51,5.835,6.10], shade=[16.17,16.53,16.92,17.28]
  let foot=0
  function step(air){
    if(!audio||audio.currentTime-lastStep<.215)return
    lastStep=audio.currentTime
    const samples=air?shade:paving
    const at=samples[foot+(Math.random()<.5?0:2)]
    foot=1-foot
    clip('sounds',at,.15,air?.26:.32,1.09+Math.random()*.10,0,effects,false,air?.036:.027)
  }
  function note(i,delay=0,vol=.72){clip('notes',i*2,i===8?4.5:1.85,vol,1,delay)}
  function answer(i,lina){clip('answers',2*i+(lina?6:0),1.91,.69)}
  function visibility(){
    if(!audio)return
    if(document.hidden)audio.suspend()
    else audio.resume()
  }
  document.addEventListener('visibilitychange',visibility)
  function water(v){
    if(Math.abs(v-waterVolume)<.025&&v!==0)return
    waterVolume=v
    if(fountain)fountain.gain.gain.setTargetAtTime(v,audio.currentTime,.32)
  }
  return {performance,water,answer,muted:()=>muted,purr:()=>clip('purr'),page:()=>clip('page',0,null,.67,.9+Math.random()*.16),start,volume,spot,song,fade,step,note,mix,playing:()=>Boolean(tune||pending),mute,coast:v=>{coastLevel=v;if(surf)surf.gain.gain.setTargetAtTime(v,audio.currentTime,.55)}}
})()
