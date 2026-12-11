export const W=960,H=480,STEP=8;
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
// Coordinates stay in the artwork plane. Tail oscillates and foreshortens;
// the head remains stable. All layers share the same axial map.
export function warp(x,phase,amplitude,flex,layer='body'){
 const q=clamp((750-x)/700,0,1),a=clamp(amplitude,0,1),f=clamp(flex,0,1);
 const wave=Math.sin(phase-3.7*q),c=Math.cos(phase-3.7*q);
 let X=x+44*a*q*q*(.5+.5*c),Y=33*a*q*q*wave,S=1-.13*a*q*q*(.5+.5*c);
 if(layer==='pectoral'){
  const r=clamp((654-x)/145,0,1),flap=Math.sin(phase*1.0+.8);
  X+=18*f*r*r*(.5+.5*flap);Y+=15*f*r*r*flap;
 }
 return {x:X,y:Y||0,scale:S};
}
export function strips(phase,a,f,layer){const result=[];for(let x=0;x<W;x+=STEP){const w=Math.min(STEP,W-x),p=warp(x,phase,a,f,layer),q=warp(x+w,phase,a,f,layer);result.push({x,w,p,q});}return result;}
export function turnScale(progress){return Math.cos(Math.PI*clamp(progress,0,1));}
