// The cast: a man, a cat, a dog, a sandwich. Origin = seat / floor contact, y up is negative.
const drop=(x,y,s=1,c='#7fd4ff')=>{g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(0,-28);g.quadraticCurveTo(25,12,0,18);g.quadraticCurveTo(-25,12,0,-28);P(c,7);g.restore()};
function sandwich(x,y,s,o={}){const T=o.toast?'#c8792a':'#f3c98b',D=o.toast?'#7d4212':'#d79a55';g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(s,s);
  RR(-105,18,210,40,18,T,10);g.beginPath();g.moveTo(-118,16);for(let i=0;i<8;i++)g.quadraticCurveTo(-118+i*30+15,i%2?-2:40,-118+(i+1)*30,14);g.lineTo(110,-4);g.lineTo(-110,-4);g.closePath();P('#7ed04b',8);
  RR(-100,-16,200,20,8,'#f0483e',8);g.beginPath();g.moveTo(-108,-34);g.lineTo(108,-34);g.lineTo(104,-14);g.lineTo(60,-14);g.lineTo(40,8);g.lineTo(18,-14);g.lineTo(-104,-14);g.closePath();P('#ffd23a',8);
  g.beginPath();g.moveTo(-108,-34);g.quadraticCurveTo(-112,-112,0,-114);g.quadraticCurveTo(112,-112,108,-34);g.closePath();P(T,10);g.save();g.globalAlpha=.55;L([[-78,-74],[-52,-96],[-20,-104]],13,'#fff');g.restore();for(const[a,b]of[[-55,-72],[-15,-90],[30,-76],[66,-62],[-2,-62]])E(a,b,7,4.5,'#fff3d6',0,.4);if(o.toast)for(const a of[-60,0,60])L([[a-14,-50],[a+14,-98]],8,D);
  if(o.slime)for(const[a,b,c]of[[-90,30,46],[-30,55,70],[45,50,58],[88,20,40]]){g.beginPath();g.roundRect(a-9,b-20,18,c+Math.sin((o.t||0)*5+a)*8,9);g.fillStyle='rgba(150,230,255,.85)';g.fill();g.strokeStyle=K;g.lineWidth=5;g.stroke()}
  g.restore()}
