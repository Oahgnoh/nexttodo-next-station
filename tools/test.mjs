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
assert.equal(manifest.themes.length,1);
assert.equal(theme.id,'next-station');
assert.deepEqual(theme.name,manifest.name);
assert.equal(theme.style.graph.edges,'elbow');
assert.deepEqual(theme.options.map(o=>o.id),['line','density','check']);
const [line,density,check]=theme.options;
assert.deepEqual(line.choices.map(c=>c.id),['city','forest','bay','orbit','river']);
assert.deepEqual(theme.images,line.choices[0].images);
assert.deepEqual(density.choices.map(c=>c.id),['normal','compact','relaxed']);
assert.equal(check.on.style.checkbox.mark,'fill');
const artwork = new Set();
function png(image) {
  const file=readFileSync(image);
  assert.equal(file.toString('ascii',1,4),'PNG');
  return {file,width:file.readUInt32BE(16),height:file.readUInt32BE(20)};
}
function art(path,w,h){
  const {file,width,height}=png(path);
  assert.deepEqual([width,height],[w,h],path);
  artwork.add(createHash('sha256').update(file).digest('hex'));
}
for(const mode of ['light','dark']){
  art(theme.header[mode],1440,372);
  art(theme.empty[mode],480,480);
}
for (const [i,t] of line.choices.entries()) {
  assert.equal(t.id,routes[i].key);
  assert.ok(t.name.zh.includes(routes[i].name) && t.name.en.includes(routes[i].en));
  assert.ok(!('header' in t || 'empty' in t));
  for (const [n,mode] of ['light','dark'].entries()) {
    const c={...theme[mode],...t[mode]};
    assert.ok(!c['background-1'],'Gradient would hide the route image');
    assert.deepEqual(Object.keys(c).sort(),Object.keys(theme.light).sort());
    assert.equal(c.primary,routes[i].tones[n]);
    assert.equal(c['graph-edge'],i ? c.primary : theme[mode]['graph-edge']);
    assert.equal(t.images[mode],`images/${t.id}-${n?'night':'day'}.png`);
    art(t.images[mode],1440,1440);
    const stateFills=['ready','waiting','done'].map(state=>c[`graph-${state}`]);
    assert.equal(new Set(stateFills).size,3);
    assert.ok(stateFills.every(color=>/^#[0-9a-f]{6}$/i.test(color)));
  }
}
assert.equal(artwork.size,14,'10 backdrops, 2 banners and 2 central stations');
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
console.log('OK: 1 theme, 5 routes, 10 palettes and backdrops, shared train and station, spacing, checkboxes, screenshots, icons, audio.');
