import React, {useEffect, useRef} from 'react';
import {AbsoluteFill, Composition, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';

type Props = {brand?:string; title?:string; subtitle?:string; footer?:string; accent?:string; durationInSeconds?:number};

const ThreeProductScene: React.FC<{frame:number; accent:string}> = ({frame, accent}) => {
  const host = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{renderer:THREE.WebGLRenderer; scene:THREE.Scene; camera:THREE.PerspectiveCamera; pouch:THREE.Group; droplets:THREE.Mesh[]; ring:THREE.Mesh; lemon:THREE.Group; light:THREE.PointLight}|null>(null);

  useEffect(() => {
    if (!host.current) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#041d29');
    scene.fog = new THREE.FogExp2('#062d3a', 0.045);
    const camera = new THREE.PerspectiveCamera(34, 9/16, 0.1, 100);
    camera.position.set(0, 0.1, 10);
    const renderer = new THREE.WebGLRenderer({antialias:true, alpha:false});
    renderer.setPixelRatio(1);
    renderer.setSize(1080,1920);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    host.current.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0x9befff, 1.1));
    const key = new THREE.PointLight(0x9ffaff, 180, 30); key.position.set(-4,5,6); scene.add(key);
    const rim = new THREE.PointLight(0x00d9d0, 150, 25); rim.position.set(4,1,-3); scene.add(rim);
    const warm = new THREE.PointLight(0xffbd43, 55, 18); warm.position.set(3,-3,4); scene.add(warm);

    const pouch = new THREE.Group(); scene.add(pouch);
    const shape = new THREE.Shape();
    shape.moveTo(-1.42,-2.45); shape.lineTo(-1.52,-2.25); shape.lineTo(-1.48,2.28);
    shape.lineTo(-1.38,2.48); shape.lineTo(1.38,2.48); shape.lineTo(1.48,2.28);
    shape.lineTo(1.52,-2.25); shape.lineTo(1.42,-2.45); shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape,{depth:0.16,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:0.055,bevelThickness:0.055});
    const pouchMat = new THREE.MeshPhysicalMaterial({color:0x087f89,metalness:0.48,roughness:0.24,clearcoat:1,clearcoatRoughness:0.16});
    const body = new THREE.Mesh(geo,pouchMat); body.position.z=-0.08; pouch.add(body);

    const labelCanvas=document.createElement('canvas'); labelCanvas.width=900; labelCanvas.height=1450;
    const ctx=labelCanvas.getContext('2d')!;
    const grad=ctx.createLinearGradient(0,0,0,1450); grad.addColorStop(0,'#007f88'); grad.addColorStop(.52,'#0b9b9c'); grad.addColorStop(.53,'#f8ffff'); grad.addColorStop(1,'#d9ffff');
    ctx.fillStyle=grad; ctx.fillRect(0,0,900,1450);
    ctx.fillStyle='#f5ffff'; ctx.font='italic 900 112px Arial'; ctx.textAlign='center'; ctx.fillText('AAYAT',450,270);
    ctx.font='900 94px Arial'; ctx.fillText('BOOST',450,380);
    ctx.fillStyle='#f4c72d'; ctx.beginPath(); ctx.moveTo(270,425); ctx.quadraticCurveTo(480,490,660,410); ctx.lineTo(640,455); ctx.quadraticCurveTo(470,525,270,425); ctx.fill();
    ctx.fillStyle='#07546a'; ctx.font='900 230px Arial'; ctx.fillText('ORS',450,890);
    ctx.font='bold 43px Arial'; ctx.fillText('ORAL REHYDRATION SALTS',450,970);
    ctx.fillStyle='#e9b92a'; ctx.fillRect(160,1040,580,22);
    ctx.fillStyle='#087c88'; ctx.font='bold 42px Arial'; ctx.fillText('HYDRATION SUPPORT',450,1160);
    const tex=new THREE.CanvasTexture(labelCanvas); tex.colorSpace=THREE.SRGBColorSpace;
    const front=new THREE.Mesh(new THREE.PlaneGeometry(2.78,4.48),new THREE.MeshPhysicalMaterial({map:tex,metalness:.18,roughness:.28,clearcoat:1}));
    front.position.set(0,0,0.205); pouch.add(front);
    const sealMat=new THREE.MeshStandardMaterial({color:0x6fe8df,metalness:.75,roughness:.28});
    for (const y of [-2.34,2.34]) { const seal=new THREE.Mesh(new THREE.BoxGeometry(2.92,.16,.22),sealMat); seal.position.set(0,y,.03); pouch.add(seal); }
    const side=new THREE.Mesh(new THREE.BoxGeometry(.1,4.45,.2),sealMat); side.position.set(-1.48,0,.02); pouch.add(side);
    const side2=side.clone(); side2.position.x=1.48; pouch.add(side2);

    const ring=new THREE.Mesh(new THREE.TorusGeometry(2.35,.035,12,160),new THREE.MeshBasicMaterial({color:accent,transparent:true,opacity:.65})); ring.position.z=-.7; scene.add(ring);
    const droplets:THREE.Mesh[]=[];
    const waterMat=new THREE.MeshPhysicalMaterial({color:0x8afaff,metalness:.05,roughness:.04,transmission:.35,transparent:true,opacity:.82,clearcoat:1});
    for(let i=0;i<58;i++){const s=.025+(i%5)*.012;const d=new THREE.Mesh(new THREE.SphereGeometry(s,12,12),waterMat);d.userData={x:Math.sin(i*12.3)*3.5,y:Math.cos(i*7.1)*3.6,z:(i%9)*.27-1.5,speed:.018+(i%6)*.008,phase:i};scene.add(d);droplets.push(d);}
    const lemon=new THREE.Group(); scene.add(lemon);
    const rind=new THREE.Mesh(new THREE.CylinderGeometry(.68,.68,.13,64),new THREE.MeshStandardMaterial({color:0xffc928,roughness:.38})); rind.rotation.x=Math.PI/2; lemon.add(rind);
    const flesh=new THREE.Mesh(new THREE.CircleGeometry(.59,64),new THREE.MeshStandardMaterial({color:0xffee78,roughness:.35})); flesh.position.z=.075; lemon.add(flesh);
    for(let i=0;i<8;i++){const spoke=new THREE.Mesh(new THREE.BoxGeometry(.018,1.05,.018),new THREE.MeshBasicMaterial({color:0xffffff}));spoke.position.z=.09;spoke.rotation.z=i*Math.PI/4;lemon.add(spoke);}
    lemon.position.set(2.05,-2.45,.7);
    const floor=new THREE.Mesh(new THREE.CircleGeometry(5,80),new THREE.MeshStandardMaterial({color:0x063642,metalness:.6,roughness:.22}));floor.rotation.x=-Math.PI/2;floor.position.set(0,-2.9,0);scene.add(floor);
    const light=new THREE.PointLight(0x55e5d0,25,15);scene.add(light);
    sceneRef.current={renderer,scene,camera,pouch,droplets,ring,lemon,light};
    return ()=>{renderer.dispose();renderer.domElement.remove();scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const m=o.material;if(Array.isArray(m))m.forEach(x=>x.dispose());else m.dispose();}});sceneRef.current=null;};
  },[accent]);

  useEffect(()=>{
    const s=sceneRef.current;if(!s)return;
    const t=frame/30;
    const entrance=interpolate(frame,[0,35],[1.28,1],{extrapolateRight:'clamp'});
    s.pouch.rotation.set(Math.sin(t*.55)*.045,Math.sin(t*.62)*.23,Math.sin(t*.8)*.018);
    s.pouch.position.y=Math.sin(t*1.25)*.09;
    s.pouch.scale.setScalar(entrance);
    s.camera.position.x=Math.sin(t*.28)*.34;
    s.camera.position.z=10-interpolate(frame,[0,450],[0,1.15],{extrapolateRight:'clamp'});
    s.camera.lookAt(0,0,0);
    s.ring.rotation.z=t*.28;
    s.ring.scale.setScalar(1+Math.sin(t*1.8)*.035);
    s.lemon.rotation.z=-t*.35;s.lemon.rotation.y=Math.sin(t)*.18;
    s.lemon.position.y=-2.35+Math.sin(t*1.4)*.08;
    s.droplets.forEach((d)=>{const u=d.userData;d.position.set(u.x+Math.sin(t*1.3+u.phase)*.18,u.y+Math.sin(t*1.7+u.phase)*.28,u.z+Math.cos(t+u.phase)*.3);});
    s.renderer.render(s.scene,s.camera);
  },[frame]);
  return <div ref={host} style={{position:'absolute',inset:0}}/>;
};

