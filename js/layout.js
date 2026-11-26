/* Estructura común a todas las páginas: header, contenido, footer */
import { site } from "./data/site.js";
import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { initReveal } from "./utils/reveal.js";

export function mount(html, { title } = {}) {
  if (title) document.title = `${title} | EZE ESTUDIO`;
  renderHeader(document.getElementById("site-header"), site);
  document.getElementById("top").innerHTML = html;
  renderFooter(document.getElementById("site-footer"), site);
  initReveal();
}
