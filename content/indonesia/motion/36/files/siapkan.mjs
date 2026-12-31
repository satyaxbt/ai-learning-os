import {copyFileSync,mkdirSync} from 'node:fs';
mkdirSync('public',{recursive:true});
for(const file of ["kosong.png","terisi.png","hasil.png"])copyFileSync(file,"public/"+file);
await import('./bunyi.mjs');
