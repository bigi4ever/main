// "Fetch": he only pretended to throw the ball. The dog takes the job seriously.
const DUR=28,S=[[0,'park']],THROW=.9,OUT=[1.1,4.4,7.2,10,12.9],IN=[2.85,5.7,8.45,11.15],DROP=[3.3,6.15,8.9,11.85],MOON=15.5,SHOW=16.9,STARE=17.9,TAKE=19.6,FAKE=20.95,GO=21.35,BACK=24.5,TOSS=25.55,CATCH=26.05;
window.META={DUR,S,OUT,IN,DROP,MOON,SHOW,STARE,TAKE,FAKE,GO,BACK,TOSS,CATCH};
const seg=(t,a,b)=>sm((t-a)/(b-a)),lin=(t,a,b)=>cl((t-a)/(b-a)),G=1420,HB=1345;let Z=1,CX=540,CY=960;
const squash=(u,k=.2)=>u<0?0:-Math.sin(u*20)*k*Math.exp(-u*6);
const poof=(x,y,u,z=1)=>{if(u<0||u>1)return;g.save();g.filter='blur(9px)';for(let i=0;i<24;i++){const a=R(i,7)*TAU,q=.5+R(i,8)*.6;g.globalAlpha=(1-u)*.62;E(x+Math.cos(a)*(50+Math.sqrt(u)*330*q)*z,y-u*70*R(i,9)+Math.sin(a)*(24+Math.sqrt(u)*90*q)*z,(26+u*52*R(i,4)+12)*z,undefined,i%3?'#e9dfc0':'#fff',0)}g.restore()};
const ball=(x,y,r,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);E(0,0,r,r,'#d8f03a',9);g.beginPath();g.arc(-r*1.15,0,r*.95,-.72,.72);g.strokeStyle='#fff';g.lineWidth=6;g.stroke();g.beginPath();g.arc(r*1.15,0,r*.95,Math.PI-.72,Math.PI+.72);g.stroke();g.restore()};
const eye=(x,y,r,lk,wide)=>{E(x,y,r,r,'#fff',8);E(x+lk[0]*r*.5,y+lk[1]*r*.5,r*(wide?.28:.42),undefined,K,0);E(x+lk[0]*r*.5+r*.14,y+lk[1]*r*.5-r*.14,r*.13,undefined,'#fff',0)};
const at=(x,y,rot,s,f)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);f();g.restore()};
// ---- everything the dog finds (origin = bottom centre)
const tree=(t,lk,run)=>{for(const[a,b]of[[-95,-6],[-40,26],[35,24],[92,-4]])limb([[a*.3,-70],[a*.8,-50],[a+(run?Math.sin(t*24+a)*34:0),b]],24,'#7a4c2a');
  g.beginPath();g.moveTo(-44,-50);g.quadraticCurveTo(-26,-300,-40,-480);g.lineTo(40,-480);g.quadraticCurveTo(26,-300,46,-50);g.closePath();P('#8a5a33',12);for(const[a,b]of[[-12,-120],[10,-230],[-8,-340]])L([[a,b],[a+4,b-60]],7,'rgba(50,20,0,.4)');
  for(const[a,b,r]of[[-150,-560,130],[150,-570,135],[0,-500,140],[-80,-720,140],[90,-740,135],[0,-640,170]])E(a,b,r,r*.92,'#58b94f',12);E(0,-630,150,140,'#58b94f',0);E(-30,-700,120,90,'#7fd66a',0);fur(0,-640,250,190,'#2f8a3a','#a8ee8e',120,22);
  E(150,-470,62,26,'#b98a4c',9);E(150,-520,40,42,'#ff8f3a',9);g.beginPath();g.moveTo(180,-522);g.lineTo(218,-510);g.lineTo(180,-498);g.closePath();P('#ffd23a',7);eye(138,-536,15,lk,1);eye(168,-536,15,lk,1)};
