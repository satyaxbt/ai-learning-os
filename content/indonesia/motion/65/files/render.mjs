import {chromium} from "playwright";
import {buka} from "./studio.mjs";
import {spawn} from "node:child_process";
import {once} from "node:events";
import {existsSync} from "node:fs";
if(existsSync("kipas.mp4"))throw Error("Simpan kipas.mp4 lama dengan nama lain.");
const {server,url}=await buka();
let browser;
try{
 browser=await chromium.launch({channel:"chrome"});
 const p=await browser.newPage();
 p.on("pageerror",e=>console.error(e.message));
 await p.goto(url);await p.waitForFunction(()=>typeof window.exportFrame==="function");
 const proc=spawn("ffmpeg",["-v","error","-n","-f","image2pipe","-framerate","24","-c:v","mjpeg","-i","pipe:0","-c:v","libx264","-crf","16","-pix_fmt","yuv420p","-threads","2","kipas.mp4"],{stdio:["pipe","ignore","inherit"]});
 const done=once(proc,"close");
 try{for(let i=0;i<240;i++){
  const image=await p.evaluate(f=>window.exportFrame(f),i);
  if(!proc.stdin.write(Buffer.from(image,"base64")))await once(proc.stdin,"drain");
  if(i%24===0)console.log(i,"/240");
 }}finally{proc.stdin.end()}
 if((await done)[0])throw Error("Cek FFmpeg");
}finally{await browser?.close();server.close()}
