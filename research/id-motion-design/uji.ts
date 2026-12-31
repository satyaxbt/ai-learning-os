import {schema} from "../../src/workflows/schema";
import {readFileSync,existsSync,statSync,writeFileSync} from "node:fs";
import {strict as assert} from "node:assert";
import {execFileSync} from "node:child_process";
import {join} from "node:path";
const base="research/id-motion-design";
const json=(path:string)=>JSON.parse(readFileSync(path,"utf8"));
const prods=json(join(base,"production.json")), audits=json(join(base,"audit.json"));
const marks=new Set<string>(),ids=[36,38,40,64,65,66,67,68],proof=[];
assert.deepEqual(prods.map((v:{id:number})=>v.id),ids);assert.deepEqual(audits.map((v:{id:number})=>v.id),ids);
for(const [i,id] of ids.entries()){
 const dir="content/indonesia/"+(id===38?"systems":"motion")+"/"+id,files=join(dir,"files");
 const g=schema.parse(json(join(dir,"guide.json")));
 const prod=prods[i];
 assert.equal(g.id,id);
 assert.equal(prod.kind,"motion");
 assert(prod.columns.length>=2&&prod.columns.length<=4);
 assert(prod.rows.length>=3&&prod.rows.every((r:string[])=>r.length===prod.columns.length));
 assert(prod.resources.length>=2&&prod.resources.length<=6);
 for(const name of prod.resources)assert(statSync(join(files,name)).isFile(),name);
 assert(existsSync(join(dir,"preview.webp")));
 assert.equal(g.category,"video");assert(g.shots?.length);
 const vars=new Set<string>();
 g.steps.slice(1).forEach((s,j)=>assert.equal(s.input,g.steps[j].output));
 for(const s of [...g.steps,...g.shots]){
  const p=s.prompt;assert(p.includes("{{"),p);
  for(const x of p.matchAll(/{{(\w+)}}/g))vars.add(x[1])
  const out=p.replace(/{{(\w+)}}/g,(_,k)=>g.variables[k])
  assert(!marks.has(out),out);marks.add(out);assert(!out.includes("undefined"))
 }
 assert.deepEqual(vars,new Set(Object.keys(g.variables)));
 for(const x of g.sources)assert(x.url.startsWith("https://"));
 const src=readFileSync(join(files,"timeline.csv"),"utf8").trim().split(/\r?\n/).slice(1);
 const [video,audio]=JSON.parse(execFileSync("ffprobe",["-v","error","-of","json","-show_entries","stream=codec_name,width,height,nb_frames,duration,avg_frame_rate",join(dir,"preview.mp4")],{encoding:"utf8"})).streams
 assert(video.codec_name==="h264"&&audio.codec_name==="aac"&&video.width===1280&&video.height===720);
 let start=id===67?1:0
 for(const row of src){const cols=row.split(",").slice(0,3).map(s=>Number(s.replaceAll('"','')));assert.equal(cols[0],start);start=cols[1]}
 assert.equal(start-(id===67?1:0),Number(video.nb_frames));
 assert(!/\b(lo|gue)\b/i.test(JSON.stringify(g)),"bahasa "+id);
 proof.push({id,slug:g.slug,video,audio,steps:g.steps.length,shots:g.shots.length,resources:prod.resources.length});
 console.log(id,g.title,g.steps.length,g.shots.length,video.nb_frames,audio.codec_name)
}
writeFileSync(join(base,"hasil-validasi.json"),JSON.stringify({proof,totalPrompts:marks.size},null,2)+"\n");
console.log(marks.size,"prompt unik");
