// Requiere Playwright con Chromium. Uso: node tests/ebook.test.js
const {chromium}=require('playwright');const U=require('url').pathToFileURL(require('path').join(__dirname,'..','comes-al-reves.html')).href;
(async()=>{const b=await chromium.launch(),errs=[];
const mk=async o=>{const p=await (await b.newContext(o)).newPage();p.on('console',m=>['error','warning'].includes(m.type())&&errs.push(m.text()));p.on('pageerror',e=>errs.push(e.message));await p.goto(U);return p};
const ok=(n,v)=>{if(!v)process.exitCode=1;console.log(v?'ok  ':'FAIL',n)};
const p=await mk({viewport:{width:1360,height:820}}),T=s=>p.textContent(s),N=s=>p.locator(s).count();
const jump=async s=>{await p.evaluate(s=>document.querySelector(s).scrollIntoView({behavior:'instant'}),s);await p.waitForTimeout(150)};
ok('barra oculta en portada',!(await p.isVisible('#bar')));
await p.evaluate(()=>scrollTo({top:700,behavior:'instant'}));await p.waitForTimeout(200);ok('corona sube al bajar',await p.getAttribute('#spin2','transform')==='rotate(0.00)');
for(const k of [0,1,2])ok(`20 recetas en capítulo ${k+1}`,await N(`#g${k} .card`)===20);
ok('60 nombres distintos',await p.evaluate(()=>new Set([...document.querySelectorAll('.card b')].map(e=>e.textContent)).size)===60);
ok('desayuno > almuerzo > cena en calorías',await p.evaluate(()=>{const a=[0,1,2].map(k=>{const v=[...document.querySelectorAll(`#g${k} em`)].map(e=>+e.textContent.match(/(\d+) kcal/)[1]);return v.reduce((x,y)=>x+y)/v.length});return a[0]>a[1]&&a[1]>a[2]}));
await jump('#recetas-1');
await p.click('.flt[data-ch="0"] [data-f=lv] button:nth-child(4)');ok('filtro dificultad',await N('#g0 .card')===4);
await p.click('.flt[data-ch="0"] [data-f=lv] button:nth-child(1)');await p.click('.flt[data-ch="0"] [data-f=sz] button:nth-child(2)');
ok('filtro ingredientes',await p.evaluate(()=>[...document.querySelectorAll('#g0 em')].every(e=>+e.textContent.match(/(\d+) ingredientes/)[1]<=5)));
await p.click('.flt[data-ch="0"] [data-f=sz] button:nth-child(1)');await p.fill('#q0','PLATANO');ok('búsqueda sin tildes',await N('#g0 .card')>=3&&await N('#g0 .card')<20);
await p.fill('#q0','xyz');ok('búsqueda vacía avisa',(await T('#g0')).includes('No hay recetas'));await p.fill('#q0','');ok('vuelve a 20',await N('#g0 .card')===20);
await p.click('#g0 .card >> nth=0');ok('abre receta',(await T('#rt'))==='La Corona de Huevo');
await p.click('#pp');ok('1 ½ porciones',(await T('#po'))==='1 ½ porciones'&&(await T('#li')).includes('4 ½ huevos'));await p.click('#pp');ok('2 porciones',(await T('#li')).includes('6 huevos')&&(await T('#li')).includes('1 palta (aguacate)'));
await p.click('label:has(#s-r0-0-0)');const a=await T('#pt');await p.click('.ask button:nth-child(4)');ok('prompt cambia',a!==(await T('#pt'))&&(await T('#pt')).includes('sin lácteos')&&(await T('#pt')).includes('6 huevos'));
await p.click('#rx');ok('receta siguiente',(await T('#rt'))==='Tortilla del Castillo');await p.keyboard.press('Escape');ok('escape cierra',!(await p.isVisible('dialog')));
let bad=0;for(const c of await p.locator('.card').all()){await c.evaluate(e=>e.click());if(!(await p.locator('#dlg .rh svg').count())||(await p.locator('#dlg ol li').count())<3||/undefined|NaN/.test(await p.textContent('#dlg')))bad++;await p.evaluate(()=>dlg.close())}ok('las 60 abren completas',bad===0);
await p.evaluate(()=>{const e=document.querySelector('#kc');e.value=3000;e.dispatchEvent(new Event('input'))});ok('calorías',(await T('#kco'))==='3,000 kcal'&&/1,350/.test(await T('#kb'))&&/1,050/.test(await T('#kb'))&&/600/.test(await T('#kb')));
await p.fill('#w0','80');await p.fill('#w1','78');await p.fill('#w2','1');ok('sudor',(await T('#wo'))==='2.5%'&&(await T('#wt')).includes('2.0 L'));await p.fill('#w1','');ok('sudor incompleto avisa',(await T('#wt')).includes('Completa'));
await p.evaluate(()=>{const e=document.querySelector('#bd');e.value=24;e.dispatchEvent(new Event('input'))});ok('hora de cena',(await T('#bdo'))==='0:00'&&(await T('#bdr'))==='20:00 y 22:00');
const ps=new Set();for(let i=0;i<5;i++){await p.evaluate(i=>document.querySelector('#ap'+i).click(),i);ps.add(await T('#apt'))}ok('5 prompts de apps',ps.size===5);
await p.reload();ok('recuerda datos',(await T('#kco'))==='3,000 kcal');await p.evaluate(()=>document.querySelector('.card').click());ok('recuerda marcas',await p.isChecked('#s-r0-0-0')&&(await T('#po'))==='2 porciones');await p.click('.x');
await jump('#indice');for(let i=0;i<4;i++){await p.click('#bn');await p.waitForTimeout(900)}ok('barra avanza a página 7',(await T('#bt'))==='Página 7 de 77');await p.click('#bn');ok('página 8 abre receta',(await T('#rt'))==='La Corona de Huevo');await p.click('.x');
ok('sin red',await p.evaluate(()=>performance.getEntriesByType('resource').filter(r=>!r.name.startsWith('data:')).length)===0);
ok('ids únicos',await p.evaluate(()=>{const i=[...document.querySelectorAll('[id]')].map(e=>e.id);return i.length===new Set(i).size}));
ok('enlaces internos',await p.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].every(a=>document.querySelector(a.getAttribute('href')))));
const q=await mk({viewport:{width:360,height:740},reducedMotion:'reduce'});
for(const w of [360,600,899,1100]){await q.setViewportSize({width:w,height:740});await q.waitForTimeout(80);ok('ancho '+w,await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}
ok('movimiento reducido: texto visible',await q.evaluate(()=>[...document.querySelectorAll('.w')].every(w=>getComputedStyle(w).opacity==='1')));
console.log('errores',errs);if(errs.length)process.exitCode=1;await b.close()})()
