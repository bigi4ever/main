// Shared drawing kit for Staffed By Idiots episodes (from ep01).
const C=document.getElementById('c'),g=C.getContext('2d'),W=1080,H=1920,TAU=Math.PI*2,K='#15131c';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const back=x=>{x=cl(x);const c=2.2;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
function P(fill,lw=10){if(fill){g.fillStyle=fill;g.fill()}if(lw){g.strokeStyle=K;g.lineWidth=lw;g.lineJoin=g.lineCap='round';g.stroke()}}
const E=(x,y,rx,ry=rx,f,lw,r=0)=>{g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),r,0,TAU);P(f,lw)};
const RR=(x,y,w,h,r,f,lw)=>{g.beginPath();g.roundRect(x,y,w,h,r);P(f,lw)};
const L=(pts,w,c)=>{g.beginPath();g.moveTo(...pts[0]);if(pts.length===3)g.quadraticCurveTo(...pts[1],...pts[2]);else pts.slice(1).forEach(p=>g.lineTo(...p));g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;g.stroke()};
const limb=(pts,w,c)=>{L(pts,w+16,K);L(pts,w,c)};
function eyes(x,y,r,gap,o){for(const s of[-1,1]){const ex=x+s*gap,ey=y+(s>0?-r*.12:0);
  if(o.shut){g.beginPath();g.arc(ex,ey,r*.75,Math.PI*1.1,Math.PI*1.9);P(null,9);continue}
  E(ex,ey,r,r*(o.wide?1.12:1),'#fff',8);E(ex+o.look[0]*r*.5,ey+o.look[1]*r*.5,r*(o.wide?.24:.36),undefined,K,0);
  if(o.brow!=null)L([[ex-r*.8,ey-r*1.45-s*o.brow*r],[ex+r*.8,ey-r*1.45+s*o.brow*r]],11,K)}}
function mouth(x,y,w,m,frozen){if(m>.05){E(x,y+m*w*.4,w*(.55+.2*m),w*(.15+.75*m),'#6b1020',8);g.save();g.beginPath();g.ellipse(x,y+m*w*.4,w*.6,w*(.1+.7*m),0,0,TAU);g.clip();E(x,y+m*w*1.05,w*.5,w*.4,'#ff6f7d',0);g.restore()}
  else if(frozen){g.beginPath();g.moveTo(x-w*.6,y);for(let i=1;i<=4;i++)g.lineTo(x-w*.6+i*w*.3,y+(i%2?-7:7));P(null,8)}
  else{g.beginPath();g.arc(x,y-w*.35,w*.6,.5,Math.PI-.5);P(null,8)}}
