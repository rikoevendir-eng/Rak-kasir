/* ===== Karakter 2D kartun bulat (digambar prosedural di Canvas 512x512) ===== */
const OUT = '#2a1a14';
const LW = 7;

const SPECS = {
  tono:  { skin:'#e8975f', shirt:'#f58a1f', cap:{c:'#f7761a', b:'#d85a12'}, mustache:true, S:3.0 },
  sinta: { skin:'#d98d5a', hijab:{c:'#d91f3e', dot:'#ffc9d2'}, shirt:'#f3b73a', dot:'#fff1b5', S:3.0 },
  custA: { skin:'#e3a06b', hijab:{c:'#23964a', dot:'#c2f2cc'}, shirt:'#8a3fa6', dot:'#e8c4f4', S:2.7 },
  custB: { skin:'#efb07f', hijab:{c:'#5f7bd6', dot:'#e3e9ff'}, shirt:'#1ea298', dot:'#b7f0e9', S:2.7 },
  x1: { skin:'#d9915c', cap:{c:'#2f6fd6', b:'#1f4fa0'}, shirt:'#e8e8ee', S:2.1 },
  x2: { skin:'#eaa974', hijab:{c:'#f0b323', dot:'#fff3c4'}, shirt:'#d9506e', dot:'#ffd6e0', S:2.1 },
  x3: { skin:'#cf8651', hair:'#1b1b1b', shirt:'#3aa35e', S:2.1 },
  x4: { skin:'#e8a06c', hijab:{c:'#e86a2a', dot:'#ffe0cc'}, shirt:'#3b7fb5', dot:'#cfe8fa', S:2.1 },
  x5: { skin:'#dd9560', cap:{c:'#222', b:'#000'}, shirt:'#c43c3c', S:2.1 },
  x6: { skin:'#f0b080', hijab:{c:'#8d4fbf', dot:'#ecd7fa'}, shirt:'#2fa89a', dot:'#c9f5ee', S:2.1 },
};

const DEF = { eye:1, lid:0, wide:0, pupX:0, pupY:0, mouth:0, smile:.4, smirk:0, tilt:0, raise:0,
  blush:0, shake:0, sweat:0, sparkle:0, happy:0, wob:0, laugh:0, surprise:0,
  aRx:394, aRy:446, aLx:118, aLy:446 };

