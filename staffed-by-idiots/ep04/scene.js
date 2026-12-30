// Staffed By Idiots ep04 "Popcorn" - deterministic: draw(t). 120 bpm, one bar = 2 s.
const DUR=31.2,STAMP=30;
const PARTY=[[0,4],[6.5,12]],OPEN=[[4,6.1],[13.3,14.3]],COUCH=14.3,EATEN=20.5,BOOM=23.5;
// x, y, scale, pop time of every kernel except the hero
const CORN=[[300,1262,1,.05],[455,1296,1,2],[785,1296,1,2.5],[935,1262,1,.5],[385,1172,.84,6.5],[540,1158,.84,7],[700,1158,.84,6.75],[855,1172,.84,7.25]];
// hero's attempts: start, give-up, how far he gets
const TRY=[[.95,1.55,.45],[2.95,3.6,.7],[4.7,5.5,.35],[7.6,8.3,.85],[9.5,11.98,1.5]];
const GRABS=[14.9,15.9,16.9];
const NOTES=[];const po=(t,f,who='corn',d=.2)=>NOTES.push({t,d,who,f,v:'o'});
po(.05,392);po(.5,494);po(2,440);po(2.5,523);po(6.5,392);po(6.75,440);po(7,494);po(7.25,587);
po(8.5,392);po(8.75,392);po(9,494);po(9.25,494);
NOTES.push({t:1.5,d:.12,who:'hero',f:900,v:'o'},{t:3.55,d:.12,who:'hero',f:980,v:'o'},{t:5.1,d:.6,who:'kevin',f:98,v:'m'},{t:13.65,d:.45,who:'kevin',f:147,v:'a'},{t:11.35,d:.5,who:'mike',f:196,v:'m'},{t:12.62,d:.3,who:'mike',f:220,v:'o'},
 {t:14.45,d:.35,who:'corn',f:523,v:'a'},{t:15.55,d:.35,who:'corn',f:587,v:'a'},{t:16.55,d:.35,who:'corn',f:659,v:'a',scream:1},{t:18.75,d:.3,who:'hero',f:560,v:'o'},{t:19.75,d:.6,who:'hero',f:620,v:'a',scream:1},
 {t:24,d:.24,who:'corn',f:392,v:'o'},{t:24.5,d:.24,who:'corn',f:494,v:'o'},{t:25,d:.85,who:'big',f:330,v:'a'},{t:26,d:.24,who:'corn',f:440,v:'o'},{t:26.5,d:.24,who:'corn',f:523,v:'o'},{t:27,d:1.15,who:'big',f:392,v:'a'},{t:29.25,d:.35,who:'big',f:440,v:'a'});
