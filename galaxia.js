// ===== GALAXIA 3D (Three.js) =====
// Frases flotantes: busca  const PHR=[
// Cantidad de gatitos, planetas, cometas, etc.: están en este archivo.
// ===== Escena =====
const cv=$('#c'),add=THREE.AdditiveBlending;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,1,.1,2000);
const ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
ren.setPixelRatio(Math.min(devicePixelRatio,2));
function rs(){ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',rs);rs();
const dc=document.createElement('canvas');dc.width=dc.height=64;
{const x=dc.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.4,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
const dot=new THREE.CanvasTexture(dc);
const pm=(s,o)=>new THREE.PointsMaterial(Object.assign({size:s,map:dot,vertexColors:true,transparent:true,depthWrite:false,blending:add},o));
const at=a=>new THREE.BufferAttribute(a,3);
const rd=()=>{const u=Math.random()*2-1,a=Math.random()*6.283,s=Math.sqrt(1-u*u);return new THREE.Vector3(s*Math.cos(a),u,s*Math.sin(a))};
const R=new THREE.Group();R.scale.setScalar(.001);scene.add(R);

{const N=2000,p=new Float32Array(N*3),c=new Float32Array(N*3);
for(let i=0;i<N;i++){const v=rd().multiplyScalar(350+Math.random()*250);p.set([v.x,v.y,v.z],i*3);const b=.6+Math.random()*.4;c.set([b,.8*b,1],i*3)}
const g=new THREE.BufferGeometry();g.setAttribute('position',at(p));g.setAttribute('color',at(c));scene.add(new THREE.Points(g,pm(2.2)))}

const GAL=new THREE.Group();R.add(GAL);
{const N=42000,p=new Float32Array(N*3),c=new Float32Array(N*3),ci=new THREE.Color('#ff86e0'),co=new THREE.Color('#7b3cff'),wh=new THREE.Color('#ffe3f8'),m=new THREE.Color();
for(let i=0;i<N;i++){const r=Math.pow(Math.random(),1.35)*105+16,a=(i%3)/3*6.283+r*.06,k=()=>Math.pow(Math.random(),3)*(Math.random()<.5?1:-1)*r*.35;
p[i*3]=Math.cos(a)*r+k();p[i*3+1]=k()*.18;p[i*3+2]=Math.sin(a)*r+k();
m.copy(ci).lerp(co,cl(r/115));if(Math.random()<.12)m.lerp(wh,.7);c.set([m.r,m.g,m.b],i*3)}
const g=new THREE.BufferGeometry();g.setAttribute('position',at(p));g.setAttribute('color',at(c));const GP=new THREE.Points(g,pm(1.3));GAL.add(GP);R.userData.gp=GP}

// Textos con brillo neón
function txtTex(t,col,w,h,fs){const k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d');
const f=()=>x.font=`700 ${fs}px Gaegu,'Comic Sans MS',cursive`;f();while(x.measureText(t).width>w-50&&fs>20){fs-=2;f()}
x.textAlign='center';x.textBaseline='middle';x.shadowColor='#ff3fc0';x.shadowBlur=22;x.fillStyle=col;x.fillText(t,w/2,h/2);x.shadowBlur=8;x.fillText(t,w/2,h/2);return new THREE.CanvasTexture(k)}
function rr(x,s,r){x.beginPath();x.moveTo(r,0);x.arcTo(s,0,s,s,r);x.arcTo(s,s,0,s,r);x.arcTo(0,s,0,0,r);x.arcTo(0,0,s,0,r);x.closePath()}
function cardTex(im){const k=document.createElement('canvas');k.width=k.height=256;const x=k.getContext('2d');
x.save();rr(x,256,34);x.clip();x.drawImage(im,0,0,256,256);x.restore();rr(x,256,34);x.lineWidth=12;x.strokeStyle='#ffa6e4';x.stroke();return new THREE.CanvasTexture(k)}

const cards=[],words=[],nums=[],sprites=[];
const PHR=["Eres mi persona favorita 💜","Mi universo entero 🌌","Contigo todo es mejor 🐱","Mi corazón es tuyo 💗","Mi lugar seguro 🏡","Contigo siempre ✨","Mi mejor historia 📖","Mi sol y mi luna 🌙","Qué suerte tenerte 🍀","Eres mi todo 💞","Te quiero infinito ∞","Mi razón de sonreír 😸"];
const COL=['#ffe3f7','#f1d0ff','#ffbfe9','#d6e0ff','#fff2b8'];
const loadImg=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
(async function init(){
 const imgs=await Promise.all(P.map(loadImg));
 try{await Promise.race([document.fonts.load('700 56px Gaegu'),new Promise(r=>setTimeout(r,1500))])}catch(e){}
 const ok=imgs.filter(Boolean);
 // Esfera central de gatitos
 const at2=document.createElement('canvas');at2.width=2048;at2.height=1024;const ax=at2.getContext('2d');
 for(let i=0;i<32;i++)ax.drawImage(ok[(i*5)%ok.length],(i%8)*256,Math.floor(i/8)*256,256,256);
 const S=new THREE.Mesh(new THREE.SphereGeometry(15,48,48),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(at2)}));R.add(S);S.userData.spin=1;
 R.add(new THREE.Mesh(new THREE.SphereGeometry(15.6,40,40),new THREE.MeshBasicMaterial({color:0xff5fd0,transparent:true,opacity:.24,blending:add,depthWrite:false})));
 const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:dot,color:0xff4fd8,transparent:true,opacity:.6,blending:add,depthWrite:false}));gl.scale.set(75,75,1);R.add(gl);
 const ring=new THREE.Group(),tor=new THREE.Mesh(new THREE.TorusGeometry(24,.22,8,128),new THREE.MeshBasicMaterial({color:0xff7ae0,transparent:true,opacity:.9,blending:add}));tor.rotation.set(1.25,0,.25);ring.add(tor);R.add(ring);R.userData.ring=ring;R.userData.S=S;R.userData.gl=gl;
 // Fotos de gatitos
 imgs.forEach((im,i)=>{if(!im)return;const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:cardTex(im),transparent:true,side:2,depthWrite:false}));
  const sz=10+((i*7)%6)*1.7,r=34+(i*13)%66;m.scale.set(sz,sz,1);m.userData={sz,src:P[i],roll:(Math.random()-.5)*.8,r,a:i*2.399,sp:5/r,y:(Math.random()-.5)*16,ph:Math.random()*6};R.add(m);cards.push(m)});
 // Frases
 PHR.forEach((t,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:txtTex(t,COL[i%5],768,112,60),transparent:true,depthWrite:false}));s.scale.set(50,7.3,1);const r=52+(i*11)%66;s.userData={r,a:i*2.9,sp:3/r,y:((i%3)-1)*6+Math.sin(i)*3,ph:i};R.add(s);words.push(s)});
 // El 24
 for(let i=0;i<10;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:txtTex('24','#fff6c9',128,128,80),transparent:true,depthWrite:false}));s.scale.set(6,6,1);const r=30+Math.random()*80;s.userData={r,a:Math.random()*6.283,sp:2.4/r,y:(Math.random()-.5)*22,ph:Math.random()*6};R.add(s);nums.push(s)}
})();

