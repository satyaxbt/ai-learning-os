import {readFileSync,writeFileSync} from "node:fs"
const urls=new Set()
for(const id of [36,38,40,64,65,66,67,68]){
 const path="../../content/indonesia/"+(id===38?"systems":"motion")+"/"+id+"/guide.json"
 const {sources}=JSON.parse(readFileSync(path,"utf8"))
 sources.forEach(s=>urls.add(s.url))
}
for(const t of JSON.parse(readFileSync("tools.json","utf8"))){t.sources.forEach(url=>urls.add(url));urls.add(t.url)}
const list=Array.from(urls),results=[]
async function check(){
 while(list.length){
  const url=list.shift()
  try{
   const r=await fetch(url,{redirect:"follow",signal:AbortSignal.timeout(17000)})
   const html=await r.text()
   const title=html.match(/<title.*?>([\s\S]*?)<\/title>/i)?.[1]?.trim()
   results.push({url,status:r.status,title,final:r.url})
   console.log(r.status,url)
  }catch(e){results.push({url,error:e.message});console.log(url,e.message)}
 }
}
await Promise.all([check(),check(),check()])
writeFileSync("hasil-link.json",JSON.stringify(results,null,2))
