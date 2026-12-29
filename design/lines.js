// One set of original vector masters, shared by the gallery and the PNG build.
// No text / font dependencies in runtime art: station numbers are paths.
const routes=[
 {key:'city', name:'云城线',en:'Skyline',stop:'云端塔',destination:'Cloud Tower',tones:['#124BC2','#89BBFF','#FF8245','#B3DBFF'],ink:'#062350',day:'穿过高架，玻璃楼群在云端塔下展开。',night:'塔顶航标灯亮起，高架下的车灯连成一线。'},
 {key:'forest',name:'松岭线',en:'Pine Ridge',stop:'松林谷',destination:'Pine Valley',tones:['#006452','#62D9BE','#D8AB55','#CEEADA'],ink:'#00382F',day:'松林之间，石拱桥横跨薄雾笼罩的山谷。',night:'月光照亮山脊，桥下浮着点点萤火。'},
 {key:'bay',name:'橘湾线',en:'Citrus Bay',stop:'灯塔湾',destination:'Beacon Bay',tones:['#AF430D','#FFAB78','#139C9D','#FFD59C'],ink:'#481E08',day:'沿着海岸，驶向夕阳下的红白灯塔。',night:'灯塔扫过礁石，帆船在水面留下一抹剪影。'},
 {key:'orbit',name:'星轨线',en:'Orbit',stop:'天文台',destination:'Observatory',tones:['#6440B2','#C3A5FF','#59CCD7','#D6C7FF'],ink:'#2D145C',day:'掠过山脊，远处的天文台正对着环形星轨。',night:'流星划过，天文台的穹顶亮起一排暖灯。'},
 {key:'river',name:'樱川线',en:'Cherry River',stop:'樱川桥',destination:'Cherry Bridge',tones:['#AC315A','#FFA2C1','#79B8AE','#FFC7D2'],ink:'#540D29',day:'穿过瓦檐与樱树，花瓣落在红桥下的河面。',night:'桥边纸灯点亮，水面留下樱花的倒影。'}
];
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const p=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const l=(d,c,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const G=(x,y,s,z=1,o=1)=>`<g transform="translate(${x} ${y}) scale(${z})" opacity="${o}">${s}</g>`;
const fade=(name,a,b)=>`<linearGradient id="${name}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rng=seed=>()=>((seed=seed*16807%2147483647)-1)/2147483646;
function mix(a,b,t){return '#'+[1,3,5].map(k=>Math.round(parseInt(a.slice(k,k+2),16)*(1-t)+parseInt(b.slice(k,k+2),16)*t).toString(16).padStart(2,'0')).join('')}
function svg(w,h,s,title){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}">${s}</svg>`}
const stripes=['#2467d4','#079378','#f08031','#8a60cf','#db4977'];
const stripe=(x,y,w,h)=>times(5,i=>box(x+i*w/5,y,w/5+.25,h,stripes[i]));
const sky=(x,y,n,c)=>dot(x,y,15,c)+(n?dot(x-6,y-5,13,'#243659'):'');

