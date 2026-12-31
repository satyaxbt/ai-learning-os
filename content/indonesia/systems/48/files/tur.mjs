// Buka satu alamat lokal. Berkas lain di folder kerja tidak dilayani.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const berkas=new Map([['/',['tur-glb.html','text/html; charset=utf-8']],['/warkop.glb',['warkop.glb','model/gltf-binary']],['/sudut.json',['sudut.json','application/json']]]);
createServer(async(req,res)=>{
 const a=berkas.get(req.url.split('?')[0]);
 if(req.url==='/favicon.ico'){res.writeHead(204);res.end();return}
 if(!a||req.headers.host!=='127.0.0.1:4188'){res.writeHead(404);res.end();return}
 try{const data=await readFile(new URL(a[0],import.meta.url));res.writeHead(200,{'Content-Type':a[1],'Cache-Control':'no-store'});res.end(data)}
 catch{res.writeHead(404);res.end('Berkas tidak ditemukan.')}
}).listen(4188,'127.0.0.1',()=>console.log('Buka http://127.0.0.1:4188/ · Ctrl+C untuk berhenti'));