const helmet=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,TAU);{const q=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);q.addColorStop(0,'rgba(230,248,255,.10)');q.addColorStop(.75,'rgba(170,220,255,.18)');q.addColorStop(1,'rgba(130,190,255,.55)');g.fillStyle=q;g.fill()}g.strokeStyle=K;g.lineWidth=12;g.stroke();g.beginPath();g.arc(x,y,r-24,3.5,4.4);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=15;g.lineCap='round';g.stroke()};
const goggles=(x,y,w,h,c)=>{RR(x-w/2,y-h/2,w,h,h*.42,null,0);g.fillStyle='rgba(160,225,255,.35)';g.fill();g.strokeStyle=K;g.lineWidth=26;g.stroke();g.strokeStyle=c;g.lineWidth=12;g.stroke()};
function man(x,y,s,o){const sk='#ffc9a3',sw=o.bare?sk:'#ffcf33';g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(s*(1-(o.sq||0)*.5),s*(1+(o.sq||0)));if(!o.rot)contact(0,o.legs===1?100:0,150);
  if(o.legs)for(const d of[-1,1]){const a=o.legs===2?[[d*48,-20],[d*(70+Math.sin((o.t||0)*30+d)*30),70],[d*60,150]]:[[d*46,-30],[d*120,-55],[d*112,90]];limb(a,30,'#3f6fd1');E(a[2][0]+d*16,a[2][1]+12,36,18,'#e8e8f0',9)}
  if(o.l)limb([[-92,-185],[(o.l[0]-92)/2-34,(o.l[1]-150)/2+30],o.l],32,sw);
  g.beginPath();g.moveTo(-70,-240);g.bezierCurveTo(-120,-190,-140,-60,-118,-4);g.quadraticCurveTo(0,18,118,-4);g.bezierCurveTo(140,-60,120,-190,70,-240);g.closePath();P(sw,12);if(o.bare){g.save();g.clip();g.beginPath();g.moveTo(-160,40);g.lineTo(-160,-150);g.quadraticCurveTo(-80,-150,-66,-270);g.lineTo(-34,-270);g.quadraticCurveTo(0,-150,34,-270);g.lineTo(66,-270);g.quadraticCurveTo(80,-150,160,-150);g.lineTo(160,40);g.closePath();P('#fff',9);g.restore();g.beginPath();g.moveTo(0,-62);g.bezierCurveTo(-60,-110,-34,-146,0,-116);g.bezierCurveTo(34,-146,60,-110,0,-62);P('#ff5a7a',8)}else{g.save();g.clip();for(let j=0;j<11;j++)for(let i=-6;i<=6;i++){const kx=i*24+(j%2)*12,ky=-232+j*23;g.beginPath();g.moveTo(kx-8,ky);g.lineTo(kx,ky+10);g.lineTo(kx+8,ky);g.strokeStyle='rgba(190,120,0,.38)';g.lineWidth=4;g.stroke()}g.restore();RR(-58,-272,116,48,18,'#ffe07a',10);for(let i=-3;i<4;i++)L([[i*16,-262],[i*16,-234]],4,'rgba(190,120,0,.4)');}
  for(const d of[-1,1])E(d*112,-395,24,34,'#f3b088',10);
  g.beginPath();g.moveTo(-96,-330);g.bezierCurveTo(-130,-470,-90,-590,0,-592);g.bezierCurveTo(90,-590,130,-470,96,-330);g.bezierCurveTo(80,-236,-80,-236,-96,-330);P(sk,12);for(const d of[-1,1]){glow(d*66,-372,40,'rgba(255,90,90,.45)');}for(let i=0;i<34;i++){const a=R(i,5)*Math.PI,q=.72+R(i,6)*.25;E(Math.cos(a)*84*q,-322+Math.sin(a)*54*q,1.9,undefined,'rgba(110,70,60,.55)',0)}for(const y of[-520,-534])L([[-34,y],[0,y-5],[34,y]],4,'rgba(190,110,80,.45)');
  if(!o.beanie){g.beginPath();g.moveTo(0,-590);g.bezierCurveTo(-10,-680,70,-690,60,-636);g.bezierCurveTo(54,-606,20,-618,28,-640);P(null,11)}
  eyes(0,-448,40,42,{look:o.look||[0,0],brow:o.brow,shut:o.shut,wide:o.wide});if(o.lid&&!o.shut)for(const d of[-1,1]){g.save();g.beginPath();g.ellipse(d*42,-448,38,38,0,0,TAU);g.clip();g.fillStyle='#eda87f';g.fillRect(d*42-44,-490,88,84*o.lid);L([[d*42-44,-490+84*o.lid],[d*42+44,-490+84*o.lid]],8,K);g.restore()}
  const m=o.m||0;if(m>.05)mouth(0,-322,48,m);else if(o.gr){g.beginPath();g.roundRect(-52,-338,104,40,18);P('#fff',9);for(let i=-2;i<3;i++)L([[i*20,-334],[i*20,-302]],5,K)}else{const q=o.mk==null?.6:o.mk;g.beginPath();g.moveTo(-44,-314);g.quadraticCurveTo(0,-314+q*44,44,-314);P(null,10)}
  g.beginPath();g.moveTo(-16,-430);g.bezierCurveTo(-54,-352,-30,-336,6,-340);g.bezierCurveTo(44,-344,40,-384,16,-430);P('#ffb088',10);
  if(o.tears)for(const d of[-1,1])for(let i=0;i<2;i++){const u=((o.t||0)*1.4+i*.5+(d>0?.25:0))%1;drop(d*(62+u*22),-405+u*110,.75)}
  if(o.beanie){g.beginPath();g.moveTo(-108,-500);g.bezierCurveTo(-110,-660,110,-660,108,-500);g.closePath();P('#e8483f',11);RR(-120,-528,240,44,20,'#fff',10);E(0,-630,30,30,'#fff',10);RR(-86,-280,172,48,20,'#e8483f',10);RR(40,-262,46,120,16,'#e8483f',10)}
  if(o.snorkel){goggles(0,-448,196,100,'#ff5a4f');limb([[112,-330],[150,-420],[140,-640]],20,'#ff8b2b')}
  if(o.r){limb([[92,-185],[(o.r[0]+92)/2+40,(o.r[1]-150)/2+36],o.r],32,sw)}
  if(o.food)sandwich(o.food[0],o.food[1],.95,{t:o.t,slime:o.slime,toast:o.toast});
  if(o.l&&o.food||o.lh)E(o.l[0],o.l[1],31,30,sk,10);if(o.r)E(o.r[0],o.r[1],31,30,sk,10);
  if(o.helmet)helmet(0,-440,205);g.restore()}