window.META={DUR,PARTY,OPEN,CORN,TRY,GRABS,COUCH,EATEN,BOOM,NOTES};
const sing=singer(NOTES),font=z=>g.font=`900 ${z}px Inter`,PAL=['#ff2f8e','#23d5ff','#ffd21f','#7dff4a','#b45cff','#ff7a1f'];
const inR=(R,t)=>R.find(([a,b])=>t>=a&&t<b),door=t=>Math.max(...OPEN.map(([a,b])=>t<a?0:t<b?back((t-a)/.22):1-sm((t-b)/.3)));
const rnd=(i,n)=>{const v=Math.sin(i*127.1+n*311.7)*43758.5;return v-Math.floor(v)};
const effort=t=>{const a=TRY.find(([a,b])=>t>=a&&t<b);return a?a[2]*((t-a[0])/(a[1]-a[0]))**.8:0};
const puffs=[[-62,-52,56],[62,-52,56],[-84,-118,58],[84,-118,58],[-44,-176,60],[46,-178,60],[0,-96,82]];
function corn(x,y,s,o){ // o.pop 0 kernel .. 1 fluffy
  const p=o.pop,e=o.eff||0;g.save();g.translate(x,y);if(!o.noShadow)E(0,6,78*s*(p?1.2:1),13*s,'rgba(20,10,0,.3)',0);g.translate(0,-(o.jump||0));g.rotate(o.lean||0);
  const k=s*(p?back(p):1)*(1+e*.22);g.scale(k*(1-(o.sq||0)*.5),k*(1+(o.sq||0)));
  const lc=p?'#ffe7b0':'#e08a12',W=p?112:62,H=p?-105:-82,a=o.arm||0,w=o.wave||0;
  for(const d of[-1,1]){limb([[d*30,-22],[d*32,8]],13,lc);limb([[d*W*.8,H],[d*(W+48),H+mix(34,-6,a)],[d*(W+mix(16,52,a)),H+mix(62,-84,a)+d*w*26*a]],14,lc)}
  if(p){for(const[a,b,r]of puffs)E(a,b,r,r,'#fff8e6',11);for(const[a,b,r]of puffs)E(a,b,r-5,r-5,'#fff8e6',0);
    for(const[a,b,r]of[[-92,-140,26],[88,-60,24],[40,-205,26]]){g.beginPath();g.arc(a,b,r,.3,2.6);g.strokeStyle='#e9cf98';g.lineWidth=9;g.stroke()}
    E(-104,-84,13,17,'#ffc531',0);E(92,-150,15,11,'#ffc531',0)}
  else{g.beginPath();g.moveTo(0,-198);g.bezierCurveTo(64,-172,92,-96,76,-44);g.bezierCurveTo(62,6,-62,6,-76,-44);g.bezierCurveTo(-92,-96,-64,-172,0,-198);P(e>0?`rgb(255,${Math.round(178-e*85)},${Math.round(38+e*10)})`:'#ffb226',11);
    g.beginPath();g.moveTo(-9,-190);g.quadraticCurveTo(-44,-170,-54,-132);g.quadraticCurveTo(0,-168,54,-132);g.quadraticCurveTo(44,-170,9,-190);g.closePath();g.fillStyle='#fff0c4';g.fill();E(-48,-78,9,20,'rgba(255,255,255,.55)',0,.25)}
  if(o.band){const by=p?-172:-136;g.save();g.beginPath();if(p){for(const[a,b,r]of puffs)g.moveTo(a+r,b),g.arc(a,b,r-4,0,TAU)}else g.ellipse(0,-92,80,104,0,0,TAU);g.clip();g.fillStyle='#e8332c';g.fillRect(-150,by-16,300,32);L([[-150,by-17],[150,by-17]],7,K);L([[-150,by+17],[150,by+17]],7,K);g.restore();const q=p?92:62;for(const v of[-16,16]){L([[q,by],[q+42,by+v+Math.sin((o.t||0)*9+v)*6]],20,K);L([[q,by],[q+42,by+v+Math.sin((o.t||0)*9+v)*6]],10,'#e8332c')}}
  const fy=p?-118:-88,r=p?35:28;
  if(e>.12&&!o.open){for(const d of[-1,1]){L([[d*44,fy-15],[d*16,fy]],9,K);L([[d*44,fy+15],[d*16,fy]],9,K)}g.beginPath();g.moveTo(-24,fy+42);for(let i=1;i<=6;i++)g.lineTo(-24+i*8,fy+42+(i%2?-8:6));P(null,8);
    if(e>.55)for(const d of[-1,1])L([[d*50,fy-46],[d*62,fy-34],[d*56,fy-20]],6,'#c22a1c')}
  else{eyes(0,fy,r,r*1.04,{look:o.look||[0,0],wide:o.wide,shut:o.shut,brow:o.brow});const m=o.m||0;if(m>.05)mouth(0,fy+r*1.6,r*.95,m);else{g.beginPath();const q=o.mk==null?.7:o.mk;g.moveTo(-22,fy+r*1.65);g.quadraticCurveTo(0,fy+r*1.65+q*24,22,fy+r*1.65);P(null,8)}}
  if(o.sweat)for(const[a,b]of[[-70,0],[74,.5]]){const u=((o.t||0)*1.3+b)%1;g.save();g.translate(a,fy-40+u*70);g.beginPath();g.moveTo(0,-20);g.quadraticCurveTo(18,8,0,12);g.quadraticCurveTo(-18,8,0,-20);P('#7fd4ff',6);g.restore()}
  g.restore()}
function mike(x,y,o){ // DJ of the turntable
  g.save();g.translate(x,y-o.jump);g.rotate(o.lean);
  g.beginPath();g.roundRect(-78,-260,156,300,72);P('#e667c4');g.save();g.beginPath();g.roundRect(-73,-255,146,290,68);g.clip();g.fillStyle='#2a2f52';g.fillRect(-90,-105,180,170);g.restore();L([[-74,-105],[74,-105]],8,K);
  RR(-30,-86,64,28,6,'#fff',5);font(19);g.textAlign='center';g.fillStyle=K;g.fillText('MIKE',2,-65);
  eyes(0,-180,33,35,o);mouth(0,-128,30,o.m||0,o.fr);
  g.beginPath();g.arc(0,-200,88,Math.PI*1.04,Math.PI*1.96);g.strokeStyle=K;g.lineWidth=32;g.stroke();g.strokeStyle='#ffd21f';g.lineWidth=15;g.stroke();for(const d of[-1,1])RR(d*88-24,-222,48,74,20,'#ffd21f',10);
  g.restore()}
