// Requiere Playwright con Chromium. Uso: node tests/ebook.test.js
const {chromium}=require('playwright');const U=require('url').pathToFileURL(require('path').join(__dirname,'..','comes-al-reves.html')).href;
(async()=>{const b=await chromium.launch(),errs=[];
const mk=async o=>{const p=await (await b.newContext(o)).newPage();p.on('console',m=>['error','warning'].includes(m.type())&&errs.push(m.text()));p.on('pageerror',e=>errs.push(e.message));await p.goto(U);return p};
const ok=(n,v)=>{if(!v)process.exitCode=1;console.log(v?'ok  ':'FAIL',n)};
const p=await mk({viewport:{width:1360,height:820}}),T=s=>p.textContent(s);
ok('barra oculta en portada',!(await p.isVisible('#bar')));
ok('corona parte invertida',(await p.getAttribute('#spin2','transform')).includes('180'));
await p.evaluate(()=>scrollTo({top:700,behavior:'instant'}));await p.waitForTimeout(200);ok('corona sube al bajar',await p.getAttribute('#spin2','transform')==='rotate(0.00)');
ok('titulo se endereza',await p.evaluate(()=>/rotate\(0deg\)|rotate\(0\.00deg\)/.test(document.querySelector('.flip').style.transform)));
await p.evaluate(()=>document.querySelector('#indice').scrollIntoView({behavior:'instant'}));await p.waitForTimeout(200);ok('barra pagina 3',(await T('#bt'))==='Página 3 de 11');
for(let i=0;i<3;i++){await p.click('#bn');await p.waitForTimeout(900)}ok('avanza a pagina 6',(await T('#bt'))==='Página 6 de 11');
await p.click('#bn');ok('pagina 7 abre receta',await p.isVisible('dialog')&&(await T('#rt')).includes('Huevos'));
await p.click('#pp');ok('2 personas duplica',(await T('#li')).includes('4 huevos')&&(await T('#li')).includes('1 palta (aguacate) madura'));
await p.click('label:has(#s-huevos-0)');await p.click('label:has(#i-huevos-1)');
const names=new Set([await T('#rt')]);for(let i=0;i<3;i++){await p.click('#rx');names.add(await T('#rt'))}ok('4 recetas',names.size===4);
await p.click('#pp');await p.click('#pp');ok('fracciones',(await T('#li')).includes('2 ¼ tazas de porotos'));
await p.keyboard.press('Escape');ok('escape cierra',!(await p.isVisible('dialog')));
await p.reload();await p.click('.dish .btn');ok('recuerda marcas',await p.isChecked('#s-huevos-0')&&await p.isChecked('#i-huevos-1')&&(await T('#po'))==='2 personas');
await p.click('#cl');ok('desmarcar',!(await p.isChecked('#s-huevos-0')));await p.click('.x');
ok('foco vuelve al boton',await p.evaluate(()=>document.activeElement.dataset.r==='huevos'));
await p.click('#sub button >> nth=2');ok('indice abre receta',(await T('#rt')).includes('Yogur'));await p.click('.x');
ok('sin red',await p.evaluate(()=>performance.getEntriesByType('resource').filter(r=>!r.name.startsWith('data:')).length)===0);
ok('ids unicos',await p.evaluate(()=>{const i=[...document.querySelectorAll('[id]')].map(e=>e.id);return i.length===new Set(i).size}));
ok('enlaces internos',await p.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].every(a=>document.querySelector(a.getAttribute('href')))));
const q=await mk({viewport:{width:360,height:740},reducedMotion:'reduce'});
for(const w of [360,600,899,1100]){await q.setViewportSize({width:w,height:740});await q.waitForTimeout(80);ok('ancho '+w,await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}
ok('movimiento reducido: texto visible',await q.evaluate(()=>[...document.querySelectorAll('.w')].every(w=>getComputedStyle(w).opacity==='1')));
console.log('errores',errs);if(errs.length)process.exitCode=1;await b.close()})()
