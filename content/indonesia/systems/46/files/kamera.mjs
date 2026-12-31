// Server lokal. Hanya halaman robot yang bisa dibaca.
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
const halaman=readFileSync(new URL('./index.html',import.meta.url));
createServer((req,res)=>{
  if(req.url==='/favicon.ico'){res.writeHead(204);res.end();return}
  if(req.headers.host!=='127.0.0.1:4176'||!['/','/index.html'].includes(req.url)){
    res.writeHead(404);res.end();return;
  }
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Permissions-Policy':'camera=(self), microphone=()','Cache-Control':'no-store'});
  res.end(halaman);
}).listen(4176,'127.0.0.1',()=>console.log('Buka http://127.0.0.1:4176/ lalu pilih Muat pelacak. Ctrl+C untuk menutup.'));