function hex(c){return c}
function dots(ctx, col, step, r){
  ctx.fillStyle = col;
  for(let y=-10,row=0;y<530;y+=step,row++){
    for(let x=(row%2?step/2:0)-10;x<530;x+=step){ ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); }
  }
}
function arm(ctx, sp, sx, sy, hx, hy){
  const mx=(sx+hx)/2 + (sx<256?-18:18), my=(sy+hy)/2 + 14;
  ctx.lineCap='round';
  ctx.strokeStyle=OUT; ctx.lineWidth=48; ctx.beginPath(); ctx.moveTo(sx,sy); ctx.quadraticCurveTo(mx,my,hx,hy); ctx.stroke();
  ctx.strokeStyle=sp.shirt; ctx.lineWidth=36; ctx.beginPath(); ctx.moveTo(sx,sy); ctx.quadraticCurveTo(mx,my,hx,hy); ctx.stroke();
  ctx.fillStyle=sp.skin; ctx.strokeStyle=OUT; ctx.lineWidth=LW-1;
  ctx.beginPath(); ctx.arc(hx,hy,22,0,7); ctx.fill(); ctx.stroke();
}
function eye(ctx, sp, x, y, s, side){
  const px = s.pupX*7, py = s.pupY*6;
  if(s.happy>.5){
    ctx.strokeStyle=OUT; ctx.lineWidth=9; ctx.beginPath(); ctx.arc(x,y+10,17,Math.PI*1.12,Math.PI*1.88); ctx.stroke(); return;
  }
  if(s.eye<.12){
    ctx.strokeStyle=OUT; ctx.lineWidth=9; ctx.beginPath(); ctx.moveTo(x-17,y+2); ctx.lineTo(x+17,y+2); ctx.stroke(); return;
  }
  const big = s.wide;
  const r = 11 + big*15;
  if(big>.22){
    ctx.fillStyle='#fff'; ctx.strokeStyle=OUT; ctx.lineWidth=7;
    ctx.beginPath(); ctx.ellipse(x,y,r+6,(r+6)*Math.max(.35,s.eye),0,0,7); ctx.fill(); ctx.stroke();
    ctx.fillStyle=OUT; ctx.beginPath(); ctx.arc(x+px*1.2,y+py,11+big*3,0,7); ctx.fill();
    ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(x+px*1.2-4,y+py-5,4.5,0,7); ctx.fill();
    if(s.sparkle>.2){
      const k=9+s.sparkle*9, cx=x+px*1.2+8, cy=y+py+6;
      ctx.fillStyle='#fff'; ctx.beginPath();
      ctx.moveTo(cx,cy-k); ctx.lineTo(cx+k*.28,cy-k*.28); ctx.lineTo(cx+k,cy); ctx.lineTo(cx+k*.28,cy+k*.28);
      ctx.lineTo(cx,cy+k); ctx.lineTo(cx-k*.28,cy+k*.28); ctx.lineTo(cx-k,cy); ctx.lineTo(cx-k*.28,cy-k*.28); ctx.closePath(); ctx.fill();
    }
  } else {
    ctx.fillStyle=OUT; ctx.beginPath(); ctx.ellipse(x+px,y+py,r,r*Math.max(.3,s.eye),0,0,7); ctx.fill();
    ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(x+px-3,y+py-4,3.4,0,7); ctx.fill();
  }
  if(s.lid>.04){
    const ly = y - r + s.lid*r*1.5;
    ctx.fillStyle=sp.skin; ctx.fillRect(x-r-7,y-r-10,2*r+14,ly-(y-r-10));
    ctx.strokeStyle=OUT; ctx.lineWidth=9; ctx.beginPath(); ctx.moveTo(x-r-5,ly); ctx.lineTo(x+r+5,ly); ctx.stroke();
  }
}
function mouthDraw(ctx, x, y, s){
  const o=s.mouth, sm=s.smile;
  if(o>.1){
    const h=10+o*54, wd=26+o*(s.laugh?34:14)+Math.max(0,sm)*16;
    const topY = y - 4 - sm*8;
    ctx.beginPath();
    ctx.moveTo(x-wd,topY);
    ctx.quadraticCurveTo(x, topY+ (-sm*14), x+wd, topY);
    ctx.bezierCurveTo(x+wd*1.0,topY+h*1.05,x-wd*1.0,topY+h*1.05,x-wd,topY);
    ctx.closePath();
    ctx.fillStyle='#74101f'; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle='#ee6f7f'; ctx.beginPath(); ctx.ellipse(x,topY+h*.95,wd*.7,h*.38,0,0,7); ctx.fill();
    if(s.laugh || sm>.6){ ctx.fillStyle='#fff'; ctx.fillRect(x-wd*.8,topY-2,wd*1.6,10+o*6); }
    ctx.restore();
    ctx.strokeStyle=OUT; ctx.lineWidth=LW; ctx.lineJoin='round';
    ctx.beginPath();
    ctx.moveTo(x-wd,topY); ctx.quadraticCurveTo(x, topY+(-sm*14), x+wd, topY);
    ctx.bezierCurveTo(x+wd,topY+h*1.05,x-wd,topY+h*1.05,x-wd,topY); ctx.stroke();
  } else {
    const sk=s.smirk;
    ctx.strokeStyle=OUT; ctx.lineWidth=LW; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(x-38,y+sk*(-6)+ (sm<0?10*-sm:0));
    ctx.quadraticCurveTo(x, y+sm*34, x+38, y-sk*14);
    ctx.stroke();
  }
}
function brow(ctx, x, y, s, side){ // side -1 kiri, +1 kanan
  const ang = s.tilt*.5*side*-1; // tilt>0 = marah (ujung dalam turun)
  const yy = y - s.raise*24;
  ctx.save(); ctx.translate(x,yy); ctx.rotate(side<0 ? s.tilt*.5 : -s.tilt*.5);
  ctx.strokeStyle=OUT; ctx.lineWidth=11; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(-32,0); ctx.quadraticCurveTo(0,-8-s.raise*6,32,0); ctx.stroke();
  ctx.restore();
}

