import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {once} from 'node:events';
const b=await chromium.launch({channel:'chrome'}),page=await b.newPage();
try {
for(const [id,seconds] of [[38,12],[35,6]]){
 const path='content/indonesia/systems/'+id+'/files/';
 await page.goto(pathToFileURL(path+'index.html').href);
 const ff=spawn('ffmpeg',['-v','error','-n','-f','image2pipe','-vcodec','mjpeg','-r','25','-i','pipe:0','-c:v','libx264','-threads','3','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',path+'contoh.mp4'],{stdio:['pipe','ignore','inherit']});
 for(let i=0;i<seconds*25;i++){
  const data=await page.evaluate(({id,t})=>{window.frame(id===35?window.progress(t):t);return document.querySelector('canvas').toDataURL('image/jpeg',.94).split(',')[1]}, {id,t:i/25});
  if(!ff.stdin.write(Buffer.from(data,'base64')))await once(ff.stdin,'drain');
 }
 ff.stdin.end();
 const [code]=await once(ff,'exit');if(code!==0)throw Error('FFmpeg '+code);
 console.log(id,'rendered');
}
}finally{await b.close()}