'use strict';
// Local +Z faces the viewer. Joint pivots sit at the shoulder, elbow, hip and knee.
function makeDariya(){
  const root=group(scene),hips=group(root),body=group(hips),face=group(body,0,.72,0);
  const skin=0x975639,hair=0x211919,denim=0x242532,sole=0xeedfc8;
  const cloth=document.createElement('canvas');cloth.width=cloth.height=512;
  const ctx=cloth.getContext('2d');
  const shirt=new T.MeshStandardMaterial({map:new T.CanvasTexture(cloth),roughness:.94});
  shirt.map.colorSpace=T.SRGBColorSpace;
  function outfit(id){
    const palette=[['#1e403a','#ba714a'],['#24204c','#da983d'],['#85372e','#dbaf66']][id];
    ctx.fillStyle='#fff7e7';ctx.fillRect(0,0,512,512);
    for(let a=0;a<2;a++){
      ctx.save();if(a){ctx.translate(512,0);ctx.rotate(Math.PI/2);ctx.globalAlpha=.58}
      for(let i=0;i<512;i+=128){
        for(const [offset,width,color] of [[0,55,palette[0]],[56,10,palette[1]],[71,3,palette[0]],[78,2,palette[0]],[112,7,palette[0]],[15,2,'#e6e1d1']]){
          ctx.fillStyle=color;ctx.fillRect(i+offset,0,width,512);
        }
      }
      ctx.restore();
    }
    shirt.map.needsUpdate=true;
  }
  outfit(0);
  function tailored(parent,rows,depth,color){
    const geo=new T.LatheGeometry(rows.map(([y,r])=>new T.Vector2(r,y)),24);
    const m=new T.Mesh(geo,material(color));m.scale.z=depth;parent.add(m);return m;
  }
  tailored(body,[[-.1,0],[-.1,.239],[.1,.219],[.33,.244],[.47,.274],[.53,.21],[.56,.11]],.65,shirt);
  ball(body,skin,0,.554,0,.188,.21,.18);
  box(body,shirt,-.122,.296,.151,.119,.13,.015).rotation.z=.12;
  for(let i=0;i<5;i++)ball(body,0x40393a,0,.41-.109*i,.155,.019,.019,.02);

  for(let s of [-1,1])box(body,shirt,s*.088,.5,.13,.082,.147,.038).rotation.z=-s*.52;
  // Cropped sides, swept quiff, full brows, tapered cheek beard and moustache.
  ball(face,hair,0,.057,-.025,.377,.427,.36);
  ball(face,skin,0,.016,.009,.371,.438,.366);
  ball(face,skin,0,-.069,.032,.338,.301,.32);
  ball(face,hair,0,-.143,.038,.321,.19,.293);
  ball(face,skin,0,-.085,.074,.294,.189,.253);
  for(let s of [-1,1]){
    ball(face,skin,s*.18,-.013,.005,.057,.107,.067);
    ball(face,0x6b3526,s*.191,-.014,.031,.023,.064,.02);
    ball(face,hair,s*.147,-.101,.093,.042,.154,.089).rotation.z=-s*.27;
    ball(face,0xf3dfc8,s*.071,.029,.181,.074,.028,.024);
    ball(face,0x2c1814,s*.069,.03,.193,.031,.03,.012);
    ball(face,0xffffff,s*.069-.004,.036,.2,.007,.007,.006);
    ball(face,hair,s*.071,.071,.177,.108,.026,.029).rotation.z=s*.07;
    ball(face,hair,s*.038,-.093,.199,.091,.026,.022).rotation.z=-s*.23;
  }
  ball(face,skin,0,-.009,.186,.056,.115,.06);
  ball(face,skin,0,-.047,.204,.078,.049,.052);
  ball(face,0x753935,0,-.119,.191,.112,.024,.019);
  ball(face,0x41201e,0,-.116,.2,.098,.006,.008);
  for(let j=0;j<6;j++)ball(face,j%2?hair:0x2e2020,-.033+j*.013,.204+j*.005,.114-j*.039,.348,.136,.131).rotation.z=.23;
  const limbs=[];
  for(let s of [-1,1]){
    const leg=group(hips,s*.111,0,0),knee=group(leg,0,-.396,0),arm=group(body,s*.257,.436,0),elbow=group(arm,0,-.303,0);
    ball(leg,denim,0,-.176,0,.214,.547,.244);
    ball(knee,denim,0,-.154,0,.167,.47,.193);
    ball(knee,0x1e2026,0,-.363,.048,.174,.16,.322);
    ball(knee,sole,0,-.416,.052,.182,.064,.343);
    for(let j=0;j<3;j++)box(knee,0x53525a,0,-.294-j*.012,.11+j*.024,.094,.009,.017);
    arm.rotation.z=s*.12;
    ball(arm,shirt,0,-.127,0,.169,.441,.192);
    ball(elbow,skin,0,-.146,0,.125,.342,.135);
    ball(elbow,shirt,0,-.009,0,.173,.146,.182);
    ball(elbow,skin,0,-.316,0,.099,.163,.12);
    if(s<0)ball(elbow,0xd7dad5,0,-.243,0,.129,.027,.137);
    limbs.push({leg,knee,arm,elbow,s});
  }
  return {root,outfit,pose(r,idle,t,angle){
    root.position.set(r.x,r.y,0);root.rotation.y=idle?angle:Math.PI+(r.x-2*r.lane)*.1;
    const stride=idle||r.y||r.slide?0:1;
    const phase=r.d*1.83;
    hips.position.y=r.slide?.43:.844+(idle?.005*Math.sin(2*t):.035*Math.cos(phase*2)*stride);
    body.rotation.x=r.slide?-1.1:r.stun?.56:idle?0:.15;
    face.rotation.y=idle?.09*Math.sin(1.4*t):0;
    for(const {leg,knee,arm,elbow,s} of limbs){
      const swing=s*Math.sin(phase)*stride;
      leg.rotation.x=idle?-.035:r.slide?-1.46:r.y?-.75+s*.49:-.21+.66*swing;
      knee.rotation.x=idle?.07:r.slide?.29:r.y?.91:.17+.93*Math.max(0,s*Math.cos(phase))*stride;
      arm.rotation.x=idle?.07:.14-.8*swing;
      elbow.rotation.x=idle?-.18:-1.19;
    }
  }};
}
