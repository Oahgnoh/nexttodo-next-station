import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';

const manifest = JSON.parse(readFileSync('plugin.json','utf8'));
const [theme] = manifest.themes;
assert.equal(manifest.version, JSON.parse(readFileSync('package.json','utf8')).version);
assert.deepEqual(manifest.permissions ?? [], []);
assert.deepEqual(manifest.categories, ['theme']);
assert.deepEqual(Object.keys(theme.light).sort(), Object.keys(theme.dark).sort());
assert.equal(theme.style.graph.edges, 'elbow');
assert.equal(theme.options.reduce((n,opt)=>n*(opt.choices?.length ?? 2),1), 12);
for (const choice of theme.options.find(opt=>opt.id==='line').choices) {
  for (const mode of ['light','dark']) {
    const c={...theme[mode],...choice[mode]};
    const stateFills=['ready','waiting','done'].map(state=>c[`graph-${state}`]);
    assert.equal(new Set(stateFills).size,3);
    assert.ok(stateFills.every(color=>/^#[0-9a-f]{6}$/i.test(color)));
  }
}
assert.ok(manifest.screenshots.length >= 1 && manifest.screenshots.length <= 5);
for (const image of [...Object.values(theme.header), ...Object.values(theme.empty), ...manifest.screenshots]) {
  const file=readFileSync(image);
  assert.equal(file.toString('ascii',1,4),'PNG');
  const width=file.readUInt32BE(16),height=file.readUInt32BE(20);
  if(manifest.screenshots?.includes(image)) {
    assert.ok(width>=1000 && height>width && file.length<1_000_000);
  } else if(Object.values(theme.header).includes(image)) {
    assert.ok(width>=1080 && width/height>3.6);
  } else assert.equal(width,height);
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
console.log('OK: theme, line variants, 12 option combinations, images, icons, audio.');
