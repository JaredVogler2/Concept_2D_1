// Dreamliner Derby • Hangar Heroes
// The part shapes are built at 3x and sampled on a 96-pixel grid. Only the
// little finished cel is cached, and only the actor's ground anchor travels.
function createCanvas(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el}
const I='#080b24',V='#131936',N='#22305a',D='#394978',M='#6373a2',S='#a0b4d6',L='#d9e7fa',W='#fff7ed', H='#fffed9'
const RAMP=[
 ['#081554','#12299e','#124fe2','#088cff','#14dbff','#89fdff','#00ffff'],
 ['#70220c','#ac4004','#ef7900','#ffb400','#ffe221','#fffa83','#ffda00'],
 ['#500927','#990c2a','#dc1023','#ff263b','#ff6964','#ffb4a8','#ff3e4d'],
 ['#260948','#4c1099','#791ce2','#a94bff','#ee85ff','#ffd5ff','#f08cff'],

]
const TAU=2*Math.PI, sin=Math.sin,cos=Math.cos
const CELL_W=116,CELL_H=168,BASE=56,AA=3
const big=createCanvas(CELL_W*AA,CELL_H*AA),c=big.getContext('2d'),cache=new Map()
let deep,shade,mid,tint,lit,gloss,led,T
function place(x,y,a=0,sx=1,sy=1){c.save();c.translate(x,y);if(a)c.rotate(a);if(sx!==1||sy!==1)c.scale(sx,sy)}
function end(){c.restore()}
function paint(f,s,w){if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()} if(f){c.fillStyle=f;c.fill()}}
function oval(x,y,rx,ry,f,s,w=2.8){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);paint(f,s,w)
}
function box(x,y,w,h,r,f,s,sw=2.5){
 c.beginPath();if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);paint(f,s,sw)
}
function pen(f,s,w,arr,close=true){
 c.beginPath();c.moveTo(arr[0],arr[1])
 for(let i=2;i<arr.length;){
  if(arr[i]==='q'){c.quadraticCurveTo(...arr.slice(i+1,i+5));i+=5}
  else if(arr[i]==='c'){c.bezierCurveTo(...arr.slice(i+1,i+7));i+=7}
  else {c.lineTo(arr[i],arr[i+1]);i+=2}
 }
 if(close)c.closePath()
 paint(f,s,w)
}
function p(f,...args){pen(f,null,0,args)}
function out(f,...args){pen(f,I,3.0,args)}
function stroke(s,w,...args){pen(null,s,w,args,false)}
function glint(x,y,r,color=W){
 place(x,y,0,r,r)
 p(color,0,-1,.19,-.18,.83,0,.19,.18,0,1,-.19,.18,-.83,0,-.19,-.18)
 end()
}
function bolt(x,y,r){
 oval(x,y,r,r,D,I,1.1);oval(x,y-.3,r*.72,r*.72,S);oval(x-.2,y-.4,r*.46,r*.46,W)
}
function fan(t,v){
 place(-28,32,-.49,1,1)
 out(shade,-8,-14,5,-14,5,14,-8,14,'c',-26,14,-26,-14,-8,-14)
 p(mid,-8,-14,3,-14,3,7,-19,7,'q',-23,-11,-8,-14)
 p(tint,-10,-12,0,-12,0,1,-20,1,'q',-18,-10,-10,-12)
 p(lit,-5,-13,0,-13,0,-8,-16,-8,'q',-12,-13,-5,-13)
 p(W,-9,-12,-3,-13,0,-13,0,-11,-14,-10)
 stroke(deep,1.2,-15,4,-8,4)
 stroke(shade,1,-14,6,-8,6)
 oval(2,0,12.7,14.4,M,I,3.2)
 oval(2.5,-1,12.1,13.2,L)
 oval(3.1,.2,10.5,11.7,N,I,1.65)
 oval(3.5,.35,9.9,11.25,I)
 place(4,0,0,.9,1)
 for(let i=0;i<10;i++){
  let a=i*TAU/10+(t%1)*Math.PI*2*v
  place(0,0,a)
  p(D,-1,-2,-2,-10,1,-10,2,-7,1,-2)
  p(i===0||i===5?'#8ce5ff':'#3d77bb',-2,-10,0,-10,1,-4,0,-3)
  end()
 }
 oval(0,0,3.4,3.4,'#0baade',V,1.7);oval(.4,-.45,2.4,2.4,'#22f0ff');oval(0,-1,1.3,1.1,W)
 end()
 stroke(W,1.9,-8,-7,'q',-4,-14,3,-14)
 end()
}
function leg(side,hip,ankle,kick){
 const [x,y]=hip,[ax,ay]=ankle
 let l=Math.hypot(x-ax,y-ay),a=Math.atan2(x-ax,ay-y)
 place(x,y,a,side,1)
 box(-6,-3,12,l+6,4,N,I,3.6)
 box(-4,1,5,l,2,D)
 oval(0,5,7.5,6,V,I)
 place(0,l-14)
 out(shade,-7,2,-5,-2,5,-2,9,3,11,14,6,18,-9,15)
 p(mid,-6,2,-4,-2,4,-2,8,2,10,12,-7,11)
 p(tint,-4,-1,4,-1,8,3,9,11,-3,9)
 p(lit,-1,-1,4,-1,7,2,7,9,3,8)
 p(gloss,4,0,6,2,6,8,5,7)
 if(T===0||T===2||T===3){
  p(S,-1,-1,5,0,8,3,7,8,3,7,-3,5)
  p(W,1,-1,5,0,8,3,8,7,4,6,0,5)
 }
 p(V,-9,12,-6,9,4,10,10,14,10,17,-9,17)
 p(D,-4,11,3,11,7,13,2,13)
 end();end()
 place(ax,ay,kick,side,1)
 out(V,-10,5,-9,-1,'q',-7,-7,2,-7,'q',13,-7,15,4,15,6,-10,6)
 p(shade,-8,3,-7,-1,'q',-5,-7,3,-6,'q',12,-6,14,4,0,4)
 p(mid,-3,3,-3,-1,'q',-1,-7,6,-6,'q',12,-4,14,4)
 p(tint,-2,-1,'q',3,-10,11,-3,13,2,9,0)
 p(lit,0,-2,'q',4,-8,10,-4,12,0,9,-2)
 stroke(W,1.6,0,-4,'q',5,-7,9,-4)
 p(L,-7,1,-6,-2,-4,-4,-2,-4,-4,1)
 p(D,-9,3,-4,3,-4,5,-9,5)
 box(-10,5,25,1.4,0,I)
 end()
}
function torso(t){
 // neck bearing, breastplate and harness
 box(-9,-21,18,13,3,D,I,3.5)
 box(-7,-20,4,11,1,S)
 out(N,-14,4,14,4,12,17,6,23,-7,23,-13,16)
 p(D,-12,11,12,11,10,17,6,20,-4,20)
 p(T===2?M:mid,-7,12,10,12,9,17,5,19,-2,19)
 p(T===2?S:tint,-4,14,8,14,7,17,-4,17)
 out(deep,-17,-15,13,-15,'q',25,-15,20,-3,14,13,-14,12,-21,-5,'q',-24,-14,-17,-15)
 p(shade,-15,-14,12,-14,'q',24,-14,19,-3,14,11,-8,11,-15,2)
 p(mid,-12,-13,14,-14,'q',22,-14,19,0,14,8,-7,8,-13,-2)
 p(tint,-8,-13,15,-13,'q',20,-12,19,-3,16,4,-6,4,-12,-6)
 p(lit,-7,-12,13,-13,18,-11,19,-7,11,-8,-4,-8)
 stroke(W,1.2,10,-13,15,-12,17,-10)
 p(V,-14,-14,13,-14,10,-10,-5,-10)
 if(T===3){
  p(deep,-7,-9,14,-9,7,-2,13,-2,-3,9,0,0,-7,0)
  p('#ffd528',-4,-8,11,-8,4,-1,10,-1,-1,7,2,-1,-5,-1)
  p('#fff6ab',-4,-8,7,-8,3,-6,-4,-6)
  p(W,2,-6,5,-6,-1,0,4,0,0,3,2,1,-3,1)
 }else if(T===2){
  p(S,-11,-9,3,-4,7,-4,18,-10,15,-1,10,2,9,9,0,9,-1,1)
  p(W,-10,-9,3,-5,7,-5,18,-10,16,-3,9,0,8,7,2,7,1,0)
  p(tint,2,-8,5,-6,9,-9,7,-4,2,-4)
 }else{
  place(4,-3,-.025,1,.95)
  box(-9,-4,18,8,2,T===0?M:shade,deep,1)
  box(-8,-4,16,6,1,T===0?W:gloss)
  box(-7,-3,14,4,1,T===0?lit:tint)
  box(-6,-3,Math.round(6+4*sin(t*TAU)),2,.7,T===0?gloss:lit)
  end()
 }
 box(-14,7,28,6,1,V,I,2)
 box(-13,7,27,2,0,T===0?'#a15b22':D)
 if(T!==2){
  box(-3,5,14,10,1.5,'#8b420f',I,2.4)
  box(-2,5,13,8,1,'#ed9225')
  box(-2,5,13,1.5,0,'#ffd782')
  box(1,7,8,5,.7,T===0?'#7c3b11':V)
  box(2,8,7,2,0,T===0?'#ab5325':D)
  box(5,8,4,1.8,0,L)
 }else{
  box(-3,7,12,6,1,D,I,1.8);box(-2,7,10,1.5,0,S)
 }
 if(T===1){
  for(const [x,w] of [[-25,9],[-15,10],[13,6]]){
   box(x,6,w,13,1,'#763323',I,2.5)
   box(x+1,6,w-1,10,1,'#ae5627')
   box(x,5,w,5,1,'#c7672c',I,1.5)
   box(x,5,w,1,0,'#ffa85b')
   bolt(x+w/2,8,1.2)
  }
  place(-11,4,.22,.63,.63)
  box(-2,-5,4,8,1,S,I)
  out(S,-2,-9,-2,-4,2,-4,2,-9,'q',9,-5,3,0,-3,0,'q',-8,-4,-2,-9)
  end()
 }
}
function armPart(x,y,u,v,r,fore){
 let h=Math.hypot(u-x,v-y)
 place(x,y,Math.atan2(x-u,v-y))
 oval(0,0,r,r,D,I,3.1)
 box(-r,0,2*r,h,r*.75,fore?deep:V,I,3.7)
 box(-r,.4,r*1.78,h-1,r*.66,fore?shade:D)
 box(-r*.91,.8,r*1.37,h*.87,r*.4,fore?mid:M)
 box(-r*.63,1,r*.83,h*.76,r*.36,fore?tint:S)
 box(-r*.62,2,r*.39,h*.53,r*.2,fore?lit:L)
 box(-r*.73,Math.min(3,h*.25),r*.5,1.7,.7,W)
 if(fore&&T!==0){
  box(-r+1,h-6,r*2-2,3,1,shade);box(-r+2,h-6,r-2,1,.3,gloss)
 }
 if(!fore){box(-r,h-5,r*2,4,2,V,I,1.2);box(-r*.83,h-5,r,2,1,M)}
 end()
}
function arm(shoulder,elbow,hand,side){
 oval(...shoulder,8.5,8.4,D,I,3.1)
 oval(shoulder[0],shoulder[1]-1,7,6,M)
 oval(shoulder[0],shoulder[1]-2,6,4,L)
 armPart(...shoulder,...elbow,6.6,false)
 armPart(...elbow,...hand,8.1,true)
 oval(...hand,7.5,7.2,V,I,2.8)
}
function wrench(t){
 box(-3.1,-20,6.2,33,2,M,I,3)
 box(-2,-19,3.3,29,1,L)
 box(-1,-17,1.7,28,.8,W)
 oval(0,11,5,5,S,I,2.6)
 oval(0,11,2.5,2.5,I)
 place(0,-20,.17)
 out(S,-4,7,'q',-13,1,-5,-7,-4,-7,-4,-1,-1,1,3,0,4,-7,5,-7,'q',13,0,4,6,2,8,-3,8)
 p(L,-6,-5,-5,-6,-5,0,-1,2,4,1,5,-6,'q',10,1,3,5,-4,5,-7,1)
 stroke(W,1.4,-5,-5,-7,-1,-6,2)
 if(sin(t*TAU)>.84)glint(-6,-4,4)
 end()
}
function cup(t){
 // grip, ebony base, enamel band, faceted gold
 const au='#743115',b='#bb5104',d='#ed8b00',g='#ffc217',l='#ffed45',f='#fffda1'
 box(-3,-15,6,20,1.2,d,I,3.6);box(-2,-15,2.5,18,1,f)
 box(-9,5,18,5,1,au,I,2.7);box(-8,5,16,3,1,g);box(-6,5,6,3,1,f)
 box(-11,8,22,6,1,N,I,2.3);box(-10,8,20,1.6,0,M);box(-5,9,10,3,0,d);box(-5,9,8,2,0,f)
 for(let s of [-1,1]){
  place(0,0,0,s,1)
  const path=[9,-30,18,-30,'q',21,-18,7,-15]
  stroke(I,6,...path)
  stroke(d,3.8,...path)
  stroke(l,2,10,-30,17.5,-30,'q',20,-21,10,-17)
  stroke(f,1.5,15,-30,18,-30,18,-27)
  end()
 }
 out(b,-14,-34,14,-34,12,-23,'q',11,-14,3,-11,2,-9,-3,-9,-4,-11,'q',-13,-15,-13,-25)
 p(d,-13,-33,11,-33,9,-21,'q',6,-11,-2,-12,-11,-17,-12,-24)
 p(g,-12,-32,8,-32,6,-17,3,-14,-5,-14,-11,-21)
 p(l,-10,-32,1,-32,-1,-14,-6,-17,-10,-21)
 p(f,-9,-32,-6,-32,-5,-20,-4,-17,-8,-20)
 p(g,11,-30,13,-30,11,-23,8,-17)
 box(-15,-35,30,5,1,d,I,2.25)
 box(-15,-35,30,3,1,g)
 box(-14,-35,20,2,.8,f)
 box(-12,-35,9,1.8,.2,W)
 box(-5,-12,10,4,1,b,au,1.7)
 box(-5,-12,9,2.5,1,g);box(-4,-12,5,2,1,f)
 place(0,-22)
 const a=[]
 for(let j=0;j<10;j++){let rad=j%2===0?6.5:3.1;a.push(rad*sin(j*Math.PI/5),-rad*cos(j*Math.PI/5))}
 pen(f,b,2.1,a)
 end()
 glint(-11,-34,4.3+1.7*sin(t*TAU*2),W)
 glint(12,-23,2.8+1.6*cos(t*TAU*2),H)
 glint(-17,-17,1.9+1.6*sin(t*TAU*2),W)
}
function glove(idx,x,y,a,prop,t){
 place(x,y,a,idx,1)
 if(prop==='wrench')wrench(t)
 if(prop==='cup')cup(t)
 if(prop==='driver')driver(t)
 if(prop==='thumb'){
  out(shade,-4,1,-5,-6,-7,-13,'q',-6,-19,-2,-16,2,-8,5,-6,4,0)
  p(tint,-4,-5,-6,-13,-5,-15,-3,-15,0,-6)
  stroke(gloss,1.6,-5,-12,-5,-14,-3,-15)
 }
 out(deep,0,-9,'q',8,-9,8,-3,8,3,'q',7,9,0,9,-5,8,'q',-9,5,-8,-1,-7,-5,'q',-6,-9,0,-9)
 p(shade,-4,-7,3,-8,7,-5,7,4,4,7,-3,5,-6,2)
 p(mid,-2,-8,3,-8,6,-6,6,1,4,5,-3,3,-6,-5)
 p(tint,-4,-7,3,-8,5,-6,3,-4,-3,-3)
 for(let i=0;i<3;i++){
  place(0,i*4-5)
  box(-4,-2,8.6,4.3,1.8,i===0?tint:mid,I,1.7)
  box(-4,-1.4,6.6,1.5,.6,i===0?lit:tint)
  end()
 }
 if(prop!=='thumb'){
  place(-5,-1,.26)
  box(-3,-3,6,8,2.5,mid,I,1.9);box(-3,-3,5,4,1.9,tint);box(-2,-3,3.5,1.5,.8,lit)
  end()
 }
 stroke(gloss,1.4,-3,-7,1,-7,3,-6)
 end()
}
function face(t,mood,blink){
 for(let s of [-1,1]){
  place(5+s*7.55,.8,0,s,1)
  if(blink)stroke(led,2.6,-3,1,3,1)
  else if(mood==='worried'){
   stroke(led,2.35,-4,-4,-1,-2,3,-2)
   oval(0,1.8,2.2,2.8,led)
   oval(0,1,1,.95,gloss)
  }else if(mood==='focus'){
   stroke(led,3,-3,0,3.5,-3)
   box(-2,-1,4.6,5,1,led);box(0,-1,2,2,0,gloss)
  }else if(mood==='idle'){
   box(-2.7,-4.7,5.5,9.4,2,led);box(-1,-4,2.9,3.4,.6,gloss)
  }else{
   stroke(led,3.1,-4,1.8,-.1,-2.6,3.8,1.8)
   stroke(gloss,1.15,-1.5,-1.4,0,-3,1,-2)
  }
  end()
 }
}
function head(t,mood,blink){
 // Enamel helmet with a dark recessed LED panel
 out(deep,-19,-7,'q',-14,-20,3,-19,'q',18,-19,21,-6,22,6,'q',21,16,11,17,-10,17,'q',-21,15,-21,2)
 p(mid,-20,-4,'q',-16,-18,1,-19,'q',17,-19,20,-7,20,5,14,14,-8,15,-19,9)
 p(tint,-19,-5,'q',-13,-19,3,-19,14,-16,18,-11,-13,1,-16,9,-20,4)
 p(lit,-16,-8,'q',-10,-19,5,-18,-3,-15,-10,-9)
 if(T===0){
  out(tint,-6,-17,0,-20,11,-19,16,-15,17,-10,-3,-9)
  p(L,-6,-17,0,-19,11,-18,15,-15,16,-10,-2,-9)
  p(V,-3,-16,0,-18,10,-17,13,-15,14,-11,-1,-11)
  p(I,0,-16,9,-16,10,-13,0,-13)
  stroke(gloss,1.9,-17,-8,-12,-13,-8,-14)
 }
 if(T===2){
  for(let [x,w] of [[6,15],[-18,21]]){
   place(x,0,0,w/20,1)
   out(mid,-6,-20,'q',12,-19,20,-10,9,-5,'q',4,-16,-6,-20)
   p(tint,-5,-20,'q',10,-19,20,-11,12,-10,8,-14)
   p(gloss,-5,-20,5,-19,14,-16,7,-16)
   end()
  }
  p(W,-12,-18,-3,-18,8,-14,13,-8,4,-6,-2,-13)
 }
 if(T===3){
  // polished hex cap and a lightning crest
  out(shade,-11,-16,-5,-20,5,-20,12,-16,14,-9,-11,-8)
  p(tint,-11,-16,-5,-19,4,-19,9,-16,-4,-14,-7,-10)
  p(gloss,-6,-19,4,-19,8,-17,-9,-17)
  p('#fff77e',1,-19,7,-19,2,-15,6,-15,-2,-9,0,-14,-4,-14)
 }
 if(T===1){
  // crown and ridges of hard hat
  out(mid,-21,1,-20,-6,'q',-15,-20,1,-20,'q',19,-20,20,-5,21,-2)
  p(tint,-20,-3,'q',-15,-20,2,-20,'q',18,-19,19,-6)
  p(lit,-15,-10,'q',-8,-21,4,-19,'q',15,-19,18,-9,9,-7,0,-14)
  stroke(shade,2.2,-8,-18,'q',-2,-18,1,-5)
  stroke(gloss,2.1,-9,-18,'q',-4,-17,-2,-5)
  stroke(shade,2,3,-19,'q',9,-18,11,-5)
  stroke(gloss,2,5,-19,'q',11,-17,13,-6)
  stroke(W,1.8,-13,-13,-10,-15)
 }
 // edge protection and visor
 box(-14,-9,37,25,7,T===0?M:shade,I,3.3)
 box(-14,-9,37,22,6,T===0?L:tint)
 box(-12,-9,34,2,1,T===0?W:lit)
 box(-5,13,16,2,1,T===0?S:M)
 box(-10,-7,32,18,4,'#000817',V,1.5)
 p('#11213a',-10,-4,-7,-7,15,-7,-2,-5,-9,2)
 if(T===1){
  out(tint,-23,-1,'q',-8,-8,21,-7,23,-4,'q',-5,-5,-22,2)
  stroke(lit,1.6,-21,-1,'q',-4,-7,20,-7)
 }
 face(t,mood,blink)
 // headphone / bearing
 const r=T===0?6.3:5
 oval(-16,4,r,7.7,V,I,2.9)
 oval(-17,3.5,r-.6,6.7,T===0?lit:T===2?S:mid)
 oval(-17,3.5,r-2,5,T===0?mid:D)
 oval(-17,3.5,r-3,3.7,led)
 stroke(gloss,1.5,-19,0,-17,-2,-15,0)
 if(T===3){
  const pts=[-18,-1,-20,-5,-24,-7,-23,-13,-17,-16,-12,-13,-12,-9,-15,-5]
  pen(tint,I,2.7,pts);oval(-18,-10,2.8,3.2,V)
  stroke(gloss,1.6,-22,-13,-17,-15,-14,-13)
 }
}
// A coil socket driver with a live violet charge at the tip.
function driver(t){
 place(0,-14,-.2)
 box(-4,1,8,18,2,D,I,3)
 box(-3,2,4,12,1,S)
 box(-7,-6,13,14,3,mid,I,3)
 box(-7,-6,13,5,2,tint)
 box(-5,-5,8,2,.5,gloss)
 box(-3,4,6,2,1,shade)
 box(5,-3,5,8,1,M,I,2)
 box(5,-2,5,3,1,L)
 box(9,-1,6,4,.5,S,I,2)
 box(10,-1,4,1.5,.5,W)
 for(let i=0;i<3;i++)box(-5+3*i,-1,1.75,3,0,I)
 end()
 if(sin(t*TAU*3)>.1){
  stroke('#7f39dc',4.2,-3,-20,2,-24,-4,-25,2,-30)
  stroke('#f9c4ff',2.2,-3,-20,2,-24,-4,-25,2,-30)
  glint(2,-30,3,W)
 }
}
const mix=(x,y,f)=>x+(y-x)*f, clamp=x=>Math.max(0,Math.min(1,x))
function draw(team,t,mood,lift){
 T=team;[deep,shade,mid,tint,lit,gloss,led]=RAMP[team]
 const win=mood==='winner',cheer=mood==='cheer'||win,clap=mood==='clap',worried=mood==='worried',focus=mood==='focus'
 const beat=t*TAU+team*.94, wave=sin(beat), fast=sin(beat*2), twitch=sin(beat*4)
 const bounce=cheer?(win?lift:1):0, jump=bounce*Math.max(0,fast)*6.5, squash=bounce*Math.max(0,-fast)*2.8
 const lean=team===0?-.11:team===1?.01:.05
 const dy=1-jump+squash+(cheer?1.5*wave:clap?1.8*fast:worried?4+1*twitch:focus?2+wave:1.35*wave)
 const dx=(cheer?2.5:clap?1.6:worried?1.4:.85)*(worried?twitch:wave)
 const X=dx+(team===0?-1:team===1?0:2),Y=50+dy
 const blink=((t+team*.255)%3<.078)&&!cheer
 const Ls=[X-16,Y-6],Rs=[X+16,Y-7]
 let Le=[-32+dx,Y+8],Re=[32+dx,Y+6],Lh=[-42,Y+2+wave*3],Rh=[39,Y-15+wave*3],La=-.28,Ra=.18
 if(T===2){Lh=[-23,Y+13-wave*2];Le=[-37,Y+6];La=.85}
 if(T===1||T===3){Lh=[-39,Y-14+2*wave];Le=[-42,Y+3];La=-.06}
 if(cheer){
  Le=[-42+dx,Y-4-4*wave];Re=[39+dx,Y-7+wave*3]
  Lh=[-42+dx,Y-25-wave*7];Rh=[40+dx,Y-27+wave*7]
  La=.28-wave*.3;Ra=.06+wave*.22
  if(T===0){Rh[0]=38+dx;Ra=.02+wave*.122;Le=[-35,Y+5];Lh=[-43,Y-10-9*wave];La=-.25+wave*.14}
  if(win){
   Re=[42,Y-8-lift*17]
   Rh=[mix(35,31,lift),mix(Y-9,-5.0-jump,lift)];Ra=-.055-.034*wave
   Lh=[-40,Y-19-8*wave]
  }
 }else if(focus){
  Le=[-35,Y+10];Lh=[-23,Y+9+fast*1.8];La=.56
  Re=[29,Y+9];Rh=[39,Y-7+fast*2.7];Ra=.24
 }else if(worried){
  Le=[-29,Y+10];Re=[31,Y+10];Lh=[-11+dx,Y-12+fast*1.4];Rh=[12+dx,Y-13-fast*1.4];La=.32;Ra=-.28
 }else if(clap){
  let spread=clamp(.25+.9*fast)
  Le=[-29-spread*6,Y+9];Re=[29+spread*6,Y+10]
  Lh=[-7-spread*16,Y-7+3*spread];Rh=[8+spread*16,Y-7+3*spread];La=.29;Ra=-.29
 }
 if(T===3&&!clap&&!worried){
  Ra=-.047+wave*.05
  Rh[0]=36+.45*dx
  if(!cheer){ Lh=[-25,Y+10-wave*2];Le=[-36,Y+5];La=.9 }
 }
 if(T===2){place(dx,dy);fan(t,cheer?.8:.4);end()}

 for(let side of [-1,1]){
  let kick=side*jump*.025
  leg(side,[X+side*8,Y+17],[side*(21.5+jump*.5),88.0-jump+(side<0?0:jump*.21)],kick)
 }
 arm(Rs,Re,Rh,1)
 arm(Ls,Le,Lh,-1)
 place(X,Y,lean+wave*.045)
 torso(t);end()
 let hx=X+(T===0?-5:T===1?-2:2),hy=20.8+dy
 let angle=(T===0?-.19:T===1?-.095:T===2?.02:-.05)+(cheer?.093*wave:clap?.065*fast:worried?.19*wave:.04*wave)
 if(focus){angle=.07-.045*fast;hx+=3}
 if(win){angle=-.23+.07*wave;hx-=2}
 place(hx,hy,angle)
 head(t,mood,blink)
 end()
 if(clap||worried){
  armPart(...Le,...Lh,7.8,true)
  armPart(...Re,...Rh,7.8,true)
 }
 glove(-1,...Lh,La,null,t)
 glove(1,...Rh,Ra,win?'cup':clap||worried?null:T===0?'wrench':T===2?'thumb':T===3?'driver':null,t)
 if(clap&&fast<-.48){
  stroke(H,1.9,0,Y-20,0,Y-25)
  stroke('#ffcf29',2,-5,Y-19,-9,Y-23)
  stroke('#ffcf29',2,5,Y-19,9,Y-23)
 }
 if(worried){
  let b=(t*2)%1
  place(hx-25,hy+11+b*11)
  out('#46daff',0,-5,'q',-7,3,0,4,'q',7,3,0,-5)
  oval(-1,1,1,1.8,W)
  end()
 }
}
function render(team,t,mood,lift){
 c.resetTransform();c.clearRect(0,0,big.width,big.height)
 c.scale(AA,AA);c.lineJoin='round';c.lineCap='round'
 c.translate(CELL_W/2,BASE)
 draw(team,t,mood,lift)
 let cel=createCanvas(CELL_W,CELL_H),ctx=cel.getContext('2d')
 ctx.imageSmoothingEnabled=false
 ctx.drawImage(big,0,0,CELL_W,CELL_H)
 return cel
}
function hero(ctx,team,x,y,height,time,mood='idle'){
 const fps=24,frame=Math.floor((time+1e-8)*fps)%(3*fps), t=frame/fps
 let l=mood==='winner'?clamp(time/.8):0
 l=Math.round((3-2*l)*l*l*24)/24
 const blink=((t+team*.255)%3<.078)&&mood!=='cheer'&&mood!=='winner'
 const k=team+'-'+mood+'-'+frame%fps+'-'+blink+'-'+l
 let cel=cache.get(k)
 if(!cel){cel=render(team,t,mood,l);cache.set(k,cel)}
 ctx.save();ctx.imageSmoothingEnabled=false
 const scale=height/96
 ctx.drawImage(cel,Math.round(x-CELL_W*scale*.5),Math.round(y-(96+BASE)*scale),Math.round(CELL_W*scale),Math.round(CELL_H*scale))
 ctx.restore()
}
export {hero}
const trophyFrames=[];
export function trophy(ctx,x,y,height,time){
 const n=Math.floor(time*24)%24
 if(!trophyFrames[n]){
  c.resetTransform();c.clearRect(0,0,big.width,big.height);c.scale(AA,AA);c.lineJoin='round';c.lineCap='round';c.translate(30,42);cup(n/24)
  let z=createCanvas(60,60), k=z.getContext('2d');k.imageSmoothingEnabled=false;k.drawImage(big,0,0,60*AA,60*AA,0,0,60,60);trophyFrames[n]=z
 }
 ctx.drawImage(trophyFrames[n],Math.round(x-height/2),Math.round(y-height/2),Math.round(height),Math.round(height))
}
