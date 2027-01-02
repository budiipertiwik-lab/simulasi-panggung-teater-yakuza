const sesiLama=(()=>{try{return sessionStorage.getItem('yk54:sesi')==='1'}catch(e){return false}})();
(function(){const layar=document.getElementById('load');if(!layar)return;
if(sesiLama){layar.remove();return}
try{sessionStorage.setItem('yk54:sesi','1')}catch(e){}
layar.classList.add('intro');
layar.innerHTML='<div class="fokus"></div><div class="topeng-wrap"><div class="topeng"><div class="topeng-dasar"></div><div class="topeng-air"><div class="air"></div></div></div></div>';
const wrap=layar.querySelector('.topeng-wrap');
const air=layar.querySelector('.air');
const T=3200,t0=performance.now(),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let hentak=false;const frame=now=>{const u=Math.min(1,(now-t0)/T);air.style.setProperty('--lvl',(ease(u)*100).toFixed(2)+'%');if(u<1)requestAnimationFrame(frame);else if(!hentak){hentak=true;wrap.classList.add('hentak')}};
requestAnimationFrame(frame);
setTimeout(()=>{layar.style.opacity=0},3200);
setTimeout(()=>layar.remove(),3800);
})();

const T=THREE,V=document.getElementById('view'),scene=new T.Scene(),camera=new T.PerspectiveCamera(45,1,.05,140),hp=matchMedia('(pointer:coarse)').matches,R=new T.WebGLRenderer({antialias:!hp});
let hd=!hp;var kotor=3;
R.setPixelRatio(Math.min(devicePixelRatio,hd?1.5:1.25));R.shadowMap.enabled=true;V.appendChild(R.domElement);
// Tekstur prosedural (noise, roughness, bump) dibuat di browser, tanpa file gambar
const hashN=(x,y,s)=>{let h=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(s,1442695041);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295};
const pmod=(n,p)=>((n%p)+p)%p;
const vnoise=(x,y,p,s)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const x0=pmod(xi,p),x1=pmod(xi+1,p),y0=pmod(yi,p),y1=pmod(yi+1,p);const a=hashN(x0,y0,s),b=hashN(x1,y0,s),c=hashN(x0,y1,s),d=hashN(x1,y1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(u,v,p,s)=>{let t=0,a=.5,f=p;for(let k=0;k<4;k++){t+=a*vnoise(u*f,v*f,f,s+k);a*=.5;f*=2}return t/.9375};
const tekstur=fn=>{const n=256,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),im=x.createImageData(n,n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const v=Math.max(0,Math.min(1,fn(i/n,j/n)))*255,o=(j*n+i)*4;im.data[o]=im.data[o+1]=im.data[o+2]=v;im.data[o+3]=255}x.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t};
let _tx=null;const TX=()=>_tx||(_tx={rough:tekstur((u,v)=>.5+.5*fbm(u,v,4,1)),bump:tekstur((u,v)=>fbm(u,v,8,5)),kayu:tekstur((u,v)=>.5+.5*Math.sin(2*Math.PI*(v*8+2.5*fbm(u,v,4,9))))});
const KAR=c=>new T.MeshStandardMaterial({color:c,roughness:.9,metalness:0,emissive:c,emissiveIntensity:.22,flatShading:true});
const mkKar=(geo,c,p,x,y,z)=>{const m=new T.Mesh(geo,KAR(c));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m};
const cB=(p,w,h,d,c,x,y,z)=>mkKar(new T.BoxGeometry(w,h,d),c,p,x,y,z);
const cC=(p,a,b,h,c,x,y,z)=>mkKar(new T.CylinderGeometry(a,b,h,6),c,p,x,y,z);
const cS=(p,r,c,x,y,z)=>mkKar(new T.SphereGeometry(r,8,6),c,p,x,y,z);
const mat=c=>c.isMaterial?c:new T.MeshStandardMaterial({color:c,roughness:1,flatShading:true,roughnessMap:TX().rough,bumpMap:TX().bump,bumpScale:.015});
let _kayu=null;const kayuMat=()=>_kayu||(_kayu=new T.MeshStandardMaterial({color:0x4a3424,roughness:1,roughnessMap:TX().rough,bumpMap:TX().kayu,bumpScale:.025}));
function M(p,g,c,x=0,y=0,z=0){const m=new T.Mesh(g,c.isMaterial?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
const B=(p,w,h,d,c,x,y,z)=>M(p,new T.BoxGeometry(w,h,d),c,x,y,z);
const C=(p,a,b,h,c,x,y,z)=>M(p,new T.CylinderGeometry(a,b,h,6),c,x,y,z);
const S=(p,r,c,x,y,z)=>M(p,new T.SphereGeometry(r,8,6),c,x,y,z);
const flat=(c,o=1)=>new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o==1});

// Panggung, backdrop, pintu aktor, rel
for(let i=0;i<16;i++)B(scene,.372,.1,4,kayuMat(),-2.8125+i*.375,-.05,0);
B(scene,6,.6,4,0x1a1210,0,-.41,0);
function grup(n){const g=new T.Group();scene.children.slice(n).forEach(c=>g.add(c));scene.add(g);return g}
const lantai=grup(0);var D=6,W=8;
R.localClippingEnabled=true;
const kain=new T.MeshStandardMaterial({color:0xf1efe8,roughness:.9});
const setBackdrop=w=>{const hit=w=='hitam';kain.color.set(hit?0x050505:0xf1efe8);kain.emissive.set(hit?0x000000:0xf1efe8);kain.emissiveIntensity=hit?0:.16;kotor=3};
kain.side=T.DoubleSide;
{const zb=-2.05,X=3.2,R=.8,L=3.0,zf=zb+L,yb=-.7,H=5.3,pts=[];
 const arc=(cx,cz,a0,a1,n)=>{for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;pts.push([cx+R*Math.cos(a),cz+R*Math.sin(a)])}};
 pts.push([-X,zf]);arc(-X+R,zb+R,Math.PI,1.5*Math.PI,12);pts.push([X-R,zb]);arc(X-R,zb+R,-.5*Math.PI,0,12);pts.push([X,zf]);
 const seg=[];let tot=0;for(let i=0;i<pts.length-1;i++){const d=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);seg.push(d);tot+=d}
 const N=90,rows=26,pos=[],idx=[];
 for(let i=0;i<=N;i++){const target=tot*i/N;let acc=0,k=0;while(k<seg.length-1&&acc+seg[k]<target){acc+=seg[k];k++}
  const t=seg[k]?(target-acc)/seg[k]:0,a=pts[k],b=pts[k+1]||a;const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;
  let tx=b[0]-a[0],tz=b[1]-a[1];const l=Math.hypot(tx,tz)||1;tx/=l;tz/=l;
  let nx=-tz,nz=tx;if(nx*(0-x)+nz*((zb+2)-z)<0){nx=-nx;nz=-nz}
  for(let j=0;j<=rows;j++){const y=yb+H*j/rows;const w=.035*Math.sin(i*.45+j*.6)+.018*Math.sin(i*1.1-j*.9);
   pos.push(x+nx*w,y,z+nz*w)}}
 for(let i=0;i<N;i++)for(let j=0;j<rows;j++){const a=i*(rows+1)+j,b2=a+rows+1;idx.push(a,b2,a+1,b2,b2+1,a+1)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
 M(scene,geo,kain,0,0,0);}
const dinding=grup(1);

const samping=grup(2);
const batas=[new T.Plane(new T.Vector3(1,0,0),3.2),new T.Plane(new T.Vector3(-1,0,0),3.2),new T.Plane(new T.Vector3(0,0,1),2.05),new T.Plane(new T.Vector3(0,1,0),0)];
const RY=5.4,RZ=[1.4,0,-1.4],RN=['Rigging 1 (depan)','Rigging 2 (tengah)','Rigging 3 (belakang)'];
RZ.forEach((z,i)=>{const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='#e3a94b';x.font='bold 40px sans-serif';x.textAlign='center';x.fillText('Rigging '+(i+1),128,46);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false}));s.position.set(-2.7,RY+.42,z);s.scale.set(.8,.2,1);scene.add(s)});
const papan=scene.children.filter(o=>o.isSprite);papan.forEach(s=>scene.remove(s));
const pintu=grup(3);
const rel=RZ.map((z,i)=>{const n=scene.children.length;for(const y of[RY,RY+.12])C(scene,.025,.025,6.4,flat(0x55555f),0,y,z).rotation.z=Math.PI/2;for(let x=-3;x<=3;x+=.5)B(scene,.02,.12,.02,flat(0x55555f),x,RY+.06,z);const g=grup(n);g.add(papan[i]);return g});
pintu.children.forEach(o=>o.userData={x0:o.position.x,s:Math.sign(o.position.x)});
function ukuran(w,d=6){W=w;D=d;const k=(w+.4)/6.4,z=D/4,pz=2-D/2;
 lantai.scale.set(w/6,1,z);lantai.position.z=pz;samping.scale.set(k,1,z);samping.position.z=pz;
 dinding.scale.x=k;dinding.position.z=pintu.position.z=4-D;pintu.children.forEach(o=>o.position.x=o.userData.x0+o.userData.s*(w/2-3));
 [.15,.5,.85].forEach((f,i)=>{RZ[i]=2-D*f;rel[i].position.z=RZ[i]-[1.4,0,-1.4][i];rel[i].scale.x=k;papan[i].scale.x=.8/k;papan[i].position.x=(.3-w/2)/k});
 batas[0].constant=batas[1].constant=(w+.4)/2;batas[2].constant=D-1.95;lamps.forEach(upd);mics.forEach(updM);document.querySelector('aside h1').textContent=w==6?'Panggung 6 × 4 m':'Panggung 6 × '+w+' m';cam()}

