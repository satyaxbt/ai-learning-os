// Run from the extracted folder. Requires Chrome, Playwright and FFmpeg with libx264.
import { chromium } from "playwright";
import { existsSync,readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { once } from "node:events";
import { spawn, execFileSync } from "node:child_process";

const target = process.argv[3] || "hasil.mp4";
if (!/^[a-z0-9_-]+\.mp4$/i.test(target) || existsSync(target)) {
  throw new Error("Pilih nama file baru, misalnya node render.mjs 0 hasil-b.mp4");
}
if(!existsSync("produk.jpg") && !existsSync("produk.png"))throw Error("Sediakan produk.jpg atau produk.png di folder proyek.")
if(!existsSync("iklan.json"))throw Error("Lengkapi iklan.json lebih dulu.")
const video=existsSync("latar.mp4")
let folder=""
if(video){
  if(existsSync("latar.png"))throw Error("Pilih hanya latar.mp4 atau latar.png.")
  folder="bingkai-"+target.slice(0,-4)
  if(existsSync(folder))throw Error("Nama folder bingkai sudah ada. Pilih nama hasil baru.")
  const {mkdirSync}=await import("node:fs")
  mkdirSync(folder)
  execFileSync("ffmpeg",["-loglevel","error","-n","-stream_loop","-1","-i","latar.mp4","-an","-vf","scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,fps=24","-frames:v","480","-q:v","4",folder+"/%04d.jpg"],{stdio:"inherit"})
  console.log("Latar lokal disiapkan di",folder)
}
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  page.on("pageerror", error => console.error(error));
  const foto={}
 if(existsSync("produk.jpg"))foto.produk="data:image/jpeg;base64,"+readFileSync("produk.jpg").toString("base64")
 if(existsSync("produk.jpg")&&existsSync("produk.png"))throw Error("Pilih satu foto produk saja.")
 for(const key of ["produk","latar"])if(existsSync(key+".png"))foto[key]="data:image/png;base64,"+readFileSync(key+".png").toString("base64")
 await page.addInitScript(data=>{window.foto=data},foto)
 await page.goto(pathToFileURL("index.html").href);
  const count = await page.evaluate(() => window.projectReady);
  for(const [id,nama] of Object.entries({"teks":"waktu.csv","undangan":"acara.json","brand":"iklan.json","kalimat":"pesan.json","svg":"simpul.svg","web":"layar.json"})){
    if (existsSync(nama) && await page.locator("#"+id).count()) {
      const isi=readFileSync(nama,"utf8").replace(/^\uFEFF/,"");
      await page.evaluate(([key,s])=>window.impor(key,s),[id,isi]);
      console.log("Memakai",nama);
    }
  }
  if(await page.locator("#hening").count()&&process.argv[4]==="utuh")await page.uncheck("#hening");
  const versi=Number(process.argv[2]||0)
 if(!Number.isInteger(versi)||versi<0||versi>=Math.max(1,await page.locator('#pilihan button').count()))throw Error("Indeks versi di luar pilihan")
 await page.evaluate(i=>window.gaya(i),versi)
 if (!Number.isInteger(count) || count < 1) throw new Error("Check DATA.detik and the browser console");
  const encoder = spawn("ffmpeg", [
    "-nostdin","-n","-loglevel","error","-f","image2pipe","-framerate","24","-vcodec","png","-i","pipe:0",
    "-vf","scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
    "-c:v","libx264","-preset","fast","-crf","16","-threads","3","-colorspace","bt709","-color_primaries","bt709",
    "-color_trc","bt709","-movflags","+faststart",target,
  ], {stdio:["pipe","ignore","inherit"]});
  const done = once(encoder, "close");
  done.catch(error => console.error(error.message));
  encoder.stdin.on("error", error => console.error(error.message));
  try {
    for (let i=0;i<count;i++) {
      if(video){
        const src="data:image/jpeg;base64,"+readFileSync(folder+"/"+String(i+1).padStart(4,"0")+".jpg").toString("base64")
        await page.evaluate(async url=>pakai(url,"latar"),src)
      }
      const frame = await page.evaluate(f => window.renderFrame(f),i);
      if (encoder.stdin.destroyed) throw new Error("FFmpeg stopped. Check libx264 support");
      if (!encoder.stdin.write(Buffer.from(frame,"base64"))) await once(encoder.stdin, "drain");
    }
  } finally {
    encoder.stdin.end();
    const [code] = await done;
    if (code) throw new Error("Encoding failed with status "+code);
  }
  console.log("Tersimpan",target,count,"frames at 24 fps");
} finally {
  await browser.close();
}
