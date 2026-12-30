# hidratacion-y-funcion-cognitiva

Página interactiva en español sobre cómo la hidratación diaria se relaciona con el cerebro y el rendimiento mental.

Abre cualquiera de estos archivos en el navegador. No necesitan instalación ni conexión a internet.

- `hidratacion-y-cerebro.html`: hidratación y rendimiento mental.
- `comes-al-reves.html`: ebook interactivo de alimentación para deportistas. Tres capítulos, 60 recetas y prompts para crear apps.
- `app.html`: MVP de la app móvil en un solo archivo. Plan personal, recetas, semana, compras y registro.
- `web/`: la misma app lista para publicar e instalar en el celular. Súbela tal cual a un hosting con HTTPS.

## Estructura

| Ruta | Contenido |
|---|---|
| `hidratacion-y-cerebro.html` | Página final. Se genera, no se edita a mano |
| `src/page.html` | Código fuente: HTML, CSS y JavaScript |
| `src/mesh.js`, `src/fonts.css` | Malla del cerebro y tipografías, ya incrustadas |
| `src/make.py` | Une todo en la página final |
| `src/prep.py` | Regenera la malla y las tipografías |
| `comes-al-reves.html` | Ebook final. Se genera, no se edita a mano |
| `ebook/page.html` | Estructura, estilos y lógica del ebook |
| `ebook/recetas.js` | Las 60 recetas y la tabla de ingredientes |
| `ebook/dibujos.js` | Ilustraciones SVG |
| `ebook/make.py` | Une todo en `comes-al-reves.html` |
| `app/page.html` | Código de la app. Reutiliza recetas, dibujos y tipografías de `ebook/` |
| `app/make.py` | Genera `app.html` y `web/` |
| `app/icono.svg`, `app/iconos.js` | Ícono provisional. Cambia el SVG y ejecuta `node app/iconos.js` |
| `tests/` | Pruebas de interacción y capturas con Playwright |

## Editar

```bash
python3 src/make.py
node tests/test.js

python3 ebook/make.py
node tests/ebook.test.js

python3 app/make.py
node tests/app.test.js
```

## La app

- Sin cuentas ni servidor: los datos viven en el equipo de cada persona. Perfil tiene respaldo y restauración.
- Meta diaria: fórmula Mifflin-St Jeor por la actividad fuera del entreno. El entreno se suma al registrarlo.
- Para mostrar el botón "Escribir" en Perfil, pon tu número en `WHATSAPP` dentro de `app/page.html`.
- El nombre provisional está en `app/make.py` y en el `<title>` de `app/page.html`.

## Créditos y licencias

- Tipografías Newsreader, Hanken Grotesk, Caprasimo y Figtree: SIL Open Font License 1.1, en `licenses/`.
- Corteza cerebral: plantilla fsaverage5 de FreeSurfer, obtenida de nilearn 0.14.1, que indica su licencia como "unknown". Confirma los términos de FreeSurfer antes de un uso comercial.
- Cerebelo, tronco encefálico y estructuras profundas: representación simplificada propia.

- Calorías y proteína de las recetas: aproximadas, calculadas por ingrediente en `ebook/recetas.js`.

Contenido educativo. No sustituye el consejo de un profesional de la salud.
