import {cpSync,existsSync,mkdirSync,writeFileSync} from "node:fs"
import {join,resolve} from "node:path"
import {execFileSync} from "node:child_process"
const root=resolve("../../content/indonesia/motion");
const QA=resolve("qa-mp4")
for(let a of process.argv.slice(2)){
 const [i,...modes]=a.split("-");
 const src=join(root,i,"files"),cwd=join(QA,i)
 if(!existsSync(cwd))cpSync(src,cwd,{recursive:true,filter:f=>!f.endsWith("contoh")})
 for(let m of modes){
 const file="versi-"+m+".mp4",path=join(cwd,file)
 if(!existsSync(path))execFileSync(process.execPath,["render.mjs",m,file],{cwd,stdio:"inherit"})
 const data=JSON.parse(execFileSync("ffprobe",["-v","error","-show_entries","stream=codec_name,width,height,nb_frames,duration","-of","json",path]))
 console.log(i,file,data.streams)
 const dest=join(src,"contoh")
 mkdirSync(dest,{recursive:true})
 cpSync(path,join(dest,file))
 writeFileSync(path+".json",JSON.stringify(data))
 }
}
