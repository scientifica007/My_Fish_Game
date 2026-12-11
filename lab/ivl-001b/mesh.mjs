// Original parametric mesh. +X head, +Y dorsal, +Z near flank.
const TAU=2*Math.PI;
const mix=(a,b,t)=>a+(b-a)*t;
const norm=v=>{const l=Math.hypot(...v)||1;return v.map(a=>a/l)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
export function buildFish(){
 const data=[];let triangles=0;
 function patch(fn,nu,nv,kind,flip=false){
  function vertex(u,v){const p=fn(u,v),e=.0001,du=sub(fn(Math.min(1,u+e),v),fn(Math.max(0,u-e),v)),dv=sub(fn(u,Math.min(1,v+e)),fn(u,Math.max(0,v-e)));let raw=cross(du,dv);if(Math.hypot(...raw)<1e-13){const a=Math.max(.001,Math.min(.999,u)),b=Math.max(.001,Math.min(.999,v));raw=cross(sub(fn(a+e,b),fn(a-e,b)),sub(fn(a,b+e),fn(a,b-e)));}let n=norm(raw);if(flip)n=n.map(x=>-x);return [...p,...n,u,v,kind];}
  const grid=Array.from({length:nu+1},(_,i)=>Array.from({length:nv+1},(_,j)=>vertex(i/nu,j/nv)));
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1];data.push(...a,...b,...c,...a,...c,...d);triangles+=2;}
 }
 // Body: tapered caudal peduncle, full midsection, rounded snout.
 const stations=[[-1.37,.065,.055],[-1.15,.13,.095],[-.85,.30,.17],[-.47,.52,.255],[0,.62,.34],[.43,.54,.32],[.78,.40,.26],[1.04,.23,.18],[1.22,.085,.085],[1.27,.001,.001]];
 function profile(x,k){let i=0;while(i<stations.length-2&&x>stations[i+1][0])i++;const a=stations[i],b=stations[i+1],t=(x-a[0])/(b[0]-a[0]),p=stations[Math.max(0,i-1)],q=stations[Math.min(stations.length-1,i+2)],m0=(b[k]-p[k])/(b[0]-p[0])*(b[0]-a[0]),m1=(q[k]-a[k])/(q[0]-a[0])*(b[0]-a[0]);return Math.max(.001,(2*t**3-3*t*t+1)*a[k]+(t**3-2*t*t+t)*m0+(-2*t**3+3*t*t)*b[k]+(t**3-t*t)*m1);}
 patch((u,v)=>{let x=mix(-1.37,1.27,u),a=TAU*v;return [x,profile(x,1)*Math.cos(a),profile(x,2)*Math.sin(a)];},100,64,0,true);
 // Forked caudal fin, continuous membrane with sculpted outer edge.
 patch((u,v)=>{let s=2*v-1,w=Math.abs(s),end=-1.73-.66*w**.72;return [mix(-1.31,end,u),mix(.055*s,.85*s,u),.035*Math.sin(Math.PI*u)*Math.sin(3*Math.PI*s)];},36,40,1);
 // Dorsal / anal membranes, taper at both ends.
 for(const side of [1,-1])patch((u,v)=>{let x=mix(-1.16,.64,u),h=profile(x,1),fan=Math.sin(Math.PI*u)**.8*(side===1?.48:.24);return [x-.20*v*Math.sin(Math.PI*u),side*(h*.94+fan*v),.025*Math.sin(u*TAU)*v];},48,15,2);
 // Paired pectoral fins; broad at root, elegant tapered sweep.
 for(const s of [-1,1])patch((u,v)=>{let w=2*v-1;return [.42-.93*u+.22*w*Math.sin(Math.PI*u),-.14-.39*u+.17*w*Math.sin(Math.PI*u),s*(.27+.43*u+.07*Math.sin(Math.PI*v)*u)];},30,22,3);
 function ellipsoid(cx,cy,cz,rx,ry,rz,kind){patch((u,v)=>{let a=Math.PI*u,b=TAU*v;return [cx+rx*Math.sin(a)*Math.cos(b),cy+ry*Math.cos(a),cz+rz*Math.sin(a)*Math.sin(b)];},24,36,kind,true);}
 for(const s of [-1,1]){ellipsoid(.78,.15,s*.235,.155,.17,.09,4);ellipsoid(.81,.15,s*.307,.106,.117,.036,5);ellipsoid(.84,.16,s*.336,.071,.087,.018,6);ellipsoid(.87,.202,s*.350,.023,.026,.008,7);}
 return {vertices:new Float32Array(data),triangles,stride:9};
}
