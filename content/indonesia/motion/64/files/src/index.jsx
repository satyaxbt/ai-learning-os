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


// Parameter desain. Perubahan warna dan judul diterapkan ke semua shot.
const merek={nama:"ARUS",edisi:"2027",kota:"BANDUNG",tag:"Festival desain gerak",latar:"#141127",aksen:"#E5F643"};
const warna=[merek.aksen,"#FC5E35","#9F88FF","#FFADDE","#FAF6E9"];
const TAU=Math.PI*2;
function Cangkang({f}){
 const masuk=gerak(f,24,68,cepat),lempar=gerak(f,68,105),lipat=gerak(f,106,149),kunci=gerak(f,150,201);
 const x=640+291*kunci+Math.sin(lempar*TAU)*128;
 const y=360+Math.sin(lempar*Math.PI)*25;
 const ukuran=(.03+.97*masuk+.23*Math.sin(lipat*Math.PI)-.16*kunci);
 const putar=f*.27+lempar*139+lipat*94+101*kunci;
 return <g transform={'translate('+x+' '+y+') scale('+ukuran+') rotate('+putar+')'}>
  {deret(42).map(i=>{
    const t=i/42*TAU;
    const urut=gerak(f,26+i*.68,47+i*.68,cepat);
    const theta=t+Math.PI*.54*lipat;
    const r=184+54*Math.sin(3*t+f*.036)+38*lempar*Math.cos(5*t+f*.03);
    const cx=r*Math.cos(theta),cy=r*Math.sin(theta);
    const putaran=t*180/Math.PI+34+55*Math.sin(t*2+f*.034);
    const lebar=74+30*Math.sin(t*4+f*.02);
    const tinggi=170+56*Math.cos(t*3-f*.042);
    const fill=warna[Math.floor(i/9)];
    return <g key={i} transform={'translate('+cx+' '+cy+') rotate('+putaran+') scale('+urut+')'}>
      <rect x={-lebar/2} y={-tinggi/2} height={tinggi} width={lebar} rx={lebar/2}
       stroke={merek.latar} fill={fill} strokeWidth={3.2}/>
      <circle cy={-tinggi/2+lebar*.51} r={lebar*.17} fill={merek.latar}/>
    </g>
  })}
 </g>
}
function Titik({f}){
 const ant=gerak(f,4,16),kejut=gerak(f,16,42,cepat);
 const stop=gerak(f,35,65);
 return <g opacity={1-stop}>
 {deret(8).map(i=>{
    const r=110-54*ant+285*kejut;
    const a=i*TAU/8+.17*ant+.5*kejut;
    return <circle key={i} cx={640+r*Math.cos(a)} cy={360+r*Math.sin(a)}
      r={15+8*ant+24*kejut} fill={warna[i%5]}/>
 })}
 <circle cx={640} cy={360} r={66-34*ant+83*kejut} fill="#FFF7EF"/>
 </g>
}
function Gerak(){
 const f=useCurrentFrame(),{fps}=useVideoConfig();
 const wipe=gerak(f,138,174);
 const lock=gerak(f,162,197,cepat);
 const accent=spring({frame:Math.max(0,f-177),fps,config:{stiffness:132,damping:14,mass:.74}});
 const tracking=gerak(f,73,111);
 return <AbsoluteFill style={{background:merek.latar,color:"#FFF8E9"}}>
  <svg width={1280} height={720} viewBox="0 0 1280 720" style={{...absolut,inset:0}}>
    <g fill="none" stroke="#625784" strokeWidth="1.4" opacity={.42*(1-lock)}>
      {deret(8).map(i=><ellipse key={i} cx={640} cy={360} rx={310+i*57} ry={187+i*41} transform={'rotate('+(16-f*.09)+' 640 360)'}/>)}
    </g>
    <Titik f={f}/>
    <Cangkang f={f}/>
    <g opacity={gerak(f,53,69)*(1-gerak(f,125,143))} transform={'translate(640 360) rotate('+(-360+tracking*360)+')'}>
      {deret(4).map(i=><rect key={i} x={-13} y={-68} width={26} height={75} rx={13} transform={'rotate('+(i*90)+')'} fill={warna[4]}/>)}
    </g>
    <g transform={'translate('+(lerp(-1850,1480,wipe))+' 0) skewX(-16)'}>
      {warna.slice(0,4).map((q,i)=><rect key={q} x={330*i} y={0} width={332} height={720} fill={q}/>)}
    </g>
  </svg>
  <div style={{...absolut,left:81,top:219,opacity:lock}}>
    <div style={{display:"flex",fontSize:169,fontWeight:900,lineHeight:1,letterSpacing:-8,alignItems:"baseline"}}>
      {[...merek.nama].map((v,i)=><span key={i} style={{display:"block",translate:"0 "+((1-gerak(f,173+i*5,193+i*5,cepat))*96)+"px",opacity:gerak(f,173+i*5,187+i*5)}}>{v}</span>)}
      <span style={{marginLeft:19,display:"block",width:29,height:29,background:merek.aksen,scale:accent,borderRadius:"50%"}}/>
    </div>
    <div style={{fontSize:39,letterSpacing:-1,marginTop:17,fontWeight:500,opacity:gerak(f,198,222),translate:"0 "+(21*(1-gerak(f,198,222,cepat)))+"px"}}>{merek.tag}</div>
  </div>
  <div style={{...absolut,display:"flex",justifyContent:"space-between",alignItems:"center",left:86,right:86,bottom:61,fontSize:22,fontWeight:700,letterSpacing:2,opacity:gerak(f,214,238)}}>
   <span>{merek.kota} &nbsp; / &nbsp; {merek.edisi}</span>
   <span style={{color:merek.aksen}}>↗</span>
  </div>
 </AbsoluteFill>
}

function Film(){
 return <AbsoluteFill style={canvas}>
  <Sequence name="Arus" durationInFrames={300}><Gerak/></Sequence>
  <Sequence name="Efek foley" durationInFrames={300}>
    <Audio src={staticFile("efek.wav")} volume={.8}/>
  </Sequence>
 </AbsoluteFill>
}
const Root=()=> <Composition id="Arus" component={Film} width={1280} height={720} durationInFrames={300} fps={30}/>;
registerRoot(Root);
