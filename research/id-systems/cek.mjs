// Contact sheet of approved previews. Never regenerate production renders.
import sharp from 'sharp';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const ids=JSON.parse(fs.readFileSync('research/id-systems/production.json','utf8')).map(x=>x.id);
const tiles=[];
for(const [i,id] of ids.entries()){
 const src=sharp('content/indonesia/systems/'+id+'/preview.webp');
 const m=await src.metadata();
 assert.equal(m.width*9,m.height*16,'Rasio '+id);
 tiles.push({input:await src.resize(368,207).png().toBuffer(),left:(i%3)*368,top:Math.floor(i/3)*207});
}
await sharp({create:{width:1104,height:Math.ceil(ids.length/3)*207,channels:3,background:'#eee'}}).composite(tiles).webp().toFile('research/id-systems/hasil-tinjau.webp');
