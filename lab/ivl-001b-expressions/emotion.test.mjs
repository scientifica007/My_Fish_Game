import test from 'node:test';import assert from 'node:assert/strict';import {STATES,EVENTS,SEQUENCE,target,blend,eventState} from './emotion.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-5);
test('all states and intensity endpoints',()=>{for(const s of STATES){const w=target(s);near(w[STATES.indexOf(s)],1);near(target(s,0)[0],1);}});
test('intensity clamp and original invariant',()=>{near(target('fear',2)[1],1);near(target('fear',-1)[0],1);near(target('original',.3)[0],1);});
test('smooth nonnegative normalized weights',()=>{const w=target('original'),t=target('fear');for(let i=0;i<120;i++){blend(w,t,1/60,.2);near(w.reduce((a,b)=>a+b,0),1);assert.ok(w.every(x=>x>=0&&x<=1));}assert.ok(w[1]>.999);});
test('interrupted transition continuous',()=>{const w=target('original');blend(w,target('fear'),.1,.2);const prev=[...w];blend(w,target('courage'),0,.2);assert.deepEqual([...w],prev);blend(w,target('courage'),.1,.2);assert.ok(w[3]>0&&w[1]>0);});
test('time partition equivalence',()=>{const a=target('original'),b=target('original'),t=target('achievement');blend(a,t,.5,.2);for(let i=0;i<50;i++)blend(b,t,.01,.2);for(let i=0;i<7;i++)near(a[i],b[i]);});
test('events valid and unknown rejected',()=>{for(const e of SEQUENCE)assert.ok(STATES.includes(eventState(e)));for(const e of Object.keys(EVENTS))assert.ok(STATES.includes(eventState(e)));assert.throws(()=>eventState('unknown'));assert.throws(()=>target('unknown'));});
