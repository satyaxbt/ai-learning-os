import {execFileSync} from "node:child_process"
import {resolve,join} from "node:path"
import {mkdirSync,readFileSync,writeFileSync} from "node:fs"
const [file="contoh/versi-0.mp4",csv="shot.csv",folder="bedah"]=process.argv.slice(2)
const [header,...rows]=readFileSync(csv,"utf8").trim().split(/\r?\n/)
if(!header.startsWith("shot,masuk,keluar_eksklusif,")||!rows.length)throw Error("Ikuti format shot.csv.")
const data=JSON.parse(execFileSync("ffprobe",["-v","error","-count_frames","-select_streams","v:0","-show_entries","stream=nb_read_frames,avg_frame_rate,r_frame_rate","-of","json",resolve(file)])).streams[0]
if(!data||data.avg_frame_rate!==data.r_frame_rate)throw Error("Pakai satu video dengan laju frame tetap.")
const [n,d]=data.avg_frame_rate.split("/").map(Number),fps=n/d
let prev=0
const list=rows.map((s,i)=>{
 const [,a,b]=s.split(",").map(Number)
 if(!Number.isInteger(a)||!Number.isInteger(b)||a!==prev||b<=a||b>Number(data.nb_read_frames))throw Error("Batas frame salah pada shot "+(i+1))
 prev=b
 return [i+1,a,b,((b-a)/fps).toFixed(3)]
})
mkdirSync(folder)
for(const [index,a,b] of list)for(const [side,k] of [["awal",a],["akhir",b-1]]){
 execFileSync("ffmpeg",["-v","error","-n","-i",resolve(file),"-vf","select=eq(n\\,"+k+"),scale=640:-2","-frames:v","1",resolve(folder,index+"-"+side+"-f"+k+".png")])
}
writeFileSync(join(folder,"durasi.csv"),"shot,awal,akhir_eksklusif,detik\n"+list.map(r=>r.join(",")).join("\n")+"\n")
console.log(folder,list.length,"shot pada",fps,"fps. Bandingkan akhir dengan awal berikutnya.")