const stop=(t,lk)=>{RR(-215,-440,24,440,6,'#5b6b86',10);RR(191,-440,24,440,6,'#5b6b86',10);g.beginPath();g.rect(-192,-420,384,330);g.fillStyle='rgba(190,235,255,.55)';g.fill();P(null,8);L([[-150,-380],[-60,-140]],12,'rgba(255,255,255,.6)');RR(-250,-480,500,54,16,'#e8483f',12);RR(-150,-120,300,26,8,'#c98f55',9);
  RR(-90,-560,180,74,12,'#3f6fd1',10);g.fillStyle='#fff';g.font='900 54px Inter';g.textAlign='center';g.fillText('BUS',0,-504);
  for(const d of[-1,1])limb([[d*26,-110],[d*34,-60],[d*32,-16]],20,'#d9b49a'),E(d*38,-8,26,13,'#5a3a6a',7);
  g.beginPath();g.moveTo(-50,-250);g.quadraticCurveTo(-92,-140,-78,-96);g.lineTo(78,-96);g.quadraticCurveTo(92,-140,50,-250);g.closePath();P('#b56fc9',11);for(let i=0;i<9;i++)E((i%3-1)*36,-210+Math.floor(i/3)*40,7,7,'#f3c9ff',0);
  E(0,-372,34,30,'#e9e9f2',9);E(0,-304,64,62,'#e9e9f2',10);E(0,-292,54,54,'#ffd0b0',9);eye(-22,-300,20,lk);eye(22,-300,20,lk);g.beginPath();g.moveTo(-14,-262);g.quadraticCurveTo(0,-268,14,-262);P(null,7);RR(-46,-160,92,66,14,'#3a2f4a',9);g.beginPath();g.arc(0,-160,26,Math.PI,0);P(null,8);for(const d of[-1,1])E(d*48,-156,17,17,'#ffd0b0',7)};
const police=(t,lk)=>{const f=Math.sin(t*16)>0;RR(-60,-268,60,34,10,f?'#ff3b3b':'#7a1f28',9);RR(0,-268,60,34,10,f?'#1f2f7a':'#3b7bff',9);glow(f?-30:30,-260,230,f?'rgba(255,60,60,.75)':'rgba(70,130,255,.75)');
  g.beginPath();g.moveTo(-150,-140);g.lineTo(-105,-236);g.lineTo(100,-236);g.lineTo(160,-140);g.closePath();P('#f4f6ff',12);g.beginPath();g.moveTo(-120,-142);g.lineTo(-88,-218);g.lineTo(-10,-218);g.lineTo(-10,-142);g.closePath();P('#a9dcff',8);g.beginPath();g.moveTo(10,-142);g.lineTo(10,-218);g.lineTo(84,-218);g.lineTo(130,-142);g.closePath();P('#a9dcff',8);
  g.save();g.beginPath();g.rect(-6,-236,150,94);g.clip();E(58,-150,38,44,'#e0a37c',8);RR(18,-206,82,26,10,'#26356e',7);eye(44,-162,14,lk,1);eye(72,-162,14,lk,1);g.restore();
  RR(-250,-146,500,100,34,'#f4f6ff',12);RR(-120,-140,200,88,6,'#26356e',8);g.fillStyle='#fff';g.font='900 38px Inter';g.textAlign='center';g.fillText('POLICE',-20,-82);E(234,-104,14,18,'#ffe58a',7);for(const d of[-150,150]){E(d,-42,48,48,'#2b2b38',10);E(d,-42,20,20,'#c9cedd',7)}};
