// Render animasi -> MP4 (frame demi frame, sinkron dengan voiceover.mp3)
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path'),os=require('os'),{execSync}=require('child_process'),{pathToFileURL}=require('url');
const FPS=30,W=720,H=1280;
const DUR=parseFloat(/"duration":\s*([\d.]+)/.exec(fs.readFileSync('data.js','utf8'))[1]);
let total=Math.ceil(DUR*FPS); if(process.env.LIMIT_FRAMES)total=Math.min(total,+process.env.LIMIT_FRAMES);
const N=Math.max(1,Math.min(+process.env.WORKERS||os.cpus().length,6));
const url=pathToFileURL(path.resolve('index.html')).href+'?render=1';
fs.rmSync('frames',{recursive:true,force:true});fs.mkdirSync('frames');fs.mkdirSync('out',{recursive:true});
let done=0;const t0=Date.now();
async function worker(a,b){
  const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const p=await br.newPage({viewport:{width:W,height:H},deviceScaleFactor:1});
  p.on('pageerror',e=>console.log('PAGEERROR',e.message));
  await p.goto(url);await p.waitForFunction('window.__ready',{timeout:120000});
  await p.evaluate(()=>document.fonts.ready);
  for(let f=Math.max(0,a-90);f<a;f++)await p.evaluate(t=>window.__step(t,1/30),f/FPS);   // pemanasan state
  for(let f=a;f<b;f++){
    await p.evaluate(t=>window.__step(t,1/30),f/FPS);
    await p.screenshot({path:`frames/${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:93});
    if(++done%60===0)console.log(`frame ${done}/${total}  ${((Date.now()-t0)/60000).toFixed(1)} menit`);
  }
  await br.close();
}
(async()=>{
  const per=Math.ceil(total/N),jobs=[];
  for(let i=0;i<N;i++){const a=i*per,b=Math.min(total,a+per);if(a<b)jobs.push(worker(a,b));}
  await Promise.all(jobs);
  const out='out/rahasia-rak-kasir.mp4';
  execSync(`ffmpeg -y -framerate ${FPS} -i frames/%05d.jpg -i voiceover.mp3 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart ${out}`,{stdio:'inherit'});
  console.log('SELESAI ->',out);
})().catch(e=>{console.error(e);process.exit(1);});
