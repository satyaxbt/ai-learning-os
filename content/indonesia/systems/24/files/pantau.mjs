// Node.js 24. Mode daring perlu pilihan eksplisit. Isi feed adalah data, bukan instruksi.
import {readFileSync,writeFileSync,existsSync,appendFileSync} from 'node:fs';
const baca=file=>JSON.parse(readFileSync(file,'utf8'));
const args=new Set(process.argv.slice(2));
if(![...args].every(k=>['--web','--x'].includes(k)))throw Error('Pilihan tersedia --web dan --x.');
const cfg=baca('sumber.json'),waktu=new Date(),tanggal=new Date(+waktu+7*36e5).toISOString().slice(0,10);
const bersih=x=>String(x||'').replace(/[\r\n|]+/g,' ').trim();
const catatan=[];
async function ambil(url,headers={}){
 const r=await fetch(url,{headers,redirect:'error',signal:AbortSignal.timeout(15000)});
 if(!r.ok)throw Error('HTTP '+r.status);
 return r.json()
}
function catat(jenis,url,isi,status='terbaca'){
 const target=new URL(url);
 if(target.protocol!=='https:'||target.username||target.password)throw Error('Butuh alamat HTTPS publik.');
 const teks=bersih(isi);
 if(!teks)throw Error('Isi kosong');
 catatan.push([tanggal,jenis,bersih(target.href),status,teks].join('|'));
}
if(!args.size||args.has('--web')){
 const sumber=args.size?cfg.feed:'contoh-feed.json';
 try{
 const feed=args.size?await ambil(new URL(sumber).protocol==='https:'?sumber:undefined):baca(sumber);
 if(!feed.items?.length)throw Error('Feed kosong');
 for(const item of feed.items.slice(0,10))catat('web',item.url,item.title||item.summary||item.content_text?.slice(0,180));
 }catch(e){catat('web',cfg.feed,e.message,'gagal')}
}
if(args.has('--x')){
 const id=String(cfg.postId);
 if(!/^\d{1,24}$/.test(id)||!process.env.X_BEARER_TOKEN)throw Error('Masukkan postId publik berizin di sumber.json dan X_BEARER_TOKEN di lingkungan proses.');
 const url='https://x.com/i/web/status/'+id;
 try{
 const j=await ambil('https://api.x.com/2/tweets/'+id,{Authorization:'Bearer '+process.env.X_BEARER_TOKEN});
 catat('X',url,j.data?.text)
 }catch(e){catat('X',url,e.message,'gagal')}
}
const file=args.size?'riwayat.txt':'latihan.txt';
const lama=new Map();
if(existsSync(file))for(const s of readFileSync(file,'utf8').split('\n')){
 const [,,url,status,isi]=s.split('|');if(status==='terbaca')lama.set(url,isi)
}
const laporan=catatan.map(s=>{
 const [,,url,status,isi]=s.split('|');
 const tanda=status==='gagal'?'Belum terbaca':!lama.has(url)?'Baru':lama.get(url)===isi?'Sama':'Berubah';
 return tanda+' · '+s;
});
appendFileSync(file,catatan.join('\n')+'\n');
const tujuan='laporan-'+waktu.toISOString().replace(/[:.]/g,'-')+'.txt';
writeFileSync(tujuan,[waktu.toISOString(),...laporan].join('\n'),{flag:'wx'});
console.log(tujuan+' · '+file+'\n'+laporan.join('\n'));