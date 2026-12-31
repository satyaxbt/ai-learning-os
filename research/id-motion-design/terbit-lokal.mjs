// Hanya mengemas render hasil uji di folder konten. Tidak mengunggah apa pun.
import {cpSync,writeFileSync,readFileSync,mkdirSync} from "node:fs"
import {execFileSync} from "node:child_process"
import {resolve,join} from "node:path"
import sharp from "sharp"
const root=resolve("../../content/indonesia")
const daftar={36:["rem36/film.mp4",30,450,316],38:["rem38/film.mp4",30,420,392],40:["rem40/film.mp4",30,450,173],64:["rem64/film.mp4",30,300,256],65:["kipas2/kipas.mp4",24,240,139],66:["media/videos/juring/720p30/juring.mp4",30,450,431],67:["kala/film.mp4",24,216,96],68:["analisis/perbandingan.mp4",24,144,57]}
const ringkasan=[]
for(let id of process.argv.slice(2).map(Number)){
 const [f,fps,n,poster]=daftar[id],dir=join(root,id===38?"systems":"motion",String(id)),files=join(dir,"files")
 const film=resolve("qa",f)
 const ff=(...args)=>execFileSync("ffmpeg",["-nostdin","-v","error","-y",...args])
 if(id<65){
  cpSync(resolve("qa","rem"+id,"public"),join(files,"public"),{recursive:true})
  if(id===38){cpSync("qa/rem38/src/data.json",join(files,"src/data.json"));cpSync("qa/rem38/peringkat.csv",join(files,"peringkat.csv"))}
  if(id===40)cpSync("qa/rem40/src/kata.json",join(files,"src/kata.json"))
 }
 const out=join(dir,"preview.mp4")
 const args=["-i",film]
 if(id>=65)args.push("-i",join(files,"efek.wav"),"-map","0:v","-map","1:a")
 ff(...args,"-c:v","libx264","-pix_fmt","yuv420p","-threads","3","-crf",id===67?"18":"21","-c:a","aac","-b:a","160k","-movflags","+faststart",out)
 const stats=JSON.parse(execFileSync("ffprobe",["-v","error","-of","json","-show_entries","stream=duration,nb_frames,codec_name,avg_frame_rate,width,height",out])).streams
 if(Number(stats[0].nb_frames)!==n||stats[0].width!==1280||stats[1]?.codec_name!=="aac"||Math.abs(Number(stats[1].duration)-n/fps)>.05)throw Error(JSON.stringify(stats))
 ff("-i",out,"-vf","select=eq(n\\,"+poster+")","-frames:v","1","-quality","91",join(dir,"preview.webp"))
 const folder=join(files,"breakdown");mkdirSync(folder,{recursive:true})
 for(let [k,frame] of [Math.floor(n*.125),Math.floor(n*.34),Math.floor(n*.61),Math.floor(n*.90)].entries()){
   ff("-i",out,"-vf","select=eq(n\\,"+frame+"),scale=768:432","-frames:v","1","-quality","86",join(folder,"shot-"+(k+1)+".webp"))
 }
 console.log(id,n,readFileSync(out).length)
 ringkasan.push({id,poster,stats})
}
writeFileSync("uji-"+ringkasan[0].id+".json",JSON.stringify(ringkasan,null,2)+"\n")
const pages=await Promise.all(ringkasan.map(async ({id},k)=>({input:await sharp(join(root,id===38?"systems":"motion",String(id),"preview.webp")).resize(513,289).png().toBuffer(),left:k%2*513,top:Math.floor(k/2)*289})))
await sharp({create:{width:1026,height:Math.ceil(pages.length/2)*289,channels:3,background:"#17122A"}}).composite(pages).png().toFile("lihat-"+ringkasan[0].id+".png")
