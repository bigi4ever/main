// "I just want my sandwich" - deterministic: draw(t). Ends exactly where it starts.
const DUR=28;
const S=[[0,'kitchen'],[3.4,'toilet'],[6.2,'peak'],[8.7,'sea'],[11.2,'moon'],[18.2,'fall'],[20.6,'crash'],[22.8,'moon2'],[25.8,'land']];
const NOTES=[{t:.55,d:.65,who:'man',f:165,v:'a'},{t:2.05,d:.5,who:'dog',f:520,v:'o'},{t:4,d:.5,who:'man',f:165,v:'a'},{t:5.35,d:.3,who:'man',f:260,v:'a'},{t:6.75,d:.45,who:'man',f:175,v:'a'},{t:9.3,d:.45,who:'man',f:175,v:'a'},
 {t:12.1,d:.45,who:'man',f:165,v:'a'},{t:14.15,d:.75,who:'man',f:230,v:'a'},{t:18.95,d:1.2,who:'dog',f:392,v:'a'},{t:25.35,d:.42,who:'man',f:300,v:'a'},{t:25.8,d:.45,who:'man',f:250,v:'a'},{t:22.1,d:.4,who:'burp',f:70,v:'a'}];
const PUSH=[16.25,16.75,17.25],SHOVE=[24.2,24.65,25.1];
window.META={DUR,S,NOTES,PUSH,SHOVE};
const sing=singer(NOTES),seg=(t,a,b)=>sm((t-a)/(b-a)),grad=(a,b)=>{const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(-60,-60,1200,2040)};
const star=(n,k)=>{for(let i=0;i<n;i++){const r=v=>{const q=Math.sin(i*91.7+v*47.3)*9999;return q-Math.floor(q)};E(r(1)*1080,(r(2)*1900+k*r(3))%1900,2+r(4)*5,undefined,'#fff',0)}};
const eat=(u,o)=>{const q=seg(u,0,.4);o.food=[0,mix(-150,-262,q)];o.l=[-98,mix(-135,-246,q)];o.r=[98,mix(-135,-246,q)];o.m=q>.5?1:0;o.shut=1};
const hold=(o,y=-150)=>{o.food=[0,y];o.l=[-98,y+15];o.r=[98,y+15]};
function table(){RR(-40,1290,1160,64,18,'#d9985a',13);g.fillStyle='#b9763d';g.fillRect(110,1354,90,640);g.fillRect(880,1354,90,640);g.strokeStyle=K;g.lineWidth=12;g.strokeRect(110,1354,90,640);g.strokeRect(880,1354,90,640);RR(-40,1290,1160,64,18,'#d9985a',13)}
function room(){SHADE=1;grad('#a5ead6','#4fa596');for(let i=0;i<8;i++){g.fillStyle='rgba(255,255,255,.13)';g.fillRect(i*150-20,-60,72,1500)}for(let i=0;i<8;i++)for(let j=0;j<11;j++){g.save();g.translate(i*150+16+75,j*140+(i%2)*70);g.rotate(.78);g.fillStyle='rgba(20,90,80,.13)';g.fillRect(-9,-9,18,18);g.restore()}
  // floor boards
  const f=g.createLinearGradient(0,1540,0,1980);f.addColorStop(0,'#c98f55');f.addColorStop(1,'#f0c78b');g.fillStyle=f;g.fillRect(-60,1560,1200,420);for(let i=0;i<5;i++)L([[-60,1600+i*i*22],[1140,1600+i*i*22]],5,'rgba(90,45,15,.4)');for(let i=0;i<14;i++)L([[i*100-60,1560+(i%3)*30],[540+(i*100-600)*1.5,1980]],3,'rgba(90,45,15,.22)');RR(-60,1510,1200,56,0,'#f4fff9',10);
  // counter, plant, lamp
  RR(-60,1130,330,400,14,'#e8f1ee',10);RR(-80,1100,370,44,12,'#c98f55',10);L([[110,1160],[110,1500]],6,'rgba(40,40,80,.4)');E(80,1300,10,10,'#8a93a8',5);E(140,1300,10,10,'#8a93a8',5);
  RR(870,1150,240,380,14,'#e8f1ee',10);RR(850,1120,280,44,12,'#c98f55',10);for(const[a,b]of[[-46,-120],[-16,-160],[20,-150],[50,-110]]){g.beginPath();g.moveTo(975,1040);g.quadraticCurveTo(975+a*1.6,1010+b*.6,975+a*1.5,1010+b);g.quadraticCurveTo(975+a*.4,1000+b*.5,975,1040);P('#4fb05a',9)}RR(930,1035,90,86,14,'#e8734f',10);
  RR(58,368,274,324,14,'#fff',12);{const q=g.createLinearGradient(0,380,0,680);q.addColorStop(0,'#6fc3ff');q.addColorStop(1,'#e2f6ff');RR(78,388,234,284,6,null,0);g.fillStyle=q;g.fill()}E(260,440,30,30,'#fff3b0',0);E(140,520,40,20,'rgba(255,255,255,.9)',0);E(170,508,34,24,'rgba(255,255,255,.9)',0);g.beginPath();g.moveTo(78,640);g.quadraticCurveTo(180,580,312,630);g.lineTo(312,672);g.lineTo(78,672);g.fillStyle='#7fcf62';g.fill();L([[195,384],[195,676]],12,'#fff');L([[78,530],[312,530]],12,'#fff');g.strokeStyle=K;g.lineWidth=7;g.strokeRect(78,388,234,284);
  RR(778,418,254,214,12,'#c98f55',12);RR(800,440,210,170,6,'#cfefff',7);g.beginPath();g.moveTo(803,606);g.lineTo(870,500);g.lineTo(920,565);g.lineTo(955,520);g.lineTo(1007,606);g.closePath();g.fillStyle='#58b356';g.fill();E(960,480,18,18,'#ffd23a',0);
  g.beginPath();g.moveTo(395,-60);g.lineTo(380,60);g.lineTo(450,110);g.lineTo(470,175);g.lineTo(545,130);g.lineTo(600,190);g.lineTo(640,115);g.lineTo(715,70);g.lineTo(690,-60);g.closePath();P('#1f2a60',12);for(const[a,b]of[[470,40],[560,70],[630,20],[520,20],[600,110]])E(a,b,5,5,'#fff',0);
  dof(3.5);
  g.save();g.globalCompositeOperation='screen';const q=g.createLinearGradient(200,400,760,1500);q.addColorStop(0,'rgba(255,245,190,.42)');q.addColorStop(1,'rgba(255,245,190,0)');g.fillStyle=q;g.beginPath();g.moveTo(80,390);g.lineTo(312,390);g.lineTo(1010,1500);g.lineTo(420,1500);g.closePath();g.fill();g.restore()}
