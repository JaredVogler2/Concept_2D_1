function createCanvas(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el};
function surface(w,h){const c=createCanvas(w,h),g=c.getContext('2d');g.imageSmoothingEnabled=false;return [c,g]}
const R=Math.round,{sin,cos,PI,min,max,abs,pow,sqrt,exp}=Math;
function clamp(n,l=0,h=1){return min(h,max(l,n))}
function smooth(l,r,t){let s=clamp((t-l)/(r-l));return s*s*(3-2*s)}
const rng=seed=>()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
function b(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(R(x),R(y),R(w),R(h))}
function p(g,c,...q){g.fillStyle=c;g.beginPath();g.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=2)g.lineTo(q[i],q[i+1]);g.closePath();g.fill()}
function line(g,c,x,y,X,Y,w=1){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function grad(g,y0,y1,...cs){let v=g.createLinearGradient(0,y0,0,y1);cs.forEach((c,i)=>v.addColorStop(i/(cs.length-1),c));return v}
function glow(g,x,y,r,c,amt=1){let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,c);l.addColorStop(1,c.slice(0,7)+'00');g.save();g.globalAlpha*=amt;b(g,l,x-r,y-r,r*2,r*2);g.restore()}
function clip(g,x,y,w,h){g.save();g.beginPath();g.rect(x,y,w,h);g.clip()}
function panel(g,c,x,y,w,h,k=6){p(g,c,x+k,y,x+w-k,y,x+w,y+k,x+w,y+h-k,x+w-k,y+h,x+k,y+h,x,y+h-k,x,y+k)}
const palette=['#32e8ff','#ffc52d','#ff5957','#cd91ff'],bright=['#a4ffff','#fff2ad','#ffc2af','#efdaff'],shadow=['#006dd3','#e26914','#c31442','#6929ba'],ink='#06152d',cream='#fff3d7',gold='#ffd34d',names=['RIVETS','SPARKS','TURBOS','BOLTS'];
// Pixel lettering with a modular italic angle and adjustable weights
const A={
A:'3e7f6363637f7f6363',B:'7e7f63637e63637f7e',C:'3e7f63606060637f3e',D:'7c7e67636363677e7c',E:'7f7f60607e60607f7f',F:'7f7f60607e7e606060',G:'3e7f63606f63637f3e',H:'636363637f7f636363',I:'7e7e18181818187e7e',J:'1f1f06060606667e3c',K:'63676e7c787c6e6763',L:'606060606060607f7f',M:'63777f7f6b63636363',N:'6373737b6b6f676763',O:'3e7f63636363637f3e',P:'7e7f63637f7e606060',Q:'3e7f636363636f7e3b',R:'7e7f63637e7c6e6763',S:'3f7f60603e03037f7e',T:'7f7f18181818181818',U:'636363636363637f3e',V:'636363636336361c08',W:'636363636b7f7f7763',X:'6363361c1c1c366363',Y:'636336361c18181818',Z:'7f7f03060c18307f7f',
'$':'083f687e3e0b0b7e08',0:'3e7f63636363637f3e',1:'0c1c3c0c0c0c0c3f3f',2:'7e7f03031e3c607f7f',3:'7e7f031e1e03037f7e',4:'070f1b33637f7f0303',5:'7f7f60607e03037f7e',6:'3e7f60607e63637f3e',7:'7f7f0306060c0c1818',8:'3e7f63633e63637f3e',9:'3e7f63633f03037f3e','!':'181818181818001818','-':'0000007e7e00000000','/':'030306060c18303060',':':'001818000018180000','.':'000000000000001818','+':'0008087f7f08080000','%':'6063060c1830600303','?':'3e7f63061c18001818'
};
let fontCache=new Map;
function word(g,s,x,y,w,h,c=cream,sk=.19,drop=0,align=.5,spacing=1.3){
 s=String(s);let key=[s,c,spacing].join('_'),tile=fontCache.get(key);
 if(!tile){let width=R((s.length*(7+spacing)-spacing)*10);const [t,a]=surface(width,90);a.fillStyle=c;
 for(let i=0;i<s.length;i++){let chr=A[s[i]];if(!chr)continue;for(let r=0;r<9;r++){
 let m=parseInt(chr.slice(r*2,r*2+2),16);
 for(let j=0;j<7;j++)if(m&(64>>j))a.fillRect(R(i*(7+spacing)*10)+10*j,r*10,10,10)}}
 tile=t;if(fontCache.size<300)fontCache.set(key,tile)}
 g.save();g.translate(R(x-w*align+h*sk*.5),R(y));g.transform(1,0,-sk,1,0,0);if(drop)word(g,s,0,drop,w,h,ink,0,0,0,spacing);
 g.drawImage(tile,0,0,w,h);g.restore()
}
export {R,PI,min,max,abs,pow,sqrt,exp,sin,cos,clamp,smooth,rng,b,p,line,grad,glow,clip,panel,word,ink,cream,gold,names,palette,bright,shadow,surface}
