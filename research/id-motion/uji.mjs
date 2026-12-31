import {chromium} from "playwright";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
import {writeFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import sharp from "sharp";
import assert from "node:assert/strict";
const b=await chromium.launch({channel:"chrome"});
const list=process.argv.slice(2).map(Number);
const contact=[];
try {
for(const id of list){
 const dir=join(import.meta.dirname,"../../content/indonesia/motion",String(id)),p=await b.newPage({viewport:{width:360,height:800}});
 const err=[];p.on("pageerror",e=>err.push(e.message));
 await p.goto(pathToFileURL(join(dir,"files/index.html")).href);
 const total=await p.evaluate(()=>window.projectReady);
 assert(!err.length,err.join(" "));
 assert.equal(await p.evaluate(()=>document.body.scrollWidth),360,"Lebar "+id);
 let img;
 if(id===30){
   await p.setViewportSize({width:1280,height:720});img=await p.screenshot()
 }else{
 const at=Number(await p.inputValue("#geser")),count=await p.locator("#pilihan button").count()
 const png=async(f,mode=0)=>Buffer.from(await p.evaluate(([f,i])=>{window.gaya(i);return window.renderFrame(f)},[f,mode]),'base64')
 img=await png(at)
 for(let i=0;i<count;i++){await p.locator("#pilihan button").nth(i).click();assert.equal(await p.inputValue("#geser"),String(at))}
 assert((await png(at)).equals(img))
 assert(!err.length,err.join(" "));
 await p.locator("#ulang").click();await p.locator("#geser").press('ArrowRight');assert.equal(await p.inputValue("#geser"),"1");
 await p.locator("#mulai").click();await p.waitForTimeout(120);await p.locator("#mulai").click();
 assert(!err.length,err.join(" "));
 const size=await sharp(img).metadata()
 if(size.height>size.width||id===37){
   const planes=[]
   for(let i=0;i<3;i++){
    const file=id===37?await png(120,i):await png(Math.floor([.18,.53,.78][i]*total));
    planes.push({input:await sharp(file).resize(390,690,{fit:"contain",background:"#182238"}).png().toBuffer(),left:32+413*i,top:15})
   }
   img=await sharp({create:{width:1280,height:720,channels:3,background:"#101b32"}}).composite(planes).png().toBuffer();
 }else if(![2,3].includes(id)){
  const frames=[];
  for(let k=0;k<72;k++){let j=Math.max(0,Math.min(total-72,at-36))+k;const v=id===4||id===7?Math.floor(k/24):0;
   frames.push(await sharp(await png(j,v)).resize(768,432).png().toBuffer())}
  execFileSync("ffmpeg",["-loglevel","error","-y","-framerate","24","-f","image2pipe","-vcodec","png","-i","pipe:0","-an","-c:v","libx264","-threads","3","-pix_fmt","yuv420p","-crf","20","-movflags","+faststart",join(dir,"preview.mp4")],{input:Buffer.concat(frames)})
 }
 }
 await sharp(img).webp({quality:92}).toFile(join(dir,"preview.webp"));
 contact.push({input:await sharp(img).resize(496,279).png().toBuffer(),left:500*(contact.length%2),top:283*Math.floor(contact.length/2)});
 await p.close();console.log(id,total,'OK')
}
const png=await sharp({create:{width:1000,height:283*Math.ceil(list.length/2),channels:3,background:"#121d33"}}).composite(contact).png().toBuffer();
writeFileSync("cek-"+list[0]+".png",png)
}finally{await b.close()}
