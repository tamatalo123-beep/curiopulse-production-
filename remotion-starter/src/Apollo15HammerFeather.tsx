import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, interpolate, useCurrentFrame, Easing} from 'remotion';

const C = {navy:'#07111d', cyan:'#7ce6d1', white:'#f7f8f5', gold:'#f4c66a', ink:'#101923'};

const Cupuls: React.FC<{pose?:'curious'|'surprised'|'thinking'|'cheer'; scale?:number; x?:number; y?:number}> = ({pose='curious',scale=1,x=0,y=0}) => {
  const f=useCurrentFrame();
  const bob=Math.sin(f/8)*5;
  const arm=pose==='surprised'?-28:pose==='cheer'?-52:pose==='thinking'?12:0;
  const eyeY=pose==='surprised'?112:pose==='thinking'?116:114;
  return <div style={{position:'absolute',left:`${x}%`,bottom:`${y}%`,width:190,height:340,transform:`translateY(${bob}px) scale(${scale})`,transformOrigin:'bottom center',zIndex:5}}>
    <svg viewBox="0 0 190 340" width="190" height="340" style={{overflow:'visible'}}>
      <g stroke="#111923" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M93 190 Q89 228 94 264"/><path d="M92 205 Q67 218 53 245"/><path d={`M92 207 Q${124+arm/3} ${218+arm/4} ${136+arm/3} ${238+arm/4}`}/>
        <path d="M94 264 Q77 290 70 316"/><path d="M94 264 Q112 289 124 316"/>
      </g>
      <path d="M73 180 Q94 168 115 181 L112 210 Q95 224 78 209Z" fill="#f7f8f5" stroke="#111923" strokeWidth="8"/>
      <path d="M94 68 C55 68 34 92 34 129 C34 168 58 190 96 190 C133 190 157 166 157 129 C157 93 132 68 94 68Z" fill="#f7f8f5" stroke="#111923" strokeWidth="9"/>
      <path d="M88 72 Q80 47 101 29 Q112 19 109 5 Q136 24 122 48 Q114 62 106 71" fill="#f7f8f5" stroke="#111923" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
      <ellipse cx="75" cy={eyeY} rx={pose==='surprised'?9:7} ry={pose==='surprised'?13:11} fill="#111923"/><ellipse cx="116" cy={eyeY} rx={pose==='surprised'?9:7} ry={pose==='surprised'?13:11} fill="#111923"/>
      {pose==='surprised'?<ellipse cx="96" cy="151" rx="8" ry="12" fill="none" stroke="#111923" strokeWidth="5"/>:pose==='thinking'?<path d="M85 153 Q98 146 109 153" fill="none" stroke="#111923" strokeWidth="5" strokeLinecap="round"/>:<path d="M84 151 Q97 161 109 151" fill="none" stroke="#111923" strokeWidth="5" strokeLinecap="round"/>}
      <path d="M55 200 Q94 215 132 200" fill="none" stroke="#7ce6d1" strokeWidth="4" opacity=".9"/>
    </svg>
  </div>;
};

