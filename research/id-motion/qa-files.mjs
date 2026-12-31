import {cpSync,readFileSync} from "node:fs"
import {resolve} from "node:path"
import {execFileSync} from "node:child_process"
import assert from "node:assert/strict"
const root=resolve("../../content/indonesia/motion")
const get=i=>resolve(root,String(i),"files")
const ef=resolve(get(39),"contoh/jeda.wav")
for(let id of [4,5,30,39,40,1,26,27,28,36,37]){
 const src=get(id),dir=resolve("qa-jalan",String(id))
 cpSync(src,dir,{recursive:true})
 const run=(bin,...args)=>execFileSync(bin,args,{cwd:dir,encoding:"utf8"}).trim()
 const node=(...args)=>console.log(id,run(process.execPath,...args))
 const ff=(...args)=>run("ffmpeg","-v","error","-n",...args)
 const meta=file=>JSON.parse(run("ffprobe","-v","error","-show_entries","stream=codec_name,duration,width,height,nb_frames","-of","json",file)).streams
 const copy=(name,dest)=>cpSync(resolve(dir,name),resolve(src,"contoh",dest||name),{recursive:true})
 const vt="contoh/versi-0.mp4"
 if(id===4){
  ff("-ss","3","-i","contoh/versi-1.mp4","-frames:v","48","-an","-c:v","libx264","-pix_fmt","yuv420p","isi.mp4")
  node("tambal.mjs",vt,"isi.mp4","72","120","sambungan.mp4")
  assert.equal(meta("sambungan.mp4")[0].nb_frames,"192")
  copy("sambungan.mp4");copy("isi.mp4")
  assert.throws(()=>run(process.execPath,"tambal.mjs",vt,"isi.mp4","72","121","salah.mp4"),/Panjang tambalan/)
  ff("-i",vt,"-i",ef,"-map","0:v","-map","1:a","-c:v","copy","-c:a","aac","-t","8","asal-av.mp4")
  node("tambal.mjs","asal-av.mp4","isi.mp4","72","120","dengan-audio.mp4")
  assert.equal(meta("dengan-audio.mp4")[1].codec_name,"aac")
 }else if(id===5){
  node("bedah.mjs",vt,"shot.csv","bedah")
  assert.equal(readFileSync(resolve(dir,"bedah/durasi.csv"),"utf8").trim().split("\n").length,5)
  copy("bedah")
 }else if(id===30){
  ff("-stream_loop","3","-i",ef,"-t","75","rekaman.wav")
  node("siapkan.mjs","rekaman.wav","0","75")
  assert.equal(meta("sampel.mp3")[0].codec_name,"mp3")
  console.log("Uji potong efek nonvokal saja, tanpa unggahan.",meta("sampel.mp3"))
 }else if(id===39){
  for(let f of ["jeda","utuh"]){
   node("suara.mjs",vt,"contoh/"+f+".wav",f+".mp4")
   assert.equal(meta(f+".mp4")[1].codec_name,"aac")
   copy(f+".mp4")
  }
 }else{
  const dur=String(Number(meta(vt)[0].duration))
  ff("-stream_loop","3","-i",ef,"-t",dur,"suara.wav")
  node("suara.mjs",vt,"suara.wav","final.mp4")
  assert.equal(meta("final.mp4")[1].codec_name,"aac")
 }
}
