/* El gatito explica la semana: clases animadas con voz. Los guiones están en gatito/s<semana>.txt */
(()=>{
const WEEKS=[1];// semanas que ya tienen guion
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
  default:return every((t,r)=>P(t,r)+Q(t,r)+T(t,r),800)}}
const EL={// etiquetas: [texto, ms, mV, color]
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
const DRAW={ecg,heart,art,aorta,cards,scale,steps};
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
.gt-mouth{opacity:0}.gt-on .gt-mouth{animation:gtmouth .28s infinite alternate;transform-origin:75px 85px}.gt-on .gt-shut{opacity:0}.gt-on .gt-head{animation:gthead 1.7s infinite ease-in-out;transform-origin:75px 104px}.gt-on .gt-arm{animation:gtarm 1.3s infinite alternate ease-in-out;transform-origin:106px 118px}
.gt-tail{animation:gtarm 2s infinite alternate ease-in-out;transform-origin:112px 146px}.gt-eyes{animation:gtblink 4.200s infinite;transform-origin:75px 66px}
.gt-sweep{animation:gtsweep 3.200s linear both}.gt-beat{animation:gtbeat 1s infinite;transform-origin:212px 120px}.gt-pulse{animation:gtpulse 1.200s infinite alternate ease-in-out;transform-box:fill-box;transform-origin:center}.gt-flow{stroke-dasharray:9 12;animation:gtflow 1s linear infinite}.gt-cell{animation:gtcell 5s linear infinite}.gt-narrow .gt-cell{animation-name:gtcelln}.gt-stop .gt-cell{animation-name:gtcells}
#gatito.pz .gt-draw *{animation-play-state:paused!important}
@keyframes gtpop{from{opacity:0;transform:translateY(12px)}}@keyframes gtmouth{from{opacity:1;transform:scaleY(.25)}to{opacity:1;transform:scaleY(1)}}@keyframes gthead{0%,100%{transform:rotate(-2.500deg)}50%{transform:rotate(3deg)}}@keyframes gtarm{from{transform:rotate(-7deg)}to{transform:rotate(9deg)}}@keyframes gtblink{0%,94%,100%{transform:none}97%{transform:scaleY(.08)}}
@keyframes gtsweep{from{width:0}to{width:420px}}@keyframes gtbeat{0%,45%,100%{transform:none}15%{transform:scale(.955)}28%{transform:scale(1.012)}}@keyframes gtpulse{from{transform:scale(.95)}to{transform:scale(1.050)}}@keyframes gtflow{to{stroke-dashoffset:-21}}
@keyframes gtcell{from{transform:translate(-20px,calc(var(--y)*2))}to{transform:translate(440px,calc(var(--y)*2))}}@keyframes gtcelln{0%{transform:translate(-20px,calc(var(--y)*2))}28%{transform:translate(110px,calc(var(--y)*2))}44%,56%{transform:translate(212px,calc(var(--y)*.35 + 27px))}72%{transform:translate(320px,calc(var(--y)*2))}100%{transform:translate(440px,calc(var(--y)*2))}}@keyframes gtcells{0%{transform:translate(-20px,calc(var(--y)*2))}70%,100%{transform:translate(calc(150px + var(--y)),calc(var(--y)*1.300))}}
@media(max-width:700px),(orientation:portrait){.gt-board{grid-template-columns:1fr;grid-template-rows:auto auto auto;align-content:safe center;gap:12px;padding:12px 14px;margin:8px 10px 0}.gt-draw>svg{max-height:27vh}.gt-notes{align-self:start}.gt-talk{min-height:104px;padding:6px 10px 0;gap:8px}.gt-say{margin-bottom:10px;padding:9px 12px}}
@media(max-width:700px){.gt-cat{width:84px}.gt-ctl{gap:8px}.gt-ctl .gt-txt{min-width:48px;padding:0 8px}.gt-card{padding:8px 10px}.gt-scale div,.gt-steps li{padding:8px 11px}}
@media(max-height:480px){.gt-talk{min-height:70px}.gt-cat{width:64px}.gt-ctl{padding:4px}#gatito .gt-play{width:46px;height:46px}.gt-say{margin-bottom:6px;font-size:15px}.gt-board{padding:8px 14px}}
@media(prefers-reduced-motion:reduce){#gatito *{animation:none!important}.gt-on .gt-mouth{opacity:1}}
.gt-entry{display:flex;align-items:center;gap:14px;cursor:pointer;margin:0 0 14px;width:100%;text-align:left;font:inherit;color:inherit}.gt-entry .gt-cat{width:66px}`;
document.head.appendChild(css);

/* ---------- Reproductor ---------- */
const IC={x:'<svg viewBox="0 0 24 24"><path d="M6 4.600 12 10.600l6-6L19.400 6l-6 6 6 6-1.400 1.400-6-6-6 6L4.600 18l6-6-6-6z"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',prev:'<svg viewBox="0 0 24 24"><path d="M18 5v14L8 12zM5 5h2.500v14H5z"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M6 5v14l10-7zM16.500 5H19v14h-2.500z"/></svg>',von:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9zM15 8.500v7a4 4 0 0 0 0-7zM15 4.500v2a6 6 0 0 1 0 11v2a8 8 0 0 0 0-15z"/></svg>',voff:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9zM21.400 9.400 20 8l-2.300 2.300L15.400 8 14 9.400l2.300 2.300L14 14l1.400 1.400 2.300-2.300L20 15.400l1.400-1.400-2.300-2.300z"/></svg>'};
const RATES=[1,1.25,1.5,.8];
let W=0,C=[],ci=0,si=0,li=0,play=false,tok=0,tm=null,wake=null,muted=lsGet('conarem-gatito-voz','si')==='no',rate=+lsGet('conarem-gatito-vel','1')||1,pushed=false;
const box=document.createElement('div');box.id='gatito';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Clase con el gatito');document.body.appendChild(box);
const synth=window.speechSynthesis;
function voice(){try{const v=synth.getVoices(),r=/^es[-_](PY|AR|419|MX|US)/i;return v.find(x=>r.test(x.lang)&&/enhanced|premium|mejorad|natural/i.test(x.name))||v.find(x=>r.test(x.lang))||v.find(x=>/^es/i.test(x.lang))}catch(e){return null}}
function hush(){tok++;clearTimeout(tm);try{synth.cancel()}catch(e){};box.classList.remove('gt-on')}
async function keepOn(v){try{if(v&&!wake&&navigator.wakeLock)wake=await navigator.wakeLock.request('screen');else if(!v&&wake){wake.release();wake=null}}catch(e){wake=null}}
function speak(text,done){const my=++tok,est=(900+text.length*68)/rate;let fin=false;const end=()=>{if(fin||my!==tok)return;fin=true;clearTimeout(tm);box.classList.remove('gt-on');tm=setTimeout(()=>{if(my===tok)done()},260)};
  box.classList.add('gt-on');clearTimeout(tm);
  if(muted||!synth){tm=setTimeout(end,est);return}
  let began=false;const u=new SpeechSynthesisUtterance(text),v=voice();if(v)u.voice=v;u.lang=v?v.lang:'es-ES';u.rate=rate;u.pitch=1.2;
  u.onstart=()=>{if(my!==tok)return;began=true;clearTimeout(tm);tm=setTimeout(end,est*2.2+4000)};u.onend=end;u.onerror=()=>{if(my!==tok||fin)return;clearTimeout(tm);tm=setTimeout(end,est)};
  box._u=u;// evita que el navegador descarte la frase
  // Si el aparato no arranca la voz, la clase sigue con el texto.
  tm=setTimeout(()=>{if(!began&&my===tok)tm=setTimeout(end,est)},2500);
  try{synth.cancel();synth.speak(u)}catch(e){tm=setTimeout(end,est)}}
const sc=()=>C[ci].sc[si];
const NUM={uno:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6};
const cap=t=>t.replace(/\b([A-Z]) (?=[A-Z]\b)/g,'$1').replace(/\ba ve efe\b/g,'aVF').replace(/\ba ve ele\b/g,'aVL').replace(/\bve (uno|dos|tres|cuatro|cinco|seis)\b/gi,(m,n)=>'V'+NUM[n]).replace(/punto jota/g,'punto J');
function menu(){hush();play=false;keepOn(false);const s=seen(),R=C[0];
  box.innerHTML=`<div class="gt-top"><b>Semana ${W} con el gatito</b><button class="gt-ic" data-g="close" aria-label="Cerrar">${IC.x}</button></div><div class="gt-main"><div class="gt-menu"><div class="gt-hero"><div class="gt-cat">${CAT}</div><div><h2>¿Qué vemos hoy?</h2><p class="mute">Mirá primero el resumen y después las clases que más te cuesten. Se escucha con la voz de tu aparato: subí el volumen.</p></div></div>
  <button class="gt-res" data-c="0"><b>▶ Resumen de la semana ${s[W+'-0']?'✓':''}</b><span>Unos 2 minutos, con lo que más toman</span></button>
  <h3 style="margin:22px 0 0">Clases por tema</h3><div class="gt-list">${C.slice(1).map((c,i)=>{const w=c.sc.reduce((a,x)=>a+x.l.reduce((b,y)=>b+y.say.split(' ').length,0),0);return `<button data-c="${i+1}"><em>${c.e}</em><span><b>${esc(c.t)}</b><small>${Math.max(1,Math.round(w/135))} min${s[W+'-'+(i+1)]?' · ✓ vista':''}</small></span></button>`}).join('')}</div></div></div>`;
  $('[data-c]',box).focus({preventScroll:true})}
function open(c){ci=c;si=li=0;play=true;
  box.innerHTML=`<div class="gt-top"><button class="gt-ic" data-g="menu" aria-label="Volver a la lista"><svg viewBox="0 0 24 24"><path d="M15.500 4 7.500 12l8 8 1.500-1.500L10.500 12 17 5.500z"/></svg></button><b>${esc(C[c].t)}</b><button class="gt-ic" data-g="mute"></button><button class="gt-ic" data-g="close" aria-label="Cerrar">${IC.x}</button></div>
  <div class="gt-dots">${C[c].sc.map((x,i)=>`<button data-d="${i}" aria-label="Ir a: ${esc(x.t)}"><i></i></button>`).join('')}</div>
  <div class="gt-board" aria-live="off"></div><div class="gt-talk"><div class="gt-cat">${CAT}</div><div class="gt-say"></div></div>
  <div class="gt-ctl"><button class="gt-txt" data-g="rate" aria-label="Velocidad"></button><button class="gt-ic" data-g="prev" aria-label="Anterior">${IC.prev}</button><button class="gt-ic gt-play" data-g="play"></button><button class="gt-ic" data-g="next" aria-label="Siguiente">${IC.next}</button><button class="gt-txt" data-g="again" aria-label="Repetir la frase">↻</button></div>`;
  keepOn(true);scene()}
function ctl(){const p=$('[data-g=play]',box),m=$('[data-g=mute]',box);if(!p)return;p.innerHTML=play?IC.pause:IC.play;p.setAttribute('aria-label',play?'Pausa':'Seguir');m.innerHTML=muted?IC.voff:IC.von;m.setAttribute('aria-label',muted?'Activar la voz':'Silenciar la voz');$('[data-g=rate]',box).textContent=String(rate).replace('.',',')+'×';box.classList.toggle('pz',!play)}
function scene(){const s=sc(),b=$('.gt-board',box);li=0;b.innerHTML=`<h2>${esc(s.t)}</h2><div class="gt-draw">${draw(s.d)}</div><ul class="gt-notes">${s.l.map((x,i)=>x.note?`<li data-n="${i}">${esc(x.note)}${x.ex?` <span class="gt-ex">${esc(x.ex)}</span>`:''}</li>`:'').join('')}</ul>`;b.scrollTop=0;
  box.querySelectorAll('.gt-dots button').forEach((d,i)=>d.classList.toggle('d',i<=si));line()}
function line(){const s=sc(),x=s.l[li];$('.gt-say',box).textContent=cap(x.say);box.querySelectorAll('.gt-notes li').forEach(e=>{const n=+e.dataset.n;e.classList.toggle('v',n<=li);e.classList.toggle('now',n===li)});
  const now=$('.gt-notes li.now',box),b=$('.gt-board',box);if(now&&now.offsetTop+now.offsetHeight>b.scrollTop+b.clientHeight)b.scrollTo({top:now.offsetTop-b.clientHeight/2,behavior:'smooth'});
  ctl();if(play)speak(x.say,adv);else hush()}
function adv(){if(li<sc().l.length-1){li++;line()}else if(si<C[ci].sc.length-1){si++;const my=tok;tm=setTimeout(()=>{if(my===tok)scene()},500)}else finish()}
function finish(){hush();play=false;keepOn(false);const s=seen();s[W+'-'+ci]=1;lsSet('conarem-gatito',JSON.stringify(s));const n=C[ci+1];
  $('.gt-board',box).innerHTML=`<div class="gt-end"><h2>¡Clase terminada! 🐾</h2>${n?`<button class="btn pri" data-c="${ci+1}">Siguiente: ${esc(n.t)}</button>`:''}<button class="btn" data-c="${ci}">Verla otra vez</button><button class="btn" data-g="menu">Todas las clases</button></div>`;
  $('.gt-say',box).textContent=n?'¡Bien ahí! ¿Seguimos con la próxima?':'¡Terminaste la semana! Me gané un atún.';ctl();li=sc().l.length-1;box.dataset.end='1'}
function go(d){delete box.dataset.end;hush();const m=si+d;if(d<0&&li>0){li=0;scene();return}if(m<0){scene();return}if(m>=C[ci].sc.length){finish();return}si=m;scene()}
function close(){hush();play=false;keepOn(false);box.classList.remove('on');box.innerHTML='';document.documentElement.style.overflow='';if(pushed){pushed=false;history.back()}}
function start(w){fetch(`gatito/s${w}.txt`).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{C=parse(t);W=w;box.classList.add('on');document.documentElement.style.overflow='hidden';try{history.pushState({gatito:1},'',location.href);pushed=true}catch(e){}menu()}).catch(()=>alert('No se pudo abrir la clase. Probá de nuevo con internet.'))}
window.addEventListener('popstate',()=>{if(box.classList.contains('on')){pushed=false;close()}});
box.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;e.stopPropagation();const d=t.dataset;
  if(d.c!==undefined){delete box.dataset.end;hush();open(+d.c);return}if(d.d!==undefined){delete box.dataset.end;hush();si=+d.d;scene();return}
  switch(d.g){case 'close':close();break;case 'menu':delete box.dataset.end;menu();break;case 'prev':go(box.dataset.end?0:-1);break;case 'next':if(!box.dataset.end)go(1);break;
  case 'play':if(box.dataset.end){delete box.dataset.end;open(ci);break}play=!play;keepOn(play);if(play)line();else{hush();ctl()}break;
  case 'again':if(box.dataset.end)break;play=true;hush();line();break;
  case 'mute':muted=!muted;lsSet('conarem-gatito-voz',muted?'no':'si');if(play){hush();line()}else ctl();break;
  case 'rate':rate=RATES[(RATES.indexOf(rate)+1)%RATES.length];lsSet('conarem-gatito-vel',rate);if(play){hush();line()}else ctl();break}});
document.addEventListener('keydown',e=>{if(!box.classList.contains('on'))return;if(e.key==='Escape')close();else if(e.key==='ArrowRight'&&play)go(1);else if(e.key==='ArrowLeft'&&play)go(-1);else return;e.stopImmediatePropagation()},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&play&&box.classList.contains('on')){play=false;hush();keepOn(false);ctl()}});

/* ---------- Entradas desde Repaso ---------- */
function entry(){if(location.hash!=='#repaso')return;const app=$('#app');if(!app||app.querySelector('.gt-entry'))return;const h=app.querySelector('h1');if(!h)return;
  const m=h.textContent.match(/^\s*Semana (\d+)\b/),list=/Repaso antes/.test(h.textContent),w=m?+m[1]:list?WEEKS[0]:0;if(!WEEKS.includes(w))return;
  const after=list&&h.nextElementSibling?h.nextElementSibling:h;
  after.insertAdjacentHTML('afterend',`<button class="card gt-entry" data-gatito="${w}"><span class="gt-cat">${CAT}</span><span><b>El gatito te explica la semana ${w}</b><br><span class="mute small">Clases animadas con voz: un resumen de 2 minutos y ${w===1?'16 ':''}clases cortas, tema por tema</span></span></button>`)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-gatito]');if(t)start(+t.dataset.gatito)});
const app=$('#app');if(app)new MutationObserver(entry).observe(app,{childList:true});entry();
window.addEventListener('hashchange',()=>setTimeout(entry,50));
})();