// Explosión de partículas
const BN=900,bp=new Float32Array(BN*3),bc=new Float32Array(BN*3),bv=[];
for(let i=0;i<BN;i++){bv.push(rd().multiplyScalar(30+Math.random()*110));new THREE.Color().setHSL(.72+Math.random()*.25,1,.65).toArray(bc,i*3)}
const bg=new THREE.BufferGeometry();bg.setAttribute('position',at(bp));bg.setAttribute('color',at(bc));
const burst=new THREE.Points(bg,pm(3.4));burst.visible=false;scene.add(burst);let bt=0;
function fire(){bt=performance.now();burst.visible=true;burst.material.opacity=1}

// Controles
let th=.6,ph=1.1,zm=1,mv=0,pd=0;const ptr=new Map(),tgt=new THREE.Vector3(0,0,0);
const pdist=()=>{const a=[...ptr.values()];return Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])||1};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);mv=0;if(ptr.size==2)pd=pdist()});
cv.addEventListener('pointermove',e=>{const o=ptr.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptr.size==1){mv+=Math.abs(dx)+Math.abs(dy);th-=dx*.006;ph=cl(ph-dy*.005,.4,1.5)}else if(ptr.size==2){const d=pdist();zm=cl(zm*pd/d,.4,1.8);pd=d;mv+=10}});
const up=e=>{ptr.delete(e.pointerId);if(!ptr.size&&mv<6&&t0&&e.type=='pointerup')pick(e)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{zm=cl(zm*(1+e.deltaY*.001),.4,1.8)},{passive:true});
const ray=new THREE.Raycaster(),lb=$('#lb');
function pick(e){ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:-(e.clientY/innerHeight)*2+1},cam);const h=ray.intersectObjects(cards)[0];if(h){lb.querySelector('img').src=h.object.userData.src;lb.classList.add('on')}}
lb.onclick=()=>lb.classList.remove('on');