// Penonton samar
const dim=flat(0x6a6a78,.16);
const penonton=new T.Group();scene.add(penonton);
{const badan=new T.InstancedMesh(new T.CylinderGeometry(.13,.2,.55,8),dim,136),kepala=new T.InstancedMesh(new T.SphereGeometry(.13,8,6),dim,136),m=new T.Matrix4();
for(let r=0;r<8;r++)for(let i=0;i<17;i++){const x=-4+i*.48+(r%2)*.24,z=6+r*.52,y=-1.15+r*.04,n=r*17+i;badan.setMatrixAt(n,m.makeTranslation(x,y+.28,z));kepala.setMatrixAt(n,m.makeTranslation(x,y+.7,z))}
penonton.add(badan,kepala)}

const amb=new T.AmbientLight(0xffffff,.12);scene.add(amb);

// Lampu
const lamps=[];
function kelvin(k){return new T.Color(0xffc23d).lerp(new T.Color(0xffffff),(k-2500)/4000)}
function addLamp(n){
 const l={rail:n?1:L.r,x:n?0:L.x,color:n?'#ffffff':L.c,lm:n?800:1200,tilt:0,beam:n?45:28,k:5000,on:true,net:n};
 const s=l.s=new T.SpotLight(0xffffff,1,10,.5,.5,1);s.castShadow=true;s.shadow.mapSize.set(512,512);s.shadow.bias=-.002;
 const g=l.g=new T.Group();g.userData.lamp=l;C(g,.11,.14,.3,0x222228).rotation.x=Math.PI/2;
 l.lens=M(g,new T.CircleGeometry(.11,16),flat(0xffffff),0,0,.155);
 const cg=new T.ConeGeometry(1,1,28,1,true);cg.translate(0,-.5,0);cg.rotateX(-Math.PI/2);
 l.cone=new T.Mesh(cg,new T.MeshBasicMaterial({transparent:true,opacity:.05,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,clippingPlanes:batas}));
 scene.add(s,s.target,g,l.cone);lamps.push(l);upd(l);return l}
function upd(l){
 l.s.castShadow=hd&&lamps.indexOf(l)<5;
 const c=l.net?kelvin(l.k):new T.Color(l.color),y=RY-.18,z=RZ[l.rail],tz=z+l.tilt,on=l.on&&l.lm>0;
 l.s.color.copy(c);l.s.intensity=on?l.lm/900:0;l.s.angle=l.beam*Math.PI/180;
 l.s.position.set(l.x,y,z);l.s.target.position.set(l.x,0,tz);
 l.g.position.copy(l.s.position);l.g.lookAt(l.x,0,tz);l.lens.material.color.copy(on?c:new T.Color(0x111111));
 const d=Math.hypot(y,l.tilt),r=d*Math.tan(l.s.angle);
 l.cone.position.copy(l.s.position);l.cone.lookAt(l.x,0,tz);l.cone.scale.set(r,r,d);l.cone.material.color.copy(c);l.cone.material.opacity=Math.min(.12,l.lm/30000);l.cone.visible=on&&beams}
// Template lampu: bawaan Siang/Malam dan simpanan sendiri (localStorage)
const TPL_BAWAAN={
 Siang:{amb:.55,lamps:[{net:true,rail:0,xf:0,color:'#ffffff',k:6000,lm:1000,beam:45},{net:true,rail:1,xf:0,color:'#ffffff',k:5600,lm:900,beam:45},{net:false,rail:2,xf:-.3,color:'#ffd27a',k:5000,lm:700,beam:30}]},
 Malam:{amb:.1,lamps:[{net:true,rail:1,xf:0,color:'#ffffff',k:2900,lm:250,beam:40},{net:false,rail:0,xf:.3,color:'#2a66ff',k:5000,lm:500,beam:28},{net:false,rail:2,xf:-.3,color:'#6a3bd6',k:5000,lm:450,beam:28}]}
};
const bacaJSON=(k,f)=>{const v=localStorage.getItem(k);if(v==null)return f;try{return JSON.parse(v)||f}catch(e){try{localStorage.setItem('yk54:cadangan:'+k+':'+Date.now(),v)}catch(_){}return f}};
const TPLKEY='yk54tpl';
const tplSimpan=()=>bacaJSON(TPLKEY,{});
const tplTulis=d=>{try{localStorage.setItem(TPLKEY,JSON.stringify(d));return true}catch(e){return false}};
const tplDari=()=>({amb:amb.intensity,lamps:lamps.map(l=>({net:!!l.net,rail:l.rail,xf:l.x/W,color:l.color,k:l.k,lm:l.lm,beam:l.beam}))});
function pasangTemplate(t){[...lamps].forEach(delLamp);amb.intensity=t.amb;t.lamps.forEach(d=>{const l=addLamp(d.net);Object.assign(l,{rail:d.rail,x:d.xf*W,color:d.color,k:d.k,lm:d.lm,beam:d.beam,tilt:0,on:true});upd(l)});lamps.forEach(upd);draw()}
function delLamp(l){scene.remove(l.s,l.s.target,l.g,l.cone);l.s.dispose();if(l.s.shadow.map)l.s.shadow.map.dispose();lamps.splice(lamps.indexOf(l),1);lamps.forEach(upd)}
let beams=false,showMic=true;
const L={r:0,x:0,c:'#ff2a2a'};

// Mic condenser
const mics=[];
function addMic(rail=1,x=0){const m={rail,x,rad:.8,g:new T.Group(),a:new T.Group()};
 C(m.g,.006,.006,1.3,flat(0x888888),0,3.35,0);C(m.g,.055,.055,.22,flat(0xb8bcc6),0,2.62,0);S(m.g,.058,flat(0xe3a94b),0,2.5,0);
 M(m.a,new T.RingGeometry(.96,1,48),flat(0x4fe0c0,.9)).rotation.x=-Math.PI/2;M(m.a,new T.CircleGeometry(1,48),flat(0x4fe0c0,.08)).rotation.x=-Math.PI/2;
 scene.add(m.g,m.a);mics.push(m);updM(m)}
function updM(m){m.g.position.set(m.x,0,RZ[m.rail]);m.a.position.set(m.x,.012,RZ[m.rail]);m.a.scale.set(m.rad,1,m.rad);m.a.visible=showMic}

// Properti dan aktor
let _bambu=null;
function bambuTex(){if(_bambu)return _bambu;const c=document.createElement('canvas');c.width=600;c.height=480;const x=c.getContext('2d');
 let sd=7;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;
 x.fillStyle='#b8925a';x.fillRect(50,190,500,280);
 for(let yy=190;yy<470;yy+=12)for(let xx=50;xx<550;xx+=12){x.fillStyle=((xx+yy)/12|0)%2?'#c9a46c':'#a47c48';x.fillRect(xx+1,yy+1,10,10)}
 x.fillStyle='#6b4a28';x.fillRect(50,190,12,280);x.fillRect(538,190,12,280);x.fillRect(50,190,500,10);x.fillRect(50,460,500,10);
 x.fillStyle='#5c3d20';x.fillRect(90,250,140,210);x.strokeStyle='#3e2a16';x.lineWidth=4;for(let yy=262;yy<460;yy+=26){x.beginPath();x.moveTo(94,yy);x.lineTo(226,yy);x.stroke()}
 x.fillStyle='#3e2a16';x.fillRect(330,250,150,96);x.fillStyle='#2a1c10';x.fillRect(338,258,134,80);
 x.fillStyle='#8d6a3c';for(let xx=350;xx<470;xx+=20)x.fillRect(xx,256,6,84);x.fillRect(330,300,150,6);
 const top=px=>180-150*px/600,bot=px=>px<40?205:205-85*(px-40)/560;
 x.beginPath();x.moveTo(0,top(0));x.lineTo(600,top(600));x.lineTo(600,bot(600));x.lineTo(40,bot(40));x.lineTo(0,205);x.closePath();x.fillStyle='#7a5a36';x.fill();
 const pal=['#d8b77a','#b8914f','#8f6a3e','#a06d6e','#c79a8a','#c9a46c'];
 for(let i=0;i<420;i++){const px=rnd()*600,py=top(px)+rnd()*(bot(px)-top(px)+8);x.strokeStyle=pal[(rnd()*pal.length)|0];x.lineWidth=2+rnd()*2;x.beginPath();x.moveTo(px,py);x.lineTo(px+14+rnd()*10,py+3+rnd()*4);x.stroke()}
 _bambu=new T.CanvasTexture(c);return _bambu}
