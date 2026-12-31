import React from "react";
import {AbsoluteFill, Composition, Easing, Img, Sequence, interpolate, registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Audio} from "@remotion/media";
const batas={extrapolateLeft:"clamp",extrapolateRight:"clamp"};
const cepat=Easing.bezier(.17,.92,.29,1);
const halus=Easing.bezier(.68,0,.32,1);
const gerak=(f,a,b,easing=halus)=>interpolate(f,[a,b],[0,1],{...batas,easing});
const lerp=(a,b,x)=>a+(b-a)*x;
const deret=n=>Array.from({length:n},(_,i)=>i);
const absolut={position:"absolute"};
const tengah={display:"flex",alignItems:"center",justifyContent:"center"};
const canvas={width:"100%",height:"100%",overflow:"hidden",fontFamily:"Arial,sans-serif"};


// Nilai dan peringkat dari satu berkas sumber yang sama.
import dataset from "./data.json";
const {nama,bulan,angka,urutan}=dataset;
const palet=["#C3F662","#D5BEFF","#FF8767","#F3DC9B","#5FE0E3"];
const batasNilai=Math.ceil(Math.max(...angka.flat())/25)*25;
function Gerak(){
 const f=useCurrentFrame(), {fps}=useVideoConfig();
 const i=Math.max(0,Math.min(10,Math.floor((f-30)/30)));
 const p=gerak(f,34+i*30,60+i*30,Easing.bezier(.42,0,.58,1));
 const aktif=i+(p>=.5?1:0);
 const akhir=gerak(f,354,382);
 const bounce=spring({frame:Math.max(0,f-362),fps,config:{stiffness:143,damping:14,mass:.9}});
 const pemimpin=urutan[11][0],juara=angka[11][pemimpin];
 return <AbsoluteFill style={{background:"#171E27",color:"#F4F5E9"}}>
  <div style={{...absolut,left:76,top:51,fontSize:57,fontWeight:700,letterSpacing:-2}}>Favorit kedai</div>
  <div style={{...absolut,right:80,top:68,fontSize:29,letterSpacing:1}}>Pesanan per bulan · Data latihan</div>
  <svg width="1280" height="720" style={absolut}>
   {deret(6).map(k=><g key={k}>
     <line x1={258+126*k} x2={258+126*k} y1={157} y2={566} stroke="#35434F" strokeDasharray="3 4"/>
     <text x={258+126*k} y={148} fill="#B8C5CB" fontSize={21} textAnchor="middle">{k*batasNilai/5}</text>
   </g>)}
   {nama.map((key,k)=>{
      const q=lerp(angka[i][k],angka[i+1][k],p);
      const rank=lerp(urutan[i].indexOf(k),urutan[i+1].indexOf(k),p);
      const intro=gerak(f,2+k*3,23+k*3,cepat);
      const w=630*q/batasNilai*intro;
      const y=171+rank*80;
      const rapat=nama.some((_,h)=>h!==k && Math.abs(lerp(urutan[i].indexOf(h),urutan[i+1].indexOf(h),p)-rank)<.56);
      return <g key={key} transform={'translate(0 '+y+')'} opacity={intro*(k===pemimpin?1:1-.51*akhir)}>
       <text x={226} y={41} textAnchor="end" opacity={rapat?.03:1} fontSize={32} fontWeight="600" fill="#FEFDF4">{key}</text>
       <rect x={258} y={0} rx={10} width={w} opacity={rapat?.6:1} height={55} fill={palet[k]}/>
       <text opacity={rapat?.03:1} x={272+w} y={41} fontWeight="700" fontSize={34} fill={palet[k]}>{q.toFixed(0)}</text>
      </g>
   })}
   <line x1={84} y1={607} x2={1190} y2={607} strokeWidth="3" stroke="#47616B"/>
   <line x1={84} y1={607} x2={84+100.54*(i+p)} y2={607} strokeWidth="6" stroke="#fff"/>
   {bulan.map((v,k)=><g key={v}>
     <circle cx={84+k*100.54} cy={607} r={k===aktif?9:4} fill="#fff"/>
     <text x={84+k*100.54} y={657} textAnchor="middle" fontWeight={k===aktif?"700":"400"} fill={k===aktif?"white":"#91A6B2"} fontSize={25}>{v}</text>
   </g>)}
  </svg>
  <div style={{...absolut,left:971,width:237,top:209,display:"flex",alignItems:"center",flexDirection:"column"}}>
   <div style={{fontSize:89,fontWeight:800,letterSpacing:-5}}>{bulan[aktif]}</div>
   <div style={{fontSize:22,color:"#A3BDC5",opacity:1-akhir}}>{p>0&&p<1?"Transisi":"Nilai bulanan"}</div>
   <div style={{...tengah,flexDirection:"column",scale:.85+.15*bounce,opacity:akhir,background:palet[pemimpin],color:"#15212C",padding:19,borderRadius:14,minWidth:180}}>
    <strong style={{fontSize:34}}>{nama[pemimpin]}</strong><span style={{fontSize:26}}>{juara} pesanan</span>
   </div>
  </div>
 </AbsoluteFill>
}

function Film(){
 return <AbsoluteFill style={canvas}>
  <Sequence name="Peringkat" durationInFrames={420}><Gerak/></Sequence>
  <Sequence name="Efek foley" durationInFrames={420}>
    <Audio src={staticFile("efek.wav")} volume={.8}/>
  </Sequence>
 </AbsoluteFill>
}
const Root=()=> <Composition id="Peringkat" component={Film} width={1280} height={720} durationInFrames={420} fps={30}/>;
registerRoot(Root);