function kevin(t,o){g.save();g.translate(540+o.x,o.y);g.rotate(o.rot);
  g.beginPath();g.moveTo(-430,620);g.quadraticCurveTo(-400,300,-150,280);g.lineTo(150,280);g.quadraticCurveTo(400,300,430,620);P('#8d5bd1',12);
  g.beginPath();g.moveTo(-90,270);g.lineTo(0,420);g.lineTo(90,270);P('#f6b98f',11);
  for(const d of[-1,1])E(d*262,20,44,62,'#f0a77b',11);
  const ch=o.chew!=null,cs=ch?Math.sin(o.chew*Math.PI):0,jaw=ch?Math.abs(Math.cos(o.chew*Math.PI)):0,ck=d=>[d*(208+d*cs*14),112+jaw*14,(92+d*cs*24)*o.full,(84+d*cs*18)*o.full];
  if(ch)for(const d of[-1,1])E(...ck(d),'#f8c19a',12);
  g.beginPath();g.roundRect(-255,-240,510,560+jaw*34,190);P('#f8c19a',12);
  if(ch)for(const d of[-1,1]){const[a,b,c,e]=ck(d);E(a,b,c-5,e-5,'#f8c19a',0);E(a+d*18,b-6,c*.45,e*.36,'rgba(255,110,110,.35)',0)}g.fillStyle='rgba(120,80,90,.22)';g.beginPath();g.roundRect(-205,175,410,132,110);g.fill();
  g.beginPath();g.moveTo(-262,-60);for(const[a,b,c,d]of[[-330,-190,-215,-215],[-240,-350,-110,-290],[-60,-400,30,-300],[130,-390,160,-275],[300,-300,235,-195],[320,-130,262,-60]])g.quadraticCurveTo(a,b,c,d);g.quadraticCurveTo(170,-175,0,-165);g.quadraticCurveTo(-170,-175,-262,-60);P('#5a3a2b',12);
  for(const d of[-1,1]){const x=d*98,y=-20;E(x,y,74,74*(o.squint&&d>0?1:1),'#fff',10);E(x+o.look[0]*34,y+o.look[1]*34,25,25,K,0);
    g.save();g.beginPath();g.ellipse(x,y,70,70,0,0,TAU);g.clip();g.fillStyle='#e39d74';const l=o.lid*(o.squint&&d<0?1.5:1);g.fillRect(x-80,y-80,160,150*cl(l));if(l>.02){g.fillStyle=K;g.fillRect(x-80,y-80+150*cl(l),160,9)}g.restore();
    L([[x-60,y-112+d*o.brow],[x+60,y-112-d*o.brow]],24,'#5a3a2b')}
  g.beginPath();g.moveTo(-12,45);g.quadraticCurveTo(50,95,-6,100);P('#f0a77b',10);
  if(ch){const mx=cs*34,my=182+jaw*30; // closed lips grinding side to side
    g.beginPath();g.moveTo(mx-58,my+cs*10);g.quadraticCurveTo(mx-22,my-20,mx,my);g.quadraticCurveTo(mx+22,my+20,mx+58,my-cs*10);P(null,12);
    L([[mx-74,my-14+cs*10],[mx-64,my+16+cs*10]],8,K);L([[mx+74,my-16-cs*10],[mx+64,my+14-cs*10]],8,K);
    if(!o.dry)for(let i=0;i<7;i++){const u=(o.chew*.55+i*.37)%1;g.save();g.translate(mx+((i*3)%7-3)*17*(1+u*1.6),my+16+u*u*190-u*36);g.rotate(u*7+i);RR(-9,-7,18,14,4,(o.crumbs||['#a8e07f','#6cc04a'])[i%2],5);g.restore()}}
  else if(o.m>.05){E(0,185,55+30*o.m,14+62*o.m,'#6b1020',10);E(0,185+42*o.m,40,22*o.m,'#ff6f7d',0)}else{g.beginPath();if(o.smile)g.arc(0,130,85,.45,Math.PI-.45);else{g.moveTo(-55,188);g.lineTo(55,182)}P(null,11)}
  if(o.over)o.over();
  g.restore()}
// speech / caption text with a fat outline
const txt=(s,x,y,sz,c,r=0,a=1)=>{if(a<=0)return;g.save();g.translate(x,y);g.rotate(r);g.scale(a,a);g.font=`900 ${sz}px Inter`;g.textAlign='center';g.lineJoin='round';g.strokeStyle=K;g.lineWidth=sz*.26;g.strokeText(s,0,0);g.fillStyle=c;g.fillText(s,0,0);g.restore()};
const pop=(t,a,b)=>t>=a&&t<b?back((t-a)/.15):0;
const singer=N=>(who,t)=>{let m=0;for(const n of N)if(n.who===who&&t>=n.t-.04&&t<n.t+n.d+.1)m=Math.max(m,(n.v==='m'?.14:1)*cl((t-n.t+.04)/.07)*cl((n.t+n.d+.1-t)/.1));return m};
// closing gag of every episode: a rubber stamp. a = slam time
const stamp=(t,a,y=1000)=>{if(t<a)return;const u=t-a,k=1+1.6*(1-sm(u/.11));g.save();g.translate(540,y);g.rotate(-.1);g.scale(k,k);g.globalAlpha=cl(u/.06);RR(-440,-170,880,330,34,'#fff',14);RR(-416,-146,832,282,24,null,0);g.strokeStyle='#e0261f';g.lineWidth=14;g.stroke();g.textAlign='center';g.fillStyle='#e0261f';g.font='900 92px Inter';g.fillText('STAFFED BY',0,-46);g.font='900 176px Inter';g.fillText('IDIOTS',0,106);g.restore()};
