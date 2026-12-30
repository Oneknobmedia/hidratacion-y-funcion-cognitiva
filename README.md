# hidratacion-y-funcion-cognitiva

Página interactiva en español sobre cómo la hidratación diaria se relaciona con el cerebro y el rendimiento mental.

Abre cualquiera de estos archivos en el navegador. No necesitan instalación ni conexión a internet.

- `hidratacion-y-cerebro.html`: hidratación y rendimiento mental.
- `comes-al-reves.html`: ebook interactivo de alimentación. Capítulo 1, "Desayuna como rey".

## Estructura

| Ruta | Contenido |
|---|---|
| `hidratacion-y-cerebro.html` | Página final. Se genera, no se edita a mano |
| `src/page.html` | Código fuente: HTML, CSS y JavaScript |
| `src/mesh.js`, `src/fonts.css` | Malla del cerebro y tipografías, ya incrustadas |
| `src/make.py` | Une todo en la página final |
| `src/prep.py` | Regenera la malla y las tipografías |
| `comes-al-reves.html` | Ebook final. Se genera, no se edita a mano |
| `ebook/` | Código fuente del ebook, tipografías y `make.py` |
| `tests/` | Pruebas de interacción y capturas con Playwright |

## Editar

```bash
python3 src/make.py
node tests/test.js

python3 ebook/make.py
node tests/ebook.test.js
```

## Créditos y licencias

- Tipografías Newsreader, Hanken Grotesk, Caprasimo y Figtree: SIL Open Font License 1.1, en `licenses/`.
- Corteza cerebral: plantilla fsaverage5 de FreeSurfer, obtenida de nilearn 0.14.1, que indica su licencia como "unknown". Confirma los términos de FreeSurfer antes de un uso comercial.
- Cerebelo, tronco encefálico y estructuras profundas: representación simplificada propia.

Contenido educativo. No sustituye el consejo de un profesional de la salud.