const items=new T.Group();scene.add(items);
const wood=0x7a4f2a,bam=0xc2a14d;
const P={
'Wall foto':g=>{B(g,1.6,1.7,.06,0x3b2b33,0,1.05,0);for(const x of[-.7,.7])B(g,.08,.2,.4,0x222222,x,.1,0);[[-.4,1.45,.55,.6],[.35,1.55,.5,.4],[-.35,.75,.45,.45],[.35,.9,.55,.7]].forEach((f,i)=>{B(g,f[2],f[3],.04,0xd4a640,f[0],f[1],.04);B(g,f[2]-.1,f[3]-.1,.02,[0x9fb7c9,0xc99f8b,0xa9bd8e,0xd8cbb0][i],f[0],f[1],.065)})},
'Lampu taman':g=>{C(g,.14,.18,.1,0x20302a,0,.05,0);C(g,.035,.05,1.8,0x20302a,0,1,0);S(g,.15,new T.MeshBasicMaterial({color:0xffe2a0}),0,2,0);C(g,.02,.2,.12,0x20302a,0,2.18,0);const p=new T.PointLight(0xffc870,.6,3,2);p.position.y=2;g.add(p)},
'Kursi taman':g=>{for(const z of[-.13,.02,.17])B(g,1.2,.05,.12,wood,0,.45,z);for(const y of[.68,.86])B(g,1.2,.11,.04,wood,0,y,-.24);for(const x of[-.55,.55]){B(g,.06,.9,.06,0x222222,x,.45,-.23);B(g,.06,.45,.06,0x222222,x,.22,.2)}},
'Meja':g=>{B(g,1,.06,.65,wood,0,.74,0);for(const x of[-.43,.43])for(const z of[-.26,.26])B(g,.07,.72,.07,wood,x,.36,z)},
'Bangku bambu':g=>{for(let i=0;i<6;i++)C(g,.035,.035,1.7,bam,0,.44,-.2+i*.08).rotation.z=Math.PI/2;for(const x of[-.72,.72]){for(const z of[-.18,.18])C(g,.045,.045,.44,bam,x,.22,z);C(g,.03,.03,.4,bam,x,.18,0).rotation.x=Math.PI/2}},
'Sapu ijuk':g=>{const s=C(g,.05,.13,.42,0x4a3a2a,0,.21,0);C(g,.018,.018,1,0x8a5a2b,0,.92,0);C(g,.07,.07,.05,0x5a3a1e,0,.45,0);s.castShadow=true;g.rotation.z=.08},
'Sapu lidi':g=>{C(g,.06,.14,.36,0xc9a45a,0,.18,0);C(g,.07,.07,.05,0x7a3a1e,0,.34,0);C(g,.016,.016,1.1,0x9b7a4a,0,.95,0);g.rotation.z=-.08},
'Gerobak sayur':g=>{B(g,.9,.5,.6,0x7a4a24,0,.6,0);B(g,.92,.06,.62,0x4a2c14,0,.37,0);
 const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='#2a1a0e';x.fillRect(0,0,512,128);x.fillStyle='#ffe9a8';x.font='bold 60px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('Sayur Mbak Marni',256,66);
 const sg=new T.Mesh(new T.PlaneGeometry(.8,.2),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));sg.position.set(0,.6,.31);g.add(sg);
 for(const z of[-.3,.3])C(g,.16,.16,.05,0x222222,0,.17,z).rotation.x=Math.PI/2;
 for(const z of[-.2,.2])B(g,.8,.04,.04,0x5a3a1e,-.85,.6,z);
 [0x3a9a3a,0xd63a2a,0xe88a2a,0xf2f2e6,0x2f7d2f,0xd63a2a,0xe88a2a,0x4a8a3a].forEach((col,i)=>S(g,.08,col,-.3+i*.085,.9+(i%2)*.04,((i%3)-1)*.12))},
'Foto keluarga':g=>{B(g,.8,.62,.05,0x5a3b22,0,1.35,0);const c=document.createElement('canvas');c.width=256;c.height=200;const x=c.getContext('2d');
 x.fillStyle='#e9dfc9';x.fillRect(0,0,256,200);x.fillStyle='#9fb8c8';x.fillRect(0,0,256,120);x.fillStyle='#6b8f5a';x.fillRect(0,120,256,80);
 [[64,100,1,'#5a3b22','#c24b3a'],[120,96,1.05,'#2a1a10','#2f6b8a'],[176,112,.6,'#7a4a2a','#e0a040'],[96,150,.55,'#7a4a2a','#8fb35e']].forEach(([cx,cy,s,hr,cl])=>{
  x.fillStyle=cl;x.fillRect(cx-22*s,cy+6*s,44*s,60*s);x.fillStyle='#f0c8a0';x.beginPath();x.arc(cx,cy-6*s,14*s,0,7);x.fill();x.fillStyle=hr;x.beginPath();x.arc(cx,cy-12*s,14*s,Math.PI,0);x.fill()});
 const m=new T.Mesh(new T.PlaneGeometry(.7,.55),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));m.position.set(0,1.35,.03);g.add(m)},
