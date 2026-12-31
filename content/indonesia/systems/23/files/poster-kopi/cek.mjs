// Hanya menguji dua hasil positif. Baca pertanyaan klarifikasi dan kasus lewati secara manual.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const [id,berkas]=process.argv.slice(2);
const uji=JSON.parse(readFileSync(new URL('regresi.json',import.meta.url),'utf8'))[Number(id)-1];
if(!uji?.hasil||!berkas)throw Error('Contoh node poster-kopi/cek.mjs 1 jawaban.txt');
const aktual=readFileSync(berkas,'utf8').trim().split(/\r?\n/);
assert.deepEqual(aktual,uji.hasil,'Bandingkan semua angka, nama dan waktu terhadap sumber.');
console.log('Sesuai brief',id);