function drawChar(ctx, sp, s0){
  const s=Object.assign({},s0); const cl=(k,a,b)=>{let v=+s[k]; if(!isFinite(v))v=0; s[k]=Math.max(a,Math.min(b,v));};
  cl('eye',0,1);cl('lid',0,1);cl('wide',0,1);cl('mouth',0,1);cl('smile',-1,1);cl('smirk',0,1);cl('tilt',-1,1);cl('raise',-1,1);cl('blush',0,1);cl('sweat',0,1);cl('sparkle',0,1);cl('shake',0,1);cl('surprise',0,1);
  ctx.clearRect(0,0,512,512);
  ctx.lineJoin='round'; ctx.lineCap='round';
  const hy=215;
  // kaki
  ctx.fillStyle=OUT; ctx.beginPath(); ctx.ellipse(208,505,42,11,0,0,7); ctx.ellipse(304,505,42,11,0,0,7); ctx.fill();
  // badan (bean)
  const body=()=>{ctx.beginPath(); ctx.ellipse(256,425,126,104,0,0,7);};
  body(); ctx.strokeStyle=OUT; ctx.lineWidth=LW*2; ctx.stroke();
  body(); ctx.fillStyle=sp.shirt; ctx.fill();
  ctx.save(); body(); ctx.clip(); if(sp.dot) dots(ctx,sp.dot,46,9);
  if(sp.cap && !sp.dot){ // kerah kemeja
    ctx.fillStyle='#fff3'; ctx.beginPath(); ctx.moveTo(206,350); ctx.lineTo(256,402); ctx.lineTo(306,350); ctx.lineTo(306,340); ctx.lineTo(206,340); ctx.fill();
  }
  ctx.restore(); body(); ctx.strokeStyle=OUT; ctx.lineWidth=LW; ctx.stroke();
  if(sp.cap){ ctx.strokeStyle=OUT; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(206,350); ctx.lineTo(256,404); ctx.lineTo(306,350); ctx.stroke(); }
  // hijab
  if(sp.hijab){
    const H=sp.hijab;
    const shapes=[()=>{ctx.beginPath();ctx.arc(256,hy+6,172,0,7);},()=>{ctx.beginPath();ctx.ellipse(256,352,158,62,0,0,7);}];
    ctx.strokeStyle=OUT; ctx.lineWidth=LW*2;
    shapes.forEach(f=>{f();ctx.stroke();});
    shapes.forEach(f=>{f();ctx.fillStyle=H.c;ctx.fill();});
    ctx.save(); ctx.beginPath(); ctx.arc(256,hy+6,172,0,7); ctx.ellipse(256,352,158,62,0,0,7); ctx.clip();
    dots(ctx,H.dot,44,8); ctx.restore();
  }
  // lengan
  arm(ctx,sp,150,376,s.aLx,s.aLy);
  arm(ctx,sp,362,376,s.aRx,s.aRy);
  // kepala / wajah
  const fy = sp.hijab ? 232 : hy+10;
  const fr = sp.hijab ? 118 : 140;
  ctx.fillStyle=sp.skin; ctx.strokeStyle=OUT; ctx.lineWidth=LW;
  ctx.beginPath(); ctx.arc(256, sp.hijab?fy:hy, fr, 0, 7); ctx.fill(); ctx.stroke();
  // rambut / topi
  if(sp.hair){
    ctx.fillStyle=sp.hair; ctx.beginPath(); ctx.arc(256,hy,142,Math.PI*1.02,Math.PI*1.98); ctx.quadraticCurveTo(256,hy-80,256-142,hy-8); ctx.fill(); ctx.stroke();
  }
  if(sp.cap){
    ctx.beginPath(); ctx.arc(256,152,148,Math.PI,2*Math.PI); ctx.closePath(); ctx.fillStyle=sp.cap.c; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(256,4); ctx.quadraticCurveTo(250,70,256,150); ctx.strokeStyle=OUT; ctx.lineWidth=5; ctx.stroke();
    ctx.lineWidth=LW; const bx=94,by=140,bw=324,bh=36;
    ctx.beginPath(); ctx.moveTo(bx+18,by); ctx.lineTo(bx+bw-18,by); ctx.quadraticCurveTo(bx+bw,by,bx+bw,by+18); ctx.quadraticCurveTo(bx+bw,by+bh,bx+bw-18,by+bh);
    ctx.lineTo(bx+18,by+bh); ctx.quadraticCurveTo(bx,by+bh,bx,by+18); ctx.quadraticCurveTo(bx,by,bx+18,by); ctx.closePath();
    ctx.fillStyle=sp.cap.b; ctx.fill(); ctx.strokeStyle=OUT; ctx.stroke();
    ctx.fillStyle=sp.cap.c; ctx.beginPath(); ctx.arc(256,8,12,0,7); ctx.fill(); ctx.stroke();
  }
  // pipi
  if(s.blush>.05){ ctx.fillStyle='rgba(255,70,60,'+(.28*s.blush)+')'; ctx.beginPath(); ctx.ellipse(188,fy+40,26,16,0,0,7); ctx.ellipse(324,fy+40,26,16,0,0,7); ctx.fill(); }
  // fitur wajah
  const ey = fy-8, brY = fy-50;
  brow(ctx,204,brY,s,-1); brow(ctx,308,brY,s,1);
  eye(ctx,sp,204,ey,s,-1); eye(ctx,sp,308,ey,s,1);
  const my = fy+56;
  if(sp.mustache && s.mouth>.1){ ctx.strokeStyle=OUT; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(206,my-10); ctx.quadraticCurveTo(256,my-2,306,my-10); ctx.stroke(); }
  mouthDraw(ctx,256,my,s);
  if(s.sweat>.2){
    ctx.fillStyle='#8ad8ff'; ctx.strokeStyle=OUT; ctx.lineWidth=6;
    const sx=fr>130?378:352, sy=fy-70+s.sweat*8;
    ctx.beginPath(); ctx.moveTo(sx,sy-26); ctx.quadraticCurveTo(sx+26,sy+8,sx,sy+24); ctx.quadraticCurveTo(sx-26,sy+8,sx,sy-26); ctx.fill(); ctx.stroke();
  }
  if(s.surprise>.3){
    ctx.strokeStyle=OUT; ctx.lineWidth=8;
    [[-60,-1],[0,0],[60,1]].forEach(([dx,k])=>{ctx.beginPath();ctx.moveTo(256+dx*1.3,34-Math.abs(k)*-8);ctx.lineTo(256+dx*1.7,8-Math.abs(k)*-8);ctx.stroke();});
  }
  if(s.shake>.2){
    const k=s.shake;
    [-1,1].forEach(sd=>{
      [[190,24],[222,38]].forEach(([d,r],i)=>{
        ctx.beginPath(); ctx.arc(256+sd*0,fy-20,d-30+r*2.2,sd<0?Math.PI*.82:-Math.PI*.18,sd<0?Math.PI*1.18:Math.PI*.18);
        ctx.strokeStyle=OUT; ctx.lineWidth=11; ctx.stroke(); ctx.strokeStyle='#fff'; ctx.lineWidth=5; ctx.stroke();
      });
    });
  }
}