// ===== Fondo ampliado: nebulosas, planetas, emojis, cinturón, corazón de estrellas, cohete =====
const NC=['#ff4fb8','#7b3cff','#3f7bff','#d946ef','#ff7ad9'],bgObj=[],emoC={};
const emo=e=>emoC[e]||(emoC[e]=txtTex(e,'#fff',128,128,88));
function orbB(o,T,dt){const u=o.userData;u.a+=dt*u.sp;o.position.set(Math.cos(u.a)*u.r,u.y+Math.sin(T*.6+u.ph)*3,Math.sin(u.a)*u.r)}
function sp(map,col,sc,u,blend){const s=new THREE.Sprite(new THREE.SpriteMaterial({map,color:col,transparent:true,depthWrite:false,blending:blend?add:THREE.NormalBlending}));s.scale.set(sc,sc,1);s.userData=u;R.add(s);bgObj.push(s);return s}
for(let i=0;i<16;i++){const o=.12+Math.random()*.1;sp(dot,NC[i%5],120+Math.random()*180,{r:90+Math.random()*130,a:Math.random()*6.283,sp:.01+Math.random()*.01,y:(Math.random()-.5)*90,ph:Math.random()*6,o,f:.5},1).material.opacity=o}
for(let i=0;i<40;i++){const o=.25+Math.random()*.2;sp(dot,NC[i%5],5+Math.random()*8,{r:40+Math.random()*130,a:Math.random()*6.283,sp:(Math.random()<.5?-1:1)*(.02+Math.random()*.03),y:(Math.random()-.5)*110,ph:Math.random()*6,o,f:1.5},1).material.opacity=o}
const EM=['🐱','🐾','🐟','⭐','🌙','🪐','🛸','🍣','🧁','🍳','😻','💫'];
for(let i=0;i<36;i++)sp(emo(EM[i%EM.length]),0xffffff,5+Math.random()*5,{r:55+Math.random()*115,a:Math.random()*6.283,sp:(Math.random()<.5?-1:1)*(.015+Math.random()*.035),y:(Math.random()-.5)*100,ph:Math.random()*6,o:.9,f:1.2,sw:1});
function planetTex(c){const k=document.createElement('canvas');k.width=256;k.height=128;const x=k.getContext('2d'),g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,c[1]);g.addColorStop(.5,c[0]);g.addColorStop(1,c[2]);x.fillStyle=g;x.fillRect(0,0,256,128);for(let i=0;i<9;i++){x.fillStyle=`rgba(255,255,255,${.06+Math.random()*.12})`;x.fillRect(0,Math.random()*128,256,4+Math.random()*10)}return new THREE.CanvasTexture(k)}
const PL=[['#7b3cff','#c084fc','#4c1d95'],['#ff4fb8','#ffb3e6','#be185d'],['#3f7bff','#93c5fd','#1e3a8a'],['#ffb066','#ffe0b3','#c2410c'],['#34d399','#a7f3d0','#047857']];
PL.forEach((c,i)=>{const s=7+(i%3)*3,m=new THREE.Mesh(new THREE.SphereGeometry(s,28,28),new THREE.MeshBasicMaterial({map:planetTex(c)}));
 const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:dot,color:c[0],transparent:true,opacity:.5,blending:add,depthWrite:false}));gl.scale.set(s*5,s*5,1);m.add(gl);
 if(i%2==0){const rg=new THREE.Mesh(new THREE.RingGeometry(s*1.5,s*2.4,48),new THREE.MeshBasicMaterial({color:c[1],transparent:true,opacity:.55,side:2,blending:add,depthWrite:false}));rg.rotation.x=1.2;rg.rotation.y=.2;m.add(rg)}
 m.userData={r:102+i*14,a:i*1.3,sp:.012+i*.003,y:(i-2)*16,ph:i,spin:.35};R.add(m);bgObj.push(m)});
