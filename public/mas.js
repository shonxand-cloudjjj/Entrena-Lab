/* Plegar todo, semanas leídas, tests y escalas, crecimiento y desarrollo */
(()=>{
const {esc,SHORT,WKL,peOpen,today,fmtD,cpWeeks,cpWkN,ans,shuffle}=EL;
const css=document.createElement('style');css.textContent=`
#plegar{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translate(-50%,90px);z-index:90;max-width:min(62vw,340px);min-height:44px;padding:8px 18px;border:2px solid #fff;border-radius:999px;background:#1f1630;color:#fff;font:700 15px/1.2 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.3);cursor:pointer;opacity:0;pointer-events:none;transition:transform .2s,opacity .2s;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#plegar.on{transform:translate(-50%,0);opacity:1;pointer-events:auto}
@media(prefers-reduced-motion:reduce){#plegar{transition:none}}
.mbar{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.sec2{border-top:1px solid var(--line,#ddd);margin:10px 0}
.sec2>summary,.cprw>summary,.tst>summary,.cdet>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:12px 4px;min-height:48px}
.sec2>summary::-webkit-details-marker,.cprw>summary::-webkit-details-marker,.tst>summary::-webkit-details-marker,.cdet>summary::-webkit-details-marker{display:none}
.sec2>summary>h2{margin:0!important;flex:1;min-width:0}
.sec2>summary::after,.cprw>summary::after,.tst>summary::after,.cdet>summary::after{content:'▾';font-size:18px;margin-left:auto;flex:0 0 auto;transition:transform .15s}
.sec2:not([open])>summary::after,.cprw:not([open])>summary::after,.tst:not([open])>summary::after,.cdet:not([open])>summary::after{transform:rotate(-90deg)}
.cprw{border:1px solid var(--line,#ddd);border-radius:14px;margin:8px 0;padding:0 10px}.cprw.ok{border-color:#10b981;background:#10b98114}.cprw.sig{border-width:2px;border-color:var(--pri,#8b1538)}
.cprw .cpchk[aria-pressed=true]{background:#10b981;border-color:#10b981;color:#fff}.cprw>summary>.sbody{flex:1;min-width:0;overflow-wrap:anywhere}.cprw .cptask.ok .sbody b{text-decoration:none;opacity:1}.cprw .prog{margin-top:6px}
.tst,.cdet{border:1px solid var(--line,#ddd);border-radius:14px;margin:8px 0;padding:0 12px}.tst>summary>span,.cdet>summary>span{flex:1;min-width:0;overflow-wrap:anywhere}
.tst p,.cdet p{margin:0 0 10px;line-height:1.55;overflow-wrap:anywhere}.tst ul{margin:0 0 10px;padding-left:20px;line-height:1.55}.tst .exa{font-weight:700}.tst .de{font-size:13px;opacity:.75;margin:-4px 0 10px}
.cdet .cdet{border-style:dashed}`;document.head.appendChild(css);

/* ---------- botón que flota y cierra lo que tenés abierto ---------- */
const bt=document.createElement('button');bt.id='plegar';bt.type='button';document.body.appendChild(bt);let blanco=null,raf=0;
const hoja=()=>[...document.querySelectorAll('[role=dialog].on')].filter(e=>e.offsetHeight).pop()||null;
const cab=d=>d.matches('details')?d.querySelector(':scope>summary'):d.querySelector(':scope>.wkhead');
function busca(){const h=hoja(),z=h||document.getElementById('app');if(!z)return null;
  const p=document.getElementById('app').dataset.page;if(!h&&(p==='examen'||p==='resultado'||p==='repaso'&&EL.RW))return null;
  const top=h?Math.max(0,(h.querySelector('.clvbox')||h).getBoundingClientRect().top):Math.max(0,document.querySelector('header')?.getBoundingClientRect().bottom||0),y=innerHeight*.4;let m=null;
  z.querySelectorAll('details[open],.wk.open').forEach(d=>{const r=d.getBoundingClientRect();if(r.height<innerHeight*.45||r.top>y||r.bottom<y)return;const c=cab(d);if(!c||c.getBoundingClientRect().bottom>top+4)return;m=d});return m}
function ve(){raf=0;blanco=busca();if(blanco){const c=cab(blanco),t=((c.querySelector('b,h2,.pet')||c).textContent||'').trim().replace(/\s+/g,' ');bt.textContent='▲ Plegar '+(t.length>26?t.slice(0,25).trim()+'…':t);bt.setAttribute('aria-label','Plegar '+t)}bt.classList.toggle('on',!!blanco)}
const pide=()=>{if(!raf)raf=requestAnimationFrame(ve)};
addEventListener('scroll',pide,{passive:true,capture:true});addEventListener('resize',pide);document.addEventListener('toggle',pide,true);document.addEventListener('click',()=>setTimeout(pide,60));
bt.addEventListener('click',e=>{e.stopPropagation();const d=blanco;if(!d||!d.isConnected){pide();return}const c=cab(d);
  if(d.matches('details')){d.open=false;const top=(hoja()?20:Math.max(0,document.querySelector('header')?.getBoundingClientRect().bottom||0))+12;d.style.scrollMarginTop=top+'px';d.scrollIntoView({block:'start',behavior:'instant'})}
  else{const k=[...c.attributes].find(a=>a.name.startsWith('data-'));c.click();const n=k&&document.querySelector(`.wkhead[${k.name}="${CSS.escape(k.value)}"]`);if(n){n.style.scrollMarginTop='20px';n.scrollIntoView({block:'start',behavior:'instant'})}}
  pide()});

/* ---------- plegar y desplegar todo ---------- */
const barra=()=>'<div class="mbar"><button class="chip small" data-mall="0">📁 Plegar todo</button><button class="chip small" data-mall="1">📂 Desplegar</button></div>';
document.addEventListener('click',e=>{const b=e.target.closest('[data-mall]');if(!b)return;const on=b.dataset.mall==='1',z=b.closest('[role=dialog]')||document.getElementById('app');
  z.querySelectorAll('details').forEach(d=>{if(!on)d.open=false;else if(!d.parentElement.closest('details'))d.open=true})});
function arma(t,k,def,cls){const d=document.createElement('details');d.className=cls||'sec2';d.dataset.fk=k;d.open=peOpen(k,def);const s=document.createElement('summary');s.innerHTML=t;d.appendChild(s);return d}
/* cada título de la página pasa a ser desplegable */
function titulos(h){const app=document.getElementById('app');const L=[...app.children].filter(e=>e.tagName==='H2');if(!L.length)return;
  L.forEach((t,i)=>{const d=arma('','h2:'+h+':'+t.textContent.replace(/\d+\/\d+/,'').trim(),h==='anios'||h==='gineco'?i===0:1);t.before(d);d.firstChild.appendChild(t);let n;while((n=d.nextSibling)&&!(n.nodeType===1&&n.tagName==='H2'))d.appendChild(n)});
  if(L.length>1)app.querySelector('.sec2').insertAdjacentHTML('beforebegin',barra())}
/* la lista para memorizar, por grupos */
function grupos(){const m=document.querySelector('#app .memo');if(!m||m.children.length<8)return;const G={};[...m.children].forEach(c=>{const k=(c.querySelector('.mute')?.textContent||'Otros').split(' · ')[0].trim();(G[k]=G[k]||[]).push(c)});
  const ks=Object.keys(G),q=(document.getElementById('mq')?.value||'').trim();ks.forEach((k,i)=>{const d=arma(`<b>${esc(k)}</b> <span class="mute small">${G[k].length}</span>`,'mg:'+k,ks.length===1||i===0);if(q){d.open=true;delete d.dataset.fk}const w=document.createElement('div');w.className='memo';G[k].forEach(c=>w.appendChild(c));d.appendChild(w);m.appendChild(d)});
  m.className='';if(ks.length>1)m.insertAdjacentHTML('beforebegin',barra())}

/* ---------- plan de estudio ---------- */
function semana(W,L,sig){const n=cpWkN(W),t=W.h.length,ok=n===t,w=W.wk;
  return `<details class="cprw ${ok?'ok':sig?'sig':''}" id="cprw-${w}" data-fk="cprw:${w}" ${peOpen('cprw:'+w,0)?'open':''}><summary><button class="cpchk" data-cpwk="${w}" aria-pressed="${ok}" aria-label="${ok?'Quitar':'Marcar'} toda la ${esc(WKL(w))}">${ok?'✓':''}</button><span class="sbody"><b>${sig?'👉 Sigue: ':''}${WKL(w)}${ok?' · leída':''}</b><br><span class="mute small">${esc(SHORT[W.s]||W.s)} · ${n} de ${t} temas</span>${n&&!ok?`<span class="prog" style="display:block"><i style="width:${n/t*100}%"></i></span>`:''}</span></summary>
  ${W.h.map((x,i)=>{const id='t'+w+'|'+i,o=!!EL.CPDONE[id],v=L[id];return `<div class="cptask ${o?'ok':''}"><button class="cpchk" data-cpx="${id}" aria-pressed="${o}" aria-label="Marcar como leído">${o?'✓':''}</button><span class="sbody"><b>📘 ${esc(x)}</b>${o&&v&&v.at?`<br><span class="mute small">Marcado el ${fmtD(v.at).toLowerCase()}</span>`:''}</span><button class="chip small" data-tbgo="${w}|${i}">Leer</button></div>`}).join('')}
  <div class="row" style="gap:6px;padding:10px 0"><button class="chip small" data-wtest="${w}">📝 Test de la semana</button></div></details>`}
window.cpYa=function(){const WS=cpWeeks(),L=clGet(),nx=WS.find(W=>cpWkN(W)<W.h.length),arr=WS.filter(W=>W===nx||cpWkN(W)),rest=WS.filter(W=>!arr.includes(W)),full=arr.filter(W=>cpWkN(W)===W.h.length).length,F={};
  Object.keys(EL.CPDONE).forEach(id=>{const m=id.match(/^t(\d+)\|(\d+)$/),v=L[id];if(!v&&!m)return;if(!v&&Object.keys(L).some(k=>k.startsWith(id+'~')&&EL.CPDONE[k]))return;const W=m&&EL.RI.find(w=>w.wk===+m[1]);if(!v&&!W)return;
    const w=(id.match(/^t(\d+)\|/)||[])[1],k=v&&v.at||'';(F[k]=F[k]||[]).push(`<div class="cptask ok"><button class="cpchk" data-cpx="${esc(id)}" aria-pressed="true" aria-label="Quitar de lo realizado">✓</button><span class="sbody"><b>${v&&v.ti||'📘 '+esc(W.h[+m[2]]||'Tema')}</b>${w?`<br><span class="mute small">${WKL(+w)}</span>`:''}</span></div>`)});
  const ks=Object.keys(F).sort().reverse(),n=ks.reduce((a,k)=>a+F[k].length,0);
  return `<details class="card cpcfg" id="cpsem" data-fk="cp:sem" ${peOpen('cp:sem',1)?'open':''}><summary><b>📚 Semanas que ya leíste</b> <span class="mute small">· ${full} de ${WS.length}</span></summary>
   <p class="small mute" style="margin:8px 0">Tocá una semana para ver sus temas. Con el cuadrito marcás la semana entera.</p>${arr.map(W=>semana(W,L,W===nx)).join('')}
   ${rest.length?`<details class="cpspl" id="cprest" data-fk="cp:rest" style="margin:10px 0" ${peOpen('cp:rest',0)?'open':''}><summary><b>Las que faltan</b> <span class="mute small">· ${rest.length}</span></summary>${rest.map(W=>semana(W,L)).join('')}</details>`:'<p><b>🎉 ¡Leíste todo el cursillo!</b></p>'}</details>
  <details class="card cpcfg cpya" id="cpya" data-fk="cp:ya2" ${peOpen('cp:ya2',0)?'open':''}><summary><b>✅ Actividades ya realizadas</b> <span class="mute small">· ${n}</span></summary>${n?ks.map((k,i)=>`<details class="cpday" id="cpf-${k||'antes'}" data-fk="cpf:${k||'antes'}" ${peOpen('cpf:'+(k||'antes'),i===0)?'open':''}><summary><b>${k?(k===today()?'Hoy · ':'')+fmtD(k):'Antes'}</b> <span class="mute small">· ${F[k].length}</span></summary><div class="cpin">${F[k].join('')}</div></details>`).join(''):'<p class="small mute">Todavía no tildaste nada. Lo que marques en el plan se va sumando acá.</p>'}</details>`};
/* al marcar una semana de «Las que faltan», te quedás en esa lista */
window.vecino=b=>{const d=b.closest('#cprest .cprw');if(!d)return b;const v=d.nextElementSibling?.matches('.cprw')?d.nextElementSibling:d.previousElementSibling;return v&&v.matches('.cprw')?v.querySelector('.cpchk'):b};
function planPlegable(){const app=document.getElementById('app');if(!EL.CP||!EL.CPV||EL.CPV.err)return;
  const c=[...app.querySelectorAll(':scope>.card')].find(x=>x.querySelector(':scope>.prog'));
  if(c){const r=c.firstElementChild,d=arma(`<b>📊 ${r.children[0].textContent}</b> <span class="mute small">· ${r.children[1]?.innerHTML||''}</span>`,'cp:pr',1,'card cpcfg');d.style.margin='14px 0';r.remove();while(c.firstChild)d.appendChild(c.firstChild);c.replaceWith(d)}
  const ps=[...app.querySelectorAll(':scope>p')];if(ps.length){const d=arma('<b>ℹ️ Cómo funciona este plan</b>','cp:info',0,'card cpcfg');ps[0].before(d);ps.forEach(p=>d.appendChild(p))}
  app.querySelectorAll(':scope>.cpday[id^="cph-"]').forEach(d=>d.open=peOpen(d.dataset.fk,1));
  const q=app.querySelector(':scope>.ixquick');if(q){const d=arma('<b>🔎 Buscar y accesos rápidos</b>','cp:ix',0,'card cpcfg');q.before(d);d.appendChild(q)}
  app.querySelector('h1').insertAdjacentHTML('afterend',barra())}

/* ---------- tests y escalas ---------- */
let TS=null,pidiendo=0;
const texto=t=>{const f=x=>esc(x).replace(/\(((?:[^()]*?)(?:Conarem|FCM-UNA)[^()]*)\)/g,'<span class="exa">⭐ $1</span>');t=t.replace(/^\d+(\.\d+)*\.?\s+(?=[A-ZÁÉÍÓÚ])/,'').replace(/^●\s*/,'• ');
  if(/^Criterios GOLD/.test(t)){const p=t.split(/\s(?=(?:I|II|III|IV) (?:Leve|Moderada|Grave|Muy))/);return `<p>${f(p[0].replace(/ Estadio.*$/,''))}</p><ul>${p.slice(1).map(x=>`<li>${f(x)}</li>`).join('')}</ul>`}
  const p=t.split(/;\s+/);if(p.length>=4){const i=p[0].lastIndexOf(': '),fin=p[p.length-1].match(/^(.*?\)?)\.\s+(?=[A-ZÁÉÍÓÚ])([\s\S]+)$/);if(i>0){const li=[p[0].slice(i+2),...p.slice(1,-1),fin?fin[1]:p[p.length-1]];return `<p>${f(p[0].slice(0,i+1))}</p><ul>${li.map(x=>`<li>${f(x)}</li>`).join('')}</ul>${fin?`<p>${f(fin[2])}</p>`:''}`}}
  return `<p>${f(t)}</p>`};
const preg=x=>{const r=new RegExp(x.q,'i');return EL.B.filter(q=>ans(q)>=0&&r.test(q.q+' '+(q.o||[]).join(' ')))};
window.testsPage=function(){if(!TS){if(!pidiendo){pidiendo=1;fetch('tests.json').then(r=>r.json()).then(d=>{TS=d}).catch(()=>{TS=null}).finally(()=>{pidiendo=0;if(TS&&location.hash==='#tests')render()})}return '<h1>🧪 Tests y escalas</h1><p class="empty">Cargando…</p>'}
  const M=[['Pediatría','👶'],['Ginecología y Obstetricia','🤰'],['Medicina Interna','🫀'],['Cirugía','🔪']];
  return `<h1>🧪 Tests y escalas</h1><p class="mute" style="max-width:66ch">Los ${TS.length} tests, escalas y criterios que nombra el cursillo, con sus mismas palabras. Tocá uno para abrirlo. ⭐ marca en qué examen salió.</p>${barra()}
  ${M.map(([s,e],i)=>{const L=TS.map((x,j)=>[x,j]).filter(x=>x[0].s===s);return `<details class="card cpcfg" data-fk="ts:${s}" ${peOpen('ts:'+s,i===0)?'open':''}><summary><b>${e} ${esc(s)}</b> <span class="mute small">· ${L.length}</span></summary>${L.map(([x,j])=>{const n=preg(x).length;return `<details class="tst" data-fk="tst:${s}:${esc(x.n)}" ${peOpen('tst:'+s+':'+x.n,0)?'open':''}><summary><span><b>${esc(x.n)}</b><br><span class="mute small">${esc(x.u)}</span></span></summary>
   ${x.p.map((p,k)=>{const sg=x.p[k+1],igual=sg&&p.r&&sg.r&&sg.r[0]===p.r[0]&&sg.r[1]===p.r[1];return texto(p.t)+(igual?'':`<div class="de">${p.f?'Del '+esc(p.f):esc(WKL(p.r[0]))}</div>`)}).join('')}${x.k?`<p class="small">📝 ${esc(x.k)}</p>`:''}
   <div class="row" style="gap:6px;padding-bottom:12px">${[...new Map(x.p.filter(p=>p.r).map(p=>[p.r[0]+'|'+p.r[1],p.r])).values()].map((r,_,a)=>`<button class="chip small" data-tbgo="${r[0]}|${r[1]}">📖 Leer en ${a.length>1?'la '+esc(WKL(r[0])):'el cursillo'}</button>`).join('')}${n?`<button class="chip small" data-tsq="${j}">✍️ Practicar ${n} pregunta${n===1?'':'s'}</button>`:''}</div></details>`}).join('')}</details>`}).join('')}`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-tsq]');if(b){const x=TS[+b.dataset.tsq];start(shuffle(preg(x)),'practica',72,x.n,true)}});
const tarj='<a class="card daycard tscard" href="#tests"><span><b>🧪 Tests y escalas</b><br><span class="mute small">Apgar, Capurro, Ballard, Bishop, Glasgow, CURB-65 y los demás del cursillo, por materia.</span></span><span class="btn" style="pointer-events:none">Abrir</span></a>';

/* ---------- crecimiento y desarrollo, tal como está en el cursillo ---------- */
let CRT=null;const EDAD=[[0,'👶',[]],[1,'🍼',[2,3,4]],[5,'🚶',[6]],[7,'🎨',[]],[8,'🎒',[]],[9,'🌱',[10,11,12]]];
/* corta el texto en párrafos cortos sin partir una marca de color */
function trozos(h){const o=[];let a='',n=0;let i=0;while(i<h.length){if(h[i]==='<'){const j=h.indexOf('>',i);if(j<0)break;const g=h.slice(i,j+1);if(!/^<(br|img)/i.test(g))n+=g[1]==='/'?-1:1;a+=g;i=j+1;continue}a+=h[i];if(h[i]==='.'&&/\s/.test(h[i+1]||'')&&n===0&&a.replace(/<[^>]+>/g,'').length>200&&/^\s+(<[^>]+>)*[A-ZÁÉÍÓÚ]/.test(h.slice(i+1,i+60))){o.push(a);a=''}i++}if(a.trim())o.push(a);return o.map(x=>`<p>${x}</p>`).join('')}
function etapa(k,ic,sub){const p=CRT[k],m=p.replace(/<[^>]+>/g,'').match(/^\s*[\d.]+\s*([^:]{2,60}):/),t=m?m[1].trim():'Tema';const y=t[0].toUpperCase()+t.slice(1);
  return `<details class="cdet" data-fk="crt:${k}" ${peOpen('crt:'+k,0)?'open':''}><summary><span>${ic} <b>${esc(y.replace(/&[a-z]+;/g,''))}</b></span></summary>${trozos(p)}${sub.map(j=>etapa(j,'▫️',[])).join('')}</details>`}
window.crCurso=()=>`<div id="crcur">${CRT?crHtml():'<p class="mute small">Cargando el tema del cursillo…</p>'}</div>`;
const crHtml=()=>`${barra()}<details class="cdet" data-fk="crt:todo" ${peOpen('crt:todo',1)?'open':''}><summary><span><b>📏 Crecimiento y desarrollo</b><br><span class="mute small">Todo el texto del cursillo, etapa por etapa</span></span></summary>${EDAD.map(x=>etapa(...x)).join('')}</details>`;
function crTrae(){if(CRT)return;fetch('repaso/s2.json').then(r=>r.json()).then(d=>{CRT=d.secs[3].p;const e=document.getElementById('crcur');if(e)e.innerHTML=crHtml()}).catch(()=>{const e=document.getElementById('crcur');if(e)e.innerHTML='<p class="small">No se pudo cargar el tema. Cerrá y volvé a abrir.</p>'})}
document.addEventListener('click',e=>{if(e.target.closest('.cropen'))crTrae()});

/* ---------- después de dibujar cada página ---------- */
window.masAfter=function(h){const app=document.getElementById('app');if(!app)return;
  if(['anios','fcm','gineco','plan'].includes(h))titulos(h);
  if(h==='memorizar')grupos();
  if(h==='cronograma')planPlegable();
  const q=app.querySelector('.ixquick');if(q&&!q.querySelector('.tsopen'))q.insertAdjacentHTML('beforeend','<a class="chip small tsopen" href="#tests" style="text-decoration:none">🧪 Tests y escalas</a>');
  if((h==='estudio'||h==='apartados')&&!app.querySelector('.tscard')){const g=q||app.querySelector('h1');if(g)g.insertAdjacentHTML('afterend',tarj)}
  pide()};
if(['anios','fcm','gineco','plan','memorizar','cronograma','tests','estudio','apartados'].includes(location.hash.slice(1))){if(EL.B.length)render()}else masAfter(document.getElementById('app')?.dataset.page);
})();
/* ================= Respuesta marcada en el material ================= */
(()=>{
const css=document.createElement('style');css.textContent=`.hlpq{background:#ffd23f;color:#1a1200;border-radius:4px;padding:1px 2px;font-weight:700;box-decoration-break:clone;-webkit-box-decoration-break:clone}.hlpt{display:inline-block;margin:0 0 8px;padding:4px 10px;border-radius:999px;background:#1f1630;color:#fff;font-size:13px;font-weight:700}`;document.head.appendChild(css);
const nz=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
/* busca la frase dentro del párrafo (sin mirar espacios, acentos ni signos) y la pinta */
window.marcaResp=function(e,h){if(e.querySelector('.hlpq'))return;const T=[];const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())T.push(n);
  const C=[];T.forEach(t=>{for(let i=0;i<t.data.length;i++){const c=nz(t.data[i]);if(/^[a-z0-9]/.test(c))C.push([c[0],t,i])}});
  const S=C.map(x=>x[0]).join(''),Q=nz(h.q.replace(/…$/,'')).replace(/[^a-z0-9]/g,'');if(Q.length<8)return;
  let a=S.indexOf(Q),b=a+Q.length-1;
  if(a<0){const p=S.indexOf(Q.slice(0,28)),u=S.indexOf(Q.slice(-28),Math.max(0,p));if(p>=0){a=p;b=u>=p&&u-p<Q.length*1.6?u+27:Math.min(S.length-1,p+Q.length-1)}else if(u>=0){b=u+27;a=Math.max(0,b-Q.length+1)}else return}
  const desde=C[a],hasta=C[b];let on=false,first=null;
  T.forEach(t=>{const s=t===desde[1],f=t===hasta[1];if(s)on=true;if(on&&t.data.length){const i=s?desde[2]:0;let j=f?hasta[2]+1:t.data.length;if(f)while(j<t.data.length&&/[.,;:)%]/.test(t.data[j]))j++;if(j>i&&t.data.slice(i,j).trim()){let m=t;if(i)m=m.splitText(i);if(j-i<m.data.length)m.splitText(j-i);const k=document.createElement('span');k.className='hlpq';m.replaceWith(k);k.appendChild(m);first=first||k}}if(f)on=false});
  if(first){first.id='hlpq';const l=document.createElement('span');l.className='hlpt';l.textContent=h.c===1?'📍 Lo más relacionado con la pregunta':'📍 Acá aparece la respuesta';e.prepend(l,document.createElement('br'))}};

