export const DEFAULTS=Object.freeze({depth:1,clarity:.85,sun:.9,rays:.9,caustics:.85,surface:1,particles:.55,palette:0,speed:1,quality:1,scale:1});
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export function clock(){return {time:0,last:null};}
export function advance(c,now,speed,paused){const dt=c.last===null?0:Math.max(0,(now-c.last)/1000);c.last=now;if(!paused)c.time+=Math.min(dt,.1)*clamp(speed,0,2);return dt;}
export function size(w,h,dpr,scale){const k=clamp(dpr,1,1.5)*clamp(scale,.5,1);return [Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))];}
export function summary(a){if(!a.length)return {samples:0};const s=[...a].sort((x,y)=>x-y),q=p=>s[Math.ceil(p*s.length)-1];return {samples:s.length,meanFps:1000*s.length/s.reduce((x,y)=>x+y,0),medianFps:1000/q(.5),p95Ms:q(.95),p99Ms:q(.99),maxMs:s.at(-1),over50Ms:s.filter(x=>x>50).length};}
export function record(a,n,limit=7200){if(Number.isFinite(n)&&n>0){if(a.length>=limit)a.shift();a.push(n);}}
