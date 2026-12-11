import test from 'node:test';import assert from 'node:assert/strict';import {W,warp,strips,turnScale} from './motion.mjs';
test('rest pose identity',()=>{for(let x=0;x<=W;x+=8)assert.deepEqual(warp(x,1,0,0),{x,y:0,scale:1});});
test('head stable for all phases',()=>{for(let t=0;t<7;t+=.1)assert.deepEqual(warp(800,t,1,1),{x:800,y:0,scale:1});});
test('pectoral root shares body mapping',()=>{for(let t=0;t<7;t+=.1)assert.deepEqual(warp(654,t,1,1,'pectoral'),warp(654,t,1,1));});
test('no inverted strips and finite deformation',()=>{for(let t=0;t<7;t+=.1)for(const l of ['body','tail','median','pectoral'])for(const {p,q} of strips(t,1,1,l)){assert.ok(q.x>p.x);assert.ok(p.scale>.8&&p.scale<=1);assert.ok([p.x,p.y,q.x,q.y].every(Number.isFinite));}});
test('strip coverage and continuity',()=>{const a=strips(2,.8,.7,'body');assert.equal(a[0].x,0);assert.equal(a.at(-1).x+a.at(-1).w,W);for(let i=1;i<a.length;i++)assert.deepEqual(a[i-1].q,a[i].p);});
test('turn endpoints and continuous foreshortening',()=>{assert.equal(turnScale(0),1);assert.equal(turnScale(1),-1);assert.ok(Math.abs(turnScale(.5))<1e-12);for(let i=1;i<=100;i++)assert.ok(Math.abs(turnScale(i/100)-turnScale((i-1)/100))<.032);});
