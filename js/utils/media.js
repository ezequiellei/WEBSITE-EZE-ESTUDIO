/* ==========================================================
   Rutas de imágenes y links
   ========================================================== */

const WIX = "https://static.wixstatic.com/media/";

/**
 * Devuelve la URL de una imagen.
 * - "fe9095_xxx~mv2.jpg" → imagen en Wix, redimensionada a máx. 2000 px
 * - "assets/img/foto.jpg" → imagen local (se respeta tal cual)
 * crop (opcional) → recorte de Wix, p. ej. "x_372,y_371,w_917,h_909"
 */
export function img(id, max = 2000, crop = "") {
  if (!id.includes("~mv2")) return root() + id;
  const c = crop ? `crop/${crop}/` : "";
  return `${WIX}${id}/v1/${c}fit/w_${max},h_${max},q_90/${id}`;
}

/** Carpeta raíz del sitio relativa a la página actual ("" o "../"). */
export function root() {
  return document.documentElement.dataset.root || "";
}

/** Link interno: "work/" → "../work/" desde una subpágina. */
export function href(path) {
  return /^(https?:|mailto:|tel:|#)/.test(path) ? path : root() + path;
}