const Ad:React.FC<Props>=(p)=>{
 const f=useCurrentFrame(); const {durationInFrames}=useVideoConfig();
 const fade=interpolate(f,[0,18,durationInFrames-22,durationInFrames],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const accent=p.accent||'#55e5d0';
 return <AbsoluteFill style={{background:'#041d29',overflow:'hidden',fontFamily:'Arial,sans-serif',color:'#f4ffff'}}>
  <ThreeProductScene frame={f} accent={accent}/>
  <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(0,15,24,.68),transparent 28%,transparent 73%,rgba(0,15,24,.82))'}}/>
  <div style={{position:'absolute',top:88,left:0,right:0,textAlign:'center',fontSize:30,letterSpacing:11,fontWeight:900,color:'#d6ffff',opacity:fade}}>{p.brand||'AAYAT BOOST'}</div>
  <div style={{position:'absolute',top:230,left:40,right:40,textAlign:'center',opacity:fade}}>
   <div style={{fontSize:22,letterSpacing:8,color:accent,fontWeight:800}}>A CINEMATIC HYDRATION STORY</div>
   <div style={{fontSize:68,fontWeight:900,letterSpacing:-2,marginTop:18,textShadow:'0 6px 30px #00131f'}}>{p.title||'AAYAT BOOST'}</div>
   <div style={{fontSize:28,letterSpacing:3,color:'#d2f4f4',marginTop:14}}>{p.subtitle||'ORS • ORAL REHYDRATION SALTS'}</div>
  </div>
  <div style={{position:'absolute',bottom:112,left:30,right:30,textAlign:'center',fontSize:24,letterSpacing:7,fontWeight:800,color:accent,opacity:fade}}>{p.footer||'REFRESH. REHYDRATE. RECHARGE.'}</div>
 </AbsoluteFill>;
};
export const VideoRoot:React.FC=()=> <Composition id="AayatAd" component={Ad} durationInFrames={450} fps={30} width={1080} height={1920} defaultProps={{brand:'AAYAT BOOST',title:'AAYAT BOOST',subtitle:'ORS • ORAL REHYDRATION SALTS',footer:'REFRESH. REHYDRATE. RECHARGE.',accent:'#55e5d0',durationInSeconds:15}} calculateMetadata={({props})=>({durationInFrames:Math.max(1,Math.min(30,Number(props.durationInSeconds)||15))*30})}/>;
