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


import kata from "./kata.json";
const palet=[["#FFCB75","#331544"],["#EE6E44","#201444"],["#2B1D51","#FFE3A1"],["#FFA38A","#391738"],["#752C62","#FFF3DE"],["#371B4B","#FFC27F"]];
function Gerak(){
 const f=useCurrentFrame(),{fps}=useVideoConfig();
 const i=Math.max(0,kata.filter(k=>k.masuk<=f).length-1);
 const {masuk,akhir,teks}=kata[i],N=[...teks].length;
 const t=gerak(f,masuk,akhir);
 const [dasar,kontras]=palet[i];
 const potong=gerak(f,masuk-4,masuk+6,cepat);

 const matahari=gerak(f,kata[4].masuk-8,kata[5].akhir);
 const ukuran=Math.min(242,1450/N);
 const tahan=gerak(f,akhir-7,akhir+3);
 return <AbsoluteFill style={{background:dasar,color:kontras,perspective:1400}}>
  <svg width={1280} height={720} style={absolut}>
   <circle cx={1013-68*matahari} cy={249+220*matahari} r={135+14*matahari} fill={i===2?"#EB4A36":"#FFDE83"} opacity={i===5?1:.55}/>
   {deret(19).map(k=>{
     const x=(k*120-f*1.9)%2020;
     return <path key={k} d={'M'+x+' 720 v-124 q60 -88 120 0 v124'} stroke={kontras} fill="none" strokeOpacity=".45" strokeWidth={4}/>
   })}
   {deret(11).map(k=><path key={k} d={'M-30 '+(547+k*10)+' Q 650 '+(286+31*k+34*Math.sin(f*.03))+' 1310 '+(547+k*10)} stroke={kontras} opacity={i===2?.92:.31} strokeWidth={k===0?9:2} fill="none" strokeDasharray={k===0?'none':"11 8"}/>)}
   {i===5&&<path d="M0 510H1280V720H0Z" fill={dasar}/>}
   {i===5&&deret(14).map(k=><rect x={732+43*Math.sin(k*2.8+f*.04)+k*9} y={519+k*14} rx={6} key={k} width={409-19*k} height={5} fill="#FFD91A"/>)}
  </svg>
  <div style={{...tengah,...absolut,inset:0,transform:"rotateZ("+((i===1?-18:i===4?8:0)*(1-t))+"deg)",paddingBottom:i===2?76:29}}>
   <div style={{display:"flex",fontWeight:900,fontSize:ukuran,lineHeight:1,fontFamily:i===5?"Georgia":"Arial",letterSpacing:-ukuran*.051,scale:i===3?1.05-.52*t:1}}>
    {[...teks].map((v,j)=>{
      const delay=Math.round((akhir-masuk)*.37*j/N);
      const u=gerak(f,masuk+delay,masuk+delay+Math.min(15,(akhir-masuk)*.4),cepat);
      const q=spring({frame:Math.max(0,f-masuk-delay),fps,config:{stiffness:160,damping:15,mass:.55}});
      const arc=i===2?-.52*ukuran*Math.sin(j*Math.PI/Math.max(1,N-1)):0;
      return <span key={j} style={{display:"block",opacity:u,transformOrigin:"50% 85%",
       color:i===5?"#FFF0CF":kontras,textShadow:i===5?"0 4px 8px #6E255E99":"none",
       transform:"translate("+(i===1?(1-u)*155:0)+"px,"+(arc+lerp(113,0,u)-tahan*(i===5?0:21))+"px) rotate("+((1-u)*(j%2?19:-18))+"deg) scaleY("+(.43+.57*q)+")"}}>{v}</span>
    })}
   </div>
  </div>
  <div style={{...absolut,top:62,left:73,right:74,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
    <div style={{display:"flex",gap:9}}>{deret(6).map(j=><div key={j} style={{width:j===i?49:15,height:15,borderRadius:14,background:kontras,opacity:j<=i?1:.32}}/>)}</div>
    <div style={{fontSize:23,fontWeight:600,letterSpacing:3}}>PUISI PERJALANAN</div>
  </div>
  <div style={{...absolut,background:kontras,left:-150,top:lerp(-1000,1060,potong),height:427,width:1600,rotate:"-12deg",opacity:Math.sin(potong*Math.PI)}}/>
  <div style={{...absolut,background:palet[0][0],inset:0,opacity:1-gerak(f,0,12)}}/>
 </AbsoluteFill>
}

function Film(){
 return <AbsoluteFill style={canvas}>
  <Sequence name="Kata" durationInFrames={450}><Gerak/></Sequence>
  <Sequence name="Efek foley" durationInFrames={450}>
    <Audio src={staticFile("efek.wav")} volume={.8}/>
  </Sequence>
 </AbsoluteFill>
}
const Root=()=> <Composition id="Kata" component={Film} width={1280} height={720} durationInFrames={450} fps={30}/>;
registerRoot(Root);
