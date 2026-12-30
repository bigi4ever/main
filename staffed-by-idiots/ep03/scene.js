// Staffed By Idiots ep03 "Toaster" - deterministic: draw(t).
const DUR=30.6;
const SHOTS=[[0,'T'],[3.6,'X'],[5.1,'T'],[6.4,'X'],[7.7,'T'],[19.3,'X'],[24,'T']]; // T inside, X kitchen
const POPS=[3.4,6.2,19.05],LANDS=[.75,5.35,7.95,24.3,27.3],GOLD=12,BURN=14.6;
const NOTES=[{t:1.7,d:.8,who:'bread',f:262,v:'a'},{t:2.65,d:.25,who:'pip',f:660,v:'a'},{t:3.75,d:.45,who:'bread',f:440,v:'a'},{t:5.65,d:.22,who:'pip',f:700,v:'a'},{t:6.5,d:.4,who:'bread',f:494,v:'a'},
 {t:4.2,d:.3,who:'kevin',f:104,v:'m'},{t:6.95,d:.35,who:'kevin',f:98,v:'m'},
 {t:8.5,d:.22,who:'pip',f:660,v:'a'},{t:9,d:.25,who:'burt',f:131,v:'o'},{t:9.5,d:.22,who:'pip',f:740,v:'a'},{t:10,d:.25,who:'burt',f:131,v:'o'},{t:10.5,d:.22,who:'pip',f:830,v:'a'},{t:11,d:.5,who:'burt',f:123,v:'o'},
 {t:12.5,d:.7,who:'pip',f:523,v:'o'},{t:12.9,d:.8,who:'burt',f:196,v:'o'},{t:15.5,d:.14,who:'toast',f:140,v:'o'},{t:15.95,d:.6,who:'pip',f:880,v:'a',scream:1},{t:16,d:.6,who:'burt',f:260,v:'a',scream:1},
 {t:19.9,d:.5,who:'kevin',f:165,v:'o'},{t:22.75,d:.3,who:'kevin',f:131,v:'o'},{t:23.1,d:.35,who:'kevin',f:110,v:'a'},
 {t:26.25,d:.35,who:'toast',f:92,v:'a'},{t:27.65,d:.3,who:'bread',f:392,v:'a'},{t:28.35,d:.22,who:'pip',f:660,v:'a'},{t:28.9,d:.5,who:'toast',f:82,v:'o'}];
window.META={DUR,SHOTS,POPS,LANDS,GOLD,BURN,NOTES};
const sing=singer(NOTES),font=z=>g.font=`900 ${z}px Inter`;
const hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),lerpC=(a,b,k)=>{a=hex(a);b=hex(b);return`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],cl(k)))).join()})`};
// how toasted the hero slice is: 0 white, 1 golden, 2 charcoal
const tone=t=>t<8.3?0:t<GOLD?.95*((t-8.3)/3.7)**1.5:t<BURN?1:t<BURN+.12?1+(t-BURN)/.12:2;
const loaf=(k,bite)=>{g.beginPath();g.moveTo(-150*k,-10);g.lineTo(-150*k,-215*k-20);g.bezierCurveTo(-225*k,-260*k-10,-200*k,-375*k-10,-90*k,-378*k-10);
  if(bite){g.lineTo(20*k,-380*k-10);g.quadraticCurveTo(8,-315,62,-318);g.quadraticCurveTo(52,-255,112,-262);g.quadraticCurveTo(108,-215,150*k,-205)}else{g.lineTo(90*k,-378*k-10);g.bezierCurveTo(200*k,-375*k-10,225*k,-260*k-10,150*k,-215*k-20)}
  g.lineTo(150*k,-10);g.quadraticCurveTo(150*k,0,135*k,0);g.lineTo(-135*k,0);g.quadraticCurveTo(-150*k,0,-150*k,-10);g.closePath()};
