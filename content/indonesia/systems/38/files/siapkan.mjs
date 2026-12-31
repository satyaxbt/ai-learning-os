import {readFileSync,writeFileSync} from "node:fs";
const [judul,...baris]=readFileSync("menu.csv","utf8").replace(/^\uFEFF/,"").trim().split(/\r?\n/);
const [kolom,...nama]=judul.split(",").map(x=>x.trim());
if(kolom!=="Bulan"||nama.length!==5||nama.some(x=>!x||x.length>8)||new Set(nama).size!==5)throw Error("Pakai Bulan dan lima nama unik, maksimal 8 huruf.");
const bulan="Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des".split(" ");
if(baris.length!==12)throw Error("Perlu dua belas bulan berurutan.");
const angka=baris.map((s,i)=>{
 const [bln,...data]=s.split(",").map(x=>x.trim());
 if(bln!==bulan[i]||data.length!==5||data.some(x=>!/^\d{1,4}$/.test(x)))throw Error("Cek kolom atau angka bulat 0–9999 pada "+bulan[i]);
 return data.map(Number);
});
if(!Math.max(...angka.flat()))throw Error("Tidak ada pesanan.");
// Saat imbang, gunakan urutan kolom asal. Nilai tidak dibedakan.
const urutan=angka.map(row=>nama.map((_,k)=>k).sort((a,b)=>row[b]-row[a]||a-b));
writeFileSync("src/data.json",JSON.stringify({nama,bulan,angka,urutan},null,2));
writeFileSync("peringkat.csv","bulan,urutan_tampilan,menu,nilai\n"+urutan.map((arr,i)=>arr.map((k,j)=>[bulan[i],j+1,nama[k],angka[i][k]].join(",")).join("\n")).join("\n")+"\n");
await import("./bunyi.mjs");
