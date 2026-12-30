// Tiny Staff ep01 "Fridge Party" - deterministic: draw(t) paints the frame at t seconds.
const DUR=32, PARTY=[[0,4],[6.5,8.5],[11,13],[17,21],[27,29]], OPEN=[[4,6],[8.5,10.7],[13,22.4],[29,31.1]];
// who sings when; f = pitch (Hz)
const NOTES=[];
const bar=(t,a,b,c)=>{NOTES.push({t,d:.26,who:'egg',f:a,v:'o'},{t:t+.5,d:.26,who:'cheese',f:b,v:'o'},{t:t+1,d:.8,who:'pickle',f:c,v:'a'})};
[[0,330,392,262],[2,349,440,294],[6.5,330,392,262],[11,349,440,294],[17,330,392,262],[19,392,494,330]].forEach(x=>bar(...x));
NOTES.push({t:15,d:.3,who:'kevin',f:110,v:'o'},{t:15.5,d:.3,who:'kevin',f:131,v:'o'},{t:16,d:.75,who:'pickle',f:262,v:'a'},
 {t:17,d:.26,who:'kevin',f:110,v:'o'},{t:17.5,d:.26,who:'kevin',f:131,v:'o'},{t:18,d:.8,who:'kevin',f:87,v:'a'},
 {t:19,d:.26,who:'kevin',f:131,v:'o'},{t:19.5,d:.26,who:'kevin',f:165,v:'o'},{t:20,d:.8,who:'kevin',f:110,v:'a'},
 {t:5.1,d:.6,who:'kevin',f:98,v:'m'},{t:9.7,d:.6,who:'kevin',f:104,v:'m'},{t:21.75,d:.6,who:'pickle',f:440,v:'a',scream:1},
 {t:24,d:.26,who:'egg',f:330,v:'o'},{t:24.5,d:.26,who:'cheese',f:392,v:'o'},{t:25.7,d:.4,who:'tomato',f:700,v:'a'},
 {t:27,d:.26,who:'egg',f:330,v:'o'},{t:27.5,d:.26,who:'cheese',f:392,v:'o'},{t:28,d:.85,who:'tomato',f:523,v:'a'},{t:30.3,d:.6,who:'kevin',f:104,v:'m'});
for(const [i,w] of ['egg','cheese','gus','tomato'].entries())NOTES.push({t:26.25+i*.03,d:.65,who:w,f:[392,494,330,660][i],v:'a'});
const C=document.getElementById('c'),g=C.getContext('2d'),W=1080,H=1920,TAU=Math.PI*2,K='#15131c';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const back=x=>{x=cl(x);const c=2.2;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
const inR=(R,t)=>R.find(([a,b])=>t>=a&&t<b);
const door=t=>Math.max(...OPEN.map(([a,b])=>t<a?0:t<b?back((t-a)/.22):1-sm((t-b)/.3)));
const sing=(who,t)=>{let m=0;for(const n of NOTES)if(n.who===who&&t>=n.t-.04&&t<n.t+n.d+.1)m=Math.max(m,(n.v==='m'?.14:1)*cl((t-n.t+.04)/.07)*cl((n.t+n.d+.1-t)/.1));return m};
function P(fill,lw=10){if(fill){g.fillStyle=fill;g.fill()}if(lw){g.strokeStyle=K;g.lineWidth=lw;g.lineJoin=g.lineCap='round';g.stroke()}}
const E=(x,y,rx,ry=rx,f,lw,r=0)=>{g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),r,0,TAU);P(f,lw)};
const RR=(x,y,w,h,r,f,lw)=>{g.beginPath();g.roundRect(x,y,w,h,r);P(f,lw)};
const L=(pts,w,c)=>{g.beginPath();g.moveTo(...pts[0]);if(pts.length===3)g.quadraticCurveTo(...pts[1],...pts[2]);else pts.slice(1).forEach(p=>g.lineTo(...p));g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;g.stroke()};
const limb=(pts,w,c)=>{L(pts,w+16,K);L(pts,w,c)};
function eyes(x,y,r,gap,o){for(const s of[-1,1]){const ex=x+s*gap,ey=y+(s>0?-r*.12:0);
  if(o.shut){g.beginPath();g.arc(ex,ey,r*.75,Math.PI*1.1,Math.PI*1.9);P(null,9);continue}
  E(ex,ey,r,r*(o.wide?1.12:1),'#fff',8);E(ex+o.look[0]*r*.5,ey+o.look[1]*r*.5,r*(o.wide?.24:.36),undefined,K,0);
  if(o.brow!=null)L([[ex-r*.8,ey-r*1.45-s*o.brow*r],[ex+r*.8,ey-r*1.45+s*o.brow*r]],11,K)}}
