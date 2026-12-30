// node brand.cjs -> avatar.png (800x800), banner.png (2560x1440, content inside the 1546x423 safe area)
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+path.join(__dirname,'ep01/index.html')+'#r');
await p.evaluate(()=>document.fonts.load('900 80px Inter'));
const r=await p.evaluate(()=>{
 const rays=(w,h,x,y,a,c)=>{C.width=w;C.height=h;g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle=c;for(let i=0;i<14;i++){const q=i/14*TAU;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(q)*3000,y+Math.sin(q)*3000);g.lineTo(x+Math.cos(q+.22)*3000,y+Math.sin(q+.22)*3000);g.fill()}};
 const o=(x={})=>({t:.3,m:0,dx:0,jump:0,lean:0,sq:0,arm:1,wave:0,look:[0,0],lit:1,...x}),out={};
 rays(800,800,400,420,'#ff2f8e','#ff5aa6');g.save();g.translate(400,722);g.scale(1.68,1.68);gus(0,-15,o({m:.9,look:[.1,-.1],hand:[-125,-190]}));g.restore();out.avatar=C.toDataURL();
 rays(2560,1440,1280,720,'#4a2bc4','#5d3be0');
 g.font='900 190px Inter';g.textAlign='center';g.lineJoin='round';g.strokeStyle=K;g.lineWidth=46;g.strokeText('TINY STAFF',1280,690);g.fillStyle='#ffe03a';g.fillText('TINY STAFF',1280,690);
 g.font='900 50px Inter';g.lineWidth=16;g.strokeText('the tiny idiots who run your house',1280,775);g.fillStyle='#fff';g.fillText('the tiny idiots who run your house',1280,775);
 const Y=915;gus(640,Y,o({m:.8,hand:[-120,-190]}));food('egg',1920,Y,1,o({m:.7,lean:.1}));
 for(const [k,x,m] of [['tomato',150,.6],['pickle',390,.8],['cheese',2170,.5],['milk',2430,.4]])food(k,x,Y,1,o({m}));out.banner=C.toDataURL();return out});
for(const k in r)fs.writeFileSync(path.join(__dirname,k+'.png'),Buffer.from(r[k].split(',')[1],'base64'));await b.close()})();