'Tanaman ruang tamu':g=>{C(g,.18,.14,.35,0x8a5a3a,0,.175,0);[[0,.7,0,.22],[-.14,.6,.08,.16],[.15,.62,-.05,.17],[.02,.9,.04,.17],[-.08,.82,-.12,.14]].forEach(a=>S(g,a[3],0x3f7d3a,a[0],a[1],a[2]))},
'Meja kayu kain':g=>{B(g,1.05,.05,.7,0xd9cbb0,0,.52,0);B(g,1.04,.16,.02,0xd9cbb0,0,.44,.35);B(g,1.04,.16,.02,0xd9cbb0,0,.44,-.35);B(g,.02,.16,.7,0xd9cbb0,.52,.44,0);B(g,.02,.16,.7,0xd9cbb0,-.52,.44,0);for(const x of[-.43,.43])for(const z of[-.26,.26])B(g,.07,.5,.07,wood,x,.25,z)},
'Sofa besar':g=>{B(g,1.9,.36,.85,0x7a4a3a,0,.24,0);B(g,1.9,.5,.22,0x7a4a3a,0,.6,-.32);for(const x of[-.9,.9])B(g,.18,.36,.85,0x6a3f30,x,.42,0);B(g,.8,.14,.6,0x9a6a58,-.46,.5,.1);B(g,.8,.14,.6,0x9a6a58,.46,.5,.1)},
'Sofa kecil':g=>{B(g,1.2,.36,.8,0x3e5a6a,0,.24,0);B(g,1.2,.5,.2,0x3e5a6a,0,.6,-.3);for(const x of[-.6,.6])B(g,.14,.36,.8,0x34505e,x,.42,0);B(g,1.0,.14,.55,0x5f7f8f,0,.5,.1)},
'Kursi kayu bantal':g=>{B(g,.6,.05,.6,wood,0,.45,0);for(const x of[-.27,.27])for(const z of[-.27,.27])B(g,.05,.45,.05,wood,x,.22,z);B(g,.6,.5,.06,wood,0,.72,-.27);B(g,.56,.1,.56,0xb8864a,0,.52,0)},
'Tirai pintu':g=>{B(g,.6,2.2,.04,0x8a2a3a,-.35,1.1,0);B(g,.6,2.2,.04,0x8a2a3a,.35,1.1,0);B(g,1.4,.04,.04,0x5a3a1e,0,2.2,0)},
'Anak tangga 2':g=>{for(let k=0;k<2;k++)B(g,1.2,(k+1)*.2,.5,0x6b4a2e,0,(k+1)*.1,-k*.5+.25)},
'Anak tangga 3':g=>{for(let k=0;k<3;k++)B(g,1.2,(k+1)*.2,.5,0x6b4a2e,0,(k+1)*.1,-k*.5+.5)},
'Rumah bambu':g=>{const m=new T.Mesh(new T.PlaneGeometry(3.2,2.56),new T.MeshBasicMaterial({map:bambuTex(),transparent:true,alphaTest:.5}));m.position.y=1.28;g.add(m)},
'Pohon 2 m':g=>{C(g,.07,.12,1.2,0x5a3a22,0,.6,0);[[0,1.55,0,.45],[-.28,1.35,.05,.3],[.3,1.42,-.05,.3],[.05,1.73,.05,.27]].forEach(a=>S(g,a[3],0x2f6b35,a[0],a[1],a[2]))}};
// jenis: skala, baju, bawahan, rok, kepala
const A={'Bapak':[1,0x8a5a2b,0x23232b,0,'peci'],'Ibu':[.95,0x8e2f55,0x5b3a1e,1,'hijab'],'Pria dewasa':[1,0x4fa34f,0x262b36,0,'rambut'],'Wanita dewasa':[.95,0xd9d2c3,0x2f4858,1,'sanggul'],'Anak laki':[.66,0xe0a82e,0x28447a,0,'rambut'],'Anak perempuan':[.64,0xd1495b,0xd1495b,1,'kuncir'],'Nenek':[.9,0x7a4a6b,0x6b3d5e,1,'uban'],'Kakek':[.92,0x5a6b4a,0x3a4a3a,0,'kopyah'],'Pak RT':[1,0x8a6a3c,0x2a3550,1,'peci']};
// Rigging: sendi bertingkat (pinggul > tulang belakang > leher > kepala, bahu > siku, pinggul > lutut > kaki)
const rigAktif=new Set();
const setJ=(r,key,v)=>{const [n,p]=r.j[key];if(p=='py')n.position.y=v;else n.rotation[p]=v};
function stepRig(){for(const r of rigAktif){let jalan=false;for(const key in r.tgt){const c=r.cur[key],t=r.tgt[key];const v=Math.abs(t-c)<.0008?t:c+(t-c)*.22;r.cur[key]=v;if(v!==t)jalan=true;setJ(r,key,v)}if(!jalan)rigAktif.delete(r);kotor=3}}
function applyRig(g,o,anim){const r=g.rig,k=r.k,pose=o.pose,rad=Math.PI/180,sit=pose=='Duduk',grd=['Duduk sila','Duduk simpuh','Duduk ngopi'].includes(pose);
 const h=sit?.5/k:grd?.3/k:.86;
 const t={pel:h,sp:0,hKi:0,hKa:0,hzKi:0,hzKa:0,lKi:0,lKa:0,bxKi:-o.dkiri*rad,bxKa:-o.dkanan*rad,bzKi:-(.13+o.kiri*rad),bzKa:.13+o.kanan*rad,sKi:-.2,sKa:-.2,hdx:o.tunduk*rad,hdy:o.toleh*rad};
 if(pose=='Duduk'){t.hKi=t.hKa=-Math.PI/2;t.lKi=t.lKa=Math.PI/2}
 else if(pose=='Duduk sila'){t.hKi=t.hKa=-1.35;t.hzKi=-.5;t.hzKa=.5;t.lKi=t.lKa=2.3}
 else if(pose=='Duduk simpuh'){t.hKi=t.hKa=-.25;t.lKi=t.lKa=2.3}
 else if(pose=='Duduk ngopi'){t.hKi=t.hKa=-Math.PI/2;t.lKi=Math.PI/2;t.lKa=.5}
 else if(pose=='Bungkuk'){t.sp=.55;t.lKi=t.lKa=.25}
 if(pose=='Tiduran'){r.b.rotation.x=-Math.PI/2;r.b.position.set(0,.14*k,.9*k)}else{r.b.rotation.x=0;r.b.position.set(0,0,0)}
 if(anim){r.tgt=t;rigAktif.add(r);kotor=3}
 else{for(const key in t){r.cur[key]=t[key];setJ(r,key,t[key])}r.tgt=t}
}
// Karakter gaya avatar 3D halus (shading halus, bentuk membulat, mata besar)
const SKC={};const SK=c=>SKC[c]||(SKC[c]=new T.MeshStandardMaterial({color:c,roughness:.5,metalness:0,emissive:c,emissiveIntensity:.1}));
const pm=(geo,c,p,x,y,z)=>{const m=new T.Mesh(geo,SK(c));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m};
const ell=(p,r,c,x,y,z,sx=1,sy=1,sz=1)=>{const m=pm(new T.SphereGeometry(r,24,16),c,p,x,y,z);m.scale.set(sx,sy,sz);return m};
const cyl=(p,rt,rb,h,c,x,y,z)=>pm(new T.CylinderGeometry(rt,rb,h,20),c,p,x,y,z);
function person(g,type,o){
 const [k,top,bot,skirt,head]=A[type],skin=0xf0b48a,hair=0x2a1a10,b=new T.Group();g.add(b);
 const r={j:{},cur:{},tgt:{},k,b};g.rig=r;const J=(key,n,p)=>{r.j[key]=[n,p]};
 const hc=(head=='uban'||head=='kopyah')?0xdcd8d0:(type=='Pak RT'?0x9a9a9a:(type=='Pria dewasa'?0x5a3a22:hair));
 const shoe=type=='Pak RT'?0x6b4424:0x2a2a30;
 const pel=new T.Group();b.add(pel);J('pel',pel,'py');
 const sp=new T.Group();pel.add(sp);J('sp',sp,'x');
 if(skirt)cyl(pel,.2,.34,.7,bot,0,-.36,0);else ell(pel,.17,bot,0,-.04,0,1.05,.7,.8);
 for(const s of[-1,1]){const n=s<0?'Ki':'Ka';
  const hip=new T.Group();hip.position.set(s*.13,0,0);pel.add(hip);J('h'+n,hip,'x');J('hz'+n,hip,'z');
  ell(hip,.075,bot,0,0,0);cyl(hip,.075,.06,.42,bot,0,-.21,0);
  const kn=new T.Group();kn.position.set(0,-.42,0);hip.add(kn);J('l'+n,kn,'x');
  ell(kn,.06,k<1&&!skirt?skin:bot,0,0,0);cyl(kn,.06,.05,.42,k<1&&!skirt?skin:bot,0,-.21,0);
  const an=new T.Group();an.position.set(0,-.42,0);kn.add(an);
  ell(an,.07,shoe,0,-.03,.05,1,.55,1.7)}
 ell(sp,.2,top,0,.27,0,1.05,1.15,.72);ell(sp,.17,top,0,.1,0,1,.7,.7);
 if(type=='Bapak'||type=='Ibu')cyl(sp,.012,.012,.42,0xe3c27a,0,.28,.14);
 for(const s of[-1,1]){const n=s<0?'Ki':'Ka';
  const sh=new T.Group();sh.position.set(s*.23,.5,0);sp.add(sh);J('bx'+n,sh,'x');J('bz'+n,sh,'z');
  ell(sh,.065,top,0,0,0);cyl(sh,.06,.05,.32,top,0,-.16,0);
  const el=new T.Group();el.position.set(0,-.32,0);sh.add(el);J('s'+n,el,'x');
  ell(el,.05,skin,0,0,0);cyl(el,.05,.04,.28,skin,0,-.14,0);ell(el,.06,skin,0,-.31,.01,.85,1.15,.6)}
 const nk=new T.Group();nk.position.set(0,.5,0);sp.add(nk);cyl(nk,.05,.055,.06,skin,0,.03,0);
 const hd=new T.Group();hd.position.set(0,.1,0);hd.rotation.order='YXZ';nk.add(hd);J('hdx',hd,'x');J('hdy',hd,'y');
 const y=.13;
 ell(hd,.16,skin,0,y,0,1,1.1,1.02);
 ell(hd,.035,skin,-.16,y,0,.5,1,.8);ell(hd,.035,skin,.16,y,0,.5,1,.8);
 ell(hd,.025,skin,0,y-.02,.158,.9,1.1,.9);
 for(const s of[-1,1]){const x=s*.058;
  ell(hd,.05,0xffffff,x,y+.01,.12,1,1.12,.6);
  ell(hd,.03,0x5a3a22,x,y+.01,.145,1,1,.6);
  ell(hd,.016,0x15100c,x,y+.01,.165,1,1,.6);
  ell(hd,.007,0xffffff,x+.01,y+.025,.172);
  ell(hd,.04,hc,s*.065,y+.07,.12,2,.35,.6);
  ell(hd,.035,0xf2a090,s*.105,y-.03,.12,1,.7,.5)}
 const sm=new T.Mesh(new T.TorusGeometry(.045,.01,10,20,Math.PI),SK(0xa8534f));sm.rotation.z=Math.PI;sm.position.set(0,y-.07,.15);hd.add(sm);
 const bM=type=='Pria dewasa'||type=='Bapak'||type=='Pak RT';
 if(bM)for(const s of[-1,1]){const t=new T.Mesh(new T.TorusGeometry(.045,.008,10,20),SK(0x2a2a30));t.position.set(s*.06,y+.02,.16);hd.add(t)};
 if(type=='Pak RT')ell(hd,.04,0x9a9a9a,0,y-.05,.155,2.2,.45,.6);
 const jg={Bapak:0x3a2418,'Pria dewasa':0x4a2e1e,Kakek:0xdcd8d0}[type];
 if(jg)ell(hd,.13,jg,0,y-.1,.03,1,.6,.8);
 if(head=='hijab'){ell(hd,.165,0x2f7d6d,0,y,-.05,1,1.1,1)}
 else{ell(hd,.165,hc,0,y+.04,-.03,1.02,.8,1);
  if(head=='rambut'&&type=='Pria dewasa'){ell(hd,.05,hc,0,y+.05,-.2,.8,2.4,.8);const hp=new T.Mesh(new T.TorusGeometry(.19,.024,8,24,Math.PI),SK(0x1f2328));hp.position.set(0,y+.02,0);hd.add(hp);for(const x of[-.19,.19])cyl(hd,.06,.06,.05,0x1f2328,x,y,0).rotation.z=Math.PI/2}
  if(head=='sanggul')ell(hd,.075,hc,0,y+.17,-.05);
  if(head=='kuncir')for(const x of[-.16,.16])ell(hd,.05,hc,x,y-.02,-.03,.8,1.8,.8);
  if(head=='peci')cyl(hd,.13,.13,.09,0x1c1c22,0,y+.2,0);
  if(head=='uban')ell(hd,.07,hc,0,y+.18,-.05);
  if(head=='kopyah')cyl(hd,.12,.13,.05,0x1a1a22,0,y+.17,0)}
 if(k<.8)hd.scale.setScalar(1.3);
 if(head=='uban'){const tk=cyl(b,.018,.018,.8,0x5a3a1e,.3,.4,.1);tk.rotation.z=-.08}
 b.scale.setScalar(k);
 applyRig(g,o,false);
}
function rebuild(g){if(g.rig){applyRig(g,g.userData,true);draw();return}g.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}});g.clear();person(g,g.name,g.userData)}
let sel=null,pose='Berdiri';
const ring=M(scene,new T.RingGeometry(.93,1,40),flat(0xe3a94b));ring.rotation.x=-Math.PI/2;ring.visible=false;
function add(name,x=0,z=0){const g=new T.Group();g.name=name;if(P[name])P[name](g);else{g.userData={pose,kiri:0,kanan:0,dkiri:0,dkanan:0,toleh:0,tunduk:0};person(g,name,g.userData)}g.position.set(x,0,z);items.add(g);pick(g)}

const GAYA={'Santai':[0,0,0,0],'Rentang':[80,80,0,0],'Angkat tangan':[160,160,0,0],'Menunjuk':[0,0,0,90],'Tangan memohon':[0,0,65,65],'Melambai':[0,145,0,0]};
function atur(p){const o=sel.userData,r=()=>{const d=E('div',p);d.className='row';return d};
 let w=r();['Berdiri','Bungkuk','Duduk','Duduk sila','Duduk simpuh','Duduk ngopi','Tiduran'].forEach(n=>btn(w,n,()=>{o.pose=n;rebuild(sel);draw()},o.pose==n));
 w=r();Object.keys(GAYA).forEach(n=>btn(w,n,()=>{[o.kiri,o.kanan,o.dkiri,o.dkanan]=GAYA[n];rebuild(sel);draw()}));
 [['Kiri ke samping','kiri',0,170],['Kanan ke samping','kanan',0,170],['Kiri ke depan','dkiri',-40,170],['Kanan ke depan','dkanan',-40,170],['Toleh kepala','toleh',-80,80],['Tunduk kepala','tunduk',-30,45]].forEach(a=>input(p,a[0],'range',o[a[1]],v=>{o[a[1]]=v;rebuild(sel)},a[2],a[3],5))}
const radiusObj=g=>{const b=new T.Box3().setFromObject(g);return Math.max((b.max.x-b.min.x)/2,(b.max.z-b.min.z)/2)};
function pick(g){sel=g;ring.visible=!!g;if(g){ring.position.set(g.position.x,.02,g.position.z);ring.scale.setScalar(Math.max(.55,radiusObj(g)+.3))}if(tab==2)draw()}