function mouth(x,y,w,m,frozen){if(m>.05){E(x,y+m*w*.4,w*(.55+.2*m),w*(.15+.75*m),'#6b1020',8);g.save();g.beginPath();g.ellipse(x,y+m*w*.4,w*.6,w*(.1+.7*m),0,0,TAU);g.clip();E(x,y+m*w*1.05,w*.5,w*.4,'#ff6f7d',0);g.restore()}
  else if(frozen){g.beginPath();g.moveTo(x-w*.6,y);for(let i=1;i<=4;i++)g.lineTo(x-w*.6+i*w*.3,y+(i%2?-7:7));P(null,8)}
  else{g.beginPath();g.arc(x,y-w*.35,w*.6,.5,Math.PI-.5);P(null,8)}}
const COL={egg:'#fff3df',cheese:'#ffc531',pickle:'#6cc04a',tomato:'#f0483e',milk:'#f7fbff',broc:'#3f9e46'};
const ARM={egg:'#f2dcbc',cheese:'#eeac14',pickle:'#4fa132',tomato:'#cf3028',milk:'#dbe8f5',broc:'#8fcc6a'};
const DIM={egg:[215,105],cheese:[205,125],pickle:[370,85],tomato:[165,100],milk:[390,95],broc:[190,95]};
function food(k,x,y,s,o){const[h,hw]=DIM[k],m=o.m;g.save();g.translate(x+o.dx,y);
  E(0,6,hw*1.05*s*(1+o.jump/400),16*s,'rgba(10,8,30,.28)',0);g.translate(0,-o.jump);g.rotate(o.lean);g.scale(s*(1-o.sq*.5),s*(1+o.sq));
  for(const d of[-1,1]){limb([[d*hw*.4,-24],[d*hw*.4,-2]],10,ARM[k]);
    const sx=d*hw*.88,sy=-h*.42,a=o.arm;limb([[sx,sy],[sx+d*62,sy+mix(30,-10,a)+(d*o.wave>0?-20:20)*a],[sx+d*mix(30,70,a),sy+mix(75,-100,a)+d*o.wave*32*a]],16,ARM[k])}
  g.translate(0,-16);g.beginPath();
  if(k==='egg')g.ellipse(0,-h/2,hw,h/2,0,0,TAU),P(COL[k]),E(-42,-h*.75,17,26,'rgba(255,255,255,.95)',0,.5);
  if(k==='tomato'){g.ellipse(0,-h*.46,hw,h*.48,0,0,TAU);P(COL[k]);E(-55,-h*.68,14,20,'rgba(255,255,255,.7)',0,.6);g.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU,r=i%2?16:50;g.lineTo(Math.cos(a)*r,-h*.93+Math.sin(a)*r*.4)}g.closePath();P('#3e9a3c',7)}
  if(k==='pickle'){g.roundRect(-hw,-h,hw*2,h,hw);P(COL[k]);g.save();g.beginPath();g.roundRect(-hw+5,-h+5,hw*2-10,h-10,hw);g.clip();g.fillStyle='#4fa132';g.fillRect(hw*.55,-h,hw,h);g.restore();for(const[a,b]of[[-48,-60],[8,-95],[-30,-125],[40,-50],[-40,-318],[30,-330]])E(a,b,9,11,'#a8e07f',5)}
  if(k==='cheese'){g.moveTo(-hw,0);g.lineTo(-hw,-h*.72);g.lineTo(hw*.75,-h);g.quadraticCurveTo(hw,-h,hw,-h*.8);g.lineTo(hw,0);g.closePath();P(COL[k]);for(const[a,b,r]of[[-88,-34,17],[85,-150,17],[78,-32,24]])E(a,b,r,r*.85,'#d99a0b',7)}
  if(k==='milk'){g.moveTo(-hw,0);g.lineTo(-hw,-h*.72);g.lineTo(-hw*.7,-h*.9);g.lineTo(hw*.7,-h*.9);g.lineTo(hw,-h*.72);g.lineTo(hw,0);g.closePath();P(COL[k]);RR(-hw*.75,-h,hw*1.5,h*.12,8,'#3f8ee8');g.fillStyle='#3f8ee8';g.fillRect(-hw+5,-95,hw*2-10,62);g.fillStyle='#fff';g.font='900 46px Inter';g.textAlign='center';g.fillText('MILK',0,-47)}
  if(k==='broc'){RR(-38,-h*.6,76,h*.6,20,'#a5d97f');for(const[a,b,r]of[[-62,-118,50],[62,-118,50],[0,-155,62],[-30,-105,45],[32,-105,45]])E(a,b,r,r,COL[k],9);for(const[a,b,r]of[[-55,-115,44],[55,-115,44],[0,-145,56],[0,-105,50]])E(a,b,r,r,COL[k],0)}
  const ey={egg:-.58,tomato:-.56,pickle:-.74,cheese:-.52,milk:-.6,broc:-.62}[k]*h,r={pickle:37,milk:33,broc:30}[k]||38;
  eyes(0,ey,r,r*1.02,o);mouth(0,ey+r*1.75,r*(k==='pickle'?1.25:1),m,o.frozen);
  if(o.sweat)for(const[a,b]of[[-hw*.8,.0],[hw*.75,.45]]){const q=(o.t*.9+b)%1;g.save();g.translate(a,ey-40+q*110);g.beginPath();g.moveTo(0,-24);g.quadraticCurveTo(22,10,0,14);g.quadraticCurveTo(-22,10,0,-24);P('#7fd4ff',6);g.restore()}
  g.restore()}
