/* ===== Rahasia Rak Kasir — scene, animasi, kamera, subtitle, kontrol ===== */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const stage=$('stage'), params=new URLSearchParams(location.search);
const DUR=DATA.duration;
const FIXED_T = params.has('t') ? parseFloat(params.get('t')) : null;

/* ---------- renderer ---------- */
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:params.has('t')});
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.12;
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
let PR=Math.min(window.devicePixelRatio||1,2);
stage.insertBefore(renderer.domElement,stage.firstChild);
renderer.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(46,9/16,.1,80);
const W=buildWorld(scene,renderer);

/* ---------- pantulan lantai mengilap (planar reflection) ---------- */
let RW=256,RH=456;
const reflRT=new THREE.WebGLRenderTarget(RW,RH,{type:THREE.HalfFloatType});
const reflCam=new THREE.PerspectiveCamera();
const texMat=new THREE.Matrix4();
const overlay=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShaderMaterial({
  uniforms:{tRefl:{value:reflRT.texture},texMat:{value:texMat},strength:{value:.42}},
  transparent:true,depthWrite:false,
  vertexShader:'uniform mat4 texMat;varying vec4 vUv;varying vec3 vW;void main(){vUv=texMat*vec4(position,1.);vec4 wp=modelMatrix*vec4(position,1.);vW=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}',
  fragmentShader:'uniform sampler2D tRefl;uniform float strength;varying vec4 vUv;varying vec3 vW;void main(){vec4 c=texture2DProj(tRefl,vUv);vec3 v=normalize(cameraPosition-vW);float f=pow(1.0-clamp(v.y,0.0,1.0),1.4);float a=strength*(0.45+0.55*f);gl_FragColor=vec4(c.rgb,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
}));
overlay.rotation.x=-Math.PI/2; overlay.position.y=.003; overlay.renderOrder=2; scene.add(overlay);
const _a=new THREE.Vector3(),_b=new THREE.Vector3(),_c=new THREE.Vector3(),_n=new THREE.Vector3(0,1,0),_rot=new THREE.Matrix4(),_t=new THREE.Vector3(),_v=new THREE.Vector3();
function renderReflection(){
  overlay.updateMatrixWorld(); camera.updateMatrixWorld();
  _a.setFromMatrixPosition(overlay.matrixWorld); _b.setFromMatrixPosition(camera.matrixWorld);
  _v.subVectors(_a,_b); if(_v.dot(_n)>0) return;
  _v.reflect(_n).negate().add(_a);
  _rot.extractRotation(camera.matrixWorld);
  _c.set(0,0,-1).applyMatrix4(_rot).add(_b);
  _t.subVectors(_a,_c).reflect(_n).negate().add(_a);
  reflCam.position.copy(_v);
  reflCam.up.set(0,1,0).applyMatrix4(_rot).reflect(_n);
  reflCam.lookAt(_t); reflCam.far=camera.far; reflCam.near=camera.near;
  reflCam.updateMatrixWorld(); reflCam.projectionMatrix.copy(camera.projectionMatrix);
  texMat.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1);
  texMat.multiply(reflCam.projectionMatrix).multiply(reflCam.matrixWorldInverse).multiply(overlay.matrixWorld);
  W.floor.visible=false; overlay.visible=false;
  const sa=renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate=false;
  const old=renderer.getRenderTarget(); renderer.setRenderTarget(reflRT); renderer.clear(); renderer.render(scene,reflCam);
  renderer.setRenderTarget(old); renderer.shadowMap.autoUpdate=sa;
  W.floor.visible=true; overlay.visible=true;
}

/* ---------- karakter ---------- */
const chars={};
function addChar(name,spec,x,z,y0,st){const c=new Char(name,spec,x,z,y0,st);scene.add(c.root,c.blob);chars[name]=c;return c;}
addChar('tono',SPECS.tono,-2.6,-1.45,.3);
addChar('sinta',SPECS.sinta,2.6,-1.45,.3);
addChar('custA',SPECS.custA,-.72,1.95,0);
addChar('custB',SPECS.custB,.72,1.75,0);
const extraDefs=[['x5','x5',-4.0,1.3,'L'],['x1','x1',-3.75,2.9,'L'],['x2','x2',-3.5,4.5,'L'],['x6','x6',4.0,1.3,'R'],['x3','x3',3.75,2.9,'R'],['x4','x4',3.5,4.5,'R']];
const extras=extraDefs.map(([n,sp,x,z,side],i)=>{const c=addChar(n,SPECS[sp],x,z,0,false);c.side=side;c.idx=i;c.target.lid=.35;c.target.smile=.15;c.target.aLx=150;c.target.aLy=430;return c;});

