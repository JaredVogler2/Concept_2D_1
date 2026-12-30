import {R,PI,min,max,abs,pow,sqrt,exp,sin,cos,clamp,smooth,rng,b,p,line,grad,glow,clip,panel,word,ink,cream,gold,names,palette,bright,shadow,surface} from './draw.js';
const [sky,k]=surface(640,200),[town,a]=surface(3020,100),[haze,m]=surface(2010,60),[span,w]=surface(730,89);
let rand=rng(744),rr=n=>Math.floor(rand()*n);
const pick=A=>A[rr(A.length)];
b(k,grad(k,0,170,'#0066ae','#128fd4','#4fa6e2','#928ac0','#e88292','#ff9566','#ffb442'),0,0,640,175);
glow(k,232,150,168,'#ff975e',.6);glow(k,232,150,88,'#ffb82b',.9);glow(k,232,150,38,'#ffde38',1);
for(let y=-19;y<=19;y++){let v=R(sqrt(19*19-y*y));b(k,y>14?'#ffe987':'#fffbc2',232-v,149+y,2*v+1,1)}
for(let i=0;i<62;i++)b(k,'#fffbc249',180+rr(100),140+rr(23),rr(40),1);
for(let i=0;i<330;i++)b(k,'#ffe9bc30',rr(640),120+rr(44),rr(55),1);
b(k,grad(k,169,200,'#4b7ab7','#12559a','#163574'),0,169,640,35);
function cloud(sz,far){
 const colors=far?['#c57396','#e98495','#ffa17c','#ffc27d']:['#776faf','#b674ac','#ec8499','#ff9e93','#ffc298','#ffe1aa'];
 const [v,g]=surface(230,88);
 let circle=(x,y,r,c)=>{for(let j=-r;j<=r;j+=2){const q=R(sqrt(r*r-j*j));b(g,c,x-q,y+j,q*2+1,2)}};
 let lumps=[];for(let i=0;i<49;i++){let x=12+rr(202);let lim=sin((x-12)/202*PI)*(.8+.32*cos(x*.061));let y=76-lim*(8+rr(30));lumps.push([x,y,3+rr(7)+R(13*lim)])}
 for(let [x,y,r] of lumps.sort((a,b)=>a[1]-b[1])){for(let j=0;j<colors.length;j++){let f=j/(colors.length-1);circle(x+r*.3*f,y+r*(.83*f-.57),r-R(f*r*.36),colors[colors.length-1-j]);}}
 for(let i=0;i<130;i++){const v=rr(200),y=70+rr(16);b(g,pick(colors.slice(0,3)),v,y,2+rr(17),1+rr(2))}
 return v
}
const clouds=[];
for(let j=0;j<3;j++)for(let i=0;i<[12,5,4][j];i++){
 let x=[i*83+rr(30),[-115,180,510,745,900][i],[-94,548,840,1120][i]][j],s=[.18+rand()*.32,.46+rand()*.35,.92+rand()*.25][j],y=[143+rr(17),110+rr(22),65+rr(24)][j];
 clouds.push([cloud(s,j===0),x,y,s,j])
}
function tower(g,x,h,lit){
 let y=81-h;
 b(g,'#403654',x-4,y,9,h);b(g,'#ffe4ac',x-4,y,3,h);b(g,'#ffb364',x-2,y,2,h);b(g,lit?'#fbda97':'#6b5981',x,y,2,h);
 for(let d of [3,10]){b(g,'#332c5e',x-5,y+d,11,2);b(g,'#ffd396',x-5,y+d,8,1)}
 b(g,'#251b4c',x-2,y+4,4,5);b(g,'#fff6b3',x-1,y+5,2,2);
 p(g,'#182c5c',x-5,y,x,y-22,x+5,y);p(g,'#f5b683',x-5,y,x,y-22,x-1,y);
 b(g,'#5c434d',x,y-24,1,6)
}
for(let i=0;i<1100;i++){let x=rr(2010),h=rr(7)+1+3*sin(i*.35);b(m,'#9a5271',x,50-h,6,h);if(i%7==0)b(m,'#83466a',x,42-rr(5),4,10)}
for(let x=0;x<3020;x+=4){
 let z=3+rr(4)+5*(1+sin(x*.031));b(a,'#503a68',x,81-z,5,z+1);
 b(a,'#2e3260',x,83-rr(8),5,8);
 if(rand()<.3)b(a,'#efab5f',x,80-rr(6),2,1)
}
for(let start of [0,678,1200,2000,2600]){for(let x=start-10;x<start+245;x+=16+rr(10)){
 const e=14+rr(9),h=8+rr(11),y=82-h;
 b(a,pick(['#65436b','#375080','#b2686c','#354976','#e4ab85','#7f718b']),x,y,e,h);
 b(a,'#2a2651',x+e-5,y,5,h);b(a,'#342856',x-1,y-2,e+2,2);b(a,'#ef995f',x,y-3,e,1);
 p(a,'#232451',x,y-3,x+4,y-6,x+e-5,y-6,x+e,y-3);
 for(let q=0;q<h-4;q+=5)for(let j=2;j<e-4;j+=4)b(a,pick(['#ffd470','#29275b','#f8c67a','#372855']),x+j,y+q+1,2,3);
 if(rr(3)==1){b(a,'#241e40',x+3,y-9,2,6);b(a,'#ed9255',x+2,y-10,3,1)}
}}
for(let x of [61,167,755,837,1333,2050,2630])tower(a,x,23+rr(7),true);
for(let x of [566,610,998,1042,1090,1630,1669,1736,1825,2350]){
 b(a,'#303059',x,43,3,39);b(a,'#ffae83',x,43,1,34);
 line(a,'#292451',x-16,57,x+44,51,3);line(a,'#f6917d',x-16,56,x+44,50,1);
 line(a,'#352458',x-14,56,x+1,38,1);line(a,'#362753',x+1,38,x+40,52,1);
 line(a,'#352458',x+1,38,x+1,52,2);line(a,'#422759',x+23,55,x+23,79);b(a,'#ffc78c',x+1,37,2,2);
 line(a,'#272851',x+2,55,x-8,80,4);line(a,'#2b284e',x+2,55,x+14,80,4)
}
for(let i=0;i<500;i++){let x=rr(3020);b(a,pick(['#ffcf70','#ff8250','#55b4c8']),x,78+rr(5),1+rr(4),1)}
b(a,'#171c48',0,82,3020,3);
function bridge(){
 let roadway=x=>59+.000167*(x-355)**2;
 const shade='#162550';
 for(let x=0;x<710;x+=26){b(w,shade,x,roadway(x),4,86-roadway(x));b(w,'#e57e55',x,roadway(x),1,86-roadway(x))}
 for(let x of [266,447]){
 for(let dir of [-1,1])for(let j=0;j<12;j++){
 let X=x+dir*(22+(dir===1&&x===266||dir===-1&&x===447?5.95:10)*j);
 line(w,'#ffe0bb',x+dir*2,16+(11-j)*1.65,X,roadway(X),.9)}
 for(let [s,c] of [[0,'#ffd798'],[3,'#693c6c'],[6,'#111e49']]){
 p(w,c,x-3+s,10,x+1+s,10,x-10+s,61,x+2+s,85,x-4+s,85,x-17+s,60);
 p(w,c,x+s-1,10,x+2+s,10,x+15+s,61,x+5+s,85,x+s-1,85,x+9+s,61)}
 b(w,shade,x-12,81,30,6);b(w,'#ff9755',x-12,80,29,2);b(w,'#ffd870',x-3,8,11,3)
 }
 for(let i=0;i<710;i++){let y=R(roadway(i));b(w,shade,i,y-2,1,7);b(w,'#f39970',i,y-2,1,1);b(w,'#514b78',i,y+2,1,2);if(i%9===0){b(w,'#ffdd8d',i,y-3,2,2)}}
}
bridge()
const wave=Array.from({length:870},()=>[rr(640),169+rr(30),1+rr(11),rr(20),pick(['#387dc0','#3e8ac4','#2b589f','#70a4d9','#102963','#ec848e','#705d94'])]);
function vessel(g,x,y,t,s,motor=false){
 g.save();g.translate(x,y);g.scale(s,s);
 p(g,'#0b1c46',0,1,40,1,50,-5,-3,-5);b(g,'#ff8c52',0,-1,40,1);b(g,'#131c42',4,-12,3,8);
 if(motor){for(let i=0;i<6;i++){b(g,i%2?'#374469':'#a74751',i*5+12,-11,5,6);b(g,i%2?'#f49e5f':'#ffa99d',i*5+12,-11,5,1)}
 b(g,'#3e3d6a',2,-19,10,14);b(g,'#e9b894',1,-17,9,3);b(g,'#e9b894',2,-10,8,2);b(g,'#382c4d',6,-22,3,6)}
 else{b(g,'#1f1a47',22,-44,1,41);p(g,'#ffe3b0',2,-7,21,-42,21,-7);p(g,'#f49777',23,-38,44,-8,23,-7);b(g,'#233667',24,-10,15,1)}
 for(let i=0;i<6;i++){b(g,'#97beee',-i*1.7-sin(t*3+i)*3,1+i,12+sin(i*2)*5,1)}
 g.restore()
}
function camera(t){let x=max(0,t-6);return t*6+(x<1.5?33*x*x:(x-0.75)*99)}
function coast(g,t,night=0){
 t=Math.max(0,Math.min(t,29));
 const d=camera(t),o=R(d);
 g.drawImage(sky,0,0);
 for(let [img,x,y,s,j] of clouds){
 const period=[990,1080,1400][j];
 x=(((x-d*[.052,.165,.34][j]-t*(j+1)*1.4)+330+period*2)%period)-330;
 if(x>=640||x+s*230<0)continue;
 g.drawImage(img,R(x),R(y-88*s),R(s*230),R(s*88));}
 g.drawImage(haze,-R(d*.41),119);
 g.drawImage(town,-o,86);
 for(let x of [104,1010,2115,3000]){
 const u=R(x-d*1.04);if(u>640||u<-720)continue;
 g.drawImage(span,u,83);
 for(let i=0;i<19;i++){let xx=(i*114+t*24*(i%2?1:-1)+2500)%690;b(g,i%3?'#ffc071':'#ff623c',u+xx,139+.000167*(xx-355)**2,3,1)}
 }
 for(let [u,y,n,f,c] of wave){let x=(u-R(d*(1.2+(y-169)*.014))%640+640)%640;
 let gold=abs(x-232)<8+(y-167)*.81+sin(f+t*3)*19;
 b(g,gold?['#ffe686','#fffadb','#ffbb5a','#f48071'][f%4]:c,x,y,n+sin(t*5+f)*2,1)}
 for(let i=0;i<120;i++){b(g,'#ffd69c',229+sin(9.1*i+t)*i*.32,170+i%26,2+(i*7)%9,1)}
 for(let [x,s,m] of [[177,.5,0],[503,.38,0],[972,1.21,1],[1344,.78,0],[1668,.46,0],[2100,1.25,1],[2614,.68,0],[2860,.44,0]]){let q=x-o*1.24;if(q>-80&&q<665)vessel(g,R(q),R(169+10*s+sin(q/18)),t,s,m)}
 if(night)b(g,'#030d3e',0,0,640,200)
}
export {coast,camera}