/* ---- Kelas karakter di dunia 3D ---- */
class Char{
  constructor(name, spec, x, z, y0, static_){
    this.name=name; this.sp=spec; this.x=x; this.z=z; this.y0=y0||0; this.S=spec.S;
    this.cv=document.createElement('canvas'); this.cv.width=this.cv.height=512; this.cx=this.cv.getContext('2d');
    this.s=Object.assign({},DEF); this.target=Object.assign({},DEF); this.key=''; this.static=!!static_;
    this.tex=new THREE.CanvasTexture(this.cv); this.tex.colorSpace=THREE.SRGBColorSpace;
    if(!static_){ this.tex.generateMipmaps=false; this.tex.minFilter=THREE.LinearFilter; } else this.tex.anisotropy=4;
    this.tex.magFilter=THREE.LinearFilter;
    const geo=new THREE.PlaneGeometry(this.S,this.S); geo.translate(0,this.S/2,0);
    const mat=new THREE.MeshBasicMaterial({map:this.tex,transparent:false,alphaTest:.5,alphaToCoverage:true,side:THREE.DoubleSide});
    this.mesh=new THREE.Mesh(geo,mat); this.mesh.castShadow=true;
    this.root=new THREE.Group(); this.root.position.set(x,this.y0,z); this.root.add(this.mesh);
    // bayangan kontak
    const bc=document.createElement('canvas'); bc.width=bc.height=128; const b=bc.getContext('2d');
    const g=b.createRadialGradient(64,64,4,64,64,62); g.addColorStop(0,'rgba(0,0,0,.55)'); g.addColorStop(1,'rgba(0,0,0,0)');
    b.fillStyle=g; b.fillRect(0,0,128,128);
    this.blob=new THREE.Mesh(new THREE.PlaneGeometry(this.S*.62,this.S*.28),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(bc),transparent:true,depthWrite:false}));
    this.blob.rotation.x=-Math.PI/2; this.blob.position.set(x,this.y0+.012,z);
    this.ph=Math.random()*6; this.speak=0; this.mouthEnv=0; this.blinkT=2+Math.random()*3; this.blink=0;
    draw0(this);
  }
  handWorld(hx,hy,off){ // posisi dunia dari koordinat kanvas
    const k=this.S/512;
    return new THREE.Vector3(this.x+(hx-256)*k, this.y0+this.S*(1-hy/512), this.z+(off||.06));
  }
}
function draw0(c){ drawChar(c.cx,c.sp,c.s); c.tex.needsUpdate=true; }