/* ---------- timeline ekspresi (waktu mengikuti audio) ---------- */
const A={down:{aRx:394,aRy:446,aLx:118,aLy:446},show:{aRx:470,aRy:296,aLx:118,aLy:446},scratch:{aRx:352,aRy:146,aLx:118,aLy:446},
  hold:{aLx:222,aLy:398,aRx:290,aRy:398},cheer:{aLx:100,aLy:300,aRx:412,aRy:300},hip:{aRx:430,aRy:400,aLx:84,aLy:400}};
const TL={
 tono:[
  [0,3.7,{...A.show,happy:1,laugh:1,smile:1,shake:1,mouth:1,raise:.3}],
  [3.7,5.4,{...A.hip,smile:.8,smirk:.7,lid:.25,tilt:.35}],
  [5.4,12.3,{...A.show,smile:.9,smirk:.3,lid:.1,raise:.4,pupX:-.7,pupY:.3,blush:.4}],
  [12.3,20.2,{...A.hip,smile:.5,smirk:.9,lid:.45,pupX:.9,tilt:.3}],
  [20.2,25.2,{...A.hip,smile:.35,smirk:.7,lid:.3,tilt:.45,raise:.2,pupX:.5}],
  [25.2,26.5,{...A.hip,happy:1,laugh:1,mouth:.9,smile:1,shake:.8}],
  [26.5,35.5,{...A.hip,smile:.4,smirk:.8,lid:.35,pupX:.7,tilt:.3}],
  [35.7,38.1,{...A.down,smile:.1,wide:.35,raise:.7,tilt:-.3,pupX:.4}],
  [38.1,42.0,{...A.down,wide:1,mouth:.85,smile:-.1,raise:1,sweat:1,surprise:1,pupX:.6}],
  [42.0,46.6,{...A.down,wide:.5,smile:-.1,tilt:-.5,raise:.5,pupX:.3,sweat:1}],
  [46.6,54.5,{...A.down,lid:.2,smile:.15,pupX:-.3}],
  [54.5,68.2,{...A.down,wide:.5,smile:-.3,tilt:-.5,raise:.6,pupX:.9,sweat:1}],
  [68.2,70.5,{...A.scratch,wide:.2,smile:-.3,tilt:-.7,raise:.5,pupY:-.6,pupX:.5,wob:.3}],
  [70.5,73.5,{...A.scratch,wide:.3,smile:-.2,tilt:-.8,raise:.8,pupX:.6}],
  [73.5,82.4,{...A.down,wide:.9,mouth:.45,smile:0,raise:1,sweat:1,pupX:.8,surprise:.6}],
  [82.4,87.2,{...A.down,wide:1,mouth:.9,smile:-.2,raise:1,sweat:1,surprise:1,pupX:.7}],
  [87.2,93,{...A.down,wide:.7,mouth:.6,smile:.2,raise:.9,pupX:.7}]
 ],
 sinta:[
  [0,12.3,{...A.down,lid:.5,smile:.5,pupX:-.9}],
  [12.3,20.3,{...A.down,lid:.45,smile:.65,pupX:.1,blush:.3}],
  [20.3,26.8,{...A.down,lid:.5,smile:.55,pupX:-.8,tilt:.15}],
  [26.8,31.5,{...A.down,lid:.35,smile:.8,pupX:-.6,blush:.4}],
  [31.5,38.0,{...A.down,lid:.45,smile:.7,pupX:0}],
  [38.0,46.6,{...A.hip,lid:.2,smile:1,happy:0,blush:.7,pupX:-.4,raise:.3}],
  [46.6,63,{...A.down,lid:.4,smile:.75,pupX:.2}],
  [63,68.2,{...A.cheer,lid:.15,smile:1,mouth:.35,blush:.6,raise:.4}],
  [68.2,73.8,{...A.down,lid:.4,smile:.7,pupX:-.7}],
  [73.8,82.3,{...A.down,lid:.3,smile:.7,raise:.3,blush:.3,pupX:-.4}],
  [82.3,93,{...A.hip,happy:1,smile:1,blush:.8,raise:.2}]
 ],
 custA:[
  [0,46.6,{...A.down,lid:.6,smile:-.15,pupY:.3}],
  [46.6,50.9,{...A.down,lid:.75,smile:-.45,pupY:.4,tilt:.15}],
  [50.9,54.2,{...A.hip,lid:.3,smile:-.5,tilt:.85,raise:-.3,pupX:.2,wob:1}],
  [54.2,63,{...A.down,lid:.55,smile:-.3,tilt:.4,pupX:.9}],
  [63,93,{...A.down,lid:.5,smile:-.1,pupX:.7}]
 ],
 custB:[
  [0,54.6,{...A.down,lid:.5,smile:.1,pupY:.2}],
  [54.6,56.9,{...A.down,lid:.1,wide:.3,smile:.2,pupX:-.8,pupY:.7,raise:.4}],
  [56.9,58.3,{...A.down,wide:1,sparkle:1,mouth:.35,smile:.8,raise:.9,blush:.7,pupY:.5,pupX:-.4}],
  [58.3,62.9,{...A.hold,wide:.8,sparkle:.8,smile:1,blush:.8,raise:.6}],
  [62.9,93,{...A.hold,happy:1,smile:1,blush:.9,raise:.4}]
 ]
};
const SPEAK={tono:[[20.4,25.2],[70.5,73.5]],sinta:[[29.3,31.4],[75.6,82.0]],custA:[[51.1,54.1]],custB:[[58.4,62.9]]};
// ekstra: kondisi menunggu lalu beli camilan (adegan akhir)
function extraTarget(c,t){
  const s=Object.assign({},DEF,{lid:.35,smile:.15,aLx:150,aLy:430,aRx:394,aRy:446});
  if(c.side==='L'){ Object.assign(s,{lid:.6,smile:-.3,pupX:.4+Math.sin(t*.5+c.idx)*.2}); if(t>46.6&&t<54.5)s.lid=.8; }
  else{
    if(t>54.6)Object.assign(s,{lid:.2,smile:.8,wide:.4,pupY:.4});
    const go=63.3+(c.idx-3)*.9; if(t>go) Object.assign(s,{...A.hold,happy:1,smile:1,blush:.7,mouth:t<go+1.2?.4:0});
  }
  return s;
}

