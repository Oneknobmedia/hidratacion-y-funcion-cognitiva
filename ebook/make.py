"""Une ebook/page.html + ebook/fonts.css en comes-al-reves.html, un solo archivo autocontenido."""
from pathlib import Path
S = Path(__file__).resolve().parent
OUT = S.parent / 'comes-al-reves.html'
s = (S / 'page.html').read_text(encoding='utf-8').replace('/*FONTS*/', (S / 'fonts.css').read_text(encoding='utf-8'))
OUT.write_text(s, encoding='utf-8')
print(OUT.name, len(s) // 1024, 'KB')
