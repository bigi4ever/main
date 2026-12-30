// "It cleans everything": a robot vacuum, a cat, and a power button.
const DUR=28,S=[[0,'room']],RIDE=1.05,TAP=[4.15,7.5,11.8,24.35],SOCK=3.05,RUG=4.75,BOWL=6.1,LAMP=7.95,PLANT=8.45,PIC=8.9,WIN=9.3,SOFA=9.9,SWEAT=10.85,DOG=14.15,MAN=15.25,ROOM=16.05,HIC=[19.6,20.2],BURP=20.85,WOOF=22.9,AAH=23.5,RE=24.6,POP=25.05,OFF=26.1;
window.META={DUR,S,RIDE,TAP,SOCK,RUG,BOWL,LAMP,PLANT,PIC,WIN,SOFA,SWEAT,DOG,MAN,ROOM,HIC,BURP,WOOF,AAH,RE,POP,OFF};
const seg=(t,a,b)=>sm((t-a)/(b-a)),lin=(t,a,b)=>cl((t-a)/(b-a)),G=1480,VY=1605;let Z=1,CX=540,CY=960;
const squash=(u,k=.2)=>u<0?0:-Math.sin(u*20)*k*Math.exp(-u*6);
const key=(t,K)=>{let j=K.findIndex(c=>c[0]>t);if(j<0)return K[K.length-1].slice(1);if(!j)return K[0].slice(1);const p=K[j-1],n=K[j],q=sm((t-p[0])/(n[0]-p[0]));return p.slice(1).map((v,i)=>mix(v,n[i+1],q))};
const poof=(x,y,u,z=1)=>{if(u<0||u>1)return;g.save();g.filter='blur(9px)';for(let i=0;i<24;i++){const a=R(i,7)*TAU,q=.5+R(i,8)*.6;g.globalAlpha=(1-u)*.7;E(x+Math.cos(a)*(50+Math.sqrt(u)*330*q)*z,y-u*70*R(i,9)+Math.sin(a)*(40+Math.sqrt(u)*200*q)*z,(26+u*52*R(i,4)+12)*z,undefined,i%3?'#e9dfd0':'#fff',0)}g.restore()};
// ---- vacuum: x, size, fatness, power level
const VX=[[0,330],[1.3,330],[2.5,800],[2.75,800],[3.9,300],[7.2,300],[7.6,250],[11.4,200],[12.3,20],[16.1,20],[16.9,540],[20.8,540],[21.5,330],[28,330]];
const VS=[[0,1],[4.9,1],[5.6,1.12],[6.1,1.12],[6.4,1.2],[7.9,1.2],[9.8,1.45],[10.1,1.45],[10.5,1.75],[14.2,1.75],[14.5,1.9],[15.3,1.9],[15.6,2.0],[16.2,2.0],[16.9,2.2],[20.85,2.2],[21.1,1],[28,1]];
const FAT=[[0,0],[10,0],[10.4,.25],[14.2,.25],[14.5,.5],[15.3,.5],[15.6,.75],[16.2,.75],[16.9,1.25],[20.85,1.3],[21.1,0],[24.65,0],[24.9,.6],[25.05,.6],[25.2,0],[28,0]];
const level=t=>t<TAP[0]+.1?1:t<TAP[1]+.1?2:t<TAP[2]+.1?3:t<BURP?4:1;
function vac(t){const L0=level(t),on=t<BURP&&t<16.9||t>TAP[3]&&t<POP,j=on?Math.sin(t*70)*[1,1,2,3.5,6][L0]:0,x=key(t,VX)[0]+j,s=key(t,VS)[0],f=key(t,FAT)[0];let h=134*s*(1+1.15*f),w=310*s;for(const a of HIC){const u=t-a;if(u>0&&u<.4){h*=1+.16*Math.sin(u/.4*Math.PI);w*=1+.05*Math.sin(u/.4*Math.PI*2)}}if(t>19.2&&t<BURP){const q=seg(t,20.4,BURP);w*=1+q*.12+Math.sin(t*50)*.012*(1+q*2);h*=1+q*.15}if(t>BURP&&t<BURP+1){h*=1+squash(t-BURP,.3)}return{x,y:VY,s,f,w,h,on,lv:L0,mx:x+w*.16,my:VY-h*.28}}
function drawVac(t,v){const{x,y,s,w,h}=v;if(1)contact(x,y+6,w*.56,30);for(const d of[-1,1])RR(x+d*w*.34-22*s,y-22*s,44*s,34*s,10,'#2b2b38',8);
  g.beginPath();g.roundRect(x-w/2,y-h,w,h-6,Math.min(h*.48,w*.4));P('#eef1fa',12);g.save();g.clip();g.fillStyle='#4a5578';g.fillRect(x-w,y-h*.30,w*2,h);g.fillStyle='#ff7a5a';g.fillRect(x-w,y-h*.35,w*2,10*s);if(v.f>.4)for(let i=0;i<3;i++){L([[x-w*.44+i*9,y-h*(.62-i*.07)],[x-w*.36+i*6,y-h*(.58-i*.07)]],6,'rgba(80,80,120,.35)');L([[x+w*.44-i*9,y-h*(.62-i*.07)],[x+w*.36-i*6,y-h*(.58-i*.07)]],6,'rgba(80,80,120,.35)')}g.restore();
  const bad=v.lv===4&&t<17,e=y-h*.60,sleep=t>17&&t<19.2,sick=t>=19.2&&t<BURP,c=bad?'#ff3b3b':'#32d6c5';for(const d of[-1,1]){const ex=x+d*w*.30;E(ex,e,24*s**.6,24*s**.6,'#1d2238',7);if(sleep)L([[ex-12,e],[ex+12,e]],7,c);else if(sick)L([[ex-11,e-d*8],[ex+11,e+d*8]],7,c);else{E(ex,e,11*s**.6,undefined,c,0);glow(ex,e,60*s,bad?'rgba(255,60,60,.6)':'rgba(60,230,210,.5)')}if(bad)L([[ex-d*30*s**.6,e-34*s**.6],[ex+d*24*s**.6,e-16*s**.6]],10,K)}
  // power display
  const bx=x,by=y-h*.60,tp=TAP.reduce((a,b)=>Math.max(a,t>b&&t<b+.4?1-(t-b)/.4:0),0),bw=(v.lv===4?124:70)*s**.6;g.save();g.translate(bx,by);g.scale(1+tp*.35,1+tp*.35);RR(-bw/2,-28*s**.6,bw,56*s**.6,12,'#1d2238',8);g.fillStyle=['','#32d6c5','#ffd23a','#ff9a3a','#ff3b3b'][v.lv];g.font=`900 ${44*s**.6}px Inter`;g.textAlign='center';g.fillText(t>17&&t<BURP?'zz':v.lv===4?'MAX':v.lv,0,16*s**.6);g.restore();
  // mouth
  const o=v.on?1+.12*Math.sin(t*30):t>BURP&&t<BURP+.7?2.2:sick?.35:.3,mw=w*.15*(1+.18*v.lv)*Math.min(o,1.5),mh=Math.min(h*.2,(12+v.lv*8)*s*o*.8);E(v.mx,y-h*.24,mw,mh,'#1a1024',9);if(v.on)for(let i=-3;i<4;i++)L([[v.mx+i*mw*.26,y-h*.24-mh+4],[v.mx+i*mw*.26+Math.sin(t*40+i)*3,y-h*.24-mh*.5]],6,'#ff7a5a')}