function bread(x,y,s,o){const q=o.tone||0,cr=q<1?lerpC('#e0a45c','#b8691f',q):lerpC('#b8691f','#17110f',q-1),cu=q<1?lerpC('#fff0cf','#f2ae45',q):lerpC('#f2ae45','#352825',q-1),ink=q>1.5&&!(o.paint>.5)?'#f3e3d3':K;
  g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(s*(1-(o.sq||0)*.5),s*(1+(o.sq||0)));
  if(o.arms!=null)for(const d of[-1,1])limb([[d*150,-150],[d*mix(205,235,o.arms),mix(-90,-190,o.arms)],[d*mix(150,255,o.arms),mix(-55,-300,o.arms)+(o.wig||0)*d]],18,cr);
  for(const d of[-1,1])limb([[d*60,-20],[d*62,14]],14,cr);
  loaf(1,o.bite);P(cr,12);g.save();g.translate(0,-18);g.scale(.88,.9);loaf(1,o.bite);g.fillStyle=cu;g.fill();g.restore();
  if(o.paint>0){g.save();loaf(1,o.bite);g.clip();g.fillStyle='#ffc02e';for(let i=0;i<6;i++){const p=cl(o.paint*6-i);if(!p)continue;const px=-172+i*58,h=390*p;g.beginPath();g.roundRect(px,i%2?-396:-6-h,64,h,18);g.fill();if(p>=1&&i%2)g.beginPath(),g.roundRect(px+16,-40,18,46+i*4,9),g.fill()}
    if(o.worn){g.fillStyle='#352825';for(const[a,b,r]of[[-110,-60,46],[95,-120,52],[-120,-300,40],[10,-40,34],[60,-215,30]]){g.beginPath();g.ellipse(a,b,r,r*.7,.4,0,TAU);g.fill()}}g.restore();loaf(1,o.bite);P(null,12)}
  if(q>1.5&&!(o.paint>.3))for(const[a,b,c,d]of[[-120,-300,-85,-270],[105,-90,75,-60],[-105,-70,-80,-95]])L([[a,b],[c,d]],7,'#5d4943');
  const fx=o.bite?-28:0;
  if(o.shades){for(const d of[-1,1])E(d*56,-232,52,42,'#1b1b2a',9);L([[-12,-240],[12,-240]],12,K);for(const d of[-1,1])L([[d*56-24,-246],[d*56-4,-256]],9,'rgba(255,255,255,.8)')}
  else eyes(fx,-232,40,46,{look:o.look||[0,0],brow:o.brow,shut:o.shut,wide:o.wide});
  const m=o.m||0,mk=o.mk||0;if(m>.05)mouth(fx,-150,38,m);else{g.beginPath();g.moveTo(fx-34,-142);g.quadraticCurveTo(fx,-142+mk*38,fx+34,-142);g.strokeStyle=ink;g.lineWidth=10;g.lineCap='round';g.stroke()}
  if(o.blush)for(const d of[-1,1])E(d*108,-172,24,15,'rgba(255,90,90,.45)',0);
  if(o.hat)hat(fx,-372,1.15,'#ffd21f',-.1);
  if(o.sweat){const u=(o.t*.9)%1;g.save();g.translate(130,-290+u*110);g.beginPath();g.moveTo(0,-26);g.quadraticCurveTo(24,11,0,16);g.quadraticCurveTo(-24,11,0,-26);P('#7fd4ff',7);g.restore()}
  g.restore()}
function hat(x,y,s,c,r=0){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.beginPath();g.arc(0,0,72,Math.PI,0);g.closePath();P(c,10);RR(-16,-80,32,62,10,c,8);RR(-98,-12,196,26,13,c,10);g.restore()}
function pip(x,y,o){g.save();g.translate(x,y);E(0,4,62,12,'rgba(0,0,0,.35)',0);g.translate(0,-o.jump);g.rotate(o.lean);g.scale(1-o.sq*.5,1+o.sq);
  for(const d of[-1,1])limb([[d*22,-34],[d*24,-4]],14,'#1f9d94');
  limb([[-52,-85],[-90,-70],o.lh],14,'#35d0c3');
  g.beginPath();g.roundRect(-60,-195,120,172,56);P('#35d0c3');g.save();g.beginPath();g.roundRect(-55,-190,110,162,52);g.clip();g.fillStyle='#ff8b2b';g.fillRect(-70,-85,140,80);g.restore();RR(-20,-70,46,24,5,'#fff',5);font(16);g.textAlign='center';g.fillStyle=K;g.fillText('PIP',3,-52);
  eyes(0,-142,32,33,o);mouth(0,-98,26,o.m,o.fr);hat(0,-180,.72,'#ff8b2b',.06);
  limb([[52,-85],[86,-70],o.rh],14,'#35d0c3');if(o.watch){E(o.rh[0],o.rh[1]-14,31,31,'#fff',8);RR(o.rh[0]-8,o.rh[1]-60,16,16,4,'#ffd21f',6);const a=o.watch*TAU;L([[o.rh[0],o.rh[1]-14],[o.rh[0]+Math.sin(a)*20,o.rh[1]-14-Math.cos(a)*20]],6,'#ff3d3d')}
  if(o.tear)for(const d of[-1,1]){const u=(o.tear+(d>0?.4:0))%1;E(d*34,-118+u*60,8,12,'#7fd4ff',5)}g.restore()}
