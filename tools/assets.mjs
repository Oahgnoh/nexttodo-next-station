// Original artwork in logical pixels. The runtime receives only PNG, SVG and PCM files.
import { mkdirSync, writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';

for (const d of ['images', 'sounds', 'icons']) mkdirSync(d, { recursive: true });
const repeat = (count, draw) => Array.from({length:count}, (_, i) => draw(i)).join('');
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, w=1) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const rect = (x,y,w,h,c,r=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
function paint(name, width, height, body) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`;
  const renderer = new Resvg(svg, {fitTo:{mode:'zoom', value:3}});
  writeFileSync(`images/${name}.png`, renderer.render().asPng());
}

function city(night) {
  const [top, horizon, far, mid, wall, steel, rail, glass, lamp, body, panel, sun, cloud, signal] = night
    ? ['#091631','#3B6196','#274679','#1A3459','#183051','#0C1C37','#081329','#203B62','#FFD999','#C3D9F4','#699DFA','#FFE4AD','#345E93','#FFA36C']
    : ['#9ECBFF','#FFF3D7','#BCD5E8','#92B6D2','#789FC4','#3F6590','#223F67','#203D68','#B1DFFF','#FBFDFF','#1659CC','#FF9352','#FFF9EB','#FF6538'];
  let s=`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${horizon}"/></linearGradient></defs>`;
  s+=rect(0,0,480,124,'url(#sky)');
  if(night) s+=repeat(41,i=>dot((i*157)%481,(i*i*17+13)%56,0.25+i%4*.14,'#C5DDFF'));
  s+=dot(346,39,23,sun);
  if(night) s+=dot(340,33,22,'#1D3459');
  s+=`<g opacity="${night?.36:.85}">`;
  for(const [x,y,w] of [[8,29,93],[41,24,54],[121,43,76],[303,51,91],[356,44,46],[421,19,67],[199,16,62]])
    s+=path(`M${x} ${y}l${w*.42} -1.2 6 -2h${w*.29}l4 2.1 13 1.1Z`,cloud);
  s+='</g>';
  s+=path('M0 58L23 49L50 55L73 43L127 61L138 57L179 60L209 54L268 70L298 63L311 65L334 60L362 64L401 50L439 55L480 44V108H0Z',far);
  for (let i=0; i<39; i++) {
    const x=i*13-7, y=54+Math.round(12*Math.sin(i*4.32));
    s+=rect(x,y,11+i%7,43,mid)+rect(x+2,y-2,7,4,mid);
    s+=rect(x+9,y,2+i%7,42,wall);
    if (night) s+=repeat(5,j=>(i*3+j)%5<2?rect(x+2+(j%3)*2.5,y+4+3*(j%4),1.5,1,i%2?'#F7BE82':'#A2C4E6'):'');
  }
  // A narrow observation tower, distant office blocks and a pair of gliding birds.
  s+=line('M139 8V36',steel,.9)+path('M138 19H140L142 47L149 75H129L136 46Z',steel)
    +path('M132 32H146L144 36H134ZM134 39H144L143 41H135Z',wall)+rect(133,33,12,1,night?lamp:rail)+dot(139,8,1,signal);
  for(const [x,y,w] of [[-2,32,19],[31,46,23],[80,39,18],[96,28,19],[160,54,24],[218,46,19],[243,38,13],[367,49,28],[396,30,21],[411,40,32],[450,29,18]]) {
    s+=rect(x,y,w,65,wall)+rect(x+3,y-3,5,4,wall)+rect(x+w-5,y,5,65,steel);
    s+=repeat(7,j=>rect(x+2,y+3+j*4,w-9,1,night&&((x+j)%5===0)?'#F4C593':mid));
  }
  if(!night) s+=line('M265 28l4 2 4-3 M276 23l3 2 4-3 M255 21l3 1 3-2',steel,1.2);
  // Arching power lines and catenary supports sit behind the rolling stock.
  for(let x=-69;x<480;x+=133) {
    s+=line(`M${x} 49q66.5 9 133 0M${x} 56h133M${x+44} 53v3M${x+88} 53v3`,steel,.7);
    s+=line(`M${x} 87V39m0 9h16m-16 11 14-11`,rail,1.5)+rect(x-1.6,39,3.2,3,steel);
  }
  s+=rect(0,85,480,50,mid);
  for(let x=9;x<480;x+=110) {
    s+=path(`M${x} 99h102v25H${x}Z`,wall)+path(`M${x+7} 102l8 8v14h71v-14l8-8Z`,steel);
    s+=rect(x+16,111,69,13,mid)+rect(x+16,117,69,7,wall);
  }
  s+=rect(0,88,480,17,rail)+rect(0,90,480,8,steel)+rect(0,92,480,2,wall)+rect(0,99,480,1,night?'#5381AF':'#AAC9DF');
  s+=repeat(16,i=>rect(i*31,90,1.3,8,rail));
  for(let x=-64; x<320; x+=96){
    const cab=x===224;
    s+=rect(x,76,97,7,rail)+rect(x+6,81,77,6,rail,2)+rect(x+16,59,34,4,steel,2);
    s+=path(`M${x} 85V65q0-4 5-4h${cab?72:84}${cab?'q7 0 10 5l7 11v5q0 3-4 3Z':'q5 0 5 4v20Z'}`,body);
    s+=rect(x,77,cab?93:94,3.3,panel)+rect(x,81,cab?90:94,1,signal);
    for(const dx of [6,49]){
      s+=rect(x+dx,64,13,20,steel,1)+rect(x+dx+1,65,11,18,body,.7);
      s+=rect(x+dx+1,77,11,3.3,panel)+rect(x+dx+6,65,.8,18,steel);
      s+=rect(x+dx+2,66,3.6,8,glass,.8)+rect(x+dx+7,66,3.6,8,glass,.8);
    }
    for(const dx of cab?[22,35,65]:[22,35,65,78]){
      s+=rect(x+dx,65,11,10,glass,1.5)+rect(x+dx+1,66,9,7,lamp,.7)+rect(x+dx+5,66,.8,8,glass);
    }
    if(cab) s+=path('M302 64H309L317 76H303Z',glass)+rect(306,78,10,3,rail,1)+rect(311,78.5,4,1.9,'#FFF3B3',1)+rect(303,83,11,3,rail);
  }
  s+=line('M45 60l7-4h6m162 4 6-4h8',rail,1.3);
  s+=rect(0,87,480,1.5,body);
  for (const x of [347,439]) s+=rect(x,68,2,20,rail)+rect(x-3,56,8,16,rail,3)+dot(x+1,60.5,2,x===347?'#42E2AC':signal)+dot(x+1,67,2,steel);
  // Lower frame: the treetops obscure parts of the viaduct.
  for(let j=0;j<2;j++) for(let i=0;i<65;i++){
    const x=i*8, y=119+6*j+6*Math.sin(i*.18)-Math.max(0,17-Math.min(x,480-x)*.29);
    s+=dot(x,y,6+(i*23)%6,j?(night?'#08162C':'#165869'):(night?'#133152':'#348981'));
  }
  paint(night?'night':'day',480,124,s);
}

