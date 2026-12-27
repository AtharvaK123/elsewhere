import * as T from 'three';

// The map worker owns whole blocks. Test each candidate before requesting it,
// then use measured heights and tighter geometry bounds for individual draws.
export class Sight {
  constructor(){
    this.planes=new T.Frustum();this.matrix=new T.Matrix4();
    this.eye=new T.Vector3();this.box=new T.Box3();this.sphere=new T.Sphere();
  }
  set(camera,distance){
    camera.updateMatrixWorld();
    this.eye.copy(camera.position);this.distance=distance;
    this.planes.setFromProjectionMatrix(this.matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    return this;
  }
  intersects(box){
    return box.distanceToPoint(this.eye)<=this.distance&&this.planes.intersectsBox(box);
  }
  block(b){
    this.box.min.set(b.minX,b.minY??-4,b.minZ);
    this.box.max.set(b.maxX,b.maxY??900,b.maxZ);
    return this.intersects(this.box);
  }
  object(x,y,z,radius){
    this.sphere.center.set(x,y,z);this.sphere.radius=radius;
    return this.eye.distanceToSquared(this.sphere.center)<=(this.distance+radius)**2&&this.planes.intersectsSphere(this.sphere);
  }
}

// Divide dense static geometry into spatial batches without duplicating its
// attribute buffers. Faces spanning a boundary stay whole in one indexed batch.
export function partition(geometry,material,cast){
  const pos=geometry.attributes.position,bins=new Map();
  for(let i=0;i<pos.count;i+=3){
    const x=Math.floor(pos.getX(i)/64),z=Math.floor(pos.getZ(i)/64);
    const k=x*65536+z;
    let indices=bins.get(k);
    if(!indices){indices=[];bins.set(k,indices)}
    indices.push(i,i+1,i+2);
  }

  const cells=[],v=new T.Vector3();
  for(const ids of bins.values()){
    const box=new T.Box3();
    for(const idx of ids)box.expandByPoint(v.fromBufferAttribute(pos,idx));
    cells.push({box,ids:new Uint32Array(ids),visible:true});
  }
  const index=new T.BufferAttribute(new Uint32Array(pos.count),1).setUsage(T.DynamicDrawUsage);
  geometry.setIndex(index);
  const mesh=new T.Mesh(geometry,material);
  mesh.castShadow=cast;mesh.receiveShadow=true;
  const transformed=new T.Box3();
  // Repack only when a cell crosses a view boundary. One draw per material
  // regardless of how many cells are visible in this chunk.
  function pack(){
    let offset=0;
    for(const cell of cells)if(cell.visible){
      index.array.set(cell.ids,offset);offset+=cell.ids.length;
    }
    geometry.setDrawRange(0,offset);
    if(offset){
      index.clearUpdateRanges();index.addUpdateRange(0,offset);index.needsUpdate=true;
    }
  }
  pack();
  mesh.selectCells=(sight,matrix)=>{
    let changed=false;
    for(const cell of cells){
      const visible=sight.intersects(transformed.copy(cell.box).applyMatrix4(matrix));
      if(cell.visible!==visible){changed=true;cell.visible=visible}
    }
    if(changed)pack();
  };
  return mesh;
}