// Antarmuka
const E=(tag,p,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;p.appendChild(e);return e};
const btn=(p,t,f,on)=>{const b=E('button',p,t);b.onclick=f;if(on)b.className='on';return b};
function input(p,name,type,val,f,min,max,step){const l=E('label',p);E('span',l,name);const i=E('input',l);i.type=type;if(type=='range'){i.min=min;i.max=max;i.step=step;const o=E('b',l,val);i.oninput=()=>{o.textContent=i.value;f(+i.value)}}else i.oninput=()=>f(i.value);i.value=val}
function railSel(p,o,f){const r=E('div',p);r.className='row';E('span',r,'Pindah ke:');RN.forEach((n,i)=>{const full=o.net===false&&o.rail!=i&&lamps.filter(l=>!l.net&&l.rail==i).length>=3;const b=btn(r,'Rigging '+(i+1)+(full?' (penuh)':''),()=>{o.rail=i;f(o);draw()},o.rail==i);b.disabled=full})}
let tab=0;const body=document.getElementById('body');
const svgI=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const IK={bulb:svgI('<path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.8-1.2 1.6-1.2 2.5h-4.6c0-.9-.4-1.7-1.2-2.5z"/>'),
 mic:svgI('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
 box:svgI('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>'),
 keluar:svgI('<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h9"/>'),
 menu:svgI('<path d="M4 7h16M4 12h16M4 17h16"/>'),
 undo:svgI('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
 full:svgI('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
 minus:svgI('<circle cx="12" cy="12" r="8"/><path d="M8 12h8"/>'),
 plus:svgI('<circle cx="12" cy="12" r="8"/><path d="M8 12h8M12 8v8"/>'),
 sun:svgI('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
 moon:svgI('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>')};
Object.assign(IK,{
 mic:svgI('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/>'),
 box:svgI('<rect x="3.5" y="7.5" width="17" height="12.5" rx="2.5"/><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2"/><path d="M3.5 12.5h17" stroke="#FC6F20"/>'),
 adegan:svgI('<path d="M3.5 9.5 19.5 5.5l.9 3.2-16 4.1z"/><path d="M3.5 9.5v9.5a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5v-6.5" /><path d="M7.5 7.8l2.6 5.8M12.5 6.6l2.6 5.8" stroke="#FC6F20"/>'),
 save:svgI('<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8 3.5v5h8v-5"/><rect x="8" y="13" width="8" height="5" rx="1" stroke="#FC6F20"/>'),
 power:svgI('<path d="M12 3v8"/><path d="M7.2 6.6a7.5 7.5 0 1 0 9.6 0"/>'),
 trash:svgI('<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>'),
 eye:svgI('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3" stroke="#FC6F20"/>'),
 sun:svgI('<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" stroke="#FC6F20"/>'),
 moon:svgI('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
 bulb:svgI('<circle cx="12" cy="9.5" r="6.2"/><path d="M9.5 15.5h5M10.3 19h3.4" stroke="#FC6F20"/><path d="M10 15.5v-1.2M14 15.5v-1.2"/>')});
function draw(){
 const t=document.getElementById('tabs');t.innerHTML='';[['Lampu',lamps.length,IK.bulb],['Mic',mics.length,IK.mic],['Aset',items.children.length,IK.box],['Adegan',Object.keys(bacaJSON('yk54',{})).length,IK.adegan]].forEach(([n,c,ic],i)=>{const e=btn(t,'',()=>{tab=i;draw()},tab==i);e.innerHTML=ic+'<span>'+n+'</span><small>'+c+'</small>'});
 const sec=t=>{const h=E('div',body);h.className='sec';h.textContent=t;return h};
 body.innerHTML='';const row=()=>{const r=E('div',body);r.className='row';return r};
 {const ur=row();E('span',ur,'Ukuran:');[4,8,12].forEach(n=>btn(ur,'6 × '+n+' m',()=>{ubahPanggung(n);draw()},n==4?(W==6&&D==4):(W==n&&D==6)))}
 if(tab==0){
  sec('Template suasana');const tr=row();tr.className='row tpl';{const ts=btn(tr,'',()=>pasangTemplate(TPL_BAWAAN.Siang));ts.innerHTML=IK.sun+'<span>Siang</span>';const tm=btn(tr,'',()=>pasangTemplate(TPL_BAWAAN.Malam));tm.innerHTML=IK.moon+'<span>Malam</span>'}
  const sr=row();sr.className='row tpl-baru';const ni=E('input',sr);ni.type='text';ni.placeholder='Nama template baru…';ni.className='in';
  btn(sr,'',()=>{const n=ni.value.trim();if(!n)return;const d=tplSimpan();d[n]=tplDari();tplTulis(d)?draw():(ni.placeholder='Browser menolak penyimpanan')}).innerHTML=IK.save+'<span>Simpan</span>';
  const tsv=tplSimpan();Object.keys(tsv).forEach(n=>{const r2=row();r2.className='row tpl-list';E('span',r2,n);btn(r2,'Muat',()=>pasangTemplate(tsv[n]));btn(r2,'',()=>{const x=tplSimpan();delete x[n];tplTulis(x);draw()}).innerHTML=IK.trash});
  const kerja=E('div',body);kerja.className='card kerja';input(kerja,'Lampu kerja (work light)','range',amb.intensity,v=>amb.intensity=v,0,.8,.02);
  btn(kerja,'',()=>{beams=!beams;lamps.forEach(upd);draw()}).innerHTML=IK.eye+'<span>'+(beams?'Sembunyikan sorot lampu':'Tampilkan sorot lampu')+'</span>';
  sec('Tambah lampu RGB');const r=row();r.className='row rgb-add';RN.forEach((n,i)=>btn(r,'',()=>{const used=lamps.filter(l=>!l.net&&l.rail==i);if(used.length>=3)return;L.r=i;L.x=[-.3*W,0,.3*W].find(x=>!used.some(l=>Math.abs(l.x-x)<.3))??0;L.c=['#ff2a2a','#22dd55','#2a66ff'][used.length];addLamp();draw()}).innerHTML='+ Rig '+(i+1));
  sec('Daftar lampu ('+lamps.length+')');
  [...lamps].sort((a,b)=>b.net-a.net||a.rail-b.rail).forEach(l=>{const c=E('div',body);c.className='card lampu';const h=E('div',c);h.className='row head';
   const dot=E('span',h,'●');dot.className='dot';const warna=()=>dot.style.color=l.net?'#'+kelvin(l.k).getHexString():l.color;warna();
   const tt=E('div',h);tt.className='tt';E('b',tt,(l.net?'Lampu netral':'Lampu RGB'));E('small',tt,RN[l.rail]);
   btn(h,'',()=>{l.on=!l.on;upd(l);draw()}).innerHTML=IK.power+'<span>'+(l.on?'Nyala':'Mati')+'</span>';h.lastChild.className=l.on?'on':'';if(!l.net)btn(h,'',()=>{delLamp(l);draw()}).innerHTML=IK.trash;
   const s=(n,k,a,b,d)=>input(c,n,'range',l[k],v=>{l[k]=v;upd(l);warna()},a,b,d);
   railSel(c,l,upd);if(l.net)s('Suhu (K)','k',2500,6500,100);else input(c,'Warna','color',l.color,v=>{l.color=v;upd(l);warna()});
   s('Lumens','lm',0,3000,50);s('Geser (m)','x',-W/2,W/2,.1);s('Arah mundur/maju','tilt',-2,2,.1);s('Lebar sorot','beam',10,60,1)})}
 if(tab==1){
  const r=row();btn(r,'+ Gantung mic',()=>{addMic();draw()});btn(r,showMic?'Sembunyikan area':'Tampilkan area',()=>{showMic=!showMic;mics.forEach(updM);draw()});
  E('div',body,mics.length?'Lingkaran hijau = perkiraan area tangkap untuk blocking dialog.':'Belum ada mic. Gantung satu untuk melihat area dialog.');
  mics.forEach((m,i)=>{const c=E('div',body);c.className='card';const h=E('div',c);h.className='row';E('b',h,'Mic '+(i+1));btn(h,'Lepas',()=>{scene.remove(m.g,m.a);mics.splice(i,1);draw()});
   railSel(c,m,updM);input(c,'Geser (m)','range',m.x,v=>{m.x=v;updM(m)},-W/2,W/2,.1);input(c,'Jangkauan (m)','range',m.rad,v=>{m.rad=v;updM(m)},.4,1.5,.1)})}
 if(tab==3){sec('Simpan adegan');const sr=row();sr.className='row tpl-baru';const ni=E('input',sr);ni.type='text';ni.placeholder='Nama adegan…';ni.className='in';
  btn(sr,'',()=>{const d=simpanan(),n=ni.value.trim()||'Adegan '+(Object.keys(d).length+1);d[n]=snap();tulis(d);draw()}).innerHTML=IK.save+'<span>Simpan</span>';
  const d=simpanan(),keys=Object.keys(d);sec('Adegan tersimpan ('+keys.length+')');
  if(!keys.length)E('div',body,'Belum ada adegan tersimpan. Simpan adegan untuk membukanya lagi nanti.');
  keys.forEach(n=>{const c=E('div',body);c.className='card adegan';const h=E('div',c);h.className='row head';E('b',h,n);btn(h,'Muat',()=>{pulih(d[n]);masuk()});btn(h,'',()=>{const x=simpanan();delete x[n];tulis(x);draw()}).innerHTML=IK.trash})}
 if(tab==2){
  E('div',body,'Ketuk benda di panggung, lalu seret untuk memindahkan.');{const bt=row();btn(bt,'Backdrop: '+(kain.color.getHex()===0x050505?'hitam':'putih'),()=>{setBackdrop(kain.color.getHex()===0x050505?'putih':'hitam');draw()})}
  if(sel){const r=row();E('b',r,sel.name);btn(r,'Putar',()=>sel.rotation.y+=Math.PI/8);btn(r,'Hapus',()=>{items.remove(sel);pick(null)});if(A[sel.name])atur(body);
   const ty=row();const tl=E('span',ty,'Tinggi '+sel.position.y.toFixed(2)+' m');const sl=E('input',ty);sl.type='range';sl.min=0;sl.max=2;sl.step=.01;sl.value=sel.position.y;sl.style.cssText='flex:1;min-width:90px;accent-color:#e9d49a';
   const set=y=>{sel.position.y=Math.max(0,Math.min(2,+y.toFixed(2)));sl.value=sel.position.y;tl.textContent='Tinggi '+sel.position.y.toFixed(2)+' m';kotor=3};
   sl.oninput=()=>set(+sl.value);
}
  E('b',body,'Properti');let r=row();Object.keys(P).forEach(n=>btn(r,n,()=>add(n,Math.random()*2-1,Math.random()-.5)));
  E('b',body,'Pose aktor baru');r=row();['Berdiri','Bungkuk','Duduk','Duduk sila','Duduk simpuh','Duduk ngopi','Tiduran'].forEach(n=>btn(r,n,()=>{pose=n;draw()},pose==n));
  E('b',body,'Aktor (masuk dari pintu)');r=row();let door=1;Object.keys(A).forEach(n=>btn(r,n,()=>{door=items.children.length%2?1:-1;add(n,door*(W/2-.6),2.7-D)}))}}

// Kamera: azimut ±90°, elevasi 0–90°
const ZMIN=.6,ZMAX=40,DREF=12;
let az=0,el=20,dist=12;
const zoomPct=()=>Math.min(2000,Math.round(dist>=DREF?100*(ZMAX-dist)/(ZMAX-DREF):100*DREF/dist));
function cam(){const a=az*Math.PI/180,e=Math.min(el,89.5)*Math.PI/180,d=dist*(1+(1.6+(W-6)*.9)/DREF)*Math.max(1,1.25/camera.aspect),cz=2-D/2;camera.position.set(d*Math.cos(e)*Math.sin(a),1.4+d*Math.sin(e),cz+d*Math.cos(e)*Math.cos(a));camera.lookAt(0,1.4,cz);kotor=3;camLabel()}
function camLabel(){const z=document.getElementById('zoomLbl');if(z)z.textContent=zoomPct()+'%'}
[['Depan',0,14],['Kiri',-90,20],['Kanan',90,20],['Atas',0,90]].forEach(v=>btn(document.getElementById('cam'),v[0],()=>{az=v[1];el=v[2];cam()}));
[['+',.8],['−',1.25]].forEach(z=>btn(document.getElementById('cam'),z[0],()=>{dist=Math.max(ZMIN,Math.min(ZMAX,dist*z[1]));cam()}));
const zoomLbl=document.createElement('span');zoomLbl.id='zoomLbl';document.getElementById('cam').appendChild(zoomLbl);
const ptrs=new Map();let pinch=0;const jarak=()=>{const v=[...ptrs.values()];return v.length<2?0:Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y)};
const ray=new T.Raycaster(),floor=new T.Plane(new T.Vector3(0,1,0),0),cv=R.domElement;let drag=null;
function cast(e){const r=cv.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:-(e.clientY-r.top)/r.height*2+1},camera)}
cv.onpointerdown=e=>{ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});cv.setPointerCapture(e.pointerId);if(ptrs.size>1){drag=null;pinch=jarak();return}cast(e);
 if(sel&&ring.visible){const pf=ray.ray.intersectPlane(floor,new T.Vector3());if(pf&&!ray.intersectObjects(items.children,true).length){const dx=pf.x-sel.position.x,dz=pf.z-sel.position.z,dd=Math.hypot(dx,dz),rr=radiusObj(sel)+.05;if(dd>rr&&dd<rr+.45){drag={x:e.clientX,y:e.clientY,rot:1,ang:Math.atan2(dz,dx)};return}}}{const hL=ray.intersectObjects(lamps.map(l=>l.g),true)[0];let lh=null;if(hL){let q=hL.object;while(q&&!q.userData.lamp)q=q.parent;lh=q?q.userData.lamp:null}
  if(lh){selL=lh;pick(null);drag={lamp:lh};posArah();kotor=3;return}
  if(selL&&!ray.intersectObjects(items.children,true).length){selL=null;posArah()}}
let o=ray.intersectObjects(items.children,true)[0];
 if(!o){const pq=ray.ray.intersectPlane(floor,new T.Vector3());if(pq){let best=null,bd=1e9;items.children.forEach(g=>{const dd=Math.hypot(g.position.x-pq.x,g.position.z-pq.z)-radiusObj(g);if(dd<.3&&dd<bd){bd=dd;best=g}});if(best)o={object:best}}}drag={x:e.clientX,y:e.clientY};
 if(o){o=o.object;while(o.parent!=items)o=o.parent;tab=2;pick(o);const p=ray.ray.intersectPlane(floor,new T.Vector3());if(p){drag.o=o;drag.off=o.position.clone().sub(p)}}else pick(null)};
