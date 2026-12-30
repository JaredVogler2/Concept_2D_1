'use strict';
// Dreamliner Derby • side elevation, drawn on a 300 x 71 pixel grid.
// All geometry, paint, and moving parts are rendered locally, with no external art.
function createCanvas(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el};
const W=300,H=71,INK='#06112d',WHITE='#fffcf8',SUN='#fff3e2';
const teams=[
  ['#052471','#0649ba','#007bf6','#00d6fd','#7cffff','#d9ffff'],
  ['#8c2b0b','#cf5203','#ff9300','#ffc400','#ffef44','#fff8bc'],
  ['#740329','#c00421','#ff1929','#ff473b','#ff9570','#fff6d2'],
  ['#340571','#6620c9','#9734ff','#d567ff','#f4b6ff','#fff9ff']
];
const cache=new Map();
const colors=new Map();
function sheet(w,h,fn){
  const can=createCanvas(w,h), c=can.getContext('2d'), buf=c.createImageData(w,h);
  const a=new Uint32Array(buf.data.buffer,buf.data.byteOffset,w*h);
  const value=col=>{
    if(colors.has(col)) return colors.get(col);
    const v=parseInt(col.substring(1),16), val=(0xff000000|((v&255)<<16)|(v&65280)|(v>>16))>>>0;
    colors.set(col,val);return val;
  }
  function rect(col,x,y,r=1,s=1){
    let v=value(col); x=Math.round(x);y=Math.round(y);
    for(let j=Math.max(0,y);j<Math.min(h,y+s);j++){
      let left=Math.max(x,0),right=Math.min(w,x+r);
      if(right>left)a.fill(v,j*w+left,j*w+right);
    }
  }
  function line(col,...p){
    for(let i=2;i<p.length;i+=2) {
      const x=p[i-2],y=p[i-1],dx=p[i]-x,dy=p[i+1]-y,n=Math.max(1,Math.abs(dx),Math.abs(dy));
      for(let j=0;j<=n;++j)rect(col,x+j*dx/n,y+j*dy/n);
    }
  }
  function oval(col,x,y,rx,ry){
    for(let j=-ry;j<=ry;j++){
      let k=Math.floor((rx+.43)*Math.sqrt(1-j*j/((ry+.25)*(ry+.25))));
      rect(col,x-k,y+j,2*k+1);
    }
  }
  function poly(col,...p){
    let ymin=h,ymax=-1; for(let i=1;i<p.length;i+=2){ymin=Math.min(ymin,p[i]);ymax=Math.max(ymax,p[i]);}
    for(let j=Math.max(0,Math.floor(ymin));j<=Math.min(h-1,Math.ceil(ymax));j++){
      const xs=[];
      for(let i=0,k=p.length-2;i<p.length;k=i,i+=2){
        const y1=p[i+1],y2=p[k+1];
        if((y1>j)!=(y2>j))xs.push(p[i]+(p[k]-p[i])*(j-y1)/(y2-y1));
      }
      xs.sort((a,b)=>a-b);
      for(let i=0;i<xs.length;i+=2)rect(col,Math.ceil(xs[i]),j,Math.floor(xs[i+1])-Math.ceil(xs[i])+1);
    }
    line(col,...p,p[0],p[1]);
  }
  fn({rect,poly,line,oval});c.putImageData(buf,0,0);return can;
}
function remember(key,make){if(!cache.has(key))cache.set(key,make());return cache.get(key);}
function body(team,bend){
  return remember('plane'+team+','+bend,()=>sheet(W,H,({rect:r,poly:p,line:l,oval:o})=>{
    const [deep,dark,base,lit,high,glint]=teams[team];
    // Port engine and its pylons in the shadow of the fuselage
    p(INK,193,48,231,45,234,57,226,62,196,61);
    p('#434575',197,49,230,49,228,59,202,60);
    p(INK,195,60,204,55,228,53,230,68,207,68,201,65);
    p('#46496f',199,60,213,57,211,65,205,64);
    p('#bdb7cb',205,55,230,54,229,67,209,67,205,66,207,65,205,63,207,62);
    p('#78799c',206,64,226,63,228,67,211,67,206,66,209,65);
    o(INK,229,58,8,10);o('#827c9e',229,58,7,9);o('#d8d2dc',230,58,6,9);
    o('#0c1334',230,58,5,8);
    // Swept tail and painted rudder
    p(INK,9,0,24,0,28,1,32,4,57,28,65,32,25,38,22,29,16,15);
    p(dark,11,1,24,1,28,2,32,5,58,30,26,35);
    p(base,12,1,23,2,33,8,54,29,46,30,27,25,23,21);
    p(lit,12,1,24,1,28,3,43,18,29,12,18,9);
    if(team===0){
      p(high,12,2,19,3,26,6,44,18,34,15,21,9);
      p(high,18,11,28,14,43,21,52,29,46,27,36,21,27,20,31,18);
      p(glint,14,2,19,3,25,6,21,5);
      p(deep,21,21,32,25,42,31,33,32,24,28);
    }else if(team===1||team===3){
      p(high,13,3,21,5,39,17,32,16,51,28,39,24,22,15,28,15);
      p(glint,13,3,21,5,29,11,22,8);
      p(deep,22,22,34,28,42,32,27,32);
    }else{
      p(high,14,2,26,6,40,17,33,15,50,27,45,26,26,14,32,16);
      p(glint,15,2,20,3,27,7,33,12,24,7);
      p(deep,22,23,35,28,43,31,28,33);
      p(lit,23,18,37,23,47,30,35,26);
    }
    l(WHITE,22,1,26,2,30,5,54,29,59,31);
    l('#96bde1',28,3,34,8,54,28,59,30);
    l(deep,20,17,24,18,31,33);
    // Widebody. Main windows sit on a single unbroken datum.
    p(INK,16,37,32,35,53,32,79,30,262,30,271,31,277,33,282,36,287,40,293,42,298,46,299,48,299,50,297,52,293,54,285,56,274,58,249,60,80,60,64,58,50,55,31,49,18,44,16,42);
    p('#9994b0',18,39,30,37,68,32,260,32,277,35,288,42,294,45,298,48,298,50,295,52,289,54,274,57,248,59,81,59,59,56,29,47,18,43);
    p('#c6bbcd',54,44,269,39,295,46,298,49,294,51,284,53,269,55,165,58,87,57);
    p('#f0dfe0',19,39,40,35,79,31,262,31,271,32,277,34,282,37,287,41,293,43,297,47,298,49,292,50,275,51,215,52,93,54,23,45);
    p(WHITE,18,39,49,34,78,31,262,31,271,32,278,35,282,37,286,41,293,43,296,46,289,47,257,45,177,48,105,46,48,43,23,41);
    p(SUN,43,37,80,32,259,32,269,33,275,35,144,34,69,35);
    // Team ribbon curls around the rear fuselage and sweeps upward to the nose
    p(deep,18,41,34,42,79,47,120,48,98,59,81,59,65,57,50,54,30,48,18,43);
    p(dark,18,40,38,41,82,46,121,48,104,55,82,57,53,54,32,48,20,44);
    p(base,20,40,46,41,80,46,119,48,101,52,77,53,55,51,31,46);
    p(lit,20,40,43,40,81,45,117,47,97,49,75,49,41,43);
    p(high,30,40,49,41,77,45,97,47,81,47);
    p('#d3c6d2',95,59,114,52,121,50,159,49,154,55,118,58);
    p(WHITE,97,58,120,47,135,47,106,54);
    p('#666184',132,57,183,48,222,48,245,49,226,54,202,59,144,59);
    p(deep,161,54,212,49,248,44,265,44,281,48,252,48,225,52,195,58,157,58);
    p(dark,179,54,218,48,246,44,261,44,281,48,258,47,238,49,214,54,192,56);
    p(base,195,51,222,47,246,44,262,44,282,48,269,47,247,46,227,50,215,51);
    p(lit,204,50,235,45,251,43,261,43,276,46,259,45,245,45,228,48,219,50,223,48);
    p(high,223,46,243,43,258,43,244,44);
    // Steeply raked flight-deck glazing on the familiar rounded nose
    p('#101735',277,36,282,37,288,41,291,42,282,42);
    p('#101735',273,36,276,36,280,42,271,42,270,40);
    p('#2d4168',273,37,275,37,277,39,271,40);
    l('#627393',279,37,282,38,286,40);
    l('#fff2f0',277,36,281,42);
    r('#e1d4d8',294,47,3);r('#e7dae3',290,45,2);
    for(let [st,en] of [[72,104],[120,157],[163,205],[220,255]]){
      for(let x=st;x<=en;x+=6){
        r('#ccd2df',x,36,3,5); r('#101e46',x,37,3,4);
        r('#3b5582',x,37,2,1);r('#1c3057',x,40,1,1);
      }
    }
    // Passenger doors, gasket, opening latch, door window
    function door(x,y){
      const col=x<70?'#acbfdb':'#a999b5';
      l(col,x,y+9,x,y+1,x+1,y,x+5,y,x+6,y+1,x+6,y+9,x+5,y+10,x+1,y+10,x,y+9);
      l('#f8ebdf',x+1,y+9,x+1,y+1,x+5,y+1);
      r('#172345',x+3,y+3,1,2);r('#d3bfc5',x+4,y+6,2);
    }
    door(62,35);door(109,34);door(209,34);door(261,34);
    // Horizontal stabilizer sits in front of the fin
    p(INK,0,33,2,32,21,34,49,41,48,43,37,44,25,42,2,36,0,35);
    p('#7a80aa',2,34,22,35,45,41,43,43,34,42,22,40);
    p('#ccc9de',2,33,20,35,45,41,34,41);
    l('#f5f7fb',2,33,19,35,45,41);
    // 787-style raked and flexing swept wing, flap fairings on its trailing edge
    const y=10+bend, mid=21+Math.round(.56*bend),inb=32+Math.round(.22*bend);
    p('#777597',116,44,156,44,187,46,188,55,141,58,122,57,131,54,148,52);
    p('#454669',115,43,169,45,178,51,162,56,145,56,137,54);
    p(INK,50,y,51,y-1,64,y+2,83,mid-2,111,inb-3,136,36,163,42,178,44,181,48,167,51,145,53,139,52,137,50,130,49,128,47,119,46,118,44,111,43,110,41,99,37+Math.round(.25*bend),98,35+Math.round(.25*bend),90,32+Math.round(.4*bend),89,30+Math.round(.4*bend),76,mid+3,75,mid+1,54,y+4);
    p('#65698e',52,y,63,y+3,83,mid-1,112,inb-2,139,38,166,44,177,46,167,49,145,52,139,50,131,47,119,44,110,40,98,34+Math.round(.3*bend),90,30+Math.round(.4*bend),76,mid,55,y+3);
    p('#9e9ab9',53,y,80,mid-2,110,inb-2,136,37,170,45,156,47,137,46,123,42,105,35+Math.round(.27*bend),80,mid+3);
    p('#d9d6e5',53,y,63,y+3,83,mid,106,inb-4,132,37,167,44,154,44,133,40,103,inb,79,mid+1);
    l(WHITE,52,y,62,y+3,84,mid,106,inb-3,134,37,162,43,170,44);
    l('#4a4e75',79,mid+1,97,inb-1,118,40,142,47,152,48);
    l('#313a66',137,50,149,49,163,48);
    l('#d5d4e2',112,42,118,43);l('#9494ad',121,45,129,46);
    l('#b9b6cb',132,48,138,49);
    // Pylon, hot-section and serrated nacelle
    p(INK,143,58,154,53,166,53,168,65,155,65,151,63,149,61,145,61);
    p('#515577',146,59,155,54,163,55,162,64,154,63,150,60);
    p('#9093b4',148,58,155,54,163,55,162,58);
    p(INK,157,53,163,50,176,47,186,46,191,47,195,52,195,64,191,69,186,70,164,70,157,68,159,66,156,64,158,62,155,60,158,58,155,56,159,55);
    p('#9494b1',158,53,166,50,183,47,189,48,190,67,185,69,164,69,159,68,162,66,158,64,161,62,157,60,161,58,157,56,161,55);
    p('#d3c4cd',158,53,168,50,184,47,187,65,177,67,160,67,163,66,158,64,162,62,158,60,162,58,158,56,162,55);
    p('#f8eae3',158,53,165,51,183,47,186,62,162,64,159,64,163,62,158,60,161,58,158,56,162,55);
    p(WHITE,159,53,169,50,183,47,185,57,167,59,159,59,162,58,158,56,163,55);
    p('#f3f0f1',166,51,177,48,185,47,180,50);
    l('#a399af',175,50,173,53,172,58,172,63,174,68);
    l(WHITE,174,56,174,60);r(dark,169,59,2,2);r(lit,169,59,2);
    r('#716f96',169,62,1,2);l('#cbcbdc',164,68,172,68);
    // Rolled intake lip, alternating warm and sky reflections
    o(INK,188,58,9,12);o('#74779d',188,58,8,11);
    o('#e7d5d5',189,58,7,11);o('#394263',189,58,6,10);o(INK,189,58,6,9);
    l(WHITE,181,53,184,49,187,48,190,48,193,50);r('#fbf2ea',195,55,1,5);
    l('#9aa0bb',183,66,186,68,189,68,192,67);
  }));
}
function fans(k){
  return remember('fans'+k,()=>sheet(54,19,({rect:r,oval:o})=>{
    for(let f=0;f<2;f++){
      const x=f?47:6,y=9;
      for(let i=0;i<9;i++){
        const angle=2*Math.PI*(i+k/10)/9;
        for(let j=f?3:2;j<(f?8:9);j++){
          let a=angle+.045*j,yy=Math.round((f?.91:1)*j*Math.sin(a));
          if(f&&yy<3)continue;
          r(f?'#263053':j<7?'#263355':'#384665',x+j*.59*Math.cos(a),y+yy);
        }
      }
    }
    o('#10132b',6,9,1,2);r('#d3e2f9',6,8,1,2);
    r('#6b7b9a',5,10,2,1);
  }));
}
function legs(k){
  return remember('legs'+k,()=>sheet(155,39,({rect:r,line:l,oval:o,poly:p})=>{
    for(let i=0;i<3;i++){
      const pt=[12,26,134][i],far=i===0,n=i===2;
      const a=(1-k/12)*Math.PI/2,x=pt+Math.round((n?-15:14)*Math.sin(a)),y=7+Math.round((far?18:n?22:21)*Math.cos(a));
      l(INK,pt,5,x,y, x+3,y,pt+3,5,pt+2,5,x+2,y);
      l(far?'#737b92':'#d1d6e6',pt+1,5,x+1,y);
      l('#2e3155',pt-5,7,x+1,y-4,x+5,y-4);
      if(!far)l('#9b9fb8',pt-6,7,x,y-4);
      for(let dx of n?[1]:[-4,6]){
        o(INK,x+dx,y,n?4:5,n?4:5);o('#2f3351',x+dx,y,3,3);
        o(far?'#777f96':'#e1ddea',x+dx,y,2,2);o('#525776',x+dx,y,1,1);
      }
    }
  }));
}
function jet(ctx,team,tipX,centerY,width,time,pitch=0,gear=0){
  if(!(width>0))return;
  if(!teams[team])team=0;
  const t=time+.331*team, angle=pitch*Math.PI/180, co=Math.cos(angle),si=Math.sin(angle);
  const s=width/W, b=Math.round(2.5*Math.sin(3.45*t)+.68*Math.sin(6.01*t));
  const k=Math.max(0,Math.min(12,Math.round(gear*12)));
  // Rotate about the grid center, accounting for the nose's vertical displacement.
  ctx.save();
  ctx.translate(tipX-s*(150*co+14*si),centerY);
  ctx.rotate(-angle);ctx.scale(s,s);ctx.translate(-150,-35.5);
  ctx.imageSmoothingEnabled=false;
  if(k)ctx.drawImage(legs(k),116,53);
  ctx.drawImage(body(team,b),0,0);
  ctx.drawImage(fans((Math.floor(59*t)%10+10)%10),183,49);
  const pulse=(t%1.22+1.22)%1.22;
  ctx.fillStyle='#17edc8';ctx.fillRect(51,10+b,2,1);
  if(pulse<.07||pulse>.145&&pulse<.20){
    ctx.fillStyle='#a5faff';ctx.fillRect(49,10+b,6,2);ctx.fillRect(51,8+b,2,6);
    ctx.fillStyle='#ffffff';ctx.fillRect(50,9+b,4,3);ctx.fillRect(0,33,2,2);
  }
  if(pulse>.64&&pulse<.745){
    ctx.fillStyle='#f53250';ctx.fillRect(151,28,4,3);
    ctx.fillStyle='#fff0dc';ctx.fillRect(152,28,2,2);
  }
  ctx.restore();
}
export {jet};
