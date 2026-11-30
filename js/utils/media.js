/* ==========================================================
   Rutas de imágenes y links
   ========================================================== */

/**
 * Devuelve la ruta de una imagen. Todas las fotos están guardadas en el sitio
 * (assets/img/), ya no dependen de Wix:
 * - "fe9095_xxx~mv2.jpg" → assets/img/fe9095_xxx.webp (2000 px, formato WebP liviano)
 *   o assets/img/m/fe9095_xxx.webp (1000 px) si se pide 1200 px o menos
 * - crop (opcional) → versión recortada en assets/img/recortes/
 * - "assets/img/foto.jpg" → se respeta tal cual
 */
export function img(id, max = 2000, crop = "") {
  if (!id.includes("~mv2")) return root() + id;
  const name = id.replace("~mv2", "").replace(/\.\w+$/, ".webp");
  const folder = crop ? "recortes/" : max <= 1200 ? "m/" : "";
  return `${root()}assets/img/${folder}${name}`;
}

/** Carpeta raíz del sitio relativa a la página actual ("" o "../"). */
export function root() {
  return document.documentElement.dataset.root || "";
}

/** Link interno: "work/" → "../work/" desde una subpágina. */
export function href(path) {
  return /^(https?:|mailto:|tel:|#)/.test(path) ? path : root() + path;
}
