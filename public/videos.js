/* Videos: el Doctor Meow (gatito) o el Dogtor (perrito) explican la semana, con voz. Los guiones están en gatito/s<semana>.txt */
(()=>{
const WEEKS=[1,2,3,4,5,6,7,8];// semanas que ya tienen guion
const $=(s,r=document)=>r.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lsGet=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const seen=()=>{try{return JSON.parse(lsGet('conarem-gatito','{}'))}catch(e){return {}}};

/* ---------- Guion ---------- */
function parse(txt){const out=[];let c,s;for(let l of txt.split('\n')){l=l.trim();if(!l||l.startsWith('//'))continue;
  if(l.startsWith('# ')){const[e,t]=l.slice(2).split(' | ');c={e,t,sc:[]};out.push(c)}
  else if(l.startsWith('== ')){const k=l.indexOf(' | ');s={t:l.slice(3,k),d:JSON.parse(l.slice(k+3)),l:[]};c.sc.push(s)}
  else{const[say,note,ex]=l.split(' ~ ');s.l.push({say,note,ex})}}
  return out}

/* ---------- Dibujos ---------- */
const g=(t,c,w,a)=>a*Math.exp(-((t-c)**2)/(2*w*w)),sm=(t,a,b)=>{const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)};
const seedN=i=>{const x=Math.sin(i*127.1)*43758.5453;return x-Math.floor(x)};
function ecgFn(k){
  const P=(t,r,pr=160,a=.15,w=20)=>g(t,r-pr,w,a);
  const Q=(t,r,o={})=>{const w=o.w||1;return g(t,r-20*w,6*w,-.1)+g(t,r,9*w,o.R??1)+g(t,r+22*w,7*w,-(o.S??.25))};
  const T=(t,r,a=.28,c=250,w=38)=>g(t,r+c,w,a);
  const every=(f,rr,s=300)=>t=>{let y=0;for(let r=s-rr;r<3200;r+=rr)y+=f(t,r);return y};
  const at=(rs,f)=>t=>rs.reduce((y,r)=>y+f(t,r),0);
  switch(k){
  case 'wpw':return every((t,r)=>P(t,r,115)+g(t,r-34,17,.36)+g(t,r,15,.95)+g(t,r+32,9,-.2)+T(t,r,-.16,260),800);
  case 'stup':return every((t,r)=>P(t,r)+Q(t,r,{S:0})+.42*sm(t,r+8,r+34)*(1-sm(t,r+240,r+350))+T(t,r,.16,215,45),800);
  case 'hik':return every((t,r)=>P(t,r,175,.05,24)+Q(t,r,{w:1.5,R:.8})+T(t,r,.95,235,21),800);
  case 'lok':return every((t,r)=>P(t,r)+Q(t,r)-.07*sm(t,r+30,r+60)*(1-sm(t,r+180,r+230))+T(t,r,.09,240,34)+g(t,r+390,32,.27),900);
  case 'osb':return every((t,r)=>P(t,r)+Q(t,r,{S:0})+g(t,r+46,14,.48)+T(t,r,.2,360,48),1200);
  case 'brad':return every((t,r)=>P(t,r)+Q(t,r)+T(t,r),1550,400);
  case 'b1':return every((t,r)=>P(t,r,300)+Q(t,r)+T(t,r),950,420);
  case 'm1':return t=>[[180,340],[880,1130],[1580,1920],[2280,0]].reduce((y,[p,r])=>y+g(t,p,20,.17)+(r?Q(t,r)+T(t,r,.24,220,32):0),0);
  case 'm2':return t=>[[180,360],[880,1060],[1580,0],[2280,2460]].reduce((y,[p,r])=>y+g(t,p,20,.17)+(r?Q(t,r,{w:1.3})+T(t,r,.24):0),0);
  case 'b3':return t=>{let y=0;for(let p=90;p<2700;p+=430)y+=g(t,p,19,.17);for(const r of[420,1640])y+=Q(t,r,{w:1.9,R:.85})+T(t,r,-.22,290,45);return y};
  case 'tsv':return every((t,r)=>Q(t,r)+T(t,r,.2,165,28),335,150);
  case 'fa':return t=>at([180,640,980,1620,1960,2560],(t,r)=>Q(t,r)+T(t,r,.16,220))(t)+.035*Math.sin(t/11)+.03*Math.sin(t/7.3+1)+.02*Math.sin(t/17+2);
  case 'tv':return every((t,r)=>g(t,r,48,1.05)+g(t,r+150,52,-.62),360,120);
  case 'fv':return t=>.38*Math.sin(t/31)*Math.sin(t/210+1)+.28*Math.sin(t/23+Math.sin(t/160)*2)+.16*Math.sin(t/47+2);
  case 'tdp':return t=>(.12+.85*Math.abs(Math.sin(t/390)))*Math.sin(t/34)*(Math.sin(t/390)>=0?1:.92);
  case 'brug':return every((t,r)=>P(t,r)+g(t,r-6,9,.35)+.58*sm(t,r+4,r+30)*(1-sm(t,r+40,r+210))+T(t,r,-.26,255,36),850);
  case 'peri':return every((t,r)=>P(t,r)-.09*sm(t,r-125,r-105)*(1-sm(t,r-32,r-22))+Q(t,r,{S:.02,R:.85})+(.2+.00000650*Math.max(0,t-r-60)**2)*sm(t,r+14,r+34)*(1-sm(t,r+215,r+330))+T(t,r,.1,235,36),820);
  case 'hica':return every((t,r)=>P(t,r)+Q(t,r)+T(t,r,.28,135,30),800);
  case 'loca':return every((t,r)=>P(t,r)+Q(t,r)+T(t,r,.28,440,36),1000);
  default:return every((t,r)=>P(t,r)+Q(t,r)+T(t,r),800)}}
const EL={// etiquetas: [texto, ms, mV, color]
  hica:[['QT corto',1180,-.5]],loca:[['QT largo',1500,-.45]],
  normal:[['P',940,.38],['QRS',1115,1.16],['J',1190,-.42],['T',1352,.5]],wpw:[['PR corto',960,-.45],['onda delta',850,.55],['QRS ancho',1100,1.2]],
  stup:[['ST elevado',1330,.95]],hik:[['T picuda',1335,1.2]],lok:[['T',1440,-.3],['onda U',1590,.55]],osb:[['onda de Osborn',1900,.85]],brad:[['pausa larga',1190,.4]],
  b1:[['PR largo',1215,-.5]],m1:[['PR',260,-.5],['más largo',1005,-.5],['más largo',1750,-.5],['¡falla!',2280,.5]],m2:[['PR igual',270,-.5],['PR igual',970,-.5],['¡falla!',1580,.5]],
  b3:[['P',90,.42],['P',950,.42],['QRS por su lado',1640,1.1]],tsv:[['rápida, regular y angosta',1200,1.3]],fa:[['sin onda P',1300,.42],['RR irregular',2000,1.25]],tv:[['QRS ancho',1200,1.3]],
  fv:[['caos: sin QRS',1200,1.15]],tdp:[['gira sobre su eje',1200,1.25]],brug:[['ST arqueado',1230,.95],['T negativa',1500,-.5]],peri:[['ST cóncavo',1370,.75],['PR baja',985,-.36]]};
let uid=0;
function ecg(k){const f=ecgFn(k),id='gc'+(++uid),Y=v=>150-v*92;let d='';for(let x=0;x<=420;x+=.5)d+=(x?'L':'M')+x+' '+Y(f(x*2600/420)).toFixed(1);
  const lab=(EL[k]||[]).map(([t,ms,v])=>{const w=t.length*7.1+14,x=Math.max(w/2+2,Math.min(418-w/2,ms*420/2600)),y=Y(v);return `<g><rect x="${x-w/2}" y="${y-12}" width="${w}" height="20" rx="10" fill="#1d2b4f"/><text x="${x}" y="${y+2.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">${t}</text></g>`}).join('');
  return `<svg viewBox="0 0 420 230" role="img" aria-label="Trazado de electrocardiograma"><defs><pattern id="p${id}" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#f3b6b2" stroke-width=".6"/></pattern><pattern id="q${id}" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M50 0H0V50" fill="none" stroke="#e98f89" stroke-width="1"/></pattern><clipPath id="${id}"><rect class="gt-sweep" x="0" y="0" width="420" height="230"/></clipPath></defs>
  <rect width="420" height="230" rx="10" fill="#fff6f4"/><rect width="420" height="230" rx="10" fill="url(#p${id})"/><rect width="420" height="230" rx="10" fill="url(#q${id})"/>
  <path d="${d}" clip-path="url(#${id})" fill="none" stroke="#1b1b22" stroke-width="2.4" stroke-linejoin="round"/>${lab}</svg>`}

function heart(o={}){const hi=o.hi||[],c=k=>o.dead===k?'#8d8791':hi.includes(k)?(k[0]==='r'?'#4f7fe0':'#f0463c'):(k[0]==='r'?'#a9c1ee':'#f5a9a2');
  const lv={n:'M218 112Q214 178 250 204Q284 176 280 112Z',dil:'M212 112Q196 182 246 212Q306 190 292 112Z',hip:'M234 114Q234 160 250 180Q265 160 264 114Z',tako:'M238 112Q238 138 220 158Q210 202 250 208Q288 200 278 158Q262 138 262 112Z'}[o.lv||'n'];
  const rv=o.rv==='hip'?'M126 112Q132 196 226 208Q200 166 206 112Z':'M138 112Q146 178 220 198Q200 160 206 112Z',big=o.at==='big';
  const v=o.valve,flow=(d,cl='#c21f2f')=>`<path class="gt-flow" d="${d}" fill="none" stroke="${cl}" stroke-width="5" stroke-linecap="round"/>`;
  const leaf=(x1,x2,y,mode)=>{const m=(x1+x2)/2;return mode==='est'?`<path d="M${x1} ${y}L${m-3} ${y+9}M${x2} ${y}L${m+3} ${y+9}" stroke="#5b3a12" stroke-width="7" stroke-linecap="round"/>`:mode==='ins'?`<path d="M${x1} ${y}L${m-9} ${y+3}M${x2} ${y}L${m+9} ${y+3}" stroke="#5b3a12" stroke-width="4" stroke-linecap="round"/>`:`<path d="M${x1} ${y}L${x1+8} ${y+16}M${x2} ${y}L${x2-8} ${y+16}" stroke="#7a4a3a" stroke-width="3.5" stroke-linecap="round"/>`};
  const tag=(t,x,y)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-weight="800" fill="#2a1520">${t}</text>`,
   call=(t,x,y)=>{const w=t.length*7+16;x=Math.min(x,418-w/2);return `<g><rect x="${x-w/2}" y="${y-14}" width="${w}" height="21" rx="10.5" fill="#1d2b4f"/><text x="${x}" y="${y+1}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">${t}</text></g>`};
  let ex='';
  if(v==='ea')ex=flow('M232 160Q222 130 214 98')+flow('M213 78L212 22','#e58b90')+call('no abre bien',330,96)+`<path d="M284 93L226 92" stroke="#1d2b4f" stroke-width="2"/>`;
  if(v==='ia')ex=flow('M210 24Q210 90 236 170')+call('vuelve al ventrículo',342,150)+`<path d="M268 147L238 146" stroke="#1d2b4f" stroke-width="2"/>`;
  if(v==='em')ex=flow('M256 78L255 106')+call('no abre bien',350,124)+`<path d="M304 121L266 118" stroke="#1d2b4f" stroke-width="2"/>`;
  if(v==='im')ex=flow('M252 178Q258 130 262 66')+call('vuelve a la aurícula',350,128)+`<path d="M282 125L264 120" stroke="#1d2b4f" stroke-width="2"/>`;
  if(o.clot)ex+=`<g class="gt-pulse"><circle cx="292" cy="82" r="9" fill="#5a0d14"/><circle cx="284" cy="88" r="6" fill="#7a141d"/></g>`+call('trombo',342,60)+`<path d="M318 62L300 76" stroke="#1d2b4f" stroke-width="2"/>`;
  if(o.node==='sa')ex+=`<circle class="gt-pulse" cx="150" cy="58" r="8" fill="#ffc93c" stroke="#7a5200" stroke-width="2"/>`+call('nódulo SA',78,44)+`<circle cx="212" cy="106" r="6" fill="#ffe39a" stroke="#7a5200" stroke-width="2"/>`+call('nódulo AV',338,122)+`<path d="M298 119L220 107" stroke="#1d2b4f" stroke-width="2"/><path d="M114 47L142 55" stroke="#1d2b4f" stroke-width="2"/>`;
  if(o.lv==='tako')ex+=call('punta dilatada',360,200)+call('base contraída',360,132);
  if(o.lv==='dil')ex+=call('VI dilatado',362,180);if(o.lv==='hip')ex+=call('pared gruesa',362,170);if(o.rv==='hip')ex+=call('VD agrandado',62,176);if(big)ex+=call('aurículas grandes',352,40);if(o.dead)ex+=call('necrosis',66,176);
  const per=o.fluid?`<path class="gt-pulse" d="M112 40Q150 6 210 14Q300 2 326 62Q342 160 252 226Q120 214 96 116Q92 66 112 40Z" fill="#8fd0ee" stroke="#2c7fa8" stroke-width="3"/>`:o.shell?`<path d="M116 42Q150 14 210 20Q296 10 318 66Q332 156 252 222Q126 208 104 116Q100 70 116 42Z" fill="#f2e6c4" stroke="#8a6f35" stroke-width="9" stroke-dasharray="22 5"/>`:'';
  if(o.fluid)ex+=call('líquido que aprieta',352,196);if(o.shell)ex+=call('cáscara rígida',362,196);
  return `<svg viewBox="0 0 420 230" role="img" aria-label="Esquema del corazón">${per}<g class="${o.fluid||o.shell?'':'gt-beat'}">
  <path d="M122 48Q150 24 206 30Q286 14 308 66Q326 156 250 ${o.lv==='dil'||o.lv==='tako'?224:216}Q136 208 116 116Q106 72 122 48Z" fill="#c9485b" stroke="#6d1526" stroke-width="3"/>
  <path d="M212 110L213 26" stroke="#6d1526" stroke-width="25" stroke-linecap="butt"/><path d="M212 112L213 20" stroke="#f5b3ad" stroke-width="18"/>
  <ellipse cx="${big?158:164}" cy="${big?72:76}" rx="${big?42:33}" ry="${big?34:26}" fill="${c('ra')}"/><ellipse cx="${big||v==='em'||v==='im'?266:260}" cy="${big?70:74}" rx="${big||v==='em'||v==='im'?41:32}" ry="${big?34:v==='em'||v==='im'?31:25}" fill="${c('la')}"/>
  <path d="${rv}" fill="${c('rv')}"/><path d="${lv}" fill="${c('lv')}"/>
  ${leaf(150,186,108)}${leaf(238,272,106,v==='em'?'est':v==='im'?'ins':'')}${v==='ea'?leaf(203,223,88,'est'):v==='ia'?leaf(203,223,88,'ins'):''}
  ${tag('AD',160,76)}${v||o.clot?tag('AI',248,62):tag('AI',262,76)}${tag('VD',172,150)}${v==='ia'||v==='ea'||v==='im'?tag('VI',266,158):tag('VI',250,154)}</g>${ex}</svg>`}

function art(o={}){const h=o.spasm?.62:(o.p||0),t=o.clot||0,cells=[...Array(9)].map((_,i)=>`<ellipse class="gt-cell" style="animation-delay:-${(i*.55).toFixed(2)}s;--y:${(seedN(i)*26-13).toFixed(0)}px" cx="0" cy="115" rx="8" ry="5.5" fill="#e0303a" stroke="#8d0f1b" stroke-width="1"/>`).join('');
  const top=o.spasm?`M0 50H120Q210 ${50+h*78} 300 50H420`:'M0 50H420',bot=o.spasm?`M0 180H120Q210 ${180-h*78} 300 180H420`:'M0 180H420',id='ga'+(++uid),end=t>=1?186:420;
  return `<svg viewBox="0 0 420 230" role="img" aria-label="Esquema de una arteria"><defs><clipPath id="${id}"><rect x="0" y="0" width="${end}" height="230"/></clipPath></defs>
  <path d="${top}V28H0Z" fill="#e8909a"/><path d="${bot}V202H0Z" fill="#e8909a"/><path d="${top}L420 180${o.spasm?'H300Q210 '+(180-h*78)+' 120 180H0Z':'H0Z'}" fill="${t>=1?'#fbe9ea':'#ffd9dc'}"/>
  <path d="${top}" fill="none" stroke="#8d2636" stroke-width="4"/><path d="${bot}" fill="none" stroke="#8d2636" stroke-width="4"/>
  ${o.p?`<path d="M110 50Q210 ${50+h*160} 310 50Z" fill="#f5cf62" stroke="#a87a12" stroke-width="2.5"/><path d="M130 180Q210 ${180-h*92} 290 180Z" fill="#f5cf62" stroke="#a87a12" stroke-width="2.5"/>`:''}
  <g clip-path="url(#${id})" class="${h>.3?'gt-narrow':''} ${t>=1?'gt-stop':''}">${cells}</g>
  ${t?`<g class="gt-pulse"><ellipse cx="212" cy="${t>=1?117:108}" rx="${t>=1?33:22}" ry="${t>=1?26:12}" fill="#5a0d14"/><ellipse cx="200" cy="${t>=1?112:106}" rx="12" ry="7" fill="#8a1c27"/></g>`:''}
  ${[o.p&&['placa',210,68],t&&['trombo',212,t>=1?122:112],o.spasm&&['espasmo',210,40],[o.label||'arteria coronaria',72,216]].filter(Boolean).map(([x,cx,y])=>{const w=x.length*7+16;return `<g><rect x="${cx-w/2<2?2:cx-w/2}" y="${y-14}" width="${w}" height="20" rx="10" fill="#1d2b4f"/><text x="${cx-w/2<2?2+w/2:cx}" y="${y+.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">${x}</text></g>`}).join('')}</svg>`}

function aorta(k){const P='M150 128V74Q150 28 192 28Q234 28 234 74V222',call=(t,x,y,x2,y2)=>{const w=t.length*7+16;x=Math.max(w/2+2,Math.min(x,418-w/2));return `<path d="M${x} ${y-4}L${x2} ${y2}" stroke="#1d2b4f" stroke-width="2"/><g><rect x="${x-w/2}" y="${y-14}" width="${w}" height="20" rx="10" fill="#1d2b4f"/><text x="${x}" y="${y+.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">${t}</text></g>`};
  return `<svg viewBox="0 -4 420 238" role="img" aria-label="Esquema de la aorta">
  <path d="M176 36L170 6M194 30V2M212 36L220 6" stroke="#b32436" stroke-width="13" stroke-linecap="round"/><path d="M176 36L170 6M194 30V2M212 36L220 6" stroke="#f0707a" stroke-width="8" stroke-linecap="round"/>
  <path d="M234 170L196 180M234 170L272 180" stroke="#b32436" stroke-width="10" stroke-linecap="round"/><path d="M234 170L196 180M234 170L272 180" stroke="#f0707a" stroke-width="6" stroke-linecap="round"/>
  <path d="${P}" fill="none" stroke="#b32436" stroke-width="34"/>
  ${k==='tor'?'<ellipse class="gt-pulse" cx="148" cy="82" rx="36" ry="40" fill="#f0707a" stroke="#b32436" stroke-width="5"/>':''}${k==='abd'?'<ellipse class="gt-pulse" cx="234" cy="204" rx="34" ry="22" fill="#f0707a" stroke="#b32436" stroke-width="5"/>':''}
  <path d="${P}" fill="none" stroke="#f0707a" stroke-width="25"/>
  ${k==='dis'?'<path d="M143 112V74Q143 20 192 20Q242 20 242 74V160" fill="none" stroke="#4a1020" stroke-width="9"/><path class="gt-flow" d="M143 112V74Q143 20 192 20Q242 20 242 74V160" fill="none" stroke="#ff9aa3" stroke-width="3"/><path d="M149 106L138 94M138 106L149 94" stroke="#fff" stroke-width="3"/>':''}
  ${k==='coa'?'<path d="M212 78Q227 84 212 92ZM256 78Q239 84 256 92Z" fill="#7d1524"/><path d="M213 70Q231 84 213 98L208 98V70ZM255 70Q237 84 255 98L260 98V70Z" fill="#7d1524"/>':''}
  <path class="gt-flow" d="M156 128V76Q156 36 192 36Q227 36 227 76V222" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>
  <path d="M112 134Q150 112 196 134Q214 190 160 214Q100 186 112 134Z" fill="#c9485b" stroke="#6d1526" stroke-width="3"/><text x="155" y="170" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">corazón</text>
  <text x="286" y="184" font-size="12.5" font-weight="700" fill="var(--ink)">arterias renales</text>
  ${k==='tor'?call('aneurisma ascendente',80,30,128,62):k==='abd'?call('aneurisma infrarrenal',344,212,268,204):k==='dis'?call('desgarro',62,82,136,100)+call('falsa luz',330,70,246,78):call('coartación',330,84,256,84)}</svg>`}

const cards=L=>`<div class="gt-cards n${L.length}">${L.map(([a,b],i)=>`<div class="gt-card" style="animation-delay:${i*.13}s"><b class="${/^[\x20-\u2083≤≥<>–·]+$/.test(a)?'':'emo'} ${a.length>9?'lg':''}">${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>`;
const scale=L=>`<div class="gt-scale">${L.map(([c,a,b],i)=>`<div class="${c}" style="animation-delay:${i*.15}s"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>`;
const steps=L=>`<ol class="gt-steps">${L.map((x,i)=>`<li style="animation-delay:${i*.18}s">${esc(x)}</li>`).join('')}</ol>`;
const pill=(t,x,y,x2,y2)=>{const w=t.length*7+16;x=Math.max(w/2+2,Math.min(x,418-w/2));return `${x2===undefined?'':`<path d="M${x} ${y-4}L${x2} ${y2}" stroke="#1d2b4f" stroke-width="2"/>`}<g><rect x="${x-w/2}" y="${y-14}" width="${w}" height="20" rx="10" fill="#1d2b4f"/><text x="${x}" y="${y+.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">${t}</text></g>`};
const svg=(b,l)=>`<svg viewBox="0 0 420 230" role="img" aria-label="${l}">${b}</svg>`;
// Bebé acostado boca arriba. k: rosa | acro (manos y pies azulados)
function baby(o={}){const s='#f7c6b4',b=o.k==='acro'?'#8fa6dc':s,k='#7a4334',st=`stroke="${k}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
  const limb=(d,w)=>`<path d="${d}" fill="none" stroke="${k}" stroke-width="${w+5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const end=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.82}" fill="${b}" ${st}/>`;
  return svg(`<ellipse cx="210" cy="198" rx="150" ry="16" fill="#cfe6f5"/><rect x="66" y="166" width="288" height="32" rx="16" fill="#e4f2fb" stroke="#8db9d6" stroke-width="2"/>
  <g class="gt-breath">${limb('M150 128Q130 122 124 108',17)}${end(123,103,11)}${limb('M192 122Q206 108 222 104',17)}${end(228,102,11)}${limb('M238 146Q270 122 288 142L286 160',21)}${limb('M236 158Q262 168 292 164',21)}${end(290,166,13)}${end(306,158,13)}
  <path d="M140 116Q190 98 236 122Q262 140 240 164Q190 180 146 164Q124 140 140 116Z" fill="${s}" ${st}/><path d="M212 116Q250 122 254 144Q250 166 214 170Q202 144 212 116Z" fill="#fff" ${st}/><path d="M204 142q3 3 0 6" fill="none" ${st}/>
  <circle cx="106" cy="142" r="36" fill="${s}" ${st}/><path d="M76 122Q84 104 104 106" fill="none" stroke="#6b4226" stroke-width="4" stroke-linecap="round"/><ellipse cx="104" cy="168" rx="7" ry="6" fill="${s}" ${st}/>
  <path d="M92 136q5 -5 10 0M114 136q5 -5 10 0" fill="none" ${st}/><path d="M100 150q8 7 16 0" fill="none" ${st}/><circle cx="90" cy="148" r="5" fill="#f08a8a" opacity=".5"/><circle cx="126" cy="148" r="5" fill="#f08a8a" opacity=".5"/></g>${(o.l||[]).map(x=>pill(...x)).join('')}`,'Recién nacido')}
// Cráneo: font | caput | cefalo | subgal
function skull(k){if(k==='font')return svg(`<path d="M210 14C120 14 92 84 98 140C104 196 160 220 210 220C260 220 316 196 322 140C328 84 300 14 210 14Z" fill="#f3e6d0" stroke="#7a5a34" stroke-width="3"/><path d="M210 16V60M210 100V176M204 80C160 84 124 92 104 100M216 80C260 84 296 92 316 100M210 184C180 194 150 206 140 208M210 184C240 194 270 206 280 208" fill="none" stroke="#7a5a34" stroke-width="3" stroke-dasharray="7 4"/>
  <path class="gt-pulse" d="M210 52L238 80L210 112L182 80Z" fill="#f0868c" stroke="#a83a44" stroke-width="3"/><path d="M210 172L221 188H199Z" fill="#f0868c" stroke="#a83a44" stroke-width="3"/>${pill('fontanela anterior',352,56,236,78)}${pill('fontanela posterior',70,186,200,184)}${pill('sutura sagital',352,140,212,136)}`,'Cráneo del recién nacido visto desde arriba');
  const bone='<path d="M60 168Q104 104 204 96M216 96Q316 104 360 168" fill="none" stroke="#7a5a34" stroke-width="17"/><path d="M60 168Q104 104 204 96M216 96Q316 104 360 168" fill="none" stroke="#f3e6d0" stroke-width="12"/>';
  const skin=d=>`<path d="${d}" fill="none" stroke="#c98a6d" stroke-width="13" stroke-linecap="round"/>`;
  const S={caput:[`<path class="gt-pulse" d="M118 92Q210 8 304 92Q210 58 118 92Z" fill="#9fd0ea" stroke="#3b86ad" stroke-width="2"/>`,skin('M44 152Q92 84 130 74Q210 6 292 74Q328 84 376 152'),pill('edema: cruza la sutura',210,30)],
   cefalo:[`<path class="gt-pulse" d="M222 86Q262 30 330 122Q280 92 222 86Z" fill="#b01e2e" stroke="#6d0f1c" stroke-width="2"/>`,skin('M44 152Q100 74 206 70Q258 14 326 82Q356 112 376 152'),pill('sangre: se detiene en la sutura',210,30)],
   subgal:[`<path class="gt-pulse" d="M62 142Q112 40 210 38Q308 40 358 142Q310 82 210 80Q110 82 62 142Z" fill="#b01e2e" stroke="#6d0f1c" stroke-width="2"/>`,skin('M38 158Q92 22 210 20Q328 22 382 158'),pill('sangre sin límite',210,64)]}[k];
  return svg(`<path d="M70 176Q112 118 210 112Q308 118 350 176Z" fill="#f7d3d6"/><text x="210" y="154" text-anchor="middle" font-size="14" font-weight="800" fill="#8a4a55">cerebro</text>${bone}${S[0]}${S[1]}${S[2]}${pill('hueso',52,214,84,150)}${pill('sutura',210,214,210,102)}${pill('piel',372,214,374,152)}`,'Corte del cráneo')}
// Útero: anat | normal | unicorne | didelfo | bicorne | tabicado | arqueado | grid | pair
const UT={// contorno, cavidad
  normal:['M52 48Q100 26 148 48Q146 84 120 108V150H80V108Q54 84 52 48Z','M66 54Q100 46 134 54Q122 84 104 104V148H96V104Q78 84 66 54Z'],
  arqueado:['M52 48Q100 28 148 48Q146 84 120 108V150H80V108Q54 84 52 48Z','M64 52Q82 50 100 64Q118 50 136 52Q122 86 104 106V148H96V106Q78 86 64 52Z'],
  tabicado:['M52 48Q100 28 148 48Q146 84 120 108V150H80V108Q54 84 52 48Z','M62 52Q82 48 96 56L98 112V148H94V108Q74 84 62 52ZM138 52Q118 48 104 56L102 112V148H106V108Q126 84 138 52Z'],
  bicorne:['M40 40Q66 22 84 44Q92 72 100 76Q108 72 116 44Q134 22 160 40Q156 84 120 110V150H80V110Q44 84 40 40Z','M54 46Q68 38 76 54Q86 88 100 96Q114 88 124 54Q132 38 146 46Q138 84 104 112V148H96V112Q62 84 54 46Z'],
  didelfo:['M34 40Q62 22 78 46Q94 86 96 108V150H66V112Q40 84 34 40ZM166 40Q138 22 122 46Q106 86 104 108V150H134V112Q160 84 166 40Z','M48 46Q62 40 70 54Q82 90 84 110V148H78V112Q56 86 48 46ZM152 46Q138 40 130 54Q118 90 116 110V148H122V112Q144 86 152 46Z'],
  unicorne:['M92 58Q120 22 156 38Q150 88 122 110V150H82V112Q84 84 92 58Z','M106 62Q124 38 142 48Q134 86 106 110V148H98V110Q98 84 106 62Z']};
const TB={normal:[[52,48,-1],[148,48,1]],unicorne:[[156,40,1]],didelfo:[[36,42,-1],[164,42,1]],bicorne:[[42,42,-1],[158,42,1]]};
function ut(k){return `${(TB[k]||TB.normal).map(([x,y,d])=>`<path d="M${x} ${y}Q${x+d*20} ${y-18} ${x+d*32} ${y+8}" fill="none" stroke="#9c3f57" stroke-width="8" stroke-linecap="round"/><path d="M${x} ${y}Q${x+d*20} ${y-18} ${x+d*32} ${y+8}" fill="none" stroke="#f0a3b3" stroke-width="4.500" stroke-linecap="round"/><ellipse cx="${x+d*22}" cy="${y+22}" rx="9" ry="7" fill="#fbe6b8" stroke="#a87a12" stroke-width="2"/>`).join('')}<path d="${UT[k][0]}" fill="#e8798f" stroke="#9c3f57" stroke-width="3" stroke-linejoin="round"/><path d="${UT[k][1]}" fill="#7d1f38"/>`}
function uterus(k){const ink='fill="var(--ink)" text-anchor="middle" font-weight="700"';
  if(k==='grid')return svg(['unicorne','didelfo','bicorne','tabicado','arqueado','normal'].map((n,i)=>`<g transform="translate(${i%3*140+6} ${(i/3|0)*114-4}) scale(.64)">${ut(n)}</g><text x="${i%3*140+70}" y="${(i/3|0)*114+110}" font-size="13" ${ink}>${['II unicorne','III didelfo','IV bicorne','V tabicado','VI arqueado','normal'][i]}</text>`).join(''),'Tipos de malformaciones uterinas');
  if(k==='pair')return svg(`<g transform="translate(0 8) scale(1.05)">${ut('bicorne')}</g><g transform="translate(208 8) scale(1.05)">${ut('tabicado')}</g>${pill('fondo hundido',105,20,105,82)}${pill('fondo liso, tabique adentro',313,20,313,42)}<text x="105" y="200" font-size="16" ${ink}>bicorne</text><text x="313" y="200" font-size="16" ${ink}>tabicado</text>`,'Bicorne y tabicado');
  if(k!=='anat')return svg(`<g transform="translate(66 -14) scale(1.45)">${ut(k)}</g>`,'Útero '+k);
  const tube=(d)=>`<path d="${d}" fill="none" stroke="#9c3f57" stroke-width="19" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f0a3b3" stroke-width="13" stroke-linecap="round"/>`;
  return svg(`${tube('M158 62Q120 30 84 44Q62 54 60 76')}${tube('M262 62Q300 30 336 44Q358 54 360 76')}<path d="M48 78l-6 14M56 82l-2 16M66 82l4 15M74 78l8 12M346 78l-8 12M354 82l-4 15M364 82l2 16M372 78l6 14" stroke="#9c3f57" stroke-width="4" stroke-linecap="round"/>
  <path d="M118 104L160 84M302 104L260 84" stroke="#c98a6d" stroke-width="6"/><ellipse cx="102" cy="108" rx="22" ry="15" fill="#fbe6b8" stroke="#a87a12" stroke-width="2.500"/><ellipse cx="318" cy="108" rx="22" ry="15" fill="#fbe6b8" stroke="#a87a12" stroke-width="2.500"/>
  <path d="M152 58Q210 26 268 58Q266 108 234 138V188H186V138Q154 108 152 58Z" fill="#e8798f" stroke="#9c3f57" stroke-width="3"/><path d="M172 66Q210 54 248 66Q236 104 215 134V186H205V134Q184 104 172 66Z" fill="#7d1f38"/><path d="M186 186Q178 206 180 228M234 186Q242 206 240 228" fill="none" stroke="#9c3f57" stroke-width="5"/>
  ${pill('ampolla',330,18,322,36)}${pill('ovario',56,140,92,116)}${pill('lig. uteroovárico',352,150,282,96)}${pill('cuello',300,186,236,168)}${pill('capa funcional',96,176,188,96)}`,'Útero, trompas y ovarios')}
function pelvis(){const b='fill="#f3e6d0" stroke="#7a5a34" stroke-width="3" stroke-linejoin="round"';return svg(`<path d="M182 40Q130 4 70 34Q50 74 92 104Q118 120 126 150Q142 188 196 180L200 160Q170 154 166 132Q168 88 182 40Z" ${b}/><path d="M238 40Q290 4 350 34Q370 74 328 104Q302 120 294 150Q278 188 224 180L220 160Q250 154 254 132Q252 88 238 40Z" ${b}/><path d="M178 36Q210 24 242 36L228 92Q210 116 192 92Z" ${b}/><circle cx="200" cy="54" r="3" fill="#7a5a34"/><circle cx="220" cy="54" r="3" fill="#7a5a34"/><circle cx="202" cy="74" r="3" fill="#7a5a34"/><circle cx="218" cy="74" r="3" fill="#7a5a34"/><rect x="198" y="160" width="24" height="20" rx="4" fill="#cfe0ea" stroke="#7a5a34" stroke-width="2"/><ellipse cx="146" cy="156" rx="9" ry="12" fill="#fff" stroke="#7a5a34" stroke-width="2"/><ellipse cx="274" cy="156" rx="9" ry="12" fill="#fff" stroke="#7a5a34" stroke-width="2"/>
  <path class="gt-flow" d="M170 128H250" stroke="#c21f2f" stroke-width="4"/><path d="M168 118v20M252 118v20" stroke="#c21f2f" stroke-width="4"/><path d="M158 222L210 178L262 222" fill="none" stroke="#1f5fbf" stroke-width="4" stroke-linecap="round"/>${pill('interespinoso ≥10 cm',340,130,252,128)}${pill('90–100°',210,218)}${pill('sacro',210,16)}`,'Pelvis ósea')}
// Agua corporal: 40 % intracelular, 15 % intersticial, 5 % plasma
function water(){const X=[['Dentro de la célula','40 %','K⁺ · Mg²⁺ · fosfato','#3f78c9',134],['Intersticio','15 %','Na⁺ · Cl⁻','#58b0d8',50],['Plasma','5 %','','#d8505c',22]];let y=12;return svg(`<rect x="28" y="8" width="150" height="214" rx="22" fill="none" stroke="#1d2b4f" stroke-width="4"/>`+X.map(([a,p,c,f,h],i)=>{const Y=y;y+=h;return `<g><rect x="34" y="${Y+2}" width="138" height="${h-2}" rx="${i?4:16}" fill="${f}"/><text x="103" y="${Y+h/2+6}" text-anchor="middle" font-size="${h<30?14:18}" font-weight="800" fill="#fff">${p}</text><path d="M178 ${Y+h/2}H202" stroke="${f}" stroke-width="3"/><text x="210" y="${Y+h/2+(c?-1:5)}" font-size="15" font-weight="800" fill="var(--ink)">${a}</text>${c?`<text x="210" y="${Y+h/2+17}" font-size="13" fill="var(--ink)">${c}</text>`:''}</g>`}).join('')+`<path class="gt-flow" d="M50 26Q70 18 90 26T130 26T160 26" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>`,'Agua corporal por compartimientos')}
const LC=['#f3c3a5','#f7dd8a','#e58b8b','#b9515f','#8c6bb0'];
const layers=L=>`<div class="gt-layers">${L.map((x,i)=>`<div style="background:${LC[i%5]};color:${i>2?'#fff':'#2a1520'};animation-delay:${i*.16}s">${esc(x)}</div>`).join('')}</div>`;
const time=L=>`<ol class="gt-time">${L.map(([a,b],i)=>`<li style="animation-delay:${i*.16}s"><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol>`;
const bars=L=>{const m=Math.max(...L.map(x=>+x[1]));return `<div class="gt-bars">${L.map(([a,v,t],i)=>`<div><b>${esc(a)}</b><span><i style="width:${Math.max(6,v/m*100)}%;animation-delay:${i*.18}s"></i></span><em>${esc(t)}</em></div>`).join('')}</div>`};
// Tórax: normal | tep | derrame | hemo | neumo | tension | abierto (el lado enfermo es el izquierdo del dibujo)
function chest(k){const id='gl'+(++uid),R='M194 58Q152 34 124 88Q102 148 116 204Q160 188 192 180Z',L='M226 58Q268 34 296 88Q318 148 304 204Q260 188 228 180Z',col=k==='neumo'||k==='tension'||k==='abierto',liq=k==='derrame'||k==='hemo',sh=k==='tension'?26:0;
  const lung=(d,c='#f2a7a7')=>`<path d="${d}" fill="${c}" stroke="#a24a55" stroke-width="3" stroke-linejoin="round"/>`,br=s=>`<path d="M${210+s*4+sh*.6} 64Q${210+s*20} 84 ${210+s*44} 104M${210+s*26} 90Q${210+s*36} 120 ${210+s*50} 150M${210+s*34} 98L${210+s*62} 90" fill="none" stroke="#fbe3df" stroke-width="5" stroke-linecap="round"/>`;
  const ves=s=>`<path d="M${210+s*10} 128Q${210+s*36} 122 ${210+s*58} 96M${210+s*30} 124Q${210+s*50} 140 ${210+s*66} 172" fill="none" stroke="#3f6fc9" stroke-width="7" stroke-linecap="round"/>`;
  return svg(`<path d="M96 214Q70 110 122 44Q160 14 210 24Q260 14 298 44Q350 110 324 214Z" fill="#f7d9c6" stroke="#c98a6d" stroke-width="3"/>
  <defs><clipPath id="${id}"><path d="${R}"/></clipPath></defs><path d="${R}" fill="${col?'#22304f':'#f2a7a7'}" stroke="#a24a55" stroke-width="3"/>
  ${col?`<g class="gt-pulse">${lung('M192 84Q170 78 162 104Q156 136 164 160Q180 162 192 156Z')}</g>`:`<g class="${liq||k==='tep'?'':'gt-breath'}">${br(-1)}</g>`}
  ${liq?`<path class="gt-pulse" clip-path="url(#${id})" d="M100 132Q140 176 200 170V230H100Z" fill="${k==='hemo'?'#b01e2e':'#5bb3e0'}"/>`:''}
  <g class="gt-breath">${lung(L)}${br(1)}</g>${k==='tep'?ves(-1)+ves(1)+`<path d="M116 200Q134 158 156 176Q146 196 116 204Z" fill="#6d1526" opacity=".8"/><g class="gt-pulse"><circle cx="170" cy="118" r="9" fill="#5a0d14"/><circle cx="179" cy="123" r="7" fill="#7a141d"/></g>`:''}
  <path d="M210 2V44Q${210+sh*.7} 56 ${210+sh} 68" fill="none" stroke="#5f86a8" stroke-width="16"/><path d="M210 2V44Q${210+sh*.7} 56 ${210+sh} 68" fill="none" stroke="#d6e8f5" stroke-width="10" stroke-dasharray="6 3"/>
  <g transform="translate(${sh} 0)"><path class="gt-beat" d="M196 128Q212 112 232 126Q258 146 244 178Q220 196 196 172Q184 148 196 128Z" fill="#c9485b" stroke="#6d1526" stroke-width="3"/></g>
  ${k==='tension'?`<path class="gt-flow" d="M140 118H176M140 140H172" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/>`:''}
  ${k==='abierto'?`<path d="M84 122L122 112M84 138L122 146" stroke="#f7d9c6" stroke-width="9"/><path class="gt-flow" d="M44 130H142" stroke="#ffc93c" stroke-width="6" stroke-linecap="round"/><path d="M96 104V156" stroke="#b01e2e" stroke-width="4" stroke-dasharray="14 24"/>`:''}
  ${{normal:pill('tráquea',300,16,220,24)+pill('pulmón',368,130,300,130),tep:pill('trombo',50,96,162,117)+pill('infarto',44,196,124,186)+pill('arteria pulmonar',352,60,262,104),derrame:pill('líquido',46,190,120,184)+pill('pulmón comprimido',72,66,142,90),hemo:pill('sangre',46,190,120,184),neumo:pill('aire',50,120,128,120)+pill('pulmón colapsado',72,212,172,156),tension:pill('aire a presión',56,170,128,132)+pill('tráquea desviada',344,24,234,52)+pill('corazón empujado',346,216,268,172),abierto:pill('entra aire',48,100,70,126)+pill('pulmón colapsado',72,212,172,156)}[k]}`,'Esquema del tórax')}
// Curva flujo-volumen de la espiración: obs | res | all | rev
function flow(k){const N='M60 188L84 42L250 188',O='M60 188L78 116Q92 150 130 168T262 188',Re='M60 188L78 74L148 188',O2='M60 188L80 84Q100 130 150 156T256 188';
  const c=(d,cl,w=5,da='')=>`<path d="${d}" fill="none" stroke="${cl}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${da?`stroke-dasharray="${da}"`:''}/>`,lg=(t,y,cl)=>`<path d="M284 ${y-5}H306" stroke="${cl}" stroke-width="5" stroke-linecap="round"/><text x="313" y="${y}" font-size="13.5" font-weight="700" fill="var(--ink)">${t}</text>`,id='gf'+(++uid);
  return svg(`<path d="M60 24V188H272" fill="none" stroke="var(--ink)" stroke-width="2.500"/><text x="66" y="20" font-size="13" font-weight="700" fill="var(--ink)">flujo de aire</text><text x="270" y="210" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">volumen que sale</text><defs><clipPath id="${id}"><rect class="gt-sweep" x="0" y="0" width="420" height="230"/></clipPath></defs><g clip-path="url(#${id})">
  ${k==='rev'?c(O,'#e0533d')+c(O2,'#2f9e62'):c(N,'#3f78c9',4,'8 6')+(k!=='res'?c(O,'#e0533d'):'')+(k!=='obs'?c(Re,'#a06cd5'):'')}</g>
  ${k==='rev'?lg('antes',70,'#e0533d')+lg('después del',100,'#2f9e62')+`<text x="313" y="118" font-size="13.5" font-weight="700" fill="var(--ink)">salbutamol</text>`:lg('normal',62,'#3f78c9')+(k!=='res'?lg('obstructivo',92,'#e0533d'):'')+(k!=='obs'?lg('restrictivo',k==='all'?122:92,'#a06cd5'):'')}`,'Curva flujo-volumen')}
// Cuerpo de frente: nueves (adulto) | kramer (bebé)
function body(k){const z=k==='kramer'?['#fff0a8','#ffe066','#ffc93c','#f7a81b','#e58208']:['#ffd6a5','#ff9f8a','#ff9f8a','#8ecae6','#8ecae6'],st='stroke="#6b3a2a" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"';
  const limb=(d,w,c)=>`<path d="${d}" fill="none" stroke="#6b3a2a" stroke-width="${w+5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(k==='kramer')return svg(`${limb('M176 98L138 122L112 116',17,z[3])}${limb('M244 98L282 122L308 116',17,z[3])}${limb('M194 164L172 188',21,z[2])}${limb('M226 164L248 188',21,z[2])}${limb('M170 190L176 214',17,z[3])}${limb('M250 190L244 214',17,z[3])}
  <circle cx="108" cy="115" r="10" fill="${z[4]}" ${st}/><circle cx="312" cy="115" r="10" fill="${z[4]}" ${st}/><ellipse cx="172" cy="220" rx="13" ry="8" fill="${z[4]}" ${st}/><ellipse cx="248" cy="220" rx="13" ry="8" fill="${z[4]}" ${st}/>
  <path d="M174 88Q210 78 246 88L248 130H172Z" fill="${z[1]}" ${st}/><path d="M172 130H248Q254 166 232 176H188Q166 166 172 130Z" fill="${z[2]}" ${st}/><circle cx="210" cy="48" r="36" fill="${z[0]}" ${st}/><path d="M194 48q5 -5 10 0M216 48q5 -5 10 0M202 62q8 6 16 0" fill="none" ${st}/>
  ${pill('cabeza 4–9',330,34,244,42)}${pill('tronco superior 5–12',86,68,176,104)}${pill('tronco inferior y muslos 8–16',314,162,246,150)}${pill('brazos y piernas 11–18',336,86,286,118)}${pill('palmas y plantas 18–20',84,186,164,216)}`,'Escala de Kramer, en miligramos por decilitro');
  return svg(`${limb('M182 72L152 104L146 138',17,z[1])}${limb('M238 72L268 104L274 138',17,z[1])}${limb('M197 146L190 214',23,z[3])}${limb('M223 146L230 214',23,z[3])}<path d="M178 60Q210 50 242 60L236 142Q210 156 184 142Z" fill="#ffe08a" ${st}/><circle cx="210" cy="28" r="22" fill="${z[0]}" ${st}/>
  ${pill('cabeza 9 %',320,24,230,28)}${pill('cada brazo 9 %',74,92,146,112)}${pill('tronco: 18 % adelante',336,78,240,90)}${pill('y 18 % atrás',350,104)}${pill('genitales 1 %',340,154,214,150)}${pill('cada pierna 18 %',78,192,184,186)}`,'Regla de los nueves')}
// Blastocisto
function blasto(){let o='',i=0;for(let a=0;a<24;a++){const t=a/24*2*Math.PI;o+=`<ellipse cx="${(200+84*Math.cos(t)).toFixed(1)}" cy="${(116+84*Math.sin(t)).toFixed(1)}" rx="13" ry="9" transform="rotate(${(a*15+90)} ${(200+84*Math.cos(t)).toFixed(1)} ${(116+84*Math.sin(t)).toFixed(1)})" fill="#f7b7c6" stroke="#9c3f57" stroke-width="2"/>`}
  const n=[[150,88],[168,72],[158,108],[176,94],[186,76],[146,110],[172,114],[192,96]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="#7fb4e8" stroke="#1f4f86" stroke-width="2"/><circle cx="${x}" cy="${y}" r="4" fill="#1f4f86"/>`).join('');
  return svg(`<circle cx="200" cy="116" r="78" fill="#eaf5fc"/><g class="gt-breath">${o}</g><g class="gt-pulse">${n}</g>${pill('8 células: embrión',70,24,158,78)}${pill('99: trofoblasto',352,56,276,82)}${pill('cavidad',352,170,226,140)}`,'Blastocisto')}
// Corte del cordón umbilical
function cord(){const A=(x,y)=>`<circle cx="${x}" cy="${y}" r="21" fill="#7d9fe0" stroke="#1f3f8a" stroke-width="9"/>`;return svg(`<ellipse cx="210" cy="116" rx="112" ry="100" fill="#f4ead8" stroke="#b79a6a" stroke-width="4"/><path d="M130 96q12 -10 22 0M250 190q12 -10 22 0M196 196q10 -8 18 0M130 160q10 8 20 0" fill="none" stroke="#d3bf98" stroke-width="3" stroke-linecap="round"/>${A(168,150)}${A(248,154)}<g class="gt-pulse"><ellipse cx="208" cy="74" rx="46" ry="30" fill="#ee5a5a" stroke="#8d0f1b" stroke-width="5"/></g>${pill('1 vena: con oxígeno',348,34,250,66)}${pill('2 arterias: al revés, sin oxígeno',112,222,166,168)}${pill('gelatina de Wharton',60,60,122,82)}`,'Corte del cordón umbilical')}
// Inserción del cordón: vela | vasa
function placenta(k){const v=k==='vasa';return svg(`<path d="M92 14Q210 -10 328 14Q372 100 262 184L252 226H168L158 184Q48 100 92 14Z" fill="#f3b3bf" stroke="#9c3f57" stroke-width="3"/><path d="M110 28Q210 8 310 28Q342 96 246 172Q210 184 174 172Q78 96 110 28Z" fill="#fdf0e2" stroke="#e0a7a0" stroke-width="3" stroke-dasharray="7 4"/>
  <path d="M106 32Q86 70 106 112Q136 104 142 70Q136 40 106 32Z" fill="#a83a4c" stroke="#5f1526" stroke-width="3"/>${v?`<path class="gt-flow" d="M126 100Q160 176 214 172Q262 166 284 128" fill="none" stroke="#c21f2f" stroke-width="5"/><path d="M120 106Q156 184 214 178Q268 172 290 128" fill="none" stroke="#3f6fc9" stroke-width="3.500"/>`:`<path class="gt-flow" d="M140 60Q186 44 226 70" fill="none" stroke="#c21f2f" stroke-width="5"/><path d="M142 74Q190 66 226 76M138 88Q190 94 226 80" fill="none" stroke="#3f6fc9" stroke-width="3.500"/>`}
  ${v?'<path d="M286 128Q300 96 262 84" fill="none" stroke="#b79a6a" stroke-width="13" stroke-linecap="round"/>':'<path d="M228 75Q262 82 252 112" fill="none" stroke="#b79a6a" stroke-width="13" stroke-linecap="round"/>'}
  <path d="M176 176L184 226M244 176L236 226" stroke="#9c3f57" stroke-width="9" stroke-linecap="round"/>${pill('placenta',50,60,104,72)}${v?pill('vasos sobre el cuello',340,204,222,178)+pill('cordón',360,96,284,98):pill('vasos sueltos en la membrana',314,24,190,54)+pill('cordón',350,124,260,102)}${pill('cuello uterino',72,212,178,206)}`,'Inserción del cordón')}
// Células de la cicatrización según el día
function heal(){const X=d=>40+[0,1,2,3,4,7,12,14].reduce((r,v,i,a)=>d>=v&&i<7?(i+(d-v)/(a[i+1]-v)):r,0)*50,cv=(a,p,b,h,c)=>`<path d="M${X(a)} 184C${(X(a)+X(p))/2} 184 ${(X(a)+X(p))/2} ${h} ${X(p)} ${h}S${(X(p)+X(b))/2} 184 ${X(b)} 184Z" fill="${c}" fill-opacity=".55" stroke="${c}" stroke-width="3"/>`,id='gh'+(++uid);
  return svg(`<defs><clipPath id="${id}"><rect class="gt-sweep" x="0" y="0" width="420" height="230"/></clipPath></defs><g clip-path="url(#${id})"><path d="M40 184V74Q58 80 78 184Z" fill="#e0533d" fill-opacity=".6" stroke="#e0533d" stroke-width="3"/>${cv(0,1.5,4,58,'#3f78c9')}${cv(1,3,7,80,'#a06cd5')}${cv(3,8,13.5,62,'#2f9e62')}</g><path d="M40 184H396" stroke="var(--ink)" stroke-width="2.500"/>
  ${[0,1,2,3,4,7,12].map(d=>`<text x="${X(d)}" y="202" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${d}</text>`).join('')}<text x="396" y="222" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">días</text>${pill('plaquetas',44,28,48,82)}${pill('neutrófilos',140,28,X(1.5),62)}${pill('macrófagos',232,56,X(3),84)}${pill('fibroblastos',330,34,X(8),66)}`,'Células de la cicatrización por día')}
const DRAW={chest,flow,body,blasto,cord,placenta,heal,ecg,heart,art,aorta,cards,scale,steps,baby,skull,uterus,pelvis,water,layers,time,bars};
const draw=d=>{try{return DRAW[d[0]](d[1])}catch(e){return ''}};

const CAT=`<svg viewBox="0 0 150 170" aria-hidden="true"><path class="gt-tail" d="M112 146Q150 140 138 104Q132 96 128 106Q134 130 106 134Z" fill="#e58a2e" stroke="#3a2a20" stroke-width="2.5"/>
<path d="M36 166Q30 104 74 102Q120 104 114 166Z" fill="#fff" stroke="#3a2a20" stroke-width="2.5"/><path d="M60 104L74 130L90 104Z" fill="#fffaf2" stroke="#3a2a20" stroke-width="2"/><path d="M74 130V166" stroke="#c9ced6" stroke-width="2"/>
<path d="M56 106Q52 138 66 142M94 106Q98 128 90 136" fill="none" stroke="#2b6f8a" stroke-width="3.5" stroke-linecap="round"/><circle cx="68" cy="144" r="6" fill="#cfd8df" stroke="#2b6f8a" stroke-width="3"/>
<path d="M42 118Q28 134 38 150" fill="none" stroke="#3a2a20" stroke-width="15" stroke-linecap="round"/><path d="M42 118Q28 134 38 150" fill="none" stroke="#fff" stroke-width="10.500" stroke-linecap="round"/>
<g class="gt-arm"><path d="M106 118L132 96" stroke="#3a2a20" stroke-width="15" stroke-linecap="round"/><path d="M106 118L132 96" stroke="#fff" stroke-width="10.500" stroke-linecap="round"/><circle cx="134" cy="94" r="8" fill="#2b2421" stroke="#3a2a20" stroke-width="2"/></g>
<g class="gt-head"><path d="M40 48L36 10L66 32Z" fill="#2b2421" stroke="#3a2a20" stroke-width="2.500" stroke-linejoin="round"/><path d="M110 48L114 10L84 32Z" fill="#e58a2e" stroke="#3a2a20" stroke-width="2.500" stroke-linejoin="round"/><path d="M43 36L42 20L55 30ZM107 36L108 20L95 30Z" fill="#f5b3b8"/>
<ellipse cx="75" cy="66" rx="43" ry="39" fill="#fffaf2" stroke="#3a2a20" stroke-width="2.500"/><path d="M34 56Q40 32 62 29Q66 48 58 62Q44 68 34 56Z" fill="#2b2421"/><path d="M116 56Q110 32 88 29Q86 44 96 56Q108 62 116 56Z" fill="#e58a2e"/>
<g class="gt-eyes"><ellipse cx="57" cy="66" rx="8" ry="9" fill="#4c9a4c"/><ellipse cx="93" cy="66" rx="8" ry="9" fill="#4c9a4c"/><ellipse cx="57" cy="66" rx="4" ry="7.500" fill="#111"/><ellipse cx="93" cy="66" rx="4" ry="7.500" fill="#111"/><circle cx="59.500" cy="62.500" r="2.300" fill="#fff"/><circle cx="95.500" cy="62.500" r="2.300" fill="#fff"/></g>
<circle cx="57" cy="66" r="13" fill="none" stroke="#c98a1b" stroke-width="2.500"/><circle cx="93" cy="66" r="13" fill="none" stroke="#c98a1b" stroke-width="2.500"/><path d="M70 65Q75 61 80 65" fill="none" stroke="#c98a1b" stroke-width="2.500"/>
<path d="M71 79H79L75 83Z" fill="#f08a9a"/><path class="gt-shut" d="M75 83Q70 90 65 86M75 83Q80 90 85 86" fill="none" stroke="#3a2a20" stroke-width="2" stroke-linecap="round"/><ellipse class="gt-mouth" cx="75" cy="89" rx="7" ry="6" fill="#a02a3c" stroke="#3a2a20" stroke-width="2"/>
<path d="M44 80L22 77M44 85L24 90M106 80L128 77M106 85L126 90" stroke="#3a2a20" stroke-width="1.500" stroke-linecap="round"/></g></svg>`;

const DOG=`<svg viewBox="0 0 150 170" aria-hidden="true"><path class="gt-tail" d="M110 148Q142 138 136 110Q130 102 126 112Q126 130 106 134Z" fill="#e7b169" stroke="#3a2a20" stroke-width="2.5"/>
<path d="M36 166Q30 104 74 102Q120 104 114 166Z" fill="#fff" stroke="#3a2a20" stroke-width="2.5"/><path d="M60 104L74 130L90 104Z" fill="#f8e3c2" stroke="#3a2a20" stroke-width="2"/><path d="M74 130V166" stroke="#c9ced6" stroke-width="2"/><path d="M69 112L74 118L69 142L74 150L79 142L74 118L79 112Z" fill="#c2313f" stroke="#3a2a20" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M54 106Q48 136 60 142M96 106Q102 128 94 138" fill="none" stroke="#2f7d4f" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="145" r="6" fill="#cfd8df" stroke="#2f7d4f" stroke-width="3"/>
<path d="M42 118Q28 134 38 150" fill="none" stroke="#3a2a20" stroke-width="15" stroke-linecap="round"/><path d="M42 118Q28 134 38 150" fill="none" stroke="#fff" stroke-width="10.500" stroke-linecap="round"/>
<g class="gt-arm"><path d="M106 118L132 96" stroke="#3a2a20" stroke-width="15" stroke-linecap="round"/><path d="M106 118L132 96" stroke="#fff" stroke-width="10.500" stroke-linecap="round"/><circle cx="134" cy="94" r="8.500" fill="#e7b169" stroke="#3a2a20" stroke-width="2"/></g>
<g class="gt-head"><ellipse cx="75" cy="62" rx="41" ry="40" fill="#e7b169" stroke="#3a2a20" stroke-width="2.500"/><path d="M75 24Q62 40 66 60H84Q88 40 75 24Z" fill="#f8e3c2"/>
<path d="M44 30Q18 30 18 66Q20 96 34 94Q46 88 42 62Q42 46 52 34Z" fill="#b97a3a" stroke="#3a2a20" stroke-width="2.500" stroke-linejoin="round"/><path d="M106 30Q132 30 132 66Q130 96 116 94Q104 88 108 62Q108 46 98 34Z" fill="#b97a3a" stroke="#3a2a20" stroke-width="2.500" stroke-linejoin="round"/>
<ellipse cx="75" cy="80" rx="23" ry="17" fill="#f8e3c2"/><g class="gt-eyes"><circle cx="59" cy="58" r="7" fill="#2a1d14"/><circle cx="91" cy="58" r="7" fill="#2a1d14"/><circle cx="61.500" cy="55.500" r="2.400" fill="#fff"/><circle cx="93.500" cy="55.500" r="2.400" fill="#fff"/></g><path d="M52 44Q58 40 64 43M86 43Q92 40 98 44" fill="none" stroke="#8a5a28" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="75" cy="71" rx="8" ry="5.500" fill="#2a1d14"/><path class="gt-shut" d="M75 76V81M75 81Q69 89 61 84M75 81Q81 89 89 84" fill="none" stroke="#2a1d14" stroke-width="2.200" stroke-linecap="round"/><g class="gt-mouth"><path d="M64 81Q75 78 86 81Q86 96 75 97Q64 96 64 81Z" fill="#8f2433" stroke="#2a1d14" stroke-width="2"/><path d="M69 90Q75 85 81 90Q80 97 75 97Q70 97 69 90Z" fill="#ff8a98"/></g>
<path d="M36 40Q74 8 114 40" fill="none" stroke="#8b929b" stroke-width="5"/><circle cx="75" cy="24" r="9" fill="#e9eef2" stroke="#3a2a20" stroke-width="2.500"/><circle cx="75" cy="24" r="3" fill="#8fc7e8"/></g></svg>`;
const PETS={meow:{n:'Doctor Meow',voz:'Doctor Miau',svg:CAT,pitch:1.25,d:'El michi: tranquilo y curioso',ok:'¡Bien ahí! ¿Seguimos con la próxima?',fin:'¡Terminaste la semana! Me gané un atún.'},
 dog:{n:'Dogtor',voz:'Dogtor',svg:DOG,pitch:.85,d:'El perrito: alegre y compañero',ok:'¡Guau, qué bien! ¿Vamos por la próxima?',fin:'¡Terminaste la semana! Me gané un hueso.'}};
let PET=PETS[lsGet('conarem-video-doc','meow')]?lsGet('conarem-video-doc','meow'):'meow';const pet=()=>PETS[PET];
const petPick=()=>`<div class="gt-pets" role="group" aria-label="Quién explica">${Object.entries(PETS).map(([k,p])=>`<button data-pet="${k}" aria-pressed="${k===PET}"><span class="gt-cat">${p.svg}</span><span><b>${p.n}</b><small>${p.d}</small></span></button>`).join('')}</div>`;
/* ---------- Voces: las que trae el aparato, de más natural a menos ---------- */
const VZ={on:false,bad:new Set()},VW=()=>PET;
const PAIS={AR:'Argentina',PY:'Paraguay',UY:'Uruguay',CL:'Chile',CO:'Colombia',PE:'Perú',VE:'Venezuela',BO:'Bolivia',EC:'Ecuador',MX:'México',US:'Estados Unidos',ES:'España',419:'Latinoamérica',CR:'Costa Rica',CU:'Cuba',DO:'Rep. Dominicana',GT:'Guatemala',HN:'Honduras',NI:'Nicaragua',PA:'Panamá',PR:'Puerto Rico',SV:'El Salvador'};
const vCode=v=>((v.lang||'').split(/[-_]/).slice(1).find(x=>/^([A-Z]{2}|419)$/i.test(x))||'').toUpperCase();
const vNat=v=>/natural|neural|premium|siri|network|wavenet|online/i.test(v.name+' '+v.voiceURI)?3:/enhanced|mejorad|google/i.test(v.name+' '+v.voiceURI)?2:/\b(eddy|flo|grandma|grandpa|abuel[ao]|reed|rocko|sandy|shelley)\b|espeak|compact/i.test(v.name+' '+v.voiceURI)?0:1;
const vScore=v=>vNat(v)*10+({PY:6,AR:6,UY:6,419:5,US:5,MX:5,ES:1}[vCode(v)]??4)+(v.localService?.5:0);
function voices(){try{const u=new Set();return speechSynthesis.getVoices().filter(v=>/^(es|spa)\b/i.test(v.lang)&&!u.has(v.voiceURI)&&u.add(v.voiceURI)).sort((a,b)=>vScore(b)-vScore(a)||a.name.localeCompare(b.name))}catch(e){return []}}
const usable=v=>!VZ.bad.has(v.voiceURI)&&(v.localService||navigator.onLine!==false);
function vozDe(q){const L=voices(),c=lsGet('conarem-voz-'+q,''),x=c&&L.find(v=>v.voiceURI===c);if(x&&usable(x))return x;
  const A=L.filter(usable);if(q==='dog'&&!c&&A.length>1){const m=vozDe('meow'),t=A.filter(v=>v!==m&&vNat(v)===vNat(A[0]));if(t.length)return t[0]}return A[0]||L[0]||null}
window.vozLectura=()=>vozDe('leer');
const tono=()=>lsGet('conarem-voz-tono','natural')==='personaje'?PETS[PET].pitch:PET==='dog'?.95:1.05;
const vName=v=>v.name.replace(/^(Microsoft|Google|Apple|Android)\s+/i,'').replace(/\s*Online\s*\(Natural\)/i,'').replace(/\s+-\s+.*$/,'').replace(/\s*\((Enhanced|Premium|Mejorada)\)/i,'').replace(/^es[-_]\w+[-_]x[-_](\w+)[-_](network|local)$/i,(m,a)=>'Voz '+a.toUpperCase());
function vozPanel(){const L=voices(),q=VW(),c=lsGet('conarem-voz-'+q,''),cur=vozDe(q),tn=lsGet('conarem-voz-tono','natural');
  return `<details class="card gt-vz" ${VZ.on?'open':''}><summary><b>🔊 Voz del ${esc(PETS[q].n)}</b> <span class="mute small">${cur?esc(vName(cur)):'sin voces en español'}</span></summary>
  ${L.length?`<p class="small mute">Tocá una para escucharla y dejarla elegida. Las que dicen ✨ suelen sonar más naturales.</p><div class="gt-vl"><button data-voz="" aria-pressed="${!c}"><b>Automática</b><small>la más natural que encuentra</small></button>${L.map(v=>`<button data-voz="${esc(v.voiceURI)}" aria-pressed="${c===v.voiceURI}"><b>${vNat(v)>1?'✨ ':''}${esc(vName(v))}</b><small>${PAIS[vCode(v)]||'español'}${v.localService?'':' · con internet'}</small></button>`).join('')}</div>`:'<p class="small">Este aparato o navegador no ofrece voces en español. Las clases siguen con el texto en pantalla.</p>'}
  <p class="small" style="font-weight:700;margin:14px 0 6px">Tono</p><div class="gt-wk"><button data-tono="natural" aria-pressed="${tn==='natural'}">Natural</button><button data-tono="personaje" aria-pressed="${tn!=='natural'}">De personaje</button></div>
  ${cur?`<button class="btn" data-vlee="1">📖 Usar esta voz también para leer en voz alta</button>`:''}
  <details class="gt-vh"><summary class="small">¿Suenan robóticas o hay pocas?</summary><p class="small">Las voces vienen del aparato, no de la app. Podés bajar mejores, gratis, y después volver a abrir la app:</p><ul class="small"><li><b>iPhone o iPad:</b> Ajustes, Accesibilidad, Contenido leído, Voces, Español. Bajá una «Mejorada» o «Premium». Algunas no aparecen en las páginas web.</li><li><b>Android:</b> en Ajustes buscá «texto a voz», abrí el motor de Google e instalá los datos de voz en español.</li><li><b>Computadora:</b> Microsoft Edge suele traer las más naturales en español.</li></ul></details></details>`}
function probar(){hush();const v=vozDe(PET);if(!v)return;const u=new SpeechSynthesisUtterance(`¡Hola! Soy el ${PETS[PET].voz}. Así voy a explicarte las clases. ¿Te gusta cómo sueno?`);u.voice=v;u.lang=v.lang;u.rate=rate;u.pitch=tono();box._u=u;try{synth.speak(u)}catch(e){}}
// true si el toque era del panel de voces
function vozClick(e,redraw){const b=e.target.closest('[data-voz],[data-tono],[data-vlee]');if(!b)return false;const d=b.dataset,sel=d.voz!==undefined?`[data-voz="${CSS.escape(d.voz)}"]`:d.tono?`[data-tono="${d.tono}"]`:'[data-vlee]',top=b.closest('details').querySelector('.gt-vl')?.scrollTop||0;VZ.on=true;
  if(d.vlee){const v=vozDe(PET);if(v)lsSet('conarem-voz-leer',v.voiceURI);b.textContent='✅ Listo: la lectura también usa esta voz';return true}
  if(d.voz!==undefined){lsSet('conarem-voz-'+PET,d.voz);VZ.bad.delete(d.voz)}else lsSet('conarem-voz-tono',d.tono);
  redraw();const n=document.querySelector((box.classList.contains('on')?'#gatito ':'#app ')+sel);if(n){const l=n.closest('.gt-vl');if(l)l.scrollTop=top;n.focus({preventScroll:true})}probar();return true}
document.addEventListener('toggle',e=>{if(e.target.classList?.contains('gt-vz'))VZ.on=e.target.open},true);
const greet=(t,n)=>t.replace(/^¡Hola!/,`¡Hola! Soy el ${n}.`);

/* ---------- Estilo ---------- */
const css=document.createElement('style');css.textContent=`
#gatito{position:fixed;inset:0;z-index:95;display:none;flex-direction:column;background:linear-gradient(var(--bg),var(--bg)),light-dark(#fff,#141114);color:var(--ink);height:100dvh;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}#gatito.on{display:flex}
#gatito button{font:inherit;cursor:pointer}#gatito button:not(.btn){color:inherit}#gatito .gt-top{display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--line)}.gt-top b{flex:1;font-size:17px;line-height:1.2;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.gt-ic{width:46px;height:46px;flex:none;border:1px solid var(--line);border-radius:50%;background:light-dark(#fff,#241d23);display:grid;place-items:center;padding:0}.gt-ic svg{width:22px;height:22px;fill:currentColor}
#gatito .gt-play{width:62px;height:62px;background:var(--brandbg);color:#fff!important;border:0}.gt-play svg{width:28px;height:28px}
.gt-main{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column}
.gt-board{position:relative;flex:1;min-height:0;margin:12px 14px 0;border:1px solid var(--line);border-radius:18px;background:light-dark(#fff,#1d181c);display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:8px 22px;padding:16px 20px;grid-template-rows:auto 1fr;overflow-y:auto}
.gt-board h2{grid-column:1/-1;margin:0;font-size:clamp(21px,3vw,30px)}.gt-draw{align-self:center}.gt-draw>svg{width:100%;max-height:52vh;display:block}
.gt-notes{align-self:center;margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:9px;font-size:clamp(16px,1.9vw,20px);line-height:1.35}.gt-notes li{padding-left:22px;position:relative;opacity:.0;transform:translateY(8px);transition:.35s}.gt-notes li.v{opacity:1;transform:none}.gt-notes li:before{content:"🐾";position:absolute;left:-2px;font-size:.7em;top:.25em}
.gt-notes li.now{font-weight:700}.gt-ex{display:inline-block;background:var(--soft);color:var(--brand);font-size:12.5px;font-weight:700;border-radius:7px;padding:1px 7px;margin-left:3px;white-space:nowrap}
.gt-talk{display:flex;align-items:flex-end;gap:12px;padding:8px 14px 0;min-height:130px}.gt-cat{width:clamp(92px,15vw,136px);flex:none}.gt-cat svg{width:100%;display:block}
.gt-say{flex:1;margin-bottom:16px;background:#fffdf6;color:#2a1d14;border:2px solid #3a2a20;border-radius:18px 18px 18px 4px;padding:11px 15px;font-size:clamp(16px,2vw,20px);line-height:1.35;min-height:52px}
.gt-ctl{display:flex;align-items:center;justify-content:center;gap:12px;padding:8px 14px 12px;border-top:1px solid var(--line)}.gt-ctl .gt-txt{min-width:58px;height:44px;border:1px solid var(--line);border-radius:22px;background:light-dark(#fff,#241d23);font-weight:700;padding:0 12px}
.gt-dots{display:flex;gap:4px;padding:8px 14px 0}.gt-dots button{flex:1;height:22px;border:0;background:none;padding:8px 0}.gt-dots i{display:block;height:6px;border-radius:3px;background:color-mix(in srgb,var(--ink) 18%,transparent)}.gt-dots .d i{background:var(--brand)}
.gt-menu{max-width:860px;width:100%;margin:0 auto;padding:18px 16px 40px}.gt-hero{display:flex;gap:16px;align-items:center;margin-bottom:16px}.gt-hero .gt-cat{width:104px}.gt-hero h2{margin:0 0 6px;font-size:27px}.gt-hero p{margin:0}
.gt-res{width:100%;text-align:left;border:0;border-radius:16px;background:var(--brandbg);color:#fff!important;padding:16px 18px;display:block;font-size:18px}.gt-res span{display:block;font-size:15px;opacity:.92;margin-top:2px}
.gt-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:9px;margin-top:10px}.gt-list button{display:flex;gap:11px;align-items:center;text-align:left;border:1px solid var(--line);background:light-dark(#fff,#1d181c);border-radius:13px;padding:11px 13px;min-height:58px;line-height:1.25}.gt-list em{font-style:normal;font-size:23px}.gt-list small{display:block;color:var(--mute);font-size:13.5px}
.gt-end{grid-column:1/-1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center}.gt-end .btn{min-width:240px}
.gt-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.gt-cards.n3{grid-template-columns:1fr}.gt-cards.n1{grid-template-columns:1fr}.gt-card{border-radius:14px;background:light-dark(#eef4ff,#1b2740);padding:11px 13px;animation:gtpop .45s both;font-size:clamp(14.5px,1.6vw,17px);line-height:1.25}.gt-card b{display:block;font-size:22px;line-height:1.2;margin-bottom:2px;color:light-dark(#1d3f86,#a8c4ff)}.gt-card b.emo{font-size:27px}.gt-card b.lg{font-size:17px}
.gt-cards.n3 .gt-card{display:flex;align-items:center;gap:14px}.gt-cards.n3 b{margin:0;flex:none}
.gt-scale{display:flex;flex-direction:column;gap:9px}.gt-scale div{border-radius:13px;padding:11px 15px;animation:gtpop .45s both;font-size:clamp(15px,1.7vw,18px);line-height:1.25}.gt-scale b{display:block;font-size:1.12em}.gt-scale .ok{background:light-dark(#dff3e6,#143524)}.gt-scale .warn{background:light-dark(#fff0cf,#3a2d10)}.gt-scale .bad{background:light-dark(#fde0de,#451b1a)}
.gt-steps{list-style:none;counter-reset:s;margin:0;padding:0;display:flex;flex-direction:column;gap:9px}.gt-steps li{counter-increment:s;display:flex;gap:12px;align-items:center;background:light-dark(#eef4ff,#1b2740);border-radius:13px;padding:10px 13px;animation:gtpop .45s both;font-size:clamp(15px,1.7vw,18px);line-height:1.25}.gt-steps li:before{content:counter(s);flex:none;width:30px;height:30px;border-radius:50%;background:#1d3f86;color:#fff;display:grid;place-items:center;font-weight:800}
.gt-layers{display:flex;flex-direction:column;border-radius:14px;overflow:hidden}.gt-layers div{padding:13px 16px;font-weight:700;font-size:clamp(15px,1.7vw,18px);line-height:1.25;animation:gtpop .45s both}
.gt-time{list-style:none;margin:0;padding:0 0 0 9px}.gt-time li{position:relative;border-left:4px solid #6f97de;padding:0 0 14px 20px;animation:gtpop .45s both;font-size:clamp(15px,1.7vw,18px);line-height:1.25}.gt-time li:last-child{padding-bottom:0;border-color:transparent}.gt-time li:before{content:"";position:absolute;left:-11px;top:2px;width:18px;height:18px;border-radius:50%;background:#1d3f86;border:3px solid #cfe0ff;box-sizing:border-box}.gt-time b{display:block;color:light-dark(#1d3f86,#a8c4ff)}
.gt-bars{display:flex;flex-direction:column;gap:13px;font-size:clamp(15px,1.7vw,18px)}.gt-bars div{display:grid;grid-template-columns:minmax(74px,26%) 1fr minmax(58px,auto);gap:10px;align-items:center;line-height:1.15}.gt-bars span{height:28px;border-radius:9px;background:color-mix(in srgb,var(--ink) 8%,transparent);overflow:hidden}.gt-bars i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#4f86dd,#1d3f86);animation:gtgrow .9s both;transform-origin:left}.gt-bars em{font-style:normal;font-weight:800;color:light-dark(#1d3f86,#a8c4ff)}
@keyframes gtgrow{from{transform:scaleX(0)}}.gt-breath{animation:gtbreath 1.500s infinite ease-in-out alternate;transform-origin:190px 170px}@keyframes gtbreath{to{transform:scale(1.012,1.030)}}
.gt-vz{margin:0 0 16px}.gt-vz summary{cursor:pointer;min-height:32px;align-content:center}.gt-vl{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;max-height:300px;overflow:auto;padding:3px}.gt-vl button{text-align:left;font:inherit;color:inherit;cursor:pointer;border:1px solid var(--line);background:light-dark(#fff,#1d181c);border-radius:12px;padding:9px 12px;min-height:52px;overflow-wrap:anywhere}.gt-vl button b,.gt-vl button small{display:block}.gt-vl button small{opacity:.75}.gt-vl button[aria-pressed=true]{outline:3px solid var(--brandbg);outline-offset:-1px}.gt-vz .gt-wk button{font:inherit;font-weight:700;color:inherit;cursor:pointer}.gt-vh{margin-top:12px}
.gt-wk{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px}.gt-wk button{border:1px solid var(--line);background:light-dark(#fff,#1d181c);border-radius:22px;min-height:44px;padding:0 16px;font-weight:700}.gt-wk button[aria-pressed=true]{background:var(--brandbg);color:#fff!important}
.gt-pets{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0 0 16px;max-width:860px}.gt-pets button{display:flex;align-items:center;gap:14px;text-align:left;font:inherit;color:inherit;cursor:pointer;background:light-dark(#fff,#1d181c);border:2px solid color-mix(in srgb,var(--ink) 18%,transparent);border-radius:18px;padding:12px 14px;line-height:1.25}.gt-pets button[aria-pressed=true]{border-color:var(--brand);box-shadow:0 0 0 2px var(--brand) inset}.gt-pets .gt-cat{width:clamp(66px,12vw,104px)}.gt-pets b{font-size:19px;display:block}.gt-pets small{color:var(--mute);font-size:14px;display:block;margin-top:2px}
.gt-vw{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:14px}.gt-vt{display:block;font-size:19px}.gt-vw .prog{margin:10px 0 12px;background:color-mix(in srgb,var(--ink) 14%,transparent)!important}.gt-vw .gt-wk{margin:0}.gt-vw .gt-wk button{font:inherit;font-weight:700;color:inherit;cursor:pointer}.gt-vw .gt-wk .gt-go{background:var(--brandbg);color:#fff!important}
@media(max-width:700px){.gt-pets button{flex-direction:column;text-align:center;gap:6px;padding:10px 8px}.gt-pets small{font-size:13px}}
.gt-mouth{opacity:0}.gt-on .gt-mouth{animation:gtmouth .28s infinite alternate;transform-origin:75px 85px}.gt-on .gt-shut{opacity:0}.gt-on .gt-head{animation:gthead 1.7s infinite ease-in-out;transform-origin:75px 104px}.gt-on .gt-arm{animation:gtarm 1.3s infinite alternate ease-in-out;transform-origin:106px 118px}
.gt-tail{animation:gtarm 2s infinite alternate ease-in-out;transform-origin:112px 146px}.gt-eyes{animation:gtblink 4.200s infinite;transform-origin:75px 66px}
.gt-sweep{animation:gtsweep 3.200s linear both}.gt-beat{animation:gtbeat 1s infinite;transform-origin:212px 120px}.gt-pulse{animation:gtpulse 1.200s infinite alternate ease-in-out;transform-box:fill-box;transform-origin:center}.gt-flow{stroke-dasharray:9 12;animation:gtflow 1s linear infinite}.gt-cell{animation:gtcell 5s linear infinite}.gt-narrow .gt-cell{animation-name:gtcelln}.gt-stop .gt-cell{animation-name:gtcells}
#gatito.pz .gt-draw *{animation-play-state:paused!important}
@keyframes gtpop{from{opacity:0;transform:translateY(12px)}}@keyframes gtmouth{from{opacity:1;transform:scaleY(.25)}to{opacity:1;transform:scaleY(1)}}@keyframes gthead{0%,100%{transform:rotate(-2.500deg)}50%{transform:rotate(3deg)}}@keyframes gtarm{from{transform:rotate(-7deg)}to{transform:rotate(9deg)}}@keyframes gtblink{0%,94%,100%{transform:none}97%{transform:scaleY(.08)}}
@keyframes gtsweep{from{width:0}to{width:420px}}@keyframes gtbeat{0%,45%,100%{transform:none}15%{transform:scale(.955)}28%{transform:scale(1.012)}}@keyframes gtpulse{from{transform:scale(.95)}to{transform:scale(1.050)}}@keyframes gtflow{to{stroke-dashoffset:-21}}
@keyframes gtcell{from{transform:translate(-20px,calc(var(--y)*2))}to{transform:translate(440px,calc(var(--y)*2))}}@keyframes gtcelln{0%{transform:translate(-20px,calc(var(--y)*2))}28%{transform:translate(110px,calc(var(--y)*2))}44%,56%{transform:translate(212px,calc(var(--y)*.35 + 27px))}72%{transform:translate(320px,calc(var(--y)*2))}100%{transform:translate(440px,calc(var(--y)*2))}}@keyframes gtcells{0%{transform:translate(-20px,calc(var(--y)*2))}70%,100%{transform:translate(calc(150px + var(--y)),calc(var(--y)*1.300))}}
@media(max-width:700px),(orientation:portrait){.gt-board{grid-template-columns:1fr;grid-template-rows:auto auto auto;align-content:safe center;gap:12px;padding:12px 14px;margin:8px 10px 0}.gt-draw>svg{max-height:27vh}.gt-notes{align-self:start}.gt-talk{min-height:104px;padding:6px 10px 0;gap:8px}.gt-say{margin-bottom:10px;padding:9px 12px}}
@media(max-width:700px){.gt-cat{width:84px}.gt-ctl{gap:8px}.gt-ctl .gt-txt{min-width:48px;padding:0 8px}.gt-card{padding:8px 10px;overflow-wrap:anywhere}.gt-card b.lg{font-size:15px}.gt-scale div,.gt-steps li{padding:8px 11px}}
@media(max-height:480px){.gt-talk{min-height:70px}.gt-cat{width:64px}.gt-ctl{padding:4px}#gatito .gt-play{width:46px;height:46px}.gt-say{margin-bottom:6px;font-size:15px}.gt-board{padding:8px 14px}}
@media(prefers-reduced-motion:reduce){#gatito *{animation:none!important}.gt-on .gt-mouth{opacity:1}}
.gt-entry{display:flex;align-items:center;gap:14px;cursor:pointer;margin:0 0 14px;width:100%;text-align:left;font:inherit;color:inherit}.gt-entry .gt-cat{width:66px}`;
document.head.appendChild(css);

/* ---------- Reproductor ---------- */
const IC={x:'<svg viewBox="0 0 24 24"><path d="M6 4.600 12 10.600l6-6L19.400 6l-6 6 6 6-1.400 1.400-6-6-6 6L4.600 18l6-6-6-6z"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',prev:'<svg viewBox="0 0 24 24"><path d="M18 5v14L8 12zM5 5h2.500v14H5z"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M6 5v14l10-7zM16.500 5H19v14h-2.500z"/></svg>',von:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9zM15 8.500v7a4 4 0 0 0 0-7zM15 4.500v2a6 6 0 0 1 0 11v2a8 8 0 0 0 0-15z"/></svg>',voff:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9zM21.400 9.400 20 8l-2.300 2.300L15.400 8 14 9.400l2.300 2.300L14 14l1.400 1.400 2.300-2.300L20 15.400l1.400-1.400-2.300-2.300z"/></svg>'};
const RATES=[1,1.25,1.5,.8];
let W=0,C=[],ci=0,si=0,li=0,play=false,tok=0,tm=null,wake=null,muted=lsGet('conarem-gatito-voz','si')==='no',rate=+lsGet('conarem-gatito-vel','1')||1,pushed=false;
const box=document.createElement('div');box.id='gatito';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Video de la semana');document.body.appendChild(box);
const synth=window.speechSynthesis;
const voice=()=>vozDe(PET);
function hush(){tok++;clearTimeout(tm);try{synth.cancel()}catch(e){};box.classList.remove('gt-on')}
async function keepOn(v){try{if(v&&!wake&&navigator.wakeLock)wake=await navigator.wakeLock.request('screen');else if(!v&&wake){wake.release();wake=null}}catch(e){wake=null}}
function speak(text,done){const my=++tok,est=(900+text.length*68)/rate;let fin=false;const end=()=>{if(fin||my!==tok)return;fin=true;clearTimeout(tm);box.classList.remove('gt-on');tm=setTimeout(()=>{if(my===tok)done()},260)};
  box.classList.add('gt-on');clearTimeout(tm);
  if(muted||!synth){tm=setTimeout(end,est);return}
  let began=false;const u=new SpeechSynthesisUtterance(text),v=voice();if(v)u.voice=v;u.lang=v?v.lang:'es-ES';u.rate=rate;u.pitch=tono();
  u.onstart=()=>{if(my!==tok)return;began=true;clearTimeout(tm);tm=setTimeout(end,est*2.2+4000)};u.onend=end;u.onerror=e=>{if(my!==tok||fin)return;clearTimeout(tm);if(v&&!began&&!/interrupted|canceled|not-allowed/.test(e.error||'')&&!VZ.bad.has(v.voiceURI)&&voices().some(x=>x!==v&&usable(x))){VZ.bad.add(v.voiceURI);speak(text,done);return}tm=setTimeout(end,est)};
  box._u=u;// evita que el navegador descarte la frase
  // Si el aparato no arranca la voz, la clase sigue con el texto.
  tm=setTimeout(()=>{if(!began&&my===tok)tm=setTimeout(end,est)},2500);
  try{synth.cancel();synth.speak(u)}catch(e){tm=setTimeout(end,est)}}
const sc=()=>C[ci].sc[si];
const NUM={uno:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6};
const cap=t=>t.replace(/\bh C G\b/g,'hCG').replace(/\bI g ([AGME])\b/g,'Ig$1').replace(/\bT H uno\b/g,'Th1').replace(/\bT H dos\b/g,'Th2').replace(/\b([A-Z]) (?=[A-Z]\b)/g,'$1').replace(/\ba ve efe\b/g,'aVF').replace(/\ba ve ele\b/g,'aVL').replace(/\bve (uno|dos|tres|cuatro|cinco|seis)\b/gi,(m,n)=>'V'+NUM[n]).replace(/punto jota/g,'punto J');
function menu(){hush();play=false;keepOn(false);const s=seen(),R=C[0];
  box.innerHTML=`<div class="gt-top"><b>Semana ${W} con el ${pet().n}</b><button class="gt-ic" data-g="close" aria-label="Cerrar">${IC.x}</button></div><div class="gt-main"><div class="gt-menu"><div class="gt-hero"><div class="gt-cat">${pet().svg}</div><div><h2>¿Qué vemos hoy?</h2><p class="mute">Mirá primero el resumen y después las clases que más te cuesten. Se escucha con la voz de tu aparato: subí el volumen.</p></div></div>
  ${petPick()}${vozPanel()}${WEEKS.length>1?`<div class="gt-wk" role="group" aria-label="Elegir semana">${WEEKS.map(w=>`<button data-w="${w}" aria-pressed="${w===W}">Semana ${w}</button>`).join('')}</div>`:''}
  <button class="gt-res" data-c="0"><b>▶ Resumen de la semana ${s[W+'-0']?'✓':''}</b><span>En un par de minutos, con lo que más toman</span></button>
  <h3 style="margin:22px 0 0">Clases por tema</h3><div class="gt-list">${C.slice(1).map((c,i)=>{const w=c.sc.reduce((a,x)=>a+x.l.reduce((b,y)=>b+y.say.split(' ').length,0),0);return `<button data-c="${i+1}"><em>${c.e}</em><span><b>${esc(c.t)}</b><small>${Math.max(1,Math.round(w/135))} min${s[W+'-'+(i+1)]?' · ✓ vista':''}</small></span></button>`}).join('')}</div></div></div>`;
  $('[data-c]',box).focus({preventScroll:true})}
function open(c){ci=c;si=li=0;play=true;
  box.innerHTML=`<div class="gt-top"><button class="gt-ic" data-g="menu" aria-label="Volver a la lista"><svg viewBox="0 0 24 24"><path d="M15.500 4 7.500 12l8 8 1.500-1.500L10.500 12 17 5.500z"/></svg></button><b>${esc(C[c].t)}</b><button class="gt-ic" data-g="mute"></button><button class="gt-ic" data-g="close" aria-label="Cerrar">${IC.x}</button></div>
  <div class="gt-dots">${C[c].sc.map((x,i)=>`<button data-d="${i}" aria-label="Ir a: ${esc(x.t)}"><i></i></button>`).join('')}</div>
  <div class="gt-board" aria-live="off"></div><div class="gt-talk"><div class="gt-cat">${pet().svg}</div><div class="gt-say"></div></div>
  <div class="gt-ctl"><button class="gt-txt" data-g="rate" aria-label="Velocidad"></button><button class="gt-ic" data-g="prev" aria-label="Anterior">${IC.prev}</button><button class="gt-ic gt-play" data-g="play"></button><button class="gt-ic" data-g="next" aria-label="Siguiente">${IC.next}</button><button class="gt-txt" data-g="again" aria-label="Repetir la frase">↻</button></div>`;
  keepOn(true);scene()}
function ctl(){const p=$('[data-g=play]',box),m=$('[data-g=mute]',box);if(!p)return;p.innerHTML=play?IC.pause:IC.play;p.setAttribute('aria-label',play?'Pausa':'Seguir');m.innerHTML=muted?IC.voff:IC.von;m.setAttribute('aria-label',muted?'Activar la voz':'Silenciar la voz');$('[data-g=rate]',box).textContent=String(rate).replace('.',',')+'×';box.classList.toggle('pz',!play)}
function scene(){const s=sc(),b=$('.gt-board',box);li=0;b.innerHTML=`<h2>${esc(s.t)}</h2><div class="gt-draw">${draw(s.d)}</div><ul class="gt-notes">${s.l.map((x,i)=>x.note?`<li data-n="${i}">${esc(x.note)}${x.ex?` <span class="gt-ex">${esc(x.ex)}</span>`:''}</li>`:'').join('')}</ul>`;b.scrollTop=0;
  box.querySelectorAll('.gt-dots button').forEach((d,i)=>d.classList.toggle('d',i<=si));line()}
function line(){const s=sc(),x=s.l[li];$('.gt-say',box).textContent=cap(greet(x.say,pet().n));box.querySelectorAll('.gt-notes li').forEach(e=>{const n=+e.dataset.n;e.classList.toggle('v',n<=li);e.classList.toggle('now',n===li)});
  const now=$('.gt-notes li.now',box),b=$('.gt-board',box);if(now&&now.offsetTop+now.offsetHeight>b.scrollTop+b.clientHeight)b.scrollTo({top:now.offsetTop-b.clientHeight/2,behavior:'smooth'});
  ctl();if(play)speak(greet(x.say,pet().voz),adv);else hush()}
function adv(){if(li<sc().l.length-1){li++;line()}else if(si<C[ci].sc.length-1){si++;const my=tok;tm=setTimeout(()=>{if(my===tok)scene()},500)}else finish()}
function finish(){hush();play=false;keepOn(false);const s=seen();s[W+'-'+ci]=1;lsSet('conarem-gatito',JSON.stringify(s));const n=C[ci+1];
  $('.gt-board',box).innerHTML=`<div class="gt-end"><h2>¡Clase terminada! 🐾</h2>${n?`<button class="btn pri" data-c="${ci+1}">Siguiente: ${esc(n.t)}</button>`:''}<button class="btn" data-c="${ci}">Verla otra vez</button><button class="btn" data-g="menu">Todas las clases</button></div>`;
  $('.gt-say',box).textContent=n?pet().ok:pet().fin;ctl();li=sc().l.length-1;box.dataset.end='1'}
function go(d){delete box.dataset.end;hush();const m=si+d;if(d<0&&li>0){li=0;scene();return}if(m<0){scene();return}if(m>=C[ci].sc.length){finish();return}si=m;scene()}
function close(){hush();play=false;keepOn(false);box.classList.remove('on');box.innerHTML='';document.documentElement.style.overflow='';if(pushed){pushed=false;history.back()}repaint()}
function setPet(k){if(!PETS[k])return;PET=k;lsSet('conarem-video-doc',k)}
const TX={},load=w=>TX[w]?Promise.resolve(TX[w]):fetch(`gatito/s${w}.txt`).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>TX[w]=parse(t));
function start(w,sw,ci){load(w).then(c=>{C=c;W=w;box.classList.add('on');document.documentElement.style.overflow='hidden';if(!sw)try{history.pushState({gatito:1},'',location.href);pushed=true}catch(e){}if(ci!==undefined){open(ci);return}menu();const mn=$('.gt-main',box);if(mn)mn.scrollTop=0}).catch(()=>alert('No se pudo abrir la clase. Probá de nuevo con internet.'))}
window.addEventListener('popstate',()=>{if(box.classList.contains('on')){pushed=false;close()}});
box.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;e.stopPropagation();if(vozClick(e,()=>{const m=$('.gt-main',box),y=m?m.scrollTop:0;menu();$('.gt-main',box).scrollTop=y}))return;const d=t.dataset;
  if(d.pet){setPet(d.pet);menu();return}
  if(d.w){if(+d.w!==W)start(+d.w,true);return}
  if(d.c!==undefined){delete box.dataset.end;hush();open(+d.c);return}if(d.d!==undefined){delete box.dataset.end;hush();si=+d.d;scene();return}
  switch(d.g){case 'close':close();break;case 'menu':delete box.dataset.end;menu();break;case 'prev':go(box.dataset.end?0:-1);break;case 'next':if(!box.dataset.end)go(1);break;
  case 'play':if(box.dataset.end){delete box.dataset.end;open(ci);break}play=!play;keepOn(play);if(play)line();else{hush();ctl()}break;
  case 'again':if(box.dataset.end)break;play=true;hush();line();break;
  case 'mute':muted=!muted;lsSet('conarem-gatito-voz',muted?'no':'si');if(play){hush();line()}else ctl();break;
  case 'rate':rate=RATES[(RATES.indexOf(rate)+1)%RATES.length];lsSet('conarem-gatito-vel',rate);if(play){hush();line()}else ctl();break}});
