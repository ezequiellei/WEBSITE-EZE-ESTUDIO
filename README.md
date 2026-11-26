# EZE ESTUDIO — sitio web

Versión en código de [ezeestudio.co](https://www.ezeestudio.co): HTML, CSS y JavaScript sin librerías ni compilación.

## Verlo en local

Los módulos de JavaScript necesitan un servidor local (no funciona con doble clic):

```bash
python3 -m http.server 8000
```

Abre http://localhost:8000

## Páginas

| URL | Archivo de contenido |
|---|---|
| `/` | `js/data/home.js` |
| `/work/` | `js/data/projects.js` (`workOrder`, `workFilters`) |
| `/about/`, `/contact/`, `/shop/` | `js/data/pages.js` |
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

## Imágenes

Hoy se cargan desde Wix. Para usar imágenes propias, ponlas en `assets/img/` y reemplaza el id por la ruta,
por ejemplo `"assets/img/lv-01.jpg"`.

## Pendiente

- Pasar las imágenes a `assets/img/`.
- Traducciones ES / FR / PT (los botones solo cambian el estado visual).
- Filtros Design y Publications de WORK: no hay proyectos con esas categorías todavía (muestran "WIP").