function gus(x,y,o){// the light-switch guy: bulb on his cap mirrors the fridge light
  g.save();g.translate(x,y);E(0,6,85,15,'rgba(10,8,30,.28)',0);g.translate(0,-o.jump);g.rotate(o.lean);g.scale(1-o.sq*.5,1+o.sq);
  for(const d of[-1,1])limb([[d*30,-50],[d*34,-6]],18,'#2c4a8f');
  limb([[60,-115],[118,mix(-70,-150,o.arm)],[mix(85,122,o.arm),mix(-45,-225,o.arm)]],17,'#ffb27d');
  g.beginPath();g.roundRect(-76,-265,152,232,72);P('#ffb27d');g.save();g.beginPath();g.roundRect(-71,-260,142,222,68);g.clip();g.fillStyle='#345ab0';g.fillRect(-80,-118,160,100);g.restore();
  L([[-72,-118],[72,-118]],8,K);RR(12,-98,44,28,6,'#fff',5);g.fillStyle=K;g.font='900 18px Inter';g.textAlign='center';g.fillText('GUS',34,-78);
  RR(-84,-262,168,34,16,'#345ab0');g.beginPath();g.arc(0,-258,66,Math.PI,0);g.closePath();P('#345ab0');E(0,-346,27,30,o.lit?'#ffe95c':'#767c94',8);RR(-16,-326,32,16,5,'#b9bfd0',6);
  eyes(0,-192,31,33,o);mouth(0,-142,30,o.m,o.frozen);
  limb([[-60,-115],[-92,-95],o.hand],17,'#ffb27d');g.restore()}
