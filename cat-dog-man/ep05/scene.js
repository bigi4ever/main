// "One normal photo": we are the camera. The photo on the wall is there from the first frame.
const DUR=28,S=[[0,'studio']],F=[3,5.65,8.05,10.8,14.4,20.8],SHOW=[1.3,1.25,1.25,1.3,1.8,2.4],CD=[[1.8,2.2,2.6],[4.6,4.95,5.3],[7.15,7.45,7.75],[9.9,10.2,10.5],[12.5,13.1,13.7],[19.6,20,20.4]],
FLY=13.0,CAM1=18.0,FIX=18.6,HAM=[23.45,23.75,24.05],RISE=24.5,TURN=25.7,LEAP=26.2;
window.META={DUR,S,F,SHOW,CD,FLY,CAM1,FIX,HAM,RISE,TURN,LEAP};
const seg=(t,a,b)=>sm((t-a)/(b-a)),lin=(t,a,b)=>cl((t-a)/(b-a)),SEAT=1330;
const squash=(u,k=.2)=>u<0?0:-Math.sin(u*20)*k*Math.exp(-u*6);
const at=(x,y,r,s,f)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);f();g.restore()};
const star=(x,y,r,c='#fff',a=1)=>{g.save();g.globalAlpha=a;g.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.22:r;g.lineTo(x+Math.cos(i*TAU/8)*q,y+Math.sin(i*TAU/8)*q)}g.closePath();g.fillStyle=c;g.fill();g.restore()};
const bow=(x,y,s,c='#e8483f')=>at(x,y,0,s,()=>{for(const d of[-1,1]){g.beginPath();g.moveTo(0,0);g.lineTo(d*62,-34);g.quadraticCurveTo(d*74,0,d*62,34);g.closePath();P(c,10)}RR(-15,-17,30,34,10,'#ff7a6a',9)});
const paint=(who,x,y,s,o={})=>{({man,cat,dog})[who](x,y,s,o);if(o.bow)at(x,y,o.rot||0,s,()=>bow(0,who==='cat'?-196:who==='dog'?-232:-250,who==='man'?1:.95))};
const lamp=()=>{E(0,-8,72,18,'#8a93a8',10);L([[0,-14],[0,-560]],22,K);L([[0,-14],[0,-560]],11,'#c9cedd');glow(0,-590,380,'rgba(255,225,150,.55)');g.beginPath();g.moveTo(-52,-700);g.lineTo(52,-700);g.lineTo(100,-550);g.lineTo(-100,-550);g.closePath();P('#ffe9b0',12)};
const sofaBack=()=>{RR(-520,-330,1040,360,70,'#d8566f',14);for(let i=-2;i<=2;i++)for(const y of[-240,-130])E(i*190+(y>-200?95:0),y,9,9,'#a93a55',5)};
const sofaFront=()=>{for(const d of[-1,1])RR(d*395-62,96,40,54,8,'#8a5a35',9),0;RR(-470,-14,470,86,30,'#ec7489',11);RR(0,-14,470,86,30,'#ec7489',11);RR(-480,58,960,62,24,'#c04660',12);for(const d of[-1,1])RR(d*505-62,-120,124,250,50,'#d8566f',13)};
function wall(){let q=g.createLinearGradient(0,-300,0,1450);q.addColorStop(0,'#7f8de0');q.addColorStop(1,'#b7a6ee');g.fillStyle=q;g.fillRect(-700,-700,2500,2160);for(let i=0;i<17;i++){g.fillStyle='rgba(255,255,255,.10)';g.fillRect(-700+i*150,-700,72,2150);for(let j=0;j<14;j++){const x=-589+i*150,y=-560+j*150+(i&1)*75;star(x,y,16,'rgba(255,255,255,.28)')}}
  q=g.createLinearGradient(0,1440,0,2200);q.addColorStop(0,'#6b5a9a');q.addColorStop(1,'#a58fd0');g.fillStyle=q;g.fillRect(-700,1440,2500,1400);RR(-720,1392,2540,58,0,'#f7f3ff',10);E(540,1560,620,90,'#ffe7a8',12);E(540,1560,530,68,'#ff9ab0',0);E(540,1560,430,48,'#ffe7a8',0)}
