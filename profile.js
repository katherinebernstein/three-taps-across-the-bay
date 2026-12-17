'use strict'
function progressStore(storage,profile=''){
  const suffix=profile?'.'+profile:''
  const legacy='long-afternoon.opening.v1'+suffix
  const key='long-afternoon.progress.v2'+suffix
  let last
  function load(){
    last=storage.get(key)
    // The original build writes on pagehide, even after another tab has played further.
    if(last==null)return storage.get(legacy)
    return last==='null'?null:last
  }
  function update(next){
    if(last!==storage.get(key))throw Error('Progress changed in another tab')
    if(next===last)return
    storage.set(key,next)
    last=next
  }
  // An explicit reset must survive reload without importing the original save again.
  return {load,write:s=>update(JSON.stringify({...s,version:2})),reset:()=>update('null')}
}

function afternoonProfile(hash,village){
  const profile=hash==='#village'?'village':hash==='#shadows'?'shadows':''
  const store=progressStore({
    get:key=>localStorage.getItem(key),
    set:(key,raw)=>localStorage.setItem(key,raw)
  },profile)
  function load(){
    const progress=village.restore(store.load())
    if(progress||profile!=='shadows')return progress
    const tiles=[7,8,8,8,5,4,3,3,0,0,0,1,2].reduce(village.turn,village.fresh().tiles)
    return {...village.fresh(),intro:true,area:'piazza',visits:['home','wall','piazza','garden','band','station','night'],
      x:1030,answered:true,sighted:true,told:true,mirrors:4,boat:6,lanterns:7,met:true,clocks:[0,0],shared:true,loggia:true,
      tiles,crank:8,line:[0,0],cloth:true,laid:true,delivered:true,trail:true,concert:true,levels:[0,0,0],trio:true,print:true,returned:true}
  }
  return {...store,load}
}
if(typeof module!=='undefined')module.exports=progressStore