function moonBg(){grad('#141233','#2b2560');star(70,0);E(820,330,150,150,'#3f8ee8',12);g.save();g.beginPath();g.arc(820,330,144,0,TAU);g.clip();for(const[a,b,c,d]of[[770,270,70,46],[880,360,60,70],[760,420,50,26]])E(a,b,c,d,'#6cc04a',0);E(860,240,60,16,'#fff',0);g.restore();
  glow(230,560,560,'rgba(150,70,220,.38)');glow(760,1010,520,'rgba(40,120,255,.30)');glow(820,330,300,'rgba(110,190,255,.55)');g.save();g.beginPath();g.arc(820,330,150,0,TAU);g.clip();{const q=g.createLinearGradient(700,220,950,460);q.addColorStop(.35,'rgba(0,0,30,0)');q.addColorStop(1,'rgba(0,0,40,.62)');g.fillStyle=q;g.fillRect(660,170,320,320)}g.restore();dof(2);
  g.beginPath();g.moveTo(-60,1380);g.quadraticCurveTo(480,1215,890,1300);g.quadraticCurveTo(985,1325,960,1420);g.quadraticCurveTo(930,1520,980,1640);g.quadraticCurveTo(900,1800,860,2040);g.lineTo(-60,2040);g.closePath();P('#d9d5e8',14);g.save();g.clip();{const q=g.createLinearGradient(0,1250,300,1950);q.addColorStop(0,'rgba(255,255,255,.35)');q.addColorStop(1,'rgba(50,30,110,.55)');g.fillStyle=q;g.fillRect(-60,1200,1200,840)}for(let i=0;i<90;i++)E(R(i,1)*960,1330+R(i,2)*620,3+R(i,3)*7,2+R(i,3)*4,i%2?'rgba(90,80,130,.32)':'rgba(255,255,255,.4)',0);g.restore();for(const[a,b,c,d]of[[180,1520,90,34],[520,1620,120,42],[760,1460,60,22],[300,1780,80,30],[640,1830,70,26]]){E(a,b,c,d,'#a39cc0',10);g.beginPath();g.ellipse(a,b+4,c-8,d-6,0,.2,Math.PI-.2);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=6;g.stroke()}}
