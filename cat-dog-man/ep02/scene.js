// "Bigger Bed": every bed is bigger, and he still ends up on the floor.
const DUR=28,S=[[0,'one'],[6,'king'],[10.8,'street'],[15.9,'planet'],[21.4,'crash']];
const KICK=[3.35,3.75,4.15],BEEP=[8.0,8.45,8.9,9.35,9.8],RUN=18.4,FLING=20.7;
window.META={DUR,S,KICK,BEEP,RUN,FLING};
const seg=(t,a,b)=>sm((t-a)/(b-a)),lin=(t,a,b)=>cl((t-a)/(b-a)),TOP=1180,BASE=TOP+165;
let Z=1,CX=540,CY=960;
const full=(c1,c2)=>{g.save();g.setTransform(1,0,0,1,0,0);const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,c1);q.addColorStop(1,c2);g.fillStyle=q;g.fillRect(0,0,W,H);g.restore()};
const quilt=['#e8596a','#ffd9a0','#5a7fe0','#f7f1ff'];
const poof=(x,y,u,z=1)=>{if(u<0||u>1)return;g.save();g.filter='blur(9px)';for(let i=0;i<24;i++){const a=R(i,7)*TAU,q=.5+R(i,8)*.6;g.globalAlpha=(1-u)*.62;E(x+Math.cos(a)*(50+Math.sqrt(u)*330*q)*z,y-u*70*R(i,9)+Math.sin(a)*(24+Math.sqrt(u)*90*q)*z,(26+u*52*R(i,4)+12)*z,undefined,i%3?'#f3ead8':'#fff',0)}g.restore()};
const zzz=(x,y,t,s=1)=>{for(let i=0;i<3;i++){const u=(t*.55+i/3)%1;g.save();g.globalAlpha=Math.min(1,u*5,(1-u)*3);txt('z',x+u*90*s+Math.sin(u*7)*14,y-u*170*s,(50+u*50)*s,'#fff',.15);g.restore()}};
// ---- places
const HOLE=()=>{g.beginPath();g.moveTo(250,-400);g.lineTo(240,20);g.lineTo(310,90);g.lineTo(350,40);g.lineTo(410,130);g.lineTo(470,50);g.lineTo(540,85);g.lineTo(560,-400);g.closePath();P('#0d1030',12);for(const[a,b]of[[300,20],[380,60],[460,10],[510,40],[340,-60],[430,-90]])E(a,b,5,5,'#fff',0)};
function room(big){full('#39407f','#23264f');
  for(let i=-9;i<20;i++){g.fillStyle='rgba(255,255,255,.045)';g.fillRect(i*150,-900,72,2470);for(let j=-3;j<11;j++){g.save();g.translate(i*150+111,j*140+(i&1)*70);g.rotate(.78);g.fillStyle='rgba(160,170,255,.10)';g.fillRect(-9,-9,18,18);g.restore()}}
  const f=g.createLinearGradient(0,1540,0,2200);f.addColorStop(0,'#5a4060');f.addColorStop(1,'#94697a');g.fillStyle=f;g.fillRect(-1400,1560,4000,1200);for(let i=0;i<7;i++)L([[-1400,1600+i*i*17],[2600,1600+i*i*17]],5,'rgba(30,10,40,.4)');RR(-1400,1505,4000,60,0,'#7d83c4',10);
  RR(60,300,300,370,16,'#dfe3ff',12);{const q=g.createLinearGradient(0,320,0,650);q.addColorStop(0,'#141a4d');q.addColorStop(1,'#4657b8');RR(82,322,256,326,6,null,0);g.fillStyle=q;g.fill()}E(262,420,46,46,'#fff6cf',0);E(244,410,42,42,'#1f2660',0);for(const[a,b]of[[120,360],[160,470],[290,540],[130,600]])E(a,b,4,4,'#fff',0);L([[210,322],[210,648]],12,'#dfe3ff');L([[82,485],[338,485]],12,'#dfe3ff');
  RR(730,400,270,220,12,'#a9784c',12);RR(752,422,226,176,6,'#ffe9d2',7);E(865,520,52,48,'#c98a5a',8);E(850,505,6,6,K,0);E(882,505,6,6,K,0);E(866,524,12,9,K,0);for(const d of[-1,1])E(865+d*50,500,17,34,'#7a4a26',7);
  if(!big)HOLE();dof(3);
  g.save();g.globalCompositeOperation='screen';const q=g.createLinearGradient(200,300,760,1700);q.addColorStop(0,'rgba(150,170,255,.42)');q.addColorStop(1,'rgba(150,170,255,0)');g.fillStyle=q;g.beginPath();g.moveTo(82,322);g.lineTo(338,322);g.lineTo(1200,1800);g.lineTo(480,1800);g.closePath();g.fill();g.restore()}