document.addEventListener('keydown',e=>{if(!box.classList.contains('on'))return;if(e.key==='Escape')close();else if(e.key==='ArrowRight'&&play)go(1);else if(e.key==='ArrowLeft'&&play)go(-1);else return;e.stopImmediatePropagation()},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&play&&box.classList.contains('on')){play=false;hush();keepOn(false);ctl()}});

/* ---------- Apartado Videos ---------- */
const MAT=w=>[['🔪','Cirugía'],['🫀','Medicina Interna'],['👶','Pediatría'],['🤰','Ginecobstetricia']][w%4];
window.videosPage=()=>{const s=seen();return `<h1>🎬 Videos</h1><p class="mute" style="max-width:64ch">Clases animadas con voz, con lo que ya salió en los exámenes. Elegí quién te explica.</p>${petPick()}${vozPanel()}
  <div class="gt-vw">${WEEKS.map(w=>{const[e,m]=MAT(w),c=TX[w],n=c?c.length-1:0,v=c?c.slice(1).filter((x,i)=>s[w+'-'+(i+1)]).length:0;return `<div class="card"><b class="gt-vt">${e} Semana ${w}</b><span class="mute small">${m}${n?` · ${n} clases${v?` · viste ${v}`:''}`:''}</span><div class="prog"><i style="width:${n?v/n*100:0}%"></i></div><div class="gt-wk"><button class="gt-go" data-vid="${w}|0">▶ Resumen${s[w+'-0']?' ✓':''}</button><button data-vid="${w}">Clases por tema</button></div></div>`}).join('')}</div>`};
