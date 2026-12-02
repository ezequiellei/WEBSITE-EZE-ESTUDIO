/* ==========================================================
   SHOP — PRODUCTOS
   Misma estructura que los proyectos (ver js/data/projects.js):
   la página del producto usa la misma retícula de 12 columnas.

   Falta por producto: precio, material, medidas, fotos y descripción.
   Si una imagen está vacía (img: "") se muestra un recuadro gris.
   ========================================================== */

/* ---------- Configuración de la tienda ----------
   ready:    false = el público ve el Shop borroso con "SOON AVAILABLE".
             Para revisarlo en privado: abrir la página con ?preview al final.
   whatsapp: número de WhatsApp Business con indicativo, solo dígitos (57 = Colombia).
   currency: moneda de los precios. */
export const shop = {
  ready: false,
  whatsapp: "573115577014",          // WhatsApp Business de EZE ESTUDIO (+57 311 557 7014)
  currency: "COP",
  locale: "es-CO",
};

const money = (n) => n == null ? "" :
  new Intl.NumberFormat(shop.locale, { style: "currency", currency: shop.currency, maximumFractionDigits: 0 }).format(n) + " " + shop.currency;

/* amount = precio en número, sin puntos (p. ej. 850000). null = precio por confirmar */
const product = (slug, title, amount = null) => ({
  slug,
  title,
  amount,
  price: money(amount),
  category: "objects",
  thumb: "",
  info: [title, "Solid flormorado wood", "Dimensions", ...(amount != null ? ["", money(amount)] : [])],
  buy: { label: "ADD TO CART", add: slug },
  rows: [
    [
      { info: true, col: 1, span: 4, align: "right", valign: "end" },
      { img: "", col: 5, span: 8, ratio: "624/391" },
    ],
    [
      { img: "", col: 1, span: 4, ratio: "296/397" },
      { img: "", col: 5, span: 4, ratio: "299/397" },
      { col: 9, span: 4, valign: "end", text: ["Product description."], note: "All pieces are handmade and may show slight variations in finish tones and texture." },
    ],
  ],
});

export const products = [
  product("garra-pata-stool", "Garra-pata Stool", 700000),
  product("cuadrupedo-stool", "Cuadrúpedo Stool", 900000),
  product("tripode-stool", "Trípode Stool", 800000),
  { ...product("producto-04", "Coming soon"), buy: null },   // 4.º producto: nombre por definir; aún no se puede agregar al carrito
];

/* SHOP no muestra filtros */
export const shopFilters = [];

export const getProduct = (slug) => products.find(p => p.slug === slug);
