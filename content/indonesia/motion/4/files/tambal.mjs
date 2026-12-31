import {execFileSync} from "node:child_process"
import {resolve} from "node:path"
import {existsSync} from "node:fs"
const [asal,isi,x,y,hasil]=process.argv.slice(2)
if(!hasil||!hasil.endsWith(".mp4")||existsSync(hasil))throw Error("Contoh dengan nama keluaran baru: node tambal.mjs asal.mp4 isi.mp4 72 120 sambungan.mp4")
function cek(file){
 const a=JSON.parse(execFileSync("ffprobe",["-v","error","-select_streams","v:0","-count_frames","-show_entries","stream=width,height,nb_read_frames,avg_frame_rate,r_frame_rate,sample_aspect_ratio","-of","json",resolve(file)])).streams[0]
 if(!a||!a.nb_read_frames||a.avg_frame_rate!==a.r_frame_rate||a.r_frame_rate==="0/0")throw Error("Siapkan video laju tetap dengan hitungan frame terbaca.")
 return a
}
const awal=Number(x),akhir=Number(y),A=cek(asal),B=cek(isi)
if(![awal,akhir].every(Number.isInteger)||awal<1||akhir<=awal||akhir>=Number(A.nb_read_frames))throw Error("Sisakan setidaknya satu frame asli di kiri dan kanan.")
if(akhir-awal!==Number(B.nb_read_frames))throw Error("Panjang tambalan harus "+(akhir-awal)+" frame.")
for(let key of ["width","height","r_frame_rate","sample_aspect_ratio"])if(A[key]!==B[key])throw Error("Samakan "+key+" kedua video.")
const filter="[0:v]trim=end_frame="+awal+",setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[0:v]trim=start_frame="+akhir+",setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1:a=0[v]"
execFileSync("ffmpeg",["-v","error","-n","-i",resolve(asal),"-i",resolve(isi),"-filter_complex",filter,"-map","[v]","-map","0:a:0?","-c:v","libx264","-crf","16","-pix_fmt","yuv420p","-r",A.r_frame_rate,"-c:a","aac","-movflags","+faststart",resolve(hasil)],{stdio:"inherit"})
const C=cek(hasil)
if(A.nb_read_frames!==C.nb_read_frames)throw Error("Jumlah frame berubah. Jangan kirim hasil ini.")
console.log("Selesai.",hasil,C.nb_read_frames,"frame. Periksa batas",awal-1,awal,akhir-1,akhir)
