import {chromium} from "playwright"
import {resolve} from "node:path"
import {pathToFileURL} from "node:url"
import {writeFileSync} from "node:fs"
import {strict as assert} from "node:assert"
const base=resolve("../../content/indonesia"),browser=await chromium.launch({channel:"chrome"}),checks=[]
try{
 for(let id of [36,38,40,64,65,66,67,68]){
  const p=await browser.newPage({viewport:{width:360,height:780}}),errors=[]
  p.on("pageerror",e=>errors.push(e.message))
  const dir=resolve(base,id===38?"systems":"motion",String(id))
  if([36,38,40].includes(id)){
   await p.goto(pathToFileURL(resolve(dir,"files/index.html")).href)
   await p.evaluate(()=>window.projectReady)
   assert(await p.locator("canvas").count())
   console.log(id,await p.locator("h1").first().innerText(),await p.evaluate(()=>document.body.scrollWidth))
   if(id!==38){
    await p.click("#ulang");await p.click("#mulai");await p.waitForTimeout(200);await p.click("#mulai")
    assert(Number(await p.inputValue("#geser"))>=1)
   }
  }
  await p.goto(pathToFileURL(resolve(dir,"preview.mp4")).href)
  await p.waitForFunction(()=>document.querySelector("video")?.readyState>=2)
  const media=await p.evaluate(async()=>{
   const el=document.querySelector("video")
   el.muted=true;el.pause();el.currentTime=el.duration*.75
   await new Promise(r=>el.addEventListener("seeked",r,{once:true}))
   return {w:el.videoWidth,h:el.videoHeight,t:el.currentTime,sec:el.duration}
  })
  assert.equal(media.w,1280);assert.equal(media.h,720);assert.equal(errors.length,0)
  checks.push({id,media});console.log(id,media);await p.close()
 }
}finally{await browser.close();writeFileSync("hasil-browser.json",JSON.stringify(checks,null,2))}
