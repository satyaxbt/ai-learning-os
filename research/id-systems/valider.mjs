import {schema} from '../../src/workflows/schema.ts';
import {prompts,fill} from '../../src/workflows/instructions.ts';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const read = path => JSON.parse(fs.readFileSync(new URL(path,import.meta.url),'utf8'));
const audit=read('./audit.json'),pr=read('./production.json'),all=new Set();
const tools=read('../id/tools.json');
assert.equal(pr.length,13);assert.equal(audit.length,13);
for(const item of pr){
 const root='content/indonesia/systems/'+item.id+'/';
 const g=schema.parse(JSON.parse(fs.readFileSync(root+'guide.json')));
 assert(audit.find(x=>x.id===g.id));
 assert.equal(g.id,item.id);assert(!/\b(lo|gue)\b/i.test(JSON.stringify(g)),g.slug);
 for(const file of item.resources)assert(fs.statSync(root+'files/'+file).isFile(),file);
 assert(item.resources.length>=2&&item.resources.length<=6);
 for(const row of item.rows)assert.equal(row.length,item.columns.length);
 for(const tool of [...g.requiredTools,...g.optionalTools])assert(tools.find(x=>x.name===tool),tool);
 g.steps.slice(1).forEach((s,i)=>assert.equal(s.input,g.steps[i].output));
 const v=new Set();for(const s of [...g.steps,...(g.shots||[])])for(const m of s.prompt.matchAll(/\{\{(\w+)\}\}/g))v.add(m[1]);
 assert.deepEqual(v,new Set(Object.keys(g.variables)));
 for(const p of prompts(g)){const rendered=fill(p.text,g.variables);assert(!all.has(rendered)&&!rendered.includes('{{'),g.slug);all.add(rendered)}
 console.log(g.id,'Lulus',g.steps.length,'langkah',item.resources.length,'berkas pilihan');
}
console.log('Prompt unik',all.size);
