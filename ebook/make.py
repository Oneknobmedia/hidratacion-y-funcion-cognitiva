"""Une page.html, fonts.css, dibujos.js y recetas.js en comes-al-reves.html, un solo archivo autocontenido."""
from pathlib import Path
S = Path(__file__).resolve().parent
OUT = S.parent / 'comes-al-reves.html'
s = (S / 'page.html').read_text(encoding='utf-8')
for tag, name in (('FONTS', 'fonts.css'), ('DIBUJOS', 'dibujos.js'), ('RECETAS', 'recetas.js')):
    s = s.replace(f'/*{tag}*/', (S / name).read_text(encoding='utf-8'))
OUT.write_text(s, encoding='utf-8')
print(OUT.name, len(s) // 1024, 'KB')
