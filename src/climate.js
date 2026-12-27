import * as T from 'three';
import { SKY } from './scenery.js';
const rad=Math.PI/180,clamp=T.MathUtils.clamp;
const zones={'new-york':'America/New_York',paris:'Europe/Paris',tokyo:'Asia/Tokyo',santorini:'Europe/Athens',london:'Europe/London',rome:'Europe/Rome'};

// Approximate solar position from UTC, including longitude and the equation of time.
// No dependence on the viewer's device time zone or an available weather service.
export function solarVector({lat,lon},now){
  const year=now.getUTCFullYear(),day=(now-Date.UTC(year,0,1))/86400000;
  const a=2*Math.PI*(day-.5)/365.2425;
  const eq=229.18*(.000075+.001868*Math.cos(a)-.032077*Math.sin(a)-.014615*Math.cos(2*a)-.040849*Math.sin(2*a));
  const decl=.006918-.399912*Math.cos(a)+.070257*Math.sin(a)-.006758*Math.cos(2*a)+.000907*Math.sin(2*a)-.002697*Math.cos(3*a)+.00148*Math.sin(3*a);
  const h=((day%1)*360-180+lon+eq/4)*rad,phi=lat*rad,d=Math.cos(decl),s=Math.sin(decl);
  return new T.Vector3(-d*Math.sin(h),s*Math.sin(phi)+d*Math.cos(h)*Math.cos(phi),d*Math.cos(h)*Math.sin(phi)-s*Math.cos(phi)).normalize();
}
export function conditions(obs){
  if(!obs)return {name:'Weather unavailable',snow:false,rain:false,cover:0,wind:0,wet:0,fog:0};
  const code=obs.weather_code,snow=[71,73,75,77,85,86].includes(code),storm=code>=95;
  const rain=!snow&&(code>=51||obs.precipitation>0),fog=code===45||code===48;
  const cover=clamp(obs.cloud_cover/100,0,1);
  return {name:storm?'Thunderstorms':snow?'Snow':rain?'Rain':fog?'Fog':cover>.85?'Overcast':cover>.25?'Partly cloudy':'Clear',
    cover,wind:obs.wind_speed_10m/3.6,angle:obs.wind_direction_10m*rad,wet:rain?clamp(.45+obs.precipitation/4,.45,1):0,
    fog:fog?.87:storm?.62:rain||snow?.42:cover*.13,snow,rain,amount:clamp(.24+obs.precipitation/3,.24,1),temperature:Math.round(obs.temperature_2m)};
}
export function weatherURL({lat,lon}){
  return 'https://api.open-meteo.com/v1/forecast?latitude='+lat.toFixed(3)+'&longitude='+lon.toFixed(3)+'&current=temperature_2m,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m&timezone=auto';
}
export class Climate {
  constructor(world,onUpdate){
    this.world=world;this.onUpdate=onUpdate;this.mode='auto';
    this.fx=precipitation();world.scene.add(this.fx);
    this.lastMinute=-1;this.next=0;
  }
  visit(place){
    this.pending?.abort();this.place=place;this.zone=zones[place.id];this.weather=conditions(null);
    this.status='Loading weather';this.stamp=0;this.refresh();this.apply();
  }
  async refresh(){
    this.next=Date.now()+900000;
    const pending=this.pending=new AbortController();
    const timer=setTimeout(()=>pending.abort(),9000);
    try{
      const res=await fetch(weatherURL(this.place),{signal:pending.signal,referrerPolicy:'no-referrer'});
      if(!res.ok)throw Error('Weather offline');
      const {current,timezone}=await res.json();
      if(pending!==this.pending)return;
      if(!current||!['temperature_2m','is_day','precipitation','weather_code','cloud_cover','wind_speed_10m','wind_direction_10m'].every(k=>Number.isFinite(current[k])))throw Error('Incomplete weather');
      new Intl.DateTimeFormat('en',{timeZone:timezone}).format();
      this.zone=timezone;this.weather=conditions(current);this.status='';this.stamp=Date.now();
    }catch{
      if(pending!==this.pending)return;
      const stale=Date.now()-this.stamp<1800000;
      if(!stale)this.weather=conditions(null);
      this.status=stale?'Last weather update':'Weather unavailable';
      this.next=Date.now()+180000;
    }finally{clearTimeout(timer)}
    this.apply();
  }
  set(mode){this.mode=mode;if(this.place)this.apply()}
  apply(now=new Date()){
    const w=this.world,sky=w.sky.uniforms,c=this.weather;
    const sun=solarVector(this.place,now);
    const elev=Math.asin(sun.y)/rad;
    const darkness=this.mode==='auto'?1-T.MathUtils.smoothstep(elev,-8,5):Number(this.mode==='night');
    const dusk=this.mode==='auto'?(1-T.MathUtils.smoothstep(Math.abs(elev),0,14))*(1-c.cover):0;
    const moon=darkness>.55;
    w.night=moon;
    if(this.mode!=='auto')sun.set(-.48,.74,-.34).normalize();
    else if(moon)sun.negate();
    sun.y=Math.max(.07,sun.y);sun.normalize();
    sky.sun.value.copy(sun);
    sky.night.value=darkness;sky.clouds.value=c.cover;sky.wind.value=c.wind;
    for(const key of ['top','horizon','ground','fog']){
      const col=key==='fog'?w.scene.fog.color:sky[key].value;
      col.set(SKY.day[key]).lerp(new T.Color(key==='top'?0x778698:0xbbc4c9),c.cover*.92)
        .lerp(new T.Color(key==='top'?0x625994:0xffac73),dusk*.88)
        .lerp(new T.Color(SKY.night[key]),darkness);
    }
    w.uniforms.uSkyTint.value.copy(sky.horizon.value);w.uniforms.uNight.value=darkness;
    w.uniforms.uWet.value=c.wet;w.uniforms.uSnow.value=+c.snow;w.uniforms.uWind.value=c.wind;
    w.sun.intensity=(2.9-2.46*darkness)*(1-.82*c.cover);
    w.sun.color.set(0xfff1d6).lerp(new T.Color(0xff9453),dusk).lerp(new T.Color(0x98b9ff),darkness);
    w.ambient.intensity=2.12-1.36*darkness;w.ambient.color.set(0xe0f0ff).lerp(new T.Color(0x98bcf6),darkness);
    w.renderer.toneMappingExposure=1.05+.09*darkness;w.materials.pool.visible=darkness>.32;
    w.ground.material.color.set(0xa9ad98).lerp(new T.Color(0x39475a),darkness);
    this.fog();
    const u=this.fx.material.uniforms;u.snow.value=+c.snow;
    u.drift.value.set(-Math.sin(c.angle||0)*c.wind,Math.cos(c.angle||0)*c.wind);
    this.fx.geometry.setDrawRange(0,Math.floor((c.amount||0)*2600));
    w.layers.dirty=true;
    const clock=new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',timeZone:this.zone||'UTC'}).format(now);
    this.summary={time:clock+(this.zone?'':' UTC'),weather:this.status==='Loading weather'?'Loading weather':this.status==='Weather unavailable'?this.status:c.name+' · '+c.temperature+'°C'+(this.status?' (cached)':''),zone:this.zone,mode:this.mode,night:moon};
    this.onUpdate(this.summary);
  }
  fog(){
    const w=this.world,f=this.weather?.fog||0;
    w.scene.fog.near=w.renderDistance*.65*(1-f)**2;
    w.scene.fog.far=w.renderDistance*1.3*(1-f);
  }
  update(time,reduced){
    if(!this.place)return;
    const now=Date.now();
    if(now>this.next)this.refresh();
    if(Math.floor(now/60000)!==this.lastMinute){this.lastMinute=Math.floor(now/60000);this.apply()}
    this.world.sky.uniforms.time.value=reduced?0:time;
    this.fx.visible=(this.weather.rain||this.weather.snow)&&this.world.layers.mode==='finished';
    this.fx.material.uniforms.time.value=reduced?0:time;
    this.fx.position.copy(this.world.camera.position);
  }
}