// The same silver express and five-colour belt pass every large mobile title.
function banner(n){
 const frame=n?'#0e203b':'#294560', body=n?'#abc3da':'#f9fcff', window=n?'#ffdc91':'#7cb5d3';
 const base=n?'#122039':'#c9e2f2',roof=n?'#557390':'#69869d',lamp=n?'#ffe392':'#fff8db';
 let s=`<defs>${fade('glass',n?'#0f1e3e':'#89c4e8',n?'#655480':'#fff1ca')}</defs>`+box(0,0,480,124,'url(#glass)');
 s+=sky(396,37,n,lamp)+times(36,j=>{const y=42+(j*17)%26;return box(j*14,y,13,51,roof)+times(4,k=>box(j*14+2,y+3+k*5,8,1.8,n&&(j+k)%3?lamp:base))});
 s+=p('M0 0H480V10H0Z',frame)+times(6,j=>G(j*96,0,l('M-12 8L0 37L34 8M0 36V94',frame,3.3)+l('M17 11H65',lamp,2.3)))+l('M0 36H480M0 32Q48 38 96 32T192 32T288 32T384 32T480 32',frame,1);
 // Clock and hanging interchange roundel at the far end of the platform.
 s+=l('M450 9V40',frame,3)+dot(450,53,15,frame)+dot(450,53,12,'#fff6dc')+l('M450 45V53L456 56',frame,2);
 s+=box(0,92,480,32,frame)+box(0,94,480,5,roof)+box(0,100,480,3,lamp)+times(48,j=>box(10*j,100,2,3,frame))+l('M0 111H480M0 118H480',roof,1);
 s+=G(-25,49,times(4,j=>{
  const cab=j===3;
  let car=box(3,32,92,10,frame,4)+box(15,-4,43,6,roof,2)+l('M64 0L73-11H83',frame,1.6);
  car+=p(cab?'M0 36V6Q0 0 6 0H72Q85 0 91 10L108 29Q112 36 103 36Z':'M0 36V6Q0 0 6 0H98Q104 0 104 6V36Z',body);
  car+=box(0,5,cab?78:104,16,frame,1)+times(cab?3:4,k=>G(21+16*k,7,box(0,0,13,11,n&&k===1?'#ffb56b':window,1.6)+p('M0 0H8L3 11H0Z','#ffffff4d')));
  for(const x of cab?[4]:[4,87])car+=box(x,3,13,32,roof,1)+box(x+1,4,11,30,body)+box(x+1.5,7,10,12,frame,1)+box(x+2,8,9,10,window,1)+box(x+6,4,1,30,frame);
  if(cab)car+=p('M75 5H85L100 22H75Z',frame)+p('M80 6H84L94 18H90Z','#86b6d4')+box(95,27,11,4,lamp,2);
  car+=stripe(0,24,cab?92:104,5)+box(0,32,101,1,roof);
  return G(j*105,0,car);
 }));
 return svg(480,124,s,'中央站 · 五色腰线列车');
}
function platform(n){
 const ink=n?'#9ab4d9':'#294660',bg=n?'#1c3050':'#fff',glass=n?'#345074':'#b8d5ed',light=n?'#ffdf8c':'#ffc257';
 let s=dot(80,76,64,n?'#263b5b':'#e1eff9')+sky(111,36,n,light)+times(7,j=>box(24+j*16,68+j*13%17,13,36,glass));
 s+=box(16,106,127,10,glass)+box(14,115,132,4,ink,2)+box(23,120,114,4,light)+times(12,j=>box(25+j*9.5,120,2.5,4,bg))+l('M26 128H136M44 134H78M87 134H112',ink,1.6);
 s+=box(26,53,5,62,ink)+box(89,53,5,62,ink)+p('M12 53L28 39H98L110 53Z',glass)+l('M14 53L28 39H98L109 53M38 41L29 51M62 41L53 51M86 41L77 51',ink,2)+box(12,52,98,5,ink,1);
 s+=l('M40 56V66M80 56V66',ink,1.5)+box(34,63,52,21,bg,3)+times(5,i=>dot(41+i*9.5,73,4,stripes[i]))+stripe(12,54,98,3);
 s+=box(39,89,40,8,ink,2)+box(36,99,46,5,ink,2)+l('M43 104V114M75 104V114M119 73V114',ink,3)+dot(119,71,13,ink)+dot(119,71,10.5,bg)+l('M119 64V71L124 74',ink,2);
 return svg(160,160,s,'中央换乘站');
}

