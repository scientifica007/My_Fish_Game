export const CFG = Object.freeze({ dt: 1/60, maxSteps: 5, maxElapsed: .1, speed: 4, fast: 7, accel: 14, decel: 18, maxCurrent: 1.4, minX:-30, maxX:30, minY:-12, maxY:12 });
export const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
export function inputVector(keys) {
  const x=Number(keys.has('ArrowRight')||keys.has('KeyD'))-Number(keys.has('ArrowLeft')||keys.has('KeyA'));
  const y=Number(keys.has('ArrowUp')||keys.has('KeyW'))-Number(keys.has('ArrowDown')||keys.has('KeyS'));
  const n=Math.hypot(x,y)||1;
  return {x:x/n,y:y/n,fast:keys.has('ShiftLeft')||keys.has('ShiftRight')};
}
export function current(x,y,t) {
  const a=.52+.38*Math.sin(x*.13+t*.45), b=.34*Math.sin(y*.24-x*.09+t*.31);
  const n=Math.hypot(a,b), k=n>CFG.maxCurrent?CFG.maxCurrent/n:1;
  return {x:a*k,y:b*k};
}
export function initialState(){return {x:0,y:0,z:0,vx:0,vy:0,t:0,tick:0,angle:0};}
export function step(s,u){
  const dt=CFG.dt, n=Math.hypot(u.x,u.y), speed=u.fast?CFG.fast:CFG.speed;
  const tx=n?u.x/n*speed:0, ty=n?u.y/n*speed:0;
  const dx=tx-s.vx,dy=ty-s.vy,d=Math.hypot(dx,dy), limit=(n?CFG.accel:CFG.decel)*dt;
  const k=d?Math.min(1,limit/d):0;
  let vx=s.vx+dx*k,vy=s.vy+dy*k;
  const c=current(s.x,s.y,s.t), rx=s.x+(vx+c.x)*dt, ry=s.y+(vy+c.y)*dt;
  const x=clamp(rx,CFG.minX,CFG.maxX), y=clamp(ry,CFG.minY,CFG.maxY);
  if(rx!==x&&Math.sign(vx)===Math.sign(rx-x))vx=0;
  if(ry!==y&&Math.sign(vy)===Math.sign(ry-y))vy=0;
  let angle=s.angle;
  if(n){const target=Math.atan2(u.y,u.x), delta=Math.atan2(Math.sin(target-angle),Math.cos(target-angle));angle+=clamp(delta,-Math.PI*dt/.25,Math.PI*dt/.25);}
  return {x,y,z:0,vx,vy,t:s.t+dt,tick:s.tick+1,angle};
}
export function clock(){return {acc:0,dropped:0};}
export function advance(c,elapsed,run){
  const raw=Math.max(0,elapsed), safe=Math.min(raw,CFG.maxElapsed); c.dropped+=raw-safe; c.acc+=safe;
  let steps=0;
  while(c.acc+1e-10>=CFG.dt&&steps<CFG.maxSteps){run();c.acc=Math.max(0,c.acc-CFG.dt);steps++;}
  if(c.acc>=CFG.dt){const discard=Math.floor(c.acc/CFG.dt)*CFG.dt;c.dropped+=discard;c.acc-=discard;}
  return {steps,alpha:clamp(c.acc/CFG.dt,0,1)};
}
export function interpolate(a,b,t){return {...b,x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,angle:a.angle+(b.angle-a.angle)*t};}
export function cameraStep(c,s,dt,halfW,halfH){
  const targetX=clamp(s.x+s.vx*.32,CFG.minX+halfW,CFG.maxX-halfW), targetY=clamp(s.y+s.vy*.18,CFG.minY+halfH,CFG.maxY-halfH);
  const k=1-Math.exp(-6*Math.max(0,dt));
  return {x:c.x+(targetX-c.x)*k,y:c.y+(targetY-c.y)*k};
}
