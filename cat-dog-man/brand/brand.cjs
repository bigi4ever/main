// node brand/brand.cjs -> brand/avatar.png (800x800), brand/banner.png (2560x1440; text stays inside YouTube's 1546x423 safe area)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});
await p.goto('file://'+path.join(__dirname,'../ep02/index.html')+'#r');await p.evaluate(()=>document.fonts.load('900 80px Inter'));
const shot=async(w,h,f,name)=>{const d=await p.evaluate(`(()=>{C.width=${w};C.height=${h};g.setTransform(1,0,0,1,0,0);CONTACT=0;SHADE=1;
const rays=(x,y,a,b,r,n)=>{g.fillStyle=a;g.fillRect(0,0,${w},${h});g.fillStyle=b;for(let i=0;i<n;i++){const q=i*TAU/n;g.beginPath();g.moveTo(x,y);g.arc(x,y,r,q,q+TAU/n/2);g.closePath();g.fill()}};
(${f})(rays);return C.toDataURL('image/png').slice(22)})()`);fs.writeFileSync(path.join(__dirname,name),Buffer.from(d,'base64'))};
await shot(800,800,rays=>{rays(400,430,'#ff7a4f','#ff9166',900,20);glow(400,420,480,'rgba(255,245,190,.75)');
  dog(640,905,.98,{t:.3,rot:.0001,tongue:1,big:1,look:[-.5,-.3],tail:0});man(360,960,1.18,{t:.3,rot:.0001,look:[0,-.85],lid:.35,mk:-.8,tears:0});cat(352,372,.74,{t:0,rot:.0001,lid:.45,look:[0,.1],tail:1})},'avatar.png');
await shot(2560,1440,rays=>{rays(1280,760,'#ff7a4f','#ff8a5e',2000,36);glow(1280,720,1100,'rgba(255,240,180,.65)');
  const y=905;dog(642,y+5,.68,{t:.3,rot:.0001,tongue:1,big:1,look:[.6,-.1],tail:0});cat(866,y,.72,{t:0,rot:.0001,lid:.45,look:[.4,0],tail:0});man(1935,y+140,.75,{t:.3,rot:.0001,look:[-.75,.35],lid:.35,mk:-.8});
  g.beginPath();g.rect(0,y-4,2560,900);g.fillStyle='#e0553a';g.fill();L([[-20,y-4],[2580,y-4]],14,K);
  txt('HUMAN LOSES',1405,655,102,'#fff',-.02);txt('AGAIN',1405,782,130,'#ffe03a',-.02);
  RR(1065,808,680,92,22,'#1d2238',10);g.textAlign='center';g.font='900 50px Inter';g.fillStyle='#fff';g.fillText('PETS',1185,872);g.fillText('HUMAN',1607,872);g.font='900 70px Inter';g.fillStyle='#ff5a4f';g.fillText('5 : 0',1380,879);
  0},'banner.png');
await b.close()})();
