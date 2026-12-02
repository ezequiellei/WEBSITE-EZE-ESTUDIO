/* ¿El Shop está abierto?
   - Para el público: solo cuando shop.ready = true (js/data/products.js).
   - Vista previa privada: abrir cualquier página con ?preview al final
     (p. ej. .../shop/?preview). Queda activa en ese navegador hasta abrir ?preview=off. */
import { shop } from "../data/products.js";

export function shopOpen() {
  const q = new URLSearchParams(location.search).get("preview");
  try {
    if (q === "off") localStorage.removeItem("eze-shop-preview");
    else if (q !== null) localStorage.setItem("eze-shop-preview", "1");
    return shop.ready || localStorage.getItem("eze-shop-preview") === "1";
  } catch { return shop.ready || (q !== null && q !== "off"); }
}