/* ================= Caras del corazón ================= */
const {esc,shuffle,peOpen}=EL;
const GEN='Dato general de ECG: el cursillo no lo trae.';
const CARAS=[
 {k:'inf',n:'Cara inferior (diafragmática)',e:'⬇️',up:['DII','DIII','aVF'],art:'Coronaria derecha (a veces la circunfleja)',c:['La isquemia de la cara inferior induce cambios en DII, DIII y aVF','Conarem 2021'],x:'Conviene mirar V4R: el infarto inferior puede sumar el ventrículo derecho.'},
 {k:'ant',n:'Pared anterior completa (anterior extenso)',e:'🔥',up:['V1','V2','V3','V4','V5','V6','DI','aVL'],art:'Descendente anterior',c:['La isquemia transmural aguda de pared anterior produce elevación del ST o aumento de la positividad de ondas T en precordiales V1-V6, DI y aVL',''],x:'Se divide en septal, anterior, lateral baja y lateral alta.'},
 {k:'sep',n:'Cara septal',e:'🧱',up:['V1','V2'],art:'Descendente anterior',f:'Medicina Interna 2010: si el infarto es solo septal, la onda Q se ve en V1-V2.'},
 {k:'med',n:'Cara anterior',e:'🎯',up:['V3','V4'],art:'Descendente anterior',g:1},
 {k:'lab',n:'Cara lateral baja',e:'👉',up:['V5','V6'],art:'Circunfleja (o la descendente anterior)',g:1},
 {k:'laa',n:'Cara lateral alta',e:'↗️',up:['DI','aVL'],art:'Circunfleja (o la primera diagonal)',g:1},
 {k:'pos',n:'Pared posterior',e:'🪞',up:[],dn:['V1','V2','V3'],art:'Circunfleja (o la coronaria derecha)',c:['La isquemia de la pared posterior produce depresiones especulares del ST en V1-V3',''],x:'Se ve en espejo: el ST baja en vez de subir. Se confirma con V7, V8 y V9.'},
 {k:'vd',n:'Ventrículo derecho',e:'◀️',up:['V4R'],art:'Coronaria derecha',c:['La isquemia del ventrículo derecho produce elevación del ST en precordiales derechas','Conarem 2026'],c2:'El tratamiento consiste en la expansión de volumen para conservar en niveles apropiados la precarga del ventrículo derecho (Conarem Sub 2026).',x:'Suele acompañar al infarto inferior.'}];
