// Run from the site directory. Copies only the 14 starter kits to a new working directory.
import {chromium} from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
const base='content/indonesia/systems/';
const folder=fs.mkdtempSync('research/id-systems/check-');
console.log(folder);
const browser=await chromium.launch({channel:'chrome'});
const list=process.argv.slice(2).map(Number);
try{
for(const id of list.length?list:[22,23,24,25,31,32,33,34,35,38,43,45,46,48]){
 const copy=folder+'/'+id;
 fs.cpSync(base+id+'/files',copy,{recursive:true});
 const p=await browser.newPage(),L=s=>p.locator(s),err=[];
 p.setDefaultTimeout(8000);
 p.on('pageerror',e=>err.push(e.message));
 p.on('console',m=>{if(m.type()==='error')err.push(m.text())});
 const cmd=(name,...args)=>execFileSync(name,args,{cwd:copy,encoding:'utf8',timeout:90000});
 const node=(...a)=>cmd(process.execPath,...a);
 const read=file=>fs.readFileSync(copy+'/'+file,'utf8');
 const probe=file=>JSON.parse(cmd('ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height,nb_frames','-of','json',file)).streams[0];
 async function save(s){
 const pending=p.waitForEvent('download',{timeout:31000});
 await (typeof s==='string'?L(s):s).click();
 const d=await pending,name=d.suggestedFilename();
 await d.saveAs(path.join(copy,name));
 assert(fs.statSync(path.join(copy,name)).size>5);
 return name;
 }
 await p.goto(pathToFileURL(copy+'/index.html').href);
 for(const [width,height] of [[320,720],[768,900],[1280,720]]){
 await p.setViewportSize({width,height});
 const over=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 assert(over<=1,'overflow '+id+' '+width+' '+over);
 }
 const btn=L('button').first();
 const png=async(s,w,h)=>{const meta=await sharp(copy+'/'+await save(s)).metadata();assert.equal(meta.width,w);assert.equal(meta.height,h)};
 if(id===22){
 await btn.click();assert.match(await L('#tes').innerText(),/3 \/ 3/);
 assert.match(node('gabung.mjs'),/pass 3/);
 assert.deepEqual(node('hasil/menu.mjs','  ES  ').trim().split(/\r?\n/),['Es kopi','Es jeruk']);
 assert.match(node('hasil/menu.mjs','soda'),/tidak ditemukan/);
 assert.equal(node('hasil/menu.mjs').trim().split(/\r?\n/).length,3);
 }
 if(id===23){
 await L('#isi').click();assert.equal(await L('#harga').inputValue(),'Rp12.500');
 await png(btn,1080,1350);
 await L('#baris').fill('Susu kurma\n\nSenin sore');await L('#isi').click();assert(await btn.isDisabled());
 }
 if(id===24){
 assert.match(node('pantau.mjs'),/Baru/);assert.match(node('pantau.mjs'),/Sama/);
 fs.writeFileSync(copy+'/contoh-feed.json',read('contoh-feed.json').replace('Periksa','Cek'));
 assert.match(node('pantau.mjs'),/Berubah/);
 await L('#masuk').fill(read('latihan.txt'));const f=await save('#simpan');assert.match(read(f).toLowerCase(),/berubah/);
 }
 if(id===25){
 await L('#lama').fill('Draf uji pilihan lo?');await L('#baru').fill('Kenapa?');
 assert.match(await L('#b').innerText(),/1 kata/);
 assert.match(read(await save('#skill')),/3 dari 3/);
 assert.equal(read(await save('#final')),'Kenapa?');assert.match(read(await save(btn)),/Draf uji pilihan/);
 }
 if(id===31){
 assert(await btn.isDisabled());for(const e of await L('input').all())await e.fill('2');
 assert.equal(read(await save(btn)).split('\n').length,3);
 }
 if(id===32){await L('#bata').click();assert.match(await L('#cmd').innerText(),/bata/);assert(await p.evaluate(()=>document.querySelector('img').naturalWidth===1080))}
 if(id===33){
 assert.equal(await L('canvas').count(),7);
 await png(btn,1080,1350);await save('#zip');
 cmd('python','-c','import zipfile,struct; z=zipfile.ZipFile("carousel.zip"); assert z.testzip() is None and len(z.namelist())==9 and all(struct.unpack(">II",z.read("slide-0%d.png"%i)[16:24])==(1080,1350) for i in range(1,8))');
 await L('#seri').fill('Judul panjang '.repeat(14));assert(await L('#zip').isDisabled());
 }
 if(id===34){
 await L('select').selectOption({index:1});await save(btn);
 assert.match(await L('pre').innerText(),/-ss 6/);
 await L('#awal').fill('2.25');await L('#pisah').fill('4.5');await L('#akhir').fill('7.25');
 await L('#pakai').click();assert.match(read(await save(btn)),/00:00:02,250 --> 00:00:05,000/);
 const args=(await L('pre').innerText()).split(' ').slice(1).map(x=>x.replaceAll('"',''));
 cmd('ffmpeg','-loglevel','error',...args);
 assert.equal(probe('hasil-sendiri.mp4').nb_frames,'150');
 }
 if(id===35){
 await L('#nama').fill('Botol,Ring,Karet,Tutup');await save('#rekam');
 const meta=probe('lapisan.webm');assert.equal(meta.height,840);assert.equal(meta.width,720);
 }
 if(id===38){
 await L('#judul').fill('Toko Utara 2027');await L('#unit').fill('Porsi tiap bulan');assert.match(read(await save('#tabel')),/Mei,92,92/);
 await save('#video');assert.equal(probe('menu.webm').width,1080);
 await L('textarea').fill('Bulan,rusak');assert(await L('#go').isDisabled());
 }
 if(id===43){
 node('tim.mjs');assert.equal(fs.readdirSync(copy+'/'+fs.readdirSync(copy).find(x=>x.startsWith('redaksi-'))).length,6);
 await L('#ide').fill('Apakah contoh laptop hilang?');await save('#unduh');
 node('tim.mjs','ide-baru.json');
 await L('#nama').fill('Peninjau lokal');await L('#salah').uncheck();assert(await L('#acc').isDisabled());
 await L('#valid').check();assert.match(read(await save('#acc')),/Peninjau lokal/);
 await L('#draf').fill('Teks diubah [R1]');assert(await L('#acc').isDisabled());
 }
 if(id===45){
 const box=await L('svg').boundingBox();
 await p.mouse.move(box.x+50,box.y+70);await p.mouse.down();await p.mouse.move(box.x+140,box.y+180,{steps:12});await p.mouse.up();
 assert.equal(await L('#gores path').count(),1);
 await save(btn);await png('#png',1520,1300);await L('#undo').click();assert.equal(await L('#gores path').count(),0);
 }
 if(id===46){
 await L('#reset').click();assert.match(await L('#baca').innerText(),/0°/);await save('#catat');await save('#pose');
 }
 if(id===48){
 await L('input[type=file]').setInputFiles(copy+'/warkop.obj');await L('#status').getByText(/bidang/).waitFor();
 await L('.row button').nth(2).click();await L('#putar').fill('97');
 await save('#unduh');await p.goto(pathToFileURL(copy+'/tur.html').href);
 await L('.row button').nth(2).click();assert.equal(await L('#putar').inputValue(),'97');
 await L('.row button').first().click();assert.match(await L('#status').innerText(),/model tertanam/);
 }
 assert.deepEqual(err,[]);
 console.log(id,'lulus');await p.close();
}
}finally{await browser.close()}