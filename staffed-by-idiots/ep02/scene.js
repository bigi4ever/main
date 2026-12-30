// Staffed By Idiots ep02 "Autocorrect" - deterministic: draw(t).
const DUR=30.5;
// shots: M = chat + Otto's office, K = Kevin in bed, B = the boss
const SHOTS=[[0,'M'],[5.6,'K'],[7.4,'M'],[11.2,'K'],[12.6,'M'],[17,'K'],[18.3,'B'],[21.3,'K'],[23,'M'],[27.3,'K'],[28.5,'M']];
const TILES=[{w:'SICK',r:'A DUCK',i:1.1,h:3},{w:'SICK!!',r:'QUACK',i:8,h:9.3},{w:'STOP',r:'HONK',i:12.75,h:13.3,q:1},{w:'NO!!',r:'HONK',i:13.35,h:13.9,q:1},{w:'PLEASE',r:'BREAD',i:13.95,h:14.5,q:1},{w:'QUACK',r:"I'M SICK",i:23.5,h:25.2}];
const DRAFT=[[.25,1.1,3.95,"I'm sick today"],[7.5,8,10.2,'I meant SICK!!'],[12.6,12.75,13.9,'STOP'],[13.95,14,14.5,'NO!!'],[14.55,14.6,15.1,'PLEASE'],[23.05,23.5,26.1,'quack']];
const MSGS=[[3.95,1,"I'm a duck today",'a duck'],[4.75,0,'what'],[10.2,1,'I meant QUACK!!','QUACK'],[13.9,1,'HONK','HONK'],[14.5,1,'HONK','HONK'],[15.1,1,'BREAD','BREAD'],[20.3,0,'me too.'],[26.1,1,"I'm sick","I'm sick"],[26.75,0,"YOU'RE FIRED"]];
const DOTS=[[4.3,4.75],[10.6,11.2],[15.6,17],[26.35,26.75]];
const NOTES=[{t:2.05,d:.35,who:'otto',f:330,v:'m'},{t:3.3,d:.3,who:'otto',f:523,v:'a'},{t:8.6,d:.16,who:'otto',f:392,v:'o'},{t:8.8,d:.3,who:'otto',f:523,v:'o'},{t:9.6,d:.3,who:'otto',f:587,v:'a'},
 {t:5.8,d:.22,who:'kevin',f:150,v:'o'},{t:6.1,d:.22,who:'kevin',f:150,v:'o'},{t:6.4,d:.22,who:'kevin',f:165,v:'o'},{t:11.35,d:1.05,who:'kevin',f:185,v:'a',scream:1},{t:14.75,d:.4,who:'otto',f:659,v:'a'},
 {t:17.5,d:.4,who:'kevin',f:98,v:'m'},{t:19.75,d:.22,who:'duck',f:210,v:'q'},{t:20.3,d:.2,who:'duck',f:250,v:'q'},{t:20.6,d:.38,who:'duck',f:190,v:'q'},{t:21.7,d:.35,who:'kevin',f:98,v:'m'},{t:22.35,d:.3,who:'kevin',f:147,v:'o'},
 {t:24,d:.45,who:'otto',f:294,v:'m'},{t:25.5,d:.35,who:'otto',f:587,v:'a'},{t:26.8,d:.18,who:'duck',f:290,v:'q'},{t:27.02,d:.3,who:'duck',f:240,v:'q'},{t:29.3,d:.7,who:'otto',f:523,v:'a'}];
