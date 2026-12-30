"""Une app/page.html con las tipografías, dibujos y recetas del ebook en app.html, un solo archivo."""
from pathlib import Path
R = Path(__file__).resolve().parent.parent
s = (R / 'app/page.html').read_text(encoding='utf-8')
for tag, name in (('FONTS', 'fonts.css'), ('DIBUJOS', 'dibujos.js'), ('RECETAS', 'recetas.js')):
    s = s.replace(f'/*{tag}*/', (R / 'ebook' / name).read_text(encoding='utf-8'))
(R / 'app.html').write_text(s, encoding='utf-8')
print('app.html', len(s) // 1024, 'KB')
