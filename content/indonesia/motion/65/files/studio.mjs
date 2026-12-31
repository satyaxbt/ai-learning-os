import {createServer} from "node:http";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import {dirname,join} from "node:path";
import {pathToFileURL} from "node:url";
const build=dirname(createRequire(import.meta.url).resolve("three"));
const files={"/":"studio.html","/kipas.mjs":"kipas.mjs","/three.module.js":join(build,"three.module.js"),"/three.core.js":join(build,"three.core.js")};
export async function buka(port=0){
 const server=createServer((req,res)=>{
  if(!Object.hasOwn(files,req.url)){res.writeHead(404);res.end();return}
  res.setHeader("Content-Type",req.url==="/"?"text/html; charset=utf-8":"text/javascript");
  res.end(readFileSync(files[req.url]));
 });
 await new Promise(ok=>server.listen(port,"127.0.0.1",ok));
 const url="http://127.0.0.1:"+server.address().port;
 console.log("Studio lokal",url);
 return {server,url};
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)await buka(4338);