window.META={DUR,SHOTS,TILES,DRAFT,MSGS,DOTS,NOTES};
const sing=singer(NOTES),shotAt=t=>SHOTS.filter(s=>t>=s[0]).pop();
const font=(z,w=900)=>g.font=`${w} ${z}px Inter`;
function duck(x,y,s,o){g.save();g.translate(x,y);g.scale(s,s);
  if(o.body){g.beginPath();g.moveTo(-330,640);g.quadraticCurveTo(-330,260,-90,225);g.lineTo(90,225);g.quadraticCurveTo(330,260,330,640);P('#27365f',12);g.beginPath();g.moveTo(-85,222);g.lineTo(0,430);g.lineTo(85,222);P('#fff',10);g.beginPath();g.moveTo(-24,262);g.lineTo(24,262);g.lineTo(40,430);g.lineTo(0,480);g.lineTo(-40,430);g.closePath();P('#e8413c',9)}
  g.beginPath();g.roundRect(-78,120,156,150,40);P('#fffdf4',11);E(0,0,178,182,'#fffdf4',12);
  g.beginPath();g.moveTo(-30,-172);g.quadraticCurveTo(-50,-250,14,-240);g.quadraticCurveTo(-4,-212,20,-176);P('#fffdf4',10);
  eyes(0,-46,50,58,{look:o.look,brow:o.brow,shut:o.shut});
  const m=o.m;E(0,82+m*42,84,26+m*20,'#d9761a',10);if(m>.1)E(0,78+m*26,62,8+m*22,'#6b1020',0);
  g.beginPath();g.moveTo(-112,66);g.quadraticCurveTo(-60,22,0,30);g.quadraticCurveTo(60,22,112,66);g.quadraticCurveTo(60,104,0,96);g.quadraticCurveTo(-60,104,-112,66);P('#ffa62b',11);E(-16,52,5,7,K,0);E(16,52,5,7,K,0);
  g.restore()}
function avatar(x,y,r,rev){g.save();g.beginPath();g.arc(x,y,r,0,TAU);P('#a9b7d6',7);g.clip();if(rev)duck(x,y+4,r/235,{look:[0,0],m:0});else{g.beginPath();g.ellipse(x,y+r*.95,r*.95,r*.75,0,0,TAU);P('#27365f',6);g.beginPath();g.moveTo(x-7,y+r*.3);g.lineTo(x+7,y+r*.3);g.lineTo(x+9,y+r);g.lineTo(x-9,y+r);P('#e8413c',4);font(r*.95);g.textAlign='center';g.fillStyle='#fff';g.fillText('?',x,y+r*.12)}g.restore()}
function chat(t){
  RR(50,120,980,690,54,'#f3f6fd',12);g.save();g.beginPath();g.roundRect(56,126,968,678,48);g.clip();
  g.save();g.beginPath();g.rect(56,250,968,440);g.clip();
  const vis=MSGS.filter(m=>t>=m[0]),dots=DOTS.some(([a,b])=>t>=a&&t<b),H1=112;
  let off=0;const rows=[...vis.map(m=>({m})),...(dots?[{dots:1}]:[])],last=vis[vis.length-1];
  const grow=last&&!dots?back((t-last[0])/.18):1;
  rows.forEach((r,i)=>{const y=Math.min(rows.length,3.9)*H1+262-(rows.length-i)*H1-(rows.length>3?(4-3.9)*0:0),newest=i===rows.length-1;
    g.save();if(r.dots){RR(90,y,170,88,40,'#dfe5f3',8);for(let k=0;k<3;k++)E(135+k*40,y+44-Math.max(0,Math.sin(t*9-k*.8))*13,12,12,'#6b7795',0);g.restore();return}
    const[,me,s,hi]=r.m;font(50);const w=g.measureText(s).width+68,x=me?990-w:90;const k=newest?grow:1;g.translate(me?990:90,y+88);g.scale(k,k);g.translate(me?-990:-90,-y-88);
    RR(x,y,w,88,40,me?'#2f8bff':s==="YOU'RE FIRED"?'#ff4d4d':'#dfe5f3',8);g.textAlign='left';g.fillStyle=me||s==="YOU'RE FIRED"?'#fff':K;
    if(hi){const p=s.indexOf(hi),a=s.slice(0,p),b=s.slice(p+hi.length);let q=x+34;g.fillText(a,q,y+62);q+=g.measureText(a).width;g.fillStyle='#ffe95c';g.fillText(hi,q,y+62);q+=g.measureText(hi).width;g.fillStyle='#fff';g.fillText(b,q,y+62)}else g.fillText(s,x+34,y+62);g.restore()});
  g.restore();
  g.fillStyle='#fff';g.fillRect(50,120,980,126);L([[50,246],[1030,246]],8,K);avatar(140,184,46,t>=19.3);g.textAlign='left';g.fillStyle=K;font(54);g.fillText('BOSS',210,204);E(400,186,12,12,'#38c45b',0);
  g.fillStyle='#fff';g.fillRect(50,690,980,130);L([[50,690],[1030,690]],8,K);
  const d=DRAFT.find(([a,,c])=>t>=a&&t<c);font(48,800);if(d){const s=d[3].slice(0,Math.ceil(d[3].length*cl((t-d[0])/(d[1]-d[0]))));g.fillStyle=K;g.fillText(s,95,768);const w=g.measureText(s).width;if(t%.6<.35){g.fillStyle='#2f8bff';g.fillRect(101+w,725,6,52)}}else{g.fillStyle='#a7b0c6';g.fillText('Message',95,768)}
  E(965,750,38,38,d?'#2f8bff':'#c3cbe0',8);L([[950,752],[965,735],[980,752]],9,'#fff');L([[965,738],[965,768]],9,'#fff');g.restore();
  g.beginPath();g.roundRect(50,120,980,690,54);P(null,12)}
