import * as T from 'three';
import {MeshBuilder,base,car,pump,rgb} from './props.js';
import {moveInput} from './first-person.js';
import {STYLE} from './facades.js';

export const names={office:'Office',fuel:'Gas station',market:'Market',home:'Apartment',cafe:'Café',library:'Library'};

// Walkable, generated spaces. The outdoor player stays at the original location
// during a visit, so room coordinates never leak into streaming or multiplayer.
export class Interior {
  constructor(place,world){
    this.type=place.type;this.scene=new T.Scene();this.walls=[];
    const scene=this.scene,gas=place.type==='fuel',office=place.type==='office';
    let seed=Math.abs(Number(place.seed)||17)%2147483647;
    const random=()=>((seed=seed*16807%2147483647)/2147483647);
    const b=new MeshBuilder(),glow=new MeshBuilder(),wood=0xc48c5d,ink=0x213342,white=0xeee9d9,
      accent=[0x136665,0x28517c,0x9c4633,0x385849][Math.floor(random()*4)],trim=0xdaa563;
    const W=this.halfW=gas?12:Math.max(8,Math.min(11,(place.width||18)*.5));
    const D=this.halfD=gas?13:Math.max(8,Math.min(10,(place.depth||18)*.5));
    this.position=new T.Vector3(0,0,D-1.25);
    const block=(x,z,w,d)=>this.walls.push([x-w/2-.27,z-d/2-.27,x+w/2+.27,z+d/2+.27]);
    const piece=(name,x,y,z,w,h,d,color,light=false,yaw=0)=>{
      const matrix=base(x,y,z,yaw).scale(new T.Vector3(w,h,d));
      (light?glow:b).shape(name,matrix,rgb(color),STYLE.PLAIN);
    };
    const box=(x,y,z,w,h,d,col,solid=false,light=false)=>{
      piece('box',x,y,z,w,h,d,col,light);
      if(solid)block(x,z,w,d);
    };
    const cyl=(x,y,z,w,h,col)=>piece('cyl',x,y,z,w,h,w,col);
    const sign=(label,x,y,z,width,color='#17393b')=>{
      const canvas=document.createElement('canvas');canvas.width=768;canvas.height=128;
      const ctx=canvas.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,768,128);
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 68px system-ui';ctx.fillStyle='#fff5da';
      ctx.fillText(label,384,60,700);
      const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
      const mesh=new T.Mesh(new T.PlaneGeometry(width,width/6),new T.MeshBasicMaterial({map,toneMapped:false}));
      mesh.position.set(x,y,z);scene.add(mesh);
    };
    const plant=(x,z)=>{
      cyl(x,.26,z,.51,.52,0xc5794f);cyl(x,.55,z,.54,.08,0xe2b394);
      for(let i=0;i<8;i++)piece('sphere',x+Math.sin(i)*.19,.82+random()*.44,z+Math.cos(i)*.19,.31,.65,.27,i%2?0x336b48:0x56884c);
      block(x,z,.48,.48);
    };
    const chair=(x,z,color)=>{
      cyl(x,.21,z,.075,.42,ink);cyl(x,.045,z,.45,.08,ink);
      box(x,.46,z,.52,.1,.51,color,true);box(x,.73,z+.24,.52,.55,.09,color);
    };
    const desk=(x,z)=>{
      box(x,.75,z,1.86,.075,.8,wood,true);
      for(const i of [-.84,.84])box(x+i,.37,z,.07,.74,.72,ink);
      box(x,1,z-.2,.08,.4,.08,ink);box(x,1.21,z-.17,.86,.47,.06,ink);
      box(x,1.21,z-.135,.79,.39,.008,0x6da9bd,false,true);
      for(let i=0;i<4;i++)box(x-.1,1.32-i*.061,z-.129,.26+random()*.2,.017,.009,white,false,true);
      box(x,.804,z+.16,.56,.024,.18,ink);
      cyl(x+.68,.868,z+.11,.1,.16,white);chair(x,z+.76,accent);
    };
    const shelf=(x,z,books=false)=>{
      box(x,1.07,z,2,2.14,.12,ink,true);
      for(let i=0;i<5;i++){
        box(x,.14+i*.41,z+.18,2,.046,.42,wood);
        for(let j=0;j<10;j++){
          const h=.17+random()*.19;
          box(x-.89+j*.196,.164+i*.41+h/2,z+.19,books?.176:.14,h,.22,[0xe2b548,white,accent,0xbc5b45,0x72a6b5][Math.floor(random()*5)]);
        }
      }
      block(x,z+.22,2,.42);
    };
    const bathroom=()=>{
      const x=W-2.3,z=-D+2.2;
      box(x-2.25,1.7,z,.13,3.4,4.5,0xd0d6ce,true);
      box(x+.73,1.7,z+2.18,3.06,3.4,.14,0xd0d6ce,true);
      box(x-1.52,2.92,z+2.18,1.5,.96,.14,0xd0d6ce);
      sign('RESTROOM',x-1.48,2.69,z+2.27,1.75);
      for(const side of [-1,1]){
        const a=x+side*.91;
        box(a,.52,z-1.87,.57,.97,.35,white,true);
        piece('cyl',a,.26,z-1.48,.59,.51,.76,white);piece('cyl',a,.525,z-1.48,.43,.024,.58,0x769396);
        box(a+.59,.97,z-1.11,.074,1.94,2,accent,true);
      }
      box(x+1.86,.84,z+.88,.7,.14,1.75,white,true);
      cyl(x+1.86,.927,z+.88,.55,.09,0x839896);cyl(x+2.09,1.05,z+.88,.06,.28,ink);
      box(x+2.14,1.65,z+.88,.04,.97,1.6,0x9bb8c3);
    };
    box(0,-.1,0,W*2,.2,D*2,gas?0x818584:0xb9b0a2);
    const store=gas?-5:D;
    const ceiling=gas?4.4:3.65;
    if(!gas){
      for(let z=-D;z<D;z+=1.12)box(0,.003,z,W*2,.004,.012,0x807d75);
      for(let x=-W;x<W;x+=1.12)box(x,.003,0,.012,.004,D*2,0x807d75);
    }
    for(const side of [-1,1]){
      box(side*W,ceiling/2,(store-D)/2,.16,ceiling,store+D,white);
      for(let z=-D+1.55;z<store-1;z+=3.15){
        box(side*(W-.095),1.99,z,.04,2.27,2.77,ink);
        box(side*(W-.13),1.99,z,.026,2.13,2.61,world.night?0x304964:0xa6c6dc,false,true);
        box(side*(W-.17),1.99,z,.07,2.2,.065,ink);
        box(side*(W-.2),.85,z,.32,.09,2.85,wood);
      }
    }
    box(0,ceiling/2,-D,W*2,ceiling,.16,accent);
    box(0,ceiling,(store-D)/2,W*2,.16,store+D,white);
    for(let x=-W+2;x<W;x+=3.5)for(let z=-D+1.5;z<store;z+=3.6)
      box(x,ceiling-.095,z,1.9,.05,.48,0xffedcf,false,true);
    if(!gas)box(0,1.85,D,W*2,3.7,.16,white);
    if(office){
      bathroom();
      box(0,.48,3.3,4,.96,.89,accent,true);box(0,1,3.3,4.17,.09,1,wood);
      for(let x=-1.92;x<2;x+=.15)box(x,.48,3.76,.075,.9,.04,trim);
      box(-.98,1.23,3.3,.72,.41,.07,ink);
      sign('RECEPTION',0,.67,3.8,2.02);
      for(let i of [-1,1])plant(i*2.65,3.26);
      for(const x of [-W+2,-W+4.4,W-2,W-4.4])for(const z of [-2.35,.15]){
        desk(x,z);box(x,.69,z-.52,2.28,1.38,.09,0x728b8b,true);
        box(x-1.1,.69,z+.47,.08,1.38,1.9,0x728b8b,true);
      }
      desk(-2,-D+1.55);desk(.2,-D+1.55);shelf(-W+1.5,-D+.19,true);
      sign('WORKSPACE',-1,2.56,-D+.1,4.6);
      for(const s of [-1,1]){box(s*5,.36,D-1.53,3,.62,1.16,accent,true);box(s*5,.82,D-1.98,3,.46,.26,accent)}
    }else if(gas){
      for(const s of [-1,1]){
        box(s*6.75,1.85,-5,10.5,3.7,.2,0x487282,true);
        for(let j=0;j<4;j++)box(s*(2+j*2.8),1.85,-4.85,.09,3.7,.1,ink);
        for(const z of [1,6]){
          const x=s*3.35;
          pump(b,x,z,0);block(x,z,1.65,.88);
          sign(z===1?'DIESEL':'UNLEADED',x,1.87,z+.32,1.13,'#be452f');
          sign('0.00',x,1.36,z+.308,.62);
          box(x,2.29,z-.71,.38,4.58,.38,white,true);
          box(x,.48,z-.71,.44,.94,.44,0xffc838);
          box(x,4.34,z+1,2.7,.07,.64,0xfff2da,false,true);
          for(const k of [-1,1])box(x+2.3*k,.012,z,.105,.013,4.1,white);
        }
      }
      box(0,4.61,3.5,16,.4,12,white);box(0,4.82,3.5,16.1,.29,12.1,0xdf4028);
      sign('FUEL   /   24H',0,4.64,9.58,4.1,'#b43628');
      box(0,3.92,-5,24,.86,.31,0xc34330);sign('MARKET',0,3.88,-4.82,3.45,'#b43628');
      for(let i=-4;i<=4;i++)shelf(i*2.27,-D+.25);
      box(-5,.55,-8.1,3.4,1.1,.93,wood,true);desk(3,-9.4);
      car(b,base(5.19,0,5.8,.06),0x9b2821);block(5.19,5.8,1.99,4.5);
      for(let i=-5;i<=5;i++)box(i*6,2,-19-random()*5,5.9,6+random()*10,6,0x6e828a);
    }else if(place.type==='home'){
      bathroom();box(-3,.35,1,3.4,.67,1.3,accent,true);box(-3,.8,1.65,3.4,.93,.2,accent);
      box(-3,.27,-1,2,.5,.94,wood,true);box(-3,1.32,-3.4,3,1.7,.14,ink,true);
      box(-W+2.9,.55,-D+.58,5,1.1,1,wood,true);box(-W+2.9,1.12,-D+.58,5,.08,1,white);
      box(4,.36,3,2.3,.7,3.2,white,true);box(4,.725,3.67,2.38,.08,1.92,accent);
      for(const x of [3.48,4.52])box(x,.82,1.91,.86,.22,.53,0xd6cdb7);
      plant(1.6,2);shelf(-W+1.5,-D+4,true);
    }else{
      const books=place.type==='library',cafe=place.type==='cafe';
      sign(books?'READING ROOM':cafe?'ESPRESSO  /  TEA':'FRESH MARKET',0,2.83,-D+.1,4.4);
      for(let x=-6;x<7;x+=2.1)shelf(x,-D+.28,books);
      box(0,.53,-D+2.9,6,1.06,1.1,accent,true);
      box(0,1.11,-D+2.9,6.16,.09,1.19,wood);
      for(const x of [-4,4])for(const z of [-1.4,2.2,5.8]){
        if(!cafe){shelf(x,z,books);shelf(x+Math.sign(x)*2,z,books);continue}
        cyl(x,.4,z,.12,.8,ink);cyl(x,.82,z,1.44,.09,wood);block(x,z,1.38,1.38);
        for(const side of [-1,1]){chair(x+.2,z+side);cyl(x+side*.28,.94,z+.06,.13,.16,white)}
      }
      plant(3.78,-D+2.8);plant(-3.78,-D+2.8);
    }
    const main=new T.Mesh(b.geometry(),world.materials.solid);
    main.castShadow=main.receiveShadow=true;scene.add(main);
    scene.add(new T.Mesh(glow.geometry(),new T.MeshBasicMaterial({vertexColors:true})));
    scene.background=new T.Color(world.night?0x142139:0x98c9ea);
    scene.add(new T.HemisphereLight(0xfff4e0,0xceced8,gas&&world.night?1.3:2.05));
    const sun=new T.DirectionalLight(0xffebca,gas&&world.night?.33:1.1);
    sun.position.set(5,9,3);scene.add(sun);
    const lamp=new T.PointLight(0xffedcf,29,15,1.8);lamp.position.set(0,3.1,gas?4:2);scene.add(lamp);
    const back=new T.PointLight(0xcbeaff,21,13,1.8);back.position.set(-1,3.2,-D+3);scene.add(back);
  }
  move(dt,keys,yaw){
    const {x,z,running}=moveInput(keys),speed=(running?3.8:2.15)*dt/Math.max(1,Math.hypot(x,z));
    const p=this.position,can=(a,b)=>Math.abs(a)<this.halfW-.44&&Math.abs(b)<this.halfD-.44&&!this.walls.some(([l,n,r,s])=>a>l&&a<r&&b>n&&b<s);
    const nx=p.x+speed*(x*Math.cos(yaw)+z*Math.sin(yaw)),nz=p.z+speed*(z*Math.cos(yaw)-x*Math.sin(yaw));
    if(can(nx,p.z))p.x=nx;if(can(p.x,nz))p.z=nz;
  }
  dispose(shared){
    this.scene.traverse(o=>{if(!o.isMesh)return;o.geometry.dispose();if(o.material!==shared){o.material.map?.dispose();o.material.dispose()}});
  }
}
