const {Run,swipe,speedAt,obstacle}=require('./motor.js');
function check(condition){if(!condition)throw Error('Runner regression')}
for(let fps of [24,30,45,60,90,120,144]){
  const r=new Run();let last=-1;
  while(!r.dead&&r.d<2200){
    let a=obstacle(r.index),dz=a.z-r.d;
    if(last!==r.index&&dz<r.speed*.42){
      if(a.type==='auto'||a.type==='bus'){
        if(a.lane===r.lane)r.press(r.lane===1?'left':'right');
      }else r.press(a.type==='slide'?'down':'up');
      last=r.index;
    }
    r.tick(1/fps);
  }
  check(!r.dead&&r.clean>90);
  const fail=new Run();fail.tick(6);check(fail.dead);
}
check(speedAt(0)<speedAt(500)&&speedAt(500)<speedAt(2000)&&speedAt(9000)<=11.1);
check(swipe(70,70,360)==='cancel'&&swipe(0,-50,360)==='up'&&!swipe(15,0,360));
console.log('Movement, collision and speed checks passed');
for(let fps of [24,30,60,120]){
  for(let i of [2,7,12,17,22,27,102]){
    const bus=obstacle(i);
    check(bus.type==='bus'&&bus.lane!==bus.trail);
    for(const avoid of [false,true]){
      const r=new Run();
      Object.assign(r,{index:i,next:bus,d:bus.z-20,lane:bus.lane,x:bus.lane*2,speed:speedAt(bus.z)});
      if(avoid)r.press(bus.trail>bus.lane?'right':'left');
      while(!r.dead&&r.index===i)r.tick(1/fps);
      check(avoid?!r.dead&&r.coins>=6:r.dead);
    }
  }
}
console.log('56 bus collision, lane and collectible checks passed');
// A queued frame can precede the tap that starts the run.
const first=new Run();
first.tick(0);
check(first.next.type==='auto'&&first.next.z===22&&first.d===0);
first.tick(1/30);
check(first.score>0&&first.d>0);
