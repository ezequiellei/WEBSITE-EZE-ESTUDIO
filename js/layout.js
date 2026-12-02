/* Estructura común a todas las páginas: header, contenido, footer */
import { site } from "./data/site.js";
import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { initReveal } from "./utils/reveal.js";
import { initCursor } from "./components/cursor.js";
import { shopOpen } from "./utils/shopMode.js";
import { getLang, localize, t } from "./utils/i18n.js";

export function mount(html, { title } = {}) {
  shopOpen();   // lee ?preview / ?preview=off en cualquier página
  document.documentElement.lang = getLang();
  if (title) document.title = `${t(title)} | EZE ESTUDIO`;
  document.getElementById("top").innerHTML = html;   // primero el contenido (el header mira el logo del hero)
  const s = localize(site);
  renderHeader(document.getElementById("site-header"), s);
  renderFooter(document.getElementById("site-footer"), s);
  initReveal();
  initCursor();
}
