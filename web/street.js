'use strict';
const T=THREE,scene=new T.Scene(),cube=new T.BoxGeometry(),round=new T.SphereGeometry(.5,14,10);
const mats=new Map(),signs=new Map();
function material(c){
  if(c.isMaterial)return c;
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c}));
  return mats.get(c);
}
function group(parent,x=0,y=0,z=0){
  const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
}
function shape(geo,p,c,x,y,z,w,h,d){
  const m=new T.Mesh(geo,material(c));m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);return m;
}
function box(...args){return shape(cube,...args)}
function ball(...args){return shape(round,...args)}
const cream=0xffdfab,ink=0x282032,teal=0x126a66,gold=0xffb226,red=0xc04d32;
const zones=['Murlipura Scheme','Vidhyadhar Nagar','Jhotwara','Sikar Road','JECRC College','Johari Bazaar','Bapu Bazaar','Ajmeri Gate','Hawa Mahal','Jal Mahal'];
function label(p,text,x,y,z,w,h){
  if(!signs.has(text)){
    let c=document.createElement('canvas');c.width=512;c.height=112;
    let b=c.getContext('2d');b.fillStyle='#164451';b.fillRect(0,0,512,112);
    b.strokeStyle='#eeb761';b.lineWidth=7;b.strokeRect(5,5,502,102);
    b.fillStyle='#ffefc9';b.textAlign='center';b.font='bold 55px sans-serif';b.fillText(text,256,75,474);
    let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
    signs.set(text,new T.MeshBasicMaterial({map}));
  }
  return box(p,signs.get(text),x,y,z,w,h,.04);
}
// Batch fixed street detail into two instance buffers per section.
function batch(p){
  p.updateWorldMatrix(true,true);
  const inv=p.matrixWorld.clone().invert(),paint=new T.MeshStandardMaterial();
  for(let geo of [cube,round]){
    const list=[];p.traverse(m=>{if(!m.isInstancedMesh&&m.geometry===geo&&!m.material.map&&!m.material.isMeshBasicMaterial)list.push(m)});
    if(!list.length)continue;
    const mesh=new T.InstancedMesh(geo,paint,list.length);
    list.forEach((m,i)=>{mesh.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,m.matrixWorld));mesh.setColorAt(i,m.material.color);m.removeFromParent()});
    mesh.castShadow=mesh.receiveShadow=true;p.add(mesh);
  }
}
function auto(p){
  box(p,teal,0,.56,0,1.46,.73,2);box(p,gold,0,1.25,0,1.5,.91,1.83);
  box(p,ink,0,1.28,0,1.52,.6,1.86);box(p,0xffc138,0,1.75,0,1.57,.14,1.95);
  for(let s of [-1,1]){
    ball(p,ink,s*.62,.28,-.58,.33,.57,.57);
    ball(p,cream,s*.45,.68,1.01,.23,.22,.12);
  }
  ball(p,ink,0,.28,.77,.31,.56,.56);batch(p);
}
function animal(p,id){
  const colors=[0xe8cfab,0xb07442,0xf8e7bf,0x7c8794,0x855138,0xc88a48];
  const fur=colors[id],bird=id===3,camel=id===5;
  p.scale.setScalar([1,.47,.59,.25,.45,1.16][id]);
  ball(p,fur,0,.84,0,.69,.73,1.33);
  let head=camel?1.99:1.17;
  if(camel){ball(p,fur,0,1.14,0,.61,.71,.7);ball(p,fur,0,1.43,.65,.34,1.31,.39)}
  ball(p,fur,0,head,.68,.52,.55,.51);
  ball(p,bird?gold:0x554035,0,head-.078,.92,.29,.2,.23);
  if(!bird)ball(p,fur,0,.95,-.73,.1,.87,.11).rotation.x=id===0?.32:-.5;
  for(let s of [-1,1]){
    ball(p,ink,s*.136,head+.06,.898,.063,.068,.062);
    if(!bird)ball(p,fur,s*.25,head+.14,.64,.16,.19,.1);
    if(!id||id===2)ball(p,ink,s*.16,head+.27,.68,.084,.31,.08).rotation.z=-s*.36;
    if(bird)ball(p,0x495868,s*.32,.87,0,.18,.47,1.22);
    for(let z of [-.36,.36])box(p,bird?gold:fur,s*.19,.34,z,.14,.68,.17);
  }
  batch(p);
}
function scenery(i){
  const p=group(scene),fronts=[],lamps=[],sides=[];
  for(let s of [-1,1]){
    const side=group(p);sides.push(side);
    box(side,0xd79d78,s*6,.05,0,3.1,.24,10);
    for(let j=0;j<10;j++)box(side,j%2?cream:ink,s*4.5,.145,j-4.5,.26,.29,.995);
    for(let j of [-2.5,2.5])box(side,cream,s,.009,j,.062,.01,1.6);
    const g=group(side,s*7.4,0,0);g.rotation.y=-s*Math.PI/2;
    fronts.push(g);
    if(i%2===0){
      box(side,ink,s*5.02,3,0,.1,6,.1);
      box(side,ink,s*4.58,5.25,0,1,.09,.09);box(side,ink,s*5.02,6,0,.04,.04,20);
      lamps.push(box(side,lamp,s*4.12,5.14,0,.46,.21,.29));
    }else{
      box(side,0x654230,s*5.77,1.59,2,.24,3.2,.25);
      for(let k=0;k<12;k++){
        let a=2.4*k+i;
        ball(side,[0x35652f,0x547935,0x537d34,0x7e9746][k%4],s*5.57+.94*Math.cos(a),3.38+.106*k,2+Math.sin(a),1.81,1.71,1.84);
      }
    }
  }
  if(i%3===0)for(let j=-5;j<=5;j++){
    box(p,ink,j,5.54+.035*j*j,0,1.04,.035,.04).rotation.z=.07*j;
    box(p,[teal,red,gold][(j+5)%3],j,5.34+.035*j*j,0,.45,.4,.05);
  }
  sides.forEach(side=>batch(side));
  let pet=group(p,i%2?5.35:-5.35,.175,0);animal(pet,i%6);
  const walk=pedestrian(group(sides[i%2?0:1],i%2?-5.07:5.07,0,0),i);
  return {p,fronts,sides,pet,index:null,walk};
}
function lakeside(){
  let p=new T.Group();
  box(p,0x4795a7,0,.061,-11,10,.15,22);
  box(p,cream,0,.53,.15,10,.87,.23);
  box(p,gold,0,1.45,-15,10,2.6,4);
  for(let j=-1;j<=1;j++){
    ball(p,cream,j*4,3,-15,2.24,2.14,2.24);
    box(p,ink,j*4,1.2,-12.94,.68,1.45,.17);
  }
  batch(p);bend(p);return p;
}