function platform(night) {
  const [ink,roof,fog,tile,blue,sun,white]=night
    ? ['#94BDF2','#548FDE','#183861','#254C78','#6FAAFF','#FFD392','#102644']
    : ['#233F64','#577EA5','#E0EDFE','#BFD7F6','#1C58C9','#FF893E','#FBFDFF'];
  let s=dot(80,78,64,fog)+dot(118,53,15,sun);
  s+=rect(30,79,20,36,tile)+rect(35,68,9,14,tile)+rect(109,84,26,32,tile)+rect(126,73,9,18,tile);
  s+=line('M12 117H148M24 127H136M37 132H68m4 0h11',ink,2);
  s+=rect(21,119,118,4,sun)+repeat(12,i=>rect(23+i*10,119,2,4,white));
  s+=rect(29,38,5,78,ink)+rect(91,38,5,78,ink)+path('M14 38L30 30H108L116 38Z',blue)+rect(14,38,102,4,ink)+rect(38,42,49,3,night?sun:white);
  s+=line('M39 42V52M80 42V52',ink,2)+rect(35,51,50,19,ink,2)+dot(45,60.5,6,white)+dot(45,60.5,3,blue)+line('M56 60.5H76m-4-4 4 4-4 4',white,2);
  s+=rect(42,86,40,9,roof,2)+rect(40,97,44,5,blue,2)+line('M47 103v12m30-12v12',ink,3);
  s+=line('M113 76V114',ink,3)+dot(113,75,10,white)+line('M113 69v6l4 3',blue,1.8)+line('M103 75a10 10 0 1 0 20 0a10 10 0 1 0-20 0',ink,2);
  s+=rect(123,102,9,14,roof,1)+path('M127 103Q113 93 120 92Q126 92 127 100Q127 84 133 88Q137 91 130 101Q138 91 140 96Q141 100 127 103Z','#299C87');
  paint(night?'platform-night':'platform-day',160,160,s);
}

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
for(const night of [false,true]) {city(night);platform(night)}
chime('done',[[0,659.25,.86]]);
chime('unlock',[[0,523.25,.82],[.134,783.99,.83]]);
chime('clear',[[0,659.25,.74],[.132,783.99,.66],[.33,523.25,.9],[.33,1046.5,.25]]);