cv.onpointermove=e=>{const pp=ptrs.get(e.pointerId);if(pp){pp.x=e.clientX;pp.y=e.clientY}if(ptrs.size>1){const d=jarak();if(pinch>0&&d>0){dist=Math.max(ZMIN,Math.min(ZMAX,dist*pinch/d));cam()}pinch=d;return}if(!drag)return;if(drag.lamp){const L2=drag.lamp,pl=new T.Plane(new T.Vector3(0,0,1),-RZ[L2.rail]),pt=new T.Vector3();cast(e);if(ray.ray.intersectPlane(pl,pt)){L2.x=Math.max(.1-W/2,Math.min(W/2-.1,pt.x));upd(L2);posArah();kotor=3}return}if(drag.rot){cast(e);const pf=ray.ray.intersectPlane(floor,new T.Vector3());if(pf&&sel){const ang=Math.atan2(pf.z-sel.position.z,pf.x-sel.position.x);let dl=ang-drag.ang;if(dl>Math.PI)dl-=2*Math.PI;if(dl<-Math.PI)dl+=2*Math.PI;sel.rotation.y-=dl;drag.ang=ang;kotor=3}return}if(drag.o){cast(e);const p=ray.ray.intersectPlane(floor,new T.Vector3());if(!p)return;p.add(drag.off);drag.o.position.x=Math.max(.1-W/2,Math.min(W/2-.1,p.x));drag.o.position.z=Math.max(2.1-D,Math.min(1.9,p.z));ring.position.set(drag.o.position.x,.02,drag.o.position.z)}
 else{az=Math.max(-90,Math.min(90,az-(e.clientX-drag.x)*.35));el=Math.max(0,Math.min(90,el+(e.clientY-drag.y)*.35));drag.x=e.clientX;drag.y=e.clientY;cam()}};
cv.onpointerup=cv.onpointercancel=e=>{ptrs.delete(e.pointerId);drag=null;pinch=ptrs.size>1?jarak():0};
cv.addEventListener('wheel',e=>{e.preventDefault();dist=Math.max(ZMIN,Math.min(ZMAX,dist*(1+e.deltaY*.0015)));cam()},{passive:false});
new ResizeObserver(()=>{const w=V.clientWidth,h=V.clientHeight;R.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();cam()}).observe(V);

// Adegan awal
addLamp(true);
[[0,-1.8,'#ff3344'],[1,1.8,'#2a66ff'],[2,0,'#aa44ff']].forEach(a=>{L.r=a[0];L.x=a[1];L.c=a[2];addLamp()});
addMic(1,0);
add('Wall foto',0,-1.7);add('Pohon 2 m',-2.5,-.3);add('Lampu taman',2.6,-.4);add('Bangku bambu',-1.3,.2);add('Meja',1.3,0);
add('Bapak',-.3,.4);add('Ibu',.4,.5);pose='Duduk';add('Anak perempuan',-1.3,.25);pose='Berdiri';pick(null);draw();
const snap=()=>JSON.stringify({d:W,dp:D,bd:kain.color.getHex()===0x050505?'hitam':'putih',amb:amb.intensity,lamps:lamps.map(({s,g,lens,cone,...d})=>d),mics:mics.map(m=>({rail:m.rail,x:m.x,rad:m.rad})),items:items.children.map(g=>({n:g.name,x:g.position.x,z:g.position.z,y:g.position.y,r:g.rotation.y,u:g.userData}))});
const buang=o=>o.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}});
function pulih(str){const d=JSON.parse(str);setBackdrop(d.bd||'putih');amb.intensity=d.amb;
 [...lamps].forEach(delLamp);mics.splice(0).forEach(m=>scene.remove(m.g,m.a));items.children.forEach(buang);items.clear();pick(null);ukuran(d.d||8,d.dp||6);const cx=v=>Math.max(.1-W/2,Math.min(W/2-.1,v));
 d.lamps.forEach(a=>{const l=addLamp(a.net);Object.assign(l,a);upd(l)});
 d.mics.forEach(a=>{addMic(a.rail,a.x);const m=mics[mics.length-1];m.rad=a.rad;updM(m)});
 d.items.forEach(a=>{add(a.n,cx(a.x),Math.max(2.1-D,a.z));sel.rotation.y=a.r;sel.position.y=a.y||0;if(A[a.n]){sel.userData={...a.u};rebuild(sel)}});
 pick(null);draw();kotor=3}