const belt=new THREE.Group();R.add(belt);
{const N=1600,p=new Float32Array(N*3),c=new Float32Array(N*3);for(let i=0;i<N;i++){const r=122+Math.random()*16,a=Math.random()*6.283,b=.5+Math.random()*.4;p.set([Math.cos(a)*r,(Math.random()-.5)*5,Math.sin(a)*r],i*3);c.set([b*.8,b*.6,b],i*3)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',at(p));g.setAttribute('color',at(c));belt.add(new THREE.Points(g,pm(1.4)))}
const HC=new THREE.Group();HC.position.y=88;R.add(HC);
{const N=170,p=new Float32Array(N*3),c=new Float32Array(N*3);for(let i=0;i<N;i++){const q=i/N*6.283,x=16*Math.pow(Math.sin(q),3),y=13*Math.cos(q)-5*Math.cos(2*q)-2*Math.cos(3*q)-Math.cos(4*q);p.set([x*2.2,y*2.2,(Math.random()-.5)*4],i*3);c.set([1,.7+Math.random()*.3,.95],i*3)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',at(p));g.setAttribute('color',at(c));HC.add(new THREE.Points(g,pm(3.2)))}
const rk=new THREE.Sprite(new THREE.SpriteMaterial({map:emo('🚀'),transparent:true,depthWrite:false}));rk.scale.set(13,13,1);R.add(rk);
const TN=26,tp=new Float32Array(TN*3),tcl=new Float32Array(TN*3);for(let j=0;j<TN;j++){const f=1-j/TN;tcl.set([f,f*.6,f*.3],j*3)}
const tg=new THREE.BufferGeometry();tg.setAttribute('position',at(tp));tg.setAttribute('color',at(tcl));const trl=new THREE.Points(tg,pm(3.4));trl.frustumCulled=false;R.add(trl);let ra=0;
function bgFx(T,dt){bgObj.forEach(s=>{const u=s.userData;orbB(s,T,dt);if(u.o!==undefined)s.material.opacity=u.o*(1+.45*Math.sin(T*u.f+u.ph));if(u.sw)s.material.rotation=Math.sin(T+u.ph)*.4;if(u.spin)s.rotation.y+=dt*u.spin});
 belt.rotation.y-=dt*.03;HC.rotation.y+=dt*.15;HC.scale.setScalar(1+.05*Math.sin(T*2));
 ra+=dt*.14;rk.position.set(Math.cos(ra)*150,28+Math.sin(ra*2)*14,Math.sin(ra)*95);tp.copyWithin(3,0,TN*3-3);tp[0]=rk.position.x;tp[1]=rk.position.y;tp[2]=rk.position.z;tg.attributes.position.needsUpdate=true}
const HT=txtTex('💗','#fff',128,128,90),hearts=[];
for(let i=0;i<16;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:HT,transparent:true,depthWrite:false}));s.scale.set(6,6,1);s.userData={a:Math.random()*6.283,r:10+Math.random()*22,sp:.1+Math.random()*.1,off:Math.random()};R.add(s);hearts.push(s)}
const CN=6,CT=14,cp=new Float32Array(CN*CT*3),cc=new Float32Array(CN*CT*3),comets=[];
for(let i=0;i<CN;i++){comets.push({p:new THREE.Vector3(),v:new THREE.Vector3(),on:0,wait:Math.random()*5});for(let j=0;j<CT;j++){const f=1-j/CT;cc.set([f,f*.7,f],(i*CT+j)*3)}}
const cg=new THREE.BufferGeometry();cg.setAttribute('position',at(cp));cg.setAttribute('color',at(cc));const cmt=new THREE.Points(cg,pm(3.4));cmt.frustumCulled=false;scene.add(cmt);
function launch(c){c.p.set((Math.random()-.5)*300,40+Math.random()*80,(Math.random()-.5)*300);c.v.set(-130-Math.random()*60,-25,(Math.random()-.5)*80);c.on=1}
function animFx(T,dt){bgFx(T,dt);hearts.forEach(s=>{const u=s.userData,q=(T*u.sp+u.off)%1;s.position.set(Math.cos(u.a+q*2)*u.r,q*70-5,Math.sin(u.a+q*2)*u.r);s.material.opacity=Math.sin(q*Math.PI)});
 comets.forEach((c,i)=>{if(!c.on){c.wait-=dt;if(c.wait<0)launch(c)}else{c.p.addScaledVector(c.v,dt);if(c.p.length()>380){c.on=0;c.wait=2+Math.random()*5}}
  for(let j=0;j<CT;j++){const k=(i*CT+j)*3;if(c.on){cp[k]=c.p.x-c.v.x*j*.02;cp[k+1]=c.p.y-c.v.y*j*.02;cp[k+2]=c.p.z-c.v.z*j*.02}else{cp[k]=0;cp[k+1]=9999;cp[k+2]=0}}});cg.attributes.position.needsUpdate=true}
let last=performance.now();
function orb(o,T,dt,bob){const u=o.userData;u.a+=dt*u.sp;o.position.set(Math.cos(u.a)*u.r,u.y+Math.sin(T*1.1+u.ph)*bob,Math.sin(u.a)*u.r)}
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000);last=now;const k=t0?(now-t0)/1000:0,T=now/1000;
 if(!ptr.size)th+=dt*.05;
 R.scale.setScalar(.001+ease(cl((k-1.2)/2.6)));GAL.rotation.y+=dt*.08;if(R.userData.gp)R.userData.gp.material.size=1.3+.35*Math.sin(T*1.6);
 if(R.userData.S){R.userData.S.rotation.y+=dt*.2;R.userData.S.scale.setScalar(1+.03*Math.sin(T*2));R.userData.gl.scale.setScalar(75+9*Math.sin(T*2));R.userData.ring.rotation.y+=dt*.4}
 cards.forEach(m=>{orb(m,T,dt,3.2);const sc=m.userData.sz*(1+.06*Math.sin(T*1.5+m.userData.ph));m.scale.set(sc,sc,1);m.quaternion.copy(cam.quaternion);m.rotateZ(m.userData.roll+Math.sin(T*.8+m.userData.ph)*.08)});
 words.forEach(s=>{orb(s,T,dt,2.4);const k2=1+.05*Math.sin(T*1.3+s.userData.ph);s.scale.set(50*k2,7.3*k2,1);s.material.rotation=Math.sin(T*.7+s.userData.ph)*.05});
 nums.forEach(s=>{orb(s,T,dt,1.6);s.material.opacity=.55+.45*Math.sin(T*2+s.userData.ph)});
 if(burst.visible){const bk=(now-bt)/1000,e=ease(cl(bk/2.4)),p=bg.attributes.position;for(let i=0;i<BN;i++)p.setXYZ(i,bv[i].x*e,bv[i].y*e,bv[i].z*e);p.needsUpdate=true;burst.material.opacity=1-cl((bk-1.6)/1.2);if(bk>3)burst.visible=false}
 if(t0)animFx(T,dt);
 const d=(t0?280-150*ease(cl(k/5.5)):240)*zm*(1+.025*Math.sin(T*.5)),thh=th+Math.sin(T*.3)*.12,phh=ph+Math.sin(T*.23)*.04;
 cam.position.set(tgt.x+d*Math.sin(phh)*Math.sin(thh),tgt.y+d*Math.cos(phh),tgt.z+d*Math.sin(phh)*Math.cos(thh));cam.lookAt(tgt);ren.render(scene,cam)}
requestAnimationFrame(tick);
