import test from 'node:test';import assert from 'node:assert/strict';import {buildFish} from './mesh.mjs';
const m=buildFish();
test('finite vertex attributes and complete triangles',()=>{assert.equal(m.stride,9);assert.equal(m.vertices.length,m.triangles*3*m.stride);assert.ok(m.vertices.every(Number.isFinite));});
test('deterministic geometry',()=>assert.deepEqual(m.vertices,buildFish().vertices));
test('all eight materials represented; UV in bounds',()=>{const kinds=new Set();for(let i=0;i<m.vertices.length;i+=9){const v=m.vertices;kinds.add(v[i+8]);assert.ok(v[i+6]>=0&&v[i+6]<=1&&v[i+7]>=0&&v[i+7]<=1);}assert.deepEqual([...kinds].sort(),[0,1,2,3,4,5,6,7]);});
test('normal lengths and anatomical bounds',()=>{let deg=0;for(let i=0;i<m.vertices.length;i+=9){const v=m.vertices,n=Math.hypot(v[i+3],v[i+4],v[i+5]);assert.ok(Math.abs(n-1)<1e-6);if(n<1e-7)deg++;assert.ok(v[i]>=-2.5&&v[i]<=1.4);assert.ok(Math.abs(v[i+1])<=1.2&&Math.abs(v[i+2])<=1);}assert.equal(deg,0);});
test('body normals point outward',()=>{for(let i=0;i<m.vertices.length;i+=9){const v=m.vertices;if(v[i+8]===0)assert.ok(v[i+1]*v[i+4]+v[i+2]*v[i+5]>0);}});
