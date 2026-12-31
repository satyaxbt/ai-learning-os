import {readFileSync,writeFileSync} from "node:fs";
const [judul,...baris]=readFileSync("waktu.csv","utf8").replace(/^\uFEFF/,"").trim().split(/\r?\n/);
if(judul!=="kata,mulai,selesai"||baris.length!==6)throw Error("Gunakan enam kata dan tajuk dari waktu.csv.");
let batas=0;
const data=baris.map((s,i)=>{
 const [teks,a,b]=s.split(","),masuk=Math.round(Number(a)*30),akhir=Math.round(Number(b)*30);
 if(s.split(",").length!==3||!a?.trim()||!teks||teks.length>12||!Number.isFinite(masuk)||!(masuk>=batas&&akhir<=450&&akhir-masuk>=18))throw Error("Periksa kata dan rentang minimal 18 frame pada baris "+(i+2));
 batas=akhir;return {teks,masuk,akhir};
});
writeFileSync("src/kata.json",JSON.stringify(data,null,2));
console.table(data);
await import("./bunyi.mjs");
