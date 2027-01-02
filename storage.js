// Penyimpanan browser (localStorage) dan template lampu.
// Kunci: yk54 (simpanan), yk54tpl (template), yk54auto (autosave), yk54:sesi (sesi tab).
const TPL_BAWAAN={
 Siang:{amb:.55,lamps:[{net:true,rail:0,xf:0,color:'#ffffff',k:6000,lm:1000,beam:45},{net:true,rail:1,xf:0,color:'#ffffff',k:5600,lm:900,beam:45},{net:false,rail:2,xf:-.3,color:'#ffd27a',k:5000,lm:700,beam:30}]},
 Malam:{amb:.1,lamps:[{net:true,rail:1,xf:0,color:'#ffffff',k:2900,lm:250,beam:40},{net:false,rail:0,xf:.3,color:'#2a66ff',k:5000,lm:500,beam:28},{net:false,rail:2,xf:-.3,color:'#6a3bd6',k:5000,lm:450,beam:28}]}
};
const bacaJSON=(k,f)=>{const v=localStorage.getItem(k);if(v==null)return f;try{return JSON.parse(v)||f}catch(e){try{localStorage.setItem('yk54:cadangan:'+k+':'+Date.now(),v)}catch(_){}return f}};
const TPLKEY='yk54tpl';
const tplSimpan=()=>bacaJSON(TPLKEY,{});
const tplTulis=d=>{try{localStorage.setItem(TPLKEY,JSON.stringify(d));return true}catch(e){return false}};
const simpanan=()=>bacaJSON('yk54',{});
const tulis=d=>{try{localStorage.setItem('yk54',JSON.stringify(d));return true}catch(e){return false}};