const poof=(x,y,u,n=8,z=1)=>{if(u<0||u>1)return;g.save();g.filter='blur(9px)';for(let i=0;i<n*3;i++){const a=R(i,7)*TAU,q=.5+R(i,8)*.6;g.globalAlpha=(1-u)*.62;E(x+Math.cos(a)*(50+Math.sqrt(u)*330*q)*z,y-u*70*R(i,9)+Math.sin(a)*(24+Math.sqrt(u)*90*q)*z,(26+u*52*R(i,4)+12)*z,undefined,i%3?'#f3ead8':'#fff',0)}g.restore()};
const SC={
kitchen(t,u){room();const o={t,look:[0,0]};
  if(u<1.35){eat(u,o);if(u<.4)o.slime=0}else{hold(o,-262+seg(u,1.35,1.55)*70);o.m=0;o.mk=-.2;o.wide=1;o.look=u<1.75?[-1,.2]:u<2.2?[1,.2]:u<2.6?[-1,.2]:[0,0];o.brow=u>2.6?.35:null}
  let mx=540;if(u>2.75){const q=(u-2.75)/.65;mx=540-q*q*0;o.y=q*q*700;o.look=[0,0]}
  man(mx,1300+(o.y||0),1.12,o);
  const up=a=>back((u-a)/.28);
  table();if(u<2.75||1)E(540,1290,150,20,'#fff',9);
  if(u>1.3)cat(185,mix(1800,1305,up(1.3)),.95,{t,look:[.9,-.25],flip:0,tail:0});if(u>1.65)dog(890,mix(1900,1305,up(1.65)),.95,{t,look:[-.9,-.1],big:1,tongue:1,drool:1,tail:0});
  RR(-40,1290,1160,64,18,'#d9985a',13)},
toilet(t,u){grad('#bfe3f5','#94c9e6');for(let i=0;i<9;i++)L([[-60,i*150],[1140,i*150]],5,'rgba(255,255,255,.6)');for(let i=0;i<9;i++)L([[i*140-20,-60],[i*140-20,1500]],5,'rgba(255,255,255,.6)');for(let i=0;i<9;i++)for(let j=0;j<11;j++){const q=g.createLinearGradient(0,j*150,0,j*150+150);q.addColorStop(0,'rgba(255,255,255,.28)');q.addColorStop(.5,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(i*140-16,j*150+4,132,142)}{const q=g.createLinearGradient(0,1500,0,1980);q.addColorStop(0,'#5d8aa8');q.addColorStop(1,'#9cc3da');g.fillStyle=q;g.fillRect(-60,1500,1200,500)}for(let i=0;i<9;i++)L([[540+(i-4)*110,1500],[540+(i-4)*260,1980]],4,'rgba(255,255,255,.3)');L([[-60,1590],[1140,1590]],4,'rgba(255,255,255,.3)');L([[-60,1730],[1140,1730]],4,'rgba(255,255,255,.3)');L([[-60,1500],[1140,1500]],12,K);dof(3);glow(330,1000,620,'rgba(255,250,220,.45)');contact(330,1500,230,34);contact(900,1520,300,34);E(330,1560,260,56,'#ff9ed2',11);
  // tub + curtain, right
  const c=seg(u,1.35,1.6);L([[640,330],[1140,330]],24,K);L([[640,330],[1140,330]],10,'#dfe6f2');if(c>0)dog(900,1290,.86,{t,look:[-.9,.1],big:1,tongue:1,shower:1,tail:0});const cw=mix(430,90,c);g.beginPath();g.moveTo(1130-cw,336);g.lineTo(1130,336);g.lineTo(1130,1210);for(let i=0;i<=6;i++)g.lineTo(1130-cw*i/6,1210+(i%2)*22);g.closePath();P('#ff9ed2',12);for(let i=1;i<6;i++)L([[1130-cw*i/6,350],[1130-cw*i/6,1200]],6,'#e274b2');RR(640,1200,520,310,50,'#fff',13);
  // toilet
  const lid=sm((u-1.8)/.12);RR(165,330,330,320,18,'#fff',13);if(lid>0){RR(185,350,290,280,8,'#5d7f99',9);g.save();g.beginPath();g.rect(190,355,280,270);g.clip();cat(330,632,.56,{t,look:[0,1],tail:0});g.restore()}
  {const w=300*(1-lid*1.32);g.beginPath();g.moveTo(180,345);g.lineTo(180+w,345+lid*-26);g.lineTo(180+w,635+lid*26);g.lineTo(180,635);g.closePath();P('#dff3ff',12);if(lid<.3){L([[225,480],[300,395]],10,'#fff');L([[245,520],[350,400]],10,'#fff')}}
  RR(180,1000,300,270,24,'#fff',13);RR(168,966,324,38,14,'#f1f5fb',12);
  const o={t,legs:1,look:[0,0]};if(u<.45){hold(o);o.mk=1;o.look=[0,.6];o.shut=u<.25}else if(u<1.4){eat(u-.45,o)}else{hold(o,-190);o.wide=1;o.mk=-.3;o.look=u<1.8?[1,-.2]:u<2.1?[-.1,-1]:[0,0];if(u>1.9)o.m=sing('man',t)}
  const e=u>2.35?(u-2.35)*0:0;RR(228,1260,206,180,60,'#fff',13);man(330,1300,1,o);g.beginPath();g.ellipse(330,1310,150,34,0,0,Math.PI);P('#fff',12)},
peak(t,u){grad('#6fb8f0','#dff2ff');for(const[a,b,c]of[[120,1500,420],[960,1560,460]]){g.beginPath();g.moveTo(a-c,1980);g.lineTo(a,b-c);g.lineTo(a+c,1980);g.closePath();P('#8fa6c9',12);g.beginPath();g.moveTo(a-c*.24,b-c*.66);g.lineTo(a,b-c);g.lineTo(a+c*.24,b-c*.66);g.lineTo(a+c*.08,b-c*.74);g.lineTo(a-c*.06,b-c*.62);g.closePath();P('#fff',9)}{const q=g.createLinearGradient(0,1200,0,1980);q.addColorStop(0,'rgba(223,242,255,0)');q.addColorStop(1,'rgba(223,242,255,.85)');g.fillStyle=q;g.fillRect(-60,1200,1200,800)}
  glow(860,240,420,'rgba(255,240,180,.9)');E(860,240,64,64,'#fff6cf',0);
  const cloud=(x,y,z)=>{for(const[a,b,r]of[[-70,0,50],[0,-24,70],[75,4,48]])E(x+a*z,y+b*z,r*z,undefined,'#fff',0)};cloud(200+u*30,420,1);cloud(860-u*20,620,1.2);dof(3.5);
  const up=a=>back((u-a)/.3);if(u>1.1)cat(238,mix(1900,1455,up(1.1)),.86,{t,look:[.9,-.6],beanie:1});if(u>1.4)dog(858,mix(1950,1470,up(1.4)),.86,{t,look:[-.9,-.6],big:1,tongue:1,beanie:1});
  g.beginPath();g.moveTo(100,1980);g.lineTo(330,1420);g.lineTo(440,1335);g.lineTo(540,1300);g.lineTo(640,1335);g.lineTo(750,1420);g.lineTo(980,1980);g.closePath();P('#7488b5',13);g.beginPath();g.moveTo(310,1470);g.lineTo(440,1335);g.lineTo(540,1300);g.lineTo(640,1335);g.lineTo(770,1470);g.lineTo(690,1440);g.lineTo(630,1520);g.lineTo(560,1450);g.lineTo(480,1530);g.lineTo(410,1440);g.closePath();P('#fff',11);
  const o={t,beanie:1,legs:1,look:[0,0]};if(u<.45){hold(o);o.gr=1}else if(u<1.15)eat(u-.45,o);else{hold(o,-185);o.wide=1;o.gr=1;o.look=u<1.4?[-1,.4]:u<1.8?[1,.4]:[0,0];o.brow=u>1.8?.35:null}
  man(540+Math.sin(t*60)*4,1310,1,o);for(let i=0;i<34;i++){const q=(i*.137+u*(.35+(i%5)*.07))%1;E((i*197+u*260)%1140-30,q*1980,6+(i%4)*3,undefined,'#fff',0)}
  if(u>1.1)poof(238,1450,(u-1.15)/.5,6,.6);if(u>1.4)poof(858,1470,(u-1.45)/.5,6,.6)},
sea(t,u){grad('#35b6e0','#0e4f93');for(let i=0;i<5;i++){g.globalAlpha=.16;g.beginPath();g.moveTo(120+i*210,-60);g.lineTo(230+i*210,-60);g.lineTo(60+i*260+Math.sin(t+i)*40,1700);g.lineTo(-120+i*260,1700);g.closePath();g.fillStyle='#fff';g.fill()}g.globalAlpha=1;
  g.beginPath();g.moveTo(-60,1560);g.quadraticCurveTo(300,1480,560,1540);g.quadraticCurveTo(860,1600,1140,1520);g.lineTo(1140,2040);g.lineTo(-60,2040);g.closePath();P('#f0d79a',13);for(const[x,c]of[[120,'#ff6f7d'],[985,'#b45cff']])for(let i=-1;i<2;i++)limb([[x,1600],[x+i*30+Math.sin(t*2+i)*16,1480],[x+i*70+Math.sin(t*2+i)*30,1370]],24,c);dof(2.5);glow(540,60,760,'rgba(200,250,255,.5)');CONTACT=0;
  const bob=Math.sin(t*3)*16,o={t,snorkel:1,legs:2,look:[0,0]};if(u<.45){hold(o);o.mk=1}else if(u<1.15)eat(u-.45,o);else{hold(o,-180);o.wide=1;o.mk=-.4;o.look=u<1.4?[-1,0]:u<1.75?[1,0]:[0,1]}
  man(540,1230+bob,1,o);
  const q1=back((u-1.1)/.35)*(u>1.1),q2=back((u-1.4)/.35)*(u>1.4);if(q1)cat(mix(-260,190,q1),1240-bob,.8,{t,bowl:1,look:[.9,-.1],rot:.08});if(q2)dog(mix(1360,890,q2),1290+bob*.6,.8,{t,goggles:1,look:[-.9,0],big:0,tongue:1,rot:-.1,flap:.35});
  const q3=back((u-1.75)/.3)*(u>1.75);if(q3){g.save();g.translate(540,mix(1980,1500,q3));g.beginPath();g.moveTo(80,0);g.lineTo(160,-55);g.lineTo(160,55);g.closePath();P('#ff8b2b',10);E(0,0,105,66,'#ffb226',11);eyes(-24,-22,28,28,{look:[0,-.9]});mouth(-20,28,20,.35);g.restore()}
  for(let i=0;i<16;i++){const q=(i*.21+u*.42)%1;const z=8+(i%4)*7;E(100+i*61+Math.sin(q*9+i)*16,1800-q*1900,z,undefined,'rgba(255,255,255,.35)',5)}},
moon(t,u){moonBg();const o={t,legs:1,helmet:1,look:[0,0]};let sx=null,sy=0,rot=0;
  const cu=back((u-1.95)/.35)*(u>1.95),du=back((u-2.25)/.35)*(u>2.25);
  // they rise from behind the horizon, then sit down beside him
  const near=u>3.6;if(cu&&!near)cat(190,mix(1700,1330,cu),.72,{t,helmet:1,look:[.9,-.1]});
  if(!near){g.save();g.beginPath();g.moveTo(-60,1380);g.quadraticCurveTo(480,1215,890,1300);g.lineTo(890,2040);g.lineTo(-60,2040);g.closePath();g.restore()}
  if(du&&!near)dog(840,mix(1750,1320,du),.66,{t,helmet:1,look:[-.9,0],big:1,tongue:1});
  if(u<.5){hold(o);o.mk=1;o.look=[Math.sin(u*14),0]}else if(u<.85){const q=seg(u,.5,.85);o.food=[0,mix(-150,-262,q)];o.l=[-98,mix(-135,-246,q)];o.r=[98,mix(-135,-246,q)];o.m=1;o.shut=1}
  else if(u<1.95){const k=[1.0,1.3,1.6].reduce((a,b)=>Math.max(a,1-Math.abs(u-b)/.12),0);const y=-236-Math.max(0,k)*30;o.food=[0,y-14];o.l=[-98,y];o.r=[98,y];o.m=u<1.4?1:0;o.mk=-.4;o.look=[0,.9];o.shut=u<1.05;o.brow=.2}
  else if(u<2.95){hold(o);o.wide=1;o.mk=-.4;o.look=u<2.3?[-1,.1]:u<2.7?[1,.1]:[0,0]}
  else if(u<3.75){hold(o,-140);o.tears=1;o.m=Math.max(.05,sing('man',t));o.shut=1;o.brow=.4}
  if(!near)man(520,1300,.92,o);
  else{ // handover: man left, cat right by the edge, dog in the middle
    const v=u-3.6,off=PUSH.map(a=>seg(t,a,a+.12)).reduce((a,b)=>a+b,0);o.look=[.9,.3];o.mk=-.5;o.tears=v<1;
    const give=seg(v,.05,.45);const px=mix(420,770,give)+off*52,fallT=t-(PUSH[2]+.12);
    if(v<.75){o.l=[-90,-60];o.r=[mix(98,250,give),-120]}else{o.l=[-90,-40];o.r=[100,-40];if(t>PUSH[0]){o.wide=1;o.tears=0;o.m=t>PUSH[2]+.1?.8:0;o.mk=-.6}}
    dog(505,1318,.6,{t,helmet:1,big:t<PUSH[0]||t>PUSH[2],look:t<PUSH[2]+.15?[.8,.2]:[.9,.7],tongue:t<PUSH[2],m:t>PUSH[2]+.12?.25:0,sq:Math.abs(Math.sin(t*14))*.05*(v<1.4)});
    man(230,1330,.86,o);
    const lean=t>PUSH[0]-.35;const look=v<.9?[.2,.9]:t<PUSH[0]-.25?[-.95,0]:t<PUSH[2]?[-.95,0]:[-.95,0];
    let ix=px,iy=1262,r=0;if(fallT>0){ix=px+fallT*170;iy=1262+fallT*fallT*2600;r=fallT*5}
    const pawX=t<PUSH[0]-.35||t>PUSH[2]+.5?null:[(ix>940?930:ix)-105-745+0,-54];
    cat(680,1300,.62,{t,helmet:1,look,lid:.45,tail:0});
    sandwich(ix,iy,.8,{rot:r});if(pawX){const q=PUSH.reduce((a,b)=>Math.max(a,t>=b-.06&&t<b+.2?1-Math.abs(t-b-.05)/.15:0),0);limb([[735,1225],[770,1190],[Math.min(px,930)-92+q*14,1246]],24,'#a7aed6');E(Math.min(px,930)-86+q*14,1248,25,22,'#f4f4ff',9)}}},
fall(t,u){const e=seg(u,.55,1.1);grad(e<.5?'#141233':'#2b4fa8',e<.5?'#2b2560':'#7cc0f2');star(60,-u*1500+4000);for(let i=0;i<22;i++){const x=(i*173)%1080,y=1980-((i*311+u*4200)%2200);L([[x,y],[x,y+150]],7,'rgba(255,255,255,.45)')}
  E(540,mix(2700,2140,u/2.4),900,mix(640,700,u),'#3f8ee8',14);
  g.save();g.beginPath();g.ellipse(540,mix(2700,2140,u/2.4),894,mix(640,700,u),0,0,TAU);g.clip();for(const[a,b,c]of[[260,330,200],[760,260,240],[520,480,180]])E(a,mix(2700,2140,u/2.4)-700+b,c,c*.4,'#6cc04a',0);for(const[a,b,c]of[[420,240,150],[860,400,160]])E(a,mix(2700,2140,u/2.4)-700+b,c,c*.2,'rgba(255,255,255,.85)',0);g.restore();dof(2);CONTACT=0;
  const sy=mix(420,820,u/2.4),sx=560+Math.sin(u*9)*18;
  if(e>0){glow(sx,sy-60,520,'rgba(255,150,40,.75)',e);for(let i=0;i<22;i++){const q=(t*1.9+R(i,1))%1;E(sx+(R(i,2)-.5)*300*(1+q),sy-60-q*620,7*(1-q)+2,undefined,i%2?'#ffd23a':'#ff7a1f',0)}g.save();g.translate(sx,sy);for(const[c,z]of[['#ff5a1f',1],['#ffb226',.72],['#fff2a8',.42]]){g.beginPath();g.moveTo(-170*z,20);for(let i=0;i<=6;i++)g.lineTo((-170+i*56)*z,(i%2?-190:-330-Math.sin(t*40+i)*60)*z*e);g.lineTo(170*z,20);g.quadraticCurveTo(0,190*z,-170*z,20);P(c,z===1?11:0)}g.restore()}
  sandwich(sx,sy,1.15,{rot:Math.sin(u*8)*.25,toast:u>1.05});
  if(u>.55){const q=(u-.55)/1.6,y=mix(-300,2300,q);dog(mix(300,330,q)+Math.sin(t*20)*8,y+330,.92,{t,flap:1,m:.95,rot:Math.PI*.92,look:[.3,-.5],big:0})}},
crash(t,u){room();const L1=.35,EATT=1.0;const o={t,look:[0,-1],big:1,tail:0,tongue:0,m:u<EATT+.05?.95:0};
  E(540,1290,150,20,'#fff',9);let y=1300;if(u<L1){y=mix(-200,1300,(u/L1)**2);o.flap=1;o.m=.9}else o.sq=-Math.sin((u-L1)*20)*.2*Math.exp(-(u-L1)*6);
  if(u>=EATT&&u<EATT+.5){o.sq=(o.sq||0)-.16*Math.sin((u-EATT)/.5*Math.PI);o.look=[0,0]}if(u>=EATT+.5){o.look=null;o.tongue=u>1.9?1:0;o.big=0;o.m=Math.max(0,sing('burp',t))*.6}
  for(let i=0;i<9;i++){const v=u-L1+(i%3)*.08;if(u>L1&&v<1.1){const d=i%2?1:-1;RR(540+d*(150+i*34)+d*v*170,60+(i*53)%150+v*v*1700,44,34,6,'#c9b48c',8)}}
  dog(540,y,1.12,o);if(u>.7&&u<EATT+.02)sandwich(540,mix(-150,930,((u-.7)/.32)**1.4),1,{toast:1});
  table();if(u>=EATT+.02&&u<EATT+.25)for(let i=0;i<8;i++){const a=i/8*TAU,q=190+(u-EATT)*500;L([[540+Math.cos(a)*q,900+Math.sin(a)*q],[540+Math.cos(a)*(q+60),900+Math.sin(a)*(q+60)]],15,'#ffe03a')}
  poof(540,1280,(u-L1)/.6,9,1.1);
  if(u>1.5&&u<2.2){const v=(u-1.5)/.7;g.globalAlpha=1-v;E(690+v*120,840-v*90,40+v*30,undefined,'#a8e07f',9);E(740+v*150,800-v*130,26+v*20,undefined,'#a8e07f',9);g.globalAlpha=1}},
moon2(t,u){moonBg();const off=SHOVE.map(a=>seg(t,a,a+.14)).reduce((a,b)=>a+b,0),f=t-(SHOVE[2]+.14);
  const o={t,legs:1,helmet:1,l:[-95,-30],r:[95,-30],mk:-.3,look:u<.45?[0,0]:[-1,.15],lid:u<1.2?.35:0,wide:t>SHOVE[0]};if(t>SHOVE[0]+.1)o.look=t<SHOVE[1]?[.8,.8]:[-1,.1];
  let x=680+off*72,y=1310;if(f>0){x+=f*180;y+=f*f*2400;o.rot=f*1.4;o.legs=2;o.m=1;o.l=[-190,-360];o.r=[190,-360]}else if(off>2)o.rot=.12;
  const blink=u>.95&&u<1.08;cat(300,1325,.92,{t,helmet:1,look:t<SHOVE[0]-.45?(u<.45?[0,0]:[.95,-.1]):[.95,-.1],shut:blink,lid:.45,tail:0});
  man(x,y,.86,o);
  if(t>SHOVE[0]-.4&&t<SHOVE[2]+.5){const q=SHOVE.reduce((a,b)=>Math.max(a,t>=b-.06&&t<b+.2?1-Math.abs(t-b-.05)/.15:0),0),hx=Math.min(x,840)-128+q*16;limb([[385,1190],[(385+hx)/2,1130],[hx,1215]],34,'#a7aed6');E(hx+4,1215,33,30,'#f4f4ff',10)}},
land(t,u){room();const A=.45,o={t,look:[0,0]};let y=1300;
  if(u<A){y=mix(-100,1300,(u/A)**2);o.m=1;o.l=[-190,-330];o.r=[190,-330];o.wide=1}
  else{o.sq=-Math.sin((u-A)*20)*.18*Math.exp(-(u-A)*6);o.wide=u<1.3;o.look=u<.75?[0,0]:[.8,.6];o.mk=-.3}
  const P1=.95,G=1.45;// dog returns the sandwich
  if(u>=P1&&u<G)o.look=[.2,1];if(u>=G){const q=seg(u,G,G+.35);o.food=[0,mix(0,-150,q)];o.l=[-98,mix(10,-135,q)];o.r=[98,mix(10,-135,q)];o.slime=1;o.look=[0,.7];o.mk=u>1.85?.6:-.2;o.lid=u>1.8?0:.35}
  man(540,y,1.12,o);table();E(540,1290,150,20,'#fff',9);
  if(u<2){const dd=u<P1-.12?0:u<P1+.1?1:0;dog(mix(905,1300,seg(u,1.7,2)),1305+seg(u,1.7,2.05)*500,.95,{t,look:[-.9,u<A?-.9:.1],big:1,tail:0,m:dd*.8,tongue:u>1.15?1:0})}
  if(u>=P1&&u<G){const q=cl((u-P1)/.22);sandwich(mix(840,540,q),mix(1010,1232,q)-Math.sin(q*Math.PI)*90,1.02,{slime:1,t,toast:0})}
  RR(-40,1290,1160,64,18,'#d9985a',13);poof(540,1280,(u-A)/.6,9,1.1)}
};
function draw(t){const[a,k]=S.filter(s=>t>=s[0]).pop(),u=t-a;let z=1,cx=540,cy=960,sh=0;const to=(q,Z,X,Y)=>{z=mix(z,Z,q);cx=mix(cx,X,q);cy=mix(cy,Y,q)};
  if(k==='kitchen'){to(1-seg(u,1.1,1.4),1.28,540,960);if(u>2.2&&u<2.75)to(1,1.0+.0,540,960)}
  if(k==='moon'){if(u<1.9)to(1,1.15,540,1010);if(t>PUSH[0]-.5&&t<PUSH[2]+.4)to(seg(t,PUSH[0]-.5,PUSH[0]-.2),1.55,760,1130)}
  if(k==='moon2'){if(u>.45&&u<SHOVE[0]-a-.1)to(seg(u,.45,1.3),1.22,480,1080)}
  if(k==='crash'&&u>=.35&&u<.65)sh=30*(1-(u-.35)/.3);if(k==='land'&&u>=.45&&u<.75)sh=30*(1-(u-.45)/.3);if(k==='land')to(seg(u,1.5,2.15),1.28,540,960);if(k==='fall')sh=6+u*4;
  for(const b of[12.2,12.5,12.8])if(t>=b&&t<b+.1)sh=10;if(sh)z=Math.max(z,1.04);
  cx=cl(cx,W/2/z,W-W/2/z);cy=cl(cy,H/2/z,H-H/2/z);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.translate(W/2+Math.sin(t*91)*sh,H/2+Math.cos(t*77)*sh);g.scale(z,z);g.translate(-cx,-cy);CONTACT=1;SC[k](t,u);
  g.setTransform(1,0,0,1,0,0);post();if(t<1.25){const q=1-sm((t-1.1)/.15);txt('one bite.',540,330,130,'#fff',-.03,q)}
  for(const b of[12.2,12.5,12.8])txt('bonk',b===12.5?800:270,b===12.5?560:620,92,'#ffe03a',b===12.5?.12:-.12,pop(t,b,b+.26));
  txt('GULP',540,420,170,'#ffe03a',-.05,pop(t,21.62,22.1))}
