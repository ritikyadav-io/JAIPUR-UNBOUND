'use strict';
const $=id=>document.getElementById(id);
function readSave(){
  try{return JSON.parse(localStorage.getItem('pink-city-v2'))||{}}
  catch(error){console.warn('Could not restore local progress',error);return {}}
}
const profile={best:0,unlocked:0,gold:0,clean:0,runs:0,base:0,outfit:0,...readSave()};
const prefs=profile.prefs={time:'Morning',weather:'Clear',vibrate:false,sound:true,low:false,
  reduce:window.matchMedia('(prefers-reduced-motion: reduce)').matches,scale:1,sensitivity:1,...profile.prefs};
function save(){
  try{localStorage.setItem('pink-city-v2',JSON.stringify(profile))}
  catch(error){console.warn('Progress is session-only',error)}
}
const renderer=new T.WebGLRenderer({canvas:$('world'),antialias:true,powerPreference:'high-performance'});
const camera=new T.PerspectiveCamera(56,1,.08,105),hero=makeDariya();
const shade=ball(scene,new T.MeshBasicMaterial({color:0x211733,transparent:true,opacity:.45}),0,.016,0,.88,.015,.59);
const beam=new T.PointLight(0xffdf98,0,9,1.5);
const glow=new T.PointLight(0xffbe67,0,10,1.5);
scene.add(beam,glow);
const streets=Array.from({length:9},(_,i)=>scenery(i));
const facades=new Map();
function getFacade(id,k){
  const key=id*3+k;
  if(!facades.has(key))facades.set(key,districtKit(id,k));
  return facades.get(key).clone();
}
const traffic=group(scene);auto(traffic);traffic.scale.setScalar(.79);
for(let s of [-1,1])ball(traffic,lamp,s*.46,.68,1.07,.23,.22,.07);
function station(){
  let root=group(scene),kits={};
  for(let key of ['bus','auto','jump','vault','slide','breaker']){
    const p=kits[key]=group(root);
    if(key==='bus')cityBus(p);
    else if(key==='auto')auto(p);
    else if(key==='slide'){
      for(let s of [-1,1])box(p,ink,s*3.13,1.34,0,.16,2.68,.2);
      box(p,teal,0,1.88,0,6.4,1.52,.46);label(p,'↓   SLIDE   ↓',0,1.88,.243,4.52,.91);
    }else{
      const h={jump:.54,breaker:.18,vault:.72}[key];
      for(let j=0;j<12;j++)box(p,j%2?ink:gold,j*.5-2.75,h/2,0,.5,h,.48);
      if(key!=='breaker')label(p,key==='jump'?'↑ JUMP':'↑ VAULT',0,h/2,.26,2.2,.46);
    }
    if(key!=='auto'&&key!=='bus')box(p,cream,0,.025,2.08,6,.014,.13);
    if(key!=='auto'&&key!=='bus')batch(p);
  }
  const tokens=Array.from({length:6},(_,j)=>token(root,12-j*1.65));
  const gifts=['M','2×','S'].map((name,i)=>{
    let p=group(root,0,1.05,14);
    box(p,[red,gold,teal][i],0,0,0,.76,.76,.19).rotation.z=.785;
    label(p,name,0,0,.11,.6,.34);return p;
  });
  return {root,kits,tokens,gifts};
}
function token(root,z){
  const p=group(root,0,.62,z);
  const m=shape(new T.CylinderGeometry(.265,.265,.085,20),p,0xffaf05,0,0,0,1,1,1);
  m.rotation.x=Math.PI/2;
  const ring=new T.Mesh(new T.TorusGeometry(.204,.024,6,20),new T.MeshBasicMaterial({color:0xffec77}));
  ring.position.z=.047;p.add(ring);
  box(p,cream,0,0,.05,.146,.146,.03).rotation.z=.785;
  return p;
}
const outgoing=group(scene);
cityBus(outgoing);
const circle=trafficCircle(),gate=gateway();scene.add(circle,gate);
const stations=[station(),station(),station(),station()];
bend(scene);
let r=new Run(),state='menu',clock=0,angle=0,zone=0,last=performance.now();
const district=d=>(profile.base+Math.max(0,Math.floor(d/200)))%zones.length;
function configure(){
  document.documentElement.style.setProperty('--scale',prefs.scale);
  document.body.classList.toggle('reduce',prefs.reduce);
  camera.aspect=innerWidth/innerHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio,prefs.low?.85:1.5));
  renderer.setSize(innerWidth,innerHeight,false);
  renderer.shadowMap.enabled=!prefs.low;
  renderer.shadowMap.type=T.PCFShadowMap;
  hero.outfit(profile.outfit);lighting();dirty=true;
}
addEventListener('resize',configure);
function streetFrame(dt){
  const idling=state==='menu'||state==='preview';
  distanceUniform.value=r.d;
  asphalt.map.offset.y=-(r.d%9)/9;
  const islandCentre=Math.floor((r.d+49)/100)*100+30;
  const circleSide=(Math.floor(islandCentre/100)%2)?1:-1;
  circle.position.set(circleSide*8.23,0,r.d-islandCentre);
  circle.visible=circle.position.z<13;
  const gateDistance=(7-profile.base+10)%10*200+41;
  gate.position.z=r.d-gateDistance-2000*Math.floor((r.d-gateDistance+1980)/2000);
  gate.visible=gate.position.z<15&&gate.position.z>-66;
  const front=Math.floor(r.d/10)-1;
  for(let i=0;i<streets.length;i++){
    const block=streets[i],idx=front+(i-front+90)%9;
    const id=district(idx*10);
    if(block.index!==idx||block.id!==id){
      block.index=idx;block.id=id;
      block.fronts.forEach((g,j)=>{
        g.clear();g.add(getFacade(id===9&&j===0?10:id,(idx+3+j)%3));
      });
    }
    const atCircle=idx>=0&&idx%10===3;
    block.sides[0].visible=!atCircle||Math.floor(idx/10)%2===1;
    block.sides[1].visible=!atCircle||Math.floor(idx/10)%2===0;
    block.pet.visible=!atCircle;
    block.p.position.z=r.d-idx*10;
    block.walk(block.p.position.z,clock);
    block.pet.position.z=Math.sin(clock+i)*1.38;
    block.pet.position.y=.18+.032*Math.abs(Math.sin(clock*4+i));
    block.pet.rotation.y=Math.sin(clock*.6+i)*.55;
  }
  const tz=(r.d*1.65+18)%90-78;
  traffic.position.set(3.78,0,tz);
  beam.position.set(3.78,.85,tz+1.3);
  glow.position.set(-4.12,4.82,((r.d+10)%20)-10);
  beam.intensity=prefs.time==='Night'&&!prefs.low?5:0;
  glow.intensity=prefs.time==='Night'&&!prefs.low?13:0;
  beam.visible=glow.visible=beam.intensity>0;
  if(state==="run"&&tz>=-9&&tz<-9+dt*r.speed*1.65)tone(322,284,.24,.081,'street',4,5,'square');
  const previous=r.index>0?obstacle(r.index-1):null;
  outgoing.visible=!idling&&previous?.type==='bus'&&r.d-previous.z<9;
  if(outgoing.visible)outgoing.position.set(previous.lane*2,0,(r.d-previous.z)*1.55);
  for(let i=0;i<stations.length;i++){
    let q=stations[i],n=r.index+i,a=obstacle(n);
    q.root.position.z=r.d-a.z;q.root.visible=!idling&&q.root.position.z>-66;
    if(!q.root.visible)continue;
    if(q.index!==n){
      q.index=n;
      for(let k in q.kits)q.kits[k].visible=k===a.type;
      q.kits.auto.position.x=q.kits.bus.position.x=a.lane*2;
    }
    if(a.type==='bus')q.kits.bus.position.z=q.root.position.z*.55;
    q.tokens.forEach((m,j)=>{
      m.visible=(i!==0||!(r.taken&(1<<j)))&&m.position.z+q.root.position.z<2;
      m.position.x=a.trail*2;m.rotation.y=Math.sin(clock*3+j*.42)*.67;m.position.y=.61+.05*Math.sin(clock*4+j);
    });
    q.gifts.forEach((m,j)=>{
      m.visible=a.gift===['magnet','gold','shield'][j]&&(i!==0||!r.gift)&&q.root.position.z<-12;
      m.position.x=a.trail*2;m.position.y=1.08+.09*Math.sin(clock*4);
    });
  }
  hero.pose(r,idling,clock,state==='preview'?angle:-.2+.15*Math.sin(clock*.7),dt);
  shade.position.x=r.x;weatherTick(dt,r.d);
  if(idling){
    if(state==='preview'&&closeUp){
      camera.fov=36;
      camera.position.set(0,1.615,Math.max(.97,.5/camera.aspect));
      camera.lookAt(0,1.56,0);
    }else{
      camera.fov=53;
      const distance=state==='preview'?3.55:innerHeight<650?5.1:4.25;
      camera.position.set(0,1.25,distance);camera.lookAt(0,state==='preview'?.64:.73,0);
    }
  }else{
    camera.fov=59+(prefs.reduce?0:(r.speed-5.5)*.9);
    camera.position.set(r.x*.57,3.09,7.35);camera.lookAt(r.x*.57,1.09,-5);
  }
  camera.updateProjectionMatrix();renderer.render(scene,camera);
}
function frame(now){
  const dt=Math.max(0,Math.min(.1,(now-last)/1000));last=Math.max(now,last);
  if(state==='run'){
    r.tick(dt);ambience(r,zone);updateHud();
    if(r.dead)finish();
  }
  if(state==='run'||dirty||((state==='menu'||state==='preview')&&!panel.open&&!prefs.reduce)){
    if(state==='run'||!prefs.reduce)clock+=dt;
    streetFrame(dt);dirty=false;
  }
  requestAnimationFrame(frame);
}
