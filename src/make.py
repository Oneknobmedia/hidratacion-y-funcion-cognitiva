"""Une page.html + fonts.css + mesh.js en un solo HTML autocontenido."""
from pathlib import Path
S = Path(__file__).resolve().parent
OUT = S.parent / 'hidratacion-y-cerebro.html'
s = (S / 'page.html').read_text(encoding='utf-8')
s = s.replace('/*FONTS*/', (S / 'fonts.css').read_text(encoding='utf-8')).replace('/*MESH*/', (S / 'mesh.js').read_text(encoding='utf-8'))
OUT.write_text(s, encoding='utf-8')
print(OUT.name, len(s) // 1024, 'KB')