const CK=Object.fromEntries(CARAS.map(c=>[c.k,c])),D12=['DI','aVR','V1','V4','DII','aVL','V2','V5','DIII','aVF','V3','V6'];
const ders=c=>(c.up.length?c.up:c.dn).join(', ').replace(/, ([^,]*)$/,' y $1');
const dcorta=c=>c.k==='ant'?'V1 a V6, DI y aVL':c.k==='pos'?'V1 a V3, con el ST descendido':c.k==='vd'?'V4R (precordiales derechas)':ders(c);
const css2=document.createElement('style');css2.textContent=`
.ecg12{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin:12px 0;padding:6px;border-radius:12px;background:#fff5f5;border:1px solid #f1b9b9;color:#1a1a1a}
.ecg12 .de{position:relative;padding:18px 2px 2px;border-radius:8px;border:2px solid transparent;background:transparent;min-width:0;font:inherit;color:inherit;margin:0;opacity:1}.ecg12 .de b{position:absolute;left:5px;top:2px;font-size:13px}.ecg12 .de svg{display:block;width:100%;height:auto;max-width:none;margin:0}
.ecg12 .de.on{background:#ffe08a;border-color:#c8102e}.ecg12 .de.dn{background:#cfe3ff;border-color:#1f5fbf}.ecg12 .de .inv{transform:scaleY(-1)}
.coraz{display:grid;grid-template-columns:minmax(0,230px) minmax(0,1fr);gap:14px;align-items:center}.coraz svg.cz{width:100%;max-width:230px;height:auto;margin:auto;display:block}
.cz .r{fill:#f3c9c9;stroke:#fff;stroke-width:2.5;cursor:pointer;transition:fill .15s}.cz .r.on{fill:#d3172f}.cz text{font:700 12px system-ui,sans-serif;fill:#3a0d12;pointer-events:none;text-anchor:middle}.cz text.on{fill:#fff}
@media(max-width:560px){.coraz{grid-template-columns:1fr}}
.czt dt{font-weight:700;margin-top:8px}.czt dd{margin:2px 0 0}`;document.head.appendChild(css2);
const ecg12=(c,luz,extra)=>{const L=extra||c&&c.k==='vd'?[...D12,'V4R']:D12;return `<div class="ecg12" role="img" aria-label="Esquema de ECG de 12 derivaciones">${L.map(d=>{const u=c&&(c.up.includes(d)||c.k==='vd'&&['DII','DIII','aVF'].includes(d)&&!luz),b=c&&c.dn&&c.dn.includes(d);return `<div class="de ${luz&&u?'on':luz&&b?'dn':''}"><b>${d}</b><div class="${d==='aVR'?'inv':''}">${ecgSvg(u?'stemi':b?'stdep':'normal')}</div></div>`}).join('')}</div>`};
/* esquema propio: corazón visto de frente, con las paredes separadas */
const dib=k=>{const on=x=>{const g={ant:['sep','med','lab','laa']}[k]||[k];return g.includes(x)?'on':''},TX=[],R=(x,d,tx,ty,t)=>{TX.push(`<text class="${on(x)}" x="${tx}" y="${ty}">${t}</text>`);return `<path data-cz="${x}" class="r ${on(x)}" d="${d}"/>`};
  return `<svg class="cz" viewBox="0 0 240 250" role="img" aria-label="Esquema del corazón: ${esc(CK[k].n)}"><path d="M92,52 Q88,18 112,12 M112,50 Q112,22 140,16 M138,50 Q150,26 168,30" fill="none" stroke="#b9606a" stroke-width="13" stroke-linecap="round"/>
  ${R('pos','M150,48 Q214,40 226,104 Q230,138 214,160 L196,150 Q206,96 150,62 Z',214,92,'Post.')}
  ${R('vd','M96,56 Q34,52 28,112 Q26,158 74,190 L104,204 L96,128 Z',62,124,'V. der.')}
  ${R('sep','M98,56 L124,56 L130,130 L112,204 L104,204 L98,128 Z',112,100,'Septal')}
  ${R('med','M126,56 L152,64 L158,132 L142,210 L114,204 L132,130 Z',143,172,'Ant.')}
  ${R('laa','M154,64 Q188,72 196,112 L160,118 Z',174,100,'Lat. a.')}
  ${R('lab','M160,121 L197,115 Q200,150 176,180 L150,190 Z',177,152,'Lat. b.')}
  ${R('inf','M72,192 L112,208 L144,213 L178,183 Q160,236 132,240 Q100,236 72,192 Z',128,229,'Inferior')}${TX.join('')}</svg>`};
let CSEL='inf';
const ficha=c=>`<dl class="czt" style="margin:0"><dt>📍 Derivaciones</dt><dd>${dcorta(c)}</dd><dt>🩸 Arteria</dt><dd>${esc(c.art)} <span class="mute small">(dato general)</span></dd></dl>`;
const mapa=()=>{const c=CK[CSEL];return `<div class="row" style="gap:6px;margin:0 0 12px">${CARAS.map(x=>`<button class="chip small" data-cz="${x.k}" aria-pressed="${x.k===CSEL}">${x.e} ${esc(x.n.replace(/^Cara |^Pared | \(.*\)/g,'').replace(/^./,m=>m.toUpperCase()))}</button>`).join('')}</div><div class="coraz">${dib(CSEL)}<div><h3 style="margin:0 0 4px">${esc(c.n)}</h3>${ficha(c)}</div></div>${ecg12(c,1)}<p class="small mute" style="margin:0">Amarillo: el ST sube. Celeste: el ST baja. Son dibujos simplificados para aprender dónde mirar.</p>`};
window.corazonPage=function(){const ex=reales();return `<h1>🫀 Caras del corazón</h1><p class="mute" style="max-width:66ch">Qué cara está afectada según las derivaciones del ECG. Tocá una cara en el dibujo o en los botones.</p>
  <div class="mbar"><button class="chip small" data-mall="0">📁 Plegar todo</button><button class="chip small" data-mall="1">📂 Desplegar</button></div>
  <details class="card cpcfg" data-fk="cz:mapa" ${peOpen('cz:mapa',1)?'open':''}><summary><b>🗺️ Mapa del corazón y su ECG</b></summary><div id="czmapa" style="margin-top:12px">${mapa()}</div></details>
  <details class="card cpcfg" data-fk="cz:test" ${peOpen('cz:test',1)?'open':''}><summary><b>✍️ Tests para practicar</b></summary><div class="row" style="gap:8px;margin-top:12px"><button class="btn pri" data-czt="ecg">Mirar el ECG y decir la cara</button><button class="btn" data-czt="todo">Test completo</button><button class="btn" data-czt="real">Preguntas de examen (${ex.length})</button></div><p class="small mute" style="margin:10px 0 0">Los dos primeros los arma la app con esta tabla. Las de examen son preguntas reales de tu banco.</p></details>
  <details class="card cpcfg" data-fk="cz:caras" ${peOpen('cz:caras',1)?'open':''}><summary><b>📋 Cada cara, una por una</b> <span class="mute small">· ${CARAS.length}</span></summary>${CARAS.map(c=>`<details class="tst" data-fk="cz:${c.k}" ${peOpen('cz:'+c.k,0)?'open':''}><summary><span><b>${c.e} ${esc(c.n)}</b><br><span class="mute small">${dcorta(c)}</span></span></summary>${ficha(c)}${c.c?`<p style="margin-top:12px">📖 «${esc(c.c[0])}».${c.c[1]?` <span class="exa">⭐ ${c.c[1]}</span>`:''}</p>`:''}${c.c2?`<p>📖 «${esc(c.c2.replace(/ \(Conarem.*$/,''))}». <span class="exa">⭐ Conarem Sub 2026</span></p>`:''}${c.f?`<p style="margin-top:12px"><span class="exa">⭐ ${esc(c.f)}</span></p>`:''}${c.x?`<p class="small">💡 ${esc(c.x)} <span class="mute">(dato general)</span></p>`:''}${c.g?`<p class="small" style="margin-top:12px">📝 ${GEN}</p>`:''}</details>`).join('')}</details>
  <details class="card cpcfg" data-fk="cz:curs" ${peOpen('cz:curs',0)?'open':''}><summary><b>📖 Lo que dice el cursillo</b></summary><p style="margin-top:12px">Semana 1: «El paciente que presenta elevación del ST de 2 mm, como mínimo, en dos derivaciones precordiales contiguas y de 1 mm en dos derivaciones adyacentes de las extremidades, es elegible para reperfusión».</p><div class="row" style="gap:6px;padding-bottom:8px"><button class="chip small" data-src="1|1|4">📖 Isquemia e infarto en el ECG</button><button class="chip small" data-src="1|9|43">📖 Infarto del ventrículo derecho</button></div></details>
  <p class="small mute">📝 El cursillo nombra la cara inferior, la pared anterior, la posterior y el ventrículo derecho. La división en septal, anterior y lateral, y las arterias, son datos generales de ECG y están avisados.</p>`};
