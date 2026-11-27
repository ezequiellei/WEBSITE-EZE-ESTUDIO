/* Cierre del home: cinta negra + LET'S TALK!
   LET'S TALK! se descubre de izquierda a derecha y se pone azul con el mouse. */
import { href } from "../utils/media.js";
import { renderRibbon } from "./ribbon.js";

export function renderTalk(t) {
  return `
    <section class="talk">
      ${renderRibbon(t.ribbon)}
      <h2 class="talk__line"><a href="${href(t.href)}">${t.button}</a></h2>
    </section>`;
}

export function initTalk() {
  const el = document.querySelector(".talk");
  if (!el) return;
  new IntersectionObserver(([e], io) => {
    if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); }
  }, { threshold: 0.4 }).observe(el);
}