function cat(x,y,s,o){const c='#a7aed6',w='#f4f4ff';g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(s*(o.flip?-1:1)*(1-(o.sq||0)*.5),s*(1+(o.sq||0)));if(!o.rot&&!o.head)contact(0,2,185);
  if(!o.head){if(o.tail!==0)limb([[120,-50],[250,-40],[215,-190+Math.sin((o.t||0)*3)*24]],26,c);
  g.beginPath();g.moveTo(-110,-250);g.bezierCurveTo(-190,-150,-190,0,-120,0);g.lineTo(120,0);g.bezierCurveTo(190,0,190,-150,110,-250);P(c,12);fur(0,-130,140,120,'#7078ab','#d3d8f5',110,20);E(0,-72,82,66,w,0);fur(0,-72,74,56,'#c9c9e6','#fff',36,14);
  for(const d of[-1,1])if(!(d<0&&o.paw))E(d*48,-6,40,24,w,10);}
  for(const d of[-1,1]){g.beginPath();g.moveTo(d*140,-300);g.lineTo(d*132,-452);g.lineTo(d*34,-392);g.closePath();P(c,12);g.beginPath();g.moveTo(d*118,-340);g.lineTo(d*116,-412);g.lineTo(d*68,-384);g.closePath();g.fillStyle='#ffb3c7';g.fill()}
  for(const d of[-1,1])tuft(d*150,-292,d,c);E(0,-290,166,116,c,12);fur(0,-300,150,98,'#7078ab','#d3d8f5',90,15);E(0,-240,74,48,w,0);for(const a of[-34,0,34])L([[a,-398],[a*.8,-364]],11,'#7f87b8');
  for(const d of[-1,1]){const ex=d*70,ey=-306,r=44;E(ex,ey,r,o.shut?1:r,o.shut?K:'#e9f59a',10);if(!o.shut){E(ex+(o.look?o.look[0]*18:0),ey+(o.look?o.look[1]*16:0),o.big?31:12,o.big?31:30,K,0);E(ex+12,ey-16,8,8,'#fff',0);const l=o.lid==null?.42:o.lid;if(l>.02){g.save();g.beginPath();g.ellipse(ex,ey,r-4,r-4,0,0,TAU);g.clip();g.fillStyle='#8a92c2';g.fillRect(ex-50,ey-50,100,96*l);L([[ex-50,ey-50+96*l],[ex+50,ey-50+96*l]],9,K);g.restore()}}}
  g.beginPath();g.moveTo(-15,-264);g.lineTo(15,-264);g.lineTo(0,-248);g.closePath();P('#ff8fae',6);if(o.m>.05)mouth(0,-232,28,o.m);else{g.beginPath();g.moveTo(-30,-236);g.quadraticCurveTo(-15,-220,0,-240);g.quadraticCurveTo(15,-220,30,-236);P(null,8)}
  for(const d of[-1,1])for(const k of[-8,14])L([[d*96,-250+k],[d*190,-262+k*2.2]],6,K);
  if(o.paw){limb([[-90,-130],[(o.paw[0]-90)/2,o.paw[1]-40],o.paw],36,c);E(o.paw[0],o.paw[1],34,29,w,10)}
  if(o.goggles)goggles(0,-306,270,112,'#ffd21f');if(o.beanie){g.beginPath();g.moveTo(-90,-384);g.quadraticCurveTo(0,-520,90,-384);g.closePath();P('#35b36b',10);E(0,-458,22,22,'#fff',9)}
  if(o.bowl){g.beginPath();g.arc(0,-300,225,.62,Math.PI-.62,true);g.closePath();g.fillStyle='rgba(200,240,255,.3)';g.fill();P(null,12)}if(o.helmet)helmet(0,-305,235);g.restore()}
