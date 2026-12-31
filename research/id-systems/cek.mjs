// Tangkapan layar editor. Nomor 32 memakai perbandingan dua render Cycles.
import {chromium} from '@playwright/test';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
const browser=await chromium.launch({channel:'chrome'});
try{
 const page=await browser.newPage({viewport:{width:1280,height:720}});
 const ids=[22,23,24,25,31,32,33,34,35,38,43,45,46,48];
 const tiles=[];
 for(const [i,id] of ids.entries()){
 const base='content/indonesia/systems/'+id+'/';
 if(id!==32){
 await page.goto(pathToFileURL(base+'files/index.html').href);
 await sharp(await page.screenshot()).webp({quality:91}).toFile(base+'preview.webp');
 }
 tiles.push({input:await sharp(base+'preview.webp').resize(360,203).png().toBuffer(),left:(i%3)*360,top:Math.floor(i/3)*203});
 }
 await sharp({create:{width:1080,height:1015,channels:3,background:'#eee'}}).composite(tiles).webp().toFile('research/id-systems/hasil-tinjau.webp');
}finally{await browser.close()}