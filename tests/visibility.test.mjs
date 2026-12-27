import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {Sight,partition} from '../src/visibility.js';
import {ChunkManager} from '../src/chunks.js';

const camera=new T.PerspectiveCamera(60,1,.1,20000);
test('screen edges, distance, rotation and zoom affect the view',()=>{
 const view=new Sight().set(camera,250);
 assert.ok(view.object(0,0,-50,1));
 assert.ok(!view.object(0,0,50,1));
 assert.ok(!view.object(0,0,-260,1));
 assert.ok(view.object(29,0,-50,1));
 const other=camera.clone();other.fov=30;other.updateProjectionMatrix();view.set(other,250);
 assert.ok(!view.object(29,0,-50,1));
 other.rotation.y=Math.PI;view.set(other,250);
 assert.ok(view.object(0,0,50,1));
});
test('mesh indices exclude invisible cells and restore them on a turn',()=>{
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute([0,0,-120,1,0,-120,1,1,-120,0,0,120,1,0,120,1,1,120],3));
 const m=partition(g,new T.MeshBasicMaterial(),true),c=camera.clone(),view=new Sight();
 m.selectCells(view.set(c,250),m.matrix);assert.equal(g.drawRange.count,3);assert.equal(g.index.getX(0),0);
 c.rotation.y=Math.PI;m.selectCells(view.set(c,250),m.matrix);
 assert.equal(g.drawRange.count,3);assert.equal(g.index.getX(0),3);
 m.selectCells(view.set(c,50),m.matrix);assert.equal(g.drawRange.count,0);
});
test('outstanding off-camera requests are canceled while close collision cells survive',()=>{
 const manager=new ChunkManager({client:{chunk:()=>new Promise(()=>{})}});
 manager.origin={lat:40,lon:-74};manager.renderDistance=800;
 const c=camera.clone();manager.sight=new Sight().set(c,800);
 manager.update(0,0);
 const chunks=[...manager.chunks.values()];
 assert.ok(chunks.length>0);
 c.rotation.y=Math.PI;manager.sight.set(c,800);manager.update(0,0);
 assert.ok(chunks.some(v=>v.controller.signal.aborted));
 assert.ok(chunks.some(v=>v.distance<=14&&!v.controller.signal.aborted));
 for(const v of manager.chunks.values())assert.ok(v.distance<=800&&(v.distance<=14||manager.sight.block(v.bounds)));
});
