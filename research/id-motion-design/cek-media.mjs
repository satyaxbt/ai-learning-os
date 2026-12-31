import {execFileSync} from "node:child_process"
import {readFileSync,writeFileSync,existsSync} from "node:fs"
import {join,resolve} from "node:path"
import {strict as assert} from "node:assert"
const summary=[]
for(const id of [36,38,40,64,65,66,67,68]){
 const d=resolve("../../content/indonesia",id===38?"systems":"motion",String(id))
 const raw=execFileSync("ffmpeg",["-v","error","-i",join(d,"preview.mp4"),"-map","0:a","-ac","1","-ar","48000","-f","f32le","-"],{maxBuffer:5*1024*1024})
 const y=new Float32Array(raw.buffer,raw.byteOffset,raw.byteLength/4)
 let peak=0,sum=0
 for(const v of y){peak=Math.max(peak,Math.abs(v));sum+=v*v}
 const db=Math.round(200*Math.log10(peak))/10
 const rms=Math.round(100*Math.log10(sum/y.length))/10
 assert(db<0&&rms>-65)
 const file=join(d,"files/breakdown/CATATAN.md")
 for(const [,name] of readFileSync(file,"utf8").matchAll(/\]\(([^)]+)\)/g))assert(existsSync(join(d,"files/breakdown",name)))
 console.log(id,db,rms)
 summary.push({id,peakDbFS:db,rmsDbFS:rms})
}
writeFileSync("hasil-audio.json",JSON.stringify(summary,null,2)+"\n")
