import * as T from 'three';

export function surfaceUniforms(){
  const loader=new T.TextureLoader(),uniforms={uWet:{value:0},uSnow:{value:0},uWind:{value:0},uCity:{value:null}};
  for(const name of ['Brick','Concrete','Asphalt']){
    const key=name.toLowerCase();
    const ready=uniforms['u'+name+'Ready']={value:0};
    for(const detail of [false,true]){
      const map=loader.load('./assets/scans/'+key+(detail?'-detail':'')+'.webp',()=>{ready.value+=.5});
      if(!detail)map.colorSpace=T.SRGBColorSpace;
      map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;
      uniforms['u'+name+(detail?'Relief':'Color')]={value:map};
    }
  }
  return uniforms;
}

// Detail maps store the two signed normal channels and displacement as RGB.
// Reconstruct tangent space from derivatives so mixed winding and street
// orientation use the same height field. Keep derivatives outside the march.
export const reliefShader=`
uniform float uWet,uSnow;
uniform samplerCube uCity;
mat3 reliefFrame(vec3 n,vec3 p,vec2 uv){
  vec3 a=dFdx(p),b=dFdy(p);vec2 s=dFdx(uv),t=dFdy(uv);
  vec3 u=cross(b,n),v=cross(n,a);
  vec3 i=u*s.x+v*t.x,j=u*s.y+v*t.y;
  float norm=inversesqrt(max(1e-12,max(dot(i,i),dot(j,j))));
  return mat3(i*norm,j*norm,n);
}
vec2 occlusionUV(sampler2D field,vec2 uv,vec3 eye,float depth,vec2 dx,vec2 dy){
  float layers=mix(16.,7.,clamp(eye.z,0.,1.));
  vec2 stride=eye.xy/max(.27,eye.z)*depth/layers;
  float level=0.,gap=1.-textureGrad(field,uv,dx,dy).b,previous=gap;
  for(int i=0;i<16;i++){
    if(gap<=0.)break;
    previous=gap;uv-=stride;level+=1./layers;
    gap=1.-textureGrad(field,uv,dx,dy).b-level;
  }
  return uv+stride*clamp(-gap/max(.0001,previous-gap),0.,1.);
}
void surfaceScan(sampler2D albedo,sampler2D detail,vec2 uv,float height,float weight,inout vec3 normalV,inout vec3 color){
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  mat3 frame=reliefFrame(normalV,-vViewPosition,uv);
  vec3 eye=normalize(vViewPosition)*frame;
  float nearFade=1.-smoothstep(6.,19.,length(vViewPosition));
  if(nearFade>.01)uv=occlusionUV(detail,uv,eye,height*nearFade,dx,dy);
  vec3 pixel=textureGrad(albedo,uv,dx,dy).rgb;
  vec3 relief=textureGrad(detail,uv,dx,dy).rgb;
  vec2 xy=(relief.rg*2.-1.)*.83;
  vec3 micro=normalize(frame*vec3(xy,sqrt(max(.01,1.-dot(xy,xy)))));
  normalV=normalize(mix(normalV,micro,weight));
  color=mix(color,(pixel*.7+color*.48)*(.76+.28*relief.b),weight);
}
vec3 mirrored(vec3 n){
  vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),n),viewMatrix);
  return textureCube(uCity,ray).rgb;
}`;
export const facadeTextures=`
uniform sampler2D uBrickColor,uBrickRelief,uConcreteColor,uConcreteRelief;
uniform float uConcreteReady,uBrickReady;`;
export const facadeNormals=`
float paint=1.-step(.5,abs(fragmentStyle-19.));
float scanFade=(1.-smoothstep(34.,90.,length(vViewPosition)))*(1.-facadeGlass);
if(vFacade>.5&&scanFade>.01){
  if(fragmentStyle==2.&&uBrickReady>.9)surfaceScan(uBrickColor,uBrickRelief,vFacadeUv/2.2,.018,scanFade,normal,diffuseColor.rgb);
  else if(fragmentStyle!=0.&&uConcreteReady>.9)surfaceScan(uConcreteColor,uConcreteRelief,vFacadeUv/3.,.012,scanFade*.68,normal,diffuseColor.rgb);
}
if(paint>.5){
  // A metallic base with micaceous flakes underneath a separate smooth dielectric coat.
  vec3 cell=floor(vPaintPoint*290.);
  float grain=facadeHash(cell.xy+cell.z*vec2(.921,1.558));
  float nearCar=1.-smoothstep(3.,16.,length(vViewPosition));
  vec3 flake=vec3(grain-.5,facadeHash(cell.yz-cell.x)-.5,facadeHash(cell.xz+cell.y)-.5);
  normal=normalize(normal+flake*nearCar*.125);
  roughnessFactor=.27+.13*grain*nearCar;metalnessFactor=.61;
  diffuseColor.rgb*=.92+.25*grain*nearCar;
  facadeEmit+=vec3(.75,.76,.84)*smoothstep(.96,1.,grain)*nearCar*pow(max(0.,dot(normal,normalize(vViewPosition))),3.)*.05*(1.-.8*uNight);
}
`;
export const groundTextures=`
uniform sampler2D uAsphaltColor,uAsphaltRelief;
uniform float uAsphaltReady;`;
export const groundNormals=`
float road=1.-step(.5,abs(vGroundKind-18.));
if(road>.5){
  float fade=1.-smoothstep(30.,90.,length(vViewPosition));
  if(uAsphaltReady>.9&&fade>.01)surfaceScan(uAsphaltColor,uAsphaltRelief,vGroundMeters/3.,.008,fade,normal,diffuseColor.rgb);
  float puddle=smoothstep(.3,.68,earthNoise(vGroundMeters*.35));
  float wet=uWet*(.42+.58*puddle);
  roughnessFactor=mix(.89,.085,wet);diffuseColor.rgb*=1.-.46*wet;
  if(wet>.01)totalEmissiveRadiance+=mirrored(normal)*wet*(.045+.5*pow(1.-abs(dot(normal,normalize(vViewPosition))),4.));
}
if(uSnow>.01)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.91,.97),(.32+.46*earthNoise(vGroundMeters*.55))*(1.-.72*road));`;

