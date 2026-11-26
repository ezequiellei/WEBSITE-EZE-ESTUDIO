/* ==========================================================
   SHOP — PRODUCTOS
   Misma estructura que los proyectos (ver js/data/projects.js):
   la página del producto usa la misma retícula de 12 columnas.

   ⚠ Los 4 productos de abajo son EJEMPLOS para ver la disposición.
     Reemplázalos con los productos reales: nombre, precio, fotos y texto.
     Si una imagen está vacía (img: "") se muestra un recuadro gris.
   ========================================================== */

const example = (n) => ({
  slug: `producto-0${n}`,
  title: `Product 0${n}`,
  price: "COP —",
  category: "objects",
  thumb: "",
  info: [`Product 0${n}`, "Material", "Dimensions", "", "COP —"],
  buy: { label: "BUY", href: "mailto:info@ezeestudio.co?subject=Product%200" + n },
  rows: [
    [
      { info: true, col: 1, span: 4, align: "right", valign: "end" },
      { img: "", col: 5, span: 8, ratio: "624/391" },
    ],
    [
      { img: "", col: 1, span: 4, ratio: "296/397" },
      { img: "", col: 5, span: 4, ratio: "299/397" },
      { col: 9, span: 4, valign: "end", text: [
        "Product description. Materials, process and the story behind the piece.",
      ] },
    ],
  ],
});

export const products = [example(1), example(2), example(3), example(4)];

/* Filtros de la página SHOP (igual que en WORK) */
export const shopFilters = [
  { id: "objects", label: "Objects" },
];

export const getProduct = (slug) => products.find(p => p.slug === slug);