const boom=(x,y,u,s=1)=>{if(u<0||u>.3)return;for(let i=0;i<9;i++){const a=i/9*TAU,q=(90+u*330)*s;L([[x+Math.cos(a)*q,y+Math.sin(a)*q],[x+Math.cos(a)*(q+50*s*(1-u/.3)),y+Math.sin(a)*(q+50*s*(1-u/.3))]],14*s,i%2?'#fff':'#ffe03a')}};
function micro(t){
  const p=inR(PARTY,t),d=door(t),beat=t*2,bf=beat%1,bi=Math.floor(beat),pulse=p?Math.exp(-bf*5):0,e=effort(t),fin=t>=9.5&&t<12,done=t>=12,hush=(t>=1&&t<1.95)||(t>=3&&t<3.95)||(t>=7.6&&t<8.45);
  let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#c9d2e2');gr.addColorStop(1,'#8f9bb5');g.fillStyle=gr;g.fillRect(-60,-60,1200,2040);
  RR(48,170,984,850,46,'#aeb9d0',12);g.save();g.beginPath();g.roundRect(60,182,960,826,38);g.clip();
  if(d>.01){gr=g.createLinearGradient(0,180,0,1010);gr.addColorStop(0,'#ffe3a8');gr.addColorStop(1,'#ffc98a');g.fillStyle=gr;g.fillRect(60,182,960,830);RR(720,230,230,220,10,'#bfe9ff',11);
    const o={x:0,y:590,rot:0,look:[0,.7],lid:.4,brow:-6,m:sing('kevin',t),smile:0};
    if(t<7){const u=t-4;o.look=u<.45?[-.8,.6]:u<.75?[.8,.6]:[.1,.95];if(u>.75){o.squint=1;o.brow=14;o.y=590+sm((u-.75)/.3)*50}}else{o.lid=.05;o.smile=1;o.brow=-16;o.look=[Math.sin(t*8)*.5,.8]}
    kevin(t,o)}
  if(d<.985){const w=960*(1-d),pin=d*70;g.save();g.beginPath();g.moveTo(60,182);g.lineTo(60+w,182+pin);g.lineTo(60+w,1008-pin);g.lineTo(60,1008);g.closePath();P('#59637e',12);g.clip();g.translate(60,0);g.scale(1-d,1);RR(60,250,840,690,40,'#2b3350',11);g.fillStyle='#454f73';for(let i=0;i<19;i++)for(let j=0;j<15;j++){g.beginPath();g.arc(98+i*42+(j%2)*21,290+j*44,9,0,TAU);g.fill()}g.restore()}
  g.restore();
  RR(-40,1230,1160,760,0,'#77839f',12);
  // lights
  const on=done||(d>.05&&!p);
  if(p){g.globalCompositeOperation='multiply';g.fillStyle=hush||fin?'#4a4580':'#7a63b8';g.fillRect(-60,-60,1200,2040);if(!hush&&!fin){gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,PAL[bi%6]);gr.addColorStop(1,PAL[(bi+2)%6]);g.globalAlpha=.6;g.fillStyle=gr;g.fillRect(-60,-60,1200,2040);g.globalAlpha=1}
    g.globalCompositeOperation='screen';if(hush||fin){g.beginPath();g.moveTo(560,-60);g.lineTo(670,-60);g.lineTo(840,1380);g.lineTo(390,1380);g.closePath();g.globalAlpha=.55;g.fillStyle='#fff2b0';g.fill()}
    else for(let i=0;i<5;i++){const a=Math.PI/2+Math.sin(t*2.2+i*1.7)*.75;g.beginPath();g.moveTo(540,20);g.lineTo(540+Math.cos(a-.09)*2200,20+Math.sin(a-.09)*2200);g.lineTo(540+Math.cos(a+.09)*2200,20+Math.sin(a+.09)*2200);g.closePath();g.globalAlpha=.32;g.fillStyle=PAL[(bi+i)%6];g.fill()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  // glass turntable, spinning like a record
  E(615,1330,520,150,'#39415f',13);E(615,1305,520,150,'#d9f3ff',13);E(615,1305,430,118,'#bfe4f7',7);E(615,1305,300,80,'#d9f3ff',6);const sp=p&&!hush?t*1.6:Math.floor(t)*0+(hush?t*.4:0);for(let i=0;i<8;i++){const a=sp+i/8*TAU;L([[615+Math.cos(a)*330,1305+Math.sin(a)*90],[615+Math.cos(a)*405,1305+Math.sin(a)*112]],13,PAL[i%6])}
  // timer
  const left=t<4?12-Math.floor(t):t<6.5?8:t<12?Math.max(1,8-Math.floor((t-6.5)*1.4)):0;RR(720,1470,300,130,22,'#141a2e',12);font(92);g.textAlign='center';g.fillStyle=done&&t%.4<.2?'#ff4d4d':'#59ff8a';g.fillText('0:'+String(left).padStart(2,'0'),870,1568);
  // Mike + his mixer
  const drawMike=()=>{const o={jump:p&&!hush?Math.abs(Math.sin(beat*Math.PI))*24:0,lean:p&&!hush?Math.sin(beat*Math.PI)*.1:0,look:hush||fin?[1,-.3]:[.7,-.2],m:0,fr:false};if(d>.05&&t<13)o.look=[.5,-1],o.fr=true;const vib=t>=9.5&&t<12,el=sm((t-11.55)/.42);if(vib||p&&!hush){o.shut=1}if(vib){o.jump=Math.abs(Math.sin(beat*Math.PI))*12*(1-el);o.lean=Math.sin(beat*Math.PI)*.07*(1-el)+el*.16;o.m=sing('mike',t)}
    if(done){o.shut=0;o.wide=t<13.4;o.lean=t<12.5?.16:0;o.look=t<12.3?[0,0]:t<12.55?[.3,1]:[.9,-.5];o.fr=t<12.6;o.m=sing('mike',t)}
    mike(120,1420,o);
    RR(-30,1395,330,120,24,'#2a2f52',12);for(let i=0;i<2;i++)E(40+i*75,1455,25,25,PAL[(i+(p?bi:0))%6],8);font(38);g.textAlign='center';g.fillStyle='#fff';g.fillText('STOP',222,1478);const dn=t>=11.96&&t<13.2;g.beginPath();g.ellipse(222,1398,58,dn?14:40,0,Math.PI,0);g.closePath();P('#ff3030',10);
    if(t>=9.5&&t<12.5)limb([[178,1330-o.jump],[222+el*4,mix(1290,1378,el)],[mix(255,190,el),mix(1215,1262,el)]],18,'#e667c4');else if(done)limb([[185,1330],[262,1300],[mix(285,250,.5+.5*Math.sin(t*9)),1215]],18,'#e667c4');else{const sx=mix(230,275,.5+.5*Math.sin(beat*Math.PI*2)*(p&&!hush?1:0));limb([[185,1330-o.jump],[235,1280],[sx,1345]],18,'#e667c4')}}
  // cast
  const dance=p&&!hush&&!fin;
  const st=(i,c)=>{const pt=c[3],o={t,pop:cl((t-pt)/.22),m:0,look:[0,0],mk:.7};
    if(t>=pt&&t<pt+.3)o.m=1;else if(o.pop&&p)o.m=sing('corn',t);
    if(dance){const s=Math.sin((beat+i*.13)*Math.PI);o.lean=s*.14;o.jump=Math.abs(s)*(t>6?58:34);o.arm=1;o.wave=Math.cos(beat*Math.PI);o.look=[s*.5,-.1];o.sq=(Math.abs(s)-.5)*.12}
    else{const dx=cl((615-c[0])/180,-1,1);o.look=[dx,c[1]<1200?.6:.1]}
    if(t>1.5&&t<1.95||t>3.55&&t<3.95||t>8.25&&t<8.45){o.mk=-.3}
    if(t>=8.45&&t<9.5){o.look=[cl((615-c[0])/180,-1,1),c[1]<1200?.6:.1]}
    if(fin){o.wide=t>10.8;o.lean=cl((615-c[0])/400,-1,1)*.16*sm((t-9.5)/2);o.mk=t>10.8?0:.6;if(t>11.6)o.jump=Math.abs(Math.sin(t*20+i))*10}
    if(d>.05&&t<7){o.look=[(540-c[0])/500,-.95];o.mk=0;o.wide=1;o.arm=o.pop?1:0;o.wave=i%2?1:-1}
    if(done){if(t<13.3){o.look=t<12.3?[0,-.2]:[-.95,.25];o.wide=t<12.3;o.brow=t<12.3?null:-.35;o.mk=t<12.3?0:-.8;o.m=0}else{o.look=[0,-.9];o.mk=0;o.wide=1}}
    return o};
  const order=CORN.map((c,i)=>[c,i]).sort((a,b)=>a[0][1]-b[0][1]);
  for(const[c,i]of order)corn(c[0],c[1],c[2],st(i,c));
  for(const c of CORN)boom(c[0],c[1]-95*c[2],t-c[3]);
  const h={t,pop:0,band:1,eff:e,m:sing('hero',t),look:[0,0],mk:.7};let hx=615,hy=1340;
  if(dance&&!e){const s=Math.sin(beat*Math.PI);h.lean=-s*.14;h.jump=Math.abs(s)*30;h.arm=1;h.wave=s}
  if(e){hx+=Math.sin(t*88)*e*7;h.sq=e*.1+Math.sin(t*60)*e*.03;h.arm=0;h.sweat=e>.4}
  if(t>1.5&&t<1.95||t>3.6&&t<4||t>8.3&&t<8.5){h.look=[0,.1];h.mk=-.8;h.sq=-.1}
  if(d>.05&&t<7){if(!e){h.look=[-.1,-.95];h.mk=0;h.wide=1}}
  if(done){h.look=t<12.3?[0,.4]:t<13.3?[-.95,0]:[0,-.9];h.mk=-1;h.brow=.35;h.sq=-.12*Math.exp(-(t-12)*2)-.05;h.lean=-.06}
  if(!on&&e){gr=g.createRadialGradient(hx,1240,20,hx,1240,260);gr.addColorStop(0,`rgba(255,190,60,${.5*cl(e)})`);gr.addColorStop(1,'rgba(255,190,60,0)');g.fillStyle=gr;g.fillRect(300,900,640,600)}
  corn(hx,hy,.9,h);drawMike();
  const pf=t-8.25;if(pf>0&&pf<.6){g.globalAlpha=1-pf/.6;for(let i=0;i<3;i++)E(700+pf*150+i*26,1300-pf*50-i*12,18+pf*36,18+pf*30,'#f0f0f0',7*(1-pf/.6));g.globalAlpha=1}
  const say=(a,b,s,x,y,z,c,r=0)=>txt(s,x,y,z,c,r,pop(t,a,b));
  CORN.forEach((c,i)=>say(c[3]+.02,c[3]+.45,'POP!',cl(c[0],190,890),c[1]-300-(i%2)*30,i<4?100:84,PAL[i%6],(i%2?1:-1)*.1));
  say(1.5,2,'pip.',760,1090,64,'#fff',.06);say(3.55,4,'pip.',760,1090,58,'#fff',.06);say(8.25,8.5,'pfft.',800,1110,66,'#fff',.06);
  say(8.5,9,'YOU CAN',540,640,130,'#fff',-.04);say(9,9.5,'DO IT!',540,640,150,'#ffe03a',.04);
  say(12.62,13.25,'oops.',250,1010,120,'#fff',-.06);
  for(const a of[12,12.3,12.9])say(a,a+.3,'BEEP',540,480,190,'#ff4d4d',a===12.3?.05:-.05);
  say(5.1,5.95,'hmm.',800,370,96,'#fff',.08);
}
function sofa(t){
  const eatN=GRABS.filter(a=>t>=a+.28).length,late=t>=BOOM,u=t-EATEN;
  let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2c2f63');gr.addColorStop(1,'#4b3f7d');g.fillStyle=gr;g.fillRect(-60,-60,1200,2040);
  RR(110,170,250,190,10,'#ffd9a0',12);E(235,262,52,52,'#ff8f6b',8);for(let i=0;i<6;i++)L([[780+i*45,140],[780+i*45,420]],14,'rgba(255,255,255,.07)');
  RR(-60,560,1200,900,120,'#c8403f',14);RR(-90,800,230,760,90,'#a93233',14);RR(940,800,230,760,90,'#a93233',14);
  const o={x:0,y:590,rot:0,look:[0,.05],lid:.3,brow:0,m:0,smile:1,dry:0,crumbs:['#fff8e6','#ffc531']};
  const G=GRABS.find(a=>t>=a&&t<a+1);let hand=null,carry=0;
  if(G!=null){const q=t-G;if(q<.28)hand=[mix(960,560,sm(q/.28)),mix(1200,1160,q/.28)];else if(q<.55){hand=[560,mix(1160,800,sm((q-.28)/.25))];carry=1;o.m=cl((q-.3)/.12)*.9}else{if(q<.8)hand=[mix(560,1000,sm((q-.55)/.25)),mix(800,1250,sm((q-.55)/.25))]}if(q>=.55){o.chew=(q-.55)/.15;o.full=.9;o.smile=0}}
  if(t>=17.9&&t<19.4){if(t<18.2){o.chew=(t-17.45)/.15;o.full=.6}}
  let hero=null,hs={t,pop:0,band:1,look:[0,0],mk:-.5,m:sing('hero',t),noShadow:1};
  if(t>=17.9&&t<EATEN){hero=[540,mix(1420,1235,back((t-18)/.35))];hs.look=t<18.35?[0,0]:t<18.6?[-.9,0]:t<18.85?[.9,0]:[0,-.8];
    if(t>=19.25){const q=t-19.25;if(q<.35)hand=[mix(980,625,sm(q/.35)),mix(1000,1130,q/.35)];else if(q<.95){const v=sm((q-.35)/.55);hand=[mix(625,625,v),mix(1130,800,v)];hero=[540,mix(1235,900,v)];hs.look=[.4,-1];hs.wide=1;hs.arm=1;hs.wave=Math.sin(t*40);o.m=sm((q-.6)/.25);o.look=[0,.9]}else{const v=cl((q-.95)/.3);hand=[mix(625,1000,v),mix(800,1250,v)];hero=v<.8?[540,mix(900,860,v)]:null;hs.look=[0,-.8];hs.wide=1;o.m=v<.7?1:.1;o.look=[0,.9];hs.sc=1-v*.6}}}
  if(t>=EATEN&&!late){o.smile=0;o.dry=1;if(u<.45){o.chew=u/.22;o.full=.45}else if(u<.85){o.look=[0,0];o.lid=.35;o.chew=0;o.full=.35}else{const q=cl((u-.85)/2.05);o.lid=0;o.brow=-26;o.look=[Math.sin(t*30)*.2*q,.1];o.chew=t*4;o.full=.5+q*1.15;o.x=Math.sin(t*92)*12*q;o.y=590+Math.sin(t*81)*7*q;o.red=q}}
  if(late){const v=t-BOOM;o.smile=0;o.lid=.12;o.look=v<4.6?[Math.sin(v*2)*.15,v<1.2?0:-.95]:[0,0];o.brow=-10;o.y=700;
    if(t>=24&&t<28.2){o.rot=Math.sin(t*TAU)*.05;o.y=700-Math.abs(Math.sin(t*TAU))*18}
    if(t>=28.2){const q=t-28.2;o.lid=.35;o.brow=0;o.look=q<.8?[.3,-.9]:[0,0];if(q<.35)hand=[mix(1000,760,sm(q/.35)),mix(1200,330,sm(q/.35))];else if(q<.75){hand=[mix(760,590,sm((q-.35)/.35)),mix(330,890,sm((q-.35)/.35))];carry=2;o.m=cl((q-.5)/.15)*.8}else{if(q<1.05)hand=[mix(590,1000,(q-.75)/.3),mix(890,1300,(q-.75)/.3)];o.chew=(q-.75)/.2;o.full=.8}}}
  o.over=()=>{if(o.red){g.globalAlpha=.36*o.red;g.beginPath();g.roundRect(-250,-165,500,488,[70,70,186,186]);g.fillStyle='#ff3b2b';g.fill();g.globalAlpha=1}
    if(late){const v=t-BOOM,m=sing('big',t),hop=t<28.2?Math.abs(Math.sin(t*TAU))*16:0;const bh={t,pop:cl(v/.3+.4),band:1,m,look:t<28.2?[0,.1]:t<28.95?[.6,-.2]:[0,1],mk:t<28.55?1:-.4,noShadow:1,arm:t<28.5?1:.2,wave:Math.sin(t*TAU),jump:hop,sq:m*.12,wide:t>28.55&&t<29.7};corn(0,-95,2.1,bh);for(const d of[-1,1])E(d*175,128,38,24,'rgba(60,40,40,.35)',0)}};
  kevin(t,o);
  if(late&&t<27){for(let i=0;i<4;i++){const q=((t-BOOM)*.8+i/4)%1;g.globalAlpha=.5*(1-q);E((i%2?270:810)+Math.sin(q*6+i)*20,560-q*260,24+q*36,24+q*36,'#cfd0e0',0)}g.globalAlpha=1}
  // blanket + bowl
  g.beginPath();g.moveTo(-60,1310);g.quadraticCurveTo(540,1210,1140,1310);g.lineTo(1140,2040);g.lineTo(-60,2040);g.closePath();P('#3fae9d',13);
  const B=(x,y,s,i)=>{const sg=sing('corn',t);corn(x,y,s,{t,pop:1,noShadow:1,look:G!=null&&t-G<.6?[.4,-1]:[Math.sin(t*3+i)*.4,-.3],wide:G!=null&&t-G<.6,m:sg,mk:G!=null&&t-G<.6?-.4:.8,jump:Math.abs(Math.sin(t*TAU+i))*16,lean:Math.sin(t*TAU+i)*.08})};
  g.beginPath();g.ellipse(540,1200,345,62,0,0,TAU);P('#7a2020',12);
  if(t<18){const all=[[330,1210,.62],[540,1190,.62],[750,1210,.62],[430,1240,.68],[650,1240,.68],[320,1290,.66],[540,1290,.72],[760,1290,.66]],keep=[8,5,2,0][eatN];all.slice(8-keep).forEach((c,i)=>B(...c,i))}
  if(late&&t>=23.95){const q=back((t-23.95)/.25),b=t<28.2;mike(540,mix(1560,1300,q),{jump:b?Math.abs(Math.sin(t*TAU))*26:0,lean:b?Math.sin(t*TAU)*.11:0,look:b?[0,0]:t<29.2?[0,-1]:[0,0],shut:b&&t%2<1.5,m:0,wide:!b})}
  if(hero&&hero[1]>1180)corn(hero[0],hero[1],.8,hs);
  g.beginPath();g.moveTo(195,1200);g.bezierCurveTo(200,1250,880,1250,885,1200);g.bezierCurveTo(870,1420,790,1530,700,1540);g.lineTo(380,1540);g.bezierCurveTo(290,1530,210,1420,195,1200);g.closePath();P('#f4f6fb',13);g.save();g.clip();for(let i=0;i<7;i++){g.fillStyle='#e8332c';g.beginPath();g.moveTo(215+i*104,1190);g.lineTo(267+i*104,1190);g.lineTo(300+i*78,1545);g.lineTo(262+i*78,1545);g.fill()}g.restore();g.beginPath();g.moveTo(195,1200);g.bezierCurveTo(200,1250,880,1250,885,1200);P(null,13);
  if(hero&&hero[1]<=1180)corn(hero[0],hero[1],.8*(hs.sc||1),hs);
  if(hand){const[x,y]=hand;limb([[1010,1500],[1010,Math.max(y+60,900)],[x+70,y+24]],92,'#8d5bd1');if(carry===1){for(const[a,b]of[[-45,0],[35,-20],[0,40]])corn(x+a-10,y+b+40,.42,{t,pop:1,noShadow:1,wide:1,look:[0,-1],m:.8,arm:1,wave:Math.sin(t*40)})}if(carry===2){for(const[a,b]of[[-20,0],[22,-14],[4,24]])E(x+a-50,y+b,28,28,'#fff8e6',9)}
    E(x+22,y+16,62,60,'#f8c19a',11);for(let i=0;i<4;i++)limb([[x+14,y-20+i*26],[x-54,y-12+i*24]],25,'#f8c19a')}
  // TV glow
  g.globalCompositeOperation='multiply';const fl=Math.floor(t*(late?2:3));g.globalAlpha=late?.12:.3;g.fillStyle=['#a9c4ff','#ffd0e8','#c8f0ff','#d8c8ff'][fl%4];g.fillRect(-60,-60,1200,2040);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  if(late){const v=t-BOOM;for(let i=0;i<34;i++){const a=rnd(i,1)*TAU,q=500+rnd(i,2)*1300,x=540+Math.cos(a)*q*(1-Math.exp(-v*2.4)),y=560+Math.sin(a)*q*.8*(1-Math.exp(-v*2.4))+v*v*150;if(y>2000)continue;g.save();g.translate(x,y);g.rotate(v*4*(rnd(i,3)-.5));const z=.7+rnd(i,4)*.6;for(const[c,d]of[[-20,0],[20,-6],[0,22],[2,-22]])E(c*z,d*z,24*z,24*z,'#fff8e6',9);for(const[c,d]of[[-20,0],[20,-6],[0,22],[2,-22],[0,0]])E(c*z,d*z,20*z,20*z,'#fff8e6',0);g.restore()}
    if(t>=24&&t<28.2){const n=[[24,190,1010,392],[24.5,890,1010,0],[26,190,1010,0],[26.5,890,1010,0]];for(const[a,x,y]of n){const k=t>=a-.0?1:0;const s=Math.sin(t*TAU);if(t>=(x<500?23.9:23.9))corn(x,1290,.95,{t,pop:1,noShadow:1,m:t>=a&&t<a+.35?1:0,arm:1,wave:s*(x<500?1:-1),lean:s*.12,jump:Math.abs(s)*30+(t>=a&&t<a+.3?30:0),look:[x<500?.6:-.6,-.6]})}}}
  const say=(a,b,s,x,y,z,c,r=0)=>txt(s,x,y,z,c,r,pop(t,a,b));
  GRABS.forEach((a,i)=>say(a+.55,a+.95,['munch','MUNCH','MUNCH!'][i],[250,820,280][i],[330,300,320][i],[92,108,124][i],'#ffe03a',(i%2?1:-1)*.1));
  say(18.75,19.2,'hello?',540,960,84,'#fff',-.03);
  if(late){say(24,24.45,'POP!',200,960,100,'#23d5ff',-.1);say(24.5,24.95,'POP!',880,960,100,'#ffe03a',.1);say(26,26.45,'POP!',200,960,100,'#7dff4a',-.1);say(26.5,26.95,'POP!',880,960,100,'#ff7ac0',.1);say(29.25,29.9,'HEY!',840,330,110,'#fff',.1);
    const m=(a,b)=>{const k=pop(t,a,b);if(k)txt('BAAAAA!',540,1010,170+Math.sin(t*30)*4,'#ffe03a',-.03,k)};m(25,25.95);m(27,28.2);
    const v=t-BOOM;if(v<.35){g.globalAlpha=1-v/.35;g.fillStyle='#fff';g.fillRect(-60,-60,1200,2040);g.globalAlpha=1}}
}
function draw(t){
  let z=1,cx=540,cy=960,sh=0;const e=effort(t),p=inR(PARTY,t),pulse=p?Math.exp(-((t*2)%1)*5):0;
  const to=(q,Z,X,Y)=>{z=mix(z,Z,q);cx=mix(cx,X,q);cy=mix(cy,Y,q)};
  if(t<COUCH){z=1+pulse*.022;for(const[a,b,m]of TRY.slice(0,4))if(m>.4&&t>=a&&t<b+.4)to(sm((t-a)/.2)*(1-sm((t-b-.25)/.15)),1.35,600,1180);
    if(t>=4.7&&t<6)to(sm((t-4.7)/.25),1.18,570,1000);if(t>=9.5&&t<11.3)to(sm((t-9.5)/1.8),1.75,610,1200);if(t>=11.3&&t<12)to(1,2.35+.15*(t-11.3),235,1290);if(t>=12.3&&t<13.3)to(sm((t-12.3)/.2),1.12,400,1000);
    sh=Math.max(t>=11.3?0:e*7,t>=12&&t<12.15?16:0);for(const c of CORN)if(t>=c[3]&&t<c[3]+.15)sh=Math.max(sh,10)}
  else{if(t>=18&&t<19.6)to(sm((t-18)/.35)*(1-sm((t-19.35)/.25)),1.5,540,1150);if(t>=EATEN&&t<BOOM){const q=cl((t-EATEN)/3);to(1,1+.3*q,540,680);sh=q>.3?(q-.3)*22:0}
    if(t>=BOOM&&t<BOOM+.6)sh=48*(1-(t-BOOM)/.6);if(t>=STAMP&&t<STAMP+.25)sh=26*(1-(t-STAMP)/.25);if(t>=24&&t<28.2)z=1+Math.exp(-((t*2)%1)*5)*.02}
  if(sh)z=Math.max(z,1+sh/500);cx=cl(cx,W/2/z,W-W/2/z);cy=cl(cy,H/2/z,H-H/2/z);
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.translate(W/2+Math.sin(t*91)*sh,H/2+Math.cos(t*77)*sh);g.scale(z,z);g.translate(-cx,-cy);
  if(t<COUCH)micro(t);else sofa(t);
  g.setTransform(1,0,0,1,0,0);
  if(t<2.6){const q=1-sm((t-2.4)/.2);txt('the guy who runs',540,320,92,'#fff',0,q);txt('YOUR MICROWAVE',540,432,98,'#ffe03a',0,q)}
  const strain=(a,b,y)=>{if(t<a||t>=b)return;const u=(t-a)/(b-a);txt('hnn'+'N'.repeat(Math.floor(u*5))+'G',540,y,90+u*60,`rgb(255,${Math.round(235-u*170)},${Math.round(120-u*90)})`,Math.sin(t*50)*.02*u,pop(t,a,b))};
  strain(9.8,11.3,430);strain(21.45,BOOM,260);if(t>=11.45&&t<12)txt('~ mmm ~',540,420,120,'#ff9be6',.06,pop(t,11.45,12));
  stamp(t,STAMP,1130);
}
