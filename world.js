/* ===== Dunia 3D minimarket realistis (Three.js) ===== */
function cvs(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function T(c,o){o=o||{};const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  if(o.rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(o.rep[0],o.rep[1]);} return t;}
function rrect(x,px,py,w,h,r){x.beginPath();x.moveTo(px+r,py);x.lineTo(px+w-r,py);x.quadraticCurveTo(px+w,py,px+w,py+r);x.lineTo(px+w,py+h-r);
  x.quadraticCurveTo(px+w,py+h,px+w-r,py+h);x.lineTo(px+r,py+h);x.quadraticCurveTo(px,py+h,px,py+h-r);x.lineTo(px,py+r);x.quadraticCurveTo(px,py,px+r,py);x.closePath();}
let ENVI=0.7;
function M(color,o){o=o||{};return new THREE.MeshStandardMaterial(Object.assign({color,roughness:.55,metalness:0,envMapIntensity:ENVI},o));}
function box(w,h,d,mat,x,y,z,par,shadow){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x||0,y||0,z||0);
  m.castShadow=shadow!==false;m.receiveShadow=true;if(par)par.add(m);return m;}
function rnd(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646;};}

/* ---------- tekstur kemasan ---------- */
function packTex(w,h,f){const c=cvs(w,h),x=c.getContext('2d');f(x,w,h);return T(c);}
function star(x,cx,cy,r,n,col){x.fillStyle=col;x.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,rr=i%2?r*.5:r;x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}x.closePath();x.fill();}
function candyTex(c1,c2,name,sub,flav){
  return packTex(192,256,(x,w,h)=>{
    let g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<9;i++){x.beginPath();x.arc(20+i*22,40+(i%3)*70,26,0,7);x.fill();}
    // crimp atas/bawah
    for(const yy of [0,h-22]){x.fillStyle='rgba(255,255,255,.35)';x.fillRect(0,yy,w,22);x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=2;for(let i=0;i<w;i+=7){x.beginPath();x.moveTo(i,yy);x.lineTo(i,yy+22);x.stroke();}}
    x.fillStyle='#fff';x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=7;x.font='900 40px Arial Black,Arial';x.textAlign='center';
    x.strokeText(name,w/2,76);x.fillText(name,w/2,76);
    // permen besar
    x.save();x.translate(w/2,150);x.fillStyle=flav;x.beginPath();x.arc(0,0,38,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.arc(0,0,22,0,5);x.stroke();
    x.fillStyle=flav;x.beginPath();x.moveTo(-38,0);x.lineTo(-66,-20);x.lineTo(-66,20);x.fill();x.beginPath();x.moveTo(38,0);x.lineTo(66,-20);x.lineTo(66,20);x.fill();x.restore();
    x.fillStyle='rgba(255,255,255,.85)';x.font='bold 17px Arial';x.fillText(sub,w/2,222);
    x.fillStyle='rgba(255,255,255,.22)';x.fillRect(0,0,w*.22,h);
  });}
function chocoTex(){
  return packTex(128,320,(x,w,h)=>{
    let g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#5b2a14');g.addColorStop(.5,'#8a4524');g.addColorStop(1,'#4a2010');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='#d9a441';x.fillRect(0,16,w,10);x.fillRect(0,h-26,w,10);
    for(let i=0;i<w;i+=6){x.fillStyle='rgba(255,220,150,.25)';x.fillRect(i,0,2,12);x.fillRect(i,h-12,2,12);}
    x.save();x.translate(w/2,70);x.rotate(-.08);x.fillStyle='#f3d38a';x.font='900 24px Arial Black,Arial';x.textAlign='center';x.fillText('CHOKO',0,0);x.fillStyle='#fff';x.font='900 25px Arial Black,Arial';x.fillText('LUV',0,28);x.restore();
    x.fillStyle='#e9b44c';rrect(x,18,128,92,100,8);x.fill();
    x.fillStyle='#6b3418';for(let r=0;r<3;r++)for(let c2=0;c2<3;c2++){rrect(x,26+c2*28,136+r*30,24,24,3);x.fill();}
    x.fillStyle='#fff';x.font='bold 14px Arial';x.textAlign='center';x.fillText('MILK',w/2,252);x.fillText('CHOCOLATE',w/2,270);
    x.fillStyle='#d7263d';rrect(x,22,282,84,22,11);x.fill();x.fillStyle='#fff';x.font='bold 13px Arial';x.fillText('Rp5.000',w/2,298);
    x.fillStyle='rgba(255,255,255,.2)';x.fillRect(0,0,w*.18,h);
  });}
function tissueTex(){
  return packTex(256,160,(x,w,h)=>{
    let g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#eaf6ff');g.addColorStop(1,'#bfe0f7');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='#1c7bd0';x.beginPath();x.moveTo(0,h*.62);x.bezierCurveTo(w*.3,h*.35,w*.6,h*.95,w,h*.55);x.lineTo(w,h);x.lineTo(0,h);x.fill();
    x.fillStyle='#3da0ec';x.beginPath();x.moveTo(0,h*.8);x.bezierCurveTo(w*.35,h*.55,w*.65,h*1.05,w,h*.75);x.lineTo(w,h);x.lineTo(0,h);x.fill();
    x.fillStyle='#0f4f94';x.font='900 44px Arial Black,Arial';x.textAlign='center';x.fillText('SOFTY',w/2,62);
    x.fillStyle='#fff';x.font='bold 17px Arial';x.fillText('FACIAL TISSUE · 250 SHEETS',w/2,116);
    x.fillStyle='#e03a3a';rrect(x,w-86,10,74,26,13);x.fill();x.fillStyle='#fff';x.font='bold 15px Arial';x.fillText('Rp3.000',w-49,28);
    x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=3;x.strokeRect(6,6,w-12,h-12);
  });}
