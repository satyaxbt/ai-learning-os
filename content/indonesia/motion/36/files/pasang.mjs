import {readFileSync,writeFileSync,existsSync} from "node:fs"
const rows=["kosong.png","terisi.png","hasil.png"].map(f=>{
 const b=readFileSync(f)
 if(b.subarray(1,4).toString()!=="PNG"||b.length>6000000)throw Error("Pakai PNG hingga 6 MB per layar.")
 return "data:image/png;base64,"+b.toString("base64")
})
const html=readFileSync("index.html","utf8")
const baru=html.replace(/const tangkapan=.*?; \/\/ akhir/,()=> "const tangkapan="+JSON.stringify(rows)+"; // akhir")
if(!baru.includes(rows[2]))throw Error("Penanda gambar hilang.")
if(!existsSync("awal.html"))writeFileSync("awal.html",html)
writeFileSync("index.html",baru)
console.log("Tiga layar terpasang. Edit layar.json, lalu muat di index.html.")