// swallow anything: it stretches towards the mouth and shrinks away; the same path backwards brings it home
let V=null;
function thing(t,x,y,t0,f,o={}){const d=o.d||.42,b=o.back==null?BURP+.05+R(x|0,3)*.25:o.back;let q=0,sp=0;if(t>=b+.5)q=0;else if(t>=b){const u=lin(t,b,b+.5);q=1-u;sp=1}else if(t>=t0){q=lin(t,t0,t0+d);if(q>=1)return}else if(t<t0&&t>t0-.5){sp=2}
  if(q===0){g.save();g.translate(x,y);if(sp===2){const k=1-(t0-t)/.5;g.rotate(Math.sin(t*40)*.03*k);g.translate((V.mx-x)*.04*k,0)}if(t>=b)g.scale(1+squash(t-b-.5,.12)*-.4,1+squash(t-b-.5,.12));f();g.restore();return}
  const e=sp?q**1.6:q*q,mx=V.mx,my=V.my,hx=x,hy=y-(o.h||0),px=mix(hx,mx,e),py=mix(hy,my,e)-(sp?Math.sin(q*Math.PI)*420:Math.sin(e*Math.PI)*90),a=Math.atan2(my-hy,mx-hx),k=Math.max(.04,1-e**1.5*.97),st=1+Math.sin(e*Math.PI)*.7;g.save();g.translate(px,py);if(!sp){g.rotate(a);g.scale(st,1/st);g.rotate(-a)}else g.rotate(q*7);g.scale(k,k);g.translate(0,o.h||0);f();g.restore()}
