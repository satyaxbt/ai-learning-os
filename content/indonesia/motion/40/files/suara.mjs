import {execFileSync} from "node:child_process"
import {existsSync} from "node:fs"
import {resolve} from "node:path"
const [movie,file,out]=process.argv.slice(2)
if(!out||!out.endsWith(".mp4")||existsSync(out))throw Error("Pilih nama baru. Contoh: node suara.mjs hasil.mp4 suara.wav final.mp4")
function durasi(path,stream){
 const t=Number(JSON.parse(execFileSync("ffprobe",["-v","error","-select_streams",stream,"-show_entries","stream=duration","-of","json",resolve(path)])).streams[0]?.duration)
 if(!Number.isFinite(t)||t<=0)throw Error("Periksa durasi "+stream+" dalam "+path)
 return t
}
const a=durasi(movie,"v:0"),b=durasi(file,"a:0")
if(Math.abs(a-b)>.12)throw Error("Samakan panjang suara ("+b+" detik) dan gambar ("+a+" detik) sebelum ekspor.")
execFileSync("ffmpeg",["-v","error","-n","-i",resolve(movie),"-i",resolve(file),"-map","0:v:0","-map","1:a:0","-c:v","copy","-af","apad","-t",String(a),"-c:a","aac","-b:a","192k","-movflags","+faststart",resolve(out)],{stdio:"inherit"})
console.log("Selesai.",out,durasi(out,"v:0"),"detik gambar dan",durasi(out,"a:0"),"detik audio")