const REAL=[1407,782,3156,40,3194,3200];const reales=()=>REAL.map(i=>EL.B.find(q=>q.id===i)).filter(Boolean);
function arma(q,ok,mal,ex,extra){const o=shuffle([ok,...shuffle([...new Set(mal)].filter(x=>x!==ok)).slice(0,3)]);return {id:'cz'+Math.random().toString(36).slice(2),memo:1,s:'Medicina Interna',q,o,a:o.indexOf(ok),ex,t:[],...extra}}
const porque=c=>`${c.n}: ${dcorta(c)}. Arteria: ${c.art}.${c.c?' Cursillo, Semana 1.':c.f?' Salió en Medicina Interna 2010.':' '+GEN}`;
const pEcg=()=>CARAS.map(c=>arma('Mirá el ECG. ¿Qué parte del corazón está afectada?',c.n,CARAS.map(x=>x.n),porque(c),{cz:c.k}));
const pTxt=()=>CARAS.flatMap(c=>[arma(`¿En qué derivaciones se ve el infarto de ${c.n.replace(/^./,m=>m.toLowerCase())}?`,dcorta(c),CARAS.map(dcorta),porque(c)),
  arma(c.k==='pos'?'Un ECG muestra el ST descendido en V1, V2 y V3, como imagen en espejo. ¿Qué cara está afectada?':`Un paciente con dolor de pecho tiene el ST elevado en ${dcorta(c)}. ¿Qué cara está afectada?`,c.n,CARAS.map(x=>x.n),porque(c))]).concat([
  arma('¿Qué arteria suele estar tapada en el infarto de cara inferior?','Coronaria derecha',['Descendente anterior','Tronco de la coronaria izquierda','Primera diagonal'],porque(CK.inf)),
  arma('¿Qué arteria suele estar tapada en el infarto anterior extenso?','Descendente anterior',['Coronaria derecha','Circunfleja','Descendente posterior'],porque(CK.ant)),
  arma('Infarto inferior con sospecha de compromiso del ventrículo derecho. ¿Qué derivación conviene mirar?','V4R',['V6','aVL','V2'],'El cursillo dice que en el infarto del ventrículo derecho sube el ST en las precordiales derechas, en particular V4 derecha.'),
  arma('¿Cuál es el tratamiento del infarto del ventrículo derecho según el cursillo?','Expansión de volumen',['Restricción de líquidos','Diuréticos en dosis altas','Nitratos'],CK.vd.c2)]);
document.addEventListener('click',e=>{const z=e.target.closest('[data-cz]');if(z){CSEL=z.dataset.cz;const m=document.getElementById('czmapa');if(m)m.innerHTML=mapa();return}
  const b=e.target.closest('[data-czt]');if(!b)return;const t=b.dataset.czt;
  if(t==='real')start(reales(),'practica',72,'Caras del corazón · preguntas de examen',true);
  else start(shuffle(t==='ecg'?pEcg():[...pEcg(),...pTxt()]),'practica',72,t==='ecg'?'Caras del corazón · mirar el ECG':'Caras del corazón · test completo',true)});
const antes=window.masAfter;window.masAfter=function(h){antes(h);const app=document.getElementById('app');
  if(h==='examen'&&EL.EX){const it=EL.EX.qs[EL.EX.i],k=it&&it.q.cz;if(k){const q=app.querySelector('.qtext');if(q&&!app.querySelector('.ecg12'))q.insertAdjacentHTML('afterend',ecg12(CK[k],it.done&&EL.EX.mode!=='simulacro',1))}}
  if((h==='estudio'||h==='apartados')&&!app.querySelector('.czcard')){const g=app.querySelector('.tscard');if(g)g.insertAdjacentHTML('afterend','<a class="card daycard czcard" href="#corazon"><span><b>🫀 Caras del corazón</b><br><span class="mute small">Qué cara está afectada según el ECG: derivaciones, arterias y tests para practicar.</span></span><span class="btn" style="pointer-events:none">Abrir</span></a>')}};
if(EL.B.length&&['corazon','estudio','apartados'].includes(location.hash.slice(1)))render();
})();
/* ================= Parar a mitad de un examen y ver cuánto sacaste ================= */
(()=>{
const {esc,SHORT,ans,shuffle}=EL,mm=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?`${h}:${String(m).padStart(2,'0')}:${x}`:`${m}:${x}`};
const hechas=X=>X.qs.filter(x=>x.pick>=0);
/* devuelve true si mostró la nota; false si respondiste todas o ninguna */
window.finParcial=function(){const X=EL.EX;if(!X||X.fin)return false;const R=hechas(X),n=X.qs.length;if(!R.length||R.length===n)return false;
  if(!X.paused)exPause(false);const g=R.filter(x=>ans(x.q)>=0),ok=g.filter(x=>x.pick===ans(x.q)).length,pct=g.length?Math.round(ok/g.length*100):0,by={};
  g.forEach(x=>{const b=by[x.q.s]||(by[x.q.s]=[0,0]);b[1]++;if(x.pick===ans(x.q))b[0]++});
  let ov=document.getElementById('expov');if(!ov){ov=document.createElement('div');ov.id='expov';document.body.appendChild(ov)}
  ov.innerHTML=`<div class="card" role="dialog" aria-modal="true" aria-label="Tu nota hasta acá" style="max-height:88vh;overflow-y:auto"><p class="mute small" style="margin:0">${esc(X.title)}</p><div style="font-size:52px;line-height:1.1;font-weight:800;margin:6px 0">${pct}%</div>
   <p style="margin:0 0 4px"><b>${ok} correctas de ${g.length}</b> que respondiste hasta acá</p><p class="mute small" style="margin:0 0 12px">${g.length-ok} incorrecta${g.length-ok===1?'':'s'} · te faltan ${n-R.length} de ${n} · llevás ${mm(X.total-X.left)}. Las que faltan no cuentan.</p>
   ${Object.keys(by).length>1?`<div class="small" style="text-align:left;margin:0 0 14px">${Object.entries(by).map(([s,[a,t]])=>`<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding:6px 0"><span>${esc(SHORT[s]||s)}</span><b>${a} de ${t} · ${Math.round(a/t*100)}%</b></div>`).join('')}</div>`:''}
   <div class="row" style="justify-content:center;gap:10px"><button class="btn pri" id="exgo">▶ Seguir rindiendo</button>${g.length-ok?`<button class="btn" id="exprimero">🔁 Primero repetir las que fallé (${g.length-ok}) y después seguir</button>`:''}<button class="btn" id="excorte">🏁 Terminar acá y corregir</button><button class="btn" id="exleave">Salir y seguir después</button></div></div>`;return true};
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.id==='exnota'){if(!finParcial())flash('Todavía no respondiste ninguna pregunta.');return}
  if(t.id==='excorte'){corta();return}
  if(t.id==='exprimero'){if(!EL.EX||EL.EX.fin){exResume();document.getElementById('expov')?.remove()}if(corta())repite();return}
  if(t.id==='pdmal'){repite();return}
  if(t.id==='pdresto'){const P=leeP();if(P)start(P.r.map(deq).filter(Boolean),P.m,72,P.t+' · las que faltaban',true);return}
  if(t.id==='pdfuera'){guardaP(null);document.querySelectorAll('.pdcard').forEach(x=>x.remove())}});
/* lo que quedó sin hacer y lo que fallaste al parar: se guarda para seguir otro día */
const PK='conarem-pend',leeP=()=>{try{return JSON.parse(localStorage.getItem(PK)||'null')}catch(e){return null}},guardaP=P=>{try{P&&P.r.length?localStorage.setItem(PK,JSON.stringify(P)):localStorage.removeItem(PK)}catch(e){}};
let IX=null;const enB=id=>{if(!IX||IX.n!==EL.B.length){IX=new Map(EL.B.map(q=>[q.id,q]));IX.n=EL.B.length}return IX.get(id)},deq=x=>x&&typeof x==='object'?x:enB(x),aid=q=>enB(q.id)===q?q.id:q,cl=x=>typeof x==='object'?x.id:x;
const raiz=t=>t.replace(/( · (las que faltaban|las que fallé|sin hacer|fácil|medio|difícil|\d+ a \d+))+$/,'');
const mal=x=>ans(x.q)>=0&&x.pick!==ans(x.q);
function corta(){const X=EL.EX;if(!X||X.fin)return false;const P={t:raiz(X.title),m:X.mode,r:X.qs.filter(x=>x.pick<0).map(x=>aid(x.q)),f:[]},v=leeP();
  if(v&&v.t===P.t){const ya=new Set(X.qs.map(x=>x.q.id));P.r.push(...v.r.filter(x=>!ya.has(cl(x))));P.f=v.f}
  X.qs=hechas(X);X.i=0;X.paused=false;X.qStart=Date.now();guardaP(P);finish();return true}
function repite(){const P=leeP(),L=P?P.f.map(deq).filter(Boolean):[];if(!L.length){flash('¡No tenés ninguna fallada para repetir!');return}start(shuffle(L),P.m,72,P.t+' · las que fallé',true)}
/* al corregir: lo respondido sale de «lo que falta» y las falladas se actualizan */
function anota(X){if(X.pd)return;X.pd=1;const P=leeP();if(!P||raiz(X.title)!==P.t)return;const R=new Map(X.qs.filter(x=>x.pick>=0).map(x=>[x.q.id,x]));
  P.r=P.r.filter(x=>!R.has(cl(x)));P.f=P.f.filter(x=>!R.has(cl(x)));R.forEach(x=>{if(mal(x))P.f.push(aid(x.q))});guardaP(P)}
