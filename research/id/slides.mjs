// Two offline presets for the editable Codex project.
import fs from "node:fs";
const dest='content/indonesia/studio/61/files/';
const source={
bisnis:[
['Studio Sela','Video demo fitur dalam 15 detik','Penawaran untuk tim produk Kasir Rintik','Jelaskan bahwa Rintik adalah aplikasi rekaan. Tanyakan fitur yang paling sering perlu dijelaskan ulang.'],
['Satu pertanyaan dari pemilik toko','Berapa gelas kopi susu yang terjual hari ini?','Tampilkan satu jalur dari daftar transaksi ke jumlah gelas. Lewati tur semua menu.','Tanyakan apakah pemilik biasanya mencari jumlah gelas atau omzet. Kalau yang dicari omzet, ganti contoh dan angka di seluruh adegan.'],
['Alur video mengikuti transaksi','15 detik','Pada adegan terakhir, tahan angka 24 gelas agar penonton sempat membacanya.','Catatan waktu memakai interval berurutan. Pastikan 24 adalah jumlah gelas pada data demo yang telah disaring, bukan jumlah transaksi.',[['0–3 detik','Pemilik menanyakan penjualan hari ini.'],['3–9 detik','Kasir memilih Kopi Susu dan filter Hari ini.'],['9–15 detik','Laporan menunjukkan 24 gelas.']]],
['Harga produksi untuk satu video','Rp1.200.000','Paket mencakup satu video vertikal dan satu kali revisi teks. Versi bahasa lain perlu penawaran terpisah.','Biaya simulasi untuk latihan. Cocokkan dengan tarif dan jam kerja studio sebelum memakai contoh ini.',[['Penulisan naskah','Rp200.000'],['Rekaman dan animasi','Rp800.000'],['Revisi dan ekspor','Rp200.000']]],
['Jadwal setelah bahan lengkap','3 hari kerja','Hari pertama dimulai setelah tim produk menyediakan akses demo dan menyetujui naskah.','Tunjuk satu pengambil keputusan. Bila akses belum tersedia, jangan mulai menghitung tiga hari.',[['Hari 1','Rekam alur dengan data simulasi.'],['Hari 2','Kirim potongan pertama untuk ditinjau.'],['Hari 3','Perbaiki teks dan serahkan MP4.']]],
['Keputusan untuk pekan ini','Setujui satu video uji','Pilih fitur laporan penjualan, tunjuk satu peninjau dan tentukan kapan akses demo siap.','Minta konfirmasi tertulis untuk satu video, anggaran dan tanggal mulai. Jangan menjanjikan kenaikan penjualan.']
],
pelajar:[
['Statistika di kelas','Berapa lama kita belajar?','Rata-rata dan median dari lima catatan waktu','Ajak teman sekelas memilih angka yang kira-kira mewakili kelompok. Data ini simulasi.'],
['Lima catatan setelah pulang sekolah','Waktu belajar, dalam menit','Empat siswa belajar paling lama 15 menit. Satu siswa belajar 80 menit.','Semua durasi berasal dari satu sore yang sama. Ajak kelas menaksir rata-rata sebelum berpindah halaman.',[10,10,10,15,80]],
['Rata-rata memperhitungkan setiap menit','25 menit','Jumlah waktunya 125 menit. Bagilah dengan jumlah siswa, yaitu lima.','Tulis 10 + 10 + 10 + 15 + 80 di papan. Tanyakan berapa siswa yang durasinya tepat 25 menit.'],
['Median berada di tengah urutan','10 menit','Urutkan lima durasi dari yang terpendek. Nilai pada posisi ketiga adalah median.','Tanyakan mengapa posisi ketiga tetap di tengah meski nilainya sama dengan dua posisi pertama.',[10,10,10,15,80]],
['Jika siswa kelima belajar 20 menit','Rata-rata turun 12 menit','Total waktu berkurang 60 menit. Rata-rata berubah dari 25 ke 13 menit, sedangkan median tetap 10 menit.','Ajak kelas menghitung 65 dibagi 5. Tekankan bahwa ini skenario kedua.',[['','Awal','Skenario kedua'],['Total','125 menit','65 menit'],['Rata-rata','25 menit','13 menit'],['Median','10 menit','10 menit']]],
['Ukuran mana yang kamu pilih?','Tergantung pertanyaannya','Untuk mengetahui waktu belajar siswa di posisi tengah, pilih median. Untuk membagi total waktu secara merata, gunakan rata-rata.','Latihan penutup. Ubah 80 menjadi 30 menit. Totalnya 75, rata-rata 15 dan median 10 menit.']
]};
const style=String.raw`
*{box-sizing:border-box}body{background:#101626;color:#fcfcfa;font-family:Arial,sans-serif;margin:0}main{width:min(100%,1200px);margin:auto}nav,footer{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 12px;flex-wrap:wrap}button,select{background:#293349;border:1px solid #596278;color:inherit;font:inherit;padding:10px 13px;border-radius:7px;cursor:pointer}button:disabled{opacity:.46;cursor:default}button:hover:not(:disabled),select{background:#394865}article{container-type:inline-size}section{position:relative;background:var(--paper);color:var(--ink);width:100%;aspect-ratio:16/9;overflow:hidden;padding:4.4cqw 5cqw;display:flex;flex-direction:column;justify-content:center;gap:2.3cqw}body{--ink:#12253f;--paper:#f6f4e9;--main:#153fb7;--pop:#c2ed7d}body.pelajar{--ink:#232d26;--paper:#fbf5e6;--main:#13564c;--pop:#f9cb4a}section[hidden]{display:none}small{font-size:1.25cqw;display:flex;justify-content:space-between;position:absolute;bottom:2.4cqw;left:5cqw;right:5cqw}h1,h2,p{margin:0;overflow-wrap:anywhere;text-wrap:pretty}h2{font-size:3.3cqw;letter-spacing:-.045em;position:absolute;top:4.4cqw;left:5cqw;right:4cqw}h1{font-size:6cqw;letter-spacing:-.06em;line-height:1.04;max-width:89cqw;text-wrap:balance;color:var(--main)}p{max-width:72cqw;line-height:1.34;font-size:2.55cqw}section.cover,section.end{background:var(--main);color:var(--paper)}.cover h1,.end h1{color:var(--paper)}.cover h1,.cover p{max-width:49cqw}.cover p{font-size:2.15cqw;max-width:42cqw}.cover h2{font-size:2.1cqw}.cover img{position:absolute;right:0;top:0;width:44%;height:100%;object-fit:contain;background:var(--pop);padding:3cqw}section.with-data{padding-top:10cqw;gap:1.8cqw}.with-data h1{font-size:4.1cqw}.with-data p{font-size:2cqw;max-width:86cqw}table{border-collapse:collapse;font-size:2.15cqw}td{border-top:1px solid #26355466;padding:1.15cqw 0}td:first-child{font-weight:700;width:24%}td.num{text-align:right}aside{background:#233149;padding:20px;line-height:1.6}aside[hidden]{display:none}.bars{display:grid;gap:1.2cqw;font-size:2cqw}.bars div{display:flex;align-items:center;gap:1.2cqw}.bars i{height:2.5cqw;background:var(--main)}.bars .focus{background:#d36523}summary{cursor:pointer;padding:14px}details{padding:4px 14px 26px}label{display:block;margin:12px 0}textarea{font:inherit;width:100%;display:block;padding:10px;margin:4px 0;resize:vertical}output{color:#ffe390} @page{size: 13.333333in 7.5in;margin:0}@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}main{width:100%;max-width:none}nav,footer,aside,details,output{display:none}section,section[hidden]{display:flex;break-after:page;height:7.5in}section:last-child{break-after:auto}}
`;
const logic=()=>{
let page=0;const q=s=>document.querySelector(s),label=()=>q('select').value,data=()=>items[label()],el=(tag,s='')=>{const e=document.createElement(tag);e.textContent=s;return e};
function draw(){
 const k=label();document.body.className=k;const root=q('article');root.replaceChildren();
 data().forEach(([heading,title,body,,exhibit],i)=>{
 const slide=el('section');slide.hidden=i!==page;slide.className=i===0?'cover':exhibit?'with-data':i===data().length-1?'end':'';
 if(!i){const img=el('img');img.alt='';img.src=art[k];slide.append(img)}
 const h=el('h2',heading);slide.append(h,el('h1',title));
 if(exhibit){
 if(typeof exhibit[0]==='number'){const graph=el('div');graph.className='bars';exhibit.forEach((v,j)=>{const b=el('div','ABCDE'[j]);const bar=el('i');bar.style.width=80*(v/Math.max(...exhibit))+'%';if(i===3&&j===2)bar.className='focus';b.append(bar,el('b',String(v)));graph.append(b)});slide.append(graph)}
 else {const table=el('table');for(const row of exhibit){const tr=el('tr');for(const [idx,v] of row.entries()){const td=el('td',v);if(idx&&(v.startsWith('Rp')||row.length===3))td.className='num';tr.append(td)}table.append(tr)}slide.append(table)}
 }
 slide.append(el('p',body));const foot=el('small','NuraiLabs  /  '+(k==='bisnis'?'Penawaran fiktif':'Data simulasi'));if(i)foot.append(el('b','0'+(i+1)));slide.append(foot);root.append(slide)
 });
 const curr=data()[page];q('aside').textContent=curr[3];q('strong').textContent=(page+1)+' / '+data().length;
 q('#prev').disabled=!page;q('#next').disabled=page===data().length-1;
 document.querySelectorAll('textarea').forEach((t,i)=>t.value=i===4?(curr[4]?JSON.stringify(curr[4],null,2):''):curr[i]);
 const a=q('section:not([hidden])'),b=a.querySelector('p').getBoundingClientRect(),c=a.querySelector('h2').getBoundingClientRect(),h=a.querySelector('h1').getBoundingClientRect();
 q('output').textContent=c.bottom>h.top||b.bottom>a.querySelector('small').getBoundingClientRect().top||a.scrollWidth>a.clientWidth+1?'Teks terlalu panjang. Pendekkan sebelum ekspor.':'';
}
q('select').onchange=()=>{page=0;draw()};q('#next').onclick=()=>{page++;draw()};q('#prev').onclick=()=>{page--;draw()};q('#notes').onclick=()=>q('aside').hidden=!q('aside').hidden;
document.onkeydown=e=>{if(e.target.matches('textarea,select,input'))return;if(e.key==='ArrowRight')q('#next').click();if(e.key==='ArrowLeft')q('#prev').click()};
function validate(rows){
 if(!Array.isArray(rows)||rows.length!==6)throw Error('Perlu enam slide dalam satu array JSON.');
 rows.forEach((row,i)=>{
 const fail=why=>{throw Error('Slide '+(i+1)+' • '+why)};
 if(!Array.isArray(row)||![4,5].includes(row.length)||row.slice(0,4).some(x=>typeof x!=='string'||!x.trim()))fail('Isi topik, judul, uraian dan catatan.');
 if(row.length===4)return;
 const grid=row[4];
 if(i===0||i===5||!Array.isArray(grid)||!grid.length)fail('Letakkan grafik atau tabel di halaman 2 sampai 5.');
 if(typeof grid[0]==='number'){
 if(grid.length>5||!grid.every(x=>Number.isFinite(x)&&x>=0)||Math.max(...grid)===0)fail('Grafik memerlukan 1–5 angka nonnegatif dan sedikitnya satu nilai positif.');
 }else if(grid.length>4||!grid.every(r=>Array.isArray(r)&&[2,3].includes(r.length)&&r.length===grid[0].length&&r.every(x=>typeof x==='string')))fail('Tabel perlu 2–3 kolom teks dan maksimal 4 baris sama lebar.');
 })
}
q('#import').onchange=async e=>{
 try{
 const f=e.target.files[0];if(!f)return;
 const next=JSON.parse((await f.text()).replace(/^\uFEFF/,''));validate(next);
 items[label()]=next;page=0;draw();if(!q('output').textContent)q('output').textContent='Enam slide dimuat. Cek kembali angka dan sumber di tiap halaman.';
 }catch(err){q('output').textContent='Impor gagal. '+err.message}finally{e.target.value=''}
};
q('#update').onclick=()=>{
 const next=data().slice(),row=Array.from(document.querySelectorAll('textarea')).slice(0,4).map(t=>t.value.trim());
 try{if(q('#grid').value.trim())row.push(JSON.parse(q('#grid').value));next[page]=row;validate(next);items[label()]=next;draw()}
 catch(err){q('output').textContent='Perubahan belum diterapkan. '+err.message}
};
q('#save').onclick=()=>{const a=el('a');a.download='slide-'+label()+'.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(data(),null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)};
q('#standalone').onclick=()=>{
 const html=document.documentElement.cloneNode(true);
 html.querySelector('article').replaceChildren();
 html.querySelector('aside').textContent='';
 html.querySelector('aside').hidden=true;
 html.querySelector('details').open=false;
 html.querySelector('output').textContent='';
 html.querySelector('#print').hidden=false;
 for(const option of html.querySelectorAll('option'))if(option.value!==label())option.remove();
 const script=Array.from(html.querySelectorAll('script')).at(-1);for(const other of html.querySelectorAll('script'))if(other!==script)other.remove();
 const literal=JSON.stringify({[label()]:data()}).replaceAll('<','\\u003c');
 script.textContent='const items='+literal+script.textContent.slice(script.textContent.lastIndexOf(','+'art={'));
 const a=el('a');a.download='presentasi-'+label()+'.html';a.href=URL.createObjectURL(new Blob(['<!doctype html>'+html.outerHTML],{type:'text/html;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
q('#print').onclick=()=>window.print();
if(window!==window.top)q('#print').hidden=true;
draw();
};
const art=Object.fromEntries([['bisnis','camera'],['pelajar','study']].map(([k,n])=>[k,'data:image/webp;base64,'+fs.readFileSync('public/studio/'+n+'.webp').toString('base64')]));
fs.writeFileSync(dest+'index.html','<!doctype html><html lang="id"><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><title>Studio presentasi Nurai</title><style>'+style+'</style><main><nav><select aria-label="Contoh"><option value="bisnis">Bisnis</option><option value="pelajar">Pelajar</option></select><button id="notes">Catatan pembicara</button><button id="print">Cetak / PDF</button></nav><article></article><footer><button id="prev">← Kembali</button><strong></strong><button id="next">Lanjut →</button></footer><aside hidden></aside><output role="alert"></output><details><summary>Edit slide ini</summary><label>Topik<textarea></textarea></label><label>Judul utama<textarea></textarea></label><label>Penjelasan<textarea></textarea></label><label>Catatan pembicara<textarea></textarea></label><label>Grafik atau tabel JSON untuk slide 2–5. Kosongkan untuk menghapus.<textarea id="grid" rows="5"></textarea></label><button id="update">Terapkan</button> <button id="standalone">Simpan HTML</button> <button id="save">Unduh data slide</button><label>Muat JSON enam slide ke jalur aktif<input type=file style="display:block;max-width:100%" id="import" accept=".json"></label><p style="font-size:16px;margin-top:16px">Simpan pekerjaan sebelum impor. Terapkan dulu sebelum pindah slide. Simpan HTML agar hasil edit bisa dibuka lagi. Unduh JSON untuk diteruskan ke Codex. Gunakan index.html di luar demo untuk mencetak.</p></details></main><script>const items='+JSON.stringify(source)+',art='+JSON.stringify(art)+';('+logic.toString()+')()</script></html>');
for(const [k,v] of Object.entries(source))fs.writeFileSync(dest+k+'.json',JSON.stringify(v,null,2));
fs.writeFileSync(dest+'bahan.csv','mode,item,nilai,satuan\nbisnis,Naskah,200000,IDR\nbisnis,Rekaman dan animasi,800000,IDR\nbisnis,Revisi dan ekspor,200000,IDR\npelajar,A,10,menit\npelajar,B,10,menit\npelajar,C,10,menit\npelajar,D,15,menit\npelajar,E,80,menit\n');