function burt(x,y,o){g.save();g.translate(x,y);E(0,4,118,16,'rgba(0,0,0,.35)',0);g.translate(0,-o.jump);g.rotate(o.lean);g.scale(1-o.sq*.5,1+o.sq);
  for(const d of[-1,1])limb([[d*48,-44],[d*50,-6]],26,'#b8443f');
  limb([[-100,-150],[-140,-110],o.lh],24,'#ff7d6b');
  g.beginPath();g.roundRect(-116,-345,232,318,104);P('#ff7d6b');g.save();g.beginPath();g.roundRect(-111,-340,222,308,99);g.clip();g.fillStyle='#ffcf3a';g.fillRect(-130,-150,260,140);g.restore();RR(-36,-120,74,34,7,'#fff',6);font(24);g.textAlign='center';g.fillStyle=K;g.fillText('BURT',1,-94);
  eyes(0,-250,40,44,o);L([[-74,-306+(o.ub||0)],[74,-306+(o.ub||0)]],20,'#7a2f2b');mouth(0,-190,42,o.m,o.fr);
  for(const[a,b]of[[-40,-158],[-10,-150],[25,-156],[50,-164]])L([[a,b-6],[a,b+4]],5,'#a84a42');
  hat(0,-338,1.22,'#ffd21f',-.05);limb([[100,-150],[142,-120],o.rh],24,'#ff7d6b');
  if(o.tear)E(-52,-215+(o.tear%1)*80,11,16,'#7fd4ff',6);g.restore()}
