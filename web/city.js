'use strict';
// Shift world vertices continuously in the lane frame. All buildings, actors and
// sockets follow the same centreline. Near the feet its tangent stays straight.
const distanceUniform={value:0};
function curveShader(shader){
  shader.uniforms.travel=distanceUniform;
  shader.vertexShader='uniform float travel;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 streetPoint=modelMatrix * vec4(transformed,1.);
    #ifdef USE_INSTANCING
      streetPoint=modelMatrix * instanceMatrix * vec4(transformed,1.);
    #endif
    float ahead=clamp(-streetPoint.z,0.,82.);
    float t=mod(travel,400.);
    float delta=5.7*(cos(t*.06283185)-cos((t+ahead)*.06283185))
       +2.9*(cos(t*.09424778)-cos((t+ahead)*.09424778));
    delta*=smoothstep(0.,37.,ahead);
    mvPosition+=viewMatrix*vec4(delta,0.,0.,0.);
    gl_Position=projectionMatrix*mvPosition;
  `);
}
function bend(root){
  root.traverse(m=>{
    if(!m.isMesh)return;
    m.frustumCulled=false;
    for(let mat of Array.isArray(m.material)?m.material:[m.material])mat.onBeforeCompile=curveShader;
  });
}
let dirty=true;
const photos=new Map();
function detail(key,id,u,v,w,h){
  const map=new T.TextureLoader().load('photos/'+id+'.jpg',()=>{dirty=true});
  map.colorSpace=T.SRGBColorSpace;
  map.offset.set(u,v);map.repeat.set(w,h);map.anisotropy=4;
  photos.set(key,new T.MeshStandardMaterial({map,roughness:.87}));
}
detail('bangles',11,.33,.56,.65,.35);
detail('jharokha',25,.437,.49,.04,.16);
detail('jali',25,.069,.492,.091,.155);
detail('pink',4,.39,.45,.24,.28);
const names=[
 ['Shyam Kirana','Gulab Dairy','Neel Medical'],
 ['Spine Coffee','Aravali Books','Gulmohar Bakery'],
 ['Raj Cycle Works','Marudhar Steel','Rangoli Tyres'],
 ['Shekhawati Dhaba','Highway Motors','Desert Freight'],
 ['Campus Canteen','Studio Print','College Sports'],
 ['Meena Bangles','Kundan House','Chandi Jewels'],
 ['Bandhej Bazaar','Rang Mahal','Jaipuri Juttis'],
 ['Gate Tea Room','Old City Attar','Kesar Sweets'],
 ['Jharokha Crafts','Wind Palace Art','Leheriya Cloth'],
 ['Lake Chai','Man Sagar Crafts','Lotus Café']
];
function streetShop(p,id,i){
  const c=[teal,red,0x39315a][(i+id)%3];
  label(p,names[id][i],0,2.59,.94,5.6,.87);
  for(let j=0;j<14;j++)box(p,j%2?cream:c,j*.62-4.03,2.02,.86,.622,.12,1.66).rotation.x=.22;
  for(let x of [-3,0,3]){
    box(p,c,x,.58,.8,2.24,.96,.95);
    box(p,cream,x,1.08,.8,2.36,.11,1.02);
    if(id===5){
      box(p,photos.get('bangles'),x,1.47,.46,2.3,.77,.1);
      for(let j=-3;j<=3;j++)ball(p,gold,x+j*.26,1.19,1.04,.22,.18,.22);
    }else if(id===2||id===3){
      const wheel=new T.Mesh(new T.TorusGeometry(.37,.085,6,16),material(ink));
      wheel.position.set(x,1.42,1.13);p.add(wheel);
    }else for(let j=0;j<7;j++){
      const paint=[red,gold,teal,0xa52a5b,cream][(j+id)%5];
      if(id===6)box(p,paint,x+j*.28-.84,1.46,.99,.259,.66,.31);
      else ball(p,paint,x+j*.28-.84,1.23,1,.26,.3,.28);
    }
  }
}
function residence(p,i){
  box(p,0xf1c998,0,.78,1,9.9,1.52,.32);
  box(p,ink,-1.42,1.03,1.23,3.2,2,.18);
  for(let k=0;k<13;k++)box(p,k%3?0x53443d:gold,-2.9+k*.245,1.07,1.34,.062,1.96,.057);
  for(let x of [-3.15,.31]){
    box(p,cream,x,1.1,1.24,.3,2.2,.42);
    ball(p,gold,x,2.28,1.24,.35,.35,.35);
  }
  label(p,'A • '+(18+i),1.34,1.25,1.18,1.05,.35);
  for(let j=0;j<3;j++){
    box(p,red,2+j,.39,1.62,.51,.56,.52);
    ball(p,teal,2+j,.92,1.62,.74,.76,.76);
  }
}
function palace(p,id){
  for(let j=0;j<4;j++){
    for(let k=-3;k<=3;k++){
      const x=k*1.4,y=j*2.65+1.7,z=.74+.28*Math.cos(k*1.57);
      box(p,0xc56b51,x,y,z,1.3,2.39,.86);
      box(p,photos.get(id===8?'jharokha':'jali'),x,y,z+.45,1.16,2.1,.045);
      ball(p,cream,x,y+1.1,z,1.35,.65,1.24);
      box(p,cream,x,y-1.07,z+.28,1.39,.14,1.03);
    }
  }
}
function districtKit(id,i){
  if(id===10)return lakeside();
  const p=new T.Group(),paint=[0xefad80,0xf2d1a1,0xb6734d,0xb8a08c,0xa9482d,0xca6b57,0xe38260,0xb4513a,0xd37352,0xe5b574][id];
  const floors=[2,5,1,1,3,3,2,3,4,2][id]+(i===1?1:0);
  const height=id===8?11.7:3*floors+.52;
  box(p,paint,0,height/2,-2,10.03,height,4);
  if(id===8||id===7&&i===1)palace(p,id);
  else{
    for(let j=0;j<floors;j++){
      let y=j*3+1.47;
      for(let x of [-3,0,3]){
        const glass=id===5||id===6?photos.get('pink'):id===4?0x385468:0x393543;
        box(p,glass,x,y,.09,id===4?2.78:2.12,2.12,.22);
        if(id>=5)ball(p,cream,x,y+.94,.14,2.19,.8,.44);
        for(let k=-1;k<=1;k++)box(p,cream,x+k,y,.22,.078,2.22,.14);
      }
      box(p,cream,0,y+1.39,.23,10,.2,.75);
      if(j&&id<2){
        box(p,cream,0,y-1.07,.6,9,.22,1.33);
        for(let k=-12;k<=12;k++)box(p,ink,k*.36,y-.57,1.16,.05,.92,.05);
        box(p,ink,0,y-.11,1.16,9,.07,.07);
      }
    }
    if(id===0&&i!==1||id===1&&i===0){
      residence(p,i);box(p,ink,2,height+.56,-.88,1.44,1.21,1.44);
    }else streetShop(p,id,i);
    if(id===4)for(let x of [-4.6,-1.6,1.6,4.6])box(p,cream,x,height/2,.71,.38,height,.5);
    if(id===3||id===2)box(p,0x45676b,0,height,.4,10,.24,2.2);
    if(id===6)for(let j=0;j<14;j++)ball(p,gold,j*.7-4.5,3.43+.19*Math.cos(j),1.4,.19,.24,.19);
  }
  batch(p);bend(p);return p;
}
function cityBus(p){
  const orange=0xd84a26;
  box(p,orange,0,1.49,-3,1.87,2.67,6);
  box(p,cream,0,2.84,-3,1.93,.17,6.06);
  box(p,0x173546,0,1.85,.023,1.76,1.12,.08);
  box(p,ink,0,1.85,.077,.068,1.18,.09);
  box(p,cream,0,1.16,-3,1.91,.16,6.1);
  box(p,ink,0,.38,.05,1.94,.26,.23);
  for(let j=0;j<4;j++)box(p,ink,0,.55+j*.12,.055,.92,.067,.12);
  label(p,'J • 07   JAIPUR',0,2.61,.082,1.79,.35);
  for(let s of [-1,1]){
    box(p,lamp,s*.69,.81,.104,.37,.24,.13);
    box(p,ink,s*1.01,2.01,.09,.14,.34,.18);
    for(let k=0;k<6;k++)box(p,0x253647,s*.945,1.89,-.56-k*.966,.067,1.05,.84);
    for(let z of [-1,-5])ball(p,ink,s*.86,.44,z,.32,.88,.88);
  }
  batch(p);
}
function trafficCircle(){
  const island=new T.Group();
  for(let i=0;i<32;i++){
    let a=i*Math.PI/16;
    box(island,i%2?cream:ink,4.3*Math.sin(a),.18,4.3*Math.cos(a),.89,.36,.47).rotation.y=a;
  }
  ball(island,0x528341,0,.15,0,8.41,.68,8.41);
  for(let r of [3,2.25,1.8])box(island,cream,0,1.07-r*.19,0,r,.46,r);
  for(let s of [-1,1])for(let j of [-1,1])box(island,0xc35439,s*.72,1.99,j*.72,.23,2.6,.23);
  box(island,cream,0,3.19,0,2.41,.25,2.41);
  ball(island,red,0,3.51,0,2.07,1.64,2.07);
  ball(island,gold,0,4.47,0,.36,.69,.36);
  batch(island);return island;
}
function gateway(){
  let g=new T.Group();
  for(let s of [-1,1]){
    box(g,red,s*5.82,3.65,0,2.25,7.3,2.56);
    box(g,cream,s*5.82,7.35,0,2.6,.29,2.88);
    ball(g,red,s*5.82,7.65,0,2.14,2.24,2.14);
    for(let j=0;j<5;j++)box(g,cream,s*5.82,1.2+j,0,2.31,.06,2.62);
  }
  for(let j=-10;j<=10;j++){
    let h=1.04+.022*j*j;
    box(g,red,j*.45,7-h/2,0,.47,h,2.49);
    box(g,cream,j*.45,7-h,0,.51,.21,2.57);
  }
  label(g,'AJMERI GATE',0,6.54,1.3,4.21,.76);batch(g);return g;
}

// Seeded aggregate and faded tyre wear. The texture moves with the lane sockets.
function roadFinish(){
  const size=512,bytes=new Uint8Array(size*size*4);
  let seed=34541;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const u=x/size*9-4.5;
    const tracks=Math.pow(Math.cos((u+.5)*Math.PI),6);
    const edge=Math.max(0,Math.abs(u)-3.6);
    let value=177+70*(seed/4294967296)-tracks*22+edge*21+4*Math.sin(2*x+y*.11);
    const p=4*(y*size+x);
    bytes[p]=Math.min(255,value+edge*13);
    bytes[p+1]=value;bytes[p+2]=value-edge*14;bytes[p+3]=255;
  }
  const tex=new T.DataTexture(bytes,size,size);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter;
  tex.generateMipmaps=true;tex.anisotropy=4;
  tex.repeat.set(46/9,98/9);tex.offset.x=.5-23/9;
  tex.needsUpdate=true;asphalt.map=tex;pavement.receiveShadow=true;
}
roadFinish();
function pedestrian(parent,k){
  const figure=group(parent,0,.17,0);
  const shirt=[0xec6c31,0x257576,0x496b91,0xac3264][k%4];
  ball(figure,shirt,0,1,0,.48,.77,.32);
  ball(figure,0x965339,0,1.45,0,.27,.33,.29);
  ball(figure,ink,0,1.55,-.023,.286,.21,.31);
  const limbs=[];
  for(let s of [-1,1]){
    const leg=group(figure,s*.102,.75,0),arm=group(figure,s*.236,1.25,0);
    ball(leg,ink,0,-.34,0,.176,.81,.195);ball(leg,ink,0,-.69,.033,.174,.136,.28);
    ball(arm,shirt,0,-.16,0,.163,.41,.167);
    ball(arm,0x995334,0,-.443,0,.12,.346,.138);
    limbs.push({s,leg,arm});
  }
  return (z,time)=>{
    figure.visible=z>-29&&z<7;
    if(!figure.visible)return;
    const t=time*.44+k;
    figure.position.z=2.18*Math.sin(t);
    figure.rotation.y=Math.cos(t)>0?0:Math.PI;
    for(let {s,leg,arm} of limbs){
      leg.rotation.x=.38*s*Math.sin(t*11);arm.rotation.x=-leg.rotation.x;
    }
  };
}
