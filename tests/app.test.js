// Requiere Playwright con Chromium. Uso: node tests/app.test.js
const {chromium}=require('playwright');const U=require('url').pathToFileURL(require('path').join(__dirname,'..','app.html')).href;
(async()=>{const b=await chromium.launch(),errs=[];const ok=(n,v)=>{if(!v)process.exitCode=1;console.log(v?'ok  ':'FAIL',n)};
const mk=async(o,h='13:20')=>{const c=await b.newContext(o),p=await c.newPage();p.setDefaultTimeout(5000);p.on('console',m=>['error','warning'].includes(m.type())&&errs.push(m.text()));p.on('pageerror',e=>errs.push(e.message));await p.clock.setFixedTime(new Date(`2026-12-30T${h}:00`));await p.goto(U);return p};
const M={viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'};
const p=await mk(M),T=s=>p.textContent(s),W=t=>new Promise(r=>setTimeout(r,t)),left=async()=>+(await T('#yn')).replace(',','');
ok('sugiere almuerzo a las 13:20',(await T('#gt'))==='Toca almorzar');const l0=await left();
await p.tap('[data-eat] >> nth=0');await W(120);const l1=await left();ok('registrar baja lo que falta',l1<l0);ok('pasa a la cena',(await T('#gt'))==='Toca cenar');
await p.tap('#to button');await W(60);ok('deshacer',await left()===l0);
await p.evaluate(()=>document.querySelector('.rb[data-w="250"]').click());ok('agua suma 250 ml',(await T('.wt .n')).trim()==='1.0 L');
await p.evaluate(()=>document.querySelector('#tb').click());await p.tap('.sps button >> nth=0');ok('correr 45 min, 70 kg',(await T('#ts')).includes('515'));await p.tap('#ts');await W(60);ok('entrenar sube la meta',await left()===l0+515);
await p.evaluate(()=>document.querySelector('[data-add="1"]').click());await p.fill('#ak','0');await p.tap('#ag');ok('valida calorías',await p.isVisible('#ak'));await p.fill('#ak','600');await p.fill('#ap','30');await p.tap('#ag');await W(60);ok('comida libre',await left()===l0+515-600);
await p.evaluate(()=>[...document.querySelectorAll('[data-del]')].at(-1).click());await W(60);ok('quitar comida',await left()===l0+515);
await p.tap('nav button[data-t="0"]');await W(60);ok('20 recetas',await p.locator('.rc').count()===20);await p.fill('#q','platano');ok('busca en todo el libro',await p.locator('.rc').count()>=4);await p.fill('#q','zzz');ok('sin resultados avisa',(await T('#gr')).includes('No encontré'));
await p.tap('#sg button >> nth=2');await p.tap('.ch[data-f="s"]');ok('filtros',await p.evaluate(()=>{const n=document.querySelectorAll('.rc').length;return n>0&&n<20}));
await p.tap('.rc >> nth=0');await W(60);ok('abre receta',await p.isVisible('#go'));const k=+(await T('#go')).match(/([\d,]+) kcal/)[1].replace(',','');await p.tap('#pp');ok('más porciones, más calorías',+(await T('#go')).match(/([\d,]+) kcal/)[1].replace(',','')>k);
await p.tap('#ig button >> nth=0');ok('marca ingrediente',await p.getAttribute('#ig button','aria-pressed')==='true');await p.tap('#pm');ok('conserva la marca',await p.getAttribute('#ig button','aria-pressed')==='true');
const g=await p.locator('.gb').boundingBox();await p.mouse.move(195,g.y+15);await p.mouse.down();await p.mouse.move(195,g.y+240,{steps:5});await p.mouse.up();await W(80);ok('arrastrar cierra',!(await p.isVisible('#go')));
await p.tap('nav button[data-t="2"]');await W(60);ok('7 días',await p.locator('#wk button').count()===7);const w=(await T('#wd'));await p.tap('#wk button >> nth=1');ok('toca un día',(await T('#wd'))!==w);
await p.evaluate(()=>document.querySelector('[data-s="g"][data-v="1"]').click());ok('sube la meta',(await T('#se')).includes('2,500 kcal'));await p.evaluate(()=>document.querySelector('[data-h="n"]').click());await W(60);ok('entreno de noche cambia reparto',(await T('#se')).includes('Más cena'));
await p.reload();ok('recuerda todo',(await T('#se')).includes('2,500 kcal')&&(await T('.wt .n')).trim()==='1.0 L');
ok('botones de 44 px',await p.evaluate(()=>[...document.querySelectorAll('nav button,.b,.pls,.rb,.ch,.lk,.sg button,.sp button')].every(e=>{const r=e.getBoundingClientRect();return !r.width||r.height>=43.5})));
ok('ids únicos',await p.evaluate(()=>{const i=[...document.querySelectorAll('[id]')].map(e=>e.id);return i.length===new Set(i).size}));ok('sin red',await p.evaluate(()=>performance.getEntriesByType('resource').filter(r=>!r.name.startsWith('data:')).length)===0);
ok('mañana sugiere desayuno',(await (await mk(M,'08:00')).textContent('#gt'))==='Toca desayunar');
const s=await mk({viewport:{width:340,height:640}});ok('340 px sin desborde',await s.evaluate(()=>[...document.querySelectorAll('.sc')].every(e=>e.scrollWidth<=e.clientWidth)));
console.log('errores',errs);if(errs.length)process.exitCode=1;await b.close()})()
