'use strict';
const skies={
 Morning:[0xffebca,0xffebd0,1.74,2.25],
 Afternoon:[0x98d5f6,0xfff7e5,2.1,2.25],
 'Golden hour':[0xffb476,0xffb459,1.84,2.36],
 Night:[0x292849,0x94afff,1.03,1.27]
};
const lamp=new T.MeshBasicMaterial({color:0xffecab});
const hemi=new T.HemisphereLight(0xfff5ef,0xd3af9e),sun=new T.DirectionalLight();
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:.1,far:60});
sun.shadow.normalBias=.044;sun.shadow.bias=-.00024;
sun.target.position.set(0,0,-7);scene.add(sun.target);
sun.position.set(-12,16,1);scene.add(hemi,sun);scene.background=new T.Color();
scene.fog=new T.Fog(0xffdfbe,23,70);
const asphalt=new T.MeshStandardMaterial({color:0x736972});
const pavement=shape(new T.BoxGeometry(1,1,1,1,1,98),scene,asphalt,0,-.11,-34,46,.22,98);
const drops=new Float32Array(560*3),cloud=new T.BufferGeometry();
for(let i=0;i<drops.length;i+=3){
  drops[i]=Math.random()*15-7.5;drops[i+1]=Math.random()*10;drops[i+2]=5-Math.random()*40;
}
cloud.setAttribute('position',new T.BufferAttribute(drops,3));
const particles=new T.Points(cloud,new T.PointsMaterial({transparent:true,opacity:.48,depthWrite:false}));
particles.frustumCulled=false;scene.add(particles);
const shine=new T.MeshBasicMaterial({transparent:true,opacity:.21,depthWrite:false});
const pools=Array.from({length:10},(_,i)=>ball(scene,shine,i%2?3.65:-3.65,.015,0,.66,.008,2.8));
function lighting(){
  let [sky,tint,ambient,power]=skies[prefs.time];
  const rain=prefs.weather.includes('rain'),dust=prefs.weather==='Dust',fog=prefs.weather==='Fog';
  scene.background.setHex(sky);
  if(rain||fog||dust)scene.background.lerp(new T.Color(dust?0xc89361:0x9caabc),.47);
  scene.fog.color.copy(scene.background);scene.fog.near=fog?13:22;scene.fog.far=fog?42:66;
  hemi.intensity=ambient;sun.intensity=power*(rain?.64:1);sun.color.setHex(tint);
  sun.position.y=prefs.time==='Golden hour'?6:16;
  lamp.color.setHex(prefs.time==='Night'?0xffda68:0xfff4cd);
  asphalt.roughness=rain?.17:.93;asphalt.color.setHex(rain?0x403f50:0x766b71);
  shine.color.copy(lamp.color);
  for(const p of pools)p.visible=rain&&!prefs.low;
  particles.visible=(dust||rain)&&!prefs.reduce;
  particles.material.color.setHex(dust?0xffcc78:0xe4efff);
  particles.material.size=dust?.063:.035;
  cloud.setDrawRange(0,(prefs.weather==='Heavy rain'?560:180)/(prefs.low?4:1));
}
function weatherTick(dt,d){
  if(particles.visible){
    for(let i=0;i<cloud.drawRange.count*3;i+=3){
      drops[i+1]=(drops[i+1]+10-dt*(prefs.weather==='Dust'?.56:13))%10;
      drops[i]=(drops[i]+7.5+dt*.88)%15-7.5;
    }
    cloud.attributes.position.needsUpdate=true;
  }
  pools.forEach((p,i)=>p.position.z=(d+6*i)%60-54);
}
// Reuse oscillators and stereo buses. Gain rolls off with source distance.
let audio,voices=[],mix={},voiceIndex=0,bed;
function enableAudio(){
  if(!window.AudioContext||!prefs.sound)return;
  if(audio){audio.resume();return}
  audio=new AudioContext();
  for(let name of ['street','effects','ui']){
    mix[name]=audio.createGain();mix[name].connect(audio.destination);
  }
  for(let i=0;i<12;i++){
    let o=audio.createOscillator(),g=audio.createGain(),pan=audio.createStereoPanner();
    g.gain.value=0;o.connect(g).connect(pan);o.start();voices.push({o,g,pan});
  }
  let buf=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate),data=buf.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  let noise=audio.createBufferSource(),filter=audio.createBiquadFilter();
  noise.buffer=buf;noise.loop=true;bed=audio.createGain();bed.gain.value=0;
  filter.frequency.value=1750;noise.connect(filter).connect(bed).connect(mix.street);noise.start();
}
function tone(f,end,length,level,bus='effects',x=0,d=0,type='sine'){
  if(!audio||!prefs.sound)return;
  const {o,g,pan}=voices[voiceIndex++%voices.length],t=audio.currentTime;
  pan.disconnect();pan.connect(mix[bus]);pan.pan.value=Math.max(-1,Math.min(1,x/6));
  o.type=type;o.frequency.cancelScheduledValues(t);o.frequency.setValueAtTime(f,t);
  o.frequency.exponentialRampToValueAtTime(end,t+length);
  g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(.00001,t);
  g.gain.linearRampToValueAtTime(level/(1+d*d*.024),t+.008);
  g.gain.exponentialRampToValueAtTime(.00001,t+length);
}
function cue(k){
  if(prefs.vibrate&&navigator.vibrate&&['jump','near','crash','magnet','gold','shield','stumble'].includes(k))
    navigator.vibrate(k==='crash'?80:18);
  if(k==='coin')tone(1030,1730,.14,.07);
  else if(k==='jump')tone(250,590,.18,.06);
  else if(k==='crash'||k==='stumble')tone(181,43,.51,.16,'effects',0,0,'triangle');
  else if(k==='ui')tone(480,720,.09,.052,'ui');
  else tone(372,1450,.36,.09);
}
let lastStep=-1,lastSecond=-1;
function ambience(r,zone){
  if(!audio||!prefs.sound)return;
  const heavy=prefs.weather==='Heavy rain',market=zone===5||zone===6;
  bed.gain.value=heavy?.09:prefs.weather==='Light rain'?.04:market?.016:.004;
  let step=Math.floor(r.d/1.72);
  if(lastStep!==step&&!r.y&&!r.slide){lastStep=step;tone(105,42,.088,.078)}
  let sec=Math.floor(r.d/6);
  if(sec===lastSecond)return;
  lastSecond=sec;
  if(heavy&&sec%17===8)tone(88,27,2,.16,'street',-3,4,'triangle');
  if(sec%9===2)tone(1640,2540,.22,.04,'street',5,6);
  if(sec%11===7)tone(136,87,.73,.09,'street',-5,5,'triangle');
  if(market)tone(290+sec%4*48,182,.38,.026,'street',-4,4);
  tone(64+sec%3*8,55,.94,.061,'street',4,5,'triangle');
}