const rex=(t,lk,o={})=>{const c='#6fbf73',d='#4c9a5b',st=o.run?Math.sin(t*20)*60:0;
  limb([[-120,-300],[-330,-250],[-470+Math.sin(t*3)*20,-400]],84,c);limb([[-60,-200],[-90-st*.4,-110],[-70-st,-30]],92,d);E(-46-st,-20,84,34,d,12);
  g.beginPath();g.moveTo(-170,-420);g.bezierCurveTo(-250,-200,-120,-120,20,-130);g.bezierCurveTo(190,-150,190,-330,150,-460);g.bezierCurveTo(130,-560,150,-640,120,-700);g.lineTo(-40,-700);g.bezierCurveTo(-40,-600,-110,-560,-170,-420);g.closePath();P(c,14);g.save();g.clip();E(90,-300,110,230,'#dff0b8',0);for(let i=0;i<6;i++)L([[10,-160-i*62],[190,-170-i*62]],6,'rgba(60,110,50,.3)');fur(-60,-380,150,240,'#3f8a50','#a9e8a5',80,14);g.restore();
  limb([[60,-200],[90+st*.4,-110],[70+st,-30]],92,c);E(96+st,-20,88,36,c,12);for(const k of[-40,0,40])E(110+st+k,-6,13,11,'#fff6da',6);
  for(const[a,b]of[[-176,-420],[-120,-530],[-60,-640],[-70,-770]]){g.beginPath();g.moveTo(a-22,b+34);g.lineTo(a-56,b-26);g.lineTo(a+18,b-24);g.closePath();P('#ff9a4a',10)}
  const m=o.m||0;g.beginPath();g.roundRect(-20,-760+m*30,300,110+m*40,40);P(c,13);if(m>.05){RR(20,-770,250,60+m*70,20,'#6b1020',9)}g.beginPath();g.moveTo(-70,-690);g.bezierCurveTo(-120,-930,40,-960,120,-930);g.bezierCurveTo(200,-900,320,-880,320,-800);g.quadraticCurveTo(322,-728,250,-728);g.lineTo(40,-728);g.quadraticCurveTo(-20,-720,-70,-690);g.closePath();P(c,14);for(let i=0;i<6;i++){const x=60+i*38;g.beginPath();g.moveTo(x,-730);g.lineTo(x+14,-698);g.lineTo(x+28,-730);g.closePath();P('#fff',7)}
  E(282,-830,9,12,K,0);E(250,-836,8,11,K,0);eye(74,-866,46,lk,o.wide);eye(154,-872,42,lk,o.wide);if(o.wide)for(const q of[-1,1])L([[114+q*22,-934],[114+q*76,-926]],12,d);
  if(o.up)for(const a of[70,150])limb([[a,-520],[a+40,-590],[a+10,-660]],30,d);else for(const a of[90,150])limb([[a,-480],[a+66,-450],[a+70,-500]],30,d)};
const moon=(t,lk)=>{const r=330;glow(0,-r,620,'rgba(255,250,215,.55)');limb([[0,-2*r-20],[0,-2*r-120]],0.1,'#fff');
  L([[120,-2*r+10],[120,-2*r-210]],16,K);L([[120,-2*r+10],[120,-2*r-210]],7,'#ddd');g.beginPath();g.moveTo(124,-2*r-206);g.quadraticCurveTo(180,-2*r-236+Math.sin(t*5)*10,246,-2*r-200);g.lineTo(246,-2*r-120);g.quadraticCurveTo(180,-2*r-150+Math.sin(t*5)*10,124,-2*r-122);g.closePath();P('#ff5a4f',9);
  for(const d of[-1,1])limb([[d*20,-2*r-50],[d*24,-2*r-20],[d*26,-2*r+4]],30,'#f0f2fa');RR(-52,-2*r-150,104,110,30,'#f0f2fa',10);RR(-24,-2*r-116,48,34,6,'#ff9a4a',6);E(0,-2*r-196,66,62,'#f0f2fa',10);E(0,-2*r-194,46,42,'#26356e',8);eye(-17,-2*r-196,15,lk,1);eye(17,-2*r-196,15,lk,1);
  E(0,-r,r,r,'#e9e4d2',15);g.save();g.beginPath();g.arc(0,-r,r-8,0,TAU);g.clip();for(const[a,b,c]of[[-140,-460,70],[120,-520,46],[60,-330,92],[-170,-230,56],[170,-170,60],[-30,-120,44],[-30,-560,30],[230,-380,36]]){E(a,b,c,c*.82,'#cdc6b0',9);g.beginPath();g.ellipse(a,b+5,c-9,c*.82-9,0,.3,Math.PI-.3);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=6;g.stroke()}const q=g.createRadialGradient(-110,-450,60,0,-r,r);q.addColorStop(0,'rgba(255,255,255,.35)');q.addColorStop(.6,'rgba(0,0,40,0)');q.addColorStop(1,'rgba(20,10,70,.5)');g.fillStyle=q;g.fillRect(-r,-2*r,2*r,2*r);g.restore()};
