import {pointInPolygon,project} from './geo.js';
import {structureLevels} from './structures.js';

// A coarse flood fill of the land between mapped carriageways. Only grouping uses
// this grid. Each lot keeps the source footprint, courtyard rings and elevations.
export function streetBlocks(rect,roads) {
  const {minX,minZ,maxX,maxZ}=rect;
  const step=Math.max(4,(maxX-minX)/96,(maxZ-minZ)/96);
  const w=Math.max(1,Math.ceil((maxX-minX)/step)),h=Math.max(1,Math.ceil((maxZ-minZ)/step));
  const cells=new Int32Array(w*h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)
    if(roads.onRoad(minX+(i+.5)*step,minZ+(j+.5)*step,.25))cells[i+j*w]=-1;
  let n=0;
  for(let i=0;i<cells.length;i++){
    if(cells[i])continue;
    const queue=[i];cells[i]=++n;
    for(const p of queue){
      for(const q of [p-w,p+w,p%w?p-1:-1,p%w!==w-1?p+1:-1]){
        if(cells[q]===0){cells[q]=n;queue.push(q)}
      }
    }
  }
  return (x,z)=>cells[Math.min(h-1,Math.max(0,Math.floor((z-minZ)/step)))*w+Math.min(w-1,Math.max(0,Math.floor((x-minX)/step)))];
}
export function useOf(t){
  const kind=[t.poi,t.amenity,t.shop,t.subclass,t.building,t['building:use']];
  if(kind.some(k=>['fuel','gas_station','service_station'].includes(k)))return 'fuel';
  if(kind.some(k=>['cafe','restaurant','fast_food','bakery','pub','bar'].includes(k)))return 'cafe';
  if(kind.some(k=>['office','bank','government'].includes(k))||t.office&&t.office!=='no')return 'office';
  if(kind.some(k=>['retail','shop','supermarket','convenience','grocery','department_store','pharmacy'].includes(k))||t.shop)return 'market';
  if(kind.some(k=>['house','residential','detached','apartments','terrace'].includes(k)))return 'home';
  if(kind.some(k=>['school','college','university','library'].includes(k)))return 'library';
  return '';
}
export function planNeighborhood({buildings,geo,roads,rect,origin,elements,cleared,orientedBox}){
  const blockAt=streetBlocks(rect,roads),groups=new Map(),venues=[],masses=[],lotsWithoutFrame=[];
  const pois=elements.filter(e=>e.kind===2&&useOf(e.tags)).map(e=>({e,p:project(e.geometry[0].lat,e.geometry[0].lon,origin)}));
  for(const e of buildings){
    const {pts,holes}=geo(e);
    if(pts.length<3||cleared(pts))continue;
    const levels=structureLevels(e.tags),frame=orientedBox(pts);
    if(!frame){lotsWithoutFrame.push({e,pts,holes,levels,frame});continue}
    const {cx:x,cz:z,halfLong:l,halfShort:w,ux,uz}=frame;
    const k=blockAt(x,z);
    if(!groups.has(k))groups.set(k,[]);
    const group=groups.get(k),lot={e,pts,holes,levels,frame};
    group.push(lot);
    const kind=useOf(e.tags);
    masses.push([x,z,2*l,2*w,-Math.atan2(uz,ux),levels.base,levels.top,k]);
    if(levels.base>1||levels.open||levels.kind==='garage'||w<1.8||levels.top<2.4)continue;
    const inside=pois.find(({p,used})=>!used&&Math.abs(p[0]-x)<l+w&&Math.abs(p[1]-z)<l+w&&pointInPolygon(...p,pts)&&!holes.some(r=>pointInPolygon(...p,r)));
    if(inside)inside.used=true;
    const use=kind==='fuel'?'fuel':inside?useOf(inside.e.tags):kind;
    if(!use&&!['yes','commercial','mixed_use'].includes(e.tags.building))continue;
    // Pick a ground-level frontage on the side closest to a mapped road.
    const street=roads.nearest(x,z,Math.min(115,l+45));
    let door,score=Infinity;
    for(let i=0;i<pts.length;i++){
      const [ax,az]=pts[i],[bx,bz]=pts[(i+1)%pts.length],len=Math.hypot(ax-bx,az-bz);
      const px=(ax+bx)*.5,pz=(az+bz)*.5;
      const s=street?Math.hypot(px-street.x,pz-street.z)-Math.min(10,len)*.14:-len;
      if(s<score&&len>1.4){door=[px,pz];score=s}
    }
    if(door)lot.venue={x:door[0],z:door[1],type:use,name:String(inside?.e.tags.name||e.tags.name||'').slice(0,80),inferred:!use,width:2*l,depth:2*w,seed:e.id};
  }
  const lots=lotsWithoutFrame;
  for(const group of groups.values()){
    const business=group.some(l=>l.venue?.type==='office'||l.e.tags.building==='commercial');
    for(const lot of group){
      lots.push(lot);
      const v=lot.venue;if(!v)continue;
      if(!v.type)v.type=lot.levels.top>=34||lot.e.tags.building==='commercial'||(business&&lot.levels.top>=15)?'office':'home';
      venues.push(v);
    }
  }
  for(const {p:[x,z],e,used}of pois)if(!used)venues.push({x,z,type:useOf(e.tags),name:String(e.tags.name||'').slice(0,80),seed:e.id,inferred:false,point:true});
  return {lots,masses,venues};
}