const lamp=x=>{RR(x-75,1290,150,270,14,'#7a5236',11);E(x,1400,9,9,'#e9c07a',5);glow(x,1130,420,'rgba(255,200,110,.62)');L([[x,1290],[x,1190]],20,K);L([[x,1290],[x,1190]],9,'#e9c07a');g.beginPath();g.moveTo(x-42,1070);g.lineTo(x+42,1070);g.lineTo(x+76,1200);g.lineTo(x-76,1200);g.closePath();P('#ffdf8a',11)};
const pillow=(x,y,s=1)=>{g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(-150,-90);g.quadraticCurveTo(0,-120,150,-90);g.quadraticCurveTo(178,0,150,86);g.quadraticCurveTo(0,108,-150,86);g.quadraticCurveTo(-178,0,-150,-90);P('#f2f0ff',11);g.restore()};
function bedBack(a,b,pil){const w=b-a;for(const x of[a+30,b-30]){RR(x-34,TOP-330,68,740,24,'#8a5a35',12);E(x,TOP-345,44,44,'#b97b46',11)}RR(a+30,TOP-270,w-60,330,40,'#a96e3f',13);for(let x=a+120;x<b-90;x+=110)if(x>CX-1400/Z&&x<CX+1400/Z)L([[x,TOP-215],[x,TOP]],7,'rgba(60,25,10,.4)');for(const x of pil)pillow(x,TOP-40)}
// quilt over everybody; only the visible patches are drawn
function bedFront(a,b,t){const wv=x=>TOP+22+Math.sin(x*.012+1)*9+Math.sin(t*2.2)*4,lo=Math.max(a-24,CX-900/Z),hi=Math.min(b+24,CX+900/Z);if(hi<=lo)return;
  for(const x of[a+30,b-30])RR(x-34,TOP+250,68,150,14,'#8a5a35',12);
  g.beginPath();g.moveTo(lo,wv(lo));for(let x=lo;x<hi;x+=30)g.lineTo(x,wv(x));g.lineTo(hi,wv(hi));g.lineTo(hi,TOP+290);g.lineTo(lo,TOP+290);g.closePath();P('#e8596a',13);g.save();g.clip();
  const n=Math.floor((lo-a)/110)-1;for(let i=n;a+i*110<hi;i++)for(let j=0;j<3;j++){const X=a-24+i*110,Y=TOP+68+j*78,c=quilt[(((i*5+j*3+(i&j))%4)+4)%4];g.fillStyle=c;g.fillRect(X,Y,110,78);if((i+j)&1){g.fillStyle='rgba(255,255,255,.4)';E(X+55,Y+39,17,17,undefined,0);g.fill()}g.setLineDash([12,10]);g.strokeStyle='rgba(40,20,70,.4)';g.lineWidth=4;g.strokeRect(X,Y,110,78);g.setLineDash([])}
  g.beginPath();g.moveTo(lo,wv(lo)-9);for(let x=lo;x<hi;x+=30)g.lineTo(x,wv(x)-9);g.lineTo(hi,TOP+72);g.lineTo(lo,TOP+72);g.closePath();P('#f4f2ff',9);
  const q=g.createLinearGradient(0,TOP,0,TOP+290);q.addColorStop(0,'rgba(255,255,255,.18)');q.addColorStop(.5,'rgba(0,0,40,0)');q.addColorStop(1,'rgba(20,0,60,.5)');g.fillStyle=q;g.fillRect(lo,TOP,hi-lo,300);g.restore();
  g.beginPath();g.moveTo(lo,wv(lo));for(let x=lo;x<hi;x+=30)g.lineTo(x,wv(x));g.lineTo(hi,TOP+290);g.lineTo(lo,TOP+290);g.closePath();P(null,13)}
