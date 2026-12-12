import test from 'node:test';import assert from 'node:assert/strict';import {makeEyes,blink,updateEyes,closure,rigActive} from './eyes.mjs';
test('gaze bounded and eased',()=>{const s=makeEyes();updateEyes(s,.01,10,-10,false);assert.ok(s.x>0&&s.x<1&&s.y<0&&s.y>-1);for(let i=0;i<100;i++)updateEyes(s,.05,1,-1,false);assert.ok(s.x>.999&&s.y<-.999);});
test('manual blink closes and reopens',()=>{const s=makeEyes();blink(s);for(let i=0;i<10;i++)updateEyes(s,.01,0,0,false);assert.ok(closure(s)>.99);for(let i=0;i<15;i++)updateEyes(s,.01,0,0,false);assert.equal(closure(s),0);});
test('automatic blink reproducible',()=>{const a=makeEyes(),b=makeEyes();let seen=false;for(let i=0;i<500;i++){for(const s of [a,b])updateEyes(s,.02,0,0,true);seen||=closure(a)>.8;}assert.ok(seen);assert.deepEqual(a,b);});
test('disabled automatic blink stays open',()=>{const s=makeEyes();for(let i=0;i<500;i++)updateEyes(s,.02,0,0,false);assert.equal(closure(s),0);});
test('rig disabled on non-neutral and mixed expressions',()=>{assert.equal(rigActive([1,0],true),true);assert.equal(rigActive([.9,.1],true),false);assert.equal(rigActive([1,0],false),false);});