function dog(x,y,s,o){const c='#c9854a',e='#7a4a26',w='#fff4e2';g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(s*(1-(o.sq||0)*.5),s*(1+(o.sq||0)));if(!o.rot)contact(0,2,150);const t=o.t||0,wag=Math.sin(t*22)*40*(o.wag==null?1:o.wag);
  if(o.tail!==0)limb([[100,-60],[190,-100],[205+wag,-200]],24,c);
  g.beginPath();g.moveTo(-84,-260);g.bezierCurveTo(-130,-120,-140,-10,-104,0);g.lineTo(104,0);g.bezierCurveTo(140,-10,130,-120,84,-260);P(c,12);fur(0,-130,104,122,'#8d5526','#ecb47c',90,22);E(0,-86,56,78,w,0);fur(0,-86,48,68,'#dcc7a4','#fff',34,18);for(const d of[-1,1])E(d*52,-6,42,24,w,10);RR(-88,-250,176,34,15,'#e8483f',10);E(0,-206,21,21,'#ffd21f',8);
  const f=o.flap||0;E(0,-400,128,142,c,12);fur(0,-410,112,124,'#8d5526','#ecb47c',90,17);E(58,-436,56,60,'#e8b27a',0);
  E(0,-338,104,72,w,11);const m=o.m||0;
  if(m>.05){E(0,-300+m*46,62+m*24,18+m*78,'#6b1020',10);E(0,-290+m*88,38,30*m,'#ff6f7d',0)}else{g.beginPath();g.moveTo(-60,-330);g.quadraticCurveTo(-30,-296,0,-326);g.quadraticCurveTo(30,-296,60,-330);P(null,10)}
  if(o.tongue&&m<.05){const l=o.tongue*(62+Math.sin(t*16)*8);g.beginPath();g.roundRect(8,-312,46,l+20,22);P('#ff7f93',9);L([[31,-302],[31,-300+l*.5]],5,'#d94f68')}
  if(o.drool)for(let i=0;i<2;i++){const u=(t*1.1+i*.5)%1;drop(i?-52:66,-290+u*190,.8)}
  E(0,-378,38,27,'#2b1d1a',9);E(-11,-389,12,7,'rgba(255,255,255,.95)',0);for(const d of[-1,1])for(const[a,b]of[[62,-345],[74,-328],[56,-322]])E(d*a,b,3.4,undefined,'#6b4a34',0);
  const lk=o.look;for(const d of[-1,1]){const r=o.big?47:42;if(o.shut){g.beginPath();g.arc(d*50,-462,32,.3,Math.PI-.3);P(null,10);continue}E(d*50,-452,r,r,'#fff',10);const L0=lk?lk:[d*.55,d*.35];E(d*50+L0[0]*19,-452+L0[1]*19,o.big?28:16,o.big?28:16,K,0);if(o.big)E(d*50+L0[0]*19+8,-464+L0[1]*19,9,9,'#fff',0)}
  if(o.big)for(const d of[-1,1])L([[d*78,-512],[d*28,-534]],13,e);
  if(!o.noears)for(const d of[-1,1]){g.save();g.translate(d*112,-512);g.rotate(d*(-.2-f*2.02)+Math.sin(t*26+d)*f*.25);g.beginPath();g.moveTo(-30,-6);g.bezierCurveTo(-52,90,-44,190,0,196);g.bezierCurveTo(46,190,50,80,28,-8);g.closePath();P(e,12);fur(0,90,34,86,'#4e2b12','#a8713f',26,20);g.restore()}
  if(o.goggles)goggles(0,-452,236,110,'#35d0c3');if(o.beanie){g.beginPath();g.moveTo(-104,-512);g.quadraticCurveTo(0,-680,104,-512);g.closePath();P('#3f8ee8',10);E(0,-604,24,24,'#fff',9)}
  if(o.shower){g.beginPath();g.arc(0,-505,122,Math.PI,0);g.closePath();P('#ff9ed2',11);RR(-134,-520,268,34,16,'#ffd0ea',10);for(const[a,b]of[[-50,-560],[10,-590],[56,-552]])E(a,b,12,12,'#fff',0)}
  if(o.helmet)helmet(0,-420,232);g.restore()}