// the perfect one. box: 900 x 1060, centred on 0,0
function glam(t=0){SHADE=1;const q=g.createRadialGradient(0,-120,40,0,0,760);q.addColorStop(0,'#ffe6ad');q.addColorStop(.45,'#b06ab8');q.addColorStop(1,'#241a4e');g.fillStyle=q;g.fillRect(-450,-530,900,1060);for(let i=0;i<16;i++){E(-430+R(i,1)*860,-500+R(i,2)*620,18+R(i,3)*46,undefined,'rgba(255,240,200,.13)',0)}
  man(0,250,.62,{t,rot:.0001,shut:0,look:[0,.3],m:.7,brow:.35,tears:1});glow(0,-60,520,'rgba(255,240,200,.35)');
  cat(-205,590,1.08,{t:0,rot:.0001,lid:.5,look:[.1,0],tail:0});dog(215,600,1.0,{t:0,rot:.0001,tail:0,look:[-.25,-.35],big:1});at(-205,590,0,1.08,()=>bow(0,-196,.95,'#2b2b48'));at(215,600,0,1,()=>bow(0,-232,.95,'#2b2b48'));
  // sunglasses for him, sparkle for her
  g.save();for(const d of[-1,1])RR(215+d*52-46,108,92,62,22,'#15131c',8);L([[215-10,128],[215+10,128]],12,K);L([[190,118],[172,150]],7,'rgba(255,255,255,.7)');L([[294,118],[276,150]],7,'rgba(255,255,255,.7)');g.restore();
  for(const[a,b,r]of[[-380,-330,46],[330,-380,60],[-60,-440,34],[395,-60,34],[-405,60,30]])star(a,b,r*(1+.25*Math.sin(t*6+a)),'#fff');}
