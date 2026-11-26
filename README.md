# EZE ESTUDIO — sitio web

Versión en código del sitio [ezeestudio.co](https://www.ezeestudio.co): HTML, CSS y JavaScript sin librerías ni compilación.

## Verlo en local

Los módulos de JavaScript no funcionan abriendo el archivo con doble clic; hace falta un servidor local:

```bash
python3 -m http.server 8000
```

Luego abre http://localhost:8000

## Estructura

```
index.html              Esqueleto de la página
css/
  base.css              Colores, tipografía, reset, estilos compartidos
  header.css            Header y menú
  sections.css          Hero, galería, proyectos, statement, contacto, franja de texto
  footer.css            Footer
  responsive.css        Celular, animación de entrada, movimiento reducido
js/
  content.js            ← TODO el contenido: textos, imágenes, links
  main.js               Arma la página
  components/           Un archivo por sección
  utils/reveal.js       Animación al hacer scroll
assets/img/             Imágenes locales
```

## Editar contenido

Todo se cambia en `js/content.js`:
- **Nuevo proyecto en el home:** agrega un objeto a `blocks` (`type: "project"` o `"triptych"`).
- **Galería:** agrega o quita imágenes en `gallery` (`shape`: `p` vertical, `l` horizontal, `s` cuadrada, `b` banner).
- **Colores y tamaños:** variables al inicio de `css/base.css`.

## Pendiente

- Las imágenes se cargan desde Wix. Pasarlas a `assets/img/` y cambiar las rutas en `content.js`.
- Páginas internas: work, about, contact, shop y los tres proyectos.
- Traducciones ES / FR / PT (los botones de idioma solo cambian el estado visual).