const Label:React.FC<{top?:number; kicker:string; title:string; note?:string}> = ({top=150,kicker,title,note})=>{
 const f=useCurrentFrame(); const op=interpolate(f,[0,12,130,150],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const dy=interpolate(f,[0,18],[28,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <div style={{position:'absolute',top,left:55,right:55,textAlign:'center',opacity:op,transform:`translateY(${dy}px)`,zIndex:8,fontFamily:'Arial,sans-serif'}}>
  <div style={{fontSize:24,letterSpacing:6,fontWeight:900,color:C.cyan}}>{kicker}</div><div style={{marginTop:20,fontSize:68,lineHeight:1.02,fontWeight:900,color:C.white,whiteSpace:'pre-line',textShadow:'0 5px 24px #000'}}>{title}</div>{note&&<div style={{margin:'22px auto 0',maxWidth:850,fontSize:29,lineHeight:1.25,color:'#e3edf2',textShadow:'0 3px 16px #000'}}>{note}</div>}
 </div>
};

const MoonStage:React.FC<{dark?:boolean}> = ({dark=false}) => <AbsoluteFill><Img src={'https://d2ol7oe51mr4n9.cloudfront.net/user_3Ncd6TAzbQlYPrKngbjahTYMcVP/5b5a1183-5e55-43bb-8bd0-4002515368f2.png'} style={{width:'100%',height:'100%',objectFit:'cover',filter:dark?'brightness(.55)':'brightness(.78)'}}/><AbsoluteFill style={{background:'linear-gradient(180deg,rgba(2,7,13,.52),transparent 42%,rgba(2,7,13,.35))'}}/></AbsoluteFill>;

const FallingObjects:React.FC=()=>{const f=useCurrentFrame();const t=interpolate(f,[0,110],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});const yy=interpolate(t,[0,1],[0,430]);return <div style={{position:'absolute',top:520,left:'50%',transform:'translateX(-50%)',display:'flex',gap:95,zIndex:4}}><div style={{transform:`translateY(${yy}px) rotate(${t*90}deg)`,width:16,height:112,borderRadius:8,background:'linear-gradient(90deg,#9aa6ad,#f2f5f5,#69757e)',boxShadow:'0 0 22px #fff8'}}/><div style={{transform:`translateY(${yy}px) rotate(${t*40}deg)`,fontSize:92,color:'#f4f0e6',textShadow:'0 0 20px #fff8'}}>✦</div></div>};

const EarthVsMoon:React.FC=()=> <div style={{position:'absolute',left:55,right:55,bottom:190,display:'flex',gap:22,zIndex:7,fontFamily:'Arial,sans-serif'}}>{[{h:'EARTH',a:'AIR RESISTANCE',b:'Air pushes against the feather.'},{h:'MOON',a:'ALMOST NO AIR',b:'Both objects fall with the same acceleration.'}].map((v,i)=><div key={v.h} style={{flex:1,padding:'24px 22px',borderRadius:25,background:'rgba(5,18,30,.88)',border:'1px solid rgba(124,230,209,.55)',color:C.white}}><div style={{fontSize:22,letterSpacing:4,color:C.cyan,fontWeight:900}}>{v.h}</div><div style={{fontSize:29,fontWeight:900,marginTop:14}}>{v.a}</div><div style={{fontSize:22,lineHeight:1.25,marginTop:10,color:'#dce8ed'}}>{v.b}</div></div>)}</div>;

export const Apollo15HammerFeather:React.FC=()=> <AbsoluteFill style={{background:C.navy,fontFamily:'Arial,sans-serif'}}>
 <Sequence from={0} durationInFrames={300}><MoonStage/><Cupuls pose="curious" scale={.78} x={10} y={8}/><Label kicker="APOLLO 15 · 1971" title={'A HAMMER. A FEATHER.\nONE MOON.'} note="Would they fall at the same speed?"/></Sequence>
 <Sequence from={300} durationInFrames={330}><MoonStage dark/><Cupuls pose="thinking" scale={.8} x={10} y={8}/><Label kicker="THE QUESTION" title={'DOES MASS CHANGE\nHOW FAST YOU FALL?'} note="On Earth, a feather drifts. A hammer drops."/><div style={{position:'absolute',right:150,bottom:330,fontSize:120,color:'#f5f5ef',zIndex:4}}>🪶</div><div style={{position:'absolute',right:340,bottom:320,fontSize:100,color:'#c2cbd0',zIndex:4}}>🔨</div></Sequence>
 <Sequence from={630} durationInFrames={300}><MoonStage/><Cupuls pose="surprised" scale={.72} x={12} y={8}/><Label kicker="THE MOON CHANGES EVERYTHING" title={'NO AIR TO SLOW\nTHE FEATHER DOWN.'} note="A near-vacuum makes the difference."/></Sequence>
 <Sequence from={930} durationInFrames={240}><MoonStage dark/><Cupuls pose="cheer" scale={.7} x={8} y={8}/><Label kicker="THE REAL EXPERIMENT" title={'DAVID SCOTT\nRELEASED BOTH.'} note="Apollo 15 · August 2, 1971"/><OffthreadVideo src={'https://nssdc.gsfc.nasa.gov/planetary/image/AS15_Ham_feath_drop.mp4'} startFrom={1740} endAt={1980} volume={0.45} style={{position:'absolute',left:60,right:60,top:780,width:960,height:540,objectFit:'contain',zIndex:6,border:'2px solid rgba(124,230,209,.7)',borderRadius:18}}/></Sequence>
 <Sequence from={1170} durationInFrames={330}><MoonStage/><Cupuls pose="surprised" scale={.78} x={10} y={8}/><Label kicker="THE RESULT" title={'THEY HIT THE\nGROUND TOGETHER.'} note="Just as Galileo's principle predicted."/><FallingObjects/></Sequence>
 <Sequence from={1500} durationInFrames={300}><MoonStage dark/><Cupuls pose="curious" scale={.68} x={7} y={6}/><Label kicker="WHY IT WORKS" title={'SAME GRAVITY.\nNO AIR DRAG.'} note="The Moon still has gravity — it just has almost no atmosphere."/><EarthVsMoon/></Sequence>
 <div style={{position:'absolute',bottom:48,left:0,right:0,textAlign:'center',fontSize:19,letterSpacing:5,color:'rgba(247,248,245,.7)',zIndex:10}}>CURIOSITY, IN MOTION</div>
 </AbsoluteFill>;
