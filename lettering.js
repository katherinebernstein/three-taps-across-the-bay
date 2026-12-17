;(()=>{
'use strict'
// The title is drawn in a 100-unit cap height, so the same silhouette works at the window and over the sea.
const alphabet={
 S:[68,'M60 1Q57 5 52 4C16 -14 -13 22 14 45C27 56 55 62 55 79C55 104 9 103 4 71L2 71L4 96Q9 94 14 97C45 114 84 82 57 55C46 44 15 36 15 20C15 0 51 -5 59 26H61Z'],
 U:[96,'M0 0H38V2Q26 2 26 12V63C26 105 77 106 77 65V16Q77 2 64 2V0H96V2Q84 2 84 15L83 65C83 114 10 114 10 65V13Q10 3 0 2Z'],
 N:[102,'M-3 0H24L82 73L81 16Q81 2 68 2V0H102V2Q89 2 89 16L88 102H85L16 17L17 84Q17 98 31 98V100H-2V98Q10 98 10 84V14Q10 4 -3 2Z'],
 E:[78,'M0 0H71L72 23H70Q66 5 50 5H27V45H48Q60 45 61 32H63V63H61Q60 50 47 50H27V94L51 95Q68 95 76 74H78L73 100H0V98Q11 98 11 88V13Q11 3 0 2Z'],
 T:[91,'M2 -3Q7 0 17 0H74Q84 0 89 -3L91 26H89Q86 5 70 5H54V85Q54 98 68 98V100H23V98Q37 98 37 85V5H21Q6 5 2 26H0Z'],
 W:[138,'M0 0H39V2Q27 2 31 14L52 76L68 32L61 13Q57 2 48 2V0H86V2Q74 2 78 13L100 76L119 15Q123 2 110 2V0H139V2Q130 2 125 15L97 102H94L71 40L48 102H45L14 14Q10 2 0 2Z'],
 I:[44,'M0 0H44V2Q30 2 30 13V87Q30 98 44 98V100H0V98Q14 98 14 87V13Q14 2 0 2Z'],
 C:[96,'M92 0Q86 6 80 4C32 -14 2 17 2 51C2 95 44 115 90 95L95 68H92Q83 97 56 97C10 97 8 2 56 3Q85 4 91 31H93Z'],
 L:[75,'M0 0H44V2Q27 2 27 13V94H49Q66 94 73 71H76L69 100H0V98Q11 98 11 87V13Q11 2 0 2Z'],
 H:[103,'M0 0H40V2Q28 2 28 14V45H75V14Q75 2 63 2V0H103V2Q91 2 91 14V86Q91 98 103 98V100H63V98Q75 98 75 86V51H28V86Q28 98 40 98V100H0V98Q12 98 12 86V14Q12 2 0 2Z'],
 ' ':[31,'']
}
for(const entry of Object.values(alphabet))entry[1]=new Path2D(entry[1])
function lettering(c,word,y,scale,gap,color){
  const letters=Array.from(word,k=>alphabet[k])
  const w=letters.reduce((a,[advance])=>a+advance+gap,-gap)
  c.save();c.translate(-scale*w/2,y);c.scale(scale,scale)
  c.fillStyle=color
  for(const [advance,path] of letters){c.fill(path);c.translate(advance+gap,0)}
  c.restore()
}
Sunset.mark=(c,x,y,scale)=>{
  c.save();c.translate(x,y);c.scale(scale,scale)
  const gold='#ffd88d',ivory='#fff4d8'
  c.shadowColor='#001637aa';c.shadowBlur=9;c.shadowOffsetY=4
  lettering(c,'UNTIL THE',0,.36,27,gold)
  lettering(c,'SUN SETS',74,1.27,6,ivory)
  lettering(c,'TWICE',240,1.31,14,ivory)
  c.fillStyle=gold
  for(const side of [1,-1]){
    c.save();c.scale(side,1)
    c.fill(new Path2D('M214 17Q230 15 334 18Q230 21 214 19Z M190 18l7 -5 7 5 -7 5Z'))
    c.restore()
  }
  c.translate(0,460)
  c.fill(new Path2D('M-207 0L-45 -1Q-35 -36 0 -36Q35 -36 45 -1L207 0L0 3Z M-33 -1L33 -1C31 -43 -31 -43 -33 -1Z'),'evenodd')
  c.fill(new Path2D('M-43 9Q0 6 43 9Q0 13 -43 9M-31 17Q0 14 31 17Q0 21 -31 17M-16 25Q0 22 16 25Q0 29 -16 25'))
  c.restore()
}
Sunset.cover=g=>{
  const {c}=g
  g.cover('summer')
  const fade=c.createLinearGradient(0,260,1190,450)
  fade.addColorStop(0,'#02172ecc');fade.addColorStop(.5,'#072643ab');fade.addColorStop(.78,'#05223f75');fade.addColorStop(1,'#03172700')
  c.fillStyle=fade;c.fillRect(0,0,1672,941)
  Sunset.mark(c,488,154,1)
}
})()
