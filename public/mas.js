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
