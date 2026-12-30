// Genera los íconos de web/ desde app/icono.svg. Requiere Playwright con Chromium. Uso: node app/iconos.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch(),svg=fs.readFileSync(path.join(__dirname,'icono.svg'),'utf8');
for(const n of [180,192,512]){const p=await b.newPage({viewport:{width:n,height:n}});await p.setContent(`<style>body{margin:0}svg{display:block;width:${n}px;height:${n}px}</style>${svg}`);await p.screenshot({path:path.join(__dirname,'..','web',`icono-${n}.png`)});await p.close()}
await b.close()})()
