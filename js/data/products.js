/* ==========================================================
   SHOP — PRODUCTOS
   Misma estructura que los proyectos (ver js/data/projects.js):
   la página del producto usa la misma retícula de 12 columnas.

   Falta por producto: precio, material, medidas, fotos y descripción.
   Si una imagen está vacía (img: "") se muestra un recuadro gris.
   ========================================================== */

const product = (slug, title) => ({
  slug,
  title,
  price: "",
  category: "objects",
  thumb: "",
  info: [title, "Material", "Dimensions"],
  buy: { label: "BUY", href: `mailto:info@ezeestudio.co?subject=${encodeURIComponent(title)}` },
  rows: [
    [
      { info: true, col: 1, span: 4, align: "right", valign: "end" },
      { img: "", col: 5, span: 8, ratio: "624/391" },
    ],
    [
      { img: "", col: 1, span: 4, ratio: "296/397" },
      { img: "", col: 5, span: 4, ratio: "299/397" },
      { col: 9, span: 4, valign: "end", text: ["Product description."] },
    ],
  ],
});

export const products = [
  product("garra-pata-stool", "Garra-pata Stool"),
  product("cuadrupedo-stool", "Cuadrúpedo Stool"),
  product("tripode-stool", "Trípode Stool"),
  product("producto-04", "Coming soon"),   // 4.º producto: nombre por definir
];

/* SHOP no muestra filtros */
export const shopFilters = [];

export const getProduct = (slug) => products.find(p => p.slug === slug);