function kevin(t,o){g.save();g.translate(540+o.x,o.y);g.rotate(o.rot);
  g.beginPath();g.moveTo(-430,620);g.quadraticCurveTo(-400,300,-150,280);g.lineTo(150,280);g.quadraticCurveTo(400,300,430,620);P('#8d5bd1',12);
  g.beginPath();g.moveTo(-90,270);g.lineTo(0,420);g.lineTo(90,270);P('#f6b98f',11);
  for(const d of[-1,1])E(d*262,20,44,62,'#f0a77b',11);
  const ch=o.chew!=null,cs=ch?Math.sin(o.chew*Math.PI):0,jaw=ch?Math.abs(Math.cos(o.chew*Math.PI)):0,ck=d=>[d*(208+d*cs*14),112+jaw*14,(92+d*cs*24)*o.full,(84+d*cs*18)*o.full];
  if(ch)for(const d of[-1,1])E(...ck(d),'#f8c19a',12);
  g.beginPath();g.roundRect(-255,-240,510,560+jaw*34,190);P('#f8c19a',12);
  if(ch)for(const d of[-1,1]){const[a,b,c,e]=ck(d);E(a,b,c-5,e-5,'#f8c19a',0);E(a+d*18,b-6,c*.45,e*.36,'rgba(255,110,110,.35)',0)}g.fillStyle='rgba(120,80,90,.22)';g.beginPath();g.roundRect(-205,175,410,132,110);g.fill();
  g.beginPath();g.moveTo(-262,-60);for(const[a,b,c,d]of[[-330,-190,-215,-215],[-240,-350,-110,-290],[-60,-400,30,-300],[130,-390,160,-275],[300,-300,235,-195],[320,-130,262,-60]])g.quadraticCurveTo(a,b,c,d);g.quadraticCurveTo(170,-175,0,-165);g.quadraticCurveTo(-170,-175,-262,-60);P('#5a3a2b',12);
  for(const d of[-1,1]){const x=d*98,y=-20;E(x,y,74,74*(o.squint&&d>0?1:1),'#fff',10);E(x+o.look[0]*34,y+o.look[1]*34,25,25,K,0);
    g.save();g.beginPath();g.ellipse(x,y,70,70,0,0,TAU);g.clip();g.fillStyle='#e39d74';const l=o.lid*(o.squint&&d<0?1.5:1);g.fillRect(x-80,y-80,160,150*cl(l));if(l>.02){g.fillStyle=K;g.fillRect(x-80,y-80+150*cl(l),160,9)}g.restore();
    L([[x-60,y-112+d*o.brow],[x+60,y-112-d*o.brow]],24,'#5a3a2b')}
  g.beginPath();g.moveTo(-12,45);g.quadraticCurveTo(50,95,-6,100);P('#f0a77b',10);
  if(ch){const mx=cs*34,my=182+jaw*30; // closed lips grinding side to side
    g.beginPath();g.moveTo(mx-58,my+cs*10);g.quadraticCurveTo(mx-22,my-20,mx,my);g.quadraticCurveTo(mx+22,my+20,mx+58,my-cs*10);P(null,12);
    L([[mx-74,my-14+cs*10],[mx-64,my+16+cs*10]],8,K);L([[mx+74,my-16-cs*10],[mx+64,my+14-cs*10]],8,K);
    for(let i=0;i<7;i++){const u=(o.chew*.55+i*.37)%1;g.save();g.translate(mx+((i*3)%7-3)*17*(1+u*1.6),my+16+u*u*190-u*36);g.rotate(u*7+i);RR(-9,-7,18,14,4,i%2?'#6cc04a':'#a8e07f',5);g.restore()}}
  else if(o.m>.05){E(0,185,55+30*o.m,14+62*o.m,'#6b1020',10);E(0,185+42*o.m,40,22*o.m,'#ff6f7d',0)}else{g.beginPath();if(o.smile)g.arc(0,130,85,.45,Math.PI-.45);else{g.moveTo(-55,188);g.lineTo(55,182)}P(null,11)}
  g.restore()}