const goldFrame=(x,y,s,rot=0)=>at(x,y,rot,s,()=>{CONTACT=0;RR(-520,-600,1040,1200,40,'#ffcf4a',26);RR(-478,-558,956,1116,20,'#c98a1e',14);g.save();g.beginPath();g.rect(-450,-530,900,1060);g.clip();glam(0);g.restore();g.beginPath();g.rect(-450,-530,900,1060);P(null,16);CONTACT=1});
const catBack=(x,y,s,t)=>at(x,y,0,s,()=>{const c='#a7aed6';for(const d of[-1,1])E(d*78,-8,62,30,'#f4f4ff',8);g.beginPath();g.moveTo(-70,-330);g.bezierCurveTo(-190,-250,-215,0,-130,0);g.lineTo(130,0);g.bezierCurveTo(215,0,190,-250,70,-330);P(c,9);fur(0,-160,150,140,'#7078ab','#d3d8f5',120,20);limb([[0,-190],[30,-380],[-10+Math.sin(t*4)*14,-560]],48,c);L([[-16,-150],[16,-118]],10,'#e07a98');L([[16,-150],[-16,-118]],10,'#e07a98')});
const fly=(x,y,t,s=1)=>at(x,y,Math.sin(t*9)*.2,s,()=>{for(const d of[-1,1]){g.save();g.rotate(d*(.7+Math.sin(t*90)*.35));E(0,-24,11,24,'rgba(220,240,255,.8)',4);g.restore()}E(0,0,17,14,'#2b2b38',5);for(const d of[-1,1])E(d*8,-7,7,7,'#ff5a5a',3)});
const flyPos=t=>{if(t<FLY+.75){const q=lin(t,FLY,FLY+.75);return[mix(1150,540,q)+Math.sin(t*17)*70*(1-q),mix(420,1052,q)+Math.cos(t*13)*110*(1-q)]}return[540+Math.sin(t*3)*3,1052]};
// normal seating
function group(m,c,d){sofa(()=>{paint('cat',c.x||225,SEAT+(c.y||0),c.s||.68,c);paint('dog',d.x||855,SEAT+(d.y||0),d.s||.74,d);if(m)paint('man',m.x||540,SEAT+(m.y||0),m.s||.82,{legs:1,...m})})}
const sofa=f=>{at(540,SEAT,0,1,sofaBack);at(540,SEAT,0,1,sofaFront);f()};
const ghosts=(n,f)=>{for(let i=0;i<n;i++){g.save();g.globalAlpha=i===n-1?1:.38;f(i);g.restore()}};
const angelC={big:1,lid:0,look:[0,-.2],rot:.0001},angelD={big:1,look:[0,-.1],rot:.0001};
// what the camera actually caught
const PH=[
 t=>{group({t:0,rot:.0001,lid:.72,look:[-.2,-1],m:.45,sq:-.05,brow:-.2},angelC,{...angelD,tongue:0});for(const[a,b]of[[120,850],[330,900],[770,790],[965,860]])star(a,b,34,'#fff')},
 t=>{group({t:0,rot:.0001,look:[.9,.2],mk:-.2},{rot:.0001,lid:.5},{x:2000});dog(560,2330,3.35,{t:0,rot:.0001,look:[-.1,.55],big:1,tongue:0,flap:.1,tail:0})},
 t=>{group({t:0,rot:.0001,look:[0,-.2],mk:-.7,lid:.5},{x:-900},{...angelD,tongue:1});catBack(500,1560,1.75,0)},
 t=>{group({t:0,rot:.0001,m:.9,wide:1,look:[0,0],l:[-200,-420],lh:1,r:[200,-420],beanie:0},{x:-900},{x:2000});
   ghosts(5,i=>dog(900+[-50,46,-26,24,0][i],SEAT,.74,{t:i,rot:[-.35,.35,-.2,.2,.04][i],flap:1,m:.45,beanie:i===4,look:[(i%2?1:-1)*.8,-.6],tail:0}));for(let i=0;i<20;i++){const a=R(i,1)*TAU,r=200+R(i,2)*330;drop(855+Math.cos(a)*r,960+Math.sin(a)*r,.6+R(i,3)*.8,'#bfeaff')}for(const[a,b]of[[-190,-260],[190,-260],[-170,60],[170,60]])limb([[540+a*.4,980+b*.3],[540+a,980+b]],38,'#a7aed6'),E(540+a,980+b,34,30,'#f4f4ff',9);cat(540,1170,.74,{t:0,rot:.0001,big:1,lid:0,m:.9,beanie:1,tail:0,look:[0,0]});},
 t=>{at(150,560,2.5,.9,()=>{sofaBack();sofaFront()});at(960,1500,-.9,1,lamp);
   at(870,640,.35,.62,()=>{RR(-215,-440,24,440,6,'#5b6b86',10);RR(191,-440,24,440,6,'#5b6b86',10);RR(-250,-480,500,54,16,'#e8483f',12);RR(-90,-560,180,74,12,'#3f6fd1',10);g.fillStyle='#fff';g.font='900 54px Inter';g.textAlign='center';g.fillText('BUS',0,-504);RR(-150,-120,300,26,8,'#c98f55',9);g.beginPath();g.moveTo(-50,-250);g.quadraticCurveTo(-92,-140,-78,-96);g.lineTo(78,-96);g.quadraticCurveTo(92,-140,50,-250);g.closePath();P('#b56fc9',11);E(0,-372,34,30,'#e9e9f2',9);E(0,-304,64,62,'#e9e9f2',10);E(0,-292,54,54,'#ffd0b0',9);eyes(0,-300,20,22,{look:[-.4,.6]});L([[-14,-262],[14,-262]],7,K)});
   g.save();for(let i=0;i<14;i++){const a=i*TAU/14;L([[560+Math.cos(a)*170,830+Math.sin(a)*170],[560+Math.cos(a)*620,830+Math.sin(a)*620]],13,'rgba(255,255,255,.8)')}g.restore();
   man(250,1500,.9,{t:0,rot:1.25,legs:2,m:1,wide:1,look:[-.6,-.6],l:[-190,-330],lh:1,r:[190,-330],bow:1});
   ghosts(2,i=>cat(200+i*40,1130-i*24,.8,{t:0,rot:.5+i*.06,big:1,lid:0,look:[.7,-.4],paw:[-190,-300],m:.7,flip:1}));ghosts(2,i=>dog(930-i*40,1150-i*20,.82,{t:0,rot:-.5-i*.06,big:1,m:1,flap:.9,look:[-.8,-.2]}));for(let i=0;i<26;i++)at(120+R(i,1)*840,460+R(i,2)*900,R(i,3)*6,.5+R(i,4)*.6,()=>{g.beginPath();g.ellipse(0,0,30,10,0,0,TAU);P('#fff',5)});
   glow(560,830,190,'rgba(255,255,255,1)');fly(560,830,.02,2.6)}];
