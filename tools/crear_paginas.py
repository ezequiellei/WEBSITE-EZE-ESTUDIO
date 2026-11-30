"""
Genera los archivos HTML de cada página.
Uso:  python3 tools/crear_paginas.py
Para agregar un proyecto: súmalo en js/data/projects.js y agrega su slug a PROJECTS.
Para agregar un producto: súmalo en js/data/products.js y agrega su slug a PRODUCTS.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROJECTS = ["projectoalmenara", "apartamentoje", "apartamentolv", "helsinkimuseum", "womenshouse"]
SIMPLE = ["about", "contact"]
PRODUCTS = ["garra-pata-stool", "cuadrupedo-stool", "tripode-stool", "producto-04"]  # mismos slugs de js/data/products.js
CSS = ["base", "header", "sections", "pages", "footer", "responsive"]

def page(root, title, script, body_attr=""):
    css = "\n".join(f'  <link rel="stylesheet" href="{root}css/{c}.css">' for c in CSS)
    return f"""<!DOCTYPE html>
<html lang="en" data-root="{root}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title} | EZE ESTUDIO</title>
  <meta name="description" content="EZE ESTUDIO understands architecture as an ongoing exchange with its context: place, memory and material. Bogotá, CO.">
  <meta property="og:title" content="EZE ESTUDIO">
  <meta property="og:type" content="website">
  <link rel="icon" href="{root}assets/img/recortes/fe9095_ba149efbbac740ac82e559b04f6768d2.png">
  <link rel="apple-touch-icon" href="{root}assets/img/recortes/fe9095_ba149efbbac740ac82e559b04f6768d2.png">
{css}
</head>
<body{body_attr}>
  <div id="site-header"></div>
  <main id="top"></main>
  <div id="site-footer"></div>
  <script type="module" src="{root}js/pages/{script}.js"></script>
</body>
</html>
"""

def write(path, html):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(html, encoding="utf-8")
    print("✓", path.relative_to(ROOT))

write(ROOT / "index.html", page("", "Home", "home", ' class="page-home"'))
write(ROOT / "work/index.html", page("../", "Work", "work"))
for p in SIMPLE:
    write(ROOT / p / "index.html", page("../", p.capitalize(), "simple", f' data-page="{p}"'))
write(ROOT / "shop/index.html", page("../", "Shop", "shop"))
for p in PRODUCTS:
    write(ROOT / "shop" / p / "index.html", page("../../", p, "project", f' data-product="{p}"'))
for p in PROJECTS:
    write(ROOT / p / "index.html", page("../", p, "project", f' data-project="{p}"'))
