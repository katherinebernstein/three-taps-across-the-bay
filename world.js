'use strict'
const Village = (() => {
  const areas = ['home','wall','piazza','garden','band','shop','station','night']
  const names = {home:'Rosa’s terrace', wall:'Laundry Lane', garden:'The roof garden', piazza:'The piazza', band:'The bandstand', shop:'The print shop', station:'The upper station', night:'The moonlit station'}
  const clamp = (x,min,max) => Math.min(max, Math.max(min,x))
  const initialTiles = [1,1,1,1,1,0,0,1,3]
  const corners = [0,3,5,8]
  const startLevels = [1,4,-1]
  const ropes = [[0,1],[1,2],[0,2]]
  const fresh = () => ({
    area:'home', x:803, high:false, facing:1, visits:['home'], intro:false, apron:false, press:false, proof:false, plates:[[-3,2],[2,-2],[3,1]], peek:false, walkedShadow:false, pet:false, talk:false,
    crank:2, line:[2,-2], tiles:[...initialTiles], cloth:false, laid:false, delivered:false, trail:false, gate:false, letter:false,
    beacon:false, wave:false, waveAt:'', kitchenAt:'', cafe:false, fountain:false, print:false, trio:false, bandFirst:false, levels:[...startLevels],
    concert:false, returned:false, answered:false, rhythm:null, sighted:false, told:false, mirrors:0,
    boat:42, lanterns:0, met:false, lemon:false, clocks:[2,-1], shared:false, loggia:false, patio:null, runner:-2, spoon:false, placed:false, supper:false, tune:null, position:null, pinned:'main'
  })
  // Depth is measured out from the plaster. The sun and the viewing direction stay fixed.
  const sun = {dx:-2.5, dy:1.60}
  const shade = (x,y,depth) => ({x:x+sun.dx*depth, y:y+sun.dy*depth})
  const canopy = crank => {
    const z=135+crank*30, height=112, width=378, hinge=1155, pitch=.17
    const tip=shade(hinge,height+pitch*z,z)
    const far={x:hinge+.316*z,y:height+(.14+pitch)*z}
    return {z,hinge,height,width,tip,far,reachable:tip.y>=755 && tip.x<=240}
  }
  const ramp = x => 112+(1155-x)*(sun.dy+.17)/-sun.dx
  const catX = 802
  const terraceLanding = 240
  const bandStairs = 62
  const mast = (i,level) => {
    const z=151, x=415+i*259-sun.dx*z, y=488+level*19-sun.dy*z
    return {x,y,z,edge:shade(x,y,z),width:259}
  }
  const level = ls=>ls.every((y,i)=>mast(i,y).edge.y===488)
  function wind(ls,rope,direction) {
    const next=ls.map((y,i)=>ropes[rope].includes(i)?y+direction:y)
    return next.some(y=>Math.abs(y)>5) ? ls : next
  }
  function thread(tiles){
    const path=[]
    let index=6, from=2
    while(index>=0 && index<9 && !path.includes(index)){
      const ends=ports(index,tiles[index])
      if(!ends.includes(from))break
      path.push(index)
      const to=ends.find(d=>d!==from)
      if(index===2 && to===0)return {path,free:path.length===9}
      if((index%3===0 && to===2)||(index%3===2 && to===0))break
      index+=[1,3,-1,-3][to]
      from=(to+2)%4
    }
    return {path,free:false}
  }
  function ports(i,r){ return [r%4,(r+(corners.includes(i)?1:2))%4] }
  const turn=(tiles,i)=>tiles.map((a,j)=>i===j?(a+1)%(corners.includes(i)?4:2):a)
  function place(plates,i,dx,dy) {
    return plates.map((p,j)=>j===i?[clamp(p[0]+dx,-4,4),clamp(p[1]+dy,-3,3)]:p)
  }
  const aligned=plates=>plates.every(([x,y])=>x===0&&y===0)
  function restore(raw) {
    const s=fresh()
    try{
      const data=JSON.parse(raw)
      if(!data || !areas.includes(data.area) || !data.intro) return null
      for(const k of Object.keys(s)) if(typeof s[k]==='boolean')s[k]=data[k]===true
      s.visits=areas.filter(a=>a==='home'|| data.visits?.includes(a))
      if(data.tiles?.length===9 && Array.isArray(data.tiles) && data.tiles.every((n,i)=>Number.isInteger(n)&&n>=0&&n<(corners.includes(i)?4:2)))s.tiles=data.tiles
      if(data.levels?.length===3 && Array.isArray(data.levels) && data.levels.every(n=>Number.isInteger(n)&&Math.abs(n)<=5) && data.levels.reduce((a,b)=>a+b)%2===0)s.levels=data.levels
      if(Array.isArray(data.plates)&&data.plates.length===3&&data.plates.every(p=>Array.isArray(p)&&p.length===2&&p.every((x,i)=>Number.isInteger(x)&&Math.abs(x)<=4-i)))s.plates=data.plates
      s.proof=aligned(s.plates)
      s.crank=Number.isInteger(data.crank)?clamp(data.crank,0,8):2
      if(Array.isArray(data.line)&&data.line.length===2&&data.line.every(n=>Number.isInteger(n)&&Math.abs(n)<=2))s.line=data.line
      s.cloth=s.cloth && (thread(s.tiles).free||s.crank===8&&s.line.every(n=>n===0))
      if(s.cloth)s.line=[0,0]
      s.trail=s.cloth
      if(!s.cloth)s.visits=s.visits.filter(a=>a!=='garden')
      if (s.cloth) s.crank=8
      s.delivered=s.delivered && s.cloth
      s.laid=s.cloth && (s.laid || s.delivered)
      s.concert=s.concert && level(s.levels)
      s.returned=s.returned && s.concert && s.delivered
      // The first edition stopped at the answering glass, even for players who had already used the telescope.
      s.answered=s.returned&&(s.answered||data.end===true)
      if(s.answered&&Array.isArray(data.rhythm)&&data.rhythm.length===2&&data.rhythm.every(Number.isFinite))s.rhythm=data.rhythm.map(tapGap)
      s.sighted=s.answered&&s.sighted
      s.told=s.sighted&&s.told
      if(s.told&&Number.isInteger(data.mirrors))s.mirrors=clamp(data.mirrors,0,mirrorOrder.length)
      if(!ticket(s))s.visits=s.visits.filter(a=>a!=='station')
      if(s.visits.includes('station')&&Number.isInteger(data.boat)&&water(data.boat)&&Number.isInteger(data.lanterns)){
        s.boat=data.boat
        s.lanterns=clamp(data.lanterns,0,7)
      }
      if(!moored(s))s.visits=s.visits.filter(a=>a!=='night')
      s.met=s.met&&s.visits.includes('night')
      s.lemon=s.met&&(s.lemon||data.potato===true)
      if(s.met&&Array.isArray(data.clocks)&&data.clocks.length===2&&data.clocks.every(v=>Number.isInteger(v)&&Math.abs(v)<=6))s.clocks=data.clocks
      s.shared=s.shared&&synced(s)
      s.loggia=s.shared&&(s.loggia||s.spoon)
      s.spoon=s.loggia&&s.spoon
      s.placed=s.spoon&&(s.placed||s.supper)
      s.supper=s.placed&&s.supper
      if(s.supper&&Array.isArray(data.tune)&&data.tune.length===3&&data.tune.every((note,i)=>
          Array.isArray(note)&&note.length===2&&Number.isInteger(note[0])&&note[0]>=0&&note[0]<3&&
          Number.isFinite(note[1])&&(i===0?note[1]===0:note[1]>=.18&&note[1]<=.85)))s.tune=data.tune
      const pos=data.position
      if(s.loggia&&Number.isInteger(data.runner))s.runner=clamp(data.runner,-2,2)
      if(s.spoon||s.loggia&&pos?.path==='moon')s.runner=0
      if(pos&&[pos.x,pos.z,pos.yaw,pos.heading].every(Number.isFinite)&&typeof pos.path==='string'&&typeof pos.room==='string'){
        s.position={x:pos.x,z:pos.z,yaw:pos.yaw,heading:pos.heading,path:pos.path,room:pos.room,lift:pos.lift===0?0:1}
      }
      if(s.wave && data.waveAt===milestone(s))s.waveAt=data.waveAt
      if(data.kitchenAt===main(s))s.kitchenAt=data.kitchenAt
      if(s.trio&&!s.delivered)s.bandFirst=true
      s.gate=s.gate && s.cloth
      s.area=s.visits.includes(data.area) ? data.area:'home'
      const view=data.patio
      if(s.shared&&!s.loggia&&view&&[view.x,view.z,view.yaw,view.heading].every(Number.isFinite)){
        const won=view.won===true
        s.patio={x:view.x,z:view.z,yaw:view.yaw,heading:view.heading,won,
          found:won&&view.found===true,inside:view.inside===true&&s.area==='home'}
      }
      s.high=s.high && s.area==='wall' && canopy(s.crank).reachable
      s.walkedShadow ||= s.cloth||s.concert||s.pet||(data.walkedShadow==null&&s.high)
      s.x=clamp(Number.isFinite(data.x)?data.x:400,...bounds(s))
      s.facing=data.facing===-1?-1:1
      s.pinned=!data.end&&['roof','music','secret','proof'].includes(data.pinned)?data.pinned:'main'
      return s
    }catch{return null}
  }
  function canDiscover(s){
    return !s.walkedShadow&&(s.area==='wall'&&s.high||s.area==='band'&&s.trio&&level(s.levels))
  }
  function discover(s){
    if(!canDiscover(s))return false
    s.walkedShadow=true
    return true
  }
  // Preserve a quick double tap without making Lina repeat a long interruption between taps.
  const tapGap=ms=>clamp(Math.round(ms),160,1400)
  function rhythm([first,second,third]){
    return [tapGap(second-first),tapGap(third-second)]
  }
  function backwards([[a],[b,first],[c,second]]){
    return [[c,0],[b,second],[a,first]]
  }
  function bounds(s){
    if(s.area==='wall'&&s.high)return [canopy(s.crank).tip.x,s.cloth?1029:952]
    if(s.area==='band')return [42,s.concert?1607:s.trio&&level(s.levels)?763:391]
    return [65,1607]
  }
  function walk(s,destination,distance){
    const [left,right]=bounds(s)
    const stop=clamp(destination,left,right)
    const x=clamp(stop,s.x-distance,s.x+distance)
    return {x,arrived:x===stop}
  }
  function floor(s,x=s.x){
    if(s.area==='wall')return s.high?ramp(x):884-Math.max(0,235-x)*.64-.023*x
    if(s.area==='band')return 488
    if(s.area==='shop')return 821
    if(s.area==='garden')return 699-.015*x
    if(s.area==='piazza')return 881-Math.max(x-1440,0)*1.4
    if(s.area==='station'||s.area==='night')return 818
    return 784+Math.max(0,terraceLanding-x)*.72+clamp((x-360)*.1,0,41)
  }
  function main(s){
    if(!s.cloth)return 'cloth'
    if(!s.delivered)return s.laid?'rosa':'return'
    if(!s.concert)return 'music'
    if(!s.returned)return 'home'
    if(!s.answered)return 'glass'
    if(!s.sighted)return 'signal'
    if(!s.told)return 'report'
    if(!ticket(s))return 'mirror'
    if(!s.visits.includes('station'))return 'ride'
    if(!moored(s))return 'chart'
    if(!s.visits.includes('night'))return 'door'
    if(!s.met)return 'friend'
    if(!synced(s))return 'clocks'
    if(!s.shared)return 'message'
    if(!s.loggia)return 'loggia'
    if(!s.spoon)return 'shade'
    return s.supper?'free':'supper'
  }
  function milestone(s){
    return [main(s),s.letter,s.concert,s.fountain,s.proof].join('.')
  }
  function wave(s){
    if(s.wave)return false
    s.wave=true
    s.waveAt=milestone(s)
    return true
  }
  function kitchen(s){
    const recent=s.waveAt===milestone(s)
    s.waveAt=''
    if(recent)return 'wave'
    const goal=main(s)
    if(s.kitchenAt===goal)return null
    s.kitchenAt=goal
    return goal
  }
  function nextLead(s){
    if(!s.supper)return null
    if(!s.letter)return 'roof'
    if(!s.fountain)return 'secret'
    if(!s.proof)return 'proof'
    return null
  }
  function active(s){
    if(s.pinned==='roof'&&s.trail&&!s.letter)return 'roof'
    if(s.pinned==='music'&&s.trio&&!s.concert)return 'music'
    if(s.pinned==='secret'&&s.letter&&!s.fountain)return 'secret'
    if(s.pinned==='proof'&&(s.press||s.answered)&&!s.proof)return 'proof'
    return main(s)
  }
  const mirrorOrder=['sail','bird','near','far']
  const ticket=s=>s.mirrors===mirrorOrder.length
  const seaMap=['.D.....','...NN..','DN..D.N','..N....','.D..ND.','...D...','.D...N.'].join('')
  const lights=[0,24,48]
  const water=p=>seaMap[p]==='.'
  const moored=s=>s.lanterns===7&&s.boat===6
  const headings={up:-7,down:7,right:1,left:-1}
  const reflection=p=>p+6-2*(p%7)
  function sail({boat,lanterns},heading){
    const p=boat+headings[heading]
    if(!water(p)||Math.abs(boat%7-p%7)>1)return null
    const i=lights.indexOf(p)
    return {boat:p,lanterns:i<0?lanterns:lanterns|(1<<i)}
  }
  function bearing(s){
    const queue=[{boat:s.boat,lanterns:s.lanterns}],seen=new Set()
    for(const node of queue){
      if(moored(node))return node.first
      const key=node.boat*8+node.lanterns
      if(seen.has(key))continue
      seen.add(key)
      for(const dir of Object.keys(headings)){
        const step=sail(node,dir)
        if(step)queue.push({...step,first:node.first||dir})
      }
    }
  }
  const synced=s=>s.met&&s.clocks.every(v=>v===0)
  function windClock(pair,i,dir){
    const next=[pair[0]+dir*(i===0?2:1),pair[1]+dir]
    return next.some(v=>Math.abs(v)>6)?pair:next
  }
  function puzzleCursor(index,key,width,height=1){
    const x=index%width, y=Math.floor(index/width)
    if(key==='arrowleft'||key==='a')return index-(x>0?1:0)
    if(key==='arrowright'||key==='d')return index+(x<width-1?1:0)
    if(key==='arrowup'||key==='w')return y>0?index-width:index
    if(key==='arrowdown'||key==='s')return y<height-1?index+width:index
    return index
  }
  function choiceKey(key,focus,count){
    if(['f','enter',' '].includes(key))return focus<0?{prompt:true}:{select:focus}
    const number=key==='0'?10:Number(key)
    if(number>0&&number<=count)return {select:number-1}
    const dir=['arrowleft','a'].includes(key)?-1:['arrowright','d'].includes(key)?1:0
    if(dir)return {focus:focus<0?(dir<0?0:count-1):(focus+dir+count)%count}
  }
  function bandCue(s,progress){
    if(s.area!=='band')return null
    if(!s.concert&&progress===0)return 'rehearsal'
    // Nina's arrival unlocks the next errand before the last player reaches the stage.
    return s.concert&&progress===1?'concert':'crossing'
  }
  return {bandCue,puzzleCursor,choiceKey,canDiscover,discover,rhythm,backwards,mirrorOrder,ticket,seaMap,lights,sail,moored,reflection,headings,bearing,synced,windClock,place,aligned,fresh,restore,clamp,areas,names,canopy,ramp,catX,terraceLanding,bandStairs,shade,mast,ropes,level,wind,ports,thread,turn,bounds,walk,floor,main,active,wave,kitchen,nextLead}
})()
if(typeof module!=='undefined')module.exports=Village