/* ---------- logic karakter per-frame ---------- */
function envAt(t){const i=t*DATA.fps,i0=Math.floor(i),f=i-i0;const g=k=>(DATA.env.charCodeAt(Math.min(DATA.env.length-1,Math.max(0,k)))-48)/9;return g(i0)*(1-f)+g(i0+1)*f;}
function inWin(w,t){for(const [a,b] of w)if(t>=a&&t<b)return true;return false;}
const lerp=(a,b,k)=>a+(b-a)*k;
let lastT=0;
function updateChars(t,dt,tt){
  for(const name in chars){
    const c=chars[name]; const tl=TL[name];
    let tg;
    if(tl){ tg=Object.assign({},DEF); for(const [a,b,p] of tl){ if(t>=a&&t<b)Object.assign(tg,p); } }
    else tg=extraTarget(c,t);
    // transisi halus
    const k=Math.min(1,dt*(FIXED_T!==null?60:9));
    for(const key in tg){ if(typeof tg[key]==='number'){ c.s[key]=lerp(c.s[key],tg[key],(key==='eye'?1:k)); } }
    // berbicara (mulut mengikuti amplitudo audio asli)
    const sp=SPEAK[name]&&inWin(SPEAK[name],t);
    c.speaking=!!sp;
    let mouth=c.s.mouth;
    if(sp){ mouth=Math.min(1,Math.pow(envAt(t),.85)*1.15); c.s.mouth=mouth; c.s.laugh=0; }
    else if(tg.laugh){ mouth=.55+.45*Math.sin(tt*16); c.s.mouth=mouth; c.s.laugh=1; }
    else { c.s.laugh=0; }
    if(!sp&&!tg.laugh&&name==='custB'&&t>62.9)c.s.mouth=lerp(c.s.mouth,0,.2);
    // kedip
    c.blinkT-=dt; if(c.blinkT<0){c.blink=.14;c.blinkT=2.2+Math.random()*3;}
    if(c.blink>0)c.blink-=dt;
    c.s.eye=c.blink>0?0:1;
    // goyang kepala (geleng) & getar tawa
    const wob=c.s.wob*(Math.sin(tt*13)); const shk=c.s.shake*Math.sin(tt*28)*.02;
    c.mesh.position.x=wob*.1+shk;
    const pupSave=c.s.pupX; if(c.s.wob>.1)c.s.pupX=pupSave+Math.sin(tt*13)*.9*c.s.wob;
    // tangan garuk kepala bergetar
    const savedR=c.s.aRx; if(c.s.aRy<200&&c.s.aRx<400){c.s.aRx=savedR+Math.sin(tt*14)*14;}
    // gestur & gerak badan
    const ph=c.ph;
    const bob=Math.sin(tt*2.1+ph)*.008+(sp?Math.abs(Math.sin(tt*11))*.015*mouth:0)+(tg.laugh?Math.abs(Math.sin(tt*14))*.035:0);
    c.mesh.scale.y=1+bob; c.mesh.scale.x=1-bob*.5;
    c.mesh.rotation.z=Math.sin(tt*1.4+ph)*.012+(tg.laugh?Math.sin(tt*9)*.03:0)+(c.s.tilt<-.5?Math.sin(tt*2)*.01:0)+(c.s.happy&&name!=='tono'?Math.sin(tt*3.3)*.025:0);
    // gambar ulang bila perlu
    const q=v=>Math.round(v*14);
    const key=[q(c.s.eye),q(c.s.lid),q(c.s.wide),q(c.s.pupX),q(c.s.pupY),Math.round(c.s.mouth*7),q(c.s.smile),q(c.s.smirk),q(c.s.tilt),q(c.s.raise),q(c.s.blush),q(c.s.shake)>0?Math.round(tt*12):0,q(c.s.sweat),q(c.s.sparkle),q(c.s.happy),c.s.laugh,Math.round(c.s.aRx/6),Math.round(c.s.aRy/6),Math.round(c.s.aLx/6),Math.round(c.s.aLy/6),q(c.s.surprise)].join(',');
    if(key!==c.key){c.key=key; drawChar(c.cx,c.sp,c.s); c.tex.needsUpdate=true;}
    c.s.pupX=pupSave; c.s.aRx=savedR;
    // billboard menghadap kamera (yaw saja)
    const yaw=Math.atan2(camera.position.x-c.x,camera.position.z-c.z);
    const vis=(name==='custA'||name==='custB'||c.side)?(t>=31&&t<68.2):true; c.root.visible=vis; c.blob.visible=vis;
    c.root.rotation.y=yaw; c.blob.rotation.z=-yaw*0;
  }
}

