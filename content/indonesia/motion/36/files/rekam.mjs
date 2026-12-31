import {chromium} from 'playwright'
import {readFileSync,writeFileSync} from 'node:fs'
const b=await chromium.launch({channel:'chrome'})
try {
 const p=await b.newPage({viewport:{width:1100,height:870},reducedMotion:"reduce"})
 const base="http://127.0.0.1:3211"
 await p.route("**/*",r=>r.request().url().startsWith(base+"/")?r.continue():r.abort())
 await p.goto(base+"/prompt-lab/slide")
 await p.evaluate(()=>document.fonts.ready)
 const form=p.locator(".builder"),button=form.locator(".fillSample")
 const field=form.locator("textarea").last()
 const frames=[]
 async function capture(){
 const a=await button.boundingBox(),z=await field.boundingBox(),box=await form.boundingBox()
 frames.push(await p.screenshot({clip:{x:box.x-8,y:a.y-8,width:box.width+16,height:z.y+z.height-a.y+16}}))
 }
 await capture()
 await button.click()
 await p.waitForFunction(()=>document.querySelector('.builder textarea').value.length>0)
 await capture()
 const text=form.locator("pre")
 await text.evaluate(el=>{const position=el.innerText.lastIndexOf("Catatan");el.scrollTop=Math.max(0,el.scrollHeight*position/el.innerText.length-120)})
 frames.push(await text.screenshot())
 const list=frames.map(x=>"data:image/png;base64,"+x.toString("base64"))
 const code=readFileSync("index.html","utf8").replace(/const tangkapan=.*?; \/\/ akhir/,()=> "const tangkapan="+JSON.stringify(list)+"; // akhir")
 if(!code.includes(list[2]))throw Error("Penanda tangkapan hilang")
 writeFileSync('index.html',code)
} finally {await b.close()}