function perfumeBoxTex(){
  return packTex(128,256,(x,w,h)=>{
    let g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#17141c');g.addColorStop(1,'#2b2433');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.strokeStyle='#d8b25a';x.lineWidth=3;x.strokeRect(8,8,w-16,h-16);x.lineWidth=1;x.strokeRect(14,14,w-28,h-28);
    x.fillStyle='#e8c872';x.font='bold 24px Georgia,serif';x.textAlign='center';x.fillText('AURELIA',w/2,60);
    x.font='11px Georgia,serif';x.fillText('E A U   D E   P A R F U M',w/2,80);
    x.save();x.translate(w/2,140);for(let i=0;i<6;i++){x.rotate(Math.PI/3);x.fillStyle='rgba(232,200,114,.9)';x.beginPath();x.ellipse(0,-20,9,19,0,0,7);x.fill();}
    x.fillStyle='#17141c';x.beginPath();x.arc(0,0,8,0,7);x.fill();x.restore();
    x.fillStyle='#e8c872';x.font='12px Georgia,serif';x.fillText('100 ml · 3.4 FL OZ',w/2,224);
    const gl=x.createLinearGradient(0,0,w,0);gl.addColorStop(0,'rgba(255,255,255,.28)');gl.addColorStop(.3,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(0,0,w,h);
  });}
function blenderBoxTex(){
  return packTex(256,360,(x,w,h)=>{
    let g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#d62828');g.addColorStop(1,'#8f1414');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='#fff';x.fillRect(0,h-72,w,72);
    x.fillStyle='#fff';x.font='900 44px Arial Black,Arial';x.textAlign='center';x.fillText('BLENDEX',w/2,56);
    x.fillStyle='#ffd23f';x.font='bold 20px Arial';x.fillText('POWER PRO · 600 WATT',w/2,84);
    // gambar blender
    x.fillStyle='rgba(255,255,255,.88)';x.beginPath();x.moveTo(82,110);x.lineTo(174,110);x.lineTo(160,240);x.lineTo(96,240);x.closePath();x.fill();
    x.fillStyle='rgba(255,120,150,.9)';x.beginPath();x.moveTo(90,170);x.lineTo(166,170);x.lineTo(160,240);x.lineTo(96,240);x.closePath();x.fill();
    x.fillStyle='#222';rrect(x,74,98,108,16,6);x.fill();rrect(x,88,240,80,58,10);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.arc(128,270,10,0,7);x.fill();
    x.fillStyle='#d62828';x.font='900 24px Arial Black,Arial';x.fillText('3 SPEED',w/2,h-40);x.fillStyle='#222';x.font='bold 15px Arial';x.fillText('Glass Jar 1.5 L · Stainless Blade',w/2,h-16);
    const gl=x.createLinearGradient(0,0,w,0);gl.addColorStop(0,'rgba(255,255,255,.22)');gl.addColorStop(.25,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(0,0,w,h);
  });}
function priceTex(txt,bg,fg,sub){
  return packTex(256,128,(x,w,h)=>{x.fillStyle=bg;rrect(x,0,0,w,h,16);x.fill();x.strokeStyle=fg;x.lineWidth=4;rrect(x,6,6,w-12,h-12,12);x.stroke();
    x.fillStyle=fg;x.textAlign='center';x.font='bold 22px Arial';x.fillText(sub,w/2,34);x.font='900 52px Arial Black,Arial';x.fillText(txt,w/2,92);});}
function signTex(txt,bg,fg,w,h,fs){
  return packTex(w,h,(x)=>{let g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,bg);g.addColorStop(1,shade(bg,-30));x.fillStyle=g;x.fillRect(0,0,w,h);
    x.strokeStyle=fg;x.lineWidth=6;x.strokeRect(8,8,w-16,h-16);x.fillStyle=fg;x.font='900 '+fs+'px Arial Black,Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h/2+2);});}
function shade(h,a){const n=parseInt(h.slice(1),16);let r=(n>>16)+a,g=((n>>8)&255)+a,b=(n&255)+a;r=Math.max(0,Math.min(255,r));g=Math.max(0,Math.min(255,g));b=Math.max(0,Math.min(255,b));return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);}

function shelfFacade(seed,rows){
  const R=rnd(seed),c=cvs(1024,512),x=c.getContext('2d');
  x.fillStyle='#d9d4c8';x.fillRect(0,0,1024,512);
  const pal=['#d7263d','#f4a300','#2a9d8f','#1d6fb8','#7a3fa0','#f6d743','#2f9e44','#e8e8e8','#e76f51','#264653','#ff7aa2','#3da5d9'];
  const rh=512/rows;
  for(let r=0;r<rows;r++){
    const y0=r*rh;
    x.fillStyle='#b9b4a6';x.fillRect(0,y0,1024,rh);
    let px=6;
    while(px<1010){
      const type=R();const col=pal[Math.floor(R()*pal.length)];
      let w=34+R()*40,h=rh*(.55+R()*.3);
      const base=y0+rh-12;
      if(type<.32){ // box
        const g=x.createLinearGradient(px,0,px+w,0);g.addColorStop(0,shade(col,25));g.addColorStop(1,shade(col,-25));x.fillStyle=g;x.fillRect(px,base-h,w,h);
        x.fillStyle='rgba(255,255,255,.85)';x.fillRect(px+4,base-h*.62,w-8,h*.22);x.fillStyle=col;x.fillRect(px+8,base-h*.58,w-16,h*.12);
        x.fillStyle='rgba(255,255,255,.3)';x.fillRect(px,base-h,5,h);
      }else if(type<.58){ // botol
        w=26+R()*14;h=rh*(.65+R()*.28);
        const g=x.createLinearGradient(px,0,px+w,0);g.addColorStop(0,shade(col,35));g.addColorStop(.5,col);g.addColorStop(1,shade(col,-35));x.fillStyle=g;
        rrect(x,px,base-h*.8,w,h*.8,8);x.fill();x.fillRect(px+w*.3,base-h,w*.4,h*.22);x.fillStyle='#fff';x.fillRect(px+w*.28,base-h-5,w*.44,7);
        x.fillStyle='rgba(255,255,255,.88)';x.fillRect(px+2,base-h*.5,w-4,h*.22);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(px+3,base-h*.8,4,h*.7);
      }else if(type<.8){ // kaleng
        w=30+R()*8;h=rh*(.45+R()*.12);
        const g=x.createLinearGradient(px,0,px+w,0);g.addColorStop(0,shade(col,40));g.addColorStop(.4,col);g.addColorStop(1,shade(col,-40));x.fillStyle=g;x.fillRect(px,base-h,w,h);
        x.fillStyle='#cfd3d8';x.fillRect(px,base-h-3,w,5);x.fillStyle='rgba(255,255,255,.7)';x.fillRect(px,base-h*.55,w,h*.18);
        // tumpukan
        x.fillStyle=g;x.fillRect(px,base-h*2-3,w,h);x.fillStyle='#cfd3d8';x.fillRect(px,base-h*2-6,w,5);
      }else{ // kantong
        w=44+R()*26;h=rh*(.5+R()*.25);
        const g=x.createLinearGradient(px,0,px+w,0);g.addColorStop(0,shade(col,30));g.addColorStop(1,shade(col,-30));x.fillStyle=g;x.beginPath();x.moveTo(px,base);x.lineTo(px+2,base-h);x.lineTo(px+w-2,base-h);x.lineTo(px+w,base);x.fill();
        x.fillStyle='rgba(255,255,255,.4)';for(let k=0;k<w;k+=5)x.fillRect(px+k,base-h,2,9);
        x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(px+w/2,base-h*.48,w*.26,0,7);x.fill();x.fillStyle=col;x.beginPath();x.arc(px+w/2,base-h*.48,w*.15,0,7);x.fill();
      }
      px+=w+3+R()*5;
    }
    // papan harga
    x.fillStyle='#fff';x.fillRect(0,y0+rh-9,1024,9);x.fillStyle='#e03a3a';for(let k=0;k<12;k++)x.fillRect(20+k*85+R()*20,y0+rh-8,24,6);
    x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,y0,1024,5);
  }
  // bayangan dalam
  const sh=x.createLinearGradient(0,0,0,512);sh.addColorStop(0,'rgba(0,0,0,.18)');sh.addColorStop(.12,'rgba(0,0,0,0)');x.fillStyle=sh;x.fillRect(0,0,1024,512);
  return T(c);
}
function fridgeTex(){
  const R=rnd(77),c=cvs(1024,512),x=c.getContext('2d');
  let g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#cfe9f7');g.addColorStop(1,'#9cc6dd');x.fillStyle=g;x.fillRect(0,0,1024,512);
  const pal=['#d7263d','#1d6fb8','#2f9e44','#f4a300','#7a3fa0','#e8e8e8','#00a6a6','#ff6f3c'];
  for(let r=0;r<4;r++){const y0=r*128;x.fillStyle='rgba(255,255,255,.55)';x.fillRect(0,y0+118,1024,10);
    for(let px=6;px<1010;px+=26+R()*4){const col=pal[Math.floor(R()*pal.length)];const h=60+R()*40;
      const gg=x.createLinearGradient(px,0,px+24,0);gg.addColorStop(0,shade(col,45));gg.addColorStop(.5,col);gg.addColorStop(1,shade(col,-40));x.fillStyle=gg;
      rrect(x,px,y0+118-h,24,h,6);x.fill();x.fillStyle='#fff';x.fillRect(px+7,y0+118-h-8,10,10);x.fillStyle='rgba(255,255,255,.85)';x.fillRect(px+1,y0+118-h*.62,22,h*.28);}}
  return T(c);
}
function floorTex(){
  const c=cvs(512,512),x=c.getContext('2d');const R=rnd(5);
  x.fillStyle='#d8d2c4';x.fillRect(0,0,512,512);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){const v=232+Math.floor(R()*10)-5;x.fillStyle=`rgb(${v},${v-4},${v-14})`;x.fillRect(i*256+3,j*256+3,250,250);
    const g=x.createLinearGradient(i*256,j*256,i*256+256,j*256+256);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(0,0,0,.05)');x.fillStyle=g;x.fillRect(i*256+3,j*256+3,250,250);}
  for(let i=0;i<700;i++){x.fillStyle='rgba(120,110,95,'+(R()*.06)+')';x.fillRect(R()*512,R()*512,R()*3+1,R()*3+1);}
  x.fillStyle='#a8a090';x.fillRect(0,0,512,3);x.fillRect(0,0,3,512);x.fillRect(255,0,3,512);x.fillRect(0,255,512,3);
  const t=T(c,{rep:[12,10]});return t;
}
function graniteTex(){
  const c=cvs(256,256),x=c.getContext('2d'),R=rnd(9);x.fillStyle='#35383d';x.fillRect(0,0,256,256);
  for(let i=0;i<900;i++){const v=Math.floor(R()*120);x.fillStyle=`rgba(${v+60},${v+60},${v+66},${R()*.5})`;x.fillRect(R()*256,R()*256,R()*3+1,R()*3+1);}
  return T(c,{rep:[2,1]});
}
function wallTex(){
  const c=cvs(512,512),x=c.getContext('2d'),R=rnd(3);
  x.fillStyle='#ecefe1';x.fillRect(0,0,512,512);
  for(let i=0;i<2500;i++){x.fillStyle='rgba(120,130,100,'+(R()*.035)+')';x.fillRect(R()*512,R()*512,R()*5+1,R()*5+1);}
  return T(c,{rep:[6,2]});
}
function glowTex(){
  const c=cvs(128,128),x=c.getContext('2d');const g=x.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
  x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.moveTo(64,2);x.quadraticCurveTo(64,64,126,64);x.quadraticCurveTo(64,64,64,126);x.quadraticCurveTo(64,64,2,64);x.quadraticCurveTo(64,64,64,2);x.fill();
  return new THREE.CanvasTexture(c);
}
function posUI(txt,c1){
  return packTex(256,160,(x,w,h)=>{x.fillStyle='#0c1f14';x.fillRect(0,0,w,h);x.fillStyle=c1;x.font='bold 18px monospace';x.fillText('KASIR  MARTIKU',12,28);
    x.fillStyle='#8cff9c';x.font='bold 34px monospace';x.fillText(txt,12,84);x.fillStyle='#4ac86a';x.font='16px monospace';x.fillText('TUNAI   QRIS   DEBIT',12,120);
    x.fillStyle='rgba(255,255,255,.08)';x.fillRect(0,0,w,h/2);});
}
function tierLabelTex(txt){return signTex(txt,'#ffffff','#d7263d',256,96,44);}

/* ===================== BANGUN DUNIA ===================== */
function buildWorld(scene, renderer){
  const W={};
  // ---- lingkungan (env map untuk pantulan) ----
  {
    const c=cvs(512,256),x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,256);
    g.addColorStop(0,'#fffaf0');g.addColorStop(.45,'#efe9d8');g.addColorStop(.55,'#cfc6b0');g.addColorStop(1,'#8c8068');x.fillStyle=g;x.fillRect(0,0,512,256);
    x.fillStyle='#fff';for(let i=0;i<9;i++)x.fillRect(30+i*56,20,34,10);x.fillStyle='#ffe9b0';x.fillRect(380,70,70,60);
    const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.SRGBColorSpace;
    const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromEquirectangular(t).texture;pm.dispose();
  }
  const ROOM_X=11,BACK=-5.4,CEIL=5.2;
  scene.background=new THREE.Color('#d9d3c0');
  scene.fog=new THREE.Fog('#e4dfcf',24,46);

  // ---- lantai ----
  const floorMat=new THREE.MeshStandardMaterial({map:floorTex(),roughness:.32,metalness:.05,envMapIntensity:.5});
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,40),floorMat);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);W.floor=floor;
  // jalur antrean kuning
  for(const sx of [-1,1]){const l=box(.12,.006,9,M('#e9c32f',{roughness:.5}),sx*3.3,.004,5.4,scene,false);l.castShadow=false;}

  // ---- dinding ----
  const wallMat=new THREE.MeshStandardMaterial({map:wallTex(),color:'#f3ecd8',roughness:.9,envMapIntensity:.25});
  const back=new THREE.Mesh(new THREE.PlaneGeometry(40,CEIL),wallMat);back.position.set(0,CEIL/2,BACK-.2);back.receiveShadow=true;scene.add(back);
  const greenBand=box(40,1.5,.05,M('#b8d8b0',{roughness:.8}),0,CEIL-.75,BACK-.15,scene,false);
  for(const sx of [-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(40,CEIL),wallMat);w.rotation.y=-sx*Math.PI/2;w.position.set(sx*ROOM_X,CEIL/2,BACK+20);w.receiveShadow=true;scene.add(w);}
  const ceil=new THREE.Mesh(new THREE.PlaneGeometry(40,40),M('#f4f4f0',{roughness:.9}));ceil.rotation.x=Math.PI/2;ceil.position.y=CEIL;scene.add(ceil);
  // panel lampu LED
  const ledMat=new THREE.MeshBasicMaterial({color:'#fffbe8'});
  for(let i=-2;i<=2;i++)for(let j=0;j<4;j++){const l=new THREE.Mesh(new THREE.BoxGeometry(2.4,.04,.5),ledMat);l.position.set(i*3.2,CEIL-.03,-3+j*3.5);scene.add(l);}

  // ---- rak gondola belakang ----
  const facs=[shelfFacade(11,4),shelfFacade(22,4),shelfFacade(33,4)];
  for(let i=-3;i<=3;i++){
    const fm=new THREE.MeshStandardMaterial({map:facs[(i+3)%3],roughness:.6,envMapIntensity:.3});
    const p=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.6),fm);p.position.set(i*3.45,1.95,BACK+.35);p.receiveShadow=true;scene.add(p);
    // rangka rak
    box(.08,3.3,.5,M('#4b5560',{metalness:.5,roughness:.4}),i*3.45-1.72,1.65,BACK+.5,scene);
    for(let k=0;k<5;k++)box(3.4,.04,.5,M('#8e98a1',{metalness:.5,roughness:.4}),i*3.45,.68+k*.65,BACK+.55,scene,false);
    box(3.4,.5,.45,M('#e9e5d8'),i*3.45,.25,BACK+.5,scene);   // kotak bawah rak
    box(3.4,.26,.5,M('#2f9e44'),i*3.45,3.45,BACK+.5,scene,false); // header rak
    // papan header
    const hs=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.22),new THREE.MeshBasicMaterial({map:signTex(['SNACK & BISKUIT','MINUMAN','MIE & SEMBAKO','PERAWATAN','SNACK & BISKUIT','SUSU & KOPI','MINUMAN'][i+3],'#2f9e44','#fff',512,40,26)}));
    hs.position.set(i*3.45,3.45,BACK+.76);scene.add(hs);
  }
  // spanduk besar atas
  const ban=new THREE.Mesh(new THREE.PlaneGeometry(9,1.0),new THREE.MeshStandardMaterial({map:signTex('MARTIKU · BELANJA HEMAT SETIAP HARI','#1b7a3d','#ffe36b',1024,120,52),roughness:.5}));
  ban.position.set(0,4.45,BACK+.05);scene.add(ban);

  // ---- pendingin minuman (kiri) ----
  {
    const g=new THREE.Group();g.position.set(-8.2,0,-1.2);g.rotation.y=Math.PI/2*.22;
    box(2.6,2.4,.9,M('#e4eaef',{metalness:.2,roughness:.4}),0,1.2,0,g);
    const gl=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.1),new THREE.MeshBasicMaterial({map:fridgeTex()}));gl.position.set(0,1.2,.46);g.add(gl);
    const rf=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.1),new THREE.MeshBasicMaterial({color:'#bde6ff',transparent:true,opacity:.1}));rf.position.set(0,1.2,.47);g.add(rf);
    const gl2=new THREE.PointLight('#cfeaff',3,5);gl2.position.set(0,1.4,1.3);g.add(gl2);
    box(2.6,.15,.9,M('#1b7a3d'),0,2.45,0,g);scene.add(g);
  }
  // ---- pintu kaca (kanan) ----
  {
    const c=cvs(256,512),x=c.getContext('2d');const gr=x.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#fffbe6');gr.addColorStop(.6,'#fff1c4');gr.addColorStop(1,'#d7e8b0');x.fillStyle=gr;x.fillRect(0,0,256,512);
    x.fillStyle='#8fc06b';x.fillRect(0,330,256,182);x.fillStyle='#cdd5d8';x.fillRect(40,220,60,110);x.fillRect(150,250,70,90);
    const g=new THREE.Group();g.position.set(8.6,0,2.5);g.rotation.y=-Math.PI/2*.3;
    const dm=new THREE.Mesh(new THREE.PlaneGeometry(2.6,4.2),new THREE.MeshBasicMaterial({map:T(c)}));dm.position.set(0,2.1,0);g.add(dm);
    box(.12,4.3,.12,M('#444'),-1.35,2.15,0,g);box(.12,4.3,.12,M('#444'),1.35,2.15,0,g);box(2.8,.12,.12,M('#444'),0,4.25,0,g);box(.05,4.2,.1,M('#444'),0,2.1,0,g);
    const op=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.4),new THREE.MeshBasicMaterial({map:signTex('BUKA 24 JAM','#d7263d','#fff',256,86,34)}));op.position.set(.0,3.2,.08);g.add(op);scene.add(g);
  }

  // ---- lampu & papan KASIR ----
  const signs=[['KASIR 1','#1b6fb8',-1.65],['KASIR 2','#1b7a3d',1.65]];
  for(const [t,col,x0] of signs){
    const bm=new THREE.Mesh(new THREE.BoxGeometry(2.2,.55,.12),M('#fff'));bm.position.set(x0,3.9,.2);scene.add(bm);
    const face=new THREE.Mesh(new THREE.PlaneGeometry(2.1,.46),new THREE.MeshBasicMaterial({map:signTex(t,col,'#fff',512,112,64)}));face.position.set(x0,3.9,.265);scene.add(face);
    for(const dx of [-.9,.9])box(.03,CEIL-4.1,.03,M('#999',{metalness:.7}),x0+dx,(CEIL+4.1)/2+.0,.2,scene,false);
  }

  // ---- peron kasir & counter ----
  box(8.6,.3,2.4,M('#2b3036',{roughness:.7}),0,.15,-1.55,scene);
  const grm=new THREE.MeshStandardMaterial({map:graniteTex(),roughness:.25,metalness:.1,envMapIntensity:.9});
  const TOP=.91;
  function counter(cx,kick){
    const g=new THREE.Group();g.position.set(cx,0,0);scene.add(g);
    box(3.1,.76,1.2,M('#eef1f3',{roughness:.45}),0,.46,0,g);
    box(3.12,.16,1.22,M(kick,{roughness:.4}),0,.09,0,g);
    box(3.12,.14,.02,M(kick,{roughness:.4}),0,.6,.61,g,false);
    const top=new THREE.Mesh(new THREE.BoxGeometry(3.2,.07,1.3),grm);top.position.set(0,.875,0);top.castShadow=top.receiveShadow=true;g.add(top);
    box(3.22,.025,1.32,M('#c9ced3',{metalness:.9,roughness:.2}),0,.84,0,g,false);
    // sabuk konveyor
    box(.9,.012,.82,M('#15171a',{roughness:.8}),.95,.914,0,g,false);
    return g;
  }
  const cL=counter(-1.65,'#1b6fb8'), cR=counter(1.65,'#1b7a3d');
  W.cL=cL;W.cR=cR;

  // ---- mesin kasir (POS) ----
  function register(g,lx,label,col){
    const r=new THREE.Group();r.position.set(lx,TOP,-.1);g.add(r);
    box(.62,.1,.46,M('#2c3036',{roughness:.5}),0,.05,0,r);
    box(.36,.05,.2,M('#1d2024'),0,.125,.05,r);
    const sc=new THREE.Mesh(new THREE.BoxGeometry(.44,.3,.04),M('#1a1c20'));sc.position.set(0,.3,-.1);sc.rotation.x=-.18;sc.castShadow=true;r.add(sc);
    const ui=new THREE.Mesh(new THREE.PlaneGeometry(.4,.25),new THREE.MeshBasicMaterial({map:posUI(label,col)}));ui.position.set(0,.3,-.077);ui.rotation.x=-.18;r.add(ui);
    box(.1,.2,.06,M('#2c3036'),0,.2,-.1,r);
    const kb=box(.4,.025,.16,M('#1d2024'),0,.14,.1,r);kb.rotation.x=.12;
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)box(.07,.012,.04,M(i==3?'#2f9e44':'#a9b0b8'),-.15+i*.1,.158+j*.001,.05+j*.05,r,false);
    box(.2,.14,.16,M('#f0f0f0'),.38,.07,.0,r);                     // printer struk
    box(.18,.01,.1,M('#fff'),.38,.2,-.05,r,false);
    const sc2=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,.22,16),M('#15171a'));sc2.position.set(-.42,.12,.1);sc2.rotation.z=.4;sc2.castShadow=true;r.add(sc2);
    const led=new THREE.Mesh(new THREE.SphereGeometry(.018,12,12),new THREE.MeshBasicMaterial({color:'#ff2030'}));led.position.set(-.5,.15,.12);r.add(led);
    box(.14,.08,.1,M('#2a2f36'),-.42,.04,.28,r);                  // mesin EDC
    return r;
  }
  W.regL=register(cL,.95,'Rp 0','#7fe0ff');
  W.regR=register(cR,.95,'Rp 0','#7fe0ff');
  // posisi koin
  W.coinOrigin=new THREE.Vector3(1.65+.95,TOP+.35,-.05);

  /* ---------- ETALASE PARFUM & BLENDER (kasir Pak Tono) ---------- */
  {
    const g=new THREE.Group();g.position.set(-1.65,TOP,.05);scene.add(g);
    const blk=M('#14141a',{roughness:.12,metalness:.3,envMapIntensity:1.4});
    const tiers=[[.34,.1],[.12,.2],[-.12,.32]];
    for(const [z,h] of tiers) box(1.6,h,.26,blk,-.5,h/2,z,g);
    const led=new THREE.Mesh(new THREE.BoxGeometry(1.6,.012,.012),new THREE.MeshBasicMaterial({color:'#ffd88a'}));led.position.set(-.5,.1,.48);g.add(led);
    const bt=perfumeBoxTex();
    const boxMat=[M('#1e1a24'),M('#1e1a24'),M('#1e1a24'),M('#1e1a24'),new THREE.MeshStandardMaterial({map:bt,roughness:.22,metalness:.35,envMapIntensity:1}),M('#1e1a24')];
    const glass=new THREE.MeshPhysicalMaterial({color:'#ffd5e8',roughness:.04,metalness:0,transparent:true,opacity:.55,envMapIntensity:2.4,clearcoat:1,clearcoatRoughness:.05});
    const liquid=new THREE.MeshStandardMaterial({color:'#ff8fbf',emissive:'#ff6fa8',emissiveIntensity:.35,roughness:.2,transparent:true,opacity:.92});
    const gold=M('#e0b050',{metalness:1,roughness:.18,envMapIntensity:1.8});
    W.perfumes=[];
    for(let i=0;i<4;i++){
      const px=-1.1+i*.27;
      const b=new THREE.Mesh(new THREE.BoxGeometry(.2,.32,.1),boxMat);b.position.set(px,.2+.16,.12);b.castShadow=true;g.add(b);
      // botol di depan
      const bg=new THREE.Group();bg.position.set(px+.0,.1,.38);g.add(bg);
      const bb=new THREE.Mesh(new THREE.BoxGeometry(.16,.17,.08),glass);bb.position.y=.09;bb.castShadow=true;bg.add(bb);
      const lq=new THREE.Mesh(new THREE.BoxGeometry(.13,.12,.055),liquid);lq.position.y=.08;bg.add(lq);
      const nk=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.04,16),gold);nk.position.y=.2;bg.add(nk);
      const cp=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.09,20),gold);cp.position.y=.265;cp.castShadow=true;bg.add(cp);
      W.perfumes.push(new THREE.Vector3(-1.65+px,TOP+.1+.2,.05+.38));
    }
    // blender
    const bbx=blenderBoxTex();
    const bm=[M('#b01818'),M('#b01818'),M('#b01818'),M('#b01818'),new THREE.MeshStandardMaterial({map:bbx,roughness:.35,envMapIntensity:.8}),M('#b01818')];
    for(let i=0;i<2;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.3,.42,.2),bm);b.position.set(.2+i*.33,.32+.21,-.12);b.castShadow=true;g.add(b);}
    // blender utuh (display)
    const bl=new THREE.Group();bl.position.set(.38,.2,.18);g.add(bl);
    const base=new THREE.Mesh(new THREE.CylinderGeometry(.1,.125,.15,32),M('#15151a',{roughness:.25,metalness:.4,envMapIntensity:1.2}));base.position.y=.075;base.castShadow=true;bl.add(base);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.105,.008,8,32),M('#d62828'));ring.rotation.x=Math.PI/2;ring.position.y=.13;bl.add(ring);
    const jar=new THREE.Mesh(new THREE.CylinderGeometry(.115,.075,.27,32,1,true),new THREE.MeshPhysicalMaterial({color:'#e8f6ff',roughness:.05,transparent:true,opacity:.35,side:THREE.DoubleSide,envMapIntensity:2.2,clearcoat:1}));jar.position.y=.29;jar.castShadow=true;bl.add(jar);
    const jl=new THREE.Mesh(new THREE.CylinderGeometry(.098,.07,.13,32),new THREE.MeshStandardMaterial({color:'#ff6b8a',roughness:.3,transparent:true,opacity:.85}));jl.position.y=.23;bl.add(jl);
    const lid=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.03,32),M('#15151a'));lid.position.y=.44;bl.add(lid);
    const kn=new THREE.Mesh(new THREE.SphereGeometry(.02,12,12),M('#d62828'));kn.position.set(0,.07,.125);bl.add(kn);
    // label harga
    const t1=new THREE.Mesh(new THREE.PlaneGeometry(.36,.18),new THREE.MeshBasicMaterial({map:priceTex('Rp150.000','#111','#f0cf78','PARFUM')}));t1.position.set(-.75,.19,.5);t1.rotation.x=-.25;g.add(t1);
    const t2=new THREE.Mesh(new THREE.PlaneGeometry(.36,.18),new THREE.MeshBasicMaterial({map:priceTex('Rp300.000','#b01818','#fff','BLENDER')}));t2.position.set(.35,.19,.5);t2.rotation.x=-.25;g.add(t2);
    W.tonoDisplay=g;
  }

  /* ---------- RAK BERTINGKAT RECEH (kasir Bu Sinta) ---------- */
  {
    const g=new THREE.Group();g.position.set(1.65,TOP,.05);scene.add(g);
    const ac=new THREE.MeshPhysicalMaterial({color:'#f6fbff',roughness:.05,transparent:true,opacity:.55,envMapIntensity:1.8,clearcoat:1});
    const frame=M('#cfd5db',{metalness:.7,roughness:.25});
    const tiers=[[.36,.0],[.16,.13],[-.05,.26]];
    for(const [z,h] of tiers){box(1.7,.025,.22,ac,.55,h+.0125,z,g);box(1.7,.07,.012,M('#fff'),.55,h+.05,z+.11,g,false);}
    for(const sx of [-.3,1.4]){box(.03,.45,.5,frame,sx,.22,.15,g);}
    // permen
    const cols=[['#ff4f7b','#c9184a','FRUITIX','Strawberry','#ff93ad'],['#ffb703','#f77f00','FRUITIX','Orange','#ffd166'],['#3fb950','#1b7a3d','MINTO','Mint Fresh','#a7e8b0'],['#7b5cff','#4b2fd0','FRUITIX','Grape','#c1b3ff'],['#00c2d1','#0a8da0','MINTO','Blue Cool','#9ae8ee']];
    const cgeo=new THREE.BoxGeometry(.13,.19,.035);
    const cm=cols.map(c=>[M(c[0],{roughness:.4}),new THREE.MeshStandardMaterial({map:candyTex(c[0],c[1],c[2],c[3],c[4]),roughness:.28,metalness:.25,envMapIntensity:1.1})]);
    W.candies=[];
    for(let r=0;r<2;r++)for(let i=0;i<10;i++){
      const k=(i+r*2)%5;
      const m=new THREE.Mesh(cgeo,[cm[k][0],cm[k][0],cm[k][0],cm[k][0],cm[k][1],cm[k][0]]);
      m.position.set(-.18+i*.15,.26+.025+.095,-.05+r*(-.0)+ (r?-.04:0)+ (r?0:0));
      m.rotation.set(-.15,(R2()-.5)*.25,0);m.castShadow=true;g.add(m);W.candies.push(m);
    }
    // cokelat batangan
    const chT=chocoTex();const chm=[M('#5a2a14',{metalness:.4,roughness:.3}),new THREE.MeshStandardMaterial({map:chT,roughness:.22,metalness:.45,envMapIntensity:1.4})];
    const chg=new THREE.BoxGeometry(.075,.19,.02);
    W.chocos=[];
    for(let i=0;i<14;i++){
      const m=new THREE.Mesh(chg,[chm[0],chm[0],chm[0],chm[0],chm[1],chm[0]]);
      m.position.set(-.2+i*.1,.13+.025+.095,.16);m.rotation.set(-.22,(R2()-.5)*.18,(R2()-.5)*.08);m.castShadow=true;g.add(m);W.chocos.push(m);
    }
    // tisu
    const tt=tissueTex();const tm=[M('#cfe9fb',{roughness:.3}),new THREE.MeshStandardMaterial({map:tt,roughness:.3,metalness:.1,envMapIntensity:.9})];
    const tg=new THREE.BoxGeometry(.24,.15,.045);
    for(let i=0;i<5;i++){const m=new THREE.Mesh(tg,[tm[0],tm[0],tm[0],tm[0],tm[1],tm[0]]);m.position.set(-.12+i*.26,.025+.075,.37);m.rotation.x=-.3;m.castShadow=true;g.add(m);}
    // label harga tiap tingkat
    const l1=new THREE.Mesh(new THREE.PlaneGeometry(.3,.12),new THREE.MeshBasicMaterial({map:priceTex('Rp2.000','#ffe14d','#d7263d','PERMEN')}));l1.position.set(.55,.33,.01);l1.rotation.x=-.5;g.add(l1);
    const l2=new THREE.Mesh(new THREE.PlaneGeometry(.3,.12),new THREE.MeshBasicMaterial({map:priceTex('Rp5.000','#ffe14d','#d7263d','COKELAT')}));l2.position.set(1.15,.18,.31);l2.rotation.x=-.5;g.add(l2);
    const l3=new THREE.Mesh(new THREE.PlaneGeometry(.3,.12),new THREE.MeshBasicMaterial({map:priceTex('Rp3.000','#ffe14d','#d7263d','TISU')}));l3.position.set(1.28,.06,.47);l3.rotation.x=-.5;g.add(l3);
    W.sintaDisplay=g;
    // posisi dunia awal cokelat untuk animasi ambil
    g.updateMatrixWorld(true);
    W.chocoStart=[W.chocos[3].getWorldPosition(new THREE.Vector3()),W.chocos[4].getWorldPosition(new THREE.Vector3())];
    W.chocoHide=[W.chocos[3],W.chocos[4]];
  }
  function R2(){return Math.random();}

  // ---- properti suasana ----
  // keranjang belanja
  for(let i=0;i<4;i++){const b=box(.5,.22,.36,M(i%2?'#d7263d':'#1b6fb8',{roughness:.4}),-4.6,.12+i*.2,2.2,scene);b.rotation.y=.15;}
  // tong sampah & tanaman
  box(.35,.6,.35,M('#444',{metalness:.5}),4.9,.3,2.6,scene);
  {const pot=new THREE.Mesh(new THREE.CylinderGeometry(.22,.17,.34,20),M('#b5651d'));pot.position.set(-4.6,.17,-2.2);pot.castShadow=true;scene.add(pot);
   for(let i=0;i<9;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.2,12,10),M('#2f8f3e',{roughness:.7}));l.scale.set(.6,1.5,.4);l.position.set(-4.6+Math.sin(i)*.14,.6+(i%3)*.1,-2.2+Math.cos(i)*.1);l.rotation.z=Math.sin(i)*.5;l.castShadow=true;scene.add(l);}}
  // cahaya sinar matahari di lantai (jendela)
  {const c=cvs(256,256),x=c.getContext('2d');const g=x.createLinearGradient(0,0,256,256);g.addColorStop(0,'rgba(255,240,190,.85)');g.addColorStop(1,'rgba(255,240,190,0)');x.fillStyle=g;
   x.fillRect(10,10,100,100);x.fillRect(130,10,100,100);x.fillRect(10,130,100,100);x.fillRect(130,130,100,100);
   const sp=new THREE.Mesh(new THREE.PlaneGeometry(7,7),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));
   sp.rotation.x=-Math.PI/2;sp.rotation.z=.5;sp.position.set(5.5,.015,5);scene.add(sp);}

  // ---- cahaya ----
  const hemi=new THREE.HemisphereLight('#ffeed2','#b89a74',.85);scene.add(hemi);
  const sun=new THREE.DirectionalLight('#ffd9a0',2.8);sun.position.set(6,9,9);sun.target.position.set(0,0,0);
  sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-7;sc.right=7;sc.top=6;sc.bottom=-4;sc.near=1;sc.far=30;
  sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sun.shadow.radius=5;scene.add(sun,sun.target);
  const amb=new THREE.AmbientLight('#fff3dc',.35);scene.add(amb);
  for(const px of [-2.5,2.5]){const pl=new THREE.PointLight('#fff4d6',9,9,1.6);pl.position.set(px,4.4,2);scene.add(pl);}
  const spot1=new THREE.SpotLight('#ffe9b0',16,7,.6,.6,1.2);spot1.position.set(-3.2,4.6,3);spot1.target.position.set(-2.5,1.2,0);scene.add(spot1,spot1.target);
  const spot2=new THREE.SpotLight('#fff7c2',16,7,.6,.6,1.2);spot2.position.set(3.2,4.6,3);spot2.target.position.set(2.5,1.2,0);scene.add(spot2,spot2.target);

  W.glowTex=glowTex();
  return W;
}