// ---- furniture (origin = bottom centre)
const F={sofa(){RR(-300,-300,600,250,50,'#4f7fd6',13);RR(-250,-176,250,110,26,'#6a98ea',10);RR(0,-176,250,110,26,'#6a98ea',10);for(const d of[-1,1])RR(d*305-55,-216,110,190,44,'#4f7fd6',12);RR(-300,-74,600,54,20,'#3f6cc0',11);for(const d of[-1,1])RR(d*240-16,-22,32,26,6,'#8a5a35',8);g.save();g.translate(-150,-190);g.rotate(-.2);RR(-56,-56,112,108,24,'#ffcf5a',10);g.restore()},
 lamp(){E(0,-8,72,18,'#8a93a8',10);L([[0,-14],[0,-470]],22,K);L([[0,-14],[0,-470]],11,'#c9cedd');glow(0,-480,330,'rgba(255,220,130,.6)');g.beginPath();g.moveTo(-52,-590);g.lineTo(52,-590);g.lineTo(100,-440);g.lineTo(-100,-440);g.closePath();P('#ffe08a',12)},
 plant(){for(const[a,b]of[[-90,-300],[-40,-390],[40,-400],[95,-290],[0,-330]]){g.beginPath();g.moveTo(-8,-110);g.quadraticCurveTo(a*1.5,b*.6,a,b);g.quadraticCurveTo(a*.3,b*.6,8,-110);P('#4fb05a',10)}g.beginPath();g.moveTo(-74,-130);g.lineTo(74,-130);g.lineTo(54,0);g.lineTo(-54,0);g.closePath();P('#e8734f',12);RR(-84,-150,168,40,10,'#f08a66',11)},
 pic(){RR(-125,-210,250,210,12,'#c98f55',12);RR(-101,-186,202,162,6,'#d8f0ff',7);man(0,-20,.2,{t:0,rot:.0001,look:[0,0],mk:1.2});cat(-66,-22,.15,{t:0,rot:.0001,lid:.45,tail:0});dog(68,-22,.15,{t:0,rot:.0001,tail:0,tongue:1})},
 win(){RR(-150,-330,300,330,14,'#fff',12);RR(-128,-308,256,286,6,'#9fdcff',8);E(70,-240,32,32,'#fff3b0',0);E(-50,-180,50,22,'#fff',0);E(-20,-194,40,26,'#fff',0);g.beginPath();g.moveTo(-124,-60);g.quadraticCurveTo(0,-120,124,-70);g.lineTo(124,-26);g.lineTo(-124,-26);g.fillStyle='#7fcf62';g.fill();L([[0,-306],[0,-24]],12,'#fff');L([[-126,-165],[126,-165]],12,'#fff');for(const d of[-1,1]){g.beginPath();g.moveTo(d*175,-350);g.quadraticCurveTo(d*90,-200,d*150,0);g.lineTo(d*200,0);g.lineTo(d*200,-350);g.closePath();P('#ff9ab0',10)}RR(-215,-366,430,26,12,'#8a5a35',9)},
 rug(){E(0,0,330,62,'#e8596a',12);E(0,0,270,46,'#ffd9a0',0);E(0,0,205,32,'#e8596a',0);E(0,0,130,18,'#ffd9a0',0)},
 bowl(){g.beginPath();g.moveTo(-60,-56);g.lineTo(60,-56);g.lineTo(82,0);g.lineTo(-82,0);g.closePath();P('#5a7fe0',11);E(0,-56,60,17,'#8a5a33',9);for(const[a,b]of[[-24,-62],[6,-68],[28,-60]])E(a,b,15,10,'#b97b46',6);g.fillStyle='#fff';g.font='900 32px Inter';g.textAlign='center';g.fillText('DOG',0,-12)},
 sock(){g.beginPath();g.moveTo(-26,-70);g.lineTo(18,-70);g.lineTo(20,-26);g.quadraticCurveTo(66,-24,62,-2);g.lineTo(-12,0);g.quadraticCurveTo(-34,-14,-26,-70);g.closePath();P('#fff',9);L([[-22,-58],[15,-58]],9,'#ff5a5a')},
 sweater(){g.beginPath();g.moveTo(-66,-240);g.lineTo(-190,-170);g.lineTo(-160,-110);g.lineTo(-112,-140);g.lineTo(-118,0);g.lineTo(118,0);g.lineTo(112,-140);g.lineTo(160,-110);g.lineTo(190,-170);g.lineTo(66,-240);g.closePath();P('#ffcf33',12);RR(-56,-268,112,46,16,'#ffe07a',10)}};
