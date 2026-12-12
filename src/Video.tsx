import React from 'react';
import {AbsoluteFill, Composition, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {
  brand?: string;
  title?: string;
  subtitle?: string;
  footer?: string;
  accent?: string;
  durationInSeconds?: number;
};
const defaults: Props = {
  brand: 'AAYAT BOOST',
  title: 'Hydration, beautifully simple.',
  subtitle: 'A cinematic product story starts here.',
  footer: 'MADE TO MOVE WITH YOU',
  accent: '#55e5d0',
  durationInSeconds: 8
};
const Ad: React.FC<Props> = (p) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const fade = interpolate(f, [0, 18, durationInFrames - 18, durationInFrames], [0, 1, 1, 0], {extrapolateLeft:'clamp', extrapolateRight:'clamp'});
  const lift = interpolate(f, [0, 30], [80, 0], {extrapolateRight:'clamp'});
  const drift = Math.sin(f / 24) * 18;
  const accent = p.accent || defaults.accent!;
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 38%, #15576a 0%, #092638 42%, #04121e 100%)', color:'#f4ffff', fontFamily:'Arial, sans-serif', overflow:'hidden'}}>
    <AbsoluteFill style={{opacity:.22, backgroundImage:'linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px)', backgroundSize:'72px 72px', transform:`translateY(${f%72}px)`}}/>
    {Array.from({length:12}).map((_,i)=><div key={i} style={{position:'absolute',width:10+(i%3)*8,height:10+(i%3)*8,borderRadius:99,background:accent,opacity:.18+(i%3)*.06,left:`${8+(i*17)%84}%`,top:`${10+(i*23)%78}%`,transform:`translateY(${Math.sin(f/20+i)*26}px)`,filter:'blur(1px)'}}/>)}
    <div style={{position:'absolute',left:'8%',right:'8%',top:'7%',display:'flex',justifyContent:'space-between',fontSize:22,letterSpacing:7,fontWeight:700,color:'#c9eeef',opacity:fade}}><span>{p.brand || defaults.brand}</span><span>01 / 01</span></div>
    <div style={{position:'absolute',left:'8%',right:'8%',top:'22%',textAlign:'center',opacity:fade,transform:`translateY(${lift}px)`}}>
      <div style={{fontSize:21,letterSpacing:8,color:accent,fontWeight:800,marginBottom:28}}>THE NEXT CHAPTER</div>
      <div style={{fontSize:76,lineHeight:1.02,fontWeight:900,letterSpacing:-3,textShadow:'0 8px 35px #00131f'}}>{p.title || defaults.title}</div>
      <div style={{fontSize:30,lineHeight:1.4,color:'#c7e3e8',margin:'32px auto 0',maxWidth:850}}>{p.subtitle || defaults.subtitle}</div>
    </div>
    <div style={{position:'absolute',left:'50%',top:'66%',width:370,height:370,borderRadius:'50%',border:`2px solid ${accent}55`,transform:`translate(-50%,-50%) scale(${1+Math.sin(f/18)*.04}) rotate(${f*.3}deg)`,boxShadow:`0 0 90px ${accent}33, inset 0 0 70px ${accent}22`}}/>
    <div style={{position:'absolute',left:'50%',top:'66%',width:250,height:330,borderRadius:'28px 28px 38px 38px',background:'linear-gradient(135deg,#f8fffd,#a6e9df 45%,#eaffff)',border:'4px solid #ffffffaa',boxShadow:'0 35px 90px #00101dcc',transform:`translate(-50%,-50%) translateY(${drift}px) rotate(${Math.sin(f/30)*3}deg)`,display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',color:'#075064'}}>
      <div style={{fontSize:22,letterSpacing:5,fontWeight:900}}>{p.brand || defaults.brand}</div>
      <div style={{fontSize:72,fontWeight:900,marginTop:24}}>✦</div>
      <div style={{fontSize:24,letterSpacing:3,fontWeight:800,marginTop:18}}>PRODUCT FILM</div>
      <div style={{fontSize:15,marginTop:10,letterSpacing:2}}>DEMO VISUAL</div>
    </div>
    <div style={{position:'absolute',bottom:'7%',left:0,right:0,textAlign:'center',fontSize:20,letterSpacing:8,fontWeight:800,color:accent,opacity:fade}}>{p.footer || defaults.footer}</div>
  </AbsoluteFill>;
};
export const VideoRoot: React.FC = () => <Composition id="AayatAd" component={Ad} durationInFrames={240} fps={30} width={1080} height={1920} defaultProps={defaults} calculateMetadata={({props})=>({durationInFrames:Math.max(1,Math.min(30,Number(props.durationInSeconds)||8))*30})}/>;
