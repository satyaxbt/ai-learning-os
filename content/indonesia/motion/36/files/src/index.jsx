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


import data from "../layar.json";
const putih="#F3F7FF",biru="#2265FA";
function Panel({hasil,f}){
 const click=gerak(f,56,98,halus),tekan=gerak(f,92,99),lepas=gerak(f,99,108,cepat);
 const p=gerak(f,231,260);
 const ritme=gerak(f,256,323);
 const x=data.klikX*776,y=data.klikY*466;
 return <div style={{...absolut,width:850,height:530,background:hasil?"#F2F6FB":"white",borderRadius:35,padding:33,overflow:"hidden",boxShadow:"0 28px 85px #04062daa, inset 0 0 0 4px #fff",transformStyle:"preserve-3d"}}>
   <div style={{width:776,height:466,position:"relative"}}>
    {hasil?<Img src={staticFile("hasil.png")} style={{width:776,marginTop:38}}/>:<>
      <Img src={staticFile(f<100?"kosong.png":"terisi.png")} style={{width:776,height:466}}/>
      <div style={{...absolut,top:350,left:7,background:"#FFD66250",width:724*gerak(f,157,206),height:69,borderRadius:12,opacity:1-p}}/>
      <div style={{...absolut,left:x-40,top:y-27,width:148,height:59,borderRadius:20,border:"3px solid "+biru,scale:1+lepas*.41,opacity:tekan-lepas}}/>
      <div style={{...absolut,left:lerp(529,x,click),top:lerp(265,y,click),opacity:gerak(f,41,60)*(1-gerak(f,109,124)),scale:1-.26*(tekan-lepas),transformOrigin:"0 0"}}>
       <svg width={58} height={65} viewBox="0 0 58 65"><path d="M3 3 L49 35 L29 39 L18 59 Z" fill="#173AFC" stroke="white" strokeWidth={4}/></svg>
      </div>
    </>}
    {hasil&&<div style={{...absolut,width:717*ritme,height:25,top:290,left:13,background:"#FBBA3652"}}/>}
   </div>
 </div>
}
function Gerak(){
 const f=useCurrentFrame(),{fps}=useVideoConfig();
 const mulai=gerak(f,0,50,cepat),dekat=gerak(f,39,85),geser=gerak(f,109,157),lihat=gerak(f,193,224);
 const silang=gerak(f,222,269),hasil=gerak(f,259,316),lepas=gerak(f,340,385);
 const cam=1+.36*dekat+.12*geser-.52*lihat+.16*hasil;
 const tekan=spring({frame:Math.max(0,f-99),fps,config:{mass:.54,damping:10,stiffness:181}});
 const lensa=(1.0-.14*mulai)*cam*(1-.052*hasil);
 const cx=861-148*dekat+155*lihat+1*hasil;
 const cy=389+97*dekat-233*geser+118*lihat;
 const rotasi=-23+17*dekat-6*geser+11*lihat+12*lepas;
 return <AbsoluteFill style={{background:"radial-gradient(ellipse at "+(61+13*Math.cos(f*.02))+"% 40%,#1653C6,#111B46 49%,#05091D 86%)",color:putih,perspective:1700}}>
  <svg width={1280} height={720} style={{...absolut}}>
   {deret(13).map(i=><ellipse key={i} cx={753} cy={385} rx={414+i*42} ry={200+i*46} stroke="#87CDFF" fill="none" strokeOpacity={.135} transform={'rotate('+(-27+f*.048)+' 753 385)'}/>)}
   <circle r="180" cx="1068" cy="682" fill="#38C6FF" opacity=".22"/>
  </svg>
  <div style={{...absolut,left:78,top:146,width:435,opacity:mulai*(1-gerak(f,37,58)+gerak(f,261,279))*(1-lepas)}}>
   <div style={{fontSize:26,fontWeight:600,color:"#9DDDFF"}}>{data.nama}</div>
   <div style={{fontSize:70,letterSpacing:-4,lineHeight:1.02,fontWeight:700,marginTop:99,translate:"0 "+(24*(1-gerak(f,12,48,cepat)))+"px"}}>
    {f<224?<>{data.barisA}<br/>{data.barisB}.</>:<>{data.hasilA}<br/>{data.hasilB}.</>}
   </div>
  </div>
  <div style={{...absolut,left:cx-425,top:cy-265,width:850,height:530,transformOrigin:"center",transform:"translateY("+((1-mulai)*132+lepas*730)+"px) scale("+lensa+") rotateY("+rotasi+"deg) rotateX("+(5-5*dekat+2*(tekan-1))+"deg) rotateZ("+(-4+4*dekat-1*lihat)+"deg)",opacity:mulai*(1-lepas)}}>
   <div style={{...absolut,inset:0,translate:(-1100*silang)+"px 0",opacity:1-silang}}><Panel f={f} hasil={false}/></div>
   <div style={{...absolut,inset:0,translate:(1130*(1-silang))+"px 0",opacity:silang}}><Panel f={f} hasil/></div>
  </div>
  <div style={{...absolut,width:56,height:1120,left:lerp(1680,-420,silang),top:-190,rotate:"17deg",background:"#75EEFF",boxShadow:"0 0 120px 52px #55C1FF",opacity:Math.sin(silang*Math.PI)}}/>
  <div style={{...absolut,inset:0,...tengah,flexDirection:"column",opacity:lepas,scale:.91+.09*lepas}}>
   <div style={{fontSize:85,fontWeight:700,letterSpacing:-4,marginBottom:24}}>{data.nama}</div>
   <div style={{fontSize:38,color:"#A2DFFF",opacity:gerak(f,375,402)}}>{data.teks3}.</div>
  </div>
 </AbsoluteFill>
}

function Film(){
 return <AbsoluteFill style={canvas}>
  <Sequence name="Luncur" durationInFrames={450}><Gerak/></Sequence>
  <Sequence name="Efek foley" durationInFrames={450}>
    <Audio src={staticFile("efek.wav")} volume={.8}/>
  </Sequence>
 </AbsoluteFill>
}
const Root=()=> <Composition id="Luncur" component={Film} width={1280} height={720} durationInFrames={450} fps={30}/>;
registerRoot(Root);
