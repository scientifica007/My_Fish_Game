// Visual-only neutral-eye controller. No effect on physics or input.
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function makeEyes(){return {x:0,y:0,clock:0,next:3.1,blinkStart:null,seed:1234567};}
export function blink(s){s.blinkStart=s.clock;}
export function updateEyes(s,dt,x,y,auto){
 dt=clamp(dt,0,.05);s.clock+=dt;const a=1-Math.exp(-dt/.085);
 s.x+=(clamp(x,-1,1)-s.x)*a;s.y+=(clamp(y,-1,1)-s.y)*a;
 if(auto&&s.clock>=s.next&&s.blinkStart===null){blink(s);s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;s.next=s.clock+2.7+2.6*s.seed/4294967296;}
 if(s.blinkStart!==null&&s.clock-s.blinkStart>=.22){s.blinkStart=null;s.next=Math.max(s.next,s.clock+1.8);}
 return s;
}
export function closure(s){if(s.blinkStart===null)return 0;const t=s.clock-s.blinkStart;return clamp(t<.085?t/.085:t<.115?1:1-(t-.115)/.105,0,1);}
export function rigActive(weights,enabled){return Boolean(enabled&&weights[0]>=.9999);}