const hitA=(t,h,q)=>{const s=q?.5:1;const u=t-h;if(u<-.42*s||u>.55)return null;if(u<-.1)return mix(-1.15,-2.25,sm((u+.42*s)/(.32*s)));if(u<0)return mix(-2.25,.02,((u+.1)/.1)**2);if(u<.14)return .02-Math.sin(u/.14*Math.PI)*.12;return mix(.02,-1.15,sm((u-.14)/.4))};
function otto(x,y,o){g.save();g.translate(x,y-o.jump);g.rotate(o.lean);g.scale(1-o.sq*.5,1+o.sq);
  limb([[-88,-130],[-150,-95],o.lh],20,'#b79cff');
  g.beginPath();g.roundRect(-108,-355,216,380,104);P('#b79cff');g.save();g.beginPath();g.roundRect(-103,-350,206,370,99);g.clip();g.fillStyle='#fff';g.fillRect(-120,-150,240,190);g.restore();
  g.beginPath();g.moveTo(-104,-150);g.lineTo(104,-150);P(null,9);g.beginPath();g.moveTo(-18,-148);g.lineTo(18,-148);g.lineTo(28,-40);g.lineTo(0,-10);g.lineTo(-28,-40);g.closePath();P('#ff5a4f',8);
  RR(40,-112,62,34,7,'#ffe95c',6);font(20);g.textAlign='center';g.fillStyle=K;g.fillText('OTTO',71,-88);
  L([[-60,-352],[-75,-385]],9,K);L([[-20,-358],[-22,-396]],9,K);L([[25,-357],[36,-392]],9,K);
  const ey=-250;eyes(0,ey,42,48,o);for(const s of[-1,1]){g.beginPath();g.arc(s*48,ey,53,0,TAU);P(null,10)}L([[-8,ey-4],[8,ey-4]],10,K);
  g.beginPath();g.moveTo(-122,-300);g.quadraticCurveTo(0,-350,122,-300);g.lineTo(138,-268);g.quadraticCurveTo(0,-326,-138,-268);g.closePath();P('#35b36b',10);
  mouth(0,-172,34,o.m,false);
  g.beginPath();g.moveTo(0,-192);g.quadraticCurveTo(-30,-212,-66,-184);g.quadraticCurveTo(-34,-168,0,-180);g.quadraticCurveTo(34,-168,66,-184);g.quadraticCurveTo(30,-212,0,-192);P('#5a3a86',7);
  g.restore()}
