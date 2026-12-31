import fs from "node:fs";
const root="content/indonesia/studio/";
const styles=String.raw`
*{box-sizing:border-box}body{margin:0;background:#edf0f6;color:#112647;font:16px/1.47 system-ui,Arial,sans-serif}header,main,footer{max-width:1120px;margin:auto}header{background:var(--brand);color:white;margin-top:24px;padding:30px 4%;border-radius:18px 18px 0 0;position:relative;overflow:hidden}header img{position:absolute;right:3%;height:90%;max-width:18%;object-fit:contain;top:5%}header p{margin-bottom:0;color:white}header>*{max-width:80%}h1,h2,h3,p{overflow-wrap:anywhere}h1,h2{letter-spacing:-.04em;line-height:1.15}h1{margin:.2em 0;font-size:clamp(31px,4vw,48px)}h2{margin:12px 0 18px}small,b{font-weight:700}small{font-size:12px;letter-spacing:.08em}main{display:grid;grid-template-columns:minmax(0,47%) minmax(0,53%);align-items:start;background:white}section,aside{min-width:0;padding:28px 7%}aside{position:sticky;top:0;background:#f8fafc;max-height:100vh;overflow:auto}label{display:block;font-size:14px;font-weight:650;margin-bottom:14px}input,select,textarea,button{font:inherit;color:inherit;padding:10px 12px;border:1px solid #a5b2c6;border-radius:8px;background:white;max-width:100%;margin-top:5px}input,textarea,select{display:block;width:100%;font-weight:400;font-size:16px}textarea{resize:vertical;min-height:84px;font-size:15px}button{cursor:pointer;margin:4px 6px 4px 0;font-weight:650;font-size:14px}button:hover{border-color:var(--brand)}button.primary{color:white;background:var(--brand);border-color:var(--brand)}button:disabled{opacity:.44;cursor:not-allowed}output{display:block;white-space:pre-wrap;overflow-wrap:anywhere;font-size:17px;margin:14px 0 20px;line-height:1.6}output:first-line{color:var(--brand);font-size:1.25em;font-weight:750}footer{padding:20px 4%;color:#334562;font-size:14px}summary{cursor:pointer;padding:12px 0}details{margin-top:14px;border-top:1px solid #d7e0ec}article{white-space:pre-wrap;overflow-wrap:anywhere;margin:5vw auto;max-width:780px;background:white;padding:5%;border-radius:16px;border-top:10px solid var(--brand);font-size:18px;line-height:1.7}article button{margin-top:12px}article h2{margin-top:28px}a{color:var(--brand)}@media(max-width:760px){header{margin-top:0;border-radius:0;padding:24px 5%}main{display:block}section,aside{padding:20px 5%}aside{position:static;max-height:none}header img{height:60%}header p{max-width:none}article{margin:0}}@media print{body,article{background:white}article{margin:0 auto;padding:0;border:0}button,details,form{display:none}h1,h2{break-after:avoid}p{break-inside:avoid}}
`;
function work(spec,generate,style){
 const $=s=>document.querySelector(s);
 const element=(tag,text)=>{const e=document.createElement(tag);e.textContent=text??'';return e};
 const out=$('output'),bar=$('#buttons'),form=$('form');
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const json=s=>JSON.stringify(s,null,2);
 const date=s=>new Date(s).toISOString().slice(0,10);
 const check=(ok,why)=>{if(!ok)throw Error(why)};
 const rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
 const lines=s=>s.trim().split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 const rows=(text,n)=>lines(text).map((row,i)=>{const r=row.split('|').map(s=>s.trim());check(r.length===n&&r.every(Boolean),'Baris '+(i+1)+' harus berisi '+n+' bagian. Gunakan pemisah | dan isi semua kolom.');return r});
 const num=(s,positive=false,int=false)=>{check(/^\d+(?:\.\d+)?$/.test(String(s))&&Number.isFinite(Number(s))&&Number(s)<=1e11&&(!positive||Number(s)>0)&&(!int||Number.isInteger(+s)),'Cek angka “'+s+'”. '+(int?'Gunakan bilangan bulat. ':'Gunakan titik untuk desimal. ')+(positive?'Nilai harus positif.':''));return Number(s)};
 const uniq=xs=>check(new Set(xs).size===xs.length,'ID ganda ditemukan. Pakai satu baris per ID.');
 const html=(title,content,extra='')=>'<!doctype html><html lang=id><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><style>:root{--brand:'+spec.color+'}'+style+'</style><body><article><h1>'+esc(title)+'</h1>'+esc(content)+extra+'</article></body></html>';
 const download=(name,body)=>{const a=element('a');a.href=URL.createObjectURL(new Blob([body],{type:'application/octet-stream'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
 const button=(label,action)=>{const b=element('button',label);b.onclick=action;return b};
 const inputs=spec.fields.map(([label,val,kind],i)=>{
 const l=element('label',label);const x=element(Array.isArray(kind)?'select':kind==='area'?'textarea':'input');x.name='field'+i;
 if(Array.isArray(kind))for(const choice of kind)x.add(new Option(choice,choice));
 if(kind==='area')x.rows=Math.min(9,Math.max(3,lines(val).length+1));
 if(typeof val==='number'){x.type='number';x.min='0';x.step='any'}
 x.required=true;x.value=String(val);l.append(x);form.append(l);return x
 });
 const values=()=>inputs.map((x,i)=>{check(x.value.trim().length,'Lengkapi '+spec.fields[i][0]+'.');return x.type==='number'?num(x.value):x.value.trim()});
 function render(){bar.replaceChildren();
 try{const vs=values();const result=generate(vs,{rp,lines,rows,num,check,uniq,json,html,esc,date});
 out.textContent=result.text;
 for(const [name,body] of Object.entries(result.files)){const b=button('Unduh '+name,()=>download(name,body));if(!bar.childNodes.length)b.className='primary';bar.append(b)}
 $('#data').disabled=false;
 }catch(e){out.textContent='Belum bisa diekspor\n'+e.message;$('#data').disabled=true}
 }
 form.oninput=render;form.onsubmit=e=>e.preventDefault();
 $('#data').onclick=()=>download('isian-'+spec.id+'.json',json({nomor:spec.id,isian:values()}));
 $('#reset').onclick=()=>{inputs.forEach((x,i)=>x.value=spec.fields[i][1]);render()};
 $('#open').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;const data=JSON.parse(await file.text());
 check(data.nomor===spec.id&&Array.isArray(data.isian)&&data.isian.length===inputs.length,'File bukan data isian untuk workflow ini.');
 inputs.forEach((x,i)=>x.value=data.isian[i]);render()
 }catch(err){out.textContent='Isian belum dimuat. '+err.message;bar.replaceChildren()}finally{e.target.value=''}};
 if(spec.load!==undefined){
 const l=element('label','Muat berkas teks untuk '+spec.fields[spec.load][0]);const f=element('input');f.type='file';f.accept='.txt,.csv,.md,.vtt';f.onchange=async()=>{if(f.files.length){inputs[spec.load].value=await f.files[0].text();render()}};l.append(f);form.before(l)
 }
 render()
}
function kit(id,name,subtitle,fields,fn,load){
 const colors=['#143bbc','#064c47','#70284d','#3f318d','#753b19'],i=id%5,color=colors[i];
 const image=fs.readFileSync('public/studio/'+['camera','computer','lamp','robot','study'][i]+'-sm.webp','base64');
 const spec={id,fields,color,load};
 const files=root+id+'/files/';
 fs.writeFileSync(files+'contoh-isian.json',JSON.stringify({nomor:id,isian:fields.map(f=>f[1])},null,2));
 fs.writeFileSync(files+'index.html','<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+name+'</title><style>:root{--brand:'+color+'}'+styles+'</style><body><header><small>NURAI / '+id+' &nbsp; ALAT KERJA</small><h1>'+name+'</h1><p>'+subtitle+'</p><img alt="" src="data:image/webp;base64,'+image+'"></header><main><section><form></form><details><summary>Simpan atau buka isian</summary><button id="data">Simpan isian</button><button id="reset">Kembali ke contoh</button><label>Buka isian JSON<input id="open" type="file" accept=".json"></label></details></section><aside><small>HASIL BERDASARKAN ISIAN</small><output aria-live="polite"></output><div id="buttons"></div></aside></main><footer>Ganti data contoh dengan datamu, lalu simpan isian sebelum menutup tab. Semua data diproses di perangkatmu.</footer><script>('+work.toString()+')('+JSON.stringify(spec)+','+fn.toString()+','+JSON.stringify(styles)+')</script></body></html>');
}
kit(41,'Studio satu orang','Hitung slot produksi, lalu buat halaman penawaran dengan formulir pesanan.',[
 ['Nama studio','Studio Sela'],['Jasa','Video demo fitur 15 detik'],['Isi paket','MP4 vertikal 1080 × 1920 dan satu revisi teks. Tiga hari kerja sejak aset lengkap.'],['Jam produksi bersih per minggu',24],['Jam per pesanan',8],['Harga per paket (Rp)',1200000],['Order diminta',4],['Kontak penerima brief','Pemilik Studio Sela'],['Tautan portofolio HTTPS atau tanda -','-']
],([studio,service,scope,h,t,p,n,contact,link],{rp,num,html,esc,check})=>{
 const slots=Math.floor(h/num(t,true)),accept=Math.min(slots,num(n,true,true));num(p,true,true);check(link==='-'||/^https:\/\/[^\s]+$/i.test(link),'Gunakan tautan portofolio HTTPS atau tanda -.');
 const offer=service+'\n'+scope+'\n\n'+rp(p)+' per paket. Ketersediaan saat dibuat: '+slots+' slot per minggu. Minta konfirmasi jadwal sebelum memesan.';
 function order(){document.querySelector('form').onsubmit=e=>{e.preventDefault();const data=[...new FormData(e.target)].map(([k,v])=>k+' — '+v).join('\n');const a=document.createElement('a');a.download='brief.txt';a.href=URL.createObjectURL(new Blob([document.querySelector('#info').textContent+'\n\n'+data],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}}
 const form=(link==='-'?'':'<p><a rel="noreferrer" href="'+esc(link)+'">Lihat portofolio</a></p>')+'<h2>Pesan proyek</h2><p>Unduh brief dan kirim sendiri ke '+esc(contact)+'.</p><form>'+['Nama dan kontak','Fitur atau kebutuhan','Pengguna sasaran','Bahan yang boleh dipakai','Jumlah dan ukuran file','Tenggat beserta zona waktu','Pemberi persetujuan'].map(x=>'<label>'+x+'<input required name="'+x+'"></label>').join('')+'<button class="primary">Unduh brief</button></form><script>('+order.toString()+')()<\/script>';
 const internal=slots+' slot per minggu\n\nTerima '+accept+' dari '+n+' order. Negosiasikan '+(n-accept)+' sisanya.\nNilai kotor minggu ini '+rp(p*accept)+'.\nJam yang tersisa '+(h-t*accept)+'.';
 return{text:internal+'\n\n'+offer,files:{'penawaran.html':html(studio,'','<div id="info">'+esc(offer)+'</div>'+form),'kapasitas.txt':internal}}
});
kit(42,'Buku calon klien','Satu baris per tim. Pakai tanda | untuk memisahkan lima bagian.',[
 ['Tim | sumber dan tanggal | fitur | pertanyaan | status (uji atau tunggu)','Rintik | Catatan demo 12 Mei | filter per menu | Berapa kopi susu yang laku hari ini? | uji\nLaci | Catatan stok 15 Mei | stok minimum | Barang mana yang habis duluan? | uji\nSore | Rekaman 16 Mei | pilih kursi | Meja dekat jendela masih ada? | tunggu','area'],['Tawaran','video 15 detik'],['Nama pengirim','Nara']
],([s,service,by],{rows,check,uniq})=>{
 const r=rows(s,5);uniq(r.map(a=>a[0].toLowerCase()));uniq(r.map(a=>a[3].toLowerCase()));let pass=0;
 const letters=r.map(([n,,f,q,test])=>{check(['uji','tunggu'].includes(test),'Kolom terakhir hanya uji atau tunggu.');if(test==='tunggu')return n+' — TAHAN sampai fitur dicoba sendiri.';pass++;return 'Halo tim '+n+'! Saya '+by+'. Setelah mencoba '+f+', saya ingin mengusulkan '+service+' yang menjawab “'+q+'” Boleh saya kirim sketsa tiga adegannya?'}).join('\n\n');
 const brief=r.map(([n,source,f,q,test])=>[n+' / '+test,source,'0–3 dtk • '+q,'3–9 dtk • rekam '+f,'9–15 dtk • tahan hasil yang sudah diverifikasi.'].join('\n')).join('\n\n');
 return{text:pass+' draf dari '+r.length+' tim\n\n'+letters,files:{'draf-pesan.txt':letters,'bukti-dan-sketsa.md':brief}}
},0);
kit(44,'Proposal produksi video','Salin hasil transkripsi, konfirmasi lingkup, lalu unduh proposal yang bisa dicetak.',[
 ['Klien dan judul','Kasir Rintik / Demo menu'],['Transkrip berizin','Reels sama YouTube ya, Jumat depan. Sekalian versi Inggris bisa?','area'],['Rasio, pisahkan dengan koma','9:16, 16:9'],['Bahasa','Belum jelas',['Belum jelas','Indonesia','Indonesia dan Inggris']],['Harga dasar (Rp)',1200000],['Per rasio tambahan (Rp)',250000],['Adaptasi bahasa sekali (Rp)',350000],['Tenggat yang disepakati dan zona waktu','Belum disepakati'],['Ruang lingkup','Durasi 15 detik. Satu koreksi teks. Perubahan naskah memerlukan persetujuan baru.']
],([name,note,r,lang,p,f,e,date,scope],{rp,check,uniq,html,num})=>{
 const formats=r.split(',').map(x=>x.trim());uniq(formats);check(formats.every(x=>/^[1-9]\d*:[1-9]\d*$/.test(x)),'Gunakan rasio seperti 9:16, 16:9 tanpa duplikasi.');
 [p,f,e].forEach(v=>num(v,false,true));const extra=formats.length-1,en=lang==='Indonesia dan Inggris',n=formats.length*(en?2:1);
 const req=[...(lang==='Belum jelas'?['Konfirmasi versi bahasa Inggris.']:[]),...(/belum|jumat depan|^-$/i.test(date)?['Konfirmasi tanggal mutlak dan zona waktu.']:[]),'Konfirmasi aset dan peninjau.'];
 const text=rp(p+f*extra+(en?e:0))+' • '+n+' file\n\n'+scope+'\n\n'+formats.flatMap(x=>(en?['ID','EN']:['ID']).map(l=>'MP4 '+x+' / '+l)).join('\n')+'\n\nDasar '+rp(p)+'\nRasio tambahan × '+extra+' = '+rp(extra*f)+'\nAdaptasi Inggris '+(en?rp(e):'belum termasuk')+'\n\nDurasi '+(3+extra+Number(en))+' hari kerja setelah aset lengkap.\nTarget • '+date+'\n\n'+req.join('\n');
 return{text,files:{'proposal.html':html('Draf untuk '+name,text),'catatan-brief.txt':note+'\n\n'+req.join('\n')}}
},1);
kit(47,'Jadwal bot Telegram','Simpan jadwal.json untuk menjalankan bot dari folder proyek.',[
 ['Hari atau tanggal','Kamis'],['Jam tersedia',7],['Nama proyek | jam terkunci | status bahan','Rintik | 3 | kurang\nSela | 2 | lengkap','area'],['Jam order baru',4],['Invoice yang perlu dicek','S-08']
],([hari,jam,list,baru,invoice],{rows,num,check,json})=>{
 const proyek=rows(list,3).map(([nama,h,bahan])=>{check(['kurang','lengkap'].includes(bahan),'Gunakan kurang atau lengkap untuk status bahan.');return{nama,jam:num(h),bahan}});
 check([jam,baru,...proyek.map(p=>p.jam)].every(n=>n<=24),'Batas 24 jam per hari.');const sisa=+(jam-baru-proyek.reduce((s,x)=>s+x.jam,0)).toFixed(3);
 const text=hari+' • '+(sisa<0?'Bentrok '+(-sisa):'Sisa '+sisa)+' jam\n\n'+proyek.map(p=>p.nama+' / '+p.jam+' jam'+(p.bahan==='kurang'?' • minta bahan':'')).join('\n')+'\nCek invoice '+invoice;
 return{text,files:{'jadwal.json':json({hari,jam,proyek,baru,invoice}),'agenda.txt':text}}
});
kit(51,'Antrean produksi','Satu order per baris. Prioritas mengikuti urutan masuk. Waktu revisi disisihkan dulu.',[
 ['Jam tersedia',7],['Revisi mendesak (jam)',2],['Kode | klien | pekerjaan | jam | peninjau','S1 | Rintik | Demo menu | 3 | Nara\nS2 | Kopi Sore | Label | 2.5 | Dita\nS3 | Roda Dua | Story | 1 | Tio','area']
],([h,r,text],{rows,num,check,uniq,html})=>{
 let left=h-r;check(left>=0,'Revisi saja sudah melampaui kapasitas. Atur ulang dulu.');let hold=false,count=0;
 const queue=rows(text,5);uniq(queue.map(row=>row[0]));
 const plan=queue.map(([id,n,t,hrs,owner])=>{const d=num(hrs,true);hold=hold||d>left;if(!hold){left-=d;count++}return id+' • '+n+' / '+(hold?'Antre':'Hari ini')+'\n'+t+' ('+d+' jam), ditinjau '+owner+'.'}).join('\n\n');
 const summary=count+' order hari ini • '+left+' jam tersisa\n\n'+plan;
 return{text:summary,files:{'jadwal-studio.html':html('Antrean internal',summary),...Object.fromEntries(queue.map(([id,n,t,,owner],i)=>['review-'+(i+1)+'.txt',[n,id,t,'Peninjau • '+owner,'Versi ____','Keputusan dan tanggal ____','Koreksi ____'].join('\n')]))}}
},2);


kit(52,'Meja redaksi','Tulis hasil uji dengan satuan yang sama. Kosongkan pembanding dengan tanda -.',[
 ['Edisi','Alat Jumat / 07'],['Judul','Berapa lama mengekspor klip?'],['Sumber dan tanggal','Catatan uji internal • 12 Mei'],['Klaim penerbit','Ekspor kini lebih cepat'],['Cara uji','Klip 15 detik, MP4 1080p, satu laptop.','area'],['Durasi sekarang (detik)',48],['Durasi lama pada kondisi sama atau -','-'],['Status bukti','Diperiksa',['Diperiksa','Belum dibaca']],['Koreksi jika ada','-']
],([issue,title,ref,claim,how,now,then,ok,note],{check,num,html})=>{
 check(ok==='Diperiksa','Tahan publikasi sampai sumber diperiksa.');num(now,true);const old=then==='-'?null:num(then,true);
 const details='Klaim dari sumber\n'+claim+'\n\nUji kami\n'+how+'\nWaktu ekspor '+now+' detik. '+(old===null?'Belum ada uji pembanding yang setara.':('Sebelumnya '+old+' detik. Durasi '+(now===old?'tetap.':(old>now?'turun ':'naik ')+Math.abs(100*(now-old)/old).toFixed(1)+'%.')))+'\n\nSumber • '+ref;
 const text=issue+'\n\n'+details+(note==='-'?'':'\n\nKoreksi • '+note);
 return{text,files:{'edisi.html':html(title,text),'log-koreksi.txt':issue+'\n'+ref+'\n'+note}}
});
kit(53,'Bukti minat pelanggan','Impor CSV dengan empat kolom. Isi tiga kolom setelah ID dengan 0 atau 1 sesuai contoh. Tiap orang hanya dihitung sekali.',[
 ['CSV wawancara','id,masalah,contoh,hadir\n1,1,1,1\n2,1,1,0\n3,1,1,0\n4,1,0,0\n5,1,0,0\n6,0,0,0\n7,0,0,0\n8,0,0,0','area'],['Ambang hadir',3],['Hipotesis','Editor kesulitan mencari revisi tanpa tanda waktu.'],['Eksperimen berikutnya','Tawarkan sesi manual kedua dengan dua tugas setara.']
],([csv,t,idea,next],{lines,uniq,num,html,check})=>{
 const data=lines(csv);check(data.shift()==='id,masalah,contoh,hadir'&&data.length,'Gunakan header id,masalah,contoh,hadir diikuti minimal satu baris.');num(t,true,true);
 const parsed=data.map((row,i)=>{const [id,p,c,h,...extra]=row.split(',').map(x=>x.trim());check(id&&!extra.length&&[p,c,h].every(x=>x==='1'||x==='0')&&p>=c&&c>=h,'Periksa urutan dan nilai 0/1 pada baris '+(i+2));return [id,+p,+c,+h]});uniq(parsed.map(r=>r[0]));
 const [n,p,e,u]=[parsed.length,...[1,2,3].map(i=>parsed.reduce((s,row)=>s+row[i],0))];
 const text=(u>=t?'Lanjut ke prototipe terbatas':'Tunda coding')+'\n\n'+idea+'\n\n'+n+' wawancara\n'+p+' pernah mengalami masalah\n'+e+' membawa contoh\n'+u+' hadir dari target '+t+'\n\nBatas bukti • Kehadiran belum membuktikan pembelian.\n\n'+next;
 return{text,files:{'memo-validasi.html':html('Keputusan eksperimen',text),'tindak-lanjut.txt':parsed.filter(r=>r[2]&&!r[3]).map(r=>r[0]+' • Tanyakan kendala hadir.').join('\n')||'Semua pemberi contoh hadir.'}}
},0);
kit(54,'Kelas interaktif','Ubah bahan, soal dan tindakan yang tepat. Tautan media tidak diperlukan.',[
 ['Judul','Foto produk dengan satu lampu'],['Penjelasan','Posisi lampu mengubah arah pantulan. Bandingkan dua foto dengan posisi kamera tetap.','area'],['Pilihan tindakan (satu per baris)','Geser lampu\nTambah reflektor\nEkspor hasil','area'],['Kondisi | nomor benar | alasan','Label silau | 1 | Ubah sudut datang agar sorotan menjauh dari huruf.\nProduk gelap | 2 | Pantulkan cahaya dengan karton putih.\nLabel sudah terbaca | 3 | Periksa hasil kecil setelah ekspor.','area'],['Tugas akhir','Ambil dua foto, lalu tulis perubahan yang membuat label lebih terbaca.']
],([title,lesson,choices,questions,task],{lines,rows,num,check,html,esc,uniq})=>{
 const opts=lines(choices);uniq(opts);check(opts.length>1,'Buat minimal dua opsi.');
 const tests=rows(questions,3);const cards=tests.map(([q,n,why],i)=>{check(num(n,true,true)<=opts.length,'Nomor jawaban di luar daftar.');return '<section data-key="'+n+'"><h2>'+(i+1)+'. '+esc(q)+'</h2>'+opts.map((x,j)=>'<button data-id="'+(j+1)+'">'+esc(x)+'</button>').join('')+'<output aria-live="polite"></output><p hidden>'+esc(why)+'</p></section>'}).join('');
 function quiz(){for(const s of document.querySelectorAll('section'))s.onclick=e=>{if(!e.target.dataset.id)return;const good=s.dataset.key===e.target.dataset.id;s.querySelector('output').textContent=good?'Tepat.':'Coba lagi.';s.querySelector('p').hidden=!good;s.dataset.pass=good?'1':'0';document.querySelector('#akhir').hidden=!!document.querySelector('section:not([data-pass="1"])')}}
 const extra=cards+'<div id="akhir" hidden><h2>Tugas akhir</h2>'+esc(task)+'</div><script>('+quiz.toString()+')()<\/script>';
 return{text:title+'\n\n'+lesson+'\n\n'+tests.length+' soal, '+opts.length+' pilihan. Tugas muncul setelah semua jawaban benar.\n\n'+task,files:{'kelas.html':html(title,lesson,extra),'kunci.txt':tests.map(([q,n,why])=>q+'\n'+opts[n-1]+' • '+why).join('\n\n')}}
});
kit(55,'Seri konten pribadi','Ceritakan satu percobaan dari tiga sudut. Gunakan fakta dan contoh dari catatanmu sendiri.',[
 ['Audiens','Editor video yang baru mulai'],['Percobaan','membuat tiga intro untuk demo aplikasi kasir'],['Proses | bukti sendiri','Saya memulai video dengan pertanyaan pemilik toko | rekaman A, detik 2'],['Kegagalan | bukti sendiri','Angka penjualan tertutup kursor | rekaman B, detik 4'],['Perbaikan | bukti sendiri','Saya memindahkan kursor sebelum angka muncul | rekaman C, detik 4'],['Hal yang belum diuji','Dampaknya ke durasi tonton']
],([who,test,...input],{rows,uniq,check})=>{
 const limit=input.pop(),r=rows(input.join('\n'),2);check(r.length===3,'Isi tiga baris saja.');uniq(r.map(x=>x[0].toLowerCase()));
 const posts=['Saya mencoba '+test+'. '+r[0][0]+'. Apa yang pertama kali kamu perhatikan saat video dimulai?',r[1][0]+'. Kalau videonya dijeda, bagian mana yang sulit kamu baca?',r[2][0]+'. '+limit+' masih perlu diuji. Coba bandingkan kedua versi tanpa suara.'];
 const text=posts.join('\n\n');return{text,files:{'seri-konten.md':posts.map((x,i)=>'## Post '+(i+1)+'\n\n'+x).join('\n\n'),'bukti-editor.txt':who+'\n'+r.map(([a,b],i)=>[i+1,a,b].join(' / ')).join('\n')}}
});
kit(56,'Panel proyek & invoice','Gabungkan tiga daftar lewat ID. Periksa pesanan yang belum siap diarsipkan.',[
 ['ID | klien | bahan (lengkap atau kurang)','S-08 | Rintik | lengkap\nS-09 | Rintik | kurang\nS-10 | Laci | lengkap','area'],['ID | versi | keputusan (setuju atau revisi)','S-08 | v2 | setuju\nS-09 | v1 | revisi\nS-10 | v4 | setuju','area'],['ID | referensi bayar atau -','S-08 | -\nS-09 | -\nS-10 | BK37','area'],['Filter ID atau nama, * untuk semua','*']
],([orders,versions,paid,filter],{rows,check,uniq,json,html})=>{
 const all=rows(orders,3),vs=rows(versions,3),ps=rows(paid,2),keys=all.map(r=>r[0]);uniq(keys);uniq(vs.map(r=>r[0]));uniq(ps.map(r=>r[0]));uniq(ps.map(r=>r[1]).filter(v=>v!=='-'));
 check([...vs,...ps].every(r=>keys.includes(r[0])),'Ada versi atau bukti tanpa ID order yang cocok.');
 const records=all.map(([id,klien,bahan])=>{
 const [,versi='-',hasil='-']=vs.find(r=>r[0]===id)||[];const bukti=ps.find(r=>r[0]===id)?.[1]||'-';check(['lengkap','kurang'].includes(bahan)&&['-','setuju','revisi'].includes(hasil),'Cek nilai status untuk '+id);
 return{id,klien,bahan,versi,hasil,bukti,tindakan:bahan==='kurang'?'Minta bahan':hasil!=='setuju'?'Tinjau versi':bukti==='-'?'Cek pembayaran':'Siap arsip setelah bukti dicek'}});
 const visible=records.filter(r=>filter==='*'||[r.id,r.klien].join(' ').toLowerCase().includes(filter.toLowerCase()));
 const text=visible.length+' dari '+all.length+' proyek\n\n'+visible.map(r=>r.id+' • '+r.klien+' / '+r.versi+'\n'+r.tindakan+' (bukti '+r.bukti+')').join('\n\n');
 return{text,files:{'panel.html':html('Posisi proyek',text),'semua-proyek.json':json(records)}}
});
kit(57,'Spesifikasi produksi','Hitung batch pertama beserta kemasan dan ongkir. File vendor tidak menampilkan batas anggaran internal.',[
 ['Nama produk','Tote Kopi Jalan'],['Spesifikasi untuk vendor','Kanvas 35 × 40 cm. Cetak satu sisi 20 × 20 cm. Konfirmasi ketebalan dan toleransi.','area'],['Pesanan pasti',17],['Minimum vendor',24],['Harga satuan (Rp)',42000],['Sampel dan persiapan (Rp)',120000],['Kemasan dan ongkir total (Rp)',0],['Batas biaya (Rp)',1150000],['Hasil sampel','Belum ada',['Belum ada','Perlu revisi','Lolos ukur']]
],([item,spec,n,m,p,f,ship,b,status],{num,rp,html})=>{
 num(n,false,true);num(m,true,true);num(p,true,true);const q=Math.max(n,m),total=q*p+f+ship,remain=b-total;
 const brief=spec+'\n\nMinta penawaran untuk '+q+' buah dan satu sampel persetujuan. Cantumkan biaya persiapan, waktu produksi, kebijakan cacat, kemasan dan pengiriman secara terpisah. Belum ada persetujuan cetak.';
 const text=(remain<0?'Lewat batas biaya':status!=='Lolos ukur'?'Tahan sampai sampel lolos':q>n?'Tinjau risiko sisa stok':'Siap ditinjau pemilik')+'\n\n'+q+' buah • '+rp(total)+'\nSisa stok tanpa pembeli '+(q-n)+'\nSelisih anggaran '+rp(remain)+'\nKondisi sampel • '+status+(ship?'':'\nCek apakah biaya kirim dan kemasan memang nol.');
 return{text,files:{'permintaan-vendor.html':html(item,brief),'biaya-internal.txt':item+'\n'+text}}
});
kit(58,'Dua bahasa, satu video','Gunakan waktu dalam detik. Satu baris menjadi dua cue dengan waktu yang sama.',[
 ['Judul Indonesia','Baca laporan penjualan kasir'],['English title','Check your daily sales'],['Durasi video (detik)',8],['Batas karakter per detik',15],['Mulai | akhir | Indonesia | Inggris','0 | 3 | Buka laporan penjualan. | Open the sales report.\n3 | 5 | Coba lihat omzet hari ini. | Check today’s sales.\n5 | 8 | Pilih “Kopi Susu”. | Select “Kopi Susu”.','area']
],([id,en,d,b,input],{rows,num,check})=>{
 const ms=n=>Math.round(num(n)*1000),clock=m=>[Math.floor(m/3600000),Math.floor(m/60000)%60,Math.floor(m/1000)%60].map(i=>String(i).padStart(2,'0')).join(':')+'.'+String(m%1000).padStart(3,'0');
 let last=0;const cues=rows(input,4).map(([s,f,x,y],i)=>{
 const start=ms(s),end=ms(f);check(start>=last&&end>start&&end<=ms(d),'Waktu cue '+(i+1)+' bertumpuk, terbalik atau melebihi video.');last=end;
 check(![x,y].some(v=>v.includes('-->')),'Hapus panah waktu dalam teks cue.');
 return {time:clock(start)+' --> '+clock(end),id:x,en:y,cps:Math.max([...x].length,[...y].length)*1000/(end-start)}});
 const vtt=key=>'WEBVTT\n\n'+cues.map(c=>c.time+'\n'+c[key].replaceAll('&','&amp;').replaceAll('<','&lt;')+'\n').join('\n');
 const report=cues.map((c,i)=>'Cue '+(i+1)+' • '+c.cps.toFixed(1)+' karakter/detik'+(c.cps>b?' • persingkat':'')).join('\n');
 return{text:cues.length+' cue per bahasa\n\n'+report,files:{'id.vtt':vtt('id'),'en.vtt':vtt('en'),'metadata.txt':'ID • '+id+'\nEN • '+en+'\n\n'+report}}
},4);
kit(59,'Antrean agen malam','Siapkan berkas tugas untuk malam.mjs. Satu baris satu catatan sumber.',[
 ['ID | catatan','A12 | Uji carousel di telepon. Judul slide lima terpotong setelah kata kasir.\nC30 | Bandingkan dua kamera di dalam ruangan. Rekaman kedua terlalu gelap.','area'],['Jumlah maksimum tugas per sesi',1]
],([text,max],{rows,check,num,uniq,json})=>{
 const tugas=rows(text,2).map(([id,isi])=>{check(/^[a-z0-9_-]{1,32}$/i.test(id),'ID hanya boleh berisi huruf Latin, angka, - dan _.');return{id,isi}});uniq(tugas.map(t=>t.id.toLowerCase()));num(max,true,true);check(max<=100,'Paling banyak 100 draf per sesi.');
 return{text:'Batas '+max+' draf per sesi\n\n'+tugas.map(t=>t.id+' • '+t.isi).join('\n\n')+'\n\nSkrip melewati ID yang sudah ada di folder draf.',files:{'tugas.json':json({max,tugas})}}
});
kit(60,'Konversi berkas tim','Konversi teks CSV sederhana menjadi JSON lokal. Gunakan layanan Node.js di dalam paket untuk antrean beberapa pengguna.',[
 ['Nama layanan','Ubah Tabel'],['Kode sumber dan versi','Konverter internal versi 1'],['CSV sederhana tanpa koma di dalam kolom','barang,jumlah\nTas,17\nPensil,4','area'],['Catatan izin dan kewajiban','Berkas buatan sendiri. Periksa kembali izin semua dependensi.','area'],['Kondisi rilis','Uji internal',['Uji internal','Siap ditinjau pemilik']]
],([name,repo,csv,notes,state],{lines,check,uniq,json})=>{
 check(!csv.includes('"'),'Gunakan CSV sederhana tanpa tanda kutip atau koma dalam nilai.');
 const rows=lines(csv).map(r=>r.split(',').map(s=>s.trim()));const cols=rows.shift();uniq(cols);
 check(cols.every(Boolean)&&rows.length&&rows.every(r=>r.length===cols.length),'Pastikan kolom lengkap dan ada baris data.');
 const output=json(rows.map(r=>Object.fromEntries(cols.map((k,i)=>[k,r[i]]))));
 return{text:rows.length+' baris dikonversi\n\n'+output,files:{'hasil.json':output,'tinjauan-rilis.md':'# '+name+'\n\n'+repo+'\n\n'+notes+'\n\n'+state+'\n\n- [ ] Cek hak distribusi\n- [ ] Uji akses dua akun\n- [ ] Hitung batas biaya layanan'}}
},2);