/* ---------- partikel: koin & kilau ---------- */
const coinGeo=new THREE.CylinderGeometry(.075,.075,.016,24);
const coinMat=new THREE.MeshStandardMaterial({color:'#ffc933',metalness:1,roughness:.22,envMapIntensity:2.2,emissive:'#8a5a00',emissiveIntensity:.35});
const coins=[];for(let i=0;i<90;i++){const m=new THREE.Mesh(coinGeo,coinMat);m.visible=false;m.castShadow=false;scene.add(m);coins.push({m,life:0,v:new THREE.Vector3(),spin:0,max:2});}
const spMat=new THREE.SpriteMaterial({map:W.glowTex,color:'#fff2b0',blending:THREE.AdditiveBlending,transparent:true,depthWrite:false});
const sparks=[];for(let i=0;i<120;i++){const s=new THREE.Sprite(spMat.clone());s.visible=false;scene.add(s);sparks.push({s,life:0,v:new THREE.Vector3(),max:1});}
let coinAcc=0;
function spawnCoin(o,power){
  const c=coins.find(c=>c.life<=0); if(!c)return;
  c.life=c.max=1.4+Math.random()*.8; c.m.visible=true; c.m.position.copy(o).add(new THREE.Vector3((Math.random()-.5)*.6,0,(Math.random()-.5)*.3));
  c.v.set((Math.random()-.5)*.9,2.1+Math.random()*1.7*power,(Math.random()-.3)*.5); c.spin=6+Math.random()*10;
  c.m.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);
}
function spawnSpark(p,sz,life,col){
  const s=sparks.find(s=>s.life<=0); if(!s)return;
  s.life=s.max=life||.9; s.s.visible=true; s.s.position.copy(p); s.sz=sz||.35; s.s.material.color.set(col||'#fff2b0');
  s.v.set((Math.random()-.5)*.6,.3+Math.random()*1.0,(Math.random()-.5)*.3);
}
const COIN_WIN=[[38.2,46.0,10],[63.2,68,8],[84.6,92.7,26],[26.9,31.4,0]];
function updateParticles(t,dt){
  for(const [a,b,rate] of COIN_WIN){ if(t>=a&&t<b&&rate>0){ coinAcc+=dt*rate*(t>84?1:1); while(coinAcc>=1){coinAcc-=1;spawnCoin(W.coinOrigin,t>84?1.2:1);spawnSpark(W.coinOrigin,.3,.8);} } }
  for(const c of coins){ if(c.life>0){ c.life-=dt; c.v.y-=2.6*dt; c.m.position.addScaledVector(c.v,dt); c.m.rotation.x+=c.spin*dt; c.m.rotation.z+=c.spin*.6*dt;
      const k=c.life/c.max; c.m.scale.setScalar(Math.min(1,k*4)); if(c.life<=0||c.m.position.y<.1){c.life=0;c.m.visible=false;} } }
  for(const s of sparks){ if(s.life>0){ s.life-=dt; s.s.position.addScaledVector(s.v,dt); const k=s.life/s.max; s.s.material.opacity=Math.max(0,k); s.s.scale.setScalar(s.sz*(.5+k)); if(s.life<=0)s.s.visible=false; } }
  // kilau parfum (berkedip) selama adegan awal
  if(t<22||t>46){ const n=W.perfumes.length; for(let i=0;i<n;i++){ if(Math.random()<dt*2.2){ const p=W.perfumes[i].clone(); p.x+=(Math.random()-.5)*.14; p.y+=Math.random()*.25; p.z+=.06; spawnSpark(p,.28+Math.random()*.2,.6,'#ffffff'); } } }
}

