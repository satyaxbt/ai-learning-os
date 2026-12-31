// Node.js 24 + Git. Tidak memanggil model, menjalankan tes kiriman, commit, push, atau menghapus worktree.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const [aksi='rute',config='tugas.json']=process.argv.slice(2);
const t=JSON.parse(fs.readFileSync(config,'utf8'));
function syarat(ok,alasan){if(!ok)throw new Error(alasan)}
const git=(cwd,...args)=>execFileSync('git',['-c','core.quotepath=false',...args],{cwd,encoding:'utf8',maxBuffer:10_000_000});
const tulis=(file,text)=>fs.writeFileSync(file,text,{flag:'wx'});
const nama=s=>typeof s==='string'&&/^[a-z][a-z0-9-]{1,39}$/.test(s);
syarat(nama(t.id)&&nama(t.repo),'Gunakan ID dan nama repo lokal sederhana, misalnya menu-17 dan proyek.');
const repo=path.resolve(t.repo);
const dir=path.resolve('run-'+t.id),out=file=>path.join(dir,file);
const peran=t.tugas.map(x=>x.peran);
syarat(peran.length&&new Set(peran).size===peran.length&&peran.every(x=>nama(x)&&!['review','integrasi'].includes(x)),'Nama peran ganda atau tidak sah.');
const target=t.tugas.flatMap(j=>j.berkas);
syarat(target.length&&t.tugas.every(j=>j.berkas.length>0)&&target.every(p=>typeof p==='string'&&p.split('/').every(s=>/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(s))),'Isi jalur berkas biasa relatif terhadap repo.');
syarat(new Set(target.map(x=>x.toLowerCase())).size===target.length,'Konflik kepemilikan berkas. Tentukan satu penulis dahulu.');
const dipakai=new Set();
const rute=t.tugas.map(j=>{
 const agen=t.agen.find(a=>a.aktif&&a.peran.includes(j.peran)&&!dipakai.has(a.nama));
 if(agen)dipakai.add(agen.nama);
 return {...j,agen:agen?.nama||'manual',branch:'nurai/'+t.id+'-'+j.peran};
});
const biaya=t.anggaran;
syarat(['batasUSD','sudahUSD','cadanganUSD','maksSesi','sesiTerpakai'].every(x=>Number.isFinite(biaya[x])&&biaya[x]>=0),'Periksa nilai anggaran nonnegatif.');
const tahan=t.risiko!=='rendah'||biaya.sudahUSD+biaya.cadanganUSD>biaya.batasUSD||biaya.sesiTerpakai+dipakai.size>biaya.maksSesi;
function cekJalur(root,nama){
 let p=root;
 for(const bagian of nama.split('/')){
 p=path.join(p,bagian);
 syarat(!fs.lstatSync(p).isSymbolicLink(),'Tautan tidak diproses '+nama);
 }
 syarat(fs.statSync(p).isFile()&&fs.statSync(p).size<2_000_000,'Periksa tipe dan ukuran '+nama);
 return p;
}
function beda(folder){
 const rows=git(folder,'status','--porcelain=v1','--no-renames','--untracked-files=all','-z').split('\0').filter(Boolean);
 return rows.map(s=>s.slice(3)).sort()
}
console.log(t.id,'·',t.tujuan);
for(const j of rute)console.log(j.peran,'→',j.agen,'·',j.berkas.join(', '));
console.log('Review → orang lain, tanpa hak edit');
console.log(tahan?'TAHAN · cek risiko, batas sesi atau biaya.':'SIAP · periksa kuota aktual sebelum membuka sesi.');
if(aksi==='rute')process.exit(tahan?2:0);
syarat(!tahan,'Ruang tidak dibuat. Kembalikan ke pemilik anggaran.');
const base=git(repo,'rev-parse','HEAD').trim();
syarat(fs.realpathSync(repo)===fs.realpathSync(git(repo,'rev-parse','--show-toplevel').trim()),'Pilih akar repo, bukan subfolder.');
syarat(!beda(repo).length,'Bersihkan perubahan repo dasar melalui pemiliknya dahulu.');
const ikatan=JSON.stringify({base,t,rute},null,2);
if(aksi==='siapkan'){
 fs.mkdirSync(dir);
 tulis(out('rute.json'),ikatan);
 for(const j of rute){
 git(repo,'worktree','add','-b',j.branch,out(j.peran),base);
 tulis(out(j.peran+'.txt'),[
 'Tiket '+t.id+' · '+t.tujuan,'Basis '+base,
 'Kamu bertugas sebagai '+j.peran+'. Ubah hanya '+j.berkas.join(', ')+'.',
 'Kontrak bersama',...t.kriteria,j.instruksi,
 'Jangan mengubah Git, menambah dependensi, menjalankan layanan eksternal atau membuka rahasia.',
 'Laporkan berkas, keputusan, perintah yang benar-benar dijalankan, hasil, dan satu hal yang belum terbukti. Berhenti setelah satu draf.'
 ].join('\n'));
 }
 console.log('Folder kerja dan brief siap di run-'+t.id);
}else if(aksi==='review'){
 syarat(fs.readFileSync(out('rute.json'),'utf8')===ikatan,'HEAD atau konfigurasi berubah. Mulai tiket baru dari basis yang disepakati.');
 const files=[];
 for(const j of rute){
 const area=out(j.peran);
 syarat(git(area,'rev-parse','HEAD').trim()===base&&git(area,'branch','--show-current').trim()===j.branch,'Cabang atau commit berubah.');
 const perubahan=beda(area);
 syarat(JSON.stringify(perubahan)===JSON.stringify([...j.berkas].sort()),'Daftar berkas meleset pada '+j.peran+' · '+perubahan.join(', '));
 for(const p of perubahan)files.push([p,cekJalur(area,p)]);
 }
 const tahap=out('review');
 syarat(!fs.existsSync(tahap),'Review sudah ada. Pertahankan bukti lama dan buat tiket revisi baru.');
 git(repo,'worktree','add','--detach',tahap,base);
 for(const [p,asli] of files){
 const dest=path.join(tahap,p);
 const rel=path.relative(tahap,dest);
 let b=tahap;
 for(const seg of rel.split(path.sep)){b=path.join(b,seg);if(fs.existsSync(b))syarat(!fs.lstatSync(b).isSymbolicLink(),'Tujuan mengandung tautan.')}
 fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(asli,dest);
 }
 git(tahap,'add','-N','--',...target);
 git(tahap,'diff','--check');
 const patch=git(tahap,'diff','--binary','HEAD','--',...target);
 syarat(patch,'Tidak ada perubahan.');
 tulis(out('usulan.patch'),patch);
 git(repo,'apply','--check',out('usulan.patch'));
 const stat=git(tahap,'diff','--stat','HEAD','--',...target);
 tulis(out('serah-terima.md'),[
 '# '+t.id,'','Basis '+base,'','## Kepemilikan',...rute.map(j=>'- '+j.agen+' · '+j.branch+' · '+j.berkas.join(', ')),
 '','## Diff terperiksa Git',stat,'## Bukti yang masih wajib diisi',
 '- [ ] Peninjau independen dan tanggal','- [ ] Masukan, keluaran yang diharapkan dan hasil aktual',
 '- [ ] Perintah tes dan lokasi log','- [ ] Risiko tersisa dan langkah pemulihan',
 '- [ ] Pemakaian sesi atau biaya aktual','- [ ] Keputusan tertulis pemilik proyek'
 ].join('\n'));
 console.log(stat,'\nPatch siap diuji. Belum ada persetujuan.');
}else throw Error('Pilih rute, siapkan, atau review.');