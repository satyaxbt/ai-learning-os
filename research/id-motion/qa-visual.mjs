import {chromium} from 'playwright'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {cpSync,mkdirSync,writeFileSync,readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
const root=resolve("../../content/indonesia/motion")
const bt=await chromium.launch({channel:'chrome'})
try {
for(let id of [2,3,39,40,6,26,28,36,37,30]){
 const page=await bt.newPage({viewport:{width:320,height:760}})
 const src=resolve(root,String(id),"files")
 const d=resolve("qa-visual",String(id))
 cpSync(src,d,{recursive:true})
 const out=resolve(src,"contoh")
 mkdirSync(out,{recursive:true})
 const errors=[];page.on("pageerror",x=>errors.push(x.message))
 await page.goto(pathToFileURL(resolve(d,"index.html")).href)
 await page.evaluate(()=>window.projectReady)
 assert.equal(await page.evaluate(()=>document.body.scrollWidth),320,"Lebar "+id)
 async function save(selector,file){
 const wait=page.waitForEvent("download")
 await page.locator(selector).click()
 await(await wait).saveAs(file)
 }
 if([2,3].includes(id)){
  const files=id===2?["0","20","40","65","90"]:["depan","serong","khawatir","netral","senyum","halte"]
  for(let [i,nama] of files.entries()){
   const png=await page.evaluate(([id,i])=>{
    c.save();c.clearRect(0,0,1280,720)
    const body=id===3&&(i<=1||i===5)
    if(body)at(224,165,2,()=>tokoh(0,i===5?.7:i*.85,0,i===5?1:0))
    else at(220,220,2.55,()=>kepala(id===2?DATA.sudut[i]/90:.08,id===2?0:i-3))
    c.restore()
    const thumb=document.createElement('canvas');thumb.width=440;thumb.height=body?950:440
    if(body){const a=kan.height;kan.height=950;c.lineCap=c.lineJoin="round";at(220,173,2.1,()=>tokoh(0,i===5?.7:i*.85,0,i===5?1:0));thumb.getContext('2d').drawImage(kan,0,0);kan.height=a}
    else thumb.getContext('2d').drawImage(kan,0,0)
    frame(54)
    return thumb.toDataURL().split(",")[1]
   },[id,i])
   writeFileSync(resolve(out,nama+".png"),Buffer.from(png,"base64"))
   await page.locator("#slot"+i).setInputFiles(resolve(out,nama+".png"))
   await page.waitForFunction(i=>!!imgs[i],i)
  }
  await page.locator("#nama").fill("LARA / 01")
  await page.locator("#pos1").press("ArrowRight")
  for(let v=0;v<2;v++){
   await page.evaluate(i=>{window.gaya(i);window.renderFrame(54)},v)
   await save("#simpan",resolve(out,(id===2?["bersih","ukur"]:["acuan","tes-halte"])[v]+".png"))
  }
  await page.locator("#reset").click()
  assert.equal(await page.evaluate(()=>imgs.length),0)
 }
 if(id===39){
 await save('#wav',resolve(out,"jeda.wav"))
 await page.uncheck('#hening')
 await save('#wav',resolve(out,"utuh.wav"))
 assert(!readFileSync(resolve(out,"jeda.wav")).equals(readFileSync(resolve(out,"utuh.wav"))))
 }
 if(id===40){
 await page.locator("#teks").setInputFiles(resolve(d,"waktu.csv"))
 await page.waitForFunction(()=>document.querySelector("#info").textContent==="Data siap")
 await page.locator("#lagu").setInputFiles(resolve(root,"39/files/contoh/jeda.wav"))
 await page.click("#ulang");await page.click("#mulai")
 await page.waitForFunction(()=>track.currentTime>.1)
 await page.click("#mulai")
 await page.locator("#teks").setInputFiles({name:"rusak.csv",mimeType:"text/csv",buffer:Buffer.from("kata,mulai,selesai\nA,5,3")})
 await page.waitForFunction(()=>document.querySelector("#info").textContent.includes("Gagal"))
 }
 if(id===6||[26,28,36,37].includes(id)){
 const [key,file]=({6:["svg","simpul.svg"],26:["brand","iklan.json"],28:["undangan","acara.json"],36:["web","layar.json"],37:["kalimat","pesan.json"]})[id]
 await page.locator("#"+key).setInputFiles(resolve(d,file))
 await page.waitForFunction(()=>document.querySelector("#info").textContent==="Data siap")
 if(id===6) {const n=await page.evaluate(()=>{window.gaya(2);window.renderFrame(119);return c.getImageData(0,0,1280,720).data.filter((p,i)=>i%4===0&&p>180).length});console.log("selisih terang",n)}
 if(id===26){await page.locator("#produk").setInputFiles(resolve(d,"produk.jpg"));await page.waitForFunction(()=>barang.src.startsWith("blob:"))}
 if(id===28)await page.evaluate(async()=>{await window.impor("undangan",JSON.stringify({...DATA,nama:"Agung & Rani",disetujui:true}));if(!DATA.disetujui)throw Error("approval")})
 if(id===36)execFileSync(process.execPath,["pasang.mjs"],{cwd:d,stdio:"inherit"})
 }
 if(id===30){
 const input=resolve(root,"39/files/contoh/jeda.wav")
 for(let k=0;k<2;k++){await page.locator("input[type=file]").nth(k).setInputFiles(input);await page.locator("textarea").nth(k).fill("Efek uji lokal "+(k+1))}
 await page.waitForFunction(()=>[...document.querySelectorAll("audio")].every(a=>a.duration===20))
 await save("#save",resolve(d,"hasil.txt"))
 assert(readFileSync(resolve(d,"hasil.txt"),'utf8').includes("Efek uji lokal 2"))
 }
 assert.equal(errors.length,0,errors.join(";"))
 console.log("OK",id)
 await page.close()
}
}finally{await bt.close()}
