import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import sharp from 'sharp';
const cwd='content/indonesia/systems/48/files';
const server=spawn(process.execPath,['tur.mjs'],{cwd});
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:1280,height:720}});
 const err=[];
 p.on('pageerror',e=>{console.log(e.message);err.push(e.message)});p.on('console',m=>{if(m.type()==='error')console.log(m.text())});
 await p.goto('http://127.0.0.1:4188/');
 console.log(await p.innerText('#info'));
 await p.waitForSelector('nav button',{timeout:10000});
 const first=await p.screenshot();await sharp(first).webp({quality:95}).toFile(cwd+'/../preview.webp');
 await p.locator('nav button').nth(1).click();await p.waitForTimeout(1100);
 const second=await p.screenshot();assert(!first.equals(second));
 await p.goto('http://127.0.0.1:4188/?edit=1');
 await p.locator('nav button').nth(2).click();await p.waitForTimeout(1200);
 await p.click('#ubah');const dl=p.waitForEvent('download');await p.click('#ambil');
 const d=JSON.parse(fs.readFileSync(await (await dl).path(),'utf8'));assert.equal(d.sudut.length,3);
 await p.setViewportSize({width:360,height:780});await p.reload();await p.waitForSelector('nav button');console.log('mobile',await p.evaluate(()=>document.body.scrollWidth));
 assert.deepEqual(err,[]);
}finally{server.kill();await b.close()}