ukuran(8);let last=snap();const riwayat=[];
const catat=()=>{const n=snap();if(n!=last){riwayat.push(last);if(riwayat.length>50)riwayat.shift();last=n}simpanOtomatis()};
const simpanOtomatis=()=>{if(sudah)try{localStorage.setItem('yk54auto',snap())}catch(e){}};
addEventListener('pagehide',simpanOtomatis);document.addEventListener('visibilitychange',simpanOtomatis);
['pointerup','click','change','keyup'].forEach(ev=>addEventListener(ev,()=>setTimeout(catat),true));
function undo(){catat();const s=riwayat.pop();if(s){pulih(s);last=snap();simpanOtomatis()}}
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='z'&&e.target.type!='text'){e.preventDefault();undo()}});

const modal=document.getElementById('modal'),kotak=document.getElementById('kotak');
const simpanan=()=>bacaJSON('yk54',{});
const tulis=d=>{try{localStorage.setItem('yk54',JSON.stringify(d));return true}catch(e){return false}};
function buka(hal){modal.hidden=false;kotak.innerHTML='';const back=hal=='menu'?masuk:(diAwal?()=>buka('awal'):()=>buka('menu'));const judul=t=>{const h=E('div',kotak);h.className='pg-hdr';E('h1',h,t);const x=btn(h,'✕',back);x.className='pg-x';return h},b=(t,f)=>{const r=btn(kotak,'',f);r.className='pg-row';E('span',r,t);return r};
 modal.classList.toggle('awal',diAwal);kotak.className='pengaturan';
 if(hal=='awal'){const h=E('div',kotak);h.className='pg-brand';E('small',h,'Simulasi Panggung Teater');E('b',h,"Yakuza'54");
  const u=sudah?b('Lanjutkan panggung',masuk):null,n=b('Buat baru',()=>buka('ukuran'));(u||n).classList.add('pilih');b('Load panggung',()=>buka('load'));b('Pengaturan',()=>buka('set'));b('About',()=>buka('about'));E('small',kotak,'Disclaimer: Simulasi ini dibuat untuk latihan perlampuan di panggung Teater.');E('small',kotak,'Dibuat oleh Seorang Member Mbok Pon, 2026')}
 if(hal=='panduan'){judul('Ikuti panduan?');E('p',kotak,'Panduan akan muncul di atas panggung. Setiap langkah menyorot tombol yang harus ditekan dan lanjut otomatis setelah dikerjakan. Anda bisa melewatinya kapan saja.');b('Ikuti panduan',()=>{panduAktif=true;buka('ukuran')});b('Skip',()=>buka('ukuran'))}
 if(hal=='ukuran'){judul('Pilih ukuran panggung');[4,8,12].forEach(n=>b('6 × '+n+' m',()=>{if(ubahUkuran){ubahPanggung(n);masuk();return}const d=JSON.parse(snap());d.d=n==4?6:n;d.dp=n==4?4:6;d.lamps=d.lamps.filter(l=>l.net);d.mics=[];d.items=[];pulih(JSON.stringify(d));masuk()}))}
 if(hal=='menu'){judul('Menu');b('Panggung baru',()=>buka('ukuran'));b('Ubah ukuran panggung',()=>{ubahUkuran=true;buka('ukuran')});b('Simpan panggung',()=>buka('simpan'));b('Load panggung',()=>buka('load'));b('Pengaturan',()=>buka('set'));b('About',()=>buka('about'))}
 if(hal=='simpan'){judul('Simpan panggung');const i=E('input',kotak);i.type='text';i.placeholder='Nama adegan';const info=E('div',kotak);b('Simpan',()=>{const d=simpanan(),n=i.value.trim()||'Adegan '+(Object.keys(d).length+1);d[n]=snap();info.textContent=tulis(d)?'Tersimpan: '+n:'Gagal menyimpan. Browser ini menolak penyimpanan.'})}
 if(hal=='load'){judul('Load panggung');const d=simpanan();if(!Object.keys(d).length)E('div',kotak,'Belum ada simpanan. Simpan panggung dulu dari menu.');
  Object.keys(d).forEach(n=>{const r=E('div',kotak);r.className='pg-card';E('span',r,n);btn(r,'Muat',()=>{pulih(d[n]);masuk()});btn(r,'Hapus',()=>{delete d[n];tulis(d);buka('load')})})}
 if(hal=='set'){const hdr=E('div',kotak);hdr.className='pg-hdr';E('h1',hdr,'PENGATURAN');const xb=btn(hdr,'✕',()=>buka(diAwal?'awal':'menu'));xb.className='pg-x';
 if(pesanData){E('p',kotak,pesanData);pesanData=''}
 const aksi=E('div',kotak);aksi.className='pg-aksi';btn(aksi,'⤓ Ekspor Data',ekspor);btn(aksi,'⤒ Impor Data',impor);
 const opt=(lbl,val,on,fn)=>{const r=E('button',kotak);r.className='pg-row';E('span',r,lbl);const e=E('em',r,val);if(on)e.className='on';r.onclick=fn};
 const spr=scene.children.filter(o=>o.isSprite);const labelOn=spr.length?spr[0].visible:false;
 opt('Warna Backdrop',kain.color.getHex()===0x050505?'Hitam':'Putih',kain.color.getHex()!==0x050505,()=>{setBackdrop(kain.color.getHex()===0x050505?'putih':'hitam');buka('set')});
 opt('Kualitas Render',hd?'Tinggi (Bayangan)':'Hemat',hd,()=>{hd=!hd;R.setPixelRatio(Math.min(devicePixelRatio,hd?1.5:1.25));R.setSize(V.clientWidth,V.clientHeight);lamps.forEach(upd);buka('set')});
 opt('Siluet Penonton',penonton.visible?'Tampil':'Sembunyi',penonton.visible,()=>{penonton.visible=!penonton.visible;buka('set')});
 opt('Kerucut Sorot Lampu',beams?'Tampil':'Sembunyi',beams,()=>{beams=!beams;lamps.forEach(upd);draw();buka('set')});
 opt('Area Tangkap Mic',showMic?'Tampil':'Sembunyi',showMic,()=>{showMic=!showMic;mics.forEach(updM);draw();buka('set')});
 opt('Label Rigging 1–3',labelOn?'Tampil':'Sembunyi',labelOn,()=>{spr.forEach(q=>q.visible=!q.visible);buka('set')})}
 if(hal=='about'){judul('About');E('p',kotak,document.getElementById('tentang').content.textContent);
  const d=E('div',kotak);d.className='tautan';const a=(g,t,h)=>{const x=E('a',d),m=E('img',x);m.src=g;m.alt='';E('span',x,'| '+t);x.href=h;if(h.startsWith('mailto:')){x.removeAttribute('target')}else{x.target='_blank';x.rel='noopener'}};
  a('aset/tiktok.png',"TikTok Teater Yakuza'54",'https://www.tiktok.com/@teater_yakuza54?lang=en');
  a('aset/instagram.png',"Instagram Teater Yakuza'54",'https://www.instagram.com/teater_yakuza54/');
  a('aset/email.png','Kasih Feedback mu','mailto:budiipertiwik@gmail.com?subject='+encodeURIComponent("Feedback Simulasi Panggung Yakuza'54")+'&body='+encodeURIComponent('Halo, saya mau memberi feedback:\n\n'))}
 if(!diAwal)b('Tutup',masuk);else if(hal!='awal')b('Kembali',()=>buka('awal'))}
let diAwal=true,sudah=false;
let pesanData='',ubahUkuran=false,selL=null,arahEl=null;
// Ubah ukuran panggung di dalam game: benda, aktor, lampu, dan mic tetap, yang di luar area digeser masuk
function ubahPanggung(n){const W2=n==4?6:n,D2=n==4?4:6;ukuran(W2,D2);
 const cx=v=>Math.max(.1-W2/2,Math.min(W2/2-.1,v)),cz=v=>Math.max(2.1-D2,Math.min(1.9,v));
 items.children.forEach(g=>{g.position.x=cx(g.position.x);g.position.z=cz(g.position.z)});
 lamps.forEach(l=>{l.x=cx(l.x);upd(l)});mics.forEach(m=>{m.x=cx(m.x);updM(m)});
 kotor=3}