const lump=(x,y,w,h)=>{g.save();g.globalAlpha=.35;g.filter='blur(12px)';E(x-14,y-8,w,h,'#fff',0);g.globalAlpha=.25;E(x+26,y+26,w,h*.7,'#200040',0);g.restore()};
// the cat from the side: a short one reverses like a truck, a long one is a whole street
function longCat(xh,xb,y,s,t,o={}){const c='#a7aed6',r=92*s,Y=y-165*s;g.save();const step=x=>o.walk?Math.sin(t*14+x)*16*s:0;
  limb([[xb+20*s,Y-20*s],[xb+110*s,Y-120*s],[xb+(40+Math.sin(t*6)*40)*s,Y-290*s]],30*s,c);
  for(const[x,k]of[[xh+10*s,0],[xh+95*s,2],[xb-80*s,1],[xb+10*s,3]]){limb([[x,Y+40*s],[x+step(k),y-16*s]],46*s,c);E(x+step(k)-6*s,y-10*s,38*s,23*s,'#f4f4ff',10*s)}
  g.beginPath();g.roundRect(xh-r,Y-r,xb-xh+2*r,2*r,r);P(c,12);g.save();g.clip();const a=Math.max(xh-r,CX-900/Z),b=Math.min(xb+r,CX+900/Z);
  for(let x=Math.floor(a/64)*64;x<b;x+=64){L([[x,Y-r],[x+10,Y-r+44*s]],13*s,'#7f87b8')}
  for(let i=Math.floor(a/9);i*9<b;i++){const px=i*9,py=Y+(R(i%997,2)*2-1)*r*.85;L([[px,py],[px-15*s,py+4]],3,py<Y?'rgba(225,228,250,.6)':'rgba(100,108,165,.55)')}g.restore();
  if(o.lights){const on=(t-BEEP[0])%.45<.22&&t>BEEP[0]&&t<10;E(xb+r*.72,Y-34*s,22*s,22*s,on?'#ffb52e':'#8a5a20',8);if(on)glow(xb+r*.72,Y-34*s,210*s,'rgba(255,170,40,.8)')}
  cat(xh-60*s,Y+230*s,s*.95,{head:1,t,...o.f});g.restore()}
const label=(a,b,t,u0,s='SIZE')=>txt(a,540,300,b,'#ffe03a',-.04,pop(t,u0,u0+1.25));
// asleep dog: paws kick
const kick=(t,x,y,s,q)=>{limb([[x+60*s,y-110*s],[x+110*s,y-120*s],[x+(120+q*110)*s,y-125*s]],40*s,'#c9854a');E(x+(130+q*110)*s,y-125*s,36*s,31*s,'#fff4e2',10)};
const jump=(u,a,b,h)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)-Math.sin(u*Math.PI)*h];
const squash=(u,k=.2)=>u<0?0:-Math.sin(u*20)*k*Math.exp(-u*6);
// flat on the floor, staring at us
const floored=(x,y,t,u,s=.72)=>{contact(x+200,y+70,300,34);g.save();g.translate(x,y);g.rotate(Math.PI/2);g.scale(1+squash(u,.25),1);g.rotate(0);const bl=u>.75&&u<.87;const r=o=>man(0,0,s,o);r({t,rot:.0001,legs:2,look:[-.15,-.1],lid:.5,shut:bl,mk:-.2,l:[-150,-40],lh:1,r:[150,-40]});g.restore()};
const fallMan=(x,y,rot,t,s=.75)=>man(x,y,s,{t,rot:rot||.0001,legs:2,m:1,wide:1,look:[0,0],l:[-190,-330],lh:1,r:[190,-330]});
const BK=[400,1770];
const basket=(t,inn)=>{const[x,y]=BK;contact(x,y+62,250,30);E(x,y-10,232,62,'#4a3350',12);E(x,y-4,190,42,'#ffd0dc',0);if(inn)inn();
  g.beginPath();g.moveTo(x-236,y-16);g.quadraticCurveTo(x,y+66,x+236,y-16);g.quadraticCurveTo(x+240,y+82,x+165,y+88);g.lineTo(x-165,y+88);g.quadraticCurveTo(x-240,y+82,x-236,y-16);g.closePath();P('#e07a5a',13);g.save();g.clip();for(let i=-7;i<8;i++)for(let j=0;j<4;j++){g.beginPath();g.arc(x+i*36+(j%2)*18,y+16+j*22,17,Math.PI,0);g.strokeStyle='rgba(90,20,20,.35)';g.lineWidth=5;g.stroke()}g.restore();
  g.save();g.translate(x,y+62);g.rotate(0);RR(-46,-20,92,38,10,'#fff',8);g.fillStyle='#e07a5a';g.font='900 26px Inter';g.textAlign='center';g.fillText('DOG',0,9);g.restore()};
