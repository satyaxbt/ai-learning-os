import {readFileSync,writeFileSync} from 'node:fs';
const model=process.argv[2];
if(!["qwen2.5:0.5b","qwen2.5:1.5b"].includes(model))throw Error("Pilih qwen2.5:0.5b atau qwen2.5:1.5b.");
const prompt=readFileSync("tugas.txt","utf8").trim();
if(!prompt||prompt.length>500)throw Error("Sediakan 1–500 karakter di tugas.txt");
const hasil=[],tujuan='uji-'+model.split(':')[1]+'-'+Date.now()+'.json';
const base='http://127.0.0.1:11434/api/';
const opsi={redirect:'error'};
try{
 const daftar=await fetch(base+'tags',{...opsi,signal:AbortSignal.timeout(5000)});
 if(!daftar.ok)throw Error('Periksa layanan Ollama.');
 if(!(await daftar.json()).models.some(m=>m.name===model))throw Error('Model belum tersedia. Jalankan ollama pull '+model);
 for(let i=0;i<3;i++){
 const awal=performance.now();
 const r=await fetch(base+'generate',{...opsi,method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model,prompt,stream:false,keep_alive:0,options:{temperature:0,num_predict:80,num_ctx:1024}}),signal:AbortSignal.timeout(180000)});
 if(!r.ok)throw Error("Layanan lokal merespons "+r.status+". Periksa ollama list dan sisa RAM.");
 const j=await r.json();
 if(!j.done||!j.response?.trim())throw Error('Respons belum lengkap. Ulangi setelah memeriksa model.');
 const row={ulangan:i+1,detik:+((performance.now()-awal)/1000).toFixed(3),teks:j.response.trim(),alasan:j.done_reason,
 muat_ms:Number.isFinite(j.load_duration)?Math.round(j.load_duration/1e6):null,
 token_per_detik:Number.isFinite(j.eval_count)&&j.eval_duration>0?+(j.eval_count*1e9/j.eval_duration).toFixed(2):null};
 hasil.push(row);console.log(row);
 }
 const median=hasil.map(r=>r.detik).sort((a,b)=>a-b)[1];
 writeFileSync(tujuan,JSON.stringify({model,prompt,hasil,median},null,2),{flag:'wx'});
 console.log(tujuan+' · median '+median+' detik');
}catch(e){
 console.error(e.message==='fetch failed'?'Buka Ollama atau jalankan ollama serve di terminal lain.':e.message);
 process.exitCode=1;
}
