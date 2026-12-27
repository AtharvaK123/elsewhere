import test from 'node:test';
import assert from 'node:assert/strict';
import {solarVector,conditions,weatherURL} from '../src/climate.js';
import {streetBlocks,useOf} from '../src/blocks.js';
import {Interior} from '../src/interiors.js';
import {unproject} from '../src/geo.js';
import {chunkSnapshot} from '../src/openfreemap.js';
import {buildChunk,regionOf,tileRoadIndex} from '../src/chunk-builder.js';
import {carGeometry} from '../src/props.js';
import {STYLE} from '../src/facades.js';
import {Vector3} from 'three';
const origin={lat:40.7112,lon:-74.0085},rect={minX:-60,maxX:60,minZ:-60,maxZ:60};
const loc=([x,z])=>unproject(x,z,origin);
test('opposite longitudes have opposite sunlight at equinox, with morning sun in the east',()=>{
  const noon=new Date('2026-03-20T12:00:00Z');
  assert.ok(solarVector({lat:0,lon:0},noon).y>.99);
  assert.ok(solarVector({lat:0,lon:180},noon).y<-.99);
  assert.ok(solarVector({lat:0,lon:0},new Date('2026-03-20T06:00:00Z')).x>.99);
  assert.ok(solarVector(origin,new Date('2026-12-26T02:00:00Z')).y<0);
  assert.ok(solarVector({lat:35.66,lon:139.7},new Date('2026-12-26T02:00:00Z')).y>0);
});
test('weather requests use rounded destination coordinates and automatic timezone',()=>{
  const u=new URL(weatherURL(origin));assert.equal(u.searchParams.get('latitude'),'40.711');
  assert.equal(u.searchParams.get('longitude'),'-74.008');assert.equal(u.searchParams.get('timezone'),'auto');
});
test('clouds, rain, snow and fog are distinct and unavailable weather never invents readings',()=>{
  const current={cloud_cover:94,wind_speed_10m:18,wind_direction_10m:60,temperature_2m:1,precipitation:2};
  const rain=conditions({...current,weather_code:61}),snow=conditions({...current,weather_code:73});
  assert.ok(rain.rain&&rain.wet>0&&rain.wind===5);assert.ok(snow.snow&&!snow.rain);
  assert.equal(conditions({...current,precipitation:0,weather_code:45}).name,'Fog');
  assert.equal(conditions(null).temperature,undefined);
});
test('street cells split the plan before footprint geometry is built',()=>{
  const k=streetBlocks(rect,{onRoad:x=>Math.abs(x)<4});
  assert.notEqual(k(-23,0),k(23,0));assert.equal(k(-23,0),k(-19,20));
});
test('lots retain courtyard holes and height, map tags determine visits, and fuel point has equipment',()=>{
  const elements=[
    {kind:1,id:4,tags:{building:'office',height:'22'},geometry:[[-30,-30],[-5,-30],[-5,5],[-30,5]].map(loc),holes:[[[-20,-20],[-12,-20],[-12,-12],[-20,-12]].map(loc)]},
    {kind:2,id:5,tags:{poi:'fuel'},geometry:[loc([20,20])]}];
  const flow=buildChunk({elements,rect,origin,region:regionOf(origin.lat,origin.lon),roads:tileRoadIndex(elements,origin),seed:.29});
  let r;do{r=flow.next()}while(!r.done);
  const {venues,masses,colliders,detail}=r.value;
  assert.equal(masses[0][6],22);assert.equal(colliders.find(c=>c.building).holes.length,1);
  assert.deepEqual(venues.map(v=>v.type),['office','fuel']);assert.ok(detail.position.length>300);
  assert.equal(useOf({office:'company'}),'office');assert.equal(useOf({building:'apartments'}),'home');
});
test('OSM fuel nodes survive snapshot normalization',()=>{
  const tiles=chunkSnapshot([{id:2,tags:{amenity:'fuel'},...origin}]);
  assert.ok([...tiles.values()].flat().some(el=>el.kind===2&&el.tags.poi==='fuel'));
});
test('generated visits block furniture and respect room bounds',()=>{
  const v={position:new Vector3(),halfW:6,halfD:5,walls:[[-1,-2,1,-1]]};
  for(let i=0;i<25;i++)Interior.prototype.move.call(v,.1,new Set(['w']),0);
  assert.ok(v.position.z>=-1&&v.position.z<0);
  for(let i=0;i<60;i++)Interior.prototype.move.call(v,.1,new Set(['d','shift']),0);
  assert.ok(v.position.x<6&&v.position.x>5);
});
test('vehicle panels, glass, headlamps and tail lamps carry different shader flags',()=>{
  const g=carGeometry(),a=g.attributes.facadeInfo;
  const kinds=new Set(Array.from({length:a.count},(_,i)=>a.getX(i)));
  for(const key of ['GLASS','PAINT','LAMP','TAIL'])assert.ok(kinds.has(STYLE[key]));
  assert.ok(g.attributes.position.array.every(Number.isFinite));g.dispose();
});
