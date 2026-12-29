'use strict';
const panel=$('panel'),icons={
 Runner:'M9 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M4 21v-3q8-12 16 0v3Z',
 Daily:'M4 5h16v16H4z M8 3v4m8-4v4M4 10h16M8 15l3 3 5-5',
 Awards:'M7 4h10v6a5 5 0 0 1-10 0zM7 6H3q0 6 5 6m9-6h4q0 6-5 6m-4 3v5m-5 1h10',
 Settings:'M3 6h8m4 0h6M3 12h3m4 0h11M3 18h11m4 0h3M11 4h4v4h-4zM6 10h4v4H6zM14 16h4v4h-4z',
 Guide:'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M9 9a3 3 0 1 1 4 3l-1 2m0 3h.1'
};
const button=(action,name,main=false)=>'<button data-do="'+action+'" class="'+(main?'primary':'')+'">'+name+'</button>';
$('nav').innerHTML=Object.entries(icons).map(([name,d])=>button(name,'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'+name)).join('');
let pointer,activeScreen,timeout;
function flash(msg,ms=1550){
  clearTimeout(timeout);
  $('notice').hidden=false;$('notice').textContent=msg;
  $('notice').getAnimations?.()?.forEach(a=>{a.cancel();a.play()});
  timeout=setTimeout(()=>$('notice').hidden=true,ms);
}
function modal(title,body,back='home'){
  activeScreen=title;panel.innerHTML='<small>✦　 JAIPUR　 ✦</small><h2>'+title+'</h2>'+body+(back?button(back,'Back'):'');
  if(!panel.open)panel.showModal();panel.scrollTop=0;
}
function day(){
  const date=new Date().toDateString();
  if(profile.day?.date!==date)profile.day={date,metres:0,coins:0,jumps:0};
  return profile.day;
}
function tasks(d){
  return [['Cover the streets',d.metres,450,'m'],['Gold rush',d.coins,60,'coins'],['Clear the air',d.jumps,12,'jumps']];
}
function progress(rows){
  return rows.map(([label,value,target,unit])=>'<div class="row">'+label+'<small>'+(value>=target?'✓ DONE':value+' / '+target+' '+unit)+'</small></div><progress aria-label="'+label+'" value="'+value+'" max="'+target+'"></progress>').join('');
}
function select(k,title,list){
  return '<label class="row">'+title+'<select data-key="'+k+'">'+list.map(v=>'<option '+(v===prefs[k]?'selected':'')+'>'+v+'</option>').join('')+'</select></label>';
}
function toggle(k,title){
  return '<label class="row">'+title+'<input type="checkbox" data-key="'+k+'" '+(prefs[k]?'checked':'')+'></label>';
}
function range(k,title,min,max){
  return '<label class="row">'+title+'<input type="range" min="'+min+'" max="'+max+'" step=".05" data-key="'+k+'" value="'+prefs[k]+'"></label>';
}
function showMap(){
  const cards=zones.map((name,i)=>'<button data-do="route'+i+'" '+(i>profile.unlocked?'disabled':'')+'>'+(i===profile.base?'◆ ':'')+name+
    (i>profile.unlocked?'<small>Run '+(i-profile.unlocked)*200+' m from '+zones[profile.unlocked]+'</small>':'')+'</button>');
  modal('Choose your start','<div class="map">'+cards.join('')+'</div><a href="credits.html" target="_blank" rel="noopener">Jaipur photo gallery ↗</a>');
}
let closeUp=false;
function preview(outfits){
  state='preview';dirty=true;$('menu').hidden=true;$('preview').hidden=false;
  $('preview').innerHTML=outfits?'<small>PLAID COLLECTION</small><div>'+['Forest','Indigo','Rust'].map((n,i)=>button('wear'+i,(i===profile.outfit?'✓ ':'')+n)).join(' ')+'</div>'+button('Runner','Back'):
    '<small>PRIME DARIYA</small><div>'+button('left','↶')+' '+button('zoom',closeUp?'Full body':'Face')+' '+button('outfits','Outfits')+' '+button('right','↷')+'</div>'+button('home','Back');
}
function leave(){
  $('warning').hidden=true;
  panel.close();pointer=null;$('notice').hidden=$('preview').hidden=true;dirty=true;
  if(bed)bed.gain.value=0;
}
function home(){
  leave();angle=0;closeUp=false;r=new Run();state='menu';$('menu').hidden=false;$('hud').hidden=true;
  $('zone').textContent='◇　'+zones[profile.base]+'　⌄';
}
function start(){
  leave();r=new Run();state='run';last=performance.now();zone=profile.base;
  $('menu').hidden=true;$('hud').hidden=false;flash(zones[zone],1500);$('score').textContent='0　◉ 0　1×';
}
function pause(){
  if(state!=='run')return;
  leave();state='paused';
  modal('Paused','<p>'+zones[zone]+' · '+Math.floor(r.d)+' m</p>'+button('resume','Resume',true)+button('Settings','Settings')+button('home','End run'),null);
}
function finish(){
  leave();state='over';const d=day();
  const prior=tasks(d).filter(([,value,target])=>value>=target).length;
  d.metres+=Math.floor(r.d);d.coins+=r.coins;d.jumps+=r.jumps;
  profile.clean+=r.clean;profile.gold+=r.coins;profile.runs++;
  const complete=tasks(d).filter(([,value,target])=>value>=target).length>prior;
  if(complete)cue('award');
  const record=r.score>profile.best;profile.best=Math.max(profile.best,r.score);save();
  modal(record?'New best!':'Game over','<p>'+zones[zone]+' · '+Math.floor(r.d)+' m</p>'+(complete?'<small>✦ MISSION COMPLETE ✦</small>':'')+'<p>'+
    ({bus:'Move out of the marked bus lane.',auto:'Change lanes before the auto.',slide:'Slide at the white line.',jump:'Jump at the white line.',vault:'Swipe up to vault.'}[r.next.type]||'Try another line.')+'</p>'+
    button('results','View results',true)+button('start','Retry')+button('home','Home'),null);
}
function updateHud(){
  let next=district(r.d);
  if(next!==zone){zone=next;profile.unlocked=Math.max(zone,profile.unlocked);save();flash('✦　'+zones[zone]);cue('zone')}
  for(let e of r.events){
    cue(e);
    if(e==='save')flash('Shield saved you');
    if(e==='stumble')flash('Speed breaker');
  }
  r.events.length=0;
  if(r.clean&&r.clean%25===0&&r.badge!==r.clean){r.badge=r.clean;flash('✦ '+r.clean+' clean passes');cue('award')}
  const a=r.next;
  const warning=$('warning');warning.hidden=a.type!=='bus'||a.z-r.d>21||a.z<r.d||r.dead;
  if(!warning.hidden)warning.textContent='⚠ BUS · '+['LEFT','CENTRE','RIGHT'][a.lane+1]+' · '+Math.max(0,Math.ceil((a.z-r.d)*1.55))+' m';
  if(a.type==='bus'&&a.z-r.d<r.speed*2.7&&!a.warned){a.warned=true;cue('near');tone(202,159,.52,.12,'street',a.lane*2,2,'square')}
  if(a.z-r.d<r.speed*1.9&&a.type!=='auto'&&a.type!=='bus'&&!a.warned){
    a.warned=true;flash(a.type==='slide'?'↓ Slide at the stripe':a.type==='vault'?'↑ Vault at the stripe':'↑ Jump at the stripe',1200);
  }
  let buffs=[r.shield?'Shield':'',r.magnet?'Magnet '+Math.ceil(r.magnet)+'s':''].filter(Boolean);
  const html=r.score+'　<small>◉ '+r.coins+'　'+(r.gold?'2× '+Math.ceil(r.gold)+'s':'1×')+'</small>'+(buffs.length?'<br>'+buffs.join(' · '):'');
  if(html!==r.display){$('score').innerHTML=html;r.display=html}
}
function action(k){
  if(k.startsWith('route')){profile.base=+k.slice(5);save();home();return}
  if(k.startsWith('wear')){profile.outfit=+k.slice(4);hero.outfit(profile.outfit);save();preview(true);return}
  switch(k){
    case 'start':start();break;
    case 'map':showMap();break;
    case 'home':home();break;
    case 'Runner':preview(false);break;
    case 'zoom':closeUp=!closeUp;angle=0;preview(false);break;
    case 'left':case 'right':angle+=(k==='left'?-1:1)*Math.PI/4;dirty=true;break;
    case 'outfits':preview(true);break;
    case 'pause':pause();break;
    case 'resume':leave();last=performance.now();state='run';break;
    case 'paused':state='run';pause();break;
    case 'results':modal('Run results','<h2>'+r.score+' pts</h2><p>'+Math.floor(r.d)+' m · '+r.coins+' gold · '+r.clean+' clean</p><small>PERSONAL BEST '+profile.best+'</small>'+progress(tasks(day()))+button('start','Run again',true)+button('home','Home'),null);break;
    case 'Daily':modal('Daily missions',progress(tasks(day()))+'<p>Completed runs count until local midnight.</p>');break;
    case 'Awards':modal('Achievements',progress([['First steps',profile.runs,1,'run'],['Bazaar collector',profile.gold,150,'gold'],['Sure footed',profile.clean,100,'clean'],['City explorer',profile.unlocked+1,10,'zones']]));break;
    case 'Guide':modal('Street guide','<p>Swipe sideways to dodge. Swipe up to jump or vault and down to slide or land early. Use the white stripe as your cue.</p><p>Speed increases automatically. Follow the gold trail. Dodge the bus in the marked lane. Use arrows or WASD on desktop, P to pause.</p><p>M attracts coins. S absorbs a hit. 2× doubles gold. Every 200 m opens the next start.</p>');break;
    case 'Settings':modal('Settings',select('time','Light',Object.keys(skies))+select('weather','Weather',['Clear','Light rain','Heavy rain','Fog','Dust'])+toggle('low','Battery saver')+toggle('sound','Sound')+button('access','Accessibility')+'<p><a href="credits.html" target="_blank" rel="noopener">Photo credits ↗</a></p>',state==='paused'?'paused':'home');break;
    case 'access':modal('Accessibility',toggle('reduce','Reduce motion')+toggle('vibrate','Vibration')+toggle('sound','Sound')+range('scale','Text size',1,1.3)+range('sensitivity','Swipe sensitivity',.65,1.65),'Settings');break;
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-do]');
  if(!b||b.disabled)return;
  enableAudio();cue('ui');action(b.dataset.do);
});
panel.oninput=e=>{
  let input=e.target,k=input.dataset.key;if(!k)return;
  prefs[k]=input.type==='checkbox'?input.checked:input.type==='range'?+input.value:input.value;
  if(k==='sound'){if(prefs.sound){enableAudio();cue('ui')}else audio?.suspend()}
  configure();save();
};
panel.oncancel=e=>{e.preventDefault();action(activeScreen==='Accessibility'?'Settings':state==='paused'?'resume':'home')};
const controls={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',Space:'up',KeyW:'up',ArrowDown:'down',KeyS:'down'};
addEventListener('keydown',e=>{
  if(e.repeat||panel.open&&e.code!=='KeyP')return;
  if(e.code==='KeyP'||e.code==='Escape'){
    if(state==='run')pause();else if(state==='paused')action('resume');
  }else if(state==='run'&&controls[e.code]){e.preventDefault();r.press(controls[e.code])}
});

const world=$('world');
world.onpointerdown=e=>{
  if(state!=='run'||!e.isPrimary)return;
  world.setPointerCapture(e.pointerId);pointer={x:e.clientX,y:e.clientY,id:e.pointerId,t:e.timeStamp};
};
world.onpointermove=e=>{
  if(!pointer||pointer.id!==e.pointerId)return;
  let k=swipe(e.clientX-pointer.x,e.clientY-pointer.y,Math.min(innerWidth,innerHeight),prefs.sensitivity);
  if(k){if(e.timeStamp-pointer.t<490)r.press(k);pointer=null}
};
world.onpointerup=e=>{
  world.onpointermove(e);
  pointer=null;
};
world.onpointercancel=()=>pointer=null;
addEventListener('blur',pause);
document.onvisibilitychange=()=>{if(document.hidden)pause()};
configure();home();requestAnimationFrame(frame);