const tarjeta=(P,fin)=>`<div class="card pdcard" style="margin:12px 0"><b>${fin?'Todavía te quedan':'Te quedaron'} ${P.r.length} sin hacer</b><p class="small" style="margin:4px 0 10px">${esc(P.t)}. ${P.f.length?`Podés repetir primero las ${P.f.length} que fallaste y después seguir con las que faltan.`:'No tenés falladas pendientes: ya podés seguir con las que faltan.'}</p><div class="row" style="gap:8px">${P.f.length?`<button class="btn pri" id="pdmal">🔁 Primero repetir las que fallé (${P.f.length})</button>`:''}<button class="btn ${P.f.length?'':'pri'}" id="pdresto">▶ Seguir con las ${P.r.length} que faltan</button>${fin?'':'<button class="btn" id="pdfuera">Descartar</button>'}</div></div>`;
const antes=window.masAfter;window.masAfter=function(h){antes(h);const X=EL.EX,app=document.getElementById('app');
  if(h==='resultado'&&X&&X.fin){anota(X);const P=leeP(),p=app.querySelector('h1+p');if(P&&p&&raiz(X.title)===P.t&&!app.querySelector('.pdcard'))p.insertAdjacentHTML('afterend',tarjeta(P,1))}
  if((h==='inicio'||h==='practicar')&&EL.B.length){const P=leeP(),D=exLoad();if(P&&!app.querySelector('.pdcard')&&!(D&&raiz(D.title||'')===P.t))app.insertAdjacentHTML('afterbegin',tarjeta(P,0));
    const c=app.querySelector('.excard'),d=c&&exLoad();if(d&&!c.querySelector('#exprimero')){const f=d.qs.filter(x=>{const q=x.q||enB(x.id);return q&&x.p>=0&&ans(q)>=0&&x.p!==ans(q)}).length;if(f&&d.qs.some(x=>x.p<0))c.querySelector('#exresume')?.insertAdjacentHTML('afterend',`<button class="btn" id="exprimero">🔁 Primero repetir las que fallé (${f})</button>`)}}};
})();
/* ================= Nivel de las preguntas: fácil, medio, difícil ================= */
(()=>{
const {esc,SHORT,ans,shuffle,peOpen,WKL}=EL,NV=[null,['Fácil','🟢','#0b7a4b','#d9f5e6'],['Medio','🟡','#8a5a00','#fff0c2'],['Difícil','🔴','#b3132b','#ffdfe3']];
const css=document.createElement('style');css.textContent=`.nvt{display:inline-block;padding:1px 9px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap}${[1,2,3].map(i=>`.nvt.n${i}{background:${NV[i][3]};color:${NV[i][2]}}.nvc.n${i}{border-left:8px solid ${NV[i][2]}}`).join('')}.nvc .prog{margin:8px 0}.nvc .tst .item{border:0;box-shadow:none;padding:0 0 12px;margin:0;background:none}`;document.head.appendChild(css);
/* nivel estimado (bank.json) corregido por cómo te fue a vos */
window.nivel=q=>{if(!q||!q.nv)return 0;const h=(EL.ST.hist||{})[q.id];let n=q.nv;if(h){if(h[1]>=2&&h[2]===0)n++;else if(h[0]>=3&&h[2]===1)n--}return Math.min(3,Math.max(1,n))};
window.nivTag=q=>{const n=nivel(q);return n?` <span class="nvt n${n}">${NV[n][1]} ${NV[n][0]}</span>`:''};
const hecha=q=>!!(EL.ST.hist||{})[q.id];
/* filtros de la ventana previa: nivel y «quitar las que ya hice» */
window.preFil=(v,h)=>{const P=EL.PRE;P.todas=P.todas||P.qs;P.t0=P.t0||P.title;if(v!==undefined)P.nv=+v;if(h!==undefined)P.nh=h;
  P.qs=P.todas.filter(q=>(!P.nv||nivel(q)===P.nv)&&(P.nh==='no'?!hecha(q):P.nh==='mal'?hecha(q)&&EL.ST.hist[q.id][2]===0:true));
  P.title=P.t0+(P.nv?' · '+NV[P.nv][0].toLowerCase():'')+(P.nh==='no'?' · sin hacer':P.nh==='mal'?' · las que fallé':'');P.n=P.qs.length;P.r=null;preDlg()};
window.nivPre=P=>{const T=P.todas||P.qs;if(T.length<2||T.some(q=>q.memo))return '';const N0=T.filter(q=>!P.nv||nivel(q)===P.nv),H=T.filter(q=>P.nh==='no'?!hecha(q):P.nh==='mal'?hecha(q)&&EL.ST.hist[q.id][2]===0:true),c=[0,0,0,0];H.forEach(q=>c[nivel(q)]++);
  const h=N0.filter(hecha).length,f=N0.filter(q=>hecha(q)&&EL.ST.hist[q.id][2]===0).length,ch=(k,l,n,p='')=>`<button class="chip" data-prenh="${k}" aria-pressed="${(P.nh||'')===k}" ${n?'':'disabled'}>${l} (${p}${n})</button>`;
  return `${h?`<p class="small mute" style="margin:14px 0 6px;font-weight:700">✅ Ya hiciste ${h} de ${N0.length}</p><div class="row" style="gap:6px">${ch('','Todas',N0.length)}${ch('no','🧹 Quitar las que ya hice',N0.length-h,'quedan ')}${ch('mal','❌ Solo las que fallé',f)}</div>${h===N0.length?'<p class="small" style="margin:6px 0 0">🎉 Ya hiciste todas las de este test.</p>':''}`:''}
  ${c[0]<H.length||P.nv?`<p class="small mute" style="margin:14px 0 6px;font-weight:700">🎚️ Nivel</p><div class="row" style="gap:6px"><button class="chip" data-prenv="0" aria-pressed="${!P.nv}">Todos (${H.length})</button>${[1,2,3].map(n=>`<button class="chip" data-prenv="${n}" aria-pressed="${P.nv===n}" ${c[n]?'':'disabled'}>${NV[n][1]} ${NV[n][0]} (${c[n]})</button>`).join('')}</div>`:''}`};
/* apartado */
const F={s:'',w:0,v:0,n:15};
const base=()=>EL.B.filter(q=>q.nv&&ans(q)>=0&&(!F.s||q.s===F.s)&&(!F.w||(q.rv?q.rv[0]:q.wk)===F.w));
const lista=n=>base().filter(q=>nivel(q)===n);
const tit=n=>`${n?'Nivel '+NV[n][0].toLowerCase():'De fácil a difícil'}${F.s?' · '+SHORT[F.s]:''}${F.w?' · '+WKL(F.w):''}`;
const cont=()=>{const H=EL.ST.hist||{},W=[...new Set(EL.B.filter(q=>q.nv&&(!F.s||q.s===F.s)).map(q=>q.rv?q.rv[0]:q.wk).filter(Boolean))].sort((a,b)=>a-b);if(F.w&&!W.includes(F.w))F.w=0;
  return `<div class="row" style="gap:6px;margin:12px 0 8px"><button class="chip small" data-nvs="" aria-pressed="${!F.s}">Todas las materias</button>${Object.keys(SHORT).map(s=>`<button class="chip small" data-nvs="${esc(s)}" aria-pressed="${F.s===s}">${esc(SHORT[s])}</button>`).join('')}</div>
  <label class="small row" style="gap:8px;margin:0 0 14px">Semana del cursillo: <select id="nvw"><option value="0">Todas</option>${W.map(w=>`<option value="${w}" ${F.w===w?'selected':''}>${esc(WKL(w))}</option>`).join('')}</select></label>
  ${[1,2,3].map(n=>{const L=lista(n);let h=0,ok=0,v=0;L.forEach(q=>{const x=H[q.id];if(x){v++;ok+=x[0];h+=x[0]+x[1]}});return `<details class="card cpcfg nvc n${n}" data-fk="nv:${n}" ${peOpen('nv:'+n,1)?'open':''}><summary><b>${NV[n][1]} ${NV[n][0]}</b> <span class="mute small">· ${L.length} pregunta${L.length===1?'':'s'}</span></summary>
    <div class="prog"><i style="width:${L.length?v/L.length*100:0}%"></i></div><p class="small mute" style="margin:0 0 10px">Ya hiciste ${v} de ${L.length}${h?` · acertás el ${Math.round(ok/h*100)}%`:''}</p>
    <div class="row" style="gap:8px"><button class="btn pri" data-nvt="${n}" ${L.length?'':'disabled'}>✍️ Hacer test</button><button class="btn" data-nvr="${n}" ${L.length?'':'disabled'}>${F.v===n?'Cerrar repaso':'📖 Repasar con respuestas'}</button></div>
    ${F.v===n?`<div id="nvrep" style="margin-top:14px">${L.slice(0,F.n).map(q=>`<details class="tst"><summary><span>${esc(q.q)}</span></summary>${reviewItem(q,-2)}</details>`).join('')}${L.length>F.n?`<button class="btn" data-nvm="1">Ver más (quedan ${L.length-F.n})</button>`:''}</div>`:''}</details>`}).join('')}
  <div class="card"><b>📈 De fácil a difícil</b><p class="small mute" style="margin:4px 0 10px">Un test de 30 preguntas que empieza suave y se va complicando.</p><button class="btn" data-nvt="0">Empezar</button></div>`};
window.nivelesPage=function(){if(!EL.B.length)return '<p class="empty">Cargando…</p>';return `<h1>🎚️ Practicar por nivel</h1><p class="mute" style="max-width:66ch">Repasá o rendí según qué tan difícil es la pregunta.</p>
  <div id="nvbox">${cont()}</div>
  <details class="card cpcfg" data-fk="nv:info" ${peOpen('nv:info',0)?'open':''}><summary><b>ℹ️ Cómo se decide el nivel</b></summary><p class="small" style="margin-top:10px">Ni la CONAREM ni el cursillo publican el nivel de cada pregunta: lo estima la app. Mira si es un caso clínico largo, si pide «excepto» o «incorrecto», si hay que saber un número exacto, si las opciones son largas y si la respuesta está textual en el cursillo.</p><p class="small">También se ajusta con vos: si fallás una pregunta dos veces o más y la última fue error, sube un nivel. Si la acertaste tres veces o más, baja uno.</p></details>`};
const pinta=()=>{const b=document.getElementById('nvbox');if(b)b.innerHTML=cont()};
document.addEventListener('change',e=>{if(e.target.id==='nvw'){F.w=+e.target.value;F.v=0;pinta()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-nvs],[data-nvt],[data-nvr],[data-nvm]');if(!b)return;const d=b.dataset;
  if(d.nvs!==undefined){F.s=d.nvs;F.v=0;pinta();return}
  if(d.nvm){F.n+=15;pinta();return}
  if(d.nvr){const n=+d.nvr;F.v=F.v===n?0:n;F.n=15;pinta();return}
  if(d.nvt!==undefined){const n=+d.nvt;if(n)start(shuffle(lista(n)),'practica',72,tit(n));else start([1,2,3].flatMap(k=>shuffle(lista(k)).slice(0,10)),'practica',72,tit(0),true)}});
const antes=window.masAfter;window.masAfter=function(h){antes(h);const app=document.getElementById('app');
  if((h==='estudio'||h==='practicar'||h==='apartados')&&!app.querySelector('.nvcard')){const c='<a class="card daycard nvcard" href="#niveles"><span><b>🎚️ Practicar por nivel</b><br><span class="mute small">Preguntas fáciles, medias y difíciles: para repasar o rendir.</span></span><span class="btn" style="pointer-events:none">Abrir</span></a>',g=app.querySelector('.czcard')||app.querySelector('h1');if(g)g.insertAdjacentHTML('afterend',c)}};
if(EL.B.length&&['niveles','estudio','apartados','practicar'].includes(location.hash.slice(1)))render();
})();

