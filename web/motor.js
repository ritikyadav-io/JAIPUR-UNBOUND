'use strict';
function swipe(x,y,edge,sensitivity=1){
  if(Math.max(Math.abs(x),Math.abs(y))<edge*.075/sensitivity)return;
  if(Math.abs(x)>1.5*Math.abs(y))return x<0?'left':'right';
  if(Math.abs(y)>1.5*Math.abs(x))return y<0?'up':'down';
  return 'cancel';
}
const speedAt=d=>4.6+4.4*(1-Math.exp(-d/780));
function obstacle(n){
  const type=['auto','jump','slide','vault','breaker','auto','slide','jump'][(n+Math.floor(n/8)*3)%8];
  const lane=n===0?0:((n*13+Math.floor(n/3))%3)-1;
  return {z:22+n*24,type,lane,trail:type==='auto'?(lane===0?1:0):lane,
    gift:n%3===0?['magnet','gold','shield'][n/3%3]:null};
}
class Run {
  constructor(){
    Object.assign(this,{x:0,y:0,v:0,lane:0,d:0,speed:4.6,slide:0,stun:0,sprint:0,cool:0,
      magnet:0,gold:0,shield:0,score:0,coins:0,jumps:0,clean:0,index:0,dead:false,
      vault:false,buffer:0,move:0,events:[],taken:0,gift:false});
  }
  press(k){
    if(this.dead||!k||k==='cancel')return;
    if(k==='boost'){
      if(!this.cool&&!this.stun){this.sprint=3;this.cool=12}
      return;
    }
    this.key=k;this.buffer=.18;
  }
  tick(dt){
    while(dt>1e-8&&!this.dead){
      let h=Math.min(dt,1/120);this.step(h);dt-=h;
    }
  }
  step(h){
    for(const k of ['slide','stun','sprint','cool','gold','magnet'])this[k]=Math.max(0,this[k]-h);
    const a=this.next??=obstacle(this.index);
    let dz=a.z-this.d;
    if(this.buffer>0&&!this.stun){
      let key=this.key;
      if((key==='right'||key==='left')&&!this.move&&!this.vault){
        this.from=this.x;
        this.lane=Math.max(-1,Math.min(1,this.lane+(key==='left'?-1:1)));
        this.move=.2;this.buffer=0;
      }else if(key==='up'&&!this.y&&!this.slide){
        this.vault=a.type==='vault'&&dz>1&&dz<4;
        this.v=8.7;this.jumps++;this.events.push('jump');this.buffer=0;
      }else if(key==='down'){
        if(this.y)this.v=-10;
        else if(!this.slide)this.slide=.83;
        this.buffer=0;
      }
    }
    this.buffer-=h;
    if(this.move){
      this.move=Math.max(0,this.move-h);
      const u=1-this.move/.2;
      this.x=this.from+(2*this.lane-this.from)*u*u*(3-2*u);
    }
    if(this.v||this.y){
      this.y+=this.v*h-11*h*h;this.v-=22*h;
      if(this.y<=0){this.y=this.v=0;this.vault=false}
    }
    const target=this.stun?2:speedAt(this.d)+(this.sprint?1.1:0);
    this.speed+=Math.max(-8*h,Math.min(5*h,target-this.speed));this.d+=h*this.speed;
    dz=a.z-this.d;
    const aligned=Math.abs(this.x-a.trail*2)<.78;
    if(a.gift&&!this.gift&&aligned&&Math.abs(dz-14)<.53){
      this.gift=true;this[a.gift]=a.gift==='shield'?1:10;this.events.push(a.gift);
    }
    for(let j=0;j<6;j++){
      if(!(this.taken&(1<<j))&&Math.abs(dz-12+1.65*j)<.46&&(this.magnet||aligned&&this.y<1.3)){
        this.taken|=1<<j;this.coins+=this.gold?2:1;this.events.push('coin');
      }
    }
    this.score=Math.floor(this.d*10)+this.coins*20+this.clean*50;
    const auto=a.type==='auto',gap=Math.abs(this.x-a.lane*2);
    const hit=auto?gap<1.06:a.type==='slide'?!this.slide:this.y<({vault:.72,jump:.54,breaker:.18})[a.type];
    if(!this.hit&&Math.abs(dz)<(auto?1.15:.45)&&hit){
      this.hit=true;
      if(this.shield){this.shield=0;this.events.push('save')}
      else if(a.type==='breaker'){this.stun=.6;this.events.push('stumble')}
      else {this.dead=true;this.events.push('crash');return}
    }
    if(dz<-(auto?1.4:.46)){
      if(!this.hit){this.clean++;if(auto&&gap<1.86)this.events.push('near')}
      this.next=obstacle(++this.index);this.taken=0;this.hit=this.gift=false;
    }
  }
}
if(typeof module!=='undefined')module.exports={Run,swipe,speedAt,obstacle};
