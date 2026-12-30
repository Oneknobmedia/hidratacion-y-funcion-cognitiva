// Requiere Playwright con Chromium. Las capturas quedan en tests/out/
const {chromium}=require('playwright');const path=require('path');
const U=require('url').pathToFileURL(path.join(__dirname,'..','hidratacion-y-cerebro.html')).href,OUT=path.join(__dirname,'out');require('fs').mkdirSync(OUT,{recursive:true});
(async()=>{const args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'];const b=await chromium.launch({args});const errs=[];
const mk=async(o,init)=>{const c=await b.newContext(o);const p=await c.newPage();if(init)await p.addInitScript(init);p.on('console',m=>{if(!/ReadPixels/.test(m.text())&&['error','warning'].includes(m.type()))errs.push(m.text())});p.on('pageerror',e=>errs.push('PE '+e.message));await p.goto(U);return p};
const ok=(n,v)=>{if(!v)process.exitCode=1;console.log(v?'ok  ':'FAIL',n)};
const p=await mk({viewport:{width:1360,height:820}});await p.waitForTimeout(900);await p.screenshot({path:OUT+'/x_hero.png'});
await p.focus('#hyd');const seen=new Set();for(let i=0;i<20;i++){await p.keyboard.press('ArrowLeft');seen.add(await p.getAttribute('#hyd','aria-valuetext'))}ok('slider 4 stages '+[...seen].join('|'),seen.size===4);
await p.waitForTimeout(1600);await p.screenshot({path:OUT+'/x_dry.png'});
await p.focus('.spot');ok('spot tooltip',await p.evaluate(()=>tip.classList.contains('on')&&tip.textContent.includes('prefrontal')));await p.keyboard.press('Escape');ok('esc hides',await p.evaluate(()=>!tip.classList.contains('on')));
await p.hover('.lead .c');ok('cite tooltip',await p.evaluate(()=>tip.classList.contains('on')&&tip.textContent.includes('USGS')));
await p.click('#pause');ok('pause',await p.textContent('#pause')==='Reanudar animación');await p.click('#pause');
await p.focus('#brain');await p.keyboard.press('ArrowRight');await p.click('#rl');
await p.focus('#t0');const hs=new Set();for(let i=0;i<8;i++){hs.add(await p.textContent('#xt h3'));await p.keyboard.press('ArrowRight')}ok('8 functions',hs.size===8);
for(const i of [0,2,4,5,7]){await p.click('#t'+i);await p.waitForTimeout(1300);await (await p.$('#xpanel')).screenshot({path:OUT+`/x_f${i}.png`})}
const ds=new Set();for(let i=0;i<4;i++){await p.click('#p'+i);ds.add(await p.textContent('#pday'))}ok('4 days',ds.size===4);
await p.click('#fseg button:nth-child(2)');ok('forest toggle',(await p.textContent('#fp')).includes('Más de 2%'));await p.click('details summary');ok('table',await p.isVisible('#ftab'));
for(const i of [0,2,4,5])await p.click(`label[for=hb${i}]`);ok('count',await p.textContent('#cnt')==='4 de 8');await p.waitForTimeout(1200);await (await p.$('.hgrid')).screenshot({path:OUT+'/x_chk.png'});
await p.reload();ok('persist',await p.textContent('#cnt')==='4 de 8');await p.click('#reset');ok('reset',await p.textContent('#cnt')==='0 de 8');
await p.evaluate(()=>localStorage.setItem('hidratacion-lista',JSON.stringify({d:'2020-1-1',v:[1,2]})));await p.reload();ok('new day resets',await p.textContent('#cnt')==='0 de 8');
await p.click('.lead .c');await p.waitForTimeout(300);ok('cite jumps',p.url().endsWith('#ref-1'));
ok('ext requests none',await p.evaluate(()=>performance.getEntriesByType('resource').filter(r=>!r.name.startsWith('data:')).length)===0);
const noname=await p.evaluate(()=>[...document.querySelectorAll('button,a,input')].filter(e=>!(e.textContent.trim()||e.ariaLabel||e.labels?.length)).length);ok('names',noname===0);
ok('dup ids',await p.evaluate(()=>{const i=[...document.querySelectorAll('[id]')].map(e=>e.id);return i.length===new Set(i).size}));
const q=await mk({viewport:{width:390,height:844},reducedMotion:'reduce'},()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return t==='webgl'?null:g.call(this,t,...a)}});await q.waitForTimeout(500);await q.screenshot({path:OUT+'/x_nogl.png'});ok('reduced paused',await q.getAttribute('#pause','aria-pressed')==='true');
for(const w of [360,768,1024]){await q.setViewportSize({width:w,height:800});await q.waitForTimeout(150);ok('overflow '+w,await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}
console.log('errors',[...new Set(errs)]);if(errs.length)process.exitCode=1;await b.close()})()
