import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import '../design/lines.js';

const manifest = JSON.parse(readFileSync('plugin.json','utf8'));
const [theme] = manifest.themes;
assert.equal(manifest.version, JSON.parse(readFileSync('package.json','utf8')).version);
assert.deepEqual(manifest.permissions ?? [], []);
assert.deepEqual(manifest.categories, ['theme']);
const {routes} = globalThis.nextStationArt;
assert.equal(manifest.themes.length,5);
assert.equal(theme.id,'next-station'); // Keep the existing theme selection valid.
for (const key of ['id','name.zh','name.en','light.primary','dark.primary']) {
  assert.equal(new Set(manifest.themes.map(t=>key.split('.').reduce((v,k)=>v[k],t))).size,5,key);
}
const artwork = new Set();
function png(image) {
  const file=readFileSync(image);
  assert.equal(file.toString('ascii',1,4),'PNG');
  return {file,width:file.readUInt32BE(16),height:file.readUInt32BE(20)};
}
for (const [i,t] of manifest.themes.entries()) {
  assert.ok(t.name.zh.endsWith(routes[i].name) && t.name.en.endsWith(routes[i].en));
  assert.deepEqual(t.icons,theme.icons);
  assert.deepEqual(t.sounds,theme.sounds);
  assert.equal(t.style.graph.edges,'elbow');
  assert.deepEqual(t.options.map(o=>o.id),['density','check']);
  assert.deepEqual(t.options[0].choices.map(c=>c.id),['normal','compact','relaxed']);
  assert.equal(t.options[1].on.style.checkbox.mark,'fill');
  for (const [n,mode] of ['light','dark'].entries()) {
    const c=t[mode];
    assert.deepEqual(Object.keys(c).sort(),Object.keys(theme.light).sort());
    assert.equal(c.primary,routes[i].tones[n]);
    const stateFills=['ready','waiting','done'].map(state=>c[`graph-${state}`]);
    assert.equal(new Set(stateFills).size,3);
    assert.ok(stateFills.every(color=>/^#[0-9a-f]{6}$/i.test(color)));
    for(const key of ['header','empty']) {
      const {file,width,height}=png(t[key][mode]);
      assert.deepEqual([width,height],key==='header'?[1440,372]:[480,480]);
      artwork.add(createHash('sha256').update(file).digest('hex'));
    }
  }
}
assert.equal(artwork.size,20,'Each route needs distinct day/night banner and empty art');
assert.ok(manifest.screenshots.length >= 1 && manifest.screenshots.length <= 5);
for (const image of manifest.screenshots) {
  const {width,height,file}=png(image);
  assert.ok(width>=1000 && height>=800 && file.length<1_000_000);
}
for (const svg of [manifest.icon,...Object.values(theme.icons)]) {
  const contents=readFileSync(svg,'utf8');
  assert.match(contents,/currentColor/);
  assert.doesNotMatch(contents,/<script|href=|url\(/i);
}
for (const sound of Object.values(theme.sounds)) {
  const file=readFileSync(sound);
  assert.equal(file.toString('ascii',0,4),'RIFF');
  assert.equal(file.length,file.readUInt32LE(4)+8);
  assert.ok(file.length<200_000 && (file.length-44)/file.readUInt32LE(28)<1);
  const pcm=new Int16Array(file.buffer,file.byteOffset+44,(file.length-44)/2);
  assert.ok(Math.max(...pcm)<13000 && Math.max(...pcm)>3000);
  assert.equal(pcm[0],0);
  assert.equal(pcm.at(-1),0);
}
console.log('OK: 5 routes, 10 palettes, 20 illustrations, spacing, checkboxes, screenshots, icons, audio.');
