const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
execFileSync(process.execPath,['web/motor.test.cjs'],{stdio:'inherit'});
for(const file of fs.readdirSync('web').filter(name=>name.endsWith('.js')))
  execFileSync(process.execPath,['--check','web/'+file]);
fs.cpSync('web','dist',{recursive:true,filter:path=>!path.endsWith('.cjs')});
fs.copyFileSync('node_modules/three/build/three.min.js','dist/three.min.js');
fs.copyFileSync('node_modules/three/LICENSE','dist/THREE-LICENSE.txt');
// File URLs have opaque origins in Chrome. Embed only the three surface maps
// for the offline build path, keeping ordinary HTTP textures cacheable.
const maps=Object.fromEntries([4,11,25].map(id=>[id,'data:image/jpeg;base64,'+
  fs.readFileSync('web/photos/'+id+'.jpg').toString('base64')]));
const code=fs.readFileSync('web/city.js','utf8');
fs.writeFileSync('dist/city.js',code.replace("'photos/'+id+'.jpg'",
  "(location.protocol==='file:'?("+JSON.stringify(maps)+")[id]:'photos/'+id+'.jpg')"));
