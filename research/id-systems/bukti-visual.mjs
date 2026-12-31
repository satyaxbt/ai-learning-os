import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {chromium} from '@playwright/test';
import sharp from 'sharp';
const path=id=>'content/indonesia/systems/'+id+'/';
const b=await chromium.launch({channel:'chrome'});
const p=await b.newPage({viewport:{width:1280,height:720}});
const buka=id=>p.goto(pathToFileURL(path(id)+'files/index.html').href);
const tangkap=async(id,body,css='')=>{
await p.setContent('<html lang="id"><meta charset=utf-8><style>*{box-sizing:border-box}body{background:#142b28;color:white;margin:0;padding:54px; font:24px Arial}small{font:700 17px Consolas;letter-spacing:2px}h1{font:600 58px/1.1 Arial;letter-spacing:-2px;margin:18px 0 32px}img{display:block}.row{display:flex;gap:24px}'+css+'</style>'+body+'</html>');
await p.evaluate(async()=>{await Promise.all([...document.images].map(i=>i.decode()))});
await sharp(await p.screenshot()).webp({quality:94}).toFile(path(id)+'preview.webp')};
const d=(file)=>'data:image/png;base64,'+fs.readFileSync(file).toString('base64');
try{
await buka(45);
for(const [file,line] of [['warna-gang',false],['garis-gang',true]]){
const data=await p.evaluate(line=>{
 const svg=document.querySelector('svg').cloneNode(true);
 svg.setAttribute('width','760');svg.setAttribute('height','650');
 if(line){for(const name of ['#pantul','#hujan','#sorot','defs'])svg.querySelector(name)?.remove();
 for(const e of svg.querySelectorAll('path,rect,circle,ellipse')){
 if(e.getAttribute('fill')!=='none')e.setAttribute('fill','#fffcf1');
 e.setAttribute('stroke','#322c3e');e.setAttribute('stroke-width','2');
 }
 }
 return new XMLSerializer().serializeToString(svg);
},line);
await sharp(Buffer.from(data)).png().toFile(path(45)+'files/'+file+'.png');
}
await tangkap(45,'<small>KRITA  /  INPUT LIVE PAINTING</small><h1>Gerobak selepas hujan</h1><div class="row">'+['garis-gang','warna-gang'].map((name,i)=>'<div><img height="438" src="'+d(path(45)+'files/'+name+'.png')+'"><p>'+['01  Sketsa garis','02  Acuan warna manual'][i]+'</p></div>').join('')+'</div>','body{background:#101f34;color:#fff3d2}.row{gap:40px;justify-content:center}h1{font-weight:400;font-family:Georgia}p{margin:15px 0}');
await buka(23);
const c=()=>p.evaluate(()=>document.querySelector('canvas').toDataURL());
const A=await c();await p.click('#isi');const B=await c();
await tangkap(23,'<div><small>SKILL / POSTER KOPI</small><h1>Satu skill.<br>Dua promo.</h1><p>Nama menu<br>Harga<br>Waktu promo</p><b>1080 × 1350</b></div><img width="400" src="'+A+'"><img width="400" src="'+B+'">','body{display:flex;align-items:center;height:100vh;gap:22px;background:#2a1e1b;color:#ffedce}body div{width:334px}p{line-height:1.6}b{color:#f77d58}');
await buka(33);
const slides=await p.evaluate(()=>[...document.querySelectorAll('canvas')].map(x=>x.toDataURL()));
await tangkap(33,'<div><small>SERI  /  07 KARTU</small><h1>Catatan<br>studio.</h1></div>'+slides.map(x=>'<img width="233" height="291" src="'+x+'">').join(''),'body{display:grid;grid-template-columns:repeat(4,233px);gap:16px;background:#dad8d3;color:#1c2546;justify-content:center;align-content:center;height:100vh;padding:0}body div{padding:20px 0;align-self:center}');
await buka(46);
const hasil=[];
for(const [x,k,m] of [[0,0,0],[-16,97,10],[13,10,92]]){
 for(const [id,v] of [['kepalaX',x],['kedip',k],['buka',m]])await p.locator('#'+id).fill(String(v));
 hasil.push(await p.evaluate(()=>new XMLSerializer().serializeToString(document.querySelector('svg'))))
}
await tangkap(46,'<small>MEDIAPIPE  /  POSE ACUAN MANUAL</small><h1>Robot panggung</h1><div class="row">'+hasil.map((v,i)=>'<div>'+v+'<p>'+['01  Netral','02  Kedip','03  Vokal A'][i]+'</p></div>').join('')+'</div>','body{background:#32204b;color:#fce6fa}.row>div{flex:1;text-align:center}svg{width:353px}');
await buka(24);
const j=JSON.parse(fs.readFileSync(path(24)+'files/contoh-temuan.json'));
await tangkap(24,'<small>JSON FEED   /   LOG PENGAMATAN 31 DESEMBER 2026</small><h1>Dua artikel lama masuk indeks.</h1><div class=row><div><b>2 → 0</b><p>URL baru dari dua pemeriksaan</p></div><section>'+j.sumber.map(x=>'<article><small>'+x.kode+' &nbsp; / &nbsp; '+x.terbit.slice(0,10)+'</small><p>'+x.judul+'</p></article>').join('')+'</section></div><footer>www.jsonfeed.org/feed.json &nbsp; · &nbsp; Tanpa permintaan X</footer>','body{background:#efe8d7;color:#202f2d}h1{font:58px Georgia}.row>div{background:#1b443c;color:#ffeece;padding:36px;width:44%}b{font-size:108px}section{flex:1}article{border-top:2px solid #224438;padding:23px}article p{font:34px Georgia;margin:15px 0}footer{border-top:2px solid #274b41;margin-top:42px;padding-top:30px}');
}finally{await b.close()}