// QA only. Feed declared fixtures to a fresh script. Never use fixture timings as measurements.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
const dir=process.argv[2];
if(/(?:ukur|tim)\.mjs$/.test(process.argv[1])){
 let n=0;
 globalThis.fetch=async(url,cfg)=>{
 assert(url.startsWith('http://127.0.0.1:11434/api/'));
 const models=['qwen2.5:0.5b','qwen2.5:1.5b'];
 if(url.endsWith('tags'))return Response.json({models:models.map(name=>({name}))});
 const j=JSON.parse(cfg.body);
 assert(models.includes(j.model));assert.equal(j.stream,false);assert.ok(j.prompt);
 if(n>0&&process.argv[1].endsWith('tim.mjs'))assert.match(j.prompt,/UJI-KONTRAK/);
 return Response.json({done:true,response:'UJI-KONTRAK '+(++n),done_reason:'stop',load_duration:120000000,eval_count:16,eval_duration:2000000000});
 };
}else if(dir){
 const host=pathToFileURL(process.argv[1]).href;
 const run=(id,...args)=>execFileSync(process.execPath,['--import',host,...args],{cwd:dir+'/'+id,encoding:'utf8'});
 for(const model of ['qwen2.5:0.5b','qwen2.5:1.5b']){
 const s=run(31,'ukur.mjs',model);
 const file=s.match(/uji-.*\.json/)[0];
 const j=JSON.parse(fs.readFileSync(dir+'/31/'+file,'utf8'));
 assert.equal(j.hasil.length,3);assert.equal(j.model,model);
 assert.equal(j.hasil[0].muat_ms,120);assert.equal(j.hasil[0].token_per_detik,8);
 assert.equal(j.median,j.hasil.map(r=>r.detik).sort((a,b)=>a-b)[1]);
 }
 const log=run(43,'tim.mjs','ide-carousel.json','--model','qwen2.5:1.5b');
 const folder=log.match(/redaksi-\d+/)[0];
 assert.equal(fs.readdirSync(dir+'/43/'+folder).filter(x=>x.endsWith('-jawaban.txt')).length,6);
 console.log('QA | Fixture 2 x 3 dan 6 peran lulus. Bukan hasil inferensi.');
}