function precipitation(){
  const geo=new T.BufferGeometry(),pos=new Float32Array(2600*3);
  for(let i=0;i<pos.length;i++)pos[i]=Math.random()*24;
  geo.setAttribute('position',new T.BufferAttribute(pos,3));
  const material=new T.ShaderMaterial({
    uniforms:{time:{value:0},snow:{value:0},drift:{value:new T.Vector2()}},
    depthWrite:false,transparent:true,
    vertexShader:`uniform float time,snow;uniform vec2 drift;
      #include <common>
      #include <logdepthbuf_pars_vertex>
      void main(){
        vec3 v=position+vec3(drift.x*.35,mix(-11.,-1.45,snow),drift.y*.35)*time-cameraPosition;
        v.x+=snow*sin(time*1.4+position.z)*.65;
        vec4 mv=modelViewMatrix*vec4(mod(v,24.)-12.,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(mix(76.,30.,snow)/max(1.,-mv.z),1.5,18.);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:`uniform float snow;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      void main(){
        vec2 p=gl_PointCoord-.5;p.x+=p.y*.1;
        float a=1.-smoothstep(.15,.5,length(p*vec2(mix(6.,1.,snow),1.)));
        gl_FragColor=vec4(.85,.93,1.,a*mix(.48,.9,snow));
        #include <logdepthbuf_fragment>
      }`
  });
  const points=new T.Points(geo,material);points.frustumCulled=false;points.visible=false;return points;
}
