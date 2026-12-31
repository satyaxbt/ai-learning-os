// Efek nonmusik. Nomor frame dihitung dari nol. Ubah isyarat lalu jalankan node bunyi.mjs.
import {writeFileSync,mkdirSync} from "node:fs";
const fps=30,jumlah=300,rate=48000;
const isyarat=[[17,"ketuk"],[33,"sapu"],[53,"hantam"],[76,"sapu"],[102,"ketuk"],[145,"sapu"],[179,"hantam"],[193,"ketuk"],[198,"ketuk"],[203,"ketuk"],[208,"ketuk"],[221,"sapu"]];
const file="public/efek.wav";
const y=new Float32Array(Math.round(rate*jumlah/fps));
let seed=2208;
const acak=()=>((seed=(seed*16807)%2147483647)/1073741824-1);
for(const [frame,nama] of isyarat){
 const offset=Math.round(rate*frame/fps);
 let lembut=0,kecil=0;
 const durasi=({buih:1.44,ketuk:.12,sapu:.56,hantam:.55})[nama];
 for(let i=0;i<durasi*rate && i+offset<y.length;i++){
   const t=i/rate,n=acak(),u=t/durasi;
   lembut+=.068*(n-lembut);kecil+=.58*(n-kecil);
   const suara=nama==="ketuk"?.49*kecil*Math.exp(-63*t):
     nama==="buih"?(n-kecil)*.19*(.54+.44*Math.sin(t*82)**2)*(1-u)**2:
     nama==="sapu"?lembut*.94*Math.sin(u*Math.PI)**3:
     .47*(Math.sin(2*Math.PI*(46*t+2.3*(1-Math.exp(-31*t))))+.6*lembut)*Math.exp(-8*t);
   y[i+offset]+=suara*Math.min(1,t*1200,(durasi-t)*200);
 }
}
const bytes=Buffer.alloc(y.length*2+44);
bytes.write("RIFF",0);bytes.writeUInt32LE(bytes.length-8,4);bytes.write("WAVEfmt ",8);
bytes.writeUInt32LE(16,16);bytes.writeUInt16LE(1,20);bytes.writeUInt16LE(1,22);
bytes.writeUInt32LE(rate,24);bytes.writeUInt32LE(rate*2,28);bytes.writeUInt16LE(2,32);
bytes.writeUInt16LE(16,34);bytes.write("data",36);bytes.writeUInt32LE(y.length*2,40);
y.forEach((a,i)=>bytes.writeInt16LE(Math.round(32767*Math.tanh(a)),44+2*i));
if(file.startsWith("public/"))mkdirSync("public",{recursive:true});
writeFileSync(file,bytes);console.log(file,y.length,"sampel",rate,"Hz");