function shell(t){// walls and floor only
  g.save();const q=g.createLinearGradient(0,-300,0,1340);q.addColorStop(0,'#ffcf9a');q.addColorStop(1,'#ff9f7d');g.fillStyle=q;g.fillRect(-700,-700,2500,2060);for(let i=0;i<17;i++){g.fillStyle='rgba(255,255,255,.14)';g.fillRect(-700+i*150,-700,72,2050);for(let j=0;j<13;j++){E(-589+i*150,-560+j*150+(i&1)*75,10,10,'rgba(200,70,60,.16)',0)}}
  const f=g.createLinearGradient(0,1350,0,2200);f.addColorStop(0,'#b97b4a');f.addColorStop(1,'#e2a56c');g.fillStyle=f;g.fillRect(-700,1350,2500,1400);for(let i=0;i<7;i++)L([[-700,1390+i*i*18],[1800,1390+i*i*18]],5,'rgba(90,45,15,.4)');RR(-720,1296,2540,62,0,'#fff6ec',10);g.restore()}
const windLines=(t,n,a)=>{g.save();g.globalAlpha=a;for(let i=0;i<n;i++){const u=(t*1.9+R(i,1))%1,sx=mix(-200,1250,R(i,2)),sy=mix(300,1500,R(i,3)),e=u*u,x=mix(sx,V.mx,e),y=mix(sy,V.my,e),e2=Math.min(1,(u+.07))**2;L([[x,y],[mix(sx,V.mx,e2),mix(sy,V.my,e2)]],11*(1-u)+3,'#fff')}g.restore()};
// the wrong heads
const manAsDog=(x,y,s,o)=>{at(x,y,s,()=>{limb([[100,-60],[190,-100],[205+Math.sin(o.t*22)*40*(o.wag||0),-200]],24,'#c9854a')});man(x,y,s,o);at(x,y,s,()=>{RR(-80,-262,160,34,15,'#e8483f',10);E(0,-220,21,21,'#ffd21f',8);E(0,-352,92,62,'#fff4e2',11);if(o.bm>.05){E(0,-310+o.bm*20,46,14+o.bm*44,'#6b1020',9);E(0,-300+o.bm*44,28,16*o.bm,'#ff6f7d',0)}else{g.beginPath();g.moveTo(-50,-340);g.quadraticCurveTo(-25,-312,0,-338);g.quadraticCurveTo(25,-312,50,-340);P(null,9);RR(8,-326,40,56,20,'#ff7f93',8)}E(0,-388,36,25,'#2b1d1a',9);E(-10,-396,11,6,'#fff',0);
  for(const d of[-1,1]){g.save();g.translate(d*96,-540);g.rotate(-d*.18+Math.sin(o.t*26+d)*.2*(o.bm||0));g.beginPath();g.moveTo(-30,-6);g.bezierCurveTo(-52,90,-44,190,0,196);g.bezierCurveTo(46,190,50,80,28,-8);g.closePath();P('#7a4a26',12);fur(0,90,34,86,'#4e2b12','#a8713f',26,20);g.restore()}})};