function mallet(sx,sy,hx,hy,a){limb([[sx,sy],[(sx+hx)/2+14,Math.max(sy,hy)+24],[hx,hy]],20,'#b79cff');g.save();g.translate(hx,hy);g.rotate(a);limb([[-30,0],[190,0]],18,'#c98a4b');RR(150,-74,92,148,18,'#e8413c',11);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(166,-60,16,120);g.restore();E(hx,hy,25,25,'#b79cff',9)}
function office(t){
  const BY=1400,quake=t>=12.6&&t<15.2;
  let gr=g.createLinearGradient(0,800,0,1920);gr.addColorStop(0,'#173b4d');gr.addColorStop(1,'#0c1f33');g.fillStyle=gr;g.fillRect(-60,-60,1200,2040);
  g.globalAlpha=.5;for(let i=0;i<9;i++){const x=40+i*130,y=860+(i*173%300);L([[x,820],[x,y],[x+70,y+70],[x+70,1420]],8,'#2b6f7f');E(x,y,11,11,'#4fc3c0',0);const u=(t*.7+i*.31)%1;E(x+70,mix(y+70,1400,u),8,8,'#9ffff0',0)}g.globalAlpha=1;
  RR(150,870,250,150,14,'#fdf3d2',10);font(34);g.textAlign='center';g.fillStyle=K;g.fillText('ALWAYS',275,935);g.fillText('RIGHT',275,980);
  // frame for the finale
  if(t>=28.5){const u=t-28.7,y=u<0?-400:mix(780,985,1-Math.exp(-u*7)*Math.cos(u*16));if(u>=0){const z=1;g.save();g.translate(700,y);g.rotate(Math.sin(u*9)*.06*Math.exp(-u*2));RR(-150,-140,300,330,16,'#ffc531',12);RR(-118,-108,236,196,8,'#8fd6ff',9);g.save();g.beginPath();g.rect(-113,-103,226,186);g.clip();g.translate(0,130);g.scale(.62,.62);otto(0,0,{jump:0,lean:0,sq:0,lh:[-120,0],look:[0,0],shut:1,m:0});g.restore();font(26);g.textAlign='center';g.fillStyle=K;g.fillText('EMPLOYEE OF',0,128);g.fillText('THE MONTH',0,160);g.restore()}}
  // tube
  RR(860,790,150,480,20,'rgba(140,220,255,.35)',11);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(885,810,16,440);
  const T=TILES.filter(o=>t>=o.i&&t<o.h+.95),act=TILES.find(o=>t>=o.i&&t<o.h+.6),W1=TILES.map(o=>[o,hitA(t,o.h,o.q)]).filter(x=>x[1]!=null).pop();
  const a=W1?W1[1]:-1.15,o={jump:0,lean:0,sq:Math.sin(t*4)*.012,lh:[-112,-52],look:[0,0],m:sing('otto',t),brow:0};
  if(act){const u=t-act.h;
    if(u<0){o.look=[cl((tileX(act,t)-350)/260,-1,1),.55];o.brow=-.12;
      if(act.h<4&&t>1.9&&t<2.55){o.lean=.17;o.brow=.35}                 // squints at it
      if(act.h>9&&act.h<10&&t>8.55&&t<8.95){o.jump=26*Math.abs(Math.sin((t-8.55)*8));o.look=[0,-.2];o.lh=[-150,-250]} // "oh! got it"
      if(act.h>25&&t>23.95&&t<24.75){o.lean=.17+Math.sin((t-24)*18)*.05*(t>24.3);o.brow=.45}
      if(act.h>25&&t>=24.3&&t<24.75||act.h<4&&t>=2.2&&t<2.6)o.look=[Math.sin(t*22)*.7,.1]}
    else{o.shut=u>.12&&u<.8;o.sq+=u<.12?-.09:0;o.lean=u>.12?-.08:.06}}
  if(quake){o.jump+=Math.abs(Math.sin(t*17))*34;o.lean+=Math.sin(t*21)*.09}
  if(t>=15.2&&t<17){o.shut=1;o.lean=-.08;o.lh=[-112,-52]}
  if(t>=26.2&&t<27.3){o.shut=1;o.lean=-.08}
  if(t>=28.5){const u=t-28.5;o.look=[.7,-.6];if(u>.75){o.shut=1;o.lean=Math.sin(sm((u-.75)/.5)*Math.PI)*.3;o.lh=[-60,-175]}if(u>1.35){o.shut=0;o.look=[0,0];o.lh=[-165,-255];o.lean=-.05}}
  otto(350,BY,o);
  if(t>=29.85){const q=back((t-29.85)/.15);g.save();g.translate(195,1118);g.scale(q,q);for(let i=0;i<8;i++){const c=i/8*TAU;L([[Math.cos(c)*52,Math.sin(c)*52],[Math.cos(c)*74,Math.sin(c)*74]],9,'#ffe95c')}g.restore()}
  // belt
  RR(-30,BY,1140,130,40,'#5c6b88',12);const s=act&&(t<act.i+.45||(t>act.h+.35))?t*600:Math.floor(t)*0;for(let i=-1;i<14;i++)L([[(i*95+s%95),BY+16],[(i*95+s%95)-26,BY+48]],10,'#3f4b66');for(let i=0;i<7;i++){E(60+i*160,BY+84,27,27,'#8b9abb',9);E(60+i*160,BY+84,7,7,K,0)}
  for(const k of T){const x=tileX(k,t),u=t-k.h,done=u>=0,q=u-.62,y=q>0?BY-sm(q/.3)*760:BY,sq=done&&u<.35?Math.exp(-u*9)*.6*Math.cos(u*34):0;
    g.save();g.beginPath();g.rect(-60,795,1200,1200);g.clip();g.translate(x,y);g.scale((1+sq*.5)*(q>0?.62:1),(1-sq)*(q>0?1.1:1));const s=done?k.r:k.w;font(76);const w=Math.max(190,g.measureText(s).width+64);RR(-w/2,-126,w,120,20,done?'#ffe03a':'#fff',12);g.textAlign='center';g.fillStyle=done?'#d9262e':K;g.fillText(s,0,-39);g.restore();
    if(done&&u<.3){g.save();g.translate(x,BY-120);for(let i=0;i<12;i++){const c=i/12*TAU,r=120+u*520;L([[Math.cos(c)*r,Math.sin(c)*r*.75],[Math.cos(c)*(r+60*(1-u/.3)),Math.sin(c)*(r+60*(1-u/.3))*.75]],15,i%2?'#ffe03a':'#fff')}g.restore()}}
  const c=Math.cos(o.lean),n=Math.sin(o.lean),sx=350+88*c+140*n,sy=BY-o.jump+88*n-140*c;
  if(t<28.5)mallet(sx,sy,mix(430,470,cl((a+1.6)/1.6)),1236-o.jump,a);else limb([[sx,sy],[sx+62,sy+60],[sx+16,sy+90]],20,'#b79cff');
  if(t>=1.95&&t<2.6)txt('hm?',610,985,72,'#fff',-.08,pop(t,1.95,2.6));
  if(t>=2.2&&t<2.62||t>=24.3&&t<24.75){L([[540,1080],[640,1180]],26,K);L([[640,1080],[540,1180]],26,K);L([[540,1080],[640,1180]],13,'#ff4d4d');L([[640,1080],[540,1180]],13,'#ff4d4d')}
  if(t>=8.6&&t<9.1)txt('OHHH!',610,960,84,'#ffe03a',-.06,pop(t,8.6,9.1));
}
function tileX(k,t){const d=k.q?.32:.55,a=back((t-k.i)/d);return t<k.h+.34?mix(-220,585,cl((t-k.i)/d)<1?sm((t-k.i)/d):1):mix(585,935,sm((t-k.h-.34)/.26))}
function bedroom(t){
  let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#7fb6d9');gr.addColorStop(1,'#5c86bd');g.fillStyle=gr;g.fillRect(-60,-60,1200,2040);
  for(let i=0;i<7;i++){g.fillStyle='rgba(255,255,255,.08)';g.fillRect(i*180-20,-60,80,2000)}
  RR(700,210,270,250,12,'#bfe9ff',12);L([[835,210],[835,460]],10,K);L([[700,335],[970,335]],10,K);
  RR(-40,560,1160,700,60,'#9a6238',14);RR(110,520,860,560,170,'#fff',13);
  const A=t<7.4,B=t>=11.2&&t<12.6,Cc=t>=17&&t<18.3,D=t>=21.3&&t<23,F=t>=27.3;
  const o={x:0,y:760,rot:0,look:[0,.95],lid:.35,brow:-8,m:sing('kevin',t),smile:0};let therm=1,ph=0;
  if(A){const u=t-5.6;o.lid=0;o.brow=-22;o.look=[0,.9];o.y=760-sm(u/.12)*30;o.rot=u>.15?Math.sin(u*20)*.05:0;ph=Math.sin(t*40)*10}
  if(B){const u=t-11.2;o.lid=0;o.brow=24;o.look=[0,.4];o.x=Math.sin(t*70)*10;o.rot=Math.sin(t*34)*.05;ph=Math.sin(t*50)*34;therm=0}
  if(Cc){const u=t-17;o.lid=.1;o.brow=-20;o.look=[Math.sin(t*3)*.15,.95];o.y=760+u*28}
  if(D){const u=t-21.3;o.lid=u<.85?(u>.3&&u<.42?1:.05):.4;o.brow=u<.85?-22:-8;o.smile=u>.9;o.look=u<.7?[0,.95]:u<1?[0,0]:[0,.95];o.rot=u>.9?.06:0;ph=u>1.1?Math.sin(t*40)*7:0}
  if(F){const u=t-27.3;o.lid=u>.5&&u<.62?1:.3;o.brow=0;o.look=u<.4?[0,.95]:[0,0]}
  o.over=()=>{E(0,84,40,33,'#ff6b6b',9);E(-10,74,9,7,'rgba(255,255,255,.7)',0);for(const d of[-1,1])E(d*175,95,42,26,'rgba(255,90,90,.35)',0);
    // ice pack
    g.beginPath();g.moveTo(-150,-250);g.quadraticCurveTo(-190,-390,-40,-400);g.lineTo(40,-400);g.quadraticCurveTo(190,-390,150,-250);g.quadraticCurveTo(0,-195,-150,-250);P('#7fd0ff',11);RR(-38,-436,76,44,12,'#fff',10);
    if(therm){const f=F?Math.max(0,t-27.75):0;g.save();g.translate(50,188+f*f*1800);g.rotate(.5+f*5);RR(0,-11,150,22,11,'#fff',8);g.fillStyle='#ff4d4d';g.fillRect(70,-3,62,6);g.restore()}};
  kevin(t,o);
  if(Cc)for(const[x,y]of[[300,640],[790,700]]){const q=((t-17)*.9+x/900)%1;g.save();g.translate(x,y+q*150);g.beginPath();g.moveTo(0,-34);g.quadraticCurveTo(30,14,0,20);g.quadraticCurveTo(-30,14,0,-34);P('#7fd4ff',8);g.restore()}
  // blanket + phone seen from behind
  g.beginPath();g.moveTo(-40,1290);g.quadraticCurveTo(270,1200,540,1260);g.quadraticCurveTo(810,1200,1120,1290);g.lineTo(1120,2000);g.lineTo(-40,2000);g.closePath();P('#ffb84d',13);for(let i=0;i<14;i++)E(70+(i%5)*235+(Math.floor(i/5)%2)*110,1410+Math.floor(i/5)*170,30,30,'#ffd58a',0);
  g.save();g.translate(540+ph,1300+Math.abs(ph)*.4);g.rotate(ph*.004);gr=g.createRadialGradient(0,-120,20,0,-160,430);gr.addColorStop(0,'rgba(190,235,255,.4)');gr.addColorStop(1,'rgba(190,235,255,0)');g.fillStyle=gr;g.fillRect(-450,-600,900,520);
  RR(-170,-130,340,560,48,'#2d3350',13);RR(-140,-100,110,120,28,'#454d73',9);E(-108,-62,17,17,'#11152a',6);E(-62,-20,17,17,'#11152a',6);
  for(const d of[-1,1]){limb([[d*470,560],[d*330,330],[d*215,170]],96,'#8d5bd1');E(d*205,150,62,80,'#f8c19a',11);for(let i=0;i<4;i++)limb([[d*200,92+i*36],[d*112,88+i*38]],28,'#f8c19a')}g.restore();
  if(A){txt('NO',250,330,130,'#fff',-.14,pop(t,5.8,7.4));txt('NO',540,250,130,'#fff',.03,pop(t,6.1,7.4));txt('NO',830,340,130,'#ff6b6b',.14,pop(t,6.4,7.4))}
  if(B)txt('AAAAAAA',540+Math.sin(t*60)*8,300,170,'#ff5a4f',-.05,pop(t,11.35,12.6));
  if(D&&t>22.3)txt('ok.',800,330,110,'#fff',.08,pop(t,22.35,23));
}
function bossRoom(t){const u=t-18.3;
  let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1a1e3d');gr.addColorStop(1,'#3a2c52');g.fillStyle=gr;g.fillRect(-60,-60,1200,2040);
  for(let i=0;i<10;i++){g.fillStyle=i%2?'#26305e':'#5b6fb5';g.fillRect(140,190+i*52,800,52)}g.beginPath();g.rect(140,190,800,520);P(null,14);
  const lit=u>1;if(lit){gr=g.createRadialGradient(540,760,60,540,760,700);gr.addColorStop(0,'rgba(255,225,140,.65)');gr.addColorStop(1,'rgba(255,225,140,0)');g.fillStyle=gr;g.fillRect(-60,-60,1200,2040)}
  const r=sm((u-.45)/.55),k=Math.cos(r*Math.PI),fr=k<0;g.save();g.translate(540,0);g.scale(Math.max(.03,Math.abs(k)),1);
  RR(-330,430,660,900,150,'#7a2f35',14);if(!fr)for(const[x,y]of[[-150,640],[150,640],[-150,900],[150,900],[0,770]])E(x,y,18,18,'#4f1c22',7);
  else{const sad=u>1.5;duck(0,820,1.05,{body:1,look:sad?[0,-.2]:[0,.1],brow:u>1.35?.42:-.25,m:sing('duck',t)});
    if(u>1.5)for(const d of[-1,1]){const q=((u-1.5)*.55+(d>0?.4:0))%1;g.save();g.translate(d*92,806+q*210);g.beginPath();g.moveTo(0,-38);g.quadraticCurveTo(33,16,0,24);g.quadraticCurveTo(-33,16,0,-38);P('#7fd4ff',9);g.restore()}}
  g.restore();
  RR(-40,1300,1160,700,24,'#8a5530',14);RR(330,1230,420,96,16,'#ffe9b0',11);font(58);g.textAlign='center';g.fillStyle=K;g.fillText('THE BOSS',540,1298);
  if(u>1.05&&u<1.3)for(let i=0;i<16;i++){const c=i/16*TAU,q=430+(u-1.05)*900;L([[540+Math.cos(c)*q,820+Math.sin(c)*q],[540+Math.cos(c)*(q+110),820+Math.sin(c)*(q+110)]],18,'#ffe03a')}
  txt('me too.',540,330,140,'#fff',-.04,pop(t,20.3,21.3));
}
function draw(t){
  const[a,k]=shotAt(t),u=t-a;let z=1,cx=540,cy=960,sh=0;
  for(const T of TILES){const q=t-T.h;if(q>=0&&q<.22)sh=(1-q/.22)*20}
  if(t>=12.6&&t<15.1)sh=Math.max(sh,11);if(t>=11.35&&t<12.4)sh=8;if(t>=19.32&&t<19.6)sh=14;if(t>=26.75&&t<27)sh=12;
  if(k==='K'){z=1.04+u*.035;cy=800}if(k==='B'){z=1+.1*sm((u-1.4)/1.2);cy=820}
  if(k==='M'&&t<3.6){const q=sm((t-1.7)/.35)*(1-sm((t-3.3)/.3));z=1+.2*q;cy=mix(960,1180,q);cx=mix(540,470,q)}
  if(k==='M'&&t>=23.8&&t<26){const q=sm((t-23.8)/.35)*(1-sm((t-25.7)/.3));z=1+.24*q;cy=mix(960,1180,q);cx=mix(540,470,q)}
  if(k==='M'&&t>=28.5){const q=sm((t-28.5)/.4);z=1+.12*q;cy=mix(960,1080,q)}
  if(sh)z=Math.max(z,1.03);cx=cl(cx,W/2/z,W-W/2/z);cy=cl(cy,H/2/z,H-H/2/z);
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.translate(W/2+Math.sin(t*91)*sh,H/2+Math.cos(t*77)*sh);g.scale(z,z);g.translate(-cx,-cy);
  if(k==='M'){office(t);chat(t)}else if(k==='K')bedroom(t);else bossRoom(t);
  g.setTransform(1,0,0,1,0,0);
  if(t<1.7){const q=1-sm((t-1.5)/.2);txt('the guy inside',540,415,92,'#fff',0,q);txt('your autocorrect',540,525,104,'#ffe03a',0,q)}
}