function repaint(){if(location.hash==='#videos'){const a=$('#app');if(a)a.innerHTML=window.videosPage()}}
const preload=()=>{if(location.hash==='#videos'&&WEEKS.some(w=>!TX[w]))Promise.all(WEEKS.map(w=>load(w).catch(()=>{}))).then(repaint)};
document.addEventListener('click',e=>{if(e.target.closest('#app')&&vozClick(e,repaint))return;const p=e.target.closest('#app [data-pet]');if(p){setPet(p.dataset.pet);repaint();$(`#app [data-pet="${PET}"]`)?.focus({preventScroll:true});return}
  const v=e.target.closest('[data-vid]');if(v){const[w,c]=v.dataset.vid.split('|');start(+w,false,c===undefined?undefined:+c)}});
try{let vt;synth&&synth.addEventListener('voiceschanged',()=>{clearTimeout(vt);vt=setTimeout(()=>{if(box.classList.contains('on')){if($('.gt-menu',box)&&!$('.gt-vz',box)?.open)menu()}else repaint()},200)});voices()}catch(e){}
window.addEventListener('hashchange',()=>{if(!box.classList.contains('on')&&box._u&&!play){try{if(synth.speaking)synth.cancel()}catch(e){}}preload()});preload();repaint();

/* ---------- Entradas desde Repaso ---------- */
function entry(){if(location.hash!=='#repaso')return;const app=$('#app');if(!app||app.querySelector('.gt-entry'))return;const h=app.querySelector('h1');if(!h)return;
  const m=h.textContent.match(/^\D*Semana (\d+)\b/i),list=/Repaso antes/i.test(h.textContent),w=m?+m[1]:0;if(!list&&!WEEKS.includes(w))return;
  const after=list&&h.nextElementSibling?h.nextElementSibling:h;
  after.insertAdjacentHTML('afterend',list?`<a class="card gt-entry" href="#videos" style="text-decoration:none"><span class="gt-cat">${pet().svg}</span><span><b>🎬 Videos de cada semana</b><br><span class="mute small">El Doctor Meow o el Dogtor te explican, con voz y dibujos: semanas ${WEEKS[0]} a ${WEEKS[WEEKS.length-1]}</span></span></a>`:`<button class="card gt-entry" data-gatito="${w}"><span class="gt-cat">${pet().svg}</span><span><b>El ${pet().n} te explica la semana ${w}</b><br><span class="mute small">Clases animadas con voz: un resumen corto y clases cortas, tema por tema</span></span></button>`)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-gatito]');if(t)start(+t.dataset.gatito)});
const app=$('#app');if(app)new MutationObserver(entry).observe(app,{childList:true});entry();
window.addEventListener('hashchange',()=>setTimeout(entry,50));
})();
