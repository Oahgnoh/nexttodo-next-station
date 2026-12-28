// Source artwork shared by the offline gallery and the build; not shipped as a runtime script.
// Classic script for file:// preview; Node loads the same module for rendering.
const routes=[
 {name:'云城线',key:'city',en:'Skyline',train:'高架通勤列车',tones:['#124BC2','#89BBFF','#FF8245','#B3DBFF'],ink:'#062350',day:'白色车身配钴蓝腰线、细橙边。通勤列车从高架上驶过，远处是电视塔和玻璃楼群。',night:'电视塔亮起红色航标灯。车窗、楼宇和高架下的街灯连成三层灯带。',stop:'玻璃雨棚与站钟'},
 {name:'松岭线',key:'forest',en:'Pine Ridge',train:'双节登山电车',tones:['#006452','#62D9BE','#D8AB55','#CEEADA'],ink:'#00382F',day:'奶油色车顶、松绿裙板和黄铜边框。双节电车驶上石拱桥，薄雾沿山谷散开。',night:'月光照亮山脊。暖黄车窗穿过针叶林，桥下浮着点点萤火。',stop:'木屋与松树'},
 {name:'橘湾线',key:'bay',en:'Citrus Bay',train:'流线观海特快',tones:['#AF430D','#FFAB78','#139C9D','#FFD59C'],ink:'#481E08',day:'扁长车鼻、连贯的黑色观景窗和橘色弧线。列车贴着海面掠过，前方是红白灯塔。',night:'海面接住最后一缕橘光。灯塔扫过礁石，远航的帆船只剩剪影。',stop:'海风棚与灯塔'},
 {name:'星轨线',key:'orbit',en:'Orbit',train:'悬挂式单轨',tones:['#6440B2','#C3A5FF','#59CCD7','#D6C7FF'],ink:'#2D145C',day:'银紫车厢悬在轨道下方，弧面玻璃映着冰蓝天光。越过山脊，能看到白色天文台。',night:'弯月、流星与天文台的圆顶相互呼应。车底的冰蓝灯带在半空划出一道细线。',stop:'弧顶候车舱与星图'},
 {name:'樱川线',key:'river',en:'Cherry River',train:'单节复古街车',tones:['#AC315A','#FFA2C1','#79B8AE','#FFC7D2'],ink:'#540D29',day:'胭脂红车身、象牙白窗框和菱形受电弓。老电车慢慢过桥，河边的樱花正落下来。',night:'街边纸灯点亮屋檐，樱花变成深粉色。水面留下桥灯和街车的倒影。',stop:'瓦檐小站与樱树'}
];
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const p=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const l=(d,c,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const G=(x,y,s,z=1,o=1)=>`<g transform="translate(${x} ${y}) scale(${z})" opacity="${o}">${s}</g>`;
const fade=(name,a,b)=>`<linearGradient id="${name}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rng=(seed)=>()=>((seed=(seed*16807)%2147483647)-1)/2147483646;
function svg(w,h,s,title){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}" preserveAspectRatio="xMidYMid slice">${s}</svg>`}
function pine(x,y,h,c){return G(x,y,p('M0-42L-5-28L-2-29L-9-18L-4-20L-11-7L-6-9L-13-2L-1-4V0H1V-4L13-2L6-9L11-7L4-20L9-18L2-29L5-28Z',c),h/42)}
function birds(x,y,c){return G(x,y,l('M0 2q4 0 6 3q1-4 6-5 M17-3q3 0 4 2q1-3 5-4 M-11-4q3-1 4 1q1-3 4-3',c,1.2))}
function lighthouse(x,y,k,n){let a=n?'#869cc2':'#fff9df',b=n?'#af4658':'#e85437',d=n?'#172640':'#3d4557';return G(x,y,p('M-6 0L-3-29H3L6 0Z',a)+p('M-5-7L-4-14H4L5-7ZM-4-19L-3-25H3L4-19Z',b)+p('M1-28L3-29L6 0H2Z','#29375436')+box(-5,-30,10,2,d)+box(-3,-36,6,6,d)+box(-2,-35,4,4,'#ffe38b')+p('M-6-36L0-41L6-36Z',b)+l('M0-41V-44M-6-30V-32H6V-30',d,.8)+box(-1,-5,2,5,d),k)}
function dome(x,y,z,n){const a=n?'#b9adf5':'#fffaff',b=n?'#645694':'#b8a5e9',c=n?'#26264b':'#635995';return G(x,y,box(-16,-17,32,17,b)+box(-15,-16,23,16,a)+p('M-16-18a16 16 0 0 1 32 0Z',a)+p('M0-34Q12-28 8-18H16Q16-31 0-34',b)+l('M-17-17H17M-12-10H6',c,2.2)+l('M-8-32L-12-18',c,3.2)+G(-10,-24,`<g transform="rotate(-53)">${box(-2,-15,4,17,c)}${box(-3,-17,6,4,c)}</g>`)+times(4,i=>box(-12+i*5,-9,3,3,n?'#ffd998':b)),z)}
function blossom(x,y,size,n,seed=24){const r=rng(seed);return G(x,y,times(42,i=>{const t=r()*6.283,d=Math.sqrt(r());return dot(Math.cos(t)*d*29,Math.sin(t)*d*13,2+r()*6,(n?['#7e3e67','#a34c74','#cf6c92','#ffafbf']:['#e7869c','#ffadbc','#ffc9d3','#ffe2e3'])[Math.max(0,Math.min(3,Math.floor(2-r()*1.5-Math.sin(t)*1.7)))]);}),size)}
function pantograph(x,y,c,k=1){return G(x,y,l('M-8 0H8M0 0L-9-6L0-12L9-6ZM-7-12H7',c,1.3),k)}
// Original silhouettes at the same 480 × 124 logical size as the theme header.
function rolling(i,n){const frame=n?'#101933':'#253955',glass=n?'#182547':'#25445c',lite=n?'#ffd48a':'#a9d9e9',body=n?'#b8cce6':'#fffdf4';
 function windows(x,y,count,step,w,h,round=1,trim=glass){return times(count,j=>G(x+j*step,y,box(0,0,w,h,trim,round)+box(1,1,w-2,h-2,n&&j%4===1?'#ffab64':lite,round*.6)+p(`M1 1h${w*.55}l${-w*.35} ${h-2}H1Z`,'#ffffff43')+(w>9?box(w*.48,1,.8,h-2,trim):'')+(n&&j%3===0?dot(w*.35,h-3,1.6,'#864d46')+box(w*.35-2,h-2,4,1.8,'#864d46',.5):'')))}
 const wheel=(x,y)=>dot(x,y,3.2,frame)+dot(x,y,1.4,'#70808d');
 if(i===0)return G(-47,58,times(4,j=>{const x=97*j,c=j===3;return G(x,0,box(0,20,96,5,frame,1)+box(7,24,76,4,frame,2)+box(10,-2,32,4,'#758da4',2)+p(c?'M0 24V4Q0 0 4 0H76Q81 0 84 5L94 18Q96 24 89 24Z':'M0 24V4Q0 0 4 0H91Q95 0 95 4V24Z',body)+box(0,16,94,4,n?'#528af4':'#1453c4')+box(0,21,92,1.3,'#fa783c')+windows(19,4,2,13,11,10)+windows(63,4,c?1:2,13,11,10)+[4,48].map(a=>box(a,3,13,20,'#7f98ab',1)+box(a+.8,3.6,11.4,19,body)+windows(a+1.2,5,2,5.5,5,9,.6)+box(a+1,16,11,4,'#2560c2')+box(a+6.1,4,.7,19,frame)).join('')+(c?p('M76 3H82L92 16H77Z',glass)+p('M79 4H82L88 12H85Z','#6596b9')+box(82,17,12,4,frame,2)+box(88,18,5,2,'#fff8be',1):box(95,5,2,18,frame))+(j%2===0?l('M44 0L52-6H59',frame,1.4):''))}));
 if(i===1)return G(111,53,times(2,j=>G(j*102,0,box(7,26,87,5,frame,1)+wheel(17,31)+wheel(24,31)+wheel(77,31)+wheel(84,31)+box(4,0,92,31,n?'#c1bca3':'#fff0c6',3)+p('M4 15H96V26Q96 31 91 31H9Q4 31 4 26Z',n?'#12604f':'#09614b')+box(3,18,94,1.4,'#edbb5b')+box(3,27,94,1,'#daa954')+box(0,-1,100,5,frame,2.4)+box(5,-2,90,2,'#799489',1)+box(23,-5,25,4,frame,1)+windows(7,5,1,12,8,10)+windows(31,5,4,12,10,10)+windows(84,5,1,12,9,10)+box(17,4,11,25,'#174937',1)+box(18,5,9,23,'#227361')+windows(19,6,1,8,7,10)+box(19,19,7,1,'#e7b761')+dot(53,23,3.4,'#e7bd72')+p('M50 24L53 20L56 24Z','#266656')+(j?dot(95,22,2.8,frame)+dot(95,22,1.9,'#fff5b7')+box(95,29,5,2,frame):box(96,8,10,19,frame))+pantograph(68,-2,frame,.92))));
 if(i===2)return G(-23,60,box(0,19,341,6,frame,2)+p('M0 0H276C298 0 305 7 325 13L361 20Q365 24 353 24H0Z',body)+p('M0 3H264Q278 3 287 10H0Z',glass)+times(15,j=>box(j*18+2,4,15,5.7,n?'#ffc16f':'#84b5c9',1.2))+p('M279 2Q294 1 317 12L299 11Q288 4 279 2Z',glass)+p('M0 14H248Q275 14 304 18L360 21Q362 23 354 24H0Z','#e76222')+p('M0 20H197L285 23H0Z','#ab3618')+p('M0 11H250L292 15L246 12H0Z','#fdb548')+times(3,j=>G(50+j*95,0,box(0,1,11,21,'#83949b',1)+box(1,1,9,20,body)+box(2,4,7,8,glass,1)+box(1,14,9,5,'#ef7127')+box(15,0,1.6,24,frame)))+p('M311 15L334 17.3L320 17Z',frame)+box(322,16,10,1.4,'#fff4bd',.7));
 if(i===3)return G(73,41,times(2,j=>G(j*126,0,box(13,-11,19,14,frame,2)+box(94,-11,19,14,frame,2)+box(7,-6,112,6,'#695ba2',3)+p('M4 0H111Q122 0 126 17Q126 32 108 32H18Q2 32 0 17Q0 0 4 0Z',n?'#9a9adb':'#e5e6fb')+p('M4 3H111Q121 3 125 17L119 22H3L0 14Q0 3 4 3Z','#272956')+windows(8,5,5,18,16,14,3,'#20264a')+p('M101 5H112Q119 5 123 17H100Z',n?'#5177b3':'#76cce4')+p('M105 5H112L105 17H99Z','#ffffff4a')+p('M2 21H91Q112 21 126 16Q122 28 108 30H14Q6 29 2 21Z','#6950b6')+l('M11 27H95Q112 27 121 21','#7ffaff',1.9)+box(14,31,90,1.6,frame,1)+box(114,21,7,1.7,'#ffefb8',1)+(j===0?box(123,8,5,15,frame):''))));
 return G(170,51,box(8,30,108,6,frame,2)+wheel(23,36)+wheel(30,36)+wheel(94,36)+wheel(101,36)+box(3,0,119,34,'#fff1d0',4)+p('M3 17H122V30Q122 34 114 34H11Q3 34 3 30Z',n?'#a22d50':'#b3284e')+box(3,21,119,1.5,'#ffd297')+box(0,-1,125,5,frame,2)+box(5,-3,115,3,'#784252',2)+box(25,-6,28,4,frame,1)+pantograph(73,-4,frame,1.07)+windows(5,5,1,8,8,11,2)+windows(29,5,6,11.5,10,11,2)+windows(112,5,1,8,8,11,2)+[15,99].map(a=>box(a,4,12,29,'#752e40',1)+box(a+1,5,10,27,'#af3c56')+windows(a+1.5,6,2,5,4.4,11,1)+box(a+1,22,10,1,'#ffdb9e')).join('')+dot(63,26.5,3.6,'#ffefb6')+dot(63,26.5,2,'#d44f6c')+dot(121,24,3,frame)+dot(121,24,2,'#fff5b4')+box(118,32,8,2,frame));
}
function landscape(i,n,uid='a'){
 const r=rng(1103+i*31),[sky,haze,far,mid,land,edge,bottom]=[
  n?['#081435','#534f8f','#403e79','#2c3a6c','#172949','#0a1731','#265887']:['#6ab9f6','#fff4d2','#bbd5e9','#89b3d2','#557ea9','#1f3f64','#e9f8fa'],
  n?['#081f32','#5c9997','#377274','#21585c','#0d3c43','#09262e','#0e4243']:['#a6d5cb','#fff4c5','#8bbcb0','#528e82','#25665c','#113e3b','#90c2a3'],
  n?['#201c4d','#f59364','#81506a','#503968','#233659','#121e38','#165278']:['#58c4df','#ffdec0','#afbcc3','#659fa7','#226476','#163b51','#0a8fa4'],
  n?['#13143f','#b060a0','#6a469f','#403676','#292451','#121837','#5867a2']:['#8586e9','#ffddcf','#c2a4e0','#957dc6','#6355a7','#302e67','#957fcc'],
  n?['#202347','#d48291','#904965','#653955','#3d2d4b','#231f35','#594669']:['#a5d9ee','#ffecd7','#d3b8bd','#a78188','#885568','#4d3747','#75b6b4']
 ][i];
 const light=n?'#ffda92':'#fcfaf0',cloud=n?'#ecbbcd':'#fffef6',sun=n?'#ffefbd':['#ff9653','#ffce76','#ff9b46','#fff0d5','#fff9d8'][i];
 const [sx,sy,sr]=[[363,34,20],[337,30,18],[365,48,24],[369,53,24],[326,34,21]][i];
 let s=`<defs>${fade(uid+'s',sky,haze)}${fade(uid+'w',i===2?(n?'#9d647f':'#8de1dc'):haze,bottom)}<radialGradient id="${uid}g"><stop stop-color="${sun}" stop-opacity=".65"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient><mask id="${uid}m">${box(0,0,480,124,'white')}${dot(sx-7,sy-6,sr-.6,'black')}</mask></defs>`;
 s+=box(0,0,480,89,`url(#${uid}s)`);
 if(n||i===3)s+=times(i===3?100:59,j=>{const x=r()*480,y=2+r()*57,k=r();return G(x,y,j%13===0?p('M0-2.6L.5-.5L2 0L.5.5L0 2.6L-.5.5L-2 0L-.5-.5Z','#fffdec'):dot(0,0,.25+k*.55,'#fffdec'),1,.25+k*.73)});
 s+=dot(sx,sy,sr*2.65,`url(#${uid}g)`)+(n&&i!==2?`<g mask="url(#${uid}m)">${dot(sx,sy,sr,sun)}</g>`:dot(sx,sy,sr,sun));
 const wisp=(x,y,z=1)=>G(x,y,p('M0 0Q13-2 23-2Q26-6 34-4Q45-14 61-5Q72-6 76-3L105 0Z',cloud)+p('M-9 4L43 2L63 4Z',cloud),z,n?.14:.68);
 s+=wisp(19,24,.82)+wisp(103,37,.66)+wisp(215,18,.6)+wisp(329,47,.72)+wisp(393,23,1.1);
 function ridge(y,amp,color,step,offset=0){let d=`M-2 126V${y}`;for(let x=0;x<515;x+=step)d+=`L${x} ${y+Math.sin(x*.045+offset)*amp*.45+(r()-.55)*amp}`;return p(d+'V130Z',color)}
 function wires(xs,h,low){return xs.map(x=>l(`M${x} ${low}V${h-7}m0 7h21m-21 12 12-12`,edge,1.6)+box(x-1.5,h-8,3,4,edge)).join('')+l(`M0 ${h+7}H480M-90 ${h}q70 12 140 0t140 0t140 0t140 0`,edge,.65)}
 function water(y){return box(0,y,480,126-y,`url(#${uid}w)`)+times(113,j=>{const x=r()*484,h=y+r()*(125-y);return G(x,h,box(0,0,r()*17+.8,.35+r()*.95,Math.abs(x-sx)<22||j%5===0?light:j%3===0?edge:cloud,.5),1,.17+r()*.55)})+times(26,j=>box(sx-14+r()*27,y+1+r()*(122-y),r()*12+1,.75,light,.4))}
 if(i===0){
  s+=ridge(59,16,far,18)+times(37,j=>{let x=j*14-5,y=41+r()*26;return box(x,y,13+r()*8,59,mid)+box(x+2,y-3,6,4,mid)});
  s+=G(145,7,l('M0 0V23',edge,1)+p('M-1 9H1L4 33L11 65H-11L-3 33Z',land)+p('M-9 23H9L7 29H-7ZM-6 31H6L5 34H-5Z',edge)+box(-8,24,16,2,light)+dot(0,0,1.6,'#ff7655'));
  for(const [x,y,w] of [[-4,31,25],[28,46,17],[48,35,29],[80,51,19],[101,26,19],[159,45,30],[197,36,21],[213,52,23],[257,32,17],[275,43,27],[305,50,17],[385,48,22],[404,29,21],[426,21,18],[453,38,32]]){
   s+=box(x,y,w,70,land)+box(x+w-6,y,6,70,edge)+box(x+4,y-3,w-10,4,land)+times(9,k=>box(x+2,y+3+k*4,w-10,1.5,n&&r()>.67?light:mid));
  }
  if(!n)s+=birds(307,22,edge);
  s+=wires([49,189,329,469],45,86)+box(0,83,480,45,mid)+times(7,j=>G(j*82-17,95,p('M0 0H68L54 14V31H43V15H25V31H14V14Z',land)+box(24,12,20,21,edge)))+box(0,86,480,13,edge)+box(0,88,480,3,land)+box(0,94,480,1,light)+times(21,j=>box(j*24,90,1.3,6,edge))+rolling(i,n);
  for(const x of [359,448])s+=box(x,66,2,20,edge)+box(x-3,55,8,16,edge,3)+dot(x+1,59.5,2,x===359?'#5bffd1':'#ff825b')+dot(x+1,66,2,land);
  s+=times(75,j=>dot(j*7,119+4*Math.sin(j*.34)-Math.max(0,15-Math.min(j,70-j)*2),5+r()*7,n?'#11263b':'#347e80'))+times(65,j=>dot(j*8,125+6*Math.sin(j*.33)-Math.max(0,14-Math.min(j,59-j)*1.8),7+r()*6,n?'#09152d':'#195567'));
 }
 if(i===1){
  s+=p('M0 59L50 29L74 43L117 20L142 42L158 36L165 40L196 25L249 57L288 37L317 53L365 42L402 12L433 36L455 27L480 42V124H0Z',far);
  s+=p('M86 37L117 20L139 40L116 29L110 33L107 30ZM161 50L196 25L218 38L196 33L190 39L186 36ZM370 38L402 12L430 34L405 22L397 27L393 24Z',n?'#75a3a8':'#fff8dc');
  s+=ridge(61,21,mid,16,1)+times(72,j=>pine(j*7,62+5*Math.sin(j*.25),6+r()*12,mid))+G(0,0,p('M0 48Q100 80 240 57T480 44V111H0Z',haze),1,.42);
  s+=ridge(86,21,land,20,2)+times(62,j=>pine(j*8-3,92,13+r()*16+Math.abs(j-30)*.95,land));
  s+=wisp(290,68,1.25)+wisp(7,76,1)+times(71,j=>pine(j*7,126,13+r()*24,mid));
  s+=l('M0 40H480M-15 35Q80 43 175 35T365 35T555 35',edge,.65)+[65,380].map(x=>l(`M${x} 86V30m-6 6h21m-6 4-9 9`,edge,1.5)).join('');
  s+=times(7,j=>G(j*73-9,91,p('M0 36V0H74V36H66C66-2 8-2 8 36Z',edge)+p('M0 36V0H74V36H70C70-6 4-6 4 36Z',n?'#426265':'#928574')+l('M2 34C2-9 72-9 72 34',n?'#678181':'#ddc9a2',2)+times(6,k=>box(k*13,3,7,.75,edge))))+box(0,87,480,6,edge)+box(0,89,480,2,n?'#4b7b7c':'#d5bc92')+rolling(i,n);
  if(!n)s+=birds(242,29,edge);
  s+=times(13,j=>pine(j*8-8,133,39+r()*70-j*2,edge))+times(12,j=>pine(393+j*9,131,35+r()*45+j*3,edge));
  if(n)s+=times(29,j=>dot(r()*480,75+r()*48,.5+r()*.7,'#fff698'));
 }
 if(i===2){
  s+=p('M0 34L24 41L43 39L57 48L89 52L151 75H0ZM236 75L303 61L325 65L360 70L422 58L455 53L480 55V83H236Z',far);
  s+=water(72)+p('M378 82L391 76L401 76L407 70L433 66L444 63L480 62V85L452 81L424 83Z',land)+p('M401 79L411 73L439 71L480 67V82L422 84Z',edge);
  if(n)s+=p('M422 29L281 38V18Z','#ffdf8738');
  s+=lighthouse(422,70,1.22,n)+box(431,59,13,9,n?'#646183':'#fff2db')+p('M429 60L437 54L447 60Z','#d24e35')+box(435,61,3,4,light)+birds(305,28,edge)+birds(52,21,edge);
  for(const [x,y,k] of [[372,88,1],[451,104,.82],[400,99,.5]])s+=G(x,y,p('M-7 0H8L5 3H-4Z',edge)+p('M0-14V-1H-6ZM2-10L7-1H2Z',n?land:'#fffae4'),k);
  s+=times(5,j=>G(-19+j*82,89,p('M0 0H34L25 10V38H9V10Z',land)+box(10,7,5,29,mid)+box(4,0,29,4,edge)))+box(0,85,354,6,edge)+box(0,86,354,1.5,mid)+rolling(i,n);
  s+=p('M0 86L50 86L61 94L90 98L117 108L135 109L169 124H0ZM260 124L286 110L303 110L319 96L333 93L340 82H352L356 87L375 102L398 115L426 124Z',land)+p('M0 98L45 97L78 112L120 118L126 124H0ZM294 124L328 106L343 106L354 97L372 108L382 121L408 124Z',edge);
  s+=times(32,j=>dot(j*3,95+j*.81+r()*4,5+r()*7,n?'#163344':'#297765'))+times(30,j=>dot(r()*92,103+r()*22,1+r()*1.8,j%2?'#ff9856':'#ffe294'));
 }
 if(i===3){
  s+=ridge(76,20,far,20)+ridge(90,16,mid,12,3)+p('M255 114Q324 97 373 96L418 78L463 86L480 75V129H255Z',land)+dome(415,82,1.13,n)+dome(455,85,.61,n)+p('M230 124L305 114L381 96L403 82L428 82L444 87L480 81V124Z',land);
  s+=times(40,j=>{const y=88+18*r();return box(j*13,y,12,37,land)+times(3,k=>box(j*13+2,y+2+3*k,5,1.1,r()>.5?light:mid))});
  s+=ridge(117,10,edge,14)+times(32,j=>box(j*15,115+r()*8,r()*6+1,1.1,j%2?'#77e6e1':light));
  if(n)s+=l('M182 2L146 19M249 7L232 15M295 46L270 59','#ffe8df',.85)+dot(146,19,1.4,light)+dot(270,59,1.1,light);
  for(const x of [34,344])s+=G(x,0,p('M-18 30H20L6 47L10 129H-10L-6 47Z',edge)+p('M-6 48L-2 46V124H-8Z',mid)+box(-13,34,26,3,land));
  s+=box(0,24,480,10,edge)+box(0,25,480,4,land)+box(0,31,480,1,'#92ddec')+times(20,j=>box(5+25*j,25,1,6,edge))+l('M0 17H480',edge,.9)+times(25,j=>box(j*20,16,1,8,edge))+rolling(i,n);
  s+=G(0,0,p('M0 101Q112 87 218 109T480 99V126H0Z',mid),1,.38)+times(25,j=>dot(j*21,123+Math.sin(j*.42)*3,3+r()*4,edge));
 }
 if(i===4){
  s+=ridge(56,14,far,20)+ridge(70,11,mid,18)+water(79);
  s+=times(17,j=>{const y=54+r()*17;return G(j*31-13,y,box(0,0,30,84-y,n?'#593449':'#e9c2a6')+p('M-5 1L1-6H30L35 1Z',edge)+box(2,4,26,3,land)+times(4,k=>box(3+6*k,8,4,7,n&&r()>.31?light:mid))+box(0,15,30,2,edge))});
  s+=G(365,18,l('M0-6V20',edge,1.2)+times(3,j=>G(0,11+13*j,box(-9,0,18,12,land)+box(-6,1,12,6,light)+p('M-19 0Q-10-1 0-9Q10-1 19 0L14 3H-14Z',edge)+box(-5,1,1,6,edge)+box(3,1,1,6,edge),.8+j*.23)));
  s+=wires([83,319],27,89)+l('M0 31Q90 36 173 31T352 31T520 31',edge,.6)+times(16,j=>G(j*32-5,90,box(0,-10,2,12,edge)+box(-1,-11,4,2,light)))+box(0,82,480,1.3,edge);
  s+=times(5,j=>G(j*112-29,91,p('M0 31V0H113V31H101Q56-11 11 31Z',edge)+l('M7 29Q56-15 106 29',n?'#f28b7f':'#c7494b',3.5)))+box(0,89,480,5,edge)+box(0,91,480,1.6,'#cd4752')+rolling(i,n);
  s+=times(7,j=>G(40+j*70,103,times(8,k=>box(-5+r()*10,r()*21,3+r()*7,.8,n?'#ffd084':'#ffe4ce'))));
  for(const x of [131,332])s+=box(x,59,2,29,edge)+box(x-3,54,8,10,n?'#ffaf66':'#d9485d',3)+box(x-3,53,8,2,edge)+box(x-3,63,8,2,edge);
  s+=l('M5 132Q28 91 16 42L58 23M16 71L66 42M483 123Q439 83 456 32M449 73L411 48M450 60L481 28',edge,8)+l('M28 64L52 19M19 60L0 22M39 53L91 61M458 47L421 20M438 66L387 46',edge,3.5);
  for(const [x,y,k] of [[11,9,1.8],[47,19,1.26],[84,23,1],[12,40,1.36],[63,50,.94],[94,57,.86],[9,75,1.2],[470,15,1.73],[425,23,1],[465,45,1.2],[410,43,.88],[459,78,1.12],[393,49,.61]])s+=blossom(x,y,k,n,x+y);
  s+=times(49,j=>G(r()*480,r()*116,p('M0 0Q1-3 4-2Q3 1 0 0',n?'#ffc2ce':'#ff92ab'),.5+r()*.64));
 }
 return svg(480,124,s,routes[i].name+' · '+(n?'夜景':'日景')+' · '+routes[i].train);
}
function platform(i,n){
 const a=routes[i].tones[n],c=routes[i].tones[2],ink=n?'#98accd':'#29425c',bg=n?'#182c46':'#ffffff',gold=n?'#ffe098':'#ffb054',roof=n?'#85a2c6':'#536679',shade=n?'#395171':'#b6cada';
 let s=dot(80,76,64,a+'22')+dot(113,44,16,gold)+(n?dot(107,39,14,mix(bg,a,.12)):'');
 if(n)s+=times(9,j=>dot(45+j*9,26+(j*17)%28,1,'#ffe8b5'));
 if(i===0)s+=times(6,j=>box(28+j*18,67+j*13%17,14,32,shade))+box(25,93,108,19,shade);
 if(i===1)s+=p('M18 93L52 42L74 73L102 56L140 98V114H21Z',a+'47')+pine(115,113,54,ink)+pine(136,115,37,a)+pine(16,115,29,shade);
 if(i===2)s+=box(18,92,124,23,c+'77')+l('M22 99H64M91 107H121M108 97H134',bg,2)+lighthouse(124,94,.98,n)+birds(116,37,ink);
 if(i===3)s+=dome(117,111,1.08,n)+l('M22 40L46 30L74 35L80 21',a,1)+dot(22,40,2,a)+dot(46,30,2,a)+dot(74,35,2,a)+dot(80,21,2,a);
 if(i===4)s+=l('M122 115L126 67L106 57M124 88L138 63',ink,4)+blossom(122,57,.86,n)+blossom(99,49,.62,n)+blossom(137,70,.51,n);
 s+=box(14,115,132,4,ink,2)+box(23,120,114,4,gold)+times(12,j=>box(25+j*9.5,120,2.5,4,bg))+l('M26 128H136M44 134H78M87 134H112',ink,1.6);
 if(i===3)s+=p('M18 115V82Q18 45 56 45Q95 45 95 82V115Z',a+'33')+l('M18 114V82Q18 45 56 45Q95 45 95 82V114',a,5)+l('M23 98H90',ink,2);
 else{
  s+=box(26,53,5,62,ink)+box(89,53,5,62,ink);
  if(i===0)s+=p('M13 53L28 43H98L108 53Z',a)+l('M38 45L29 51M62 45L53 51M86 45L77 51',bg,2);
  if(i===1)s+=p('M13 54L60 30L106 54Z',c)+p('M31 54H89V113H31Z',n?'#695442':'#d7ad7a')+times(8,j=>box(31,57+j*7,58,1,'#75523f77'))+l('M11 54L60 29L108 54',a,6)+dot(60,43,4,ink);
  if(i===2)s+=p('M15 40Q47 60 102 33L101 54H15Z',a)+l('M14 37Q47 57 102 30',ink,2.5)+box(13,49,91,4,bg)+times(6,j=>box(14+j*15,49,8,4,a));
  if(i===4)s+=p('M10 51Q25 54 36 42H83Q95 54 110 51L102 57H18Z',a)+box(34,40,51,4,ink,2)+box(94,58,10,15,'#ef765b',4)+box(95,58,8,2,ink);
  s+=box(15,53,89,4,ink,1);
 }
 s+=l('M42 56V66M78 56V66',ink,1.5)+box(35,64,50,17,ink,2.3)+dot(45,72.5,5.6,bg)+dot(45,72.5,2.8,a)+l('M56 72.5H76M72 69L76 72.5L72 76',bg,1.7)+box(39,88,40,8,roof,2)+box(36,98,46,5,a,2)+l('M43 104V114M75 104V114',ink,3);
 if(i===0)s+=l('M119 73V114',ink,3)+dot(119,71,12,ink)+dot(119,71,9.6,bg)+l('M119 64V71L124 74',a,2);
 if(i===4)s+=times(9,j=>dot(15+j*15,110+(j*5)%7,1.7,'#ff9fbb'));
 return svg(160,160,s,routes[i].stop+(n?' · 夜景':' · 日景'));
}
function mix(a,b,t){return '#'+[1,3,5].map(k=>Math.round(parseInt(a.slice(k,k+2),16)*(1-t)+parseInt(b.slice(k,k+2),16)*t).toString(16).padStart(2,'0')).join('')}

if (typeof document === 'undefined') globalThis.nextStationArt = {routes, landscape, platform, mix};
