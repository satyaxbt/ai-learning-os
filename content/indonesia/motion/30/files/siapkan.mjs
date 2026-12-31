import {execFileSync} from "node:child_process"
import {resolve} from "node:path"
import {existsSync} from "node:fs"
const [input="rekaman.wav",from="0",seconds="75"]=process.argv.slice(2)
const start=Number(from),duration=Number(seconds)
if(!Number.isFinite(start)||start<0||!(duration>=60&&duration<=120))throw Error("Coba node siapkan.mjs rekaman.wav 0 75 untuk rentang 0–75 detik.")
if(existsSync("sampel.mp3"))throw Error("Simpan sampel sebelumnya di tempat lain.")
const total=Number(execFileSync("ffprobe",["-v","error","-show_entries","format=duration","-of","csv=p=0",resolve(input)]))
if(!(start+duration<=total+.01))throw Error("Rekaman terlalu pendek untuk potongan ini.")
execFileSync("ffmpeg",["-v","error","-n","-ss",String(start),"-i",resolve(input),"-t",String(duration),"-map","0:a:0","-map_metadata","-1","-vn","-ac","1","-ar","44100","-c:a","libmp3lame","-b:a","192k","sampel.mp3"],{stdio:"inherit"})
console.log("sampel.mp3 siap didengar. Pastikan satu suara milik lo, jernih dan tanpa kalimat uji. Tidak ada unggahan.")
