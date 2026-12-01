/* Aviso de "en construcción" (WIP) para el Shop: la página queda borrosa
   y en el centro una tuerca girando con el texto SOON AVAILABLE (traducido a cada idioma).
   Para quitarlo cuando el Shop esté listo: borrar la línea showWip() en js/pages/shop.js
   y en js/pages/project.js. En WORK se activa con los filtros de la lista WIP_FILTERS
   (js/pages/work.js). */
import { t } from "../utils/i18n.js";

const gear = `<svg class="wip__gear" viewBox="0 0 100 100" aria-hidden="true"><path fill-rule="evenodd" d="M85.3 42.8 L95.7 44.5 L95.7 55.5 L85.3 57.2 L84.4 60.5 L83.3 63.8 L81.8 66.9 L80.0 69.9 L86.2 78.4 L78.4 86.2 L69.9 80.0 L66.9 81.8 L63.8 83.3 L60.5 84.4 L57.2 85.3 L55.5 95.7 L44.5 95.7 L42.8 85.3 L39.5 84.4 L36.2 83.3 L33.1 81.8 L30.1 80.0 L21.6 86.2 L13.8 78.4 L20.0 69.9 L18.2 66.9 L16.7 63.8 L15.6 60.5 L14.7 57.2 L4.3 55.5 L4.3 44.5 L14.7 42.8 L15.6 39.5 L16.7 36.2 L18.2 33.1 L20.0 30.1 L13.8 21.6 L21.6 13.8 L30.1 20.0 L33.1 18.2 L36.2 16.7 L39.5 15.6 L42.8 14.7 L44.5 4.3 L55.5 4.3 L57.2 14.7 L60.5 15.6 L63.8 16.7 L66.9 18.2 L69.9 20.0 L78.4 13.8 L86.2 21.6 L80.0 30.1 L81.8 33.1 L83.3 36.2 L84.4 39.5Z M50 34 A16 16 0 1 0 50.01 34Z"/></svg>`;

export function showWip() { setWip(true); }

/* Muestra (true) u oculta (false) el aviso. En WORK se usa con los filtros
   Design y Publications: los filtros quedan por encima para poder volver a Architecture. */
export function setWip(on) {
  let el = document.querySelector(".wip");
  document.body.classList.toggle("is-wip", on);
  if (!on) { el?.remove(); return; }
  if (el) return;
  document.body.insertAdjacentHTML("beforeend", `
    <div class="wip" role="status" aria-label="Work in progress">
      <div class="wip__box">${gear}<p class="wip__text">${t("SOON AVAILABLE")}</p></div>
    </div>`);
}
