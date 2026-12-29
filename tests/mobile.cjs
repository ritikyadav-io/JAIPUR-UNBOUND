const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  try{
    for(const [width,height] of [[320,568],[390,844],[430,932]]){
      const page=await browser.newPage({viewport:{width,height},hasTouch:true});
      const errors=[];
      page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
      page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
      // Reproduce a browser that queued a frame before handling the Start tap.
      await page.addInitScript(()=>{
        const schedule=window.requestAnimationFrame.bind(window);
        let stale=false;
        document.addEventListener('click',e=>{
          if(e.target.closest('[data-do=start]'))stale=true;
        },true);
        window.requestAnimationFrame=cb=>schedule(now=>{
          if(stale&&cb.name==='frame'){stale=false;cb(now-250);window.startChecked=true}
          else cb(now);
        });
      });
      await page.goto(pathToFileURL('dist/index.html').href);
      await page.waitForFunction(()=>document.querySelector('#zone').textContent.length>1,null,{timeout:15000});
      const tap=async action=>{
        const scope=await page.locator('dialog[open]').count()?'dialog[open] ':'';
        const control=page.locator(scope+'button[data-do="'+action+'"]:visible').first();
        await control.click({timeout:8000});
        await page.waitForTimeout(300);
        const fits=await page.evaluate(()=>[...document.querySelectorAll('dialog[open],#dock,aside,#hud')].every(el=>!el.offsetWidth||el.scrollWidth<=el.clientWidth+2));
        assert(fits,'Overflow on '+action+' at '+width);
      };
      for(const key of ['Runner','zoom','right','zoom','outfits','wear1','Runner','home','Daily','home','Awards','home','Guide','home','map','route0','Settings','access','Settings','home','start'])await tap(key);
      await page.waitForFunction(()=>window.startChecked&&r.score>0&&r.d>0&&hero.root.rotation.y>3&&camera.position.z>6);
      const before=await page.evaluate(()=>[r.d,hero.root.children[0].skeleton.getBoneByName('LeftUpperLeg').rotation.x]);
      await page.waitForFunction(([d,x])=>r.d>d+.2&&
        hero.root.children[0].skeleton.getBoneByName('LeftUpperLeg').rotation.x!==x,before);
      for(const key of ['pause','Settings','paused','resume'])await tap(key);
      await page.waitForSelector('[data-do=results]',{timeout:60000});
      await tap('results');await tap('home');
      assert.deepEqual(errors,[]);
      console.log(width,height,'passed');
      await page.close();
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