/* ================= Qué repasar y resultado: todo desplegable ================= */
(()=>{
const {esc,ans,peOpen}=EL,css=document.createElement('style');
css.textContent='.rspl{margin:12px 0}.rspl>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;min-height:36px}.rspl>summary::-webkit-details-marker{display:none}.rspl>summary::after{content:"▾";margin-left:auto;font-size:18px;transition:transform .15s}.rspl:not([open])>summary::after{transform:rotate(-90deg)}.rspl[open]>summary{margin-bottom:10px}.rspl .tst .tst{border-style:dashed}.rspl .tst .item{border:0;box-shadow:none;padding:0 0 12px;margin:0;background:none}.exd .rvbox{border:0;padding:0;margin:0}.exd .rvbox>b:first-child{display:none}';document.head.appendChild(css);
const det=(k,def,cls,t)=>{const d=document.createElement('details');d.className=cls;d.dataset.fk=k;d.open=peOpen(k,def);const s=document.createElement('summary');s.innerHTML=t;d.appendChild(s);return d};
const antes=window.masAfter;window.masAfter=function(h){antes(h);const app=document.getElementById('app'),X=EL.EX;
  if(h==='examen')app.querySelectorAll('.fb>.rvbox').forEach(b=>{const d=det('ex:rv',0,'exd','📌 Qué repasar');b.before(d);d.appendChild(b)});
  if(h!=='resultado'||!X||app.querySelector('.rspl'))return;
  const M=new Map();X.qs.forEach(it=>{if(ans(it.q)>=0&&it.pick!==ans(it.q)&&it.q.rv){const t=rvTitle(it.q);if(!M.has(t))M.set(t,[]);M.get(t).push(it)}});
  [...app.querySelectorAll('.card')].filter(c=>c.querySelector(':scope>h3')).forEach(c=>{const h3=c.querySelector(':scope>h3'),t=h3.textContent.trim(),rep=t==='Qué repasar';
    const d=det('rs:'+t,1,'card rspl',`<b style="font-size:1.1em">${{'Hoja de respuestas':'📝','Por materia':'📊','Qué repasar':'📌'}[t]||''} ${esc(t)}</b>${rep?` <span class="mute small">${M.size} tema${M.size===1?'':'s'}</span>`:''}`);h3.remove();
    if(rep){const p=c.querySelector('p');if(p)d.appendChild(p);const F=[...c.querySelectorAll(':scope>.row')],T=[...M].sort((a,b)=>b[1].length-a[1].length);
      T.forEach(([ti,L])=>{const f=F.find(r=>r.textContent.includes(ti)),b=f&&f.querySelector('button'),q=L[0].q,x=det('rst:'+ti,0,'tst',`<span><b>${esc(ti)}</b><br><span class="mute small">${L.length} fallada${L.length===1?'':'s'}</span></span>`);
        delete x.dataset.fk;x.open=false;const w=document.createElement('div');w.innerHTML=`<div class="row" style="margin:0 0 10px">${b?b.outerHTML:`<button class="chip small" data-rv="${q.rv[0]}|${q.rv[1]}">Ver el material</button>`}</div>${L.map(it=>`<details class="tst"><summary><span>${esc(it.q.q)}</span></summary>${reviewItem(it.q,it.pick).replace(/ id="it[^"]*"/,'')}</details>`).join('')}`;x.appendChild(w);d.appendChild(x)})}
    else while(c.firstChild)d.appendChild(c.firstChild);
    d.style.cssText=c.style.cssText;c.replaceWith(d)});
  const R=[...app.querySelectorAll('h2')].find(e=>e.textContent.trim()==='Revisión'),L=R&&R.nextElementSibling;
  if(L&&L.classList.contains('list')){const d=det('rs:rev',1,'card rspl',`<b style="font-size:1.1em">🔎 Revisión de cada pregunta</b> <span class="mute small">${L.children.length}</span>`);R.before(d);R.remove();d.appendChild(L);d.style.marginTop='18px'}};
})();

/* ================= Cuadros por tema: Tanner, medidas, nutrición, lactancia, vitaminas, diarrea, hormonas ================= */
(()=>{
const {esc,WKL,peOpen,shuffle,ans}=EL;let D=null,pide=0,ir='';const SEM={},REP={};
const css=document.createElement('style');css.textContent='.cuat{overflow-x:auto;margin:0 0 12px}.cuat table{border-collapse:collapse;width:100%;font-size:15px;line-height:1.4}.cuat th,.cuat td{border:1px solid var(--line);padding:8px 9px;text-align:left;vertical-align:top}.cuat th{background:var(--soft);font-size:13px;overflow-wrap:normal;word-break:keep-all}.cuat td{overflow-wrap:break-word;word-break:normal}.cuat td:first-child{font-weight:700}@media(max-width:520px){.cuat table{font-size:14px}.cuat th,.cuat td{padding:7px 6px}}.cuatm{border:2px solid var(--line);border-radius:12px;padding:0 12px;margin:10px 0}.cuatm>summary{cursor:pointer;min-height:48px;padding:12px 0}.cuax{border-top:1px dashed var(--line);padding:4px 0}.cuax>summary{cursor:pointer;font-weight:700;padding:10px 0;font-size:15px}.cuac{padding:0 0 10px}.cuac p{margin:0 0 10px;line-height:1.55;overflow-wrap:anywhere}.cuag{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}.cuag .btn{justify-content:flex-start;text-align:left;width:100%;height:100%}.cuad svg{width:100%;height:auto;max-width:560px;display:block}.cuad{margin:0 0 12px}.cuar .item{border:0;box-shadow:none;padding:0 0 12px;margin:0;background:none}';document.head.appendChild(css);
const T0=[['clasificaciones','👶','Tanner y otras clasificaciones'],['medidas','📏','Peso, talla y perímetro cefálico'],['nutricion','🥗','Nutrición'],['lactancia','🤱','Lactancia y calostro'],['vitaminas','💊','Vitaminas y minerales'],['diarrea','💧','Diarrea y deshidratación'],['hormonas','🧬','Hormonas en gineco (LH, FSH…)'],['endoped','🧒','Endocrino de pediatría'],['endomi','🩺','Endocrino de medicina interna'],['electrolitos','🧂','Electrolitos'],['acidobase','⚗️','Acidosis y alcalosis'],['tiroides','🦋','Tiroides'],['diabetes','🍬','Diabetes'],['respiratorio','🫁','Respiratorio'],['renal','🫘','Riñón'],['trombosis','🩸','Trombosis'],['ictericia','🟡','Ictericia y bilirrubina'],['rh','🅾️','Incompatibilidad Rh'],['marcadores','🔥','PCR y procalcitonina'],['sindromes','🧩','Síndromes con nombre']];
const MT={"Pediatría":["clasificaciones","medidas","nutricion","sindromes","lactancia","vitaminas","diarrea","electrolitos","acidobase","marcadores","endoped","tiroides","diabetes","respiratorio","renal","ictericia","rh"],"Ginecología y Obstetricia":["nutricion","sindromes","lactancia","vitaminas","marcadores","hormonas","tiroides","diabetes","rh"],"Medicina Interna":["sindromes","vitaminas","diarrea","electrolitos","acidobase","marcadores","endomi","tiroides","diabetes","respiratorio","renal","trombosis","ictericia","rh"],"Cirugía":["sindromes","electrolitos","acidobase","marcadores","tiroides","trombosis","ictericia"]},MI={'Pediatría':'👶','Ginecología y Obstetricia':'🤰','Medicina Interna':'🫀','Cirugía':'🔪'},MK=Object.keys(MT),TN=k=>T0.find(x=>x[0]===k);
const chips=()=>MK.map(m=>`<details class="tst" data-fk="cuac:${m}" ${peOpen('cuac:'+m,0)?'open':''}><summary><span><b>${MI[m]} ${esc(m)}</b> <span class="mute small">· ${MT[m].length} temas</span></span></summary><div class="cuag" style="margin:0 0 12px">${MT[m].map(k=>`<button class="btn" data-cuago="${esc(m)}|${k}">${TN(k)[1]} ${esc(TN(k)[2])}</button>`).join('')}</div></details>`).join('');
const lista=a=>a.ids.map(i=>(EL.B.IDX=EL.B.IDX||new Map(EL.B.map(q=>[q.id,q]))).get(i)).filter(q=>q&&ans(q)>=0);
const tabla=s=>s.f?`<div class="cuat"><table><thead><tr>${s.h.map(x=>`<th${x.length<11?' style="white-space:nowrap"':''}>${esc(x)}</th>`).join('')}</tr></thead><tbody>${s.f.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
const ciclo=()=>{const L=(c,d,p='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="3" ${p}/>`,t=(x,y,s,c='currentColor',a='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="13" font-weight="700" text-anchor="${a}">${s}</text>`;
  return `<div class="cuad"><svg viewBox="0 0 400 250" role="img" aria-label="Curvas de LH, FSH, estradiol y progesterona en un ciclo de 28 días"><path d="M20 210H385M202 24V210" stroke="currentColor" stroke-width="1" opacity=".4" stroke-dasharray="4 4"/>
  ${L('#d97706','M20 165C50 145 80 160 130 172S180 165 196 118S215 170 240 182S330 190 385 165')}${L('#2563eb','M20 185C90 182 150 180 175 172S192 40 198 40S212 170 235 184S330 190 385 188')}${L('#db2777','M20 195C80 192 130 175 160 120S185 85 192 88S210 165 225 158S275 115 300 125S360 185 385 195')}${L('#16a34a','M20 204C120 204 180 203 200 198S250 95 285 85S350 160 385 202','stroke-dasharray="8 4"')}
  ${t(20,226,'Día 1','currentColor','start')}${t(202,226,'Ovulación (14)')}${t(385,226,'28','currentColor','end')}${t(110,18,'Fase folicular')}${t(295,18,'Fase lútea')}</svg><p class="small"><b style="color:#2563eb">● LH</b> &nbsp; <b style="color:#d97706">● FSH</b> &nbsp; <b style="color:#db2777">● Estradiol</b> &nbsp; <b style="color:#16a34a">● Progesterona</b><br><span class="mute">Dibujo simplificado para ubicarte; no está en el cursillo.</span></p></div>`};
/* el texto se trae recién cuando se abre */
const trozos=h=>{const o=[];let a='',n=0,i=0;while(i<h.length){if(h[i]==='<'){const j=h.indexOf('>',i);if(j<0)break;const g=h.slice(i,j+1);if(!/^<(br|img)/i.test(g))n+=g[1]==='/'?-1:1;a+=g;i=j+1;continue}a+=h[i];if(h[i]==='.'&&/\s/.test(h[i+1]||'')&&n===0&&a.replace(/<[^>]+>/g,'').length>200&&/^\s+(<[^>]+>)*[A-ZÁÉÍÓÚ]/.test(h.slice(i+1,i+60))){o.push(a);a=''}i++}if(a.trim())o.push(a);return o.map(x=>`<p>${x}</p>`).join('')};
const sem=w=>SEM[w]||(SEM[w]=fetch(`repaso/s${w}.json`).then(r=>r.json()).catch(e=>{delete SEM[w];throw e}));
async function texto(d){const c=d.querySelector('.cuac');if(!c||c.dataset.ok)return;c.dataset.ok=1;const [k,n,mt]=d.dataset.cuat.split('|'),s=D.find(a=>a.k===k).s[+n],G=[];s.r.filter((r,i)=>!s.q||s.q[i]===mt).forEach(r=>{const u=G[G.length-1];if(u&&u[0]===r[0]&&u[1]===r[1])u[2].push(r[2]);else G.push([r[0],r[1],[r[2]]])});
  try{const S=await Promise.all(G.map(g=>sem(g[0])));c.innerHTML=G.map((g,i)=>{const x=S[i].secs[g[1]];return `<p class="small mute" style="margin-top:6px"><b>${esc(WKL(g[0]))}${S[i].s?' · '+esc(S[i].s):''} · ${esc(x.h.replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' '))}</b></p>${g[2].map(j=>trozos(x.p[j])).join('')}<button class="chip small" data-src="${g[0]}|${g[1]}|${g[2][0]}" style="margin:0 0 12px">📖 Abrir en el cursillo</button>`}).join('')}
  catch(e){delete c.dataset.ok;c.innerHTML='<p class="small">No se pudo cargar. Revisá la conexión y volvé a abrirlo.</p>'}}
const tiene=(s,m)=>s.m.includes(m);
const bloque=(a,s,i,m)=>{const fk=`cua:${m}:${a.k}:${i}`,tx=s.r.filter((r,j)=>!s.q||s.q[j]===m).length;return `<details class="tst" data-fk="${fk}" ${peOpen(fk,0)?'open':''}><summary><span><b>${esc(s.n)}</b></span></summary>
  ${s.g?`<p class="small">⚠️ ${esc(s.g)}</p>`:''}${s.dib?ciclo():''}${tabla(s)}${s.nota?`<p class="small">📝 ${esc(s.nota)}</p>`:''}
  ${tx?`<details class="cuax" data-cuat="${a.k}|${i}|${m}" data-fk="${fk}:t" ${peOpen(fk+':t',s.f||s.dib?0:1)?'open':''}><summary>📖 Texto del cursillo</summary><div class="cuac"><p class="mute small">Cargando…</p></div></details>`:''}</details>`};
const rep=(a,L,m)=>{const n=REP[m+a.k];return n?`<div class="cuar" style="margin:12px 0">${L.slice(0,n).map(q=>`<details class="tst"><summary><span>${esc(q.q)}</span></summary>${reviewItem(q,-2)}</details>`).join('')}${L.length>n?`<button class="btn" data-cuam="${m}|${a.k}">Ver más (quedan ${L.length-n})</button>`:''}</div>`:''};
const de=(a,m)=>lista(a).filter(q=>q.s===m);
const carta=(a,m)=>{const S=a.s.map((s,i)=>[s,i]).filter(x=>tiene(x[0],m)),L=de(a,m),T=lista(a).length,fk=`cua:${m}:${a.k}`;return `<details class="cuatm" id="cua-${MK.indexOf(m)}-${a.k}" data-fk="${fk}" ${peOpen(fk,0)?'open':''}><summary><b>${a.ic} ${esc(TN(a.k)[2])}</b> <span class="mute small">· ${S.length} cuadro${S.length===1?'':'s'}</span></summary>
  <div class="row" style="gap:8px;margin:4px 0 12px">${L.length?`<button class="btn pri" data-cuap="${m}|${a.k}">✍️ Hacer test (${L.length})</button><button class="btn" data-cuar="${m}|${a.k}">${REP[m+a.k]?'Cerrar repaso':'📖 Repasar con respuestas'}</button>`:'<span class="small mute">No hay preguntas de este tema en esta materia.</span>'}${T>L.length?`<button class="chip small" data-cuap="|${a.k}">Test con todas las materias (${T})</button>`:''}</div><div class="cuarb">${rep(a,L,m)}</div>${S.map(x=>bloque(a,x[0],x[1],m)).join('')}</details>`};
const materia=m=>{const X=D.filter(a=>a.s.some(s=>tiene(s,m)));return `<details class="card cpcfg" data-cuamt="${esc(m)}" data-fk="cua:${m}" ${peOpen('cua:'+m,0)?'open':''}><summary><b>${MI[m]} ${esc(m)}</b> <span class="mute small">· ${X.length} temas</span></summary>${X.map(a=>carta(a,m)).join('')}</details>`};
window.cuadrosPage=function(){if(!D||!EL.B.length){if(!D&&!pide){pide=1;fetch('apartados.json').then(r=>r.json()).then(d=>{D=d}).catch(()=>{const p=document.querySelector('#app .empty');if(p&&location.hash==='#cuadros')p.textContent='No se pudo cargar. Revisá la conexión y volvé a entrar.'}).finally(()=>{pide=0;if(D&&location.hash==='#cuadros')render()})}return '<h1>🗂️ Cuadros por tema</h1><p class="empty">Cargando…</p>'}
  return `<h1>🗂️ Cuadros por tema</h1><p class="mute" style="max-width:66ch">Tocá la materia, después el tema y después el cuadro. Los datos salen del cursillo; lo que no, está avisado.</p><div class="mbar"><button class="chip small" data-mall="0">📁 Plegar todo</button><button class="chip small" data-mall="1">📂 Desplegar</button></div>${MK.map(materia).join('')}`};
document.addEventListener('toggle',e=>{const d=e.target;if(D&&d.open&&d.matches&&d.closest('[id^="cua-"]')){const v=d.matches('.cuax')?d:d.querySelector(':scope>.cuax[open]');if(v)texto(v)}},true);
const abre=()=>{if(!ir||!D)return;const [m,k]=ir.split('|'),d=document.getElementById(`cua-${MK.indexOf(m)}-${k}`);if(!d)return;ir='';document.querySelectorAll('#app [data-cuamt]').forEach(x=>x.open=x.dataset.cuamt===m);d.parentElement.querySelectorAll('.cuatm').forEach(x=>x.open=x===d);setTimeout(()=>window.scrollTo(0,d.getBoundingClientRect().top+scrollY-90),90)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-cuago],[data-cuap],[data-cuar],[data-cuam]');if(!b)return;const d=b.dataset;
  if(d.cuago){ir=d.cuago;if(location.hash==='#cuadros')render();else location.hash='cuadros';return}
  const [m,k]=(d.cuap||d.cuar||d.cuam).split('|'),a=D.find(x=>x.k===k),L=m?de(a,m):lista(a);
  if(d.cuap){start(shuffle(L),'practica',72,TN(k)[2]+(m?' · '+EL.SHORT[m]:''),true);return}
  REP[m+k]=d.cuam?REP[m+k]+15:REP[m+k]?0:15;const c=document.getElementById(`cua-${MK.indexOf(m)}-${k}`);c.querySelector('.cuarb').innerHTML=rep(a,L,m);c.querySelector('[data-cuar]').textContent=REP[m+k]?'Cerrar repaso':'📖 Repasar con respuestas'});
const antes=window.masAfter;window.masAfter=function(h){antes(h);const app=document.getElementById('app');
  if(h==='cuadros'){app.querySelectorAll('.tst[open]>.cuax[open]').forEach(texto);abre()}
  if((h==='estudio'||h==='apartados')&&!app.querySelector('.cuacard')){const g=app.querySelector('.tscard')||app.querySelector('h1');if(g)g.insertAdjacentHTML('beforebegin',`<details class="card cpcfg cuacard" data-fk="cua:card" ${peOpen('cua:card',1)?'open':''}><summary><b>🗂️ Cuadros por tema</b></summary><p class="small mute" style="margin:6px 0 10px">Tocá una materia para ver sus temas.</p>${chips()}</details>`)}};
if(EL.B.length&&['cuadros','estudio','apartados'].includes(location.hash.slice(1)))render();
})();

/* ================= Material: las semanas aparecen recién al desplegar ================= */
(()=>{
const {peOpen}=EL,css=document.createElement('style');css.textContent='.wkall{margin:14px 0}.wkall>.grid{margin-top:12px}.wkall>summary .off,.wkall[open]>summary .on{display:none}.wkall[open]>summary .off{display:inline}';document.head.appendChild(css);
let abrir=false;
document.addEventListener('click',e=>{const b=e.target.closest('[data-rmode="orden"]');if(!b)return;abrir=true},true);
const caja=(fk,t,n)=>{const d=document.createElement('details');d.className='card cpcfg wkall';d.dataset.fk=fk;d.open=!!peOpen(fk,0);d.innerHTML=`<summary><b>${t}</b> <span class="mute small">· ${n} semanas</span></summary>`;return d};
const antes=window.masAfter;window.masAfter=function(h){antes(h);if(h!=='repaso'||EL.RW)return;const app=document.getElementById('app');
  [...app.querySelectorAll(':scope>.grid')].forEach(g=>{const n=g.querySelectorAll(':scope>.wk').length;if(!n)return;const p=g.previousElementSibling,m=p&&p.tagName==='H2'?p:null,s=m?m.firstChild.textContent.trim():'';
    const d=caja(m?'rep:'+s:'rep:todas',m?`📚 ${s}`:'📅 <span class="on">Desplegar</span><span class="off">Plegar</span> todas las semanas',n);if(!m&&abrir)d.open=true;g.before(d);if(m)m.remove();d.appendChild(g)});abrir=false;
  const B=[...app.querySelectorAll(':scope>.row>button')],x=B.find(b=>/^Desplegar todas las semanas$/.test(b.textContent.trim())),y=B.find(b=>/^Plegar todas$/.test(b.textContent.trim())),k=app.querySelectorAll('.wkall');if(!x)return;
  if(k.length!==1){x.remove();if(y)y.remove();return}
  x.textContent='Abrir los temas de cada semana';const r=document.createElement('div');r.className='row';r.style.cssText='gap:6px;margin-top:12px';r.append(x);if(y){y.textContent='Cerrar los temas';r.append(y)}k[0].querySelector('summary').after(r)};
if(EL.B.length&&location.hash==='#repaso')render();
})();

/* ================= Volver: botón arriba en todas las pantallas y uno flotante al bajar ================= */
(()=>{
const {esc}=EL,N={inicio:'Inicio',practicar:'Practicar',anios:'Por año',repaso:'Repaso',videos:'Videos',estudio:'Estudio',jugar:'Jugar',simulacros:'Simulacros',turbos:'Turbos',fcm:'FCM-UNA',paraexamen:'Para el examen',temas:'Lo que más sale',banco:'Banco',progreso:'Progreso',plan:'Plan de estudio',cronograma:'Cronograma',apartados:'Apartados',memorizar:'Memorizar',esquema:'Esquema',hitos:'Hitos',gineco:'Ruta de Ginecología',evaluaciones:'Evaluaciones',tests:'Tests y escalas',cuadros:'Cuadros por tema',corazon:'Caras del corazón',niveles:'Niveles',resultado:'Resultado',examen:'el examen'};
const PADRE={cuadros:'estudio',tests:'estudio',corazon:'estudio',niveles:'estudio',memorizar:'estudio',apartados:'estudio',gineco:'estudio',plan:'estudio',cronograma:'estudio',esquema:'repaso',hitos:'repaso',evaluaciones:'repaso',turbos:'simulacros',fcm:'simulacros'};
const css=document.createElement('style');css.textContent='.volv{margin:0 0 12px}#volvf{position:fixed;left:12px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:39;width:48px;height:48px;border-radius:50%;border:2px solid var(--line);background:var(--paper);color:var(--ink);font-size:22px;font-weight:800;box-shadow:0 3px 12px rgba(0,0,0,.25);cursor:pointer}#volvf[hidden]{display:none}';document.head.appendChild(css);
const f=document.createElement('button');f.id='volvf';f.type='button';f.textContent='←';f.hidden=true;document.body.appendChild(f);
let P=[],A=null,yendo=null,y0=0;
const pagina=()=>{const x=document.getElementById('app').dataset.page||'inicio',w=x==='repaso'&&EL.RW?EL.RW.wk:0;return {k:x+(w?':'+w:''),x,w,y:0,s:0,t:Date.now()}};
const destino=()=>P[P.length-1]||(A&&A.w?{x:'repaso',k:'repaso',w:0}:A&&A.x!=='inicio'?{x:PADRE[A.x]||'inicio',k:PADRE[A.x]||'inicio',w:0}:null);
const nombre=d=>d.w?EL.WKL(d.w):N[d.x]||'atrás';
/* guarda por dónde ibas en cada pantalla; un cambio de pantalla lleva el scroll a 0, por eso se anota mientras te movés */
addEventListener('scroll',()=>{y0=scrollY;if(A&&Date.now()-A.t>500)A.y=y0;ver()},{passive:true});
const ver=()=>{const d=A&&destino();f.hidden=!d||y0<350||!!document.querySelector('dialog[open]');if(d){f.setAttribute('aria-label','Volver a '+nombre(d));f.title='Volver a '+nombre(d)}};
function vuelve(){const d=destino();if(!d)return;P.pop();yendo=d;
  if(d.w){const b=document.createElement('button');b.dataset.tbgo=d.w+'|'+(d.s||0);b.hidden=true;document.body.appendChild(b);b.click();b.remove();return}
  if(d.x==='repaso'&&A.w){const r=document.getElementById('rback');if(r){r.click();if(d.y)setTimeout(()=>scrollTo(0,d.y),80);return}}
  if(location.hash.slice(1)===d.x||(d.x==='inicio'&&!location.hash.slice(1)))render();else location.hash=d.x}
document.addEventListener('click',e=>{if(e.target.closest('[data-volver],#volvf'))vuelve();else{const s=e.target.closest('[data-rs]');if(s&&A)A.s=+s.dataset.rs}});
const antes=window.masAfter;window.masAfter=function(h){antes(h);const app=document.getElementById('app'),n=pagina();
  if(!A)A=n;else if(n.k!==A.k){
    const paso=A.x==='repaso'&&!A.w&&n.w&&Date.now()-A.t<1500&&P.length&&A.via; /* la lista de semanas que se ve un instante mientras carga */
    if(yendo){if(n.k===yendo.k){n.y=yendo.y;n.s=yendo.s;const y=yendo.y;yendo=null;if(y)[60,350,900].forEach(t=>setTimeout(()=>{if(A===n&&Math.abs(scrollY-y)>40)scrollTo(0,y)},t))}else n.via=1;A=n}
    else{const u=P[P.length-1];if(u&&u.k===n.k){P.pop();n.s=u.s;const y=u.y;setTimeout(()=>{if(A===n)scrollTo(0,y)},60)}else if(!paso&&A.x!=='examen'){const c=app.querySelector('.tabs [data-rs][aria-pressed="true"]');P.push(A);if(P.length>40)P.shift();scrollTo(0,0);if(n.x==='repaso'&&!n.w)n.via=1}A=n}
    if(n.x==='inicio'&&!yendo)P=[];
    if(n.w&&!n.s){const t=app.querySelector('.tabs [data-rs][aria-pressed="true"]');if(t)n.s=+t.dataset.rs}}
  y0=scrollY;pon()};
function pon(){const app=document.getElementById('app'),d=A&&destino();ver();if(!d||app.querySelector('.volv')||document.getElementById('repfrom')||(A.w&&d.x==='repaso'&&!d.w))return;
  app.insertAdjacentHTML('afterbegin',`<div class="volv"><button class="btn" data-volver="1">← Volver a ${esc(nombre(d))}</button></div>`)}
new MutationObserver(()=>{if(!document.querySelector('#app>.volv'))pon()}).observe(document.getElementById('app'),{childList:true});
if(EL.B.length)render();
})();
/* ---------- 📅 Evaluaciones de este año: todos los formularios del cursillo, para practicar acá ---------- */
(()=>{
const {esc}=EL,AN='2026-2027',MAT=[['Medicina Interna','🫀'],['Pediatría','👶'],['Ginecología y Obstetricia','🤰'],['Cirugía','🔪']],VER={};
window.evNom=k=>(({sp1:'Salud Pública · Primer Cuestionario',sp2:'Salud Pública · Segundo Cuestionario',ci1:'Primer compendio intensivo',ci2:'Segundo compendio intensivo'})[k]||'Evaluación Semana '+k)+' · '+AN;
const de=k=>EL.B.filter(q=>q.ev===k).sort((a,b)=>a.n-b.n);
const st=document.createElement('style');st.textContent='.evf>summary .tag{margin-left:4px}.evf .evb{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 12px}.evf .evq{margin:0 0 12px}.evf.ok{border-color:#10b981}';document.head.appendChild(st);
const ult=k=>{const t=evNom(k),x=(EL.ST.sess||[]).filter(s=>s.title===t).slice(-1)[0];return x?` · tu último: ${x.ok}/${x.n}`:''};
function form(f){const n=de(f.k).length,d=!!EL.EVD[f.m],v=VER[f.k];
  return `<details class="tst evf ${d?'ok':''}" data-fk="evf:${f.k}" ${EL.peOpen('evf:'+f.k,0)?'open':''}><summary><span><b>${f.t}</b>${d?' ✅':''}<br><span class="mute small">${esc(f.d)} · ${n} preguntas${ult(f.k)}</span></span></summary>
  <div class="evb"><button class="btn pri" data-evgo="${f.k}|practica">✍️ Practicar (${n})</button><button class="btn" data-evgo="${f.k}|simulacro">⏱️ Como examen</button>${f.sb?f.sb.map(s=>`<button class="chip small" data-evgo="${f.k}|practica|${esc(s)}">Solo ${esc(EL.SHORT[s]||s)}</button>`).join(''):''}</div>
  <div class="evb"><button class="chip small" data-evver="${f.k}">${v?'Ocultar preguntas y respuestas':'👁️ Ver preguntas y respuestas'}</button>${f.w?`<button class="chip small" data-tbgo="${f.w}|0">📖 Leer el tema</button>`:''}<a class="chip small" href="${f.u}" target="_blank" rel="noopener" style="text-decoration:none">📝 Formulario original</a><button class="chip small" data-evx="${f.m}" aria-pressed="${d}">${d?'✅ Hecha':'Marcar como hecha'}</button></div>
  ${v?`<div class="evq">${de(f.k).map(q=>`<details class="tst"><summary><span>${q.n}. ${esc(q.q)}</span></summary>${reviewItem(q,-2)}</details>`).join('')}</div>`:''}</details>`}
const FO=()=>{const G='https://forms.gle/',W=(EL.RI||[]).filter(w=>EL.EVW(w.wk)).sort((a,b)=>a.wk-b.wk).map(w=>({k:String(w.wk),m:w.wk,w:w.wk,s:w.s,t:'Semana '+w.wk,d:w.h.slice(0,3).join(' · ')+(w.h.length>3?' …':''),u:EL.EVW(w.wk)}));
  return{W,S:EL.EVX.map((x,i)=>({k:'sp'+(i+1),m:'sp'+i,w:41,t:x.t,d:'Salud Pública',u:G+x.u})),C:EL.EVI.map(x=>({k:x.k,m:x.k,t:x.t,d:x.d,u:G+x.u,sb:x.k==='ci1'?['Medicina Interna','Pediatría']:['Ginecología y Obstetricia','Cirugía']}))}};
// Los compendios de este año, también en Simulacros y en Para el examen
const nuevo=(id,L,ti,q,mz)=>{if(!EL.B.length)return '';const n=L.reduce((a,f)=>a+de(f.k).length,0);return `<details class="card cpcfg" data-fk="ev:${id}" ${EL.peOpen('ev:'+id,0)?'open':''} style="margin:0 0 12px"><summary><b>${ti} ${AN}</b> <span class="tag hot">🆕 este año</span> <span class="mute small">· ${L.length} ${q} · ${n} preguntas</span></summary><div class="row" style="margin:4px 0 10px"><button class="chip small" data-evgo="${L.map(f=>f.k).join(',')}|practica||${mz}">🔀 Practicar los dos mezclados (${n})</button></div>${L.map(form).join('')}</details>`};
window.intNuevo=()=>nuevo('intn',FO().C,'🔥 Compendios intensivos','compendios','Compendios intensivos');
window.spNuevo=()=>nuevo('spn',FO().S,'🏥 Cuestionarios de Salud Pública','cuestionarios','Salud Pública');
document.addEventListener('click',e=>{const b=e.target.closest('[data-spw]');if(!b)return;const w=+b.dataset.spw;start(EL.B.filter(q=>q.wk===w&&EL.ans(q)>=0),'practica',72,'Salud Pública · cursillo '+(w===40?'2025-2026':AN),true)});
window.evalPage=()=>{
  if(!EL.RI||!EL.B.length)return evaluaciones();
  const {W,S,C}=FO(),T=[...W,...S,...C],dn=T.filter(f=>EL.EVD[f.m]).length,tq=EL.B.filter(q=>q.ev).length;
  const gr=(id,ti,L,ab)=>{const d=L.filter(f=>EL.EVD[f.m]).length,n=L.reduce((a,f)=>a+de(f.k).length,0);return `<details class="card cpcfg" data-fk="ev:${id}" ${EL.peOpen('ev:'+id,ab)?'open':''}><summary><b>${ti}</b> <span class="mute small">· ${L.length} formularios · ${n} preguntas · ${d}/${L.length} hechos${d===L.length?' ✅':''}</span></summary><div class="row" style="margin:4px 0 10px"><button class="chip small" data-evgo="${L.map(f=>f.k).join(',')}|practica||${esc(ti)}">🔀 Practicar todas mezcladas (${n})</button></div>${L.map(form).join('')}</details>`};
  return `<h1>📅 Evaluaciones de este año (${AN})</h1><p class="mute" style="max-width:64ch">Todos los formularios del Cursillo de Apo de este año, con sus ${tq.toLocaleString('es')} preguntas para practicar acá, sin entrar a Google. Tocá una materia y después la semana.</p>
  <details class="card cpcfg" data-fk="ev:nota" ${EL.peOpen('ev:nota',0)?'open':''}><summary><b>📝 Sobre las respuestas</b></summary><p class="small" style="margin:4px 0 8px">Los formularios no muestran la respuesta oficial. Las respuestas las busqué en el material del cursillo: cuando está, te muestra la parte exacta. Las que no encontré escritas ahí llevan una nota 📝 y es la que creo correcta.</p></details>
  <div class="card" style="margin:12px 0"><b>${dn} de ${T.length} hechos</b><div class="prog" style="margin-top:8px"><i style="width:${T.length?dn/T.length*100:0}%"></i></div></div>
  ${MAT.map(([m,e])=>gr(m,`${e} ${EL.SHORT[m]||m}`,W.filter(f=>f.s===m),0)).join('')}
  ${gr('sp','🏥 Salud Pública',S,0)}${gr('ci','🔥 Compendios intensivos',C,0)}`};
document.addEventListener('click',e=>{const v=e.target.closest('[data-evver]');
  if(v){const k=v.dataset.evver;VER[k]=!VER[k];const y=scrollY;render();scrollTo(0,y);return}
  const b=e.target.closest('[data-evgo]');if(!b)return;const [ks,m,s,ti]=b.dataset.evgo.split('|'),K=ks.split(','),L=K.flatMap(de).filter(q=>!s||q.s===s);
  start(L,m,72,K.length>1?`${ti} · Evaluaciones ${AN}`:evNom(ks)+(s?' · '+(EL.SHORT[s]||s):''),K.length<2)});
if(EL.B.length&&/^#(evaluaciones|simulacros|paraexamen)$/.test(location.hash))render();
})();
