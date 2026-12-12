import test from 'node:test';import assert from 'node:assert/strict';import {clock,advance,size,summary,record} from './model.mjs';
test('time scales and pauses',()=>{const c=clock();advance(c,100,1,false);advance(c,150,2,false);assert.equal(c.time,.1);advance(c,200,1,true);assert.equal(c.time,.1);advance(c,250,0,false);assert.equal(c.time,.1);});
test('long gaps are bounded',()=>{const c=clock();advance(c,0,1,false);assert.equal(advance(c,1000,1,false),1);assert.equal(c.time,.1);});
test('DPR and resolution caps',()=>{assert.deepEqual(size(1200,800,3,1),[1800,1200]);assert.deepEqual(size(1200,800,1,.5),[600,400]);assert.deepEqual(size(0,0,1,1),[1,1]);});
test('frame summary',()=>{const s=summary([10,20,30,60]);assert.equal(s.meanFps,4000/120);assert.equal(s.p95Ms,60);assert.equal(s.over50Ms,1);assert.equal(summary([]).samples,0);});
test('bounded recording ignores invalid samples',()=>{const a=[];for(const n of [10,20,NaN,-1,30])record(a,n,2);assert.deepEqual(a,[20,30]);});