const PAL=['#ff2f8e','#23d5ff','#ffd21f','#7dff4a','#b45cff','#ff7a1f'];
function draw(t){
  const p=inR(PARTY,t),d=door(t),beat=t*2,bf=beat%1,bi=Math.floor(beat),pulse=p?Math.exp(-bf*5):0;
  const caught=t>=13&&t<17,after=t>=22.7&&t<26.2,cheer=t>=26.2&&t<27,dance=p||cheer;
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);
  // camera: quick push-ins, cut on beat
  let kOpt=null,z=1+pulse*.022,cx=540,cy=960;
  if(t>=2&&t<4){z=1.42+pulse*.03;cx=620;cy=960}
  if(t>=7.5&&t<8.5){z=1.6+pulse*.03;cx=590;cy=1000}
  if(t>=9.3&&t<10.6){const q=sm((t-9.3)/.25);z=mix(1,1.3,q);cx=mix(540,470,q);cy=mix(960,800,q)}
  if(t>=13.7&&t<15){z=1+.12*sm((t-13.7)/1.3);cy=850}
  if(t>=25&&t<26.2){z=1.12+.1*sm((t-25)/1);cx=600;cy=1080}
  if(t>=30&&t<31.1){const q=sm((t-30)/.3);z=mix(1,1.28,q);cx=mix(540,600,q);cy=mix(960,820,q)}
  const sh=t>=23&&t<23.35?(1-(t-23)/.35)*22:cheer?5:(d>0&&d<.98&&t<14?8:0);
  cx=cl(cx,W/2/z,W-W/2/z);cy=cl(cy,H/2/z,H-H/2/z);
  g.translate(W/2+Math.sin(t*90)*sh,H/2+Math.cos(t*77)*sh);g.scale(z*(sh?1.03:1),z*(sh?1.03:1));g.translate(-cx,-cy);
  // interior
  let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#e4f4fb');gr.addColorStop(1,'#a9cfe4');g.fillStyle=gr;g.fillRect(0,0,W,H);
  RR(48,130,984,1010,46,'#bfe0ef',12);
  g.save();g.beginPath();g.roundRect(60,142,960,992,38);g.clip();
  if(d>.01){gr=g.createLinearGradient(0,140,0,1130);gr.addColorStop(0,'#243266');gr.addColorStop(1,'#4b4a8c');g.fillStyle=gr;g.fillRect(60,142,960,992);
    RR(690,190,250,270,10,'#101a42',12);E(850,280,48,48,'#fff2b8',0);E(832,268,44,44,'#101a42',0);L([[815,190],[815,460]],10,K);
    RR(60,690,960,30,0,'#7a5a86',8);
    let o={x:0,y:560,rot:0,look:[0,.2],lid:.42,brow:-6,m:sing('kevin',t),smile:0};
    if(t<6.4){const u=t-4;o.x=-18+Math.sin(u*2)*14;o.look=[u<.6?0:u<1.05?-.9:u<1.6?.9:0,.45]}
    else if(t<11){const u=t-8.5;o.look=u<.7?[.7,.5]:[-.42,.95];o.lid=u<.7?.4:.5;o.squint=u>=.7;o.brow=u<.7?-6:16;o.y=560+sm((u-.7)/.4)*55;o.x=-50*sm((u-.7)/.4)}
    else if(t<15){const u=t-13;o.lid=(u>1.1&&u<1.25)||(u>1.45&&u<1.6)?1:.05;o.look=[u<.5?0:Math.sin(u*3)*.5,.6];o.brow=0}
    else if(t<17){o.lid=.25;o.look=[0,.7];o.smile=1;o.rot=Math.sin((t-15)*TAU)*.05;o.y=560-Math.abs(Math.sin((t-15)*TAU))*22}
    else if(t<21){o.lid=.05;o.smile=1;o.look=[Math.sin(beat*Math.PI/2),0];o.rot=Math.sin(beat*Math.PI)*.13;o.x=Math.sin(beat*Math.PI)*60;o.y=570-Math.abs(Math.sin(beat*Math.PI))*70;o.brow=-14}
    else if(t>=29){const u=t-29;o.lid=u>1.2?.45:.15;o.look=[.25,u<.5?.2:.95];o.brow=u>1.2?16:-6;o.squint=u>1.2;o.smile=1;if(t<30.2){o.chew=(t-29.1)/.285;o.full=1-.55*sm((t-30)/.2);o.y=560+Math.abs(Math.cos(o.chew*Math.PI))*9;o.lid=.3}}
    else{o.lid=.2;o.look=[.25,.95];o.brow=t<21.5?-14:14;o.smile=t>21.4}
    kOpt=o;if(!p)kevin(t,o);
    if(t>=29){const x=940,y=625+Math.sin(t*5)*8; // what is left of Pickle
      limb([[1010,1060],[1000,820],[x+20,y+70]],96,'#8d5bd1');
      g.save();g.translate(x,y);g.rotate(.12);g.beginPath();g.moveTo(-80,-110);for(const[a,b,c,e]of[[-62,-62,-34,-104],[-12,-52,14,-112],[38,-60,80,-118]])g.quadraticCurveTo(a,b,c,e);g.lineTo(80,90);g.quadraticCurveTo(80,165,0,165);g.quadraticCurveTo(-80,165,-80,90);g.closePath();P('#6cc04a',11);
      g.beginPath();g.moveTo(-72,-100);for(const[a,b,c,e]of[[-62,-56,-34,-94],[-12,-42,14,-100],[38,-50,73,-106]])g.quadraticCurveTo(a,b,c,e);g.strokeStyle='#d6f2b4';g.lineWidth=16;g.stroke();
      for(const[a,b]of[[-45,-30],[35,-20],[-10,140]])E(a,b,9,11,'#a8e07f',5);g.restore();
      E(x+48,y+58,64,70,'#f8c19a',11);for(let i=0;i<4;i++)limb([[x+36,y+8+i*32],[x-88,y+12+i*32]],27,'#f8c19a')}}
  if(d<.985){const w=960*(1-d),pin=d*70;g.save();g.beginPath();g.moveTo(60,142);g.lineTo(60+w,142+pin);g.lineTo(60+w,1134-pin);g.lineTo(60,1134);g.closePath();P('#d6ecf6',12);g.clip();g.translate(60,0);g.scale(1-d,1);
    for(const y of[430,760]){for(const[x,c,h,bw]of[[150,'#d8342c',190,86],[300,'#f3c623',165,80],[470,'#7a4a2a',200,92],[640,'#57a84a',150,86],[790,'#e87fb0',180,84]]){const cc=y>500?[...'x'].concat(['#8fb8e8','#c65b2e','#f0ead2','#8e4fb8','#3d9e8f'])[1+Math.floor(x/170)]:c;RR(x-22,y-h-44,44,50,8,'#fff',8);RR(x-bw/2,y-h,bw,h,20,cc,9)}RR(40,y-58,880,72,14,'#f4fbff',10)}g.restore()}
  g.restore();
  // shelves
  const col=PAL[bi%6],col2=PAL[(bi+2)%6];
  RR(-20,1180,1120,58,10,'#f4fbff',12);RR(-20,1596,1120,60,10,'#f4fbff',12);
  // lighting on background only, so the cast always pops
  const lightOn=d>.05&&!p;
  if(dance){g.globalCompositeOperation='multiply';gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,t%1<.5?col:'#5a3ad0');gr.addColorStop(1,col2);g.fillStyle='#5b4fa8';g.fillRect(-50,-50,1200,2050);g.globalAlpha=.75;g.fillStyle=gr;g.fillRect(-50,-50,1200,2050);g.globalAlpha=1;
    g.globalCompositeOperation='screen';for(let i=0;i<5;i++){const a=Math.PI/2+Math.sin(t*2.2+i*1.7)*.75;g.beginPath();g.moveTo(540,60);g.lineTo(540+Math.cos(a-.09)*2200,60+Math.sin(a-.09)*2200);g.lineTo(540+Math.cos(a+.09)*2200,60+Math.sin(a+.09)*2200);g.closePath();g.globalAlpha=.32;g.fillStyle=PAL[(bi+i)%6];g.fill()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  else if(!lightOn){g.globalCompositeOperation='multiply';g.fillStyle='#5a69a8';g.fillRect(-50,-50,1200,2050);g.globalCompositeOperation='source-over'}
  if(p&&kOpt){g.save();g.beginPath();g.roundRect(66,148,948,980,34);g.clip();kevin(t,kOpt);g.restore()}
  // ceiling light
  L([[540,-10],[540,40]],16,K);if(lightOn||dance){gr=g.createRadialGradient(540,80,20,540,80,330);gr.addColorStop(0,dance?col:'#fffbe0');gr.addColorStop(1,'rgba(255,255,255,0)');g.globalAlpha=.8;g.fillStyle=gr;g.fillRect(200,-50,700,500);g.globalAlpha=1}
  E(540,82,46,46,lightOn?'#fff6b0':dance?col:'#7d86a8',11);
  // cast state
  const froze=!dance;
  const st=(k,i)=>{const o={t,m:sing(k,t),dx:0,jump:0,lean:0,sq:0,arm:0,wave:0,look:[0,0],frozen:froze,wide:froze};
    let q=dance?beat+i*.12:null; if(caught&&t<16)q=26-.42+i*.12; // pose they got caught in
    if(q!=null){const s=Math.sin(q*Math.PI);o.lean=s*.13;o.jump=Math.abs(s)*(t>=11?62:34);o.arm=1;o.wave=Math.cos(q*Math.PI);o.sq=(Math.abs(s)-.5)*.13;o.look=[s*.6,-.1]}
    o.sq+=o.m*.16;
    if(d>.05&&!dance)o.look=[(540-[0,430,640,850][i%4])/600,-.85];
    if(t>=4&&t<4.25||t>=8.5&&t<8.7)o.sq=-.14*Math.sin((t%.25)/.25*Math.PI);
    if(k==='egg'&&t>=8.5&&t<11){const u=t-8.5;o.lean=Math.sin(u*9)*.22*Math.exp(-u*.45);o.sweat=1;o.look=u>.8?[Math.sin(u*3)*.8,-.6]:[0,-.9]}
    if(caught){if(t<15)o.sweat=k==='egg'||k==='tomato';else if(t<16){o.look=[i%2?.9:-.9,0]}else if(k!=='pickle')o.look=[k==='egg'?.9:-.9,-.2]}
    if(t>=21&&t<22.7){o.look=k==='pickle'?[0,-.9]:[(640-[230,430,640,850][i%4])/220,-.7];if(k==='pickle')o.arm=t>21.7?1:0,o.wave=Math.sin(t*40)}
    if(after){const n=i>=4;o.look=t<23.5?[0,-.9]:t<25.05?(t>24&&t<25?[0,.1]:[0,0]):[n?0:(640-[230,430,640,850][i])/220,n?-.9:.05];if(t>25.65&&!(k==='tomato'))o.look=[0,.9]; if(k==='egg'&&t>25)o.look=[t>25.65?.4:1,t>25.65?.9:0]}
    if(t>=29){if(k==='tomato'){o.sweat=1;o.look=t<31.1?[-.2,-.95]:[0,0];o.lean=Math.sin(t*30)*.025}else if(t>30)o.look=[i>=4?0:(640-[230,430,640,850][i])/220,i>=4?-.9:.1]}
    if(cheer)o.m=Math.max(o.m,.7);if(p&&!o.m)o.frozen=false;return o};
  food('milk',985,1150,.92,{...st('milk',3),m:p?.5*pulse:cheer?.7:0});
  food('egg',415,1180,1,st('egg',1));food('cheese',860,1184,1,st('cheese',3));
  let px=640,py=1180,rise=0;
  // hand
  const hin=t>=21.2&&t<22.4;let hx=0,hy=0;
  if(hin){const a=sm((t-21.2)/.45),b=sm((t-21.85)/.5);hx=mix(1000,640,a)+b*60;hy=mix(560,1040,a)-b*1500;rise=b*1500;px+=b*60;limb([[930+b*0,mix(900,840,a)-b*1300],[hx+190,hy-60],[hx+60,hy]],96,'#8d5bd1')}
  if(t<22.4)food('pickle',px,py-rise,1,{...st('pickle',2)});
  if(hin){E(hx+52,hy+6,66,72,'#f8c19a',11);if(t>=21.6)for(let i=0;i<4;i++)limb([[hx+40,hy-48+i*34],[hx-92,hy-46+i*34]],27,'#f8c19a');else for(let i=0;i<4;i++)limb([[hx+20,hy-42+i*28],[hx-80,hy-84+i*56]],27,'#f8c19a')}
  // Gus + lever
  RR(18,965,74,150,14,'#8c97b5',11);const up=p?bf<.5:lightOn||cheer;const la=up?-.55:.55,lx=55+Math.cos(la)*82,ly=1040+Math.sin(la)*82;limb([[55,1040],[lx,ly]],14,'#cfd6e6');E(lx,ly,21,21,'#ff3d3d',9);
  {const o=st('gus',0);o.jump*=.35;o.lit=up;const gx=205,gy=1182;o.hand=[lx-gx,ly-gy+o.jump];gus(gx,gy,o)}
  // backing singers, lower shelf
  ['tomato','broc','tomato','broc','tomato'].forEach((k,i)=>{const x=130+i*205,o=st(k,i+4);if(p){o.m=(bi%4>=2)?.55:0}
    if(after||t>21){o.m=i===2?sing('tomato',t):cheer?.7:p?.5*pulse:0;if(t>25.65&&t<26.2)o.look=i===2?[0,-.8]:[i<2?.9:-.9,0]}
    else if(!p)o.m=0;
    if(i===2&&t>25.55&&t<26.2)o.jump=30*Math.sin(cl((t-25.6)/.5)*Math.PI);let X=x,Y=1598,Z=.86;if(i===2&&t>=26.2){const q=sm((t-26.3)/.55);X=mix(x,640,q);Y=mix(1598,1180,q)-Math.sin(q*Math.PI)*190;Z=mix(.86,1.18,q)}food(k,X,Y,Z,o)});
  // empty spot marker
  if(t>=23.3&&t<26.2){g.setLineDash([26,24]);g.globalAlpha=.8;g.beginPath();g.roundRect(555,795,170,370,85);g.strokeStyle='#fff';g.lineWidth=9;g.stroke();g.setLineDash([]);g.globalAlpha=1}
  if(t>=26.2&&t<29)for(let i=0;i<60;i++){const r=n=>{const v=Math.sin(i*127.1+n*311.7)*43758.5;return v-Math.floor(v)},u=t-26.2;g.save();g.translate(r(1)*W,1250-r(2)*900*sm(u*2.2)+u*u*400);g.rotate(u*9*r(3));g.fillStyle=PAL[i%6];g.fillRect(-12,-8,24,16);g.restore()}
  // overlay text
  g.setTransform(1,0,0,1,0,0);
  const txt=(s,x,y,sz,c,r=0,a=1)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(a,a);g.font=`900 ${sz}px Inter`;g.textAlign='center';g.lineJoin='round';g.strokeStyle=K;g.lineWidth=sz*.26;g.strokeText(s,0,0);g.fillStyle=c;g.fillText(s,0,0);g.restore()};
  if(t<4){txt('when you close',540,250,86,'#fff');txt('the fridge',540,352,100,'#ffe03a')}
  const pop=(a,b)=>t>=a&&t<b?back((t-a)/.15):0;let q;
  if(q=pop(5.1,5.95))txt('hmm.',800,330,96,'#fff',.08,q);
  if(q=pop(9.7,10.5))txt('hmmmm...',760,300,92,'#fff',.08,q);
  if(q=pop(23,23.7))txt('CRUNCH',540,620,190,'#ffe03a',-.1,q);
  if(q=pop(29.15,29.6))txt('nom',255,420,92,'#a8f07a',-.16,q);
  if(q=pop(29.65,30.15))txt('nom',215,560,92,'#a8f07a',-.08,q);
  if(q=pop(30.3,31))txt('hmmmm...',760,300,92,'#fff',.08,q);
  if(q=pop(25.7,26.2))txt('baa?',560,1310,84,'#fff',-.05,q);
}
window.META={DUR,PARTY,OPEN,NOTES};