const DESK=['attempt #1','attempt #2','attempt #3','attempt #48','attempt #213','perfect.'];
function live(t){
  const nx=F.findIndex(a=>t<a),n=nx<0?6:nx,cd=n<6?CD[n].filter(a=>t>=a).length:0;let tilt=0;
  if(t>F[4])tilt=.1*(1-seg(t,FIX,FIX+.18))-squash(t-FIX,.05);
  g.save();g.translate(540,960);g.rotate(tilt);g.translate(-540,-960);wall();at(75,1420,0,1,lamp);
  if(t<F[5]+1){const w=t>F[4]&&t<FIX?.12:0;goldFrame(540,560,.27,w)}else{const k=HAM.filter(a=>t>=a).length,u=k?t-HAM[k-1]:9;if(t>F[5]+2.2){goldFrame(540,560+(k<3?-10+k*4:0),.27,[-.16,.1,-.06,0][k]+squash(u,.06))}}
  dof(2.5);
  const c={t,look:[0,0],lid:.45},d={t,look:[-.4,-.1],tongue:1},m={t,look:[0,0],mk:1.4,l:[-70,-95],lh:1,r:[70,-95]};
  const party=t>9.45&&t<F[3]+1.3;if(party){c.beanie=d.beanie=m.beanie=1;c.bow=d.bow=1}
  let man2=true,behind=null,front=null;
  if(n===0){// big at the lens, then back to his seat
    const q=lin(t,1.15,1.65);if(q<1){man2=false;front=()=>man(mix(540,540,q),mix(2010,SEAT,sm(q))-Math.sin(q*Math.PI)*260,mix(1.5,.82,sm(q)),{t,rot:.0001,legs:q>0?1:0,look:t<.35?[0,0]:t<.8?[.35,.6]:[0,0],mk:1.4,brow:q>0?null:-.12,r:q>0?[190,-330]:[205,mix(-230,-190,Math.sin(lin(t,.75,1.05)*Math.PI))],lh:q>0?1:0,l:q>0?[-190,-330]:null})}else m.sq=squash(t-1.65);
    c.look=t<1.6?[.5,-.2]:[0,0];d.look=t<1.6?[-.7,-.2]:[-.1,0]}
  else if(n===1){m.look=t<4.7?[0,.5]:[0,0];m.mk=t<4.7?-.2:1.4;m.brow=.1;if(t>5.05){const q=seg(t,5.05,F[1]);d.x=mix(855,640,q);d.s=mix(.74,2.4,q);d.y=mix(0,760,q);d.look=[-.1,.3];d.rot=.0001;d.big=1;d.tongue=0;const dd={...d};front=()=>paint('dog',dd.x,SEAT+dd.y,dd.s,dd);d.x=3000}}
  else if(n===2){m.look=t<7.2?[.9,0]:[0,0];m.mk=t<7.2?-.3:1.2;m.brow=.15;if(t>7.15){const q=seg(t,7.15,F[2]),h=Math.abs(Math.sin(t*16))*20;c.x=3000;front=()=>q<.55?cat(mix(225,360,q),SEAT+mix(0,260,q)-h,mix(.68,1.15,q),{t,rot:.0001,lid:.45}):catBack(mix(360,500,q),SEAT+mix(140,230,q)-h,mix(1,1.7,q),t)}}
  else if(n===3){m.look=t<9.45?[-.9,.1]:[0,0];m.mk=t<9.45?-.4:1.7;m.wide=t>9.6;if(t>10.2){d.rot=Math.sin(t*50)*.03*lin(t,10.2,10.8);c.look=[.9,-.1];c.lid=.2}c.look=t<9.9?[0,0]:c.look;if(t<9.6)c.big=d.big=t>9.45}
  else if(n===4){m.wide=1;m.gr=1;m.sq=Math.sin(t*50)*.006;m.brow=.2;c.x=330;d.x=752;c.lid=.3;d.tongue=0;c.look=d.look=[0,0];if(t>FLY){const[fx,fy]=flyPos(t);const l=(x,y)=>{const a=Math.atan2(fy-y,fx-x);return[Math.cos(a)*.95,Math.sin(a)*.95]};c.look=l(330,1120);d.look=l(752,1000);c.big=d.big=t>FLY+.35;if(t>FLY+.35)c.lid=0;m.look=t>FLY+.8?[0,.95]:l(540,960);if(t>13.95){c.sq=-lin(t,13.95,14.35)*.14;d.sq=c.sq}}
    m.l=[-330,-140];m.r=[330,-140]}
  else if(n===5){man2=false;const sink=seg(t,16.3,17);behind=()=>man(540,mix(1190,1262,sink)+Math.sin(t*24)*5,.82,{t,rot:.0001,m:.5+.3*Math.sin(t*9),brow:.35,look:[0,.4],tears:1});
    c.look=t<17.4?[.8,-.5]:t<17.8?[.9,0]:[0,0];d.look=t<17.5?[-.6,-.6]:[-.95,0];d.tongue=0;c.lid=t<17.4?.45:.55;
    if(t>=CAM1&&t<19.4){const q=seg(t,CAM1,CAM1+.3)*(1-seg(t,19.05,19.35)),h=Math.sin(q*Math.PI)*160,pw=t>FIX-.25&&t<FIX+.25?1-Math.abs(t-FIX)/.25:0,pp=t>18.8&&t<19?1:0;c.x=3000;front=()=>cat(mix(225,480,q),mix(SEAT,1830,q)-h,mix(.68,1.75,q),{t,rot:.0001,lid:.4,look:[pp?.2:0,pp?.5:0],paw:pw?[-235,mix(-110,-360,pw)]:pp?[-90,-90]:null})}
    if(t>18.1&&t<19.5){d.paw=1;const h=Math.sin(t*20)*24;d.sh=1;front=(f=>()=>{f&&f();limb([[800,1190],[790,1130],[822,1000+h]],30,'#c9854a');E(822,996+h,30,27,'#fff4e2',9)})(front)}if(t>=19.35){c.bow=d.bow=1;c.look=[.1,0];c.lid=.5;d.look=[-.25,-.35]}}
  else{// it goes on the wall
    man2=false;c.bow=d.bow=0;c.look=t<24.3?[.35,-1]:t<TURN?[.6,-.6]:[.5,-.2];d.look=t<24.3?[-.3,-1]:t<TURN?[-.6,-.6]:[-.7,-.2];d.tongue=1;c.lid=.4;
    const r=seg(t,RISE,RISE+.6),lp=lin(t,LEAP,LEAP+.6),tw=t>25.2&&t<TURN;if(lp<=0)behind=()=>man(540,mix(1640,1222,r),.82,{t,rot:.0001,look:t<TURN?[0,-1]:[0,0],lid:t<25.2?.3:0,mk:t<TURN?-.3:t<TURN+.25?0:1.4,wide:tw,brow:tw?Math.sin(t*50)*.2:t>TURN+.25?-.12:null,sq:0});
    else front=()=>man(540,mix(1222,2010,sm(lp))-Math.sin(lp*Math.PI)*420,mix(.82,1.5,sm(lp)),{t,rot:.0001,look:[0,0],mk:1.4,brow:-.12,r:[205,-230]});
    if(t<24.45){const k=HAM.reduce((a,b)=>Math.max(a,t>b-.14&&t<b+.14?1-Math.abs(t-b)/.14:0),0);front=()=>{limb([[285,1200],[330,1000],[mix(400,440,k),mix(860,830,k)]],30,'#a7aed6');at(mix(400,440,k),mix(850,820,k),mix(-.5,.5,k),1,()=>{RR(-9,-130,18,150,7,'#c98f55',8);RR(-46,-168,100,48,12,'#8a93a8',10)});E(mix(400,440,k),mix(860,830,k),27,25,'#f4f4ff',9)}}}
  if(t>4.3&&n===1&&t<4.6||n===2&&t<7.15)0;
  g.save();if(behind){g.beginPath();g.rect(-400,-900,2000,2230);g.clip();behind()}g.restore();
  sofa(()=>{if(c.x!==3000)paint('cat',c.x||225,SEAT+(c.y||0),.68,c);if(d.x!==3000)paint('dog',d.x||855,SEAT,.74,d);if(man2)paint('man',540,SEAT,.82,{legs:1,rot:.0001,...m});if(n===4){for(const[a,p]of[[205,-1],[880,1]])E(a,1212,26,25,'#ffc9a3',9);if(t>FLY)fly(...flyPos(t),t,1.25)}});
  if(front)front();
  if(t>9.35&&t<9.95)for(let i=0;i<26;i++){const u=(t-9.35)/.6,a=R(i,1)*TAU,x=[225,540,855][i%3]+Math.cos(a)*u*230,y=980+Math.sin(a)*u*230;star(x,y,40*(1-u)+6,i%2?'#fff':'#ffe03a')}
  g.restore();
  // viewfinder
  g.save();g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=9;g.lineCap='round';for(const x of[-1,1])for(const y of[-1,1]){const X=540+x*470,Y=890+y*690;g.beginPath();g.moveTo(X-x*90,Y);g.lineTo(X,Y);g.lineTo(X,Y-y*90);g.stroke()}g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=4;L([[540-26,890],[540+26,890]],4,'rgba(255,255,255,.5)');L([[540,890-26],[540,890+26]],4,'rgba(255,255,255,.5)');if(t%1<.55)E(130,262,17,17,'#ff3b3b',0);RR(860,240,96,44,8,null,0);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=6;g.stroke();g.fillStyle=n===4||n===5?'#ff5a5a':'#fff';g.fillRect(870,250,[76,62,50,36,16,8,70][n],24);RR(958,252,10,20,3,'rgba(255,255,255,.9)',0);g.restore();
  if(n<6&&cd>0&&t<F[n]){const b=CD[n][cd-1],u=t-b,k=1+.8*(1-sm(u/.14));g.save();g.translate(540,440);g.scale(k,k);txt(String(4-cd),0,90,260,n===4?'#ff5a5a':'#fff',0);g.restore()}
}
function polaroid(i,t){const u=t-F[i];g.save();g.setTransform(1,0,0,1,0,0);dof(16);g.fillStyle='rgba(20,12,50,.45)';g.fillRect(0,0,W,H);
  const k=i===5?1:1+.7*(1-sm(u/.16)),r=[-.05,.045,-.03,.055,-.07,0][i]+(i===5?0:(1-sm(u/.16))*.15),out=sm((u-SHOW[i]+.16)/.16),z=i===5?mix(.93,1.03,lin(u,0,2.4)):1;g.translate(540,860+out*1700);g.rotate(r);g.scale(k*z,k*z);
  g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=60;g.shadowOffsetY=30;g.fillStyle='#fffdf6';g.beginPath();g.roundRect(-490,-590,980,1330,18);g.fill();g.restore();g.beginPath();g.roundRect(-490,-590,980,1330,18);P(null,9);
  g.save();g.beginPath();g.rect(-450,-545,900,1080);g.clip();if(i===5){g.save();g.scale(1,1.02);glam(t);g.restore()}else{g.save();g.scale(.86,.86);g.translate(-540,-960);if(i===4){g.translate(540,960);g.rotate(.16);g.translate(-540,-960)}wall();goldFrame(540,560,.27);PH[i](t);g.restore();const q=g.createRadialGradient(0,0,250,0,0,760);q.addColorStop(0,'rgba(255,250,220,.12)');q.addColorStop(1,'rgba(40,10,50,.4)');g.fillStyle=q;g.fillRect(-450,-545,900,1080)}g.restore();
  g.beginPath();g.rect(-450,-545,900,1080);P(null,8);g.fillStyle='#2b2740';g.font='900 84px Inter';g.textAlign='center';g.fillText(DESK[i],0,665);g.restore()}