// Compact destination vignettes. Everything important stays inside the shared
// centre crop of a 9:20 phone and a 2:1 desktop (host uses center / cover).
function destination(i,n){
 const a=routes[i].tones[n],r=rng(i+47),warm=n?'#ffdb91':'#ffac55',b=n?'#172a45':'#fffdf5';
 const sun=(x,y)=>dot(x,y,46,warm+'19')+dot(x,y,30,warm)+(n?dot(x-10,y-9,27,'#26334e'):'');
 const pine=(x,y,z)=>G(x,y,p('M0-56L-10-32H-5L-16-15H-8L-21 0H21L8-15H16L5-32H10Z',a)+box(-2,0,4,8,a),z);
 const water=()=>times(29,j=>box(r()*182,133+r()*30,4+r()*19,1+r()*1.3,j%3?a:warm,1));
 let s='';
 if(i===0){
  s=sun(137,55)+times(12,j=>{const h=28+65*r();return G(17*j,136-h,box(0,0,15,h,a)+times(6,k=>box(2,4+k*4,9,1.6,n&&k%2?warm:b)),1,.24+r()*.38)});
  s+=G(75,4,l('M0 0V46',a,2)+p('M-2 22H2L6 66L23 126H13L0 71L-13 126H-23L-6 66Z',a)+box(-15,35,30,11,a,4)+box(-12,39,24,3,warm)+box(-10,51,20,5,a,2)+dot(0,0,2.7,'#ff7448'));
  s+=times(5,j=>G(j*44,121,p('M0 0H35L22 13V34H13V13Z',a)))+box(0,114,200,9,a)+box(0,117,200,2,warm);
 }else if(i===1){
  s=sun(56,42)+p('M0 95L47 40L78 69L126 13L200 96V150H0Z',a+'55')+p('M93 52L126 13L154 45L130 35L122 46L116 37Z',b);
  s+=G(0,0,times(17,j=>pine(j*13,120, .3+r()*.83)),1,.45)+p('M0 109Q100 141 200 97V151H0Z',a+'44');
  s+=box(0,105,200,7,a)+times(3,j=>G(2+j*65,111,p('M0 39V0H66V39H60C60-2 6-2 6 39Z',a)+l('M3 38C3-9 63-9 63 38',warm,2)))+pine(24,141,1.32)+pine(165,147,1.76)+pine(188,148,1.04);
  if(n)s+=times(15,()=>dot(r()*190,90+r()*66,1.6,warm));
 }else if(i===2){
  const sea=n?'#64cdd9':'#158c9b';
  s=sun(62,69)+p('M0 118L41 113L78 117L118 96L178 99L200 112V127H0Z',sea+'88')+water();
  s+=G(138,110,p('M-13 0L-7-66H7L13 0Z',b)+l('M-13 0L-7-66H7L13 0Z',a,2)+p('M-11-16L-9-32H9L11-16ZM-8-46L-7-58H7L8-46Z',a)+box(-14,-68,28,4,a)+box(-8,-81,16,13,a)+box(-5,-79,10,8,warm)+p('M-13-81L0-92L13-81Z',a)+l('M0-96V-89M-14-68V-72H14V-68',a,2));
  s+=(n?p('M130 37L0 21V55Z',warm+'44'):'')+l('M14 27Q22 25 26 32Q30 24 40 23M57 16Q62 15 66 20Q70 14 77 14',a,2.4)+p('M33 121H66L60 129H39ZM50 91V118H35ZM54 101L65 118H54Z',sea);
 }else if(i===3){
  s=dot(47,47,24,a+'77')+`<ellipse cx="47" cy="47" rx="47" ry="10" transform="rotate(-26 47 47)" fill="none" stroke="${a}" stroke-width="2.6"/>`;
  s+=times(21,()=>dot(r()*195,r()*82,1+r()*1.4,n?warm:a))+l('M135 4L104 21M198 24L180 34',a,2)+p('M0 150Q87 94 200 117V156H0Z',a+'66');
  s+=G(131,123,box(-40,-36,80,36,a)+p('M-40-41A40 40 0 0 1 40-41Z',a)+p('M-35-41Q-32-72 0-77Q-15-64-12-41Z',b)+l('M9-63L32-97M26-102L39-93',a,9)+times(5,j=>box(-32+13*j,-28,8,12,warm))+box(-46,-5,92,6,a));
 }else{
  s=sun(61,48)+water()+times(4,j=>G(j*47,74+j%2*10,box(4,0,41,44,a)+p('M0 1L9-8H37L46 1Z',a)+times(4,k=>box(9+8*k,8,5,12,warm)),1,.36));
  s+=l('M0 127Q93 60 200 127M0 115Q93 48 200 115',a,5)+times(9,j=>box(10+22*j,104-Math.sin(j*Math.PI/8)*28,3,18,a));
  s+=l('M173 132L159 62L186 21M162 78L125 47M158 61L151 24',a,7)+box(32,65,4,40,a)+box(25,52,18,21,warm,6);
  for(const [x,y] of [[116,41],[143,24],[176,26],[146,48],[183,53]])s+=times(18,()=>dot(x+r()*38-19,y+r()*21-11,5+r()*8,[a,n?'#fa86af':'#ff92b0','#ffb8cb'][Math.floor(r()*3)]));
  s+=times(15,()=>G(9+r()*173,r()*103,p('M0 0Q0-6 7-5Q6 1 0 0',a)));
 }
 return s;
}
function diagram(i,n){
 const c=routes[i].tones[n],paper=n?'#16263d':'#fafcff',idle=n?'#7189a7':'#a1b4c8';
 const digits=['M2 3L5 0V10','M0 2Q4-3 6 2Q7 4 0 10H6','M0 0H6L2 5Q7 4 6 8Q5 11 0 10','M5 10V0L0 7H7','M6 0H1V5Q7 3 6 8Q5 11 0 10'];
 const rail=j=>{
  const active=i===j,y=20+30*j,color=active?c:idle;
  const path=`M0 80H48L${78+Math.abs(2-j)*16} ${y}H143`;
  return (active&&n?l(path,c+'44',11):'')+l(path,color,active?5:2.3)+dot(143,y,active?7:4.5,color)+dot(143,y,active?3.8:2.4,paper)
   +G(158,y-5,l('M0 3Q0 0 3 0T6 3V7Q6 10 3 10T0 7Z',color,1.6)+G(9,0,l(digits[j],color,1.6)));
 };
 return times(5,j=>j===i?'':rail(j))+rail(i)+dot(26,80,14,n?'#daeaff':'#2d4965')+dot(26,80,10,paper)+dot(26,80,6,c);
}
function backdrop(i,n){
 const d=routes[i],c=d.tones[n],paper=n?'#0a1525':'#ffffff',r=rng(352+i);
 let s=`<defs>${fade('sky',mix(paper,c,.035),mix(paper,c,n?.17:.14))}</defs>`+box(0,0,960,960,'url(#sky)');
 // Keep task surfaces quiet. Extend the landscape and approach track beyond
 // the focal area so wider crops don't leave a floating rectangle.
 s+=p('M0 650Q125 528 337 650T687 612T960 550V960H0Z',c+'10')+p('M0 694Q200 619 410 701T730 647T960 614V960H0Z',c+'12');
 if(n)s+=times(110,()=>dot(r()*960,170+r()*414,.45+r()*1.35,'#fff4d072'));
 s+=G(0,0,l('M0 637H121L159 599H215L252 636H307',c,4)+dot(121,637,6,c)+dot(215,599,6,c),1,.36);
 s+=G(307,564,diagram(i,n),.9,.77)+G(475,556,destination(i,n),.89,n?.75:.63);
 s+=G(0,0,l('M657 679H737L811 605H960',c,4)+dot(737,679,6,c)+dot(890,605,6,c),1,.29);
 return svg(960,960,s,`${d.name} · ${d.stop} · ${n?'夜景':'日景'}`);
}
if(typeof document==='undefined')globalThis.nextStationArt={routes,banner,platform,backdrop,mix};
