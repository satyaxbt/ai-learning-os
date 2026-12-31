import {readdirSync,readFileSync,existsSync} from "node:fs"
import {join} from "node:path"
import {strict as assert} from "node:assert"
import {schema} from "../../src/workflows/schema"
const path = "content/indonesia/motion"
const unik=new Set<string>()
for(const id of readdirSync(path)){
 const base=join(path,id)
 if(!existsSync(join(base,"guide.json")))continue
 const g=schema.parse(JSON.parse(readFileSync(join(base,"guide.json"),"utf8")))
 assert.equal(g.id,Number(id));assert(existsSync(join(base,"preview.webp")))
 const vars=new Set<string>()
 const prompts=[...g.steps,...(g.shots||[])].map(x=>x.prompt)
 for(const p of prompts){assert(!unik.has(p));unik.add(p);assert(p.includes("{{"));for(const v of p.matchAll(/{{(\w+)}}/g))vars.add(v[1])}
 assert.deepEqual(vars,new Set(Object.keys(g.variables)))
 console.log(id,g.slug,g.steps.length,prompts.length)
}
