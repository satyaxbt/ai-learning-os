const cases={
  "36": [
    "rem36.jpg",
    458,
    258,
    [
      32,
      96,
      163,
      201,
      320,
      403
    ],
    "Pada f320 panel lama memotong ujung kata hasil. Ukuran judul kini 70 px. Label kiri masuk lagi sesudah panel selesai menyapu layar. Angka 70 perlu diuji ulang bila panjang kata berubah."
  ],
  "38": [
    "rem38.jpg",
    458,
    258,
    [
      32,
      96,
      163,
      201,
      320,
      403
    ],
    "Pada f163 dan f320 nama menu yang berpapasan sulit dipisahkan. Versi kedua meredupkan label ketika jarak kurang dari 0,56 slot. Cek angka persis pada f150 dan f360, bukan dari interpolasi di antara dua bulan."
  ],
  "40": [
    "rem40.jpg",
    458,
    258,
    [
      32,
      96,
      163,
      201,
      320,
      403
    ],
    "Pada f403 lingkaran terang mengganggu kata senja. Pusat matahari dipindah ke kanan. Pantulan air ikut dipindah sehingga penonton tidak memerlukan bayangan teks yang berat."
  ],
  "64": [
    "rem64.jpg",
    530,
    298,
    [
      30,
      89,
      144,
      262
    ],
    "Bandingkan f262. Tracking awal −14 px membuat beberapa huruf menyatu. Versi uji kedua memakai −8 px, ukuran nama 169 px, dan menggeser pusat Cangkang sembilan piksel ke kanan di posisi akhir. Jangan memindahkan titik hijau sebelum memastikan kerning terbaca."
  ],
  "65": [
    "kipas.jpg",
    540,
    304,
    [
      22,
      84,
      136,
      216
    ],
    "Label Pelindung pada f136 semula menimpa kisi. Radius kamera horizontal diubah dari 10,2 ke 11,35 dan baseline label dari y632 ke y654. Komponen sekarang tetap terhubung ke teksnya lewat garis."
  ],
  "66": [
    "manim.jpg",
    536,
    302,
    [
      122,
      210,
      272,
      435
    ],
    "Di f210 semua juring semula bertumpuk karena lintasan dari dua sisi saling silang. Pemetaan j sekarang membalik urutan kelompok atas dan mengangkat dua baris ke sisi berlawanan. Luas sektor tetap sama."
  ],
  "67": [
    "kalatest/cek.png",
    570,
    321,
    [
      0,
      42,
      93,
      179
    ],
    "Frame Blender dihitung mulai 1. Bandingkan f43 dan f180. Lantai licin pada uji pertama memantulkan kotak lampu dan garis logo menempel. Versi final memakai roughness Panggung 0,67 dengan coat nol serta spasi logo 1,08. Lensa B berubah dari 52 ke 45 mm untuk memberi ruang pada gerak jeruk."
  ],
  "68": [
    "analisis/linear.mp4",
    530,
    298,
    [
      20,
      42,
      67,
      92
    ],
    "Kontrol linear dibuat oleh pembanding.py. F20–62 memakai garis lurus tanpa mundur atau melewati titik akhir. Versi terukur mengambil kurva dari kurva.csv. Bandingkan luas cincin saat f20 dan posisi panah saat f67. Semua bentuk, warna dan jumlah elemen tetap sama."
  ]
}

import sharp from "sharp"
import {execFileSync} from "node:child_process"
import {join,resolve} from "node:path"
import {writeFileSync,appendFileSync,readFileSync} from "node:fs"
async function sheet(src,frames,w,h,out){
 const cells=[]
 for(const [i,k] of frames.entries()){
 const png=execFileSync("ffmpeg",["-loglevel","error","-i",src,"-vf","select=eq(n\\,"+k+"),scale="+w+":"+h,"-frames:v","1","-f","image2pipe","-vcodec","png","-"],{maxBuffer:10*1024*1024})
 cells.push({input:png,left:i%2*w,top:Math.floor(i/2)*h})
 }
 await sharp({create:{width:w*2,height:h*Math.ceil(frames.length/2),channels:3,background:"#0D1C25"}}).composite(cells).webp({quality:91}).toFile(out)
}
for(const a of Object.keys(cases)){
 const id=+a,[file,w,h,frames,why]=cases[a]
 const base=resolve("../../content/indonesia",id===38?"systems":"motion",a),dir=join(base,"files/breakdown")
 const slug=JSON.parse(readFileSync(join(base,"guide.json"),"utf8")).slug
 if(id===68)await sheet("qa/"+file,frames,w,h,join(dir,"linear.webp"))
 else await sharp("qa/"+file).webp({quality:91}).toFile(join(dir,"uji-awal.webp"))
 await sheet(id===68?"qa/analisis/arah-baru.mp4":join(base,"preview.mp4"),frames,w,h,join(dir,"revisi.webp"))
 const awal=id===68?"linear.webp":"uji-awal.webp"
 const desc=["# "+(id===68?"Uji kurva dan kontrol linear":"Perbandingan revisi"),"","Lihat "+awal+" dan revisi.webp pada ukuran yang sama. Urutan frame dari kiri atas ke kanan bawah adalah "+frames.map(f=>f+(id===67?1:0)).join(", ")+".","",why,"","![Awal]("+awal+")","","![Hasil](revisi.webp)","",id===68?"Jalankan pembanding.py setelah bedah.py untuk membuat ulang kontrol linear.":"Empat file shot-*.webp di folder ini adalah cuplikan tambahan dari render final pada 12,5%, 34%, 61% dan 90% durasi."].join("\n")
 writeFileSync(join(dir,"CATATAN.md"),desc)
 const doc=join(base,"files/ARAH-GERAK.md")
 if(!readFileSync(doc,"utf8").includes("breakdown/CATATAN.md")){
  appendFileSync(doc,"\n\n## Uji perubahan\n\n"+why+"\n\n[Buka perbandingan frame](breakdown/CATATAN.md).\n\n## Memakai skill proyek\n\nBaca [instruksi agen](skills/"+slug+"/SKILL.md) dahulu. Kamu bisa meminta Claude Code membaca file tersebut langsung. Untuk menjadikannya perintah proyek, salin folder skills/"+slug+" ke .claude/skills/"+slug+" di dalam satu proyek ini. Periksa kembali isinya, buka Claude Code di direktori proyek, lalu ketik /"+slug+". Cek biaya sesi dan tinjau diff sebelum eksekusi. [Dokumentasi skills](https://code.claude.com/docs/en/skills).\n")
 }
 console.log(a,"OK")
}
