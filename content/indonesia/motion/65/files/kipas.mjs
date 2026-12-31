import * as T from "./three.module.js";
const layar=document.querySelector("canvas"),c=layar.getContext("2d");
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true});
renderer.setSize(1280,720);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1280/720,.1,100);
const TAU=2*Math.PI,N=7;
const teknik=(color,metalness=.2,roughness=.42)=>new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide});
const hitam=teknik(0x25344c),abu=teknik(0x869bad,.6),jingga=teknik(0xff5a16),cincin=teknik(0x2d8277);
const rak=new T.Group();scene.add(rak);
function bagian(){const p=new T.Group();rak.add(p);return p}
const motor=bagian(),kipas=bagian(),depan=bagian(),belakang=bagian();
function mesh(root,g,m,x=0,y=0,z=0){
 const o=new T.Mesh(g,m);o.position.set(x,y,z);root.add(o);return o;
}
function torus(root,r,b,x,m){
 const o=mesh(root,new T.TorusGeometry(r,b,10,96),m,x);o.rotation.y=Math.PI/2;return o
}
function silinder(root,r,t,x,m){
 const o=mesh(root,new T.CylinderGeometry(r,r,t,64),m,x);o.rotation.z=Math.PI/2;return o
}
silinder(motor,.64,1.45,-.26,hitam);
silinder(motor,.52,.18,.49,cincin);
silinder(motor,.12,1.3,1,abu);
for(let j=0;j<12;j++)torus(motor,.667,.028,-.91+j*.106,abu);
silinder(kipas,.435,.42,0,jingga);
silinder(kipas,.29,.46,0,hitam);
silinder(kipas,.19,.49,0,abu);
for(let j=0;j<N;j++){
 const r=new T.Group();r.rotation.x=j*TAU/N;kipas.add(r);
 const path=new T.Shape();path.moveTo(0,.34);
 path.bezierCurveTo(-.18,.78,-.37,1.22,-.22,1.62);
 path.bezierCurveTo(.06,1.70,.48,1.42,.63,1.25);
 path.quadraticCurveTo(.07,.90,.19,.35);
 path.closePath();
 const bilah=mesh(r,new T.ExtrudeGeometry(path,{depth:.058,steps:1,bevelSegments:3,bevelSize:.035,bevelThickness:.025}),jingga);
 bilah.rotation.y=1.19;
}
for(const root of [depan,belakang]){
 torus(root,1.82,.08,0,hitam);torus(root,1.73,.033,0,cincin);
 for(let m=1;m<=4;m++)torus(root,m*.34,.024,0,abu);
 for(let k=0;k<8;k++){
    const b=mesh(root,new T.BoxGeometry(.043,3.59,.035),hitam);b.rotation.x=k*TAU/16;
 }
}
const langit=new T.HemisphereLight(0xfffdf6,0x9a887d,1.75);scene.add(langit);
for(const [x,y,z,w,col] of [[6,8,5,2.55,0xfff0cd],[-2,2,-6,3.25,0xcfeaff]]){
 const l=new T.DirectionalLight(col,w);l.position.set(x,y,z);scene.add(l)
}
const arus=[];
for(let i=0;i<18;i++){
 const p=mesh(rak,new T.ConeGeometry(.09,.34,10),cincin);
 p.rotation.z=-Math.PI/2;arus.push(p)
}
const s=(f,a,b)=>{const t=Math.max(0,Math.min(1,(f-a)/(b-a)));return t*t*(3-2*t)};
function proy(v){const u=v.clone().project(cam);return [(u.x+1)*640,(1-u.y)*360]}
function tulis(str,x,y,size,warna,align="left"){c.font="bold "+size+"px Arial";c.textAlign=align;c.fillStyle=warna;c.fillText(str,x,y)}
function frame(f){
 const lepas=s(f,48,103),ant=s(f,39,48)*(1-s(f,48,68)),arah=s(f,85,127),tutup=s(f,179,221);
 const jarak=lepas-tutup;
 motor.position.x=-.92-1.17*jarak;kipas.position.x=.72+.31*jarak;
 belakang.position.x=.39-1.12*(s(f,58,103)-tutup);
 depan.position.x=1.07+2.25*(s(f,54,107)-tutup)-.08*ant;
 kipas.rotation.x=f*.018+.00091*f*f;
 const sudut=1.17-.72*s(f,4,98)+.22*tutup;
 cam.position.set(11.35*Math.sin(sudut),2.47-.75*arah,11.35*Math.cos(sudut));
 cam.lookAt(0,0,0);cam.updateMatrixWorld();
 arus.forEach((p,i)=>{
   p.visible=f>106;const a=i%6*TAU/6;
   p.position.set(((f*.069+Math.floor(i/6)*3.25)%9.75)-4.875,Math.cos(a)*1.22,Math.sin(a)*1.22);
   p.scale.setScalar(arah);
 });
 const bg=c.createLinearGradient(0,0,0,720);bg.addColorStop(0,"#F7F1E5");bg.addColorStop(1,"#D7D8CD");
 c.fillStyle=bg;c.fillRect(0,0,1280,720);
 c.save();c.translate(640,561);c.scale(1,.137);
 const q=c.createRadialGradient(0,0,0,0,0,370);q.addColorStop(0,"#17263E45");q.addColorStop(1,"#17263E00");c.fillStyle=q;c.fillRect(-370,-370,740,740);c.restore();
 renderer.render(scene,cam);c.drawImage(renderer.domElement,0,0);
 const gelap="#142940";
 tulis(f<108?"Dari motor ke bilah":"Bilah mendorong udara",68,82,49,gelap);
 tulis("KIPAS AKSIAL",1212,76,22,"#25695E","right");
 const daftar=[[motor,"Motor",0],[kipas,"Bilah",10],[depan,"Pelindung",17]];
 daftar.forEach(([obj,n,j])=>{
   const [x,y]=proy(obj.position);c.save();c.globalAlpha=s(f,74+j,99+j)*(1-s(f,167,185));
   c.beginPath();c.moveTo(x,y+23);c.lineTo(x,617);c.strokeStyle=gelap;c.lineWidth=2;c.stroke();
   c.fillStyle="#FFECBC";c.beginPath();c.arc(x,y+23,6,0,TAU);c.fill();c.stroke();
   tulis(n,x,654,29,gelap,"center");c.restore();
 });
 if(f>175){c.save();c.globalAlpha=s(f,180,205);tulis("Arah aliran udara  →",640,638,32,"#125A52","center");c.restore()}
 document.querySelector("input").value=f;document.querySelector("output").textContent=f+" / 239"
}
let play=false,start=0;
function tick(now){if(!play)return;const f=Math.min(239,Math.floor((now-start)*.024));frame(f);if(f>=239)stop();else requestAnimationFrame(tick)}
const btn=document.querySelector("button");
function stop(){play=false;btn.textContent="Putar"}
btn.onclick=()=>{if(play)return stop();play=true;start=performance.now();btn.textContent="Jeda";requestAnimationFrame(tick)};
document.querySelector("input").oninput=e=>{stop();frame(+e.target.value)};
frame(140);
window.exportFrame=f=>{frame(f);return layar.toDataURL("image/jpeg",.96).split(",")[1]};