function draw(t){let sh=0;const hit=(b,p,d=.25)=>{if(t>=b&&t<b+d)sh=Math.max(sh,p*(1-(t-b)/d))};F.forEach((f,i)=>hit(f,i===5?0:[14,16,16,20,40][i]));HAM.forEach(h=>hit(h,10,.12));
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;const z=sh?1.03:1;g.translate(W/2+Math.sin(t*91)*sh,H/2+Math.cos(t*77)*sh);g.scale(z,z);g.translate(-540,-960);CONTACT=1;const i=F.findIndex((f,j)=>t>=f&&t<f+SHOW[j]);
  if(i>=0){const lt=t-F[i]>SHOW[i]-.2?F[i]+SHOW[i]:F[i]-.02;live(lt);polaroid(i,t)}else live(t);
  g.setTransform(1,0,0,1,0,0);post();const j=F.findIndex(f=>t>=f-.034&&t<f+.3);if(j>=0){g.globalAlpha=cl(1-(t-F[j])/.28);g.fillStyle='#fff';g.fillRect(0,0,W,H);g.globalAlpha=1}
  txt('one NORMAL photo.',540,400,98,'#fff',-.03,pop(t,.1,1.2));txt("DON'T. MOVE.",540,400,120,'#ff5a5a',-.03,pop(t,12.13,12.5))}