const PILE=[[tree,-150,HB,.98],[stop,1130,HB,1.02],[police,1130,HB-492,.96],[rex,520,HB-20,1.02],[moon,585,HB-20-955,1]];
// dog at a gallop
const runDog=(x,y,s,t,o={})=>{const ph=t*26,hop=Math.abs(Math.sin(ph))*22;for(let i=0;i<4;i++){const q=ph+i*1.7,fx=[-62,-26,26,62][i]*s*1.7,ex=x+fx*1.25+Math.cos(q)*90*s,ey=y-10-Math.max(0,Math.sin(q))*70*s;limb([[x+fx,y-130*s-hop],[x+fx*1.15+Math.cos(q)*50*s,y-70*s],[ex,ey]],40*s,'#c9854a');E(ex,ey,40*s,25*s,'#fff4e2',9)}dog(x,y-70*s-hop,s,{t,rot:o.rot||-.0001,flap:.55,big:1,...o})};
function park(n){// n = night amount
  const lp=(a,b)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return`rgb(${A.map((v,i)=>Math.round(mix(v,B[i],n))).join()})`};
  g.save();g.setTransform(1,0,0,1,0,0);let q=g.createLinearGradient(0,0,0,1400);q.addColorStop(0,lp('#4fb4f5','#10123a'));q.addColorStop(1,lp('#d9f4ff','#4a3f86'));g.fillStyle=q;g.fillRect(0,0,W,H);if(n>.05){g.globalAlpha=n;for(let i=0;i<90;i++)E(R(i,1)*W,R(i,2)*1100,1.5+R(i,3)*3,undefined,'#fff',0)}g.restore();
  g.save();g.globalAlpha=1-n;glow(880,170,560,'rgba(255,240,170,.95)',1-n);E(880,170,88,88,'#fff3b8',0);for(const[a,b,s]of[[120,240,1],[620,90,.8],[1180,420,1.1],[-260,520,1.1],[400,-260,1.2]])for(const[c,d,r]of[[-80,10,56],[0,-20,80],[84,8,60],[20,24,66]])E(a+c*s,b+d*s,r*s*1.15,r*s*.8,'rgba(255,255,255,.92)',0);g.restore();
  for(const[y,h,c,p]of[[1130,120,lp('#9fd8b0','#3a3f7a'),.0021],[1210,80,lp('#7cc987','#33396d'),.0034]]){g.beginPath();g.moveTo(-1200,2000);for(let x=-1200;x<=2400;x+=60)g.lineTo(x,y-Math.sin(x*p+y)*h);g.lineTo(2400,2000);g.closePath();g.fillStyle=c;g.fill()}
  for(let i=0;i<14;i++){const x=-1050+i*250+R(i,1)*90,y=1190-R(i,2)*30;RR(x-12,y,24,90,4,lp('#8a5a33','#3a2a4a'),0);E(x,y-40,74+R(i,3)*24,84,lp('#5fae5c','#2c3a66'),0)}
  for(let x=-1200;x<2400;x+=74){g.beginPath();g.moveTo(x,1330);g.lineTo(x,1180);g.lineTo(x+26,1152);g.lineTo(x+52,1180);g.lineTo(x+52,1330);g.closePath();P(n>.5?'#8f8fc8':'#fffdf2',7)}for(const y of[1210,1280])RR(-1200,y,3600,24,4,lp('#fffdf2','#8f8fc8'),6);dof(3);
  q=g.createLinearGradient(0,1300,0,2100);q.addColorStop(0,lp('#8fdc66','#4a6a8a'));q.addColorStop(1,lp('#3f9a45','#22355e'));g.fillStyle=q;g.fillRect(-1300,1310,3800,2200);
  for(let i=0;i<240;i++){const x=-1100+R(i,1)*3400,y=1330+R(i,2)*R(i,5)*900,h=16+(y-1300)*.045;L([[x,y],[x+4,y-h*.6],[x+(R(i,3)-.3)*16,y-h]],4,i%2?lp('#5fbb4a','#33507a'):lp('#b7f08a','#6a8ab0'))}
  for(let i=0;i<22;i++){const x=-900+R(i,11)*3000,y=1470+R(i,12)*620;for(let k=0;k<5;k++)E(x+Math.cos(k*TAU/5)*9,y+Math.sin(k*TAU/5)*9,7,7,i%2?'#fff':'#ffd0ec',0);E(x,y,6,6,'#ffd23a',0)}}
