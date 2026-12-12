export const NX=64, NY=24;
export function makeGrid(nx=NX,ny=NY){
 if(!Number.isInteger(nx)||!Number.isInteger(ny)||nx<1||ny<1||(nx+1)*(ny+1)>65535)throw Error('invalid grid');
 const vertices=new Float32Array((nx+1)*(ny+1)*2),indices=new Uint16Array(nx*ny*6);
 let j=0;for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){vertices[j++]=x/nx;vertices[j++]=y/ny;}
 j=0;for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const a=y*(nx+1)+x,b=a+1,c=a+nx+1,d=c+1;indices.set([a,c,b,b,c,d],j);j+=6;}
 return {vertices,indices,triangles:indices.length/3};
}
const clamp=(a)=>Math.max(0,Math.min(1,a));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
// CPU reference for the vertex shader; positions are in texture-width units.
export function deform(u,v,t,a,f){
 const q=clamp((.82-u)/.82),q2=q*q,w=Math.sin(t-4.1*q),c=Math.cos(t-4.1*q),y=(.5-v)*.5;
 const edge=smooth(.14,.44,Math.abs(v-.5)),end=(1-smooth(.15,.66,u))*edge;
 return [u-.5+.045*a*q2*(.5+.5*c)+.009*f*end*Math.cos(t-2.6*q),y*(1-.13*a*q2*(.5+.5*c))+.045*a*q2*w+.014*f*end*Math.sin(t-2.6*q)];
}
export function turnScale(p){return Math.cos(Math.PI*clamp(p));}
