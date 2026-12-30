// node render.cjs <epDir> <outDir>            -> video.mp4 (silent) + meta.json, 4 parallel browsers
// node render.cjs <epDir> <outDir> 1.2,5,...  -> stills only
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process'),path=require('path');
const out=process.argv[3],st=process.argv[4],EP=path.resolve(process.argv[2]),FPS=30,N=4;fs.mkdirSync(out,{recursive:true});
const page=async b=>{const p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+path.join(EP,'index.html')+'#r');await p.evaluate(()=>document.fonts.load('900 80px Inter'));return p};
const shot=(p,t)=>p.evaluate(t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.95).slice(23)},t).then(s=>Buffer.from(s,'base64'));
(async()=>{const b=await chromium.launch(),p0=await page(b),meta=await p0.evaluate(()=>META);fs.writeFileSync(out+'/meta.json',JSON.stringify(meta));
if(st){for(const t of st.split(','))fs.writeFileSync(`${out}/s_${(+t).toFixed(2).padStart(5,'0')}.jpg`,await shot(p0,+t));return b.close()}
const T=Math.round(meta.DUR*FPS);await Promise.all([...Array(N).keys()].map(async w=>{const br=await chromium.launch(),p=await page(br),a=Math.floor(T*w/N),z=Math.floor(T*(w+1)/N);
const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-threads','1','-preset','fast','-crf','16','-pix_fmt','yuv420p',`${out}/p${w}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let i=a;i<z;i++)if(!f.stdin.write(await shot(p,i/FPS)))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();await new Promise(r=>f.on('close',r));await br.close()}));
await b.close();fs.writeFileSync(out+'/l.txt',[...Array(N).keys()].map(w=>`file p${w}.mp4`).join('\n'));spawn('ffmpeg',['-v','error','-y','-f','concat','-i',out+'/l.txt','-c','copy',out+'/video.mp4'],{stdio:'inherit'})})();