const roller=(x,y,r)=>{g.save();g.translate(x,y);g.rotate(r);L([[0,0],[0,-60]],16,K);L([[0,0],[0,-60]],7,'#ddd');RR(-52,-98,104,42,18,'#ffc02e',10);g.restore()};
const puff=(x,y,u,n=7,c='#6d6470')=>{if(u<0||u>1)return;g.save();g.globalAlpha=1-u*u;for(let i=0;i<n;i++){const a=i*2.4;E(x+Math.cos(a)*u*140,y-u*230+Math.sin(a)*60*u,28+u*52,28+u*52,c,8*(1-u))}g.restore()};
function inside(t){
  const late=t>=24,BY=1400,heat=t<1.1?sm((t-.75)/.35):t<3.4?1:t<5.4?.1:t<6.2?1:t<8?.1:t<BURN?1+.25*cl((t-8)/4):t<19?.55:t<27.4?.3:.6+.7*cl((t-27.4)/2.6),gold=t>=GOLD&&t<BURN;
  let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#5b2a2c');gr.addColorStop(.7,'#7f3426');gr.addColorStop(1,'#2a1418');g.fillStyle=gr;g.fillRect(-60,-60,1200,2040);
  for(let i=0;i<5;i++)L([[90+i*225,-60],[90+i*225,1500]],8,'rgba(0,0,0,.18)');
  g.beginPath();g.moveTo(300,-60);g.lineTo(780,-60);g.lineTo(820,120);g.lineTo(260,120);g.closePath();P('#cfeeff',12); // slot to the outside world
  gr=g.createRadialGradient(540,900,60,540,900,900);gr.addColorStop(0,`rgba(255,120,30,${.6*cl(heat)})`);gr.addColorStop(1,'rgba(255,80,20,0)');g.fillStyle=gr;g.fillRect(-60,-60,1200,2040);
  for(const s of[0,1]){const pts=[];for(let i=0;i<13;i++)pts.push([s?1040-(i%2)*190:40+(i%2)*190,250+i*72]);const fl=.92+.08*Math.sin(t*31+s);L(pts,34,K);L(pts,18,lerpC('#5a4a4e','#ff5a1f',heat*fl));if(heat>.4){g.globalAlpha=(heat-.4)*fl;L(pts,7,'#ffe08a');g.globalAlpha=1}}
  if(gold){const u=t-GOLD;g.save();g.translate(540,1180);for(let i=0;i<14;i++){const a=i/14*TAU+u*.25;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*1700,Math.sin(a)*1700);g.lineTo(Math.cos(a+.2)*1700,Math.sin(a+.2)*1700);g.closePath();g.fillStyle=`rgba(255,226,110,${.6*sm(u/.4)})`;g.fill()}g.restore()}
  if(t>=BURN&&t<24)for(let i=0;i<6;i++){const u=((t-BURN)*.35+i/6)%1;if(t-BURN>u/.35-.2){g.globalAlpha=.4*(1-u);E(540+Math.sin(u*5+i)*90,1010-u*900,60+u*90,60+u*90,'#4a4048',0)}}g.globalAlpha=1;
  // floor, crumbs
  RR(-40,BY,1160,560,20,'#8d97ad',13);for(let i=0;i<26;i++)E((i*211)%1080,BY+45+(i*97)%300,8+(i%3)*5,6+(i%2)*5,i%4?'#d99a4e':'#6b4526',5);
  // hero slice position
  const pp=POPS.find(p=>t>=p&&t<p+.35),ld=LANDS.slice(0,4).filter(l=>t>=l-.75).pop();let y=BY-34,sq=0;
  if(ld!=null&&t<ld)y=mix(-40,BY-34,t<1?sm((t-ld+.75)/.75):((t-ld+.4)/.4)**2*(t>ld-.4));if(ld!=null&&t<ld-.4&&ld>1)y=-900;
  if(ld!=null&&t>=ld&&t<ld+.5)sq=-Math.sin((t-ld)*22)*.16*Math.exp(-(t-ld)*7);
  if(pp!=null){const u=t-pp;y=BY-34-u*u*22000;sq=.18}
  for(const p of POPS)if(t>=p-.12&&t<p)sq=-.14;
  const plat=pp!=null?-90*Math.exp(-(t-pp)*9)*Math.cos((t-pp)*30):0;
  g.save();g.beginPath();g.rect(-60,plat+BY-40,1200,400);const N=[];for(let i=0;i<7;i++)N.push([540+(i%2?60:-60),mix(BY-4,BY-26+plat,i/6)]);if(plat<-4){L(N,20,K);L(N,9,'#cfd6e6')}RR(350,BY-34+plat,380,26,12,'#b4bdd2',10);g.restore();
  // workers
  const act=late?0:1,want=[2.65,5.65,8.5,9.5,10.5].some(a=>t>=a&&t<a+.45),pr=[3.4,6.2,19.05].find(p=>t>=p-.28&&t<p+.35),awe=gold,shock=t>=BURN&&t<15.9,pan=t>=15.9&&t<18.5,fear=t>=24&&t<27.2,end=t>=27.2;
  const P1={jump:0,lean:0,sq:Math.sin(t*8)*.02,lh:[-78,-28],rh:[84,-118],look:[.9,-.1],m:sing('pip',t),watch:t*1.0+.001,fr:false};
  const B1={jump:0,lean:0,sq:Math.sin(t*3)*.012,lh:[-112,-62],rh:[132,-78],look:[-.8,.1],m:sing('burt',t),ub:0,fr:false};
  if(!awe&&!shock&&!fear&&!pan&&t<15.9){P1.jump=Math.abs(Math.sin(t*TAU))*14;P1.look=t%2<.7?[.8,.5]:[.9,-.3]}
  if(want){P1.jump=Math.abs(Math.sin(t*13))*46;P1.look=[1,-.3];P1.lh=[-105,-190]}
  if(t>=8.95&&t<11.6){B1.ub=12;B1.look=[-.9,.3]}if(t>=8.95&&t<9.35||t>=9.95&&t<10.35){B1.lean=Math.sin(t*24)*.05}if(t>=11&&t<GOLD){B1.lh=[-190,-240];P1.look=[1,-.2];P1.jump=0}
  if(pr!=null){const u=t-pr;B1.rh=u<0?[150,mix(-78,-250,sm((u+.28)/.2))]:[150,-60];if(u<0&&u>-.08)B1.rh=[150,mix(-250,-60,(u+.08)/.08)];B1.look=[.8,.3]}
  if(awe){const u=t-GOLD;Object.assign(P1,{look:[.9,-.4],lh:[-20,-75],rh:[20,-75],watch:0,tear:u>1?u:0,sq:0});Object.assign(B1,{look:[-.8,-.1],lh:[-30,-110],rh:[30,-110],tear:u>1.3?u*.8:0,ub:-22});if(u<.8){P1.m=Math.max(P1.m,.4)}}
  if(shock){const u=t-BURN,ex=u>.75;Object.assign(P1,{look:ex?[1,-.7]:[.9,0],wide:1,fr:true,lh:[-20,-75],rh:[20,-75],watch:0,sq:0});Object.assign(B1,{look:ex?[-1,.5]:[-.8,.1],wide:1,fr:true,lh:[-30,-110],rh:[30,-110],ub:-26,sq:0})}
  let r1,r2;if(pan){const s=Math.sin(t*19),c=Math.sin(t*17+1);Object.assign(P1,{watch:0,look:[.9,-.5],m:Math.max(P1.m,.35),jump:40+40*s,rh:[165,-120+s*40]});Object.assign(B1,{look:[-.9,0],m:Math.max(B1.m,.3),lean:-.06+s*.03,lh:[-195,-220+c*110],ub:-18});r1=1;r2=1}
  if(t>=18.5&&t<18.95){P1.shut=1;P1.lh=[-30,-165];B1.lh=[-40,-290];B1.look=[0,0]}
  if(fear){const u=t-24;Object.assign(P1,{look:[.95,-.4],wide:u>.3,fr:u>.3,watch:0,rh:[70,-28],lean:u>.3?-.08+Math.sin(t*40)*.02:0,sq:u>.3?-.08:0});Object.assign(B1,{look:[-.9,.1],wide:u>.3,fr:u>.3,ub:-24,lean:u>.3?Math.sin(t*36)*.012:0})}
  if(end){P1.look=t<29.6?[.9,-.1]:[0,0];B1.look=t<29.6?[-.9,.1]:[0,0];P1.fr=B1.fr=true;P1.watch=t}
  pip(165,BY,P1);
  RR(948,BY-46,104,50,10,'#5c6b88',10);const dn=pr!=null&&t>=pr-.02&&t<pr+.3;RR(962,BY-46-(dn?12:36),76,dn?14:38,12,'#ff3030',9);
  // hero slice
  const burnt=t>=BURN;
  const o={t,tone:tone(t),sq,m:sing(burnt?'toast':'bread',t),mk:.5,arms:0,look:[0,0]};
  if(t<3.4){o.shades=t>1.3;o.arms=t>1.3?.0:.6;o.mk=.8;o.rot=Math.sin(t*2.4)*.03;if(t<.8)o.look=[0,.4]}
  if(t>=5.3&&t<6.4){o.mk=0;o.look=[-.5,0];o.brow=0}
  if(t>=7.7&&t<GOLD){const u=t-8.1;o.mk=u<.9?-.5:.5;o.brow=u<.9?.25:null;o.look=u<.9?[-.8,.1]:[0,0];if(u>1){o.shades=1;o.mk=.8;o.rot=Math.sin(t*2.4)*.03}}
  if(gold){o.shut=1;o.mk=1;o.blush=1;o.arms=sm((t-GOLD)/.3)*.8;o.rot=Math.sin(t*2)*.04}
  if(shock){const u=t-BURN;o.wide=1;o.mk=0;o.look=u<.5?[0,0]:u<.75?[-.8,0]:[.8,0];o.shut=u>.12&&u<.24}
  if(t>=15.9&&t<19.4){o.paint=cl((t-16.05)/2.3);o.look=[Math.sin(t*9),-.2];o.mk=t>18.4?.9:-.4;o.wide=t<18.4;if(t>18.5)o.arms=.8}
  let hx=540;if(late){const mv=sm((t-26.75)/.35);hx=mix(540,700,mv);o.paint=1;o.worn=1;o.bite=1;o.brow=-.45;o.mk=-.7;o.look=t<25.1?[0,0]:t<25.5?[-.9,.2]:t<26.7?[.9,-.1]:[-.8,.1];o.hat=t>=26;if(t>=26&&t<26.2)o.sq=.1;if(mv>0&&mv<1)y-=Math.sin(mv*Math.PI)*70;if(end&&t>29.3){o.mk=.9;o.look=t<29.8?[-.8,.1]:[0,0]}}
  if(!end){burt(840,BY,B1)}else burt(905,BY,B1);
  g.save();if(ld>1&&t<ld||pp!=null){g.beginPath();g.rect(-60,-60,1200,2100);g.clip()}
  if(late){if(end){ // the new guy
      const n=LANDS[4],u=t-n;let ny=u<0?mix(-60,BY-34,((u+.4)/.4)**2*(u>-.4)):BY-34;if(u<-.4)ny=-900;const no={t,tone:0,mk:t<28.6?.9:t<29.4?0:-.6,arms:u>.2&&u<1?.9:0,wig:Math.sin(t*20)*22,m:sing('bread',t),look:t<28.3?[0,0]:t<28.85?[-.9,0]:t<29.6?[.9,-.1]:[0,0],wide:t>28.85,sweat:t>29.1,sq:u>0&&u<.5?-Math.sin(u*22)*.16*Math.exp(-u*7):0};
      bread(425,ny,.86,no);bread(hx,y,.86,o)}else bread(hx,y,1,o)}
  else bread(hx,y,1,o);g.restore();
  if(r1)roller(165+165,BY-P1.jump-120+Math.sin(t*19)*40,-.15);if(r2)roller(840-195,BY-220+Math.sin(t*17+1)*110,.2);
  if(pan)for(let i=0;i<14;i++){const u=(t*2.2+i*.37)%1;E(540+Math.sin(i*5.1)*u*330,1150+Math.cos(i*3.3)*220*u+u*u*160,11,11,'#ffc02e',6)}
  if(shock){puff(540,1040,(t-BURN)/.7);puff(540,1230,(t-15.5)/.4,4)}
  if(late)puff(hx,1040,(t-24.35)/.7,6);
  if(gold)for(let i=0;i<9;i++){const u=(t*.8+i*.23)%1,a=i*2.1;g.save();g.translate(540+Math.cos(a)*300,1170+Math.sin(a)*260);const z=Math.sin(u*Math.PI)*34;g.beginPath();for(let k=0;k<8;k++){const c=k/8*TAU,r=k%2?z*.3:z;g.lineTo(Math.cos(c)*r,Math.sin(c)*r)}g.closePath();P('#fff',5);g.restore()}
  const say=(a,b,s,x,yy,z,c,r=0)=>txt(s,x,yy,z,c,r,pop(t,a,b));
  say(2.65,3.35,'NOW?',210,1080,96,'#7ff5ea',-.1);say(5.65,6.15,'NOW?',210,1080,96,'#7ff5ea',-.1);
  say(8.5,8.98,'NOW?',210,1080,96,'#7ff5ea',-.1);say(9,9.48,'NO.',850,900,110,'#ffd21f',.06);say(9.5,9.98,'NOW?',210,1070,108,'#7ff5ea',.08);say(10,10.48,'NO.',850,900,120,'#ffd21f',-.05);say(10.5,10.98,'NOW??',230,1060,112,'#7ff5ea',-.1);say(11,11.95,'wait...',820,890,104,'#ffd21f',.04);
  say(12.5,13.7,'wow.',540,700,150,'#fff',-.03);
  say(26.25,27.1,'MY SHIFT.',540,800,130,'#ff5a3d',-.04);say(28.35,28.85,'NOW?',210,1080,96,'#7ff5ea',-.1);say(28.9,30.6,'NO.',640,860,170,'#ff5a3d',.04);
}
function kitchen(t){const f=t<5.1?1:t<7.7?2:3,u=t-[0,3.6,6.4,19.3][f];
  let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#ffe3a8');gr.addColorStop(1,'#ffc98a');g.fillStyle=gr;g.fillRect(-60,-60,1200,2040);
  for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2){g.fillStyle='rgba(255,255,255,.28)';g.fillRect(i*150-60,j*170-60,150,170)}
  RR(720,150,300,280,12,'#bfe9ff',12);L([[870,150],[870,430]],10,K);E(945,225,34,34,'#ffe95c',0);
  const o={x:-215,y:610,rot:0,look:[.7,.55],lid:.45,brow:0,m:sing('kevin',t),smile:0};
  // flight of the slice: pops up, rests in the slot, gets pushed back
  const SX=745,rest=1010;let bx=SX,by,rot=0,push=f===1?.85:.7,held=0,b={t,tone:f<3?0:2,paint:f<3?0:1,m:sing('bread',t),arms:.9,wig:Math.sin(t*24)*20,look:[-.7,-.2],mk:.4};
  if(u<.55)by=rest+420-Math.sin(cl(u/.55)*Math.PI*.78)*900;else by=rest+Math.sin((u-.55)*24)*22*Math.exp(-(u-.55)*7);
  if(u<.55){const h=u/.55;by=mix(1400,rest,h)-Math.sin(h*Math.PI)*330;rot=Math.sin(h*Math.PI)*(f<3?.35:-.3)}
  let hand=null;
  if(f<3){if(u>.35)o.lid=.15;if(u>.55){o.brow=f===1?10:22;o.lid=f===1?.3:.45;o.squint=f===2;b.arms=0;b.mk=0;b.look=[-.8,-.4]}
    if(u>push){const h=u-push,down=h<.2?0:sm((h-.2)/.18)*420;const hy=h<.2?mix(420,rest-420,sm(h/.2)):rest-420+down;by=rest+down;hand=[SX+6,hy];b.look=[0,-.9];b.wide=1}}
  else{o.look=[.7,.2];if(u<.4)o.lid=.3;else{o.lid=.02;o.smile=1;o.brow=-16}b.blush=u<1;b.arms=u<.75?.9:0;b.mk=.9;b.shut=u<.8;
    if(u>=.75&&u<3.95){held=1;const a=sm((u-.75)/.45);bx=mix(SX,640,a);by=mix(rest,985,a);rot=-.18*a;b.look=[-.8,-.3];if(u>1.15){b.wide=1;b.mk=-.6}
      const bt=u-1.5;if(bt>-.25&&bt<.12){o.m=bt<0?.9:.2;by-=40*sm((bt+.25)/.2);bx-=60*sm((bt+.25)/.2)}b.bite=bt>=0;b.worn=bt>=0;if(bt>=0){b.brow=-.4;b.mk=-.7;b.look=[-.8,-.2]}
      if(bt>.15&&bt<1.35){o.chew=(u-1.65)/(.28+.0);o.full=1;o.crumbs=['#352825','#ffc02e'];o.smile=0;o.lid=.35;o.look=[0,-.3]}
      if(bt>=1.35){o.smile=0;o.look=[0,0];o.lid=.0;o.brow=-24;if(bt<1.75)o.m=0;else{o.m=Math.max(o.m,.75)}if(bt>2.3){o.look=[.7,.6];o.brow=22;o.lid=.3;o.m=Math.max(sing('kevin',t),.12)}}}
    if(u>=3.95){o.brow=26;o.lid=.35;o.look=[.7,.6];o.smile=0;const h=sm((u-3.95)/.3);b.bite=b.worn=1;b.brow=-.45;b.mk=-.7;b.shut=0;bx=mix(640,SX,h);by=mix(985,rest,h);rot=mix(-.18,0,h);held=1;if(u>4.3){by=rest+sm((u-4.3)/.14)*420}}}
  o.over=()=>{if(f===3&&u>=3.25&&u<3.95){g.save();g.beginPath();g.ellipse(0,185,50,46,0,0,TAU);g.clip();g.fillStyle='#fff';g.fillRect(-50,135,100,30);g.fillStyle='#352825';for(let i=0;i<4;i++)g.fillRect(-46+i*26,137+(i%2)*4,17,24);g.restore()}};
  kevin(t,o);
  if(f===3&&u>=3.25)puff(325,760,(u-3.25)/.75,8);
  const front=held&&u<4.3;
  if(!front)bread(bx,by,.9,{...b,rot});
  // counter + toaster
  RR(-40,1290,1160,700,16,'#c98a5a',13);RR(-40,1290,1160,60,8,'#e9b07c',11);
  gr=g.createLinearGradient(430,0,1060,0);gr.addColorStop(0,'#aebdd6');gr.addColorStop(.35,'#f4f8ff');gr.addColorStop(1,'#8fa0c0');
  const kick=u<.2?-18*Math.sin(u/.2*Math.PI):0;RR(440,990+kick,600,330,90,gr,14);RR(545,975+kick,400,34,17,'#2b2430',11);E(955,1225+kick,34,34,'#fff',10);L([[955,1225+kick],[955,1200+kick]],9,'#ff3d3d');RR(500,1310+kick,90,26,8,'#3a3344',9);RR(890,1310+kick,90,26,8,'#3a3344',9);
  // front edge covers the slice inside the slot
  if(!front&&by>1000){g.save();g.beginPath();g.rect(500,900,500,92+kick);g.clip();bread(bx,by,.9,{...b,rot});g.restore()}
  if(front)bread(bx,by,.78,{...b,rot});
  if(hand){limb([[470,1180],[560,Math.min(hand[1]-80,700)],[hand[0]-20,hand[1]-34]],90,'#8d5bd1');E(hand[0],hand[1],96,48,'#f8c19a',11);for(let i=0;i<4;i++)limb([[hand[0]-54+i*36,hand[1]+6],[hand[0]-54+i*36,hand[1]+40]],26,'#f8c19a')}
  if(front){const hx=bx+30,hy=by-60;limb([[470,1290],[590,1200],[hx,hy+66]],90,'#8d5bd1');E(hx+6,hy+30,70,56,'#f8c19a',11);for(let i=0;i<4;i++)limb([[hx-50+i*34,hy+26],[hx-54+i*34,hy-34]],26,'#f8c19a')}
  if(f===3&&u>.55&&u<1.4)for(let i=0;i<8;i++){const a=i/8*TAU,q=250+40*Math.sin(t*9);L([[bx+Math.cos(a)*q,by-170+Math.sin(a)*q],[bx+Math.cos(a)*(q+50),by-170+Math.sin(a)*(q+50)]],15,'#fff')}
  const say=(a,b,s,x,yy,z,c,r=0)=>txt(s,x,yy,z,c,r,pop(t,a,b));
  say(3.68,4.3,'POP!',760,330,150,'#ffe03a',.08);say(6.48,7,'POP!',760,330,150,'#ffe03a',-.06);say(19.38,20,'POP!',760,330,150,'#ffe03a',.08);say(20.8,21.4,'CRUNCH',540,310,170,'#ffe03a',-.06);
}
function draw(t){
  const[a,k]=SHOTS.filter(s=>t>=s[0]).pop();let z=1,cx=540,cy=960,sh=0;
  for(const p of POPS)if(t>=p&&t<p+.2)sh=20*(1-(t-p)/.2);for(const l of LANDS)if(t>=l&&t<l+.2)sh=(l===24.3?30:12)*(1-(t-l)/.2);if(t>=20.8&&t<21.05)sh=18;if(t>=BURN&&t<BURN+.3)sh=16;if(t>=15.95&&t<16.5)sh=9;
  const to=(q,Z,X,Y)=>{z=mix(z,Z,q);cx=mix(cx,X,q);cy=mix(cy,Y,q)};
  if(k==='T'){if(t>=8.4&&t<GOLD)to(sm((t-8.4)/3.4),1.18,540,1130);
    if(t>=GOLD&&t<15.9)to(1,1.18+.2*sm((t-GOLD)/2.4),540,1140);
    if(t>=24.9&&t<26.7)to(sm((t-24.9)/.6),1.18,540,1120);if(t>=28.9)to(sm((t-28.9)/1.3),1.2,560,1130)}
  else{if(t>=22&&t<23.2)to(sm((t-22)/.4),1.3,360,700)}
  if(sh)z=Math.max(z,1.04);cx=cl(cx,W/2/z,W-W/2/z);cy=cl(cy,H/2/z,H-H/2/z);
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.translate(W/2+Math.sin(t*91)*sh,H/2+Math.cos(t*77)*sh);g.scale(z,z);g.translate(-cx,-cy);
  if(k==='T')inside(t);else kitchen(t);
  g.setTransform(1,0,0,1,0,0);
  if(t<2.5){const q=1-sm((t-2.3)/.2);txt('the guys inside',540,330,92,'#fff',0,q);txt('your toaster',540,440,112,'#ffe03a',0,q)}
}
