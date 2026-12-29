// Original artwork in logical pixels. The runtime receives only PNG, SVG and PCM files.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import '../design/lines.js';

for (const d of ['images', 'sounds', 'icons']) mkdirSync(d, { recursive: true });
const { routes, banner, platform, backdrop, mix } = globalThis.nextStationArt;
const line = (d, stroke, w=1) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const manifest = JSON.parse(readFileSync('tools/theme.json', 'utf8'));
manifest.version = JSON.parse(readFileSync('package.json', 'utf8')).version;
const [base] = manifest.themes;

function palette(route, i, night) {
  const theme = night ? base.dark : base.light;
  if (!i) return theme;
  const a = route.tones[Number(night)];
  const surface = night ? '#142238' : '#ffffff';
  const tint = (weight) => mix(surface, a, weight);
  // Keep amber for waiting. Green ready stops must not look like completed stops.
  const colors = {
    ...theme,
    primary: a, 'on-primary': night ? route.ink : '#FFFFFF',
    'primary-container': tint(night ? .24 : .12),
    'on-primary-container': night ? '#F1F7FF' : '#172941',
    selection: tint(night ? .18 : .14), 'on-selection': night ? '#FFF6EE' : '#112337',
    'inverse-primary': route.tones[Number(!night)],
    'graph-edge': a, 'graph-ready': tint(night ? .25 : .18),
    'graph-done': route.key === 'forest' ? (night ? '#20334E' : '#E3EAF4') : theme['graph-done'],
    rail: tint(.7), 'surface': tint(night ? .025 : .04),
  };
  const slot = ['','chart-3','chart-2','chart-4','chart-5'][i];
  colors[slot] = theme['chart-1'];
  colors['chart-1'] = a;
  return colors;
}

function pictures(prefix, width, draw) {
  const pair = {};
  for (const [mode, night] of [['light',0],['dark',1]]) {
    const path = `images/${prefix}${night ? 'night' : 'day'}.png`;
    const image = new Resvg(draw(night), {fitTo: {mode:'width',value:width}}).render();
    writeFileSync(path,image.asPng());
    pair[mode] = path;
  }
  return pair;
}

// Only page images and colour overrides belong in a choice. Header and empty
// are properties of the single theme in NextTodo 1.3. Never set background-1:
// the host gives gradient colours precedence over the page image.
base.header = pictures('',1440,banner);
base.empty = pictures('platform-',480,platform);
const choices = routes.map((route,i) => {
  const num = String(i + 1).padStart(2, '0');
  const overrides = mode => Object.fromEntries(Object.entries(palette(route,i,mode==='dark'))
    .filter(([key,value]) => base[mode][key] !== value));
  return {
    id: route.key,
    name: {zh: `${num} ${route.name} · ${route.stop}`, en: `${num} ${route.en} · ${route.destination}`},
    ...(i ? {light: overrides('light'), dark: overrides('dark')} : {}),
    images: pictures(route.key+'-',1440,night=>backdrop(i,night)),
  };
});
base.images = choices[0].images;
base.options.unshift({id:'line',name:{zh:'换乘线路',en:'Switch line'},choices});
writeFileSync('plugin.json', JSON.stringify(manifest,null,2) + '\n');

const train='M5 16V6Q5 3 9 3H15Q19 3 19 6V16Q19 18 17 18H7Q5 18 5 16ZM5 11H19M8 18L5 21M16 18L19 21M9 21H15M9 6H15M8.5 14.5H9M15 14.5H15.5';
const icons={
  next:train, calendar:'M6 5H18Q21 5 21 8V18Q21 21 18 21H6Q3 21 3 18V8Q3 5 6 5ZM3 10H21M8 3V7M16 3V7M8 14H9M12 14H13M16 14H17M8 17H9',
  folder:'M3 17V6Q3 4 5 4H10L13 7H19Q21 7 21 9V17Q21 20 18 20H6Q3 20 3 17ZM4 10H20',
  done:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12ZM8 12L11 15L16.5 9.5',
  graph:'M3 5H9V11H3ZM15 13H21V19H15ZM9 8H15Q18 8 18 11V13M6 11V16Q6 19 9 19H11',
  list:'M5 5H5.5M10 5H21M5 12H5.5M10 12H21M5 19H5.5M10 19H21M5 5V19',
  filter:'M3 6H21M6.5 12H17.5M10 18H14', more:'M5 12H5.7M11.7 12H12.3M18.3 12H19',
  search:'M17.5 10.5A7 7 0 1 1 3.5 10.5A7 7 0 1 1 17.5 10.5ZM16 16L21 21',
  add:'M4 12H20M12 4V20', due:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12ZM12 6V12L16 14',
  tag:'M3 5Q3 3 5 3H12L21 12L12 21L3 12ZM8 8H8.5'
};
for(const [name,d] of Object.entries({...icons,icon:train})) {
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${line(d,'currentColor',name==='more'?3:1.9)}</svg>\n`;
  writeFileSync(name==='icon'?'icon.svg':`icons/${name}.svg`,svg);
}

// Three related, click-free bell tones. Short attack and a final taper avoid cut-off clicks.
function chime(name, notes) {
  const hz=24000, frames=Math.ceil((notes.at(-1)[0]+.55)*hz);
  const wav=Buffer.alloc(44+frames*2);
  wav.write('RIFF'); wav.writeUInt32LE(36+frames*2,4); wav.write('WAVEfmt ',8);
  wav.writeUInt32LE(16,16); wav.writeUInt16LE(1,20); wav.writeUInt16LE(1,22);
  wav.writeUInt32LE(hz,24); wav.writeUInt32LE(hz*2,28); wav.writeUInt16LE(2,32); wav.writeUInt16LE(16,34);
  wav.write('data',36); wav.writeUInt32LE(frames*2,40);
  for(let i=0;i<frames;i++){
    let mix=0;
    for(const [offset,freq,gain] of notes){
      const t=i/hz-offset;
      if(t<0) continue;
      const p=2*Math.PI*t*freq;
      mix+=gain*(1-Math.exp(-t*250))*Math.exp(-t*9)*(Math.sin(p)+.16*Math.sin(p*2.01)*Math.exp(-t*10)+.07*Math.sin(p*3)*Math.exp(-t*12));
    }
    wav.writeInt16LE(Math.round(7900*mix*Math.min(1,(frames-i)/960)),44+i*2);
  }
  writeFileSync(`sounds/${name}.wav`,wav);
}
chime('done',[[0,659.25,.86]]);
chime('unlock',[[0,523.25,.82],[.134,783.99,.83]]);
chime('clear',[[0,659.25,.74],[.132,783.99,.66],[.33,523.25,.9],[.33,1046.5,.25]]);
