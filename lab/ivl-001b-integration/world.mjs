import {CFG,clamp,initialState,step,cameraStep} from './core.mjs';
export const OBJECTS=Object.freeze([{id:'gem1',kind:'treasure',x:5,y:3},{id:'reef',kind:'obstacle',x:12,y:0},{id:'predator',kind:'danger',x:19,y:4},{id:'gem2',kind:'treasure',x:25,y:7},{id:'flow',kind:'current',x:-10,y:-3}].map(Object.freeze));
export function makeWorld(){return {fish:initialState(),collected:[],reward:0,blocked:0,context:'safe',emotion:'original'};}
const distance=(s,o)=>Math.hypot(s.x-o.x,s.y-o.y);
export function tick(w,u){
 const prev=w.fish;let s=step(prev,u);const obstacle=OBJECTS[1];
 const hit=distance(s,obstacle)<2.15;
 if(hit){s={...s,x:prev.x,y:prev.y,vx:0,vy:0};w.blocked=.45;}
 w.fish=s;w.reward=Math.max(0,w.reward-CFG.dt);w.blocked=Math.max(0,w.blocked-CFG.dt);
 for(const o of OBJECTS){if(o.kind==='treasure'&&!w.collected.includes(o.id)&&distance(s,o)<1.35){w.collected.push(o.id);w.reward=1.3;}}
 const danger=OBJECTS[2],near=distance(s,danger)<5,approach=u.x*(danger.x-s.x)+u.y*(danger.y-s.y)>0.3;
 if(near){w.context=approach?'advance':'danger';w.emotion=approach?'courage':'fear';}
 else if(w.blocked>0){w.context='obstacle';w.emotion='anger';}
 else if(w.reward>0){w.context='treasure';w.emotion='achievement';}
 else if(distance(s,OBJECTS[4])<4&&Math.hypot(u.x,u.y)>.1){w.context='current';w.emotion='determination';}
 else if(u.fast&&Math.hypot(u.x,u.y)>.1){w.context='dash';w.emotion='boldness';}
 else{w.context='safe';w.emotion='original';}
 return w;
}
export function makePose(){return {yaw:0,tilt:0,phase:0,rate:.55,amp:.25,fin:.35};}
export function poseStep(p,s,u,dt){
 const speed=Math.hypot(s.vx,s.vy),n=clamp(speed/CFG.fast,0,1),a=1-Math.exp(-dt*10);
 const wanted=u.x<-.1?Math.PI:u.x>.1?0:p.yaw>Math.PI/2?Math.PI:0;
 p.yaw+=clamp(wanted-p.yaw,-Math.PI*dt/.35,Math.PI*dt/.35);
 // Tilt remains in world coordinates regardless of facing direction.
 const tilt=clamp(s.vy/CFG.fast,-1,1)*.43;
 p.tilt+=(tilt-p.tilt)*a;p.rate+=(.55+1.4*n-p.rate)*a;p.amp+=(.25+.58*n-p.amp)*a;p.fin+=(.35+.42*n-p.fin)*a;
 p.phase=(p.phase+dt*6.4*p.rate)%(2*Math.PI);return p;
}
export function view(w,h){const halfH=Math.min(12,30*h/w,8);return {halfH,halfW:halfH*w/h,scale:h/(2*halfH)};}
export function follow(c,s,dt,v){return cameraStep(c,s,dt,v.halfW,v.halfH);}
export function project(x,y,c,v,w,h){return [w/2+(x-c.x)*v.scale,h/2-(y-c.y)*v.scale];}
