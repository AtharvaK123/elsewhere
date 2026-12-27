import * as T from 'three';

// Color-coded block masses double as a cheap reflection scene. Six small faces
// are refreshed together after movement, loading more lots, or a lighting change.
export class Layers {
  constructor(world){
    this.world=world;this.mode='finished';this.dirty=true;
    this.clay=new T.MeshStandardMaterial({color:0xd1d7d7,roughness:.94});
    this.paving=new T.MeshStandardMaterial({vertexColors:true,roughness:.94});
    this.cube=new T.WebGLCubeRenderTarget(96,{generateMipmaps:false,minFilter:T.LinearFilter});
    world.uniforms.uCity.value=this.cube.texture;
    this.probe=new T.CubeCamera(.5,850,this.cube);
    this.proxy=new T.Scene();this.proxy.background=new T.Color();
    this.sun=new T.DirectionalLight();this.ambient=new T.HemisphereLight(0xffffff,0x828c9e);
    const ground=new T.Mesh(new T.PlaneGeometry(24000,24000),new T.MeshLambertMaterial({color:0x7d8184}));
    ground.rotation.x=-Math.PI/2;ground.position.y=-.5;
    this.proxy.add(this.sun,this.ambient,ground);
    this.blockMat=new T.MeshLambertMaterial();
    this.box=new T.BoxGeometry();
    this.last=new T.Vector3(1e6,1e6,1e6);
    this.loadStones().catch(()=>{ /* Terrain stays usable if the optional scan is offline. */ });
  }
  async loadStones(){
    const [file,map]=await Promise.all([fetch('./assets/scans/rock.bin'),new T.TextureLoader().loadAsync('./assets/scans/rock.webp')]);
    if(!file.ok)return;
    const a=new Uint16Array(await file.arrayBuffer()),n=7914;
    const points=new Float32Array(n*3),uv=new Float32Array(n*2);
    for(let i=0;i<n;i++){
      for(let j=0;j<3;j++)points[i*3+j]=(a[i*5+j]/65535-.5)/.87;
      uv[2*i]=a[5*i+3]/65535;uv[2*i+1]=a[5*i+4]/65535;
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.BufferAttribute(points,3));
    geometry.setAttribute('uv',new T.BufferAttribute(uv,2));
    geometry.setIndex(new T.BufferAttribute(a.slice(n*5),1));geometry.computeVertexNormals();
    map.flipY=false;map.colorSpace=T.SRGBColorSpace;
    this.stones=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({map,roughness:.94}),24);
    this.stones.frustumCulled=false;this.stones.receiveShadow=true;this.stones.count=0;
    this.world.scene.add(this.stones);this.dirty=true;
  }
  adopt(c){
    this.dirty=true;
    if(c.shell){c.shell.visible=this.mode!=='blocks';c.shell.material=this.mode==='finished'?this.world.materials.solid:this.clay}
    if(c.detail){c.detail.visible=this.mode!=='blocks';c.detail.material=this.mode==='finished'?this.world.materials.solid:this.clay}
    if(c.paving)c.paving.material=this.mode==='finished'?this.world.materials.ground:this.paving;
    for(const obj of [c.shopSigns,c.pools])if(obj)obj.visible=this.mode==='finished';
  }
  set(mode){
    if(!['blocks','model','finished'].includes(mode))return;
    const w=this.world;
    this.mode=mode;this.dirty=true;
    w.landmarkRoot.visible=mode!=='blocks';
    w.traffic.mesh.visible=w.pedestrians.root.visible=mode==='finished';
    for(const c of w.chunks.chunks.values())this.adopt(c);
    if(this.blocks)this.blocks.visible=mode==='blocks';
    this.lastUpdate=-1;
  }
  update(time){
    const w=this.world,origin=w.camera.position;
    if(time<this.lastUpdate+.35)return;
    this.lastUpdate=time;
    if(!this.dirty&&origin.distanceToSquared(this.last)<9&&this.size===w.chunks.chunks.size)return;
    this.dirty=false;this.size=w.chunks.chunks.size;this.last.copy(origin);
    const masses=[],rocks=[],temp=new T.Object3D(),color=new T.Color();
    for(const c of w.chunks.chunks.values()){
      if(c.state!=='ready'||!c.group.visible)continue;
      for(const m of c.masses)if((this.mode==='blocks'?w.sight.object(m[0],(m[5]+m[6])/2,m[1],Math.hypot(m[2],m[3],m[6]-m[5])/2):(m[0]-origin.x)**2+(m[1]-origin.z)**2<480**2))masses.push(m);
      for(const r of c.stones)if(w.sight.object(r[0],r[1],r[2],1)&&(r[0]-origin.x)**2+(r[2]-origin.z)**2<55**2)rocks.push(r);
    }
    if(this.stones){
      this.stones.visible=this.mode==='finished';
      this.stones.count=Math.min(rocks.length,24);
      for(let i=0;i<this.stones.count;i++){
        const [x,y,z,size,yaw]=rocks[i];temp.position.set(x,y-.02,z);temp.rotation.y=yaw;temp.scale.setScalar(size);
        temp.updateMatrix();this.stones.setMatrixAt(i,temp.matrix);
      }
      this.stones.instanceMatrix.needsUpdate=true;
    }
    if(!this.blocks||this.blocks.instanceMatrix.count<masses.length){
      if(this.blocks){this.blocks.removeFromParent();this.blocks.dispose()}
      this.blocks=new T.InstancedMesh(this.box,this.blockMat,Math.max(128,masses.length*2));
      this.blocks.frustumCulled=false;this.blocks.castShadow=true;
    }
    this.blocks.count=masses.length;
    const palette=[0x97bcc9,0xeac497,0xf09f76,0x809fae,0xd1afc2,0x84c6b0];
    masses.forEach(([x,z,sx,sz,yaw,b,h,key],i)=>{
      temp.position.set(x,(b+h)*.5,z);temp.rotation.y=yaw;temp.scale.set(sx,h-b,sz);
      temp.updateMatrix();this.blocks.setMatrixAt(i,temp.matrix);
      this.blocks.setColorAt(i,color.set(palette[Math.abs(key)%palette.length]));
    });
    this.blocks.instanceMatrix.needsUpdate=true;
    if(this.blocks.instanceColor)this.blocks.instanceColor.needsUpdate=true;
    this.blocks.visible=true;
    if(this.mode==='blocks'){w.scene.add(this.blocks);return}
    this.proxy.add(this.blocks);
    if(this.mode==='model')return;
    this.proxy.background.copy(w.scene.fog.color);
    this.ambient.intensity=w.ambient.intensity;
    this.sun.color.copy(w.sun.color);this.sun.intensity=w.sun.intensity;
    this.sun.position.copy(w.sky.uniforms.sun.value);
    this.probe.position.copy(origin);
    this.probe.update(w.renderer,this.proxy);
  }
}