const SC={park(t){
  const night=seg(t,13.9,15.3)*(1-seg(t,22.7,23.7)),dark=night;park(night);
  const man0=545,cat0=180,dog0=885,stare=t>=STARE&&t<GO;
  // ---- the pile
  const L0=i=>DROP[i]+.35,imp=i=>i===4?MOON:L0(i);
  PILE.forEach(([f,px,py,s],i)=>{const go=GO+.12+[.42,.1,.16,.3,.95][i],gu=t-go;if(gu>1.9)return;let x=px,y=py,rot=0,sc=s;const o={},all=[.0,.12,.2,.3,.42][i];
    let lk=t>=STARE+all?[(man0-px)*(i===3?0:1)>0?.7:i===3?-.3:-.7,.95]:[Math.sin(t*1.3+i)*.7,i===3&&t>MOON-1.3?-.9:0];if(t>TAKE+.5&&t<GO)lk=[(200-px)>0?.7:-.8,.9];
    if(i<3){const u=(t-DROP[i])/.35;if(u<0||t<IN[i])return;if(u<1){const c=[1010,G-260];x=mix(c[0],px,u);y=mix(c[1],py,u)-Math.sin(u*Math.PI)*430;rot=(1-u)*[1.2,-1,.9][i];sc=mix([.55,.6,.7][i],s,u)}else y=py+squash(t-L0(i),.12)*90}
    if(i===3){if(t<IN[3])return;const u=lin(t,IN[3],L0(3));x=mix(2150,px,1-(1-u)**1.7);y=py-Math.abs(Math.sin(u*14))*34*(u<1);rot=u<1?.05*Math.sin(u*28):0;o.wide=t<L0(3)+.7||t>MOON-1.1;o.m=u<1?.8:0;o.up=0}
    if(i===4){if(t<MOON-.55)return;y=mix(py-1900,py,lin(t,MOON-.55,MOON)**2);if(t>MOON)y+=squash(t-MOON,.2)*110;rot=t>MOON?Math.sin((t-MOON)*2.2)*.025:0}
    if(i===3&&t>MOON)y+=squash(t-MOON,.2)*60;
    if(gu>0){const d=1900*gu*gu+500*gu;x+=d;if(i<4)y-=Math.abs(Math.sin(gu*16+i))*60,rot+=.09+Math.sin(gu*16)*.05;o.run=1;o.up=0;lk=[.9,0];if(i===2)y=mix(y,HB+30,cl(gu*2.4));if(i===4){y=mix(py,HB-40,cl(gu*2)**2)}}
    if(i<2&&t>=L0(i)||i===3)contact(x,py+6,230*s,34);if(i===4&&gu>0){at(x,y-330,gu*3.4,1,()=>{g.translate(0,330);moon(t,lk)})}else at(x,y,rot,sc,()=>f(t,lk,i===0?o.run:o));
    if(i<4)poof(px,HB,(t-L0(i))/.6,1.3)});
  poof(585,HB,(t-MOON)/.8,2.4);
  // debris thrown up by the moon
  // ---- man
  const o={t,look:[.8,.1],mk:1};let mx=man0,my=G,rot=0,held='r',bp=null;const HID=[-178,-105];
  if(t<.45){o.r=[150,-300];o.look=[.7,-.2]}else if(t<THROW){const q=seg(t,.45,.8);o.r=[mix(150,190,q),mix(-300,-430,q)];rot=mix(0,.10,q)}else if(t<THROW+.35){const q=lin(t,THROW,THROW+.1);o.r=[mix(190,230,q),mix(-430,-200,q)];rot=-.12;held='swap'}else held='hid';
  if(t>=THROW+.35&&t<SHOW){o.l=HID;o.lh=1;const i=OUT.findIndex((a,k)=>t<(OUT[k+1]||99)),r=i;// after round r
    const after=DROP.filter(d=>t>=d).length,since=after?t-DROP[after-1]:9;
    if(after===0){o.look=t<1.75?[.8,.1]:t<2.3?[0,.1]:[.6,0];o.shut=t>1.8&&t<2.35;o.mk=1.7;my+=t>1.6&&t<2.6?-Math.abs(Math.sin(t*22))*9:0}
    else if(since<.35){o.look=[.8,-.6];o.wide=1;o.mk=.2}
    else if(after===1){o.look=since<.8?[-.9,-.5]:[.8,.1];o.mk=1.3;if(since>.6&&since<1.15)o.r=[190,-210+Math.sin(t*20)*12]}
    else if(after===2){o.look=since<.75?[.9,-.3]:[.8,.1];o.mk=.35;if(since>.6&&since<1.15)o.r=[195,-225+Math.sin(t*20)*16]}
    else if(after===3){o.look=since<.75?[.9,-.7]:[.8,.1];o.mk=-.5;o.wide=1;if(since>.6&&since<1.15)o.r=[195,-240+Math.sin(t*24)*20]}
    else{o.wide=1;o.mk=-.7;o.look=t<13.1?[0,-1]:t<14?[Math.sin(t*3)*.7,0]:[.3,-1];if(t>MOON-.6&&t<MOON+.2)o.m=.9;if(t>=MOON+.2){o.look=t<16.3?[0,-1]:[0,0];o.gr=1}}}
  if(t>=SHOW&&t<TAKE+.35){const q=seg(t,SHOW,SHOW+.5);o.l=[mix(-178,-165,q),mix(-105,-265,q)];o.lh=1;held='show';o.look=t<STARE?[-.6,.5]:t<STARE+.55?[.8,-.1]:t<STARE+1?[-.3,-1]:[0,0];o.mk=t<STARE?.5:.05;o.gr=t>=STARE+.3;o.wide=t>STARE;o.brow=t>STARE+.3?.25:null;if(t>STARE+.4)my+=Math.sin(t*60)*2}
  if(t>=TAKE+.35&&t<BACK){held='cat';if(t<FAKE+.12){o.l=[-150,-240];o.lh=1;o.look=[-.9,.0];o.mk=0;o.wide=1;if(t>TAKE+.7){o.l=null;o.lh=0;o.look=[-.8,-.2+Math.sin(t*14)*.2]}}else{o.look=[.9,-.3];o.wide=1;o.m=.7;if(t>GO){const u=t-GO;mx=man0+2300*u*u+300*u;rot=.22;o.legs=2;my=G-120-Math.abs(Math.sin(u*22))*40;o.l=[-190,-330];o.lh=1;o.r=[210,-330]}}}
  if(t>=BACK){held='cat';const q=lin(t,BACK,BACK+.6);mx=mix(1500,man0,sm(q));if(q<1){o.legs=2;rot=-.14;my=G-120*(1-q**6)-Math.abs(Math.sin(t*22))*30;o.look=[-.7,0]}o.wide=t<CATCH+.35;o.look=t<TOSS?[-.6,.1]:t<CATCH?[-.3,-.7]:t<26.5?[.4,-.1]:[.7,-.2];o.mk=t<CATCH?.8:t<26.5?.8:1.6;if(q>=1&&t<TOSS+.1)o.sq=Math.sin(t*26)*.02;
    if(t>=TOSS){o.r=[150,mix(-120,-300,seg(t,TOSS,CATCH))]}if(t>=CATCH){held='r';o.r=[150,-300];o.sq=squash(t-CATCH,.08)}}
  const MS=.88,mp=(p)=>[mx+(p[0]*Math.cos(rot)-p[1]*Math.sin(rot))*MS,my+(p[0]*Math.sin(rot)+p[1]*Math.cos(rot))*MS];
  if(held==='hid')ball(...mp([-206,-140]),42);
  if(mx<2300)man(mx,my,MS,{...o,rot:rot||0});
  if(held==='r'&&o.r)ball(...mp([o.r[0]+6,o.r[1]-46]),42);if(held==='swap'){const q=lin(t,THROW+.1,THROW+.35);if(q<=0)ball(...mp([o.r[0],o.r[1]-40]),42);else ball(...mp([mix(230,-206,q),mix(-200,-140,q)]),42)}if(held==='show')ball(...mp([o.l[0]-6,o.l[1]-46]),42);
  if(t>=BACK&&t<CATCH+.5){// proud of his stick
    const q=lin(t,CATCH,CATCH+.4),[a,b]=mp([0,-318]);at(a,b+q*q*320,q*2-.08,1,()=>{limb([[-120,6],[0,-8],[120,4]],22,'#8a5a33');limb([[60,-4],[84,-34],[96,-44]],12,'#8a5a33')})}
  if(t>=FAKE+.12&&t<GO+.25||t>=STARE+.4&&t<TAKE)drop(mx+110,my-470+((t*1.3)%1)*70,.9);
  // ---- cat
  const c={t,lid:.45,look:[0,0],flip:1};if(t<THROW+.3)c.look=[-.7,-.3];else if(t<2.3){c.look=[-.8,.1]}else if(t<2.75)c.look=[0,0],c.lid=.6;else if(t<12.9){const d=DROP.filter(d=>t>=d).pop();c.look=d&&t-d<.9?[-.8,-.7]:d&&t-d<1.5?[-.8,.1]:[0,0];c.shut=(t%2.7)<.12}else if(t<MOON-.2)c.look=[0,-1];else if(t<SHOW)c.look=[0,0],c.lid=.55;else c.look=[-.9,0];
  let cb=null;const cp=p=>[cat0-p[0]*.74,G+p[1]*.74];
  if(t>=TAKE&&t<GO+.5){let p;if(t<TAKE+.35){const q=seg(t,TAKE,TAKE+.28);p=[mix(-70,-285,q),mix(-20,-335,q)]}else if(t<TAKE+.65){const q=seg(t,TAKE+.35,TAKE+.65);p=[mix(-285,-205,q),mix(-335,-215,q)]}else if(t<FAKE){const q=seg(t,TAKE+.75,FAKE-.1);p=[mix(-205,40,q),mix(-215,-540,q)];c.rot=-.08*q}else{const q=lin(t,FAKE,FAKE+.1);p=[mix(40,-260,q),mix(-540,-210,q)];c.rot=.12*(1-seg(t,FAKE+.3,FAKE+.5));if(t>FAKE+.14){const k=seg(t,FAKE+.14,FAKE+.4);p=[mix(-260,-70,k),mix(-210,-30,k)]}}c.paw=p;if(t>=TAKE+.3){if(t<FAKE+.1)cb=[p[0],p[1]-44];else{const k=seg(t,FAKE+.1,FAKE+.34);cb=[mix(-260,172,k),mix(-230,-46,k)]}}}
  else if(t>=GO+.5&&t<TOSS)cb=[172,-46];
  if(t>GO&&t<BACK+.2){c.look=t<23.4?[-.9,0]:[0,0];c.lid=.5}if(t>=BACK+.2)c.look=[-.8,-.1];
  if(t>=TOSS-.15&&t<TOSS+.3){const q=lin(t,TOSS-.1,TOSS+.08);c.paw=[mix(-60,-170,q),mix(-20,-280,q)]}
  if(cb&&(t>=FAKE+.1))ball(...cp(cb),42);cat(cat0,G,.74,c);if(cb&&t<FAKE+.1)ball(...cp(cb),42);
  if(t>23.45&&t<BACK+.9){const q=seg(t,23.45,23.8);g.save();g.beginPath();g.moveTo(cat0-62*q,G-196);g.quadraticCurveTo(cat0,G-196+62*q,cat0+62*q,G-196);g.closePath();P('#fff',8);for(const a of[-24,0,24])L([[cat0+a*q,G-192],[cat0+a*q,G-180+16*q-Math.abs(a)*.3]],4,K);g.restore()}
  if(t>=TOSS&&t<CATCH){const q=lin(t,TOSS,CATCH);ball(mix(310,mp([156,-346])[0],q),mix(1200,mp([156,-346])[1],q)-Math.sin(q*Math.PI)*320,42,q*8)}
  // ---- dog
  const i=OUT.filter(a=>t>=a).length-1,out=i>=0?t-OUT[i]:-1,D=.8;
  if(i<0)dog(dog0,G-(t>.3?Math.abs(Math.sin(t*13))*34:0),D,{t,look:t<THROW?[-.5,-.4]:[.9,-.7],tongue:1,big:1,flap:t>.3?.2:0});
  else if(i<4){const back=t-IN[i];if(out<.75){const u=out;runDog(dog0+2200*u*u+200*u,G,D,t,{tongue:1,look:[.9,0]});poof(dog0-30,G-10,u/.6,.7)}
    else if(back>=0&&t<OUT[i+1]){const q=lin(t,IN[i],DROP[i]);if(q<1){const x=mix(1650,dog0,1-(1-q)**1.6);if(i<3)at(x+175,G-270,[1.45,-.25,.2][i],[.55,.6,.7][i],()=>PILE[i][0](t,[0,0],0));runDog(x,G,D,t,{look:[-.6,0],big:0,m:.35})}else{const s=t-DROP[i];dog(dog0,G-(s>.35?Math.abs(Math.sin(t*13))*20:0),D,{t,look:[-.8,-.1],tongue:1,big:1,sq:squash(s+.1,.12)})}}}
  else{if(out<.75){runDog(dog0+2200*out*out+200*out,G,D,t,{tongue:1,look:[.9,0]});poof(dog0-30,G-10,out/.6,.7)}
    else if(t>=MOON-.55){const q=lin(t,MOON-.55,MOON),y=mix(-900,G,q*q),o2={t,look:[-.8,-.1],tongue:1,big:1,sq:squash(t-MOON,.2)};if(q<1){o2.flap=1;o2.m=.6;o2.rot=-.0001}
      if(t>SHOW+.35)o2.look=[-.95,.0];if(t>STARE){o2.tongue=0;o2.wag=0}if(t>STARE+.9&&t<TAKE+.3)drop(dog0+48,G-335+((t*.8)%1)*110,.8);if(t>TAKE+.6)o2.look=[-1,-.1],o2.wag=1;if(t>FAKE&&t<GO+.5){o2.look=[.9,-.4];o2.flap=.4}if(t>=GO+.5&&t<BACK){o2.look=t<23.3?[.9,0]:[-1,0];o2.tongue=0;o2.wag=t>24?1:0}if(t>=BACK)o2.look=[-.7,-.1],o2.tongue=t>BACK+.4?1:0;if(t>=26.6)o2.look=[-.5,-.4],o2.wag=1;
      const hx=t>FAKE+.1&&t<GO+.6?mix(0,70,Math.sin(lin(t,FAKE+.1,GO+.6)*Math.PI)):0;dog(dog0+hx,y,D,o2)}}
}};
const CAM=[[0,1.08,540,1100],[2.3,1.08,540,1100],[2.8,1.0,545,1080],[3.35,.84,500,1010],[5.5,.84,500,1010],[6.2,.74,560,980],[8.3,.74,560,980],[8.9,.7,560,930],[11,.7,560,930],[11.6,.64,560,860],[13.7,.64,560,860],[14.6,.6,560,560],[15.6,.56,560,640],[16.5,.56,560,640],[16.9,1.12,505,1120],[17.7,1.12,505,1120],[17.95,.56,560,640],[18.5,.56,560,640],[18.9,1.08,540,1100],[19.5,1.12,500,1110],[20.9,1.12,500,1110],[21.35,.62,560,860],[22.8,.62,560,860],[23.4,1.1,500,1120],[24.4,1.1,500,1120],[25,1.08,540,1100],[28,1.08,540,1100]];
function draw(t){let j=CAM.findIndex(c=>c[0]>t);if(j<0)j=CAM.length-1;const p=CAM[j-1],n=CAM[j],q=sm((t-p[0])/(n[0]-p[0])),c=[1,2,3].map(k=>mix(p[k],n[k],q));
  let sh=0;const hit=(b,p,d=.3)=>{if(t>=b&&t<b+d)sh=Math.max(sh,p*(1-(t-b)/d))};DROP.forEach((d,i)=>hit(d+.35,[14,20,22,34][i]));hit(MOON,60,.6);for(let i=0;i<4;i++)hit(IN[3]+i*.24,18,.15);if(t>GO+.1&&t<23)sh=Math.max(sh,12);
  [Z,CX,CY]=c;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.translate(W/2+Math.sin(t*91)*sh,H/2+Math.cos(t*77)*sh);g.scale(Z,Z);g.translate(-CX,-CY);CONTACT=1;SC.park(t);g.setTransform(1,0,0,1,0,0);post();
  txt('FETCH!',540,360,170,'#ffe03a',-.04,pop(t,THROW,1.75));txt('hehe',300,560,100,'#fff',-.1,pop(t,1.85,2.45));
  txt('the ball.',540,330,120,'#fff',-.03,pop(t,DROP[0]+.6,OUT[1]));txt('the BALL.',540,330,130,'#fff',-.03,pop(t,DROP[1]+.55,OUT[2]));txt('BALL!!',540,330,150,'#ffe03a',-.03,pop(t,DROP[2]+.55,OUT[3]))}
