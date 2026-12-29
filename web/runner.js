"use strict";
// Packed Blender rest positions in 0.1 mm units, smooth normals, two weighted joints and UVs.
function makeDariya(){
 const root=group(scene);
 const unpack=s=>Uint8Array.from(atob(s),v=>v.charCodeAt(0));
 const raw=new DataView(unpack(primeData.vertices).buffer),index=new Uint16Array(unpack(primeData.indices).buffer);
 const geo=new T.BufferGeometry(),pos=[],norm=[],rgb=[],uv=[],weights=[],ids=[];
 for(let off=0;off<raw.byteLength;off+=24){
  for(let j=0;j<3;j++){
   pos.push(raw.getInt16(off+2*j,true)/10000);
   norm.push(raw.getInt8(off+6+j)/127);
   rgb.push(raw.getUint8(off+9+j)/255)
  }
  const a=raw.getUint8(off+14)/255;
  ids.push(raw.getUint8(off+12),raw.getUint8(off+13),0,0);weights.push(a,1-a,0,0);
  uv.push(raw.getInt16(off+15,true)/2048,raw.getInt16(off+17,true)/2048)
 }
 geo.setIndex(new T.BufferAttribute(index,1));
 for(let [name,arr,n] of [['position',pos,3],['normal',norm,3],['color',rgb,3],['skinWeight',weights,4],['uv',uv,2]])
  geo.setAttribute(name,new T.Float32BufferAttribute(arr,n));
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));
 geo.addGroup(0,primeData.split,0);geo.addGroup(primeData.split,index.length-primeData.split,1);
 const cloth=document.createElement('canvas');cloth.width=cloth.height=512;
 const ctx=cloth.getContext('2d');
 function band(i){
  if([16,23,33,187,194,295,414,422,431].some(a=>Math.abs(a-i)<=2))return i<210?'#182221':'#eee9d9';
  return i<205?'#f2f3ed':i<222?'#b3bbb9':i<263?'#a45934':i<413?'#294941':'#172725'
 }
 for(let j=0;j<512;j++){ctx.fillStyle=band(j);ctx.fillRect(j,0,1,512)}
 ctx.globalAlpha=.51;
 for(let j=0;j<512;j++){ctx.fillStyle=band(j);ctx.fillRect(0,j,512,1)}
 const map=new T.CanvasTexture(cloth);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;
 const mesh=new T.SkinnedMesh(geo,[new T.MeshStandardMaterial({vertexColors:true,roughness:.66}),new T.MeshStandardMaterial({map,roughness:.82,side:T.DoubleSide})]);
 mesh.name='Prime Dariya';mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;
 const bones={},ordered=[],heads={};
 for(let [name,parent,x,y,z] of primeData.bones){
  let b=new T.Bone();b.name=name;heads[name]=new T.Vector3(x,y,z);b.position.copy(heads[name]);
  if(parent)b.position.sub(heads[parent]);
  (bones[parent]||mesh).add(b);bones[name]=b;ordered.push(b)
 }
 mesh.updateMatrixWorld(true);mesh.bind(new T.Skeleton(ordered));root.add(mesh);
 let b=bones,legs=['Left','Right'].map((side,i)=>({s:i?-1:1,thigh:b[side+'UpperLeg'],calf:b[side+'LowerLeg'],foot:b[side+'Foot'],arm:b[side+'UpperArm'],fore:b[side+'LowerArm']}));
 let down=0,flight=0,lean=0,turn=0;
 return {root,outfit(id){
   mesh.material[1].color.setHex([0xffffff,0xa7a8ff,0xff9e75][id]);
 },pose(r,menu,clock,angle,dt){
  if(menu)down=flight=lean=turn=0;
  const f=1-Math.exp(-24*dt),t=r.d*1.81;
  const sliding=r.slide>0||r.dead;
  down+=((sliding?1:0)-down)*f;
  flight+=((r.y?1:0)-flight)*f;
  const stride=menu?0:(1-down)*(1-flight);
  const rocking=Math.sin(clock*2.1);
  b.Hips.position.y=.91-.705*down+stride*(.028*Math.cos(t*2)-.023)+(menu?.004*rocking:0);
  lean+=((menu?.008*rocking:r.dead?1.34:sliding?-1.16:r.stun?.71:r.vault?.86:.16)-lean)*f;
  b.Spine.rotation.x=lean;
  b.Chest.rotation.y=.12*stride*Math.cos(t);
  b.Head.rotation.x=-lean*.46;b.Head.rotation.y=menu?(state==='preview'?0:.12*Math.sin(clock*.82)):-.065*stride*Math.cos(t);
  for(let {s,thigh,calf,foot,arm,fore} of legs){
   let swing=s*Math.cos(t),fold=Math.max(0,s*Math.sin(t));
   const k=.24+1.18*fold,hip=-.28-.7*swing;
   thigh.rotation.x=hip*stride+flight*(-.78+s*.43)+down*(r.dead?.94:-1.55);
   calf.rotation.x=k*stride+flight*1.05+.13*down;
   foot.rotation.x=(-hip-k+.44*fold)*stride+.18*flight;
   arm.rotation.order='ZYX';
   arm.rotation.z=-s*(menu?1.372+.015*rocking:1.43-.37*flight-.16*down);
   arm.rotation.y=s*(menu?.025:stride*(.48+.78*swing)+flight*(s*.64)-down*.35);
   fore.rotation.y=-s*(menu?.15:1.28*stride+flight*.72+down*.36);
  }
  if(!menu&&!r.y&&!sliding){
   // Bring the lowest sole into contact on the supporting half of each cycle.
   let min=Infinity;
   for(let {thigh,calf,foot} of legs){
    let a=thigh.rotation.x,b=a+calf.rotation.x,c=b+foot.rotation.x;
    let sole=.02-.42*Math.cos(a)-.42*Math.cos(b)-.09*Math.cos(c)-Math.max(.21*Math.sin(c),-.07*Math.sin(c));
    min=Math.min(min,sole)
   }
   b.Hips.position.y+=stride*(-min-b.Hips.position.y+Math.sin(t)**2*.072)
  }
  turn+=((r.x-2*r.lane)*.11-turn)*f;
  root.rotation.y=menu?angle:Math.PI-turn;
  root.rotation.z=turn*.3;
  root.position.set(r.x,r.y,0)
 }
 }
}
