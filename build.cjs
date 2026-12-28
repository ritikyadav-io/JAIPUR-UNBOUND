const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
execFileSync(process.execPath,['web/motor.test.cjs'],{stdio:'inherit'});
for(const file of fs.readdirSync('web').filter(name=>name.endsWith('.js')))
  execFileSync(process.execPath,['--check','web/'+file]);
fs.cpSync('web','dist',{recursive:true,filter:path=>!path.endsWith('.cjs')});
fs.copyFileSync('node_modules/three/build/three.min.js','dist/three.min.js');
fs.copyFileSync('node_modules/three/LICENSE','dist/THREE-LICENSE.txt');
