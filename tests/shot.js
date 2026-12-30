// Requiere Playwright con Chromium. Las capturas quedan en tests/out/
const {chromium}=require('playwright');const path=require('path');
const U=require('url').pathToFileURL(path.join(__dirname,'..','hidratacion-y-cerebro.html')).href,OUT=path.join(__dirname,'out');require('fs').mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
const errs=[];const sizes={d:[1360,820],t:[720,900],m:[390,844]};
for(const k of (process.argv[2]||'d,t,m').split(',')){const [w,h]=sizes[k];const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
p.on('console',m=>{if(/ReadPixels/.test(m.text()))return;if(m.type()=='error'||m.type()=='warning')errs.push(k+': '+m.text())});p.on('pageerror',e=>errs.push(k+': '+e.message));
await p.goto(U);await p.waitForTimeout(2500);await p.screenshot({path:OUT+`/s_${k}_0.png`});
const ids=['agua','funciones','jornada','evidencia','habitos','fuentes'];
const H=await p.evaluate(()=>document.documentElement.scrollHeight);console.log(k,'h',H,'overflow',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
for(let y=0;y<H;y+=h*.7){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await p.waitForTimeout(120)}
for(const i of ids){await p.evaluate(i=>document.getElementById(i).scrollIntoView({behavior:'instant'}),i);await p.waitForTimeout(1300);
 const el=await p.$('#'+i);await el.screenshot({path:OUT+`/s_${k}_${i}.png`})}
await p.close()}
console.log('errors',[...new Set(errs)],errs.length);await b.close()})()