/* ---------- cokelat & camilan yang diambil pembeli ---------- */
const chocoClone=W.chocoHide.map(m=>{const c=m.clone();c.visible=false;scene.add(c);return c;});
function updateChoco(t){
  const B=chars.custB;
  for(let i=0;i<2;i++){
    const t0=60.0+i*.35, t1=t0+.85, m=chocoClone[i];
    if(t>=68.2){m.visible=false;W.chocoHide[i].visible=true;continue;}
    if(t<t0){m.visible=false;W.chocoHide[i].visible=true;continue;}
    W.chocoHide[i].visible=false; m.visible=true;
    const hand=B.handWorld(i?290:222,404,.22+i*.01); hand.y+=.05;
    const k=Math.min(1,(t-t0)/(t1-t0)), e=k*k*(3-2*k);
    m.position.lerpVectors(W.chocoStart[i],hand,e); m.position.y+=Math.sin(e*Math.PI)*.35;
    m.rotation.set(-.2*(1-e),e*6.28*0,(i?-1:1)*.25*e); m.scale.setScalar(1.3);
    if(k>=1){m.position.y+=Math.sin(t*3+i)*.01;}
  }
}
// camilan di tangan pembeli ekstra
const snacks=extras.filter(c=>c.side==='R').map(c=>{const m=W.candies[(c.idx*3)%W.candies.length].clone();m.visible=false;m.scale.setScalar(1.5);scene.add(m);return {m,c};});
function updateSnacks(t){ for(const o of snacks){ const go=63.3+(o.c.idx-3)*.9+.3; if(t>go&&t<68.2){o.m.visible=true;const p=o.c.handWorld(256,396,.16);p.y+=Math.sin(Math.min(1,(t-go)*2)*Math.PI)*.15;o.m.position.copy(p);o.m.rotation.set(-.2,0,.2);} else o.m.visible=false; } }

