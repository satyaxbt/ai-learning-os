import {readdirSync,readFileSync,writeFileSync} from "node:fs"
import {join,resolve} from "node:path"
import {execFileSync} from "node:child_process"
import assert from "node:assert/strict"
const base=resolve("../../content/indonesia/motion")
const list=JSON.parse(readFileSync("audit.json","utf8"))
const hasil=[]
for(const {id} of list){
 const folder=join(base,String(id))
 const data=JSON.parse(readFileSync(join(folder,"guide.json"),"utf8"))
 data.steps.slice(1).forEach((s,k)=>assert.equal(data.steps[k].output,s.input,"Bahan "+id))
 const path=join(folder,"files")
 for(const file of readdirSync(path,{recursive:true,encoding:"utf8"})){
  if(!/\.(mp4|wav)$/i.test(file))continue
  const streams=JSON.parse(execFileSync("ffprobe",["-v","error","-show_entries","stream=codec_name,width,height,duration,nb_frames,r_frame_rate,sample_rate","-of","json",join(path,file)])).streams
  if(file.endsWith(".mp4")){
    const [video,audio]=streams
    assert.equal(video.codec_name,"h264")
    assert.equal(video.r_frame_rate,"24/1")
    if(audio){assert.equal(audio.codec_name,"aac");assert.equal(Math.round(Number(video.duration)),Math.round(Number(audio.duration)))}
    const n={1:1080,4:192,5:360,6:120,7:144,26:480,27:1440,28:432,36:360,37:288,39:480,40:360}
    if(!file.endsWith("isi.mp4")&&!file.endsWith("latar.mp4"))assert.equal(Number(video.nb_frames),n[id],file)
  }
  if(file.endsWith(".wav")){assert.equal(streams[0].codec_name,"pcm_s16le");assert.equal(streams[0].sample_rate,"48000")}
  hasil.push({id,file:file.replaceAll("\\","/"),streams})
 }
}
writeFileSync("hasil.json",JSON.stringify(hasil,null,2)+"\n")
console.log("Hasil",hasil.length,"rekaman diperiksa. Semua sambungan tahap cocok.")
