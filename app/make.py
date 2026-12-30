"""Construye la app.
- app.html: un solo archivo, para ver o compartir.
- web/: versión instalable (PWA) lista para subir a un hosting con HTTPS.
Los íconos de web/ salen de app/icono.svg con: node app/iconos.js
"""
import hashlib, json
from pathlib import Path
R = Path(__file__).resolve().parent.parent
W = R / 'web'
W.mkdir(exist_ok=True)
s = (R / 'app/page.html').read_text(encoding='utf-8')
for tag, name in (('FONTS', 'fonts.css'), ('DIBUJOS', 'dibujos.js'), ('RECETAS', 'recetas.js')):
    s = s.replace(f'/*{tag}*/', (R / 'ebook' / name).read_text(encoding='utf-8'))
(R / 'app.html').write_text(s, encoding='utf-8')
links = '<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icono-192.png">\n<link rel="apple-touch-icon" href="icono-180.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<style>'
web = s.replace('<style>', links, 1)
(W / 'index.html').write_text(web, encoding='utf-8')
(W / 'manifest.webmanifest').write_text(json.dumps({
    'name': 'App de comida deportiva', 'short_name': 'Comida', 'lang': 'es', 'start_url': './', 'scope': './',
    'display': 'standalone', 'orientation': 'portrait', 'background_color': '#94e001', 'theme_color': '#94e001',
    'icons': [{'src': f'icono-{n}.png', 'sizes': f'{n}x{n}', 'type': 'image/png', 'purpose': 'any maskable'} for n in (192, 512)]
}, ensure_ascii=False, indent=1), encoding='utf-8')
v = hashlib.sha256(web.encode()).hexdigest()[:10]
(W / 'sw.js').write_text(f"""// Guarda la app para usarla sin internet. Generado por app/make.py
const V = 'comida-{v}', F = ['./', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png', 'icono-180.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {{
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request).then(r => {{ if (r.ok) {{ const c = r.clone(); caches.open(V).then(x => x.put('./', c)); }} return r; }}).catch(() => caches.match('./')));
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
}});
""", encoding='utf-8')
print('app.html', len(s) // 1024, 'KB, web/', v)