const at=(x,y,s,f)=>{g.save();g.translate(x,y);g.scale(s,s);f();g.restore()};
const dogAsMan=(x,y,s,o)=>{dog(x,y,s,{...o,noears:1,tail:0});at(x,y,s,()=>{for(const d of[-1,1])E(d*138,-420,24,34,'#f3b088',10);
  g.beginPath();g.moveTo(-84,-262);g.bezierCurveTo(-134,-120,-142,-50,-116,-26);g.lineTo(116,-26);g.bezierCurveTo(142,-50,134,-120,84,-262);g.closePath();P('#ffcf33',12);g.save();g.clip();for(let j=0;j<11;j++)for(let i=-6;i<=6;i++){const kx=i*24+(j%2)*12,ky=-232+j*23;g.beginPath();g.moveTo(kx-8,ky);g.lineTo(kx,ky+10);g.lineTo(kx+8,ky);g.strokeStyle='rgba(190,120,0,.38)';g.lineWidth=4;g.stroke()}g.restore();RR(-62,-284,124,44,18,'#ffe07a',10);
  g.beginPath();g.moveTo(0,-540);g.bezierCurveTo(-10,-630,70,-640,60,-586);g.bezierCurveTo(54,-556,20,-568,28,-590);P(null,11);g.beginPath();g.moveTo(-18,-440);g.bezierCurveTo(-60,-352,-32,-334,6,-338);g.bezierCurveTo(48,-342,44,-384,18,-440);P('#ffb088',10)})};