/* ---------- kamera sinematik ---------- */
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const KF=[ // [t, pos, lookAt, fov]
 [0.0 ,V(0.2,2.8,14.6),V(0,1.6,0),48],
 [2.6 ,V(-.3,2.8,13.4),V(-.8,1.6,0),44],
 [4.2 ,V(-2.2,2.5,8.2),V(-2.5,1.9,-.3),40],
 [7.2 ,V(-2.4,2.4,5.9),V(-2.3,1.5,.1),38],
 [11.4,V(-1.9,2.3,6.6),V(-2.2,1.5,.1),38],
 [13.2,V(0,2.7,11.8),V(0,1.5,0),44],
 [16.0,V(2.1,2.4,6.4),V(2.0,1.35,.1),38],
 [19.8,V(1.4,2.5,8.4),V(1.6,1.5,0),41],
 [21.4,V(-2.1,2.2,7.6),V(-2.5,1.95,-.3),38],
 [25.0,V(-2.5,2.1,6.7),V(-2.55,2.0,-.3),36],
 [27.6,V(2.4,2.15,7.0),V(2.55,2.0,-.3),37],
 [31.0,V(2.5,2.2,6.2),V(2.55,2.0,-.3),35],
 [32.8,V(0,3.0,14.8),V(0,1.4,1),48],
 [35.6,V(0,3.0,12.2),V(.2,1.5,.5),45],
 [38.4,V(2.2,2.5,7.8),V(2.0,1.5,-.2),40],
 [42.0,V(0,2.8,11.5),V(0,1.5,0),44],
 [46.5,V(-.9,2.2,6.9),V(-.75,1.45,1.9),37],
 [50.8,V(-.8,1.95,5.6),V(-.72,1.55,1.9),34],
 [54.2,V(-.7,2.0,6.0),V(-.72,1.5,1.9),36],
 [55.4,V(.8,2.1,6.4),V(.72,1.5,1.7),36],
 [57.0,V(.75,1.9,5.3),V(.72,1.55,1.75),33],
 [60.2,V(.7,2.0,5.9),V(.72,1.4,1.75),36],
 [63.2,V(0,3.0,14.6),V(0,1.4,1.8),48],
 [67.8,V(.2,3.1,13.5),V(.5,1.4,1.5),46],
 [68.8,V(-2.4,2.2,6.8),V(-2.55,1.95,-.3),36],
 [73.0,V(-2.3,2.1,5.8),V(-2.55,2.05,-.3),34],
 [74.2,V(.2,2.5,10.8),V(0,1.9,-.3),42],
 [78.8,V(1.0,2.3,8.6),V(1.8,1.95,-.3),39],
 [82.2,V(-1.4,2.3,8.2),V(-2.2,2.0,-.3),38],
 [86.0,V(0,2.6,10.5),V(0,1.9,0),42],
 [92.7,V(0,3.0,15.5),V(0,1.6,0),47]
];
const ease=k=>k*k*(3-2*k);
const camP=new THREE.Vector3(),camL=new THREE.Vector3();
function updateCamera(t,tt){
  let i=0;while(i<KF.length-2&&t>=KF[i+1][0])i++;
  const a=KF[i],b=KF[i+1];let k=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0])));k=ease(k);
  camP.lerpVectors(a[1],b[1],k);camL.lerpVectors(a[2],b[2],k);
  camera.fov=lerp(a[3],b[3],k);
  camP.x+=Math.sin(tt*.6)*.04;camP.y+=Math.sin(tt*.8)*.03;
  camera.position.copy(camP);camera.lookAt(camL);camera.updateProjectionMatrix();
}

/* ---------- register kasir: nilai naik saat omzet ---------- */
function updateRegisters(t){ /* hanya hiasan: lampu layar */ }

