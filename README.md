# EZE ESTUDIO — sitio web

Versión en código de [ezeestudio.co](https://www.ezeestudio.co): HTML, CSS y JavaScript sin librerías ni compilación.

## Verlo en local

```bash
python servidor.py
```

Abre solo http://localhost:8000. Usa este servidor y no `python -m http.server`: así el navegador
no guarda copias viejas y cada cambio se ve al recargar.

## Páginas

| URL | Archivo de contenido |
|---|---|
| `/` | `js/data/home.js` |
| `/work/` | `js/data/projects.js` (`workOrder`, `workFilters`) |
| `/about/`, `/contact/` | `js/data/pages.js` |
| `/shop/` y `/shop/<producto>/` | `js/data/products.js` |
| `/projectoalmenara/`, `/apartamentoje/`, `/apartamentolv/`, `/helsinkimuseum/`, `/womenshouse/` | `js/data/projects.js` |

## Estructura

```
index.html, work/, about/ …   HTML de cada página (generados, casi vacíos)
css/
  base.css        Colores, tipografía, reset
  header.css      Header, idiomas y menú
  sections.css    Home: hero, galería, proyectos, "Feel connected"
  pages.css       Proyecto, work, about, contact, shop
  footer.css      Footer
  responsive.css  Celular y animación de entrada
js/
  data/           ← TODO el contenido: textos, imágenes, links
  components/     Un archivo por pieza (header, galería, grilla de proyecto…)
  pages/          Arma cada página
  layout.js       Header + contenido + footer, común a todas
  utils/          Rutas de imágenes y animación al hacer scroll
tools/
  crear_paginas.py  Regenera los HTML de las páginas
assets/img/       Imágenes locales
```

## Agregar un proyecto

1. En `js/data/projects.js`, copia un proyecto existente y cambia `slug`, textos e imágenes.
2. Agrega el `slug` a `workOrder` (para que salga en WORK) y a `PROJECTS` en `tools/crear_paginas.py`.
3. Corre `python3 tools/crear_paginas.py`.

La composición usa una retícula de 12 columnas (las 3 columnas del sitio original = 4 + 4 + 4).
Cada imagen o texto dice en qué columna empieza (`col`), cuántas ocupa (`span`) y su proporción (`ratio`).

## Shop

Funciona igual que WORK. Los 4 productos actuales son ejemplos: reemplázalos en `js/data/products.js`
y pon sus slugs en `PRODUCTS` dentro de `tools/crear_paginas.py`; luego corre `python tools/crear_paginas.py`.

## Hoja de vida

Al hacer clic en el nombre en ABOUT se abre `assets/cv/CV-Ezequiel-Leibovich.pdf`. Pon ahí el PDF.

## Logo animado de entrada

`assets/video/logo-animado.mp4` (recortado del video de 1920 × 1080: solo la parte hasta que el
logo queda completo, a los 4,9 s). Se reproduce una vez al entrar al home y queda quieto;
luego aparecen los idiomas y el menú. Para cambiarlo, reemplaza ese archivo.

## Idiomas

Los botones English / Español / Français / Português cambian todo el sitio y el idioma se recuerda
al pasar de una página a otra. Las traducciones están en `js/data/translations.js`
(texto en inglés → versión en cada idioma). Un texto que no esté ahí se muestra en inglés.

## Celular y iPad

Mismos cortes que el sitio original en Wix: iPad hasta 1000 px y celular hasta 750 px
(`css/responsive.css` y el final de `css/pages.css`).

## Imágenes

Hoy se cargan desde Wix. Para usar imágenes propias, ponlas en `assets/img/` y reemplaza el id por la ruta,
por ejemplo `"assets/img/lv-01.jpg"`.

## Pendiente

- Pasar las imágenes a `assets/img/`.
- Filtros Design y Publications de WORK: no hay proyectos con esas categorías todavía (muestran "WIP").