const SC={room(t){V=vac(t);const gone=t>=ROOM+.7&&t<BURP,rq=t<ROOM?0:t<ROOM+.7?lin(t,ROOM,ROOM+.7)**2:t<BURP?1:1-lin(t,BURP,BURP+.35);
  g.save();g.setTransform(1,0,0,1,0,0);const q=g.createRadialGradient(540,1000,100,540,1000,1300);q.addColorStop(0,'#fff');q.addColorStop(1,'#cfd6ee');g.fillStyle=q;g.fillRect(0,0,W,H);g.restore();
  if(rq<1){g.save();if(rq>0){g.translate(V.mx,V.my);g.rotate(rq*2.4);g.scale(1-rq,1-rq);g.translate(-V.mx,-V.my);g.beginPath();g.roundRect(-690,-690,2480,3300,60);P('#fff',30)}shell(t);g.restore()}
  const live=t<ROOM||t>BURP;if(live){
    thing(t,250,900,WIN,F.win,{h:160});thing(t,770,820,PIC,F.pic,{h:100});thing(t,540,1392,SOFA,F.sofa,{h:150,d:.55});thing(t,60,1400,LAMP,F.lamp,{h:280});thing(t,1020,1400,PLANT,F.plant,{h:180});
    if(rq===0&&t<RUG-.5||t>BURP+1)0;thing(t,560,1500,RUG,F.rug,{d:.55})}
  const lv=V.lv,pull=t<TAP[1]?0:t<TAP[2]?1:t<ROOM?2:0;if(V.on&&t<ROOM&&lv>1)windLines(t,[0,0,7,20,46][lv],[0,0,.4,.6,.8][lv]);
  // ---- dog
  const D={t,look:[-.6,.7],tongue:1};let dy=G,dx=880,dr=0;if(t<TAP[0]){D.look=[lin(V.x,300,800)*1.1-.9,.8];if(t>2.1&&t<2.9)D.sq=squash(t-2.1,.1)}else if(t<BOWL){D.look=[-.9,.4];D.big=t>RUG;D.tongue=0}
  else if(t<LAMP){D.big=1;D.tongue=0;D.look=t<6.5?[.3,.9]:[-.9,.5];for(const a of[6.65,6.95,7.25])if(t>a&&t<a+.2){D.m=.8;dy-=Math.sin((t-a)/.2*Math.PI)*36}}
  else if(t<12.3){D.big=1;D.tongue=0;D.flap=.5+lin(t,8,12)*.3;dr=-.10-.06*Math.sin(t*9);D.look=[-.8,.2];dx=880-lin(t,8,11.8)*30;if(t>11.9)D.m=.6}
  const hang=t>=12.3&&t<ROOM,Hq=seg(t,12.3,12.6);const swap=t>=BURP&&t<RE+.3;
  // ---- man
  const o={t,look:[-.5,.8],mk:1.3};let mx=560,my=G,mr=0;const pres=()=>{o.l=[-190,-150];o.lh=1;o.r=[120,-110];o.look=[-.6,.7]};
  if(t<1.35){pres();o.look=t<.6?[-.6,.7]:[0,0]}else if(t<TAP[0]){o.look=[lin(V.x,300,800)*1.4-.8,.8];o.mk=1.5;if(t>1.5&&t<2.2)o.mk=.4,o.wide=1;if(t>SOCK&&t<SOCK+.7)o.look=[0,.4],o.mk=.3}else if(t<RUG){o.look=[-.8,.5];o.mk=.1}
  else if(t<BOWL){const u=lin(t,RUG+.08,RUG+.75);if(u<1){mr=-u*TAU;my=G-Math.sin(u*Math.PI)*330;o.wide=1;o.m=.8;o.l=[-190,-330];o.lh=1;o.r=[190,-330];o.look=[0,0];o.legs=2}else{o.sq=squash(t-RUG-.75);o.wide=1;o.mk=-.4;o.look=[-.8,.5]}}
  else if(t<TAP[1]+.2){o.look=[-.8,.1];o.mk=-.4;o.brow=.2;if(t>6.7)o.r=[170,-330+Math.sin(t*18)*26],o.mk=0,o.m=.35+.2*Math.sin(t*24)}
  else if(t<12.3){mr=-.08-.04*Math.sin(t*9);o.wide=1;o.brow=.25;o.look=t<LAMP?[-.8,.3]:t<SOFA?[Math.sin(t*9)*.9,-.2]:t<SWEAT?[-.6,.8]:[0,.9];o.gr=1;mx=560-lin(t,8,11.8)*20;if(t>SWEAT){o.bare=1;o.l=[-20,-150];o.lh=1;o.r=[46,-150];if(t<11.5){o.gr=0;o.mk=-.4}else o.look=[-.8,.2]}}
  if(live&&t<BURP){
    if(!hang){if(t<12.3){dog(dx,dy,.8,{...D,rot:dr});man(mx,my-(mr&&t<6?0:0),.86,{...o,rot:mr})}}
    else{const wv=Math.sin(t*17)*16,sl=t>MAN-.7?lin(t,MAN-.7,MAN)*26:0;
      if(t<DOG)at2(mix(850,330,Hq),mix(G,1230,Hq)+wv*1.3,mix(-.1,Math.PI/2,Hq),()=>dog(0,0,.62,{t,rot:.0001,big:1,look:[0,-.9],flap:-.35+Math.sin(t*22)*.1,m:.25,tail:0}));else thing(t,330,1230,DOG,()=>at2(0,0,Math.PI/2,()=>dog(0,0,.62,{t,rot:.0001,big:1,look:[0,.9],m:.9,tail:0})),{back:99,d:.4});
      const mm=()=>man(0,0,.76,{t,rot:.0001,bare:1,legs:2,wide:1,m:t>14.3?.9:0,gr:t<=14.3,brow:.25,look:[0,t>DOG&&t<DOG+.7?.9:-.6],l:[-70,-640],lh:1,r:[70,-640]});
      if(t<MAN)at2(mix(540,730,Hq)-sl,mix(G,1130,Hq)+wv,mix(-.08,Math.PI/2,Hq),mm);else thing(t,704,1130,MAN,()=>at2(0,0,Math.PI/2,mm),{back:99,d:.45})}}
  if(t>=SWEAT&&t<BURP&&live)thing(t,555,G,SWEAT,F.sweater,{back:99,h:130});
  if(t>=BURP){// back out, assembled wrong
    const w0={t,wide:1,mk:0,look:t<22.35?[0,.9]:t<WOOF?[.9,0]:t<TAP[3]?[.8,-.1]:[-.8,.5],bm:t>WOOF&&t<WOOF+.45?Math.abs(Math.sin((t-WOOF)*14)):0},d0={t,big:1,look:t<22.35?[0,.9]:t<TAP[3]?[-.9,0]:[-.9,.6],m:t>AAH&&t<AAH+.65?.8:0};
    if(t<POP-.01){const gone2=t>=RE;const A=()=>manAsDog(0,0,.86,{...w0,rot:.0001}),B=()=>dogAsMan(0,0,.8,{...d0,rot:.0001});for(const[x,f,b]of[[880,B,.3],[560,A,.18]]){if(!gone2)thing(t,x,G,99,f,{back:BURP+b,h:250});else thing(t,x,G,RE,f,{back:99,h:250,d:.3})}}
    else{const l=t>26.6;const oo={t,wide:t<25.9,look:t<25.75?[0,.8]:t<26.5?[.8,0]:t<27.2?[0,0]:[-.6,.7],mk:t<25.75?0:1.4,...(l?{l:[-190,-150],lh:1,r:[120,-110]}:{})};if(t>27.2)oo.mk=1.3;const dd={t,tongue:1,big:t<25.9,look:t<26?[-.9,0]:[mix(-.9,-.86,1),.8]};thing(t,880,G,99,()=>dog(0,0,.8,{...dd,rot:.0001}),{back:POP+.1,h:250});thing(t,560,G,99,()=>man(0,0,.86,{...oo,rot:.0001}),{back:POP,h:250})}}
  if(live){thing(t,985,1600,BOWL,F.bowl,{h:30});if(t<SOCK+1||t>BURP)thing(t,480,1640,SOCK,F.sock,{h:30,d:.25});
    for(let i=0;i<14;i++){const x=400+i*27,y=1612+R(i,4)*40,tk=1.3+lin(x-90,330,800)*1.05;if(t<tk)E(x,y,7,5,'#8a4a20',4);else if(t<tk+.14){const q=(t-tk)/.14;E(mix(x,V.mx,q),mix(y,V.my,q),6*(1-q),undefined,'#8a4a20',3)}else if(t>BURP+.2){const u=lin(t,BURP+.2,BURP+.7+R(i,3)*.3);E(mix(540,x,u),mix(1400,y,u)-Math.sin(u*Math.PI)*600*R(i,2),7,5,'#8a4a20',4)}}}
  drawVac(t,V);
  if(t>=BURP){poof(V.mx,V.my-60,(t-BURP)/.7,2);poof(V.mx,V.my,(t-POP)/.5,1)}
  // ---- cat, always on top of things
  const c={t,lid:.45,look:[0,.1],flip:0};let cx=V.x,cy=V.y-V.h+12,tap=0;for(const a of TAP)tap=Math.max(tap,t>a-.35&&t<a+.3?(t<a?seg(t,a-.35,a-.12)*(1-.0):1-seg(t,a+.1,a+.3)):0);
  if(t<RIDE){cx=165;cy=G+20;c.look=[.7,.5]}else if(t<RIDE+.35){const q=(t-RIDE)/.35;cx=mix(165,V.x,q);cy=mix(G+20,cy,q)-Math.sin(q*Math.PI)*190;c.big=1;c.lid=0}else if(t<RIDE+1)c.sq=squash(t-RIDE-.35);
  if(t>1.8&&t<3.9)c.rot=(t<2.5?-1:t>2.8?1:0)*.035;if(t>3.3&&t<TAP[0])c.look=[0,.9];if(tap){const dn=TAP.some(a=>Math.abs(t-a)<.09);c.paw=[-20,mix(-60,dn?78:26,tap)];c.look=[-.05,.95]}else if(t>TAP[0]&&t<ROOM)c.look=t%2.2<.9?[.8,-.1]:[0,.1];
  if(t>=17){c.look=[0,0];c.shut=t>17.9&&t<18.45||t>18.7&&t<19.1;c.lid=.35;if(t>HIC[0]){c.look=[0,.9];c.lid=0;c.shut=0}for(const a of HIC)if(t>a&&t<a+.4)cy-=Math.sin((t-a)/.4*Math.PI)*70}
  if(t>=BURP&&t<BURP+.8){const u=t-BURP;cy-=Math.sin(Math.min(1,u/.8)*Math.PI)*420;c.big=1;c.lid=0;c.look=[0,0]}else if(t>=BURP&&t<TAP[3]-.35){c.look=t<22.4?[.5,-.4]:t<24?[.8,-.4]:[0,0];c.lid=.4;c.shut=t>23.9&&t<24}
  if(t>=OFF){const q=lin(t,OFF,OFF+.35);cx=mix(V.x,165,q);cy=mix(cy,G+20,q)-Math.sin(q*Math.PI)*150;if(q>=1){c.sq=squash(t-OFF-.35);c.look=t<27.2?[0,0]:[.7,.5]}}
  if(V.lv===4&&t<ROOM)c.rot=Math.sin(t*50)*.012;cat(cx,cy,.68,{...c,rot:c.rot||0,tail:c.paw?0:1});if(c.paw)0;
  if(tap&&t>TAP[0]-.4&&TAP.some(a=>t>a&&t<a+.25)){g.save();g.globalAlpha=.8;const y=V.y-V.h*.60;for(let i=0;i<8;i++){const a=i*TAU/8;L([[V.x+Math.cos(a)*90,y+Math.sin(a)*70],[V.x+Math.cos(a)*125,y+Math.sin(a)*98]],9,'#ffe03a')}g.restore()}
}};
const at2=(x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(r);f();g.restore()};
const CAM=[[0,1,540,1110],[3.7,1,540,1110],[4.05,1.35,400,1270],[4.45,1.35,400,1270],[4.8,1,540,1110],[7.1,1,540,1110],[7.4,1.3,400,1230],[7.8,1.3,400,1230],[8.1,.95,540,1060],[11.3,.95,540,1060],[11.65,1.2,420,1180],[12.05,1.2,420,1180],[12.5,.8,540,1080],[16.1,.8,540,1080],[16.9,.85,540,1160],[17.6,.85,540,1160],[19.3,1.0,540,1180],[20.7,1.05,540,1180],[21,.88,540,1080],[21.8,1,540,1110],[22.5,1.12,620,1180],[24,1.12,620,1180],[24.25,1.15,480,1180],[24.6,1,540,1110],[28,1,540,1110]];
function draw(t){let c=key(t,CAM),sh=0;const hit=(b,p,d=.3)=>{if(t>=b&&t<b+d)sh=Math.max(sh,p*(1-(t-b)/d))};hit(RUG+.75,20);hit(SOFA+.5,28);hit(DOG+.35,14);hit(MAN+.4,18);hit(BURP,60,.6);if(t>12.1&&t<ROOM+.6)sh=Math.max(sh,9);
  [Z,CX,CY]=c;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.translate(W/2+Math.sin(t*91)*sh,H/2+Math.cos(t*77)*sh);g.scale(Z,Z);g.translate(-CX,-CY);CONTACT=1;SC.room(t);g.setTransform(1,0,0,1,0,0);post();
  txt('it cleans',540,300,120,'#fff',-.03,pop(t,.12,1.5));txt('EVERYTHING',540,430,140,'#ffe03a',-.03,pop(t,.45,1.5));txt('hic',800,640,100,'#fff',.1,pop(t,HIC[0],HIC[0]+.35));txt('hic',270,600,120,'#fff',-.1,pop(t,HIC[1],HIC[1]+.4));
  txt('BUUURP',540,420,190,'#b6ff5a',-.05,pop(t,BURP+.02,21.7));txt('WOOF',360,480,130,'#fff',-.08,pop(t,WOOF,WOOF+.5));txt('AAAH',800,520,130,'#fff',.08,pop(t,AAH,AAH+.65))}