function ekspor(){const d={v:2,yk54:simpanan(),tpl:tplSimpan(),auto:localStorage.getItem('yk54auto')};const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'}));a.download='yakuza54-data.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
function impor(){const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=()=>{const file=f.files[0];if(!file)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);const s=simpanan();let n=0;Object.entries(d.yk54||{}).forEach(([nm,v])=>{let k=nm,i=2;while(s[k])k=nm+' ('+(i++)+')';s[k]=v;n++});tulis(s);const t=tplSimpan();Object.assign(t,d.tpl||{});tplTulis(t);pesanData=n+' simpanan berhasil diimpor. Simpanan yang sudah ada tidak diubah.'}catch(e){pesanData='File tidak valid.'}buka('set')};r.readAsText(file)};f.click()}
function masuk(){modal.hidden=true;diAwal=false;sudah=true;kotor=3;ubahUkuran=false;simpanOtomatis();if(panduAktif){panduAktif=false;mulaiPandu()}}
// Panduan di dalam panggung
let panduAktif=false,panduStep=-1,panduTimer=null;
const cariTombol=(teks,dalam)=>[...document.querySelectorAll(dalam+' button')].find(x=>x.textContent.trim()==teks)||null;
const PANDU=[
 {j:'Panggung siap',t:()=>'Ukuran panggung '+W+' × '+D+' m sudah dipilih. Kita susun lampu, mic, dan aktor langkah demi langkah.'},
 {j:'Pindah lampu netral',t:()=>'Lampu netral ada di Rigging 2. Di kartu lampu netral, tekan "Rigging 1" agar lampu pindah ke baris depan.',sorot:()=>cariTombol('Rigging 1','#body'),ok:()=>lamps.some(l=>l.net&&l.rail==0)},
 {j:'Tambah lampu RGB',t:()=>'Tekan "+ RGB Rigging 1" untuk menambah lampu warna di baris depan.',sorot:()=>cariTombol('+ RGB Rigging 1','#body'),ok:()=>lamps.some(l=>!l.net&&l.rail==0)},
 {j:'Atur lampu',t:()=>'Geser "Lumens" atau "Suhu (K)" pada kartu lampu, lalu pastikan tombol Nyala aktif. Tekan Lanjut jika sudah.'},
 {j:'Pasang mic',t:()=>'Buka tab Mic, lalu tekan "+ Gantung mic" untuk melihat area tangkap dialog.',sorot:()=>cariTombol('Mic','#tabs'),ok:()=>mics.length>0},
 {j:'Tambah properti',t:()=>'Buka tab "Properti & aktor", lalu tekan salah satu properti untuk ditaruh di panggung. Ketuk benda lalu seret untuk memindahkannya.',sorot:()=>cariTombol('Properti & aktor','#tabs'),ok:()=>items.children.some(g=>!A[g.name])},
 {j:'Masukkan aktor',t:()=>'Di bagian "Aktor (masuk dari pintu)", tekan satu aktor. Aktor akan muncul dari pintu.',ok:()=>items.children.some(g=>A[g.name])},
 {j:'Lihat dari sudut lain',t:()=>'Tekan "Kiri" atau "Atas" untuk melihat panggung dari sudut berbeda, lalu "Depan" untuk kembali.',sorot:()=>cariTombol('Kiri','#cam')},
 {j:'Selesai',t:()=>'Panggung sudah siap. Undo membatalkan langkah terakhir, dan adegan tersimpan otomatis. Panduan bisa dibuka lagi dari Menu.',selesai:true}
];
function panduSorot(){document.querySelectorAll('.sorot-pandu').forEach(e=>e.classList.remove('sorot-pandu'));const f=PANDU[panduStep]&&PANDU[panduStep].sorot;const e=f&&f();if(e)e.classList.add('sorot-pandu')}
function panduTampil(){let c=document.getElementById('pandu');if(!c){c=document.createElement('div');c.id='pandu';document.body.appendChild(c)}
 const s=PANDU[panduStep];c.innerHTML='';
 E('small',c,'Panduan · langkah '+(panduStep+1)+' dari '+PANDU.length);E('b',c,s.j);E('p',c,s.t());
 const r=document.createElement('div');r.className='row';c.appendChild(r);
 if(s.selesai)btn(r,'Selesai',panduTutup);else{btn(r,'Lanjut',panduMaju);btn(r,'Lewati langkah',panduMaju)}
 btn(r,'Tutup panduan',panduTutup);panduSorot()}
function panduMaju(){panduStep++;if(panduStep>=PANDU.length)return panduTutup();panduTampil()}
function panduTutup(){clearInterval(panduTimer);panduTimer=null;panduStep=-1;document.getElementById('pandu')?.remove();document.querySelectorAll('.sorot-pandu').forEach(e=>e.classList.remove('sorot-pandu'))}
function mulaiPandu(){panduTutup();panduStep=0;panduTampil();panduTimer=setInterval(()=>{const s=PANDU[panduStep];if(!s)return;if(s.ok&&s.ok()){panduMaju();return}panduSorot()},300)}
const bar=document.getElementById('cam');
bar.prepend(btn(bar,'⏏ Keluar',tanyaSimpan),btn(bar,'☰ Menu',()=>buka('menu')),btn(bar,'↶ Undo',undo),btn(bar,'Layar penuh',()=>document.body.classList.toggle('penuh')));
['pointerdown','pointermove','pointerup','click','input','keydown','wheel'].forEach(ev=>addEventListener(ev,()=>kotor=3,true));
try{const o=localStorage.getItem('yk54auto');if(o){pulih(o);last=snap();sudah=true}}catch(e){}
if(sesiLama&&sudah)masuk();else buka('awal');
(function loop(){requestAnimationFrame(loop);if(rigAktif.size)stepRig();if(kotor>0){kotor--;R.render(scene,camera)}})();

// Tombol naik/turun satu kolom di samping benda yang dipilih (lingkaran emas)
let naikEl=null,naikTimer=null;
function langkahNaik(d){if(!sel)return;sel.position.y=Math.max(0,Math.min(2,+(sel.position.y+d*.05).toFixed(2)));kotor=3}
function buatNaik(){naikEl=document.createElement('div');naikEl.id='naik';
 const mk=(t,d,nama)=>{const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-label',nama);
  const henti=()=>{clearInterval(naikTimer);naikTimer=null;simpanOtomatis()};
  b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();langkahNaik(d);clearInterval(naikTimer);naikTimer=setInterval(()=>langkahNaik(d),90)};
  b.onpointerup=henti;b.onpointerleave=henti;b.onpointercancel=henti;return b};
 naikEl.appendChild(mk('▲',1,'Naikkan'));naikEl.appendChild(mk('▼',-1,'Turunkan'));
 document.getElementById('view').appendChild(naikEl)}
function posNaik(){if(!naikEl)buatNaik();if(!sel){naikEl.style.display='none';return}
 const v=new T.Vector3(sel.position.x+radiusObj(sel)+.3,sel.position.y+.5,sel.position.z).project(camera);
 const r=cv.getBoundingClientRect(),vr=document.getElementById('view').getBoundingClientRect();
 naikEl.style.display='flex';naikEl.style.left=((v.x+1)/2*r.width+(r.left-vr.left))+'px';naikEl.style.top=((-v.y+1)/2*r.height+(r.top-vr.top))+'px'}
(function naikLoop(){posNaik();requestAnimationFrame(naikLoop)})();

// Popup konfirmasi saat keluar dari panggung
function tanyaSimpan(){if(document.getElementById('tanya'))return;
 const t=document.createElement('div');t.id='tanya';
 t.innerHTML='<div class="tanya-kotak"><p class="tanya-judul">Simpan setup Panggung ?</p><div class="tanya-row"><button type="button" data-y>Ya</button><button type="button" data-t>Tidak</button></div></div>';
 document.body.appendChild(t);
 const keluar=()=>{t.remove();diAwal=true;buka('awal')};
 t.querySelector('[data-y]').onclick=()=>{const d=simpanan();d['Adegan '+(Object.keys(d).length+1)]=snap();tulis(d);keluar()};
 t.querySelector('[data-t]').onclick=keluar}

// Pilih lampu lalu geser: tombol arah U (utara/belakang), S (selatan/depan), T (timur/kanan), B (barat/kiri)
function langkahArah(d){if(!selL)return;const L2=selL;
 if(d=='U')L2.rail=Math.min(2,L2.rail+1);
 if(d=='S')L2.rail=Math.max(0,L2.rail-1);
 if(d=='T')L2.x=Math.max(.1-W/2,Math.min(W/2-.1,L2.x+.25));
 if(d=='B')L2.x=Math.max(.1-W/2,Math.min(W/2-.1,L2.x-.25));
 upd(L2);posArah();simpanOtomatis();kotor=3}
function buatArah(){arahEl=document.createElement('div');arahEl.id='arah';
 const kisi=[['',''],['U','▲ Atas: rel belakang'],['',''],['B','◄ Kiri'],['',''],['T','► Kanan'],['',''],['S','▼ Bawah: rel depan'],['','']];
 kisi.forEach(([t,nm])=>{const b=document.createElement('button');b.textContent={U:'▲',S:'▼',T:'►',B:'◄'}[t]||'';b.setAttribute('aria-label',nm);b.title=nm;if(!t){b.disabled=true;b.style.visibility='hidden'}
  b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(t)langkahArah(t)};arahEl.appendChild(b)});
 V.appendChild(arahEl)}
function posArah(){if(!arahEl)buatArah();if(!selL){arahEl.style.display='none';return}
 const v=new T.Vector3(selL.x,RY-.18,RZ[selL.rail]).project(camera);const r=cv.getBoundingClientRect(),vr=V.getBoundingClientRect();
 arahEl.style.display='grid';arahEl.style.left=((v.x+1)/2*r.width+(r.left-vr.left)+64)+'px';arahEl.style.top=((-v.y+1)/2*r.height+(r.top-vr.top))+'px'}
(function arahLoop(){posArah();requestAnimationFrame(arahLoop)})();

// Bilah atas gaya baru: grup ikon kiri, sudut kamera di tengah, zoom dan layar penuh di kanan
(function camUI(){const cam=document.getElementById('cam');const bt=[...cam.querySelectorAll('button')];
 const f=t=>bt.find(b=>b.textContent.trim()===t)||bt.find(b=>b.textContent.includes(t));
 const put=(b,ic,lbl)=>{if(!b)return null;b.innerHTML=ic+(lbl?'<span>'+lbl+'</span>':'');b.setAttribute('aria-label',lbl||'');b.title=lbl||'';return b};
 const zl=document.getElementById('zoomLbl');cam.innerHTML='';
 const g1=document.createElement('div');g1.className='tb-grp';
 const g2=document.createElement('div');g2.className='tb-grp tb-seg';
 const g3=document.createElement('div');g3.className='tb-grp';
 [put(f('Keluar'),IK.keluar,''),put(f('Menu'),IK.menu,''),put(f('Undo'),IK.undo,'')].forEach(b=>b&&g1.appendChild(b));
 ['Depan','Kiri','Kanan','Atas'].forEach(t=>{const b=f(t);if(b)g2.appendChild(b)});
 [put(f('−'),IK.minus,''),zl,put(f('+'),IK.plus,''),put(f('Layar penuh'),IK.full,'')].forEach(b=>b&&g3.appendChild(b));
 cam.append(g1,g2,g3);
})();