const SC={
one(t,u){room();lamp(1050);
  const L1=.32,C=1.4,D=1.72,cat0=[285,BK[1]+20],dog0=[515,BK[1]+20],cu=lin(t,C,C+.32),du=lin(t,D,D+.32);bedBack(130,950,[270,540,810]);
  let mx=540,o={t,look:[0,0],shut:1,mk:1},my=BASE;if(u<L1){my=mix(560,BASE,(u/L1)**2);o={t,look:[0,.4],mk:1.6,l:[-190,-330],lh:1,r:[190,-330],wide:1}}else o.sq=squash(u-L1);
  if(t>C+.2){o.shut=0;o.wide=1;o.mk=-.1;o.look=[-1,0]}if(t>D+.3){mx=mix(540,790,seg(t,D+.3,D+.42));o.look=[-.9,.1]}if(t>2.6)o.lid=.45,o.wide=0;if(t>2.95&&t<KICK[0])o.shut=1;
  const ks=KICK.map(a=>seg(t,a,a+.1)).reduce((a,b)=>a+b,0);if(t>KICK[0]){o.wide=1;o.lid=0;o.shut=0;o.mk=-.3;o.look=[-.6,.4]}mx+=ks*42;const F=KICK[2]+.12,TH=F+.42;
  const zz=t>2.75;if(cu>=1)cat(275,BASE,.72,{t,look:[.8,0],lid:.45,shut:zz,sq:squash(t-C-.32),tail:0});
  if(t<F)man(mx,my,.78,{...o,rot:ks*.05||0});
  if(du>=1)dog(530,BASE,.74,{t,look:[.9,0],tongue:zz?0:1,shut:zz,big:0,sq:squash(t-D-.32),tail:0});
  bedFront(130,950,t);if(zz){const q=KICK.reduce((a,b)=>Math.max(a,t>=b-.08&&t<b+.25?1-Math.abs(t-b-.04)/.2:0),0);if(t>KICK[0]-.1&&t<F+.3)kick(t,560,BASE,.78,cl(q));if(t<5.9)zzz(300,820,t,.8)}
  basket(t,()=>{if(cu<=0)cat(cat0[0],cat0[1],.5,{t,look:[.6,-1],lid:.3,tail:0});if(du<=0)dog(dog0[0],dog0[1],.5,{t,look:[.2,-1],big:1,tail:0})});
  if(cu>0&&cu<1){const[x,y]=jump(cu,cat0,[275,BASE-90],620);cat(x,y,mix(.5,.72,cu),{t,look:[0,0],lid:0,big:1,rot:.3*(1-cu)})}
  if(du>0&&du<1){const[x,y]=jump(du,dog0,[530,BASE-90],620);dog(x,y,mix(.5,.74,du),{t,flap:.8,m:.6,big:1,rot:.0001})}
  if(t>=F&&t<TH){const q=(t-F)/.42;fallMan(mix(mx,1190,q),mix(BASE-60,1640,q*q)-Math.sin(q*3)*90,q*1.4,t)}
  if(t>=TH){floored(780,1690,t,t-TH);poof(1020,1740,(t-TH)/.6)}},
king(t,u){room(1);const a=-420,b=1250;lamp(1410);bedBack(a,b,[-250,60,370,680,990]);
  const C=1.25,D=1.5,cu=lin(u,C,C+.25),du=lin(u,D,D+.25),B=u>=1.95,F=3.95,TH=4.3;let xb=mix(90,1130,lin(t,BEEP[0]-.02,9.9)),mx=540,o={t,look:[0,0],shut:u<C+.2,mk:1.2,sq:squash(u)};
  if(u>=C+.2){o.look=[-1,0];o.wide=1;o.mk=0}if(u>1.8){o.lid=.4;o.wide=0}const push=B&&xb+92*.74>mx-90;if(push){mx=xb+92*.74+90;o.gr=1;o.wide=1;o.lid=0;o.look=[-.8,.2];o.rot=.14}else if(t>BEEP[0]+.2){o.wide=1;o.lid=0;o.look=[-1,.1];o.mk=-.3}
  if(cu>=1&&!B)cat(40,BASE,.74,{t,look:[1,0],lid:.45,tail:0,sq:squash(u-C-.25)});if(du>=1)dog(-250,BASE,.74,{t,shut:u>2.3,tongue:u>2.3?0:1,tail:0,sq:squash(u-D-.25)});if(u<F)man(mx,BASE,.78,o);
  bedFront(a,b,t);if(B)longCat(Math.min(xb-190,xb-190),xb,TOP+40,.74,t,{walk:t>BEEP[0]&&u<F,lights:1,f:{look:[.9,-.1],lid:.5}});if(u>2.3)zzz(-230,820,t,1);
  if(cu>0&&cu<1){const[x,y]=jump(cu,[-700,1500],[40,BASE-90],500);cat(x,y,.74,{t,big:1,lid:0,rot:.3*(1-cu)})}if(du>0&&du<1){const[x,y]=jump(du,[-900,1500],[-250,BASE-90],500);dog(x,y,.74,{t,flap:.8,m:.6,big:1,rot:.0001})}
  if(u>=F&&u<TH){const q=(u-F)/(TH-F);fallMan(mix(1220,1370,q),mix(BASE-60,1640,q*q)-Math.sin(q*3)*90,q*1.4,t)}if(u>=TH){floored(860,1690,t,u-TH);poof(1090,1740,(u-TH)/.6)}},
street(t,u){full('#1b1d4d','#5b4a9c');g.save();g.setTransform(1,0,0,1,0,0);glow(820,330,420,'rgba(255,240,200,.5)');E(820,330,92,92,'#fff6cf',0);for(let i=0;i<70;i++)E(R(i,1)*W,R(i,2)*900,1.5+R(i,3)*3,undefined,'#fff',0);g.restore();
  const v0=CX-900/Z,v1=CX+900/Z;for(let i=Math.floor(v0/430)-1;i*430<v1;i++){const x=i*430,h=620+R(i+50,1)*330,c=['#6d5aa8','#4f6fb0','#8a5a94','#5a8a9c'][((i%4)+4)%4],y=1500-h;RR(x+8,y,410,h+60,8,c,12);g.beginPath();g.moveTo(x-18,y+8);g.lineTo(x+213,y-170);g.lineTo(x+444,y+8);g.closePath();P('#3a2f63',12);for(let j=0;j<3;j++)for(let k=0;k<2;k++){const lit=R(i*7+j+90,k+3)>.45;RR(x+62+k*180,y+70+j*170,106,106,6,lit?'#ffd76a':'#2d2a5c',9);L([[x+115+k*180,y+72+j*170],[x+115+k*180,y+174+j*170]],7,K)}}
  dof(3);g.fillStyle='#34315f';g.fillRect(v0,1540,v1-v0,1500);g.fillStyle='#8c86b8';g.fillRect(v0,1520,v1-v0,60);L([[v0,1520],[v1,1520]],10,K);L([[v0,1580],[v1,1580]],8,K);for(let i=Math.floor(v0/260);i*260<v1;i++)RR(i*260,1890,150,24,6,'#ffe9a8',0);
  const a=-100,b=8900,pil=[];for(let x=150;x<b;x+=330)if(x>v0-200&&x<v1+200)pil.push(x);bedBack(a,b,pil);
  const ST=2.35,EN=3.95,F=4.15,TH=4.5,q=lin(u,ST,EN),xb=mix(700,8480,q*q*(1.6-.6*q)),hit=xb+92*.74+88,px=u>=EN?mix(0,300,lin(u,EN,F)):0;let mx=8640+px,o={t,look:[0,0],shut:u<1.75||u<EN-.25,mk:1.4,sq:squash(u)};if(u>EN-.25){o.shut=0;o.wide=1;o.look=[-1,.1];o.mk=-.4}if(px){o.gr=1;o.rot=.16}
  if(CX<3000){dog(180,BASE,.74,{t,shut:1,tail:0})}if(u<F)man(mx,BASE,.78,o);if(u<ST-.3&&CX<3000)cat(480,BASE,.74,{t,tail:0,lid:u>1.75?mix(1,.4,seg(u,1.75,1.95)):1,shut:u<1.72,look:[1,0]});
  bedFront(a,b,t);if(CX<3000)zzz(210,820,t);if(u<EN-.3)zzz(8660,790,t);if(u>=ST-.3)longCat(480,xb+px*.9,TOP+40,.74,t,{f:{look:[1,0],lid:.4}});
  if(u>=F&&u<TH){const q=(u-F)/(TH-F);fallMan(mix(8930,9090,q),mix(BASE-60,1640,q*q)-Math.sin(q*3)*90,q*1.4,t)}if(u>=TH){floored(8700,1700,t,u-TH);poof(8940,1740,(u-TH)/.6)}},
planet(t,u){full('#0f1030','#2c2163');g.save();g.setTransform(1,0,0,1,0,0);glow(240,420,520,'rgba(150,70,220,.4)');glow(860,1400,600,'rgba(40,120,255,.35)');for(let i=0;i<110;i++)E(R(i,1)*W,R(i,2)*H,1.5+R(i,3)*3,undefined,'#fff',0);g.restore();dof(1.5);
  const x0=540,y0=1230,r=400,w=Math.max(0,t-RUN),e=Math.min(t,FLING+.7)-RUN,th=e>0?.95*e**3:0,C=1.0,D=1.35,cu=lin(u,C,C+.25),du=lin(u,D,D+.25);
  const at=(an,rad,f)=>{g.save();g.translate(x0+Math.sin(an)*rad,y0-Math.cos(an)*rad);g.rotate(an);f();g.restore()};
  glow(x0,y0,760,'rgba(110,190,255,.55)');const md=mix(0,.98,seg(u,D+.22,D+.4)),mo={t,rot:.0001,look:[0,0],shut:u<C+.15,mk:1.4,sq:squash(u)};if(u>=C+.15){mo.look=[-1,0];mo.wide=1;mo.mk=0}if(u>1.75){mo.lid=.45;mo.wide=0}if(u>2.05&&t<RUN+.55){mo.shut=1}if(t>=RUN+.55){mo.shut=0;mo.lid=0;mo.wide=1;mo.look=[-.8,.2];mo.gr=1}if(t>RUN+1.2){mo.gr=0;mo.m=1;mo.look=[0,0]}
  for(const an of[0,.98,-.98,2.2,3.14,-2.2])at(an+th,r+122,()=>pillow(0,0,.62));
  if(t<FLING)at(md+th,r-6,()=>man(0,0,.55,mo));if(cu>0)at(-.98+th,r-6+(1-cu)*700,()=>cat(0,0,.55,{t,rot:.0001,tail:0,lid:.45,shut:u>1.9,look:[1,0],sq:squash(u-C-.25)}));
  // globe wrapped in the quilt
  g.save();g.translate(x0,y0);g.rotate(th);E(0,0,r+74,undefined,'#e8596a',13);g.save();g.beginPath();g.arc(0,0,r+68,0,TAU);g.clip();for(let i=0;i<36;i++)for(let j=0;j<2;j++){const a=i*TAU/36,q=r+68-j*48;g.beginPath();g.arc(0,0,q,a,a+TAU/36);g.arc(0,0,q-48,a+TAU/36,a,true);g.closePath();g.fillStyle=quilt[(i*5+j*3)%4];g.fill();g.setLineDash([9,8]);g.strokeStyle='rgba(40,20,70,.4)';g.lineWidth=3.5;g.stroke();g.setLineDash([])}g.restore();g.beginPath();g.arc(0,0,r+68,0,TAU);g.strokeStyle='#f4f2ff';g.lineWidth=14;g.stroke();g.beginPath();g.arc(0,0,r+77,0,TAU);P(null,9);
  E(0,0,r-28,undefined,'#3f8ee8',13);g.beginPath();g.arc(0,0,r-34,0,TAU);g.clip();for(const[a,b,c,d,z]of[[-150,-170,150,95,.4],[-90,60,85,150,-.3],[190,-120,130,110,.2],[230,150,90,70,0],[30,310,190,60,0]])E(a,b,c,d,'#63bd4e',7,z);for(const[a,b,c]of[[-40,-270,120],[120,30,140],[-230,190,110]])E(a,b,c,20,'rgba(255,255,255,.8)',0);g.restore();
  g.save();g.beginPath();g.arc(x0,y0,r-34,0,TAU);g.clip();{const q=g.createRadialGradient(x0-150,y0-170,60,x0,y0,r);q.addColorStop(0,'rgba(255,255,255,.25)');q.addColorStop(.5,'rgba(0,0,40,0)');q.addColorStop(1,'rgba(0,0,50,.6)');g.fillStyle=q;g.fillRect(0,600,1080,1300)}g.restore();
  if(e>.7){g.save();g.globalAlpha=cl((e-.7)*.6);for(let i=0;i<10;i++){const a=i*.63+t*9;g.beginPath();g.arc(x0,y0,r+110+i*24,a,a+.5);g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=7;g.stroke()}g.restore()}
  if(du>0){const dy=y0-r-66-(1-du)*760,run=t>RUN-.1,k=run?Math.min(1,.35+w*.6):0,ph=t*(run?14+w*8:0),hop=run?Math.abs(Math.sin(ph))*18*k:0;if(run)for(let i=0;i<4;i++){const q=ph+i*1.7,fx=[-62,-26,26,62][i];limb([[x0+fx,dy-92-hop],[x0+fx*1.15+Math.cos(q)*30*k,dy-46],[x0+fx*1.25+Math.cos(q)*64*k,dy-10-Math.max(0,Math.sin(q))*44*k]],24,'#c9854a');E(x0+fx*1.25+Math.cos(q)*64*k,dy-10-Math.max(0,Math.sin(q))*44*k,24,16,'#fff4e2',9)}
    dog(x0,dy-(run?62:0)-hop,.55,{t,rot:run?-.07:.0001,shut:u>1.9,tongue:u>1.9&&!run?0:1,flap:run?k*.45:0,sq:squash(u-D-.25),wag:run?1:.2})}
  if(u>1.95)zzz(x0+90,y0-r-430,t,.75);
  if(t>=FLING){const q=(t-FLING)/.6,s=.55+q*q*4.2;if(q<1.25)fallMan(mix(870,560,q),mix(800,1500,q)+q*q*700,t*11,t,s)}},
crash(t,u){room();lamp(1050);const A=.4,C=2.85,D=3.1,JC=3.75,JD=3.95,LEAP=5.95;bedBack(130,950,[270,540,810]);bedFront(130,950,t);
  const cu=lin(u,JC,JC+.28),du=lin(u,JD,JD+.28),lp=lin(u,LEAP,6.6),both=du>=1,o={t,look:[0,0],mk:.1};let sc=.62;const by=BK[1]+22;
  if(u<A)o.m=1;else{o.sq=squash(u-A,.25);o.wide=u<1;if(u<1.05)o.lid=0,o.mk=-.3;else if(u<1.6){o.look=u<1.35?[-.8,.8]:[.8,.8];o.mk=.4}else{o.shut=1;o.mk=1.5}}
  if(u>JC+.15){o.shut=0;o.wide=1;o.mk=-.4;o.gr=1;o.look=[-.8,0]}if(both){o.sq=.22+squash(u-JD-.28,.1);o.look=[0,0]}if(u>4.75){o.gr=0;o.wide=0;o.mk=0;o.look=[.35,-1]}if(u>5.3){o.mk=1.8;o.brow=-.28;o.look=u>5.65?[.35,-1]:[0,0]}
  const cx=mix(-200,30,seg(u,C,C+.3)),dx=mix(1100,790,seg(u,D,D+.3));
  if(cu<=0&&u>C)cat(cx,BK[1]+50,.55,{t,look:[1,-.1],lid:.42,flip:0});if(du<=0&&u>D)dog(dx,BK[1]+50,.55,{t,look:[-1,0],tongue:1});
  basket(t,()=>{if(lp<=0&&u>=A)man(400,by,sc,o);if(cu>=1)cat(285,by-2,.5,{t,tail:0,lid:.3,shut:u>4.45&&u<LEAP+.12,look:[.6,-1],sq:squash(u-JC-.28)});if(du>=1)dog(515,by-2,.5,{t,tail:0,shut:u>4.55&&u<LEAP+.12,look:[.2,-1],big:1,sq:squash(u-JD-.28)})});
  if(cu>0&&cu<1){const[x,y]=jump(cu,[30,BK[1]+50],[285,by-20],260);cat(x,y,.52,{t,big:1,lid:0,rot:.2})}if(du>0&&du<1){const[x,y]=jump(du,[790,BK[1]+50],[515,by-20],260);dog(x,y,.52,{t,flap:.8,m:.6,big:1,rot:-.2})}
  if(u<A)fallMan(mix(410,400,u/A),mix(-300,1700,(u/A)**2),.15,t,.62);else if(u<1.6)for(let i=0;i<12;i++){const v=u-A,x=400+(R(i,1)-.5)*620,y=40+R(i,2)*300+v*v*2600;if(y<1850)RR(x,y,34,26,5,'#6a70b0',8)}
  if(lp>0){const q=1-(1-lp)**2;man(mix(400,540,lp),mix(by,560,q),mix(.62,.78,lp),{t,rot:.0001,legs:0,look:[0,-.4+lp*.8],mk:1.6,wide:1,l:[-190,-330],lh:1,r:[190,-330]})}
  if(u>1.95&&u<3.7)zzz(480,1390,t,.8);if(u>4.6&&u<LEAP)zzz(570,1490,t,.7);
  poof(400,1780,(u-A)/.6)}
};
// camera: [time, zoom, x, y] keys per scene
const CAM={one:[[0,.86,540,1080],[.35,.86,540,1080],[.7,1.12,540,1010],[1.25,1.12,540,1010],[1.5,.86,540,1080],[2.6,.86,540,1080],[3.1,1.0,590,1050],[4.2,1.0,590,1050],[4.5,.86,680,1100],[5.1,.86,680,1100],[5.9,1.05,850,1330]],
king:[[0,1.25,540,1030],[.45,1.25,540,1030],[1.05,.6,470,1000],[2,.6,470,1000],[2.5,.72,360,1040],[3.9,.72,840,1040],[4.3,.72,890,1120],[4.8,.85,960,1240]],
street:[[0,1.2,8640,1030],[.45,1.2,8640,1030],[.95,.55,8300,900],[1.2,.55,8300,900],[1.7,.95,430,1020],[2.35,.95,470,1020]],
planet:[[0,1.55,540,760],[.4,1.55,540,760],[.95,.78,540,1130],[4.6,.78,540,1130],[5.5,.74,540,1130]],
crash:[[0,.86,540,1080],[.5,.86,540,1080],[1.0,1.3,420,1530],[4.5,1.3,420,1530],[5.0,1.0,440,1370],[5.9,1.0,440,1370],[6.4,.86,540,1080]]};
function draw(t){const[a,k]=S.filter(s=>t>=s[0]).pop(),u=t-a,K0=CAM[k];let i=K0.findIndex(c=>c[0]>u);let c;if(i<0)c=K0[K0.length-1].slice(1);else{const p=K0[i-1],n=K0[i],q=sm((u-p[0])/(n[0]-p[0]));c=[1,2,3].map(j=>mix(p[j],n[j],q))}
  if(k==='street'&&u>2.35){const q=lin(u,2.35,3.95),x=mix(700,8480,q*q*(1.6-.6*q));c[1]=Math.max(c[1],mix(c[1],x+120,cl((u-2.35)/.5)));c[1]=mix(c[1],8790,seg(u,3.9,4.3));c[0]=mix(.95,.8,seg(u,2.4,3));c[2]=mix(1020,1130,seg(u,4.1,4.5))}
  let sh=0;const hit=(b,p,d=.3)=>{if(t>=b&&t<b+d)sh=Math.max(sh,p*(1-(t-b)/d))};hit(4.69,30);hit(10.3,30);hit(15.3,30);hit(21.8,40,.4);for(const b of KICK)hit(b,10,.15);if(k==='planet'&&t>RUN+.7)sh=Math.min(16,(t-RUN-.7)*9);
  [Z,CX,CY]=c;const Q=sh;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#101030';g.fillRect(0,0,W,H);g.translate(W/2+Math.sin(t*91)*Q,H/2+Math.cos(t*77)*Q);g.scale(Z,Z);g.translate(-CX,-CY);CONTACT=1;SC[k](t,u);
  g.setTransform(1,0,0,1,0,0);post();
  txt('goodnight.',540,330,120,'#fff',-.03,pop(t,.42,1.4));txt('bigger bed.',540,330,130,'#fff',-.03,pop(t,5.15,6));label('KING SIZE',150,t,6.35);label('STREET SIZE',140,t,11.2);label('PLANET SIZE',140,t,16.25);txt('dog size.',540,330,130,'#fff',-.03,pop(t,22.75,23.9));
  for(const b of BEEP)txt('BEEP',b*20%2>1?300:780,430,110,'#ffb52e',.08,pop(t,b,b+.25))}
