import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {ITEMS,TARGET} from '../catalog.js';
const manifest=JSON.parse(await readFile('package.json','utf8'));
assert.equal(TARGET,63);assert.ok(ITEMS.length>0&&ITEMS.length<=TARGET);
assert.deepEqual(ITEMS.map(i=>i.slug).sort(),(await readdir('controls')).map(x=>x.replace(/\.js$/,'')).sort());
assert.equal(Object.keys(manifest.exports).length,ITEMS.length);assert.equal(manifest.dependencies,undefined);
for(const item of ITEMS){const f='controls/'+item.slug+'.js',s=await readFile(f,'utf8');assert.equal(manifest.exports['./'+item.slug],'./'+f);assert.ok(s.includes('customElements.define('));assert.ok(s.includes('<style>'));assert.ok(!/\bimport\b\s*(?:\(|[\w{*])/.test(s),'runtime import '+f);assert.ok(!/\b(?:https?:\/\/|url\(\s*['"]?\/)/.test(s),'external URL '+f);execFileSync(process.execPath,['--check',f])}
const first=await readFile('controls/glass-habitat-switch.js','utf8');
for(const [name,file] of [['VESSEL','observation-vessel.webp'],['SPECIMEN','royal-gramma.webp']]){const match=first.match(new RegExp("const "+name+"='data:image/webp;base64,([^']+)'"));assert.ok(match);const b=await readFile('assets/'+file);assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP');assert.deepEqual(Buffer.from(match[1],'base64'),b,'embedded source art '+file)}
const second=await readFile('controls/glass-specimen-count.js','utf8');for(const [name,file] of [['TANK','chromis-count-vessel.webp'],['CHROMIS','bluegreen-chromis.webp']]){const match=second.match(new RegExp("const "+name+"='data:image/webp;base64,([^']+)'"));assert.ok(match);const b=await readFile('assets/'+file);assert.equal(b.subarray(8,12).toString(),'WEBP');assert.deepEqual(Buffer.from(match[1],'base64'),b,'embedded source art '+file)}
const third=await readFile('controls/glass-clarity-sweep.js','utf8');const embedded=third.match(/const VESSEL='data:image\/webp;base64,([^']+)'/);assert.ok(embedded);assert.deepEqual(Buffer.from(embedded[1],'base64'),await readFile('assets/clarity-sweep-vessel.webp'));
const fourth=await readFile('controls/glass-specimen-finder.js','utf8');for(const [name,file] of [['VESSEL','search-observation-channel.webp'],['FISH','ocellaris-clownfish.webp']]){const match=fourth.match(new RegExp("const "+name+"='data:image/webp;base64,([^']+)'"));assert.ok(match);assert.deepEqual(Buffer.from(match[1],'base64'),await readFile('assets/'+file))}
const fifth=await readFile('controls/glass-habitat-tabs.js','utf8');for(const [name,file] of [['TANK','connected-habitat.webp'],['FISH','copperband-butterflyfish.webp']]){const match=fifth.match(new RegExp("const "+name+"='data:image/webp;base64,([^']+)'"));assert.ok(match);assert.deepEqual(Buffer.from(match[1],'base64'),await readFile('assets/'+file))}
const sixth=await readFile('controls/glass-buoy-check.js','utf8');for(const [name,file] of [['VESSEL','buoy-specimen-cube.webp'],['FLOAT','nacre-sampling-float.webp']]){const match=sixth.match(new RegExp("const "+name+"='data:image/webp;base64,([^']+)'"));assert.ok(match);assert.deepEqual(Buffer.from(match[1],'base64'),await readFile('assets/'+file))}
console.log(ITEMS.length+' one-file components validated, embedded WebP assets byte-matched, no runtime imports or external URLs.');
