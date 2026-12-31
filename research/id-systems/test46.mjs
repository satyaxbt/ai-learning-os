import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import {strict as assert} from 'node:assert';
const app=spawn(process.execPath,['kamera.mjs'],{cwd:process.argv[2]});
const b=await chromium.launch({channel:'chrome',args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']});
try{
const p=await b.newPage();
p.on('console',m=>console.log(m.text().slice(0,130)));p.on('pageerror',m=>console.log(m.message));
await p.goto('http://127.0.0.1:4176');await p.click('#muat');
await p.waitForFunction(()=>!document.querySelector('#mulai').disabled||!document.querySelector('#muat').disabled,null,{timeout:90000});
console.log(await p.innerText('#pesan'));assert(await p.isEnabled('#mulai'));
await p.click('#mulai');
await p.waitForFunction(()=>document.querySelector('#pesan').innerText.includes('luar bingkai'));
await p.click('#henti');console.log(await p.innerText('#pesan'));
await p.evaluate(()=>{const v=[];v[33]={x:.31,y:.34};v[263]={x:.7,y:.35};window.terapkan({faceLandmarks:[v],faceBlendshapes:[{categories:[{categoryName:'jawOpen',score:.5},{categoryName:'eyeBlinkLeft',score:.9},{categoryName:'eyeBlinkRight',score:.9}]}]})});
assert((await p.innerText('#baca')).includes('90%'));
const [d]=await Promise.all([p.waitForEvent('download'),p.click('#pose')]);
console.log(d.suggestedFilename(),await p.innerText('#baca'));
}finally{app.kill();await b.close()}