/* ---------- subtitle gaya TikTok ---------- */
const subEl=$('sub');let subIdx=-2;
function updateSub(t){
  let idx=-1;for(let i=0;i<DATA.subs.length;i++){const s=DATA.subs[i];if(t>=s[0]&&t<s[1]){idx=i;break;}}
  if(idx!==subIdx){subIdx=idx;subEl.innerHTML='';if(idx>=0){const s=DATA.subs[idx];const d=document.createElement('div');d.className='w'+(s[3]?' y':'');d.textContent=s[2];subEl.appendChild(d);}}
}
function updateTitle(t){const el=$('title');el.style.opacity=t<4.3?Math.min(1,Math.min(t/.4,(4.3-t)/.5)):0;}

/* ---------- kontrol & audio ---------- */
const audio=$('vo');let playing=false,started=false,tClock=0,clockStart=0,useClock=false;
let OVERRIDE=null;
function curT(){ if(OVERRIDE!==null)return OVERRIDE; if(FIXED_T!==null)return FIXED_T; if(useClock&&playing)return (performance.now()-clockStart)/1000; return audio.currentTime||tClock; }
function setBtn(){ $('bPlay').textContent=(playing?'⏸':(started&&curT()>=DUR-.2?'↻':'▶')); }
function play(){
  const p=audio.play();
  const ok=()=>{playing=true;started=true;$('start').style.display='none';setBtn();};
  if(p&&p.then)p.then(ok).catch(()=>{ $('start').style.display='flex'; });else ok();
}
function restart(){ audio.currentTime=0; useClock=false; subIdx=-2; play(); }
function toggle(){ if(!started||curT()>=DUR-.15){restart();return;} if(playing){audio.pause();playing=false;}else play(); setBtn(); }
audio.addEventListener('error',()=>{useClock=true;});
audio.addEventListener('ended',()=>{playing=false;setBtn();});
$('bPlay').onclick=e=>{e.stopPropagation();if(!started||curT()>=DUR-.15)restart();else toggle();};
$('bRestart').onclick=e=>{e.stopPropagation();restart();};
$('bHide').onclick=e=>{e.stopPropagation();setUI(false);};
$('start').onclick=()=>{restart();};
let uiOn=true;
function setUI(v){uiOn=v;$('ctrl').style.display=v?'flex':'none';}
let taps=[];
$('hot').onclick=e=>{const n=performance.now();taps=taps.filter(x=>n-x<900);taps.push(n);if(taps.length>=3){taps=[];setUI(true);}};
addEventListener('keydown',e=>{ if(e.key==='h'||e.key==='H')setUI(!uiOn); else if(e.key==='r'||e.key==='R')restart(); else if(e.key===' '){e.preventDefault();toggle();} });
window.__setUI=setUI;

/* ---------- resize & loop ---------- */
function resize(){
  const w=stage.clientWidth,h=stage.clientHeight;
  renderer.setPixelRatio(PR);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  RW=Math.round(w*PR*.5);RH=Math.round(h*PR*.5);reflRT.setSize(RW,RH);
  stage.style.setProperty('--u',(w/100)+'px');
}
addEventListener('resize',resize);resize();

let prev=performance.now(),fpsAcc=0,fpsN=0,adapt=0,tt=0,lastRealT=-1;
function tick(dt){
  tt+=dt;
  const t=Math.min(DUR,Math.max(0,curT()));
  updateCamera(t,tt);
  updateChars(t,dt,tt);
  updateChoco(t);updateSnacks(t);
  updateParticles(t,dt);
  updateSub(t);updateTitle(t);
  renderReflection();
  renderer.render(scene,camera);
}
function frame(now){
  requestAnimationFrame(frame);
  const dt=Math.min(.1,(now-prev)/1000);prev=now;
  tick(dt);
  if(playing&&audio.ended)setBtn();
  fpsAcc+=dt;fpsN++;if(fpsAcc>2){const fps=fpsN/fpsAcc;fpsAcc=0;fpsN=0;if(fps<42&&PR>1&&adapt<3){PR=Math.max(1,PR-.5);adapt++;resize();}}
}
window.__step=function(t,dt){OVERRIDE=t;tick(dt);};
if(!params.has('render'))requestAnimationFrame(frame);
window.__ready=true;
if(params.has('render')){ $('start').style.display='none'; setUI(false); }
else if(FIXED_T===null){ if(params.get('auto')!=='0') play(); }
else $('start').style.display='none';
if(params.has('hideui'))setUI(false);
})();
