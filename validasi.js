// Validasi data: semua data dari localStorage dan file impor diperiksa dan dibersihkan
// sebelum diterapkan ke panggung. Field yang tidak dikenal dibuang.
const VALIDASI={maksBytes:2*1024*1024,maksAdegan:60,maksTemplate:30,maksLampu:24,maksMic:12,maksBenda:60,maksNama:40};
const vNum=(v,a,b,d)=>typeof v==='number'&&isFinite(v)?Math.min(b,Math.max(a,v)):d;
const vHex=v=>typeof v==='string'&&/^#[0-9a-fA-F]{6}$/.test(v)?v:'#ffffff';
const vNama=v=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,VALIDASI.maksNama):'';
const vKunciAman=n=>typeof n==='string'&&n.length>0&&n!=='__proto__'&&n!=='constructor'&&n!=='prototype';
const vRail=r=>[0,1,2].includes(r)?r:1;
const vPose=['Berdiri','Bungkuk','Duduk','Duduk sila','Duduk simpuh','Duduk ngopi','Tiduran'];
function vLampu(l,W2){if(!l||typeof l!=='object')return null;
 return{net:l.net===true,rail:vRail(l.rail),x:vNum(l.x,-W2/2,W2/2,0),k:vNum(l.k,2500,6500,5600),color:vHex(l.color),lm:vNum(l.lm,0,3000,800),beam:vNum(l.beam,10,60,42),tilt:vNum(l.tilt,-2,2,0),on:l.on!==false}}
function vMic(m,W2){if(!m||typeof m!=='object')return null;
 return{rail:vRail(m.rail),x:vNum(m.x,-W2/2,W2/2,0),rad:vNum(m.rad,.4,1.5,.8)}}
const punyaSendiri=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function vBenda(b,W2,D2){if(!b||typeof b!=='object'||typeof b.n!=='string'||!(punyaSendiri(P,b.n)||punyaSendiri(A,b.n)))return null;
 const u=b.u&&typeof b.u==='object'?b.u:{};
 return{n:b.n,x:vNum(b.x,-W2/2,W2/2,0),z:vNum(b.z,2.1-D2,1.9,0),y:vNum(b.y,0,2,0),r:vNum(b.r,-1000,1000,0),
  u:{pose:vPose.includes(u.pose)?u.pose:'Berdiri',kiri:vNum(u.kiri,-90,90,0),kanan:vNum(u.kanan,-90,90,0),dkiri:vNum(u.dkiri,-90,90,0),dkanan:vNum(u.dkanan,-90,90,0),toleh:vNum(u.toleh,-60,60,0),tunduk:vNum(u.tunduk,-60,60,0)}}}
// Satu adegan (hasil snap())
function vAdegan(raw){if(!raw||typeof raw!=='object'||Array.isArray(raw))throw new Error('Format adegan tidak dikenali.');
 const d=[6,8,12].includes(raw.d)?raw.d:8,dp=raw.dp===4?4:6;
 const arr=(x,n)=>(Array.isArray(x)?x:[]).slice(0,n);
 return{d,dp,bd:raw.bd==='hitam'?'hitam':'putih',amb:vNum(raw.amb,0,1,.5),
  lamps:arr(raw.lamps,VALIDASI.maksLampu).map(l=>vLampu(l,d)).filter(Boolean),
  mics:arr(raw.mics,VALIDASI.maksMic).map(m=>vMic(m,d)).filter(Boolean),
  items:arr(raw.items,VALIDASI.maksBenda).map(b=>vBenda(b,d,dp)).filter(Boolean)}}
// Satu template lampu (hasil tplDari())
function vTemplate(raw){if(!raw||typeof raw!=='object')throw new Error('Template tidak dikenali.');
 return{amb:vNum(raw.amb,0,1,.5),lamps:(Array.isArray(raw.lamps)?raw.lamps:[]).slice(0,VALIDASI.maksLampu).map(l=>l&&typeof l==='object'?{net:l.net===true,rail:vRail(l.rail),xf:vNum(l.xf,-1,1,0),color:vHex(l.color),k:vNum(l.k,2500,6500,5600),lm:vNum(l.lm,0,3000,800),beam:vNum(l.beam,10,60,42)}:null).filter(Boolean)}}
// Teks JSON dari localStorage atau file: batas ukuran, lalu parse dan bersihkan
function vTeksAdegan(teks){if(typeof teks!=='string'||teks.length>VALIDASI.maksBytes)throw new Error('Data terlalu besar atau kosong.');
 return vAdegan(JSON.parse(teks))}
// Toast kecil untuk pesan error/info
function tosta(msg){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}
 t.textContent=msg;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2800)}
