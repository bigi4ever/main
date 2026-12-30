// Rendering upgrade: every outlined shape gets soft volume (light from top-left), plus fur, knit, glossy eyes, contact shadows, depth of field.
let SHADE=1,CONTACT=1;
P=function(fill,lw=10){
  if(fill){g.fillStyle=fill;g.fill();
    if(SHADE&&lw>=9&&typeof fill==='string'&&fill[0]==='#'){const k=Math.hypot(g.getTransform().a,g.getTransform().b);g.save();g.clip();g.lineJoin='round';g.lineWidth=lw+4;g.strokeStyle=K;
      g.shadowColor='rgba(35,10,60,.34)';g.shadowBlur=34*k;g.shadowOffsetX=-15*k;g.shadowOffsetY=-20*k;g.stroke();
      g.shadowColor='rgba(255,255,255,.62)';g.shadowBlur=16*k;g.shadowOffsetX=10*k;g.shadowOffsetY=13*k;g.stroke();g.restore()}}
  if(lw){g.strokeStyle=K;g.lineWidth=lw*.86;g.lineJoin=g.lineCap='round';g.stroke()}};
const eyes0=eyes;eyes=function(x,y,r,gap,o){eyes0(x,y,r,gap,o);if(!o.shut)for(const s of[-1,1]){const ex=x+s*gap+o.look[0]*r*.5,ey=y+(s>0?-r*.12:0)+o.look[1]*r*.5;E(ex+r*.12,ey-r*.13,r*.12,undefined,'#fff',0)}};
limb=function(pts,w,c){L(pts,w+14,K);L(pts,w,c);g.save();g.translate(-w*.14,-w*.18);g.globalAlpha*=.38;L(pts,w*.3,'#fff');g.restore()};
const R=(i,n)=>{const q=Math.sin(i*91.7+n*47.3)*9999;return q-Math.floor(q)};
// short hairs scattered in an ellipse; dark ones low-right, light ones high-left
const fur=(x,y,rx,ry,dark,light,n=70,len=17)=>{for(let i=0;i<n;i++){const a=R(i,1)*TAU,q=Math.sqrt(R(i,2))*.9,px=x+Math.cos(a)*rx*q,py=y+Math.sin(a)*ry*q,lit=(px-x)/rx+(py-y)/ry<0;g.beginPath();g.moveTo(px,py);g.quadraticCurveTo(px+(px-x)*.06,py+len*.5,px+(px-x)*.1+(R(i,3)-.5)*8,py+len);g.strokeStyle=lit?light:dark;g.lineWidth=3.2;g.lineCap='round';g.globalAlpha=.55;g.stroke()}g.globalAlpha=1};
const tuft=(x,y,d,c)=>{for(let i=0;i<4;i++)L([[x,y+i*20],[x+d*(24-i*3),y+8+i*24]],9,K);for(let i=0;i<4;i++)L([[x-d*5,y+i*20],[x+d*(20-i*3),y+8+i*24]],7,c)};
const contact=(x,y,rx,ry=22)=>{if(!CONTACT)return;g.save();g.filter='blur(14px)';E(x+14,y,rx,ry,'rgba(20,10,50,.5)',0);g.restore()};
const dof=r=>{g.save();g.setTransform(1,0,0,1,0,0);g.filter=`blur(${r}px)`;g.drawImage(C,0,0);g.restore()};
const glow=(x,y,r,c,a=1)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,c.replace(/[\d.]+\)$/,'0)'));g.save();g.globalAlpha=a;g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.restore()};
const post=()=>{let q=g.createRadialGradient(480,760,500,540,960,1250);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(15,5,45,.42)');g.fillStyle=q;g.fillRect(0,0,W,H);g.save();g.globalCompositeOperation='soft-light';q=g.createLinearGradient(0,0,W,H);q.addColorStop(0,'rgba(255,240,200,.45)');q.addColorStop(1,'rgba(60,40,140,.35)');g.fillStyle=q;g.fillRect(0,0,W,H);g.restore()};
