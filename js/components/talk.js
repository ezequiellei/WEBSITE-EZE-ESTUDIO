/* Cierre del home:
   1. La frase se escribe letra por letra en negro, como una máquina de escribir,
      cuando la sección aparece en pantalla.
   2. Al terminar, LET'S TALK! se descubre de izquierda a derecha (azul con el mouse). */
import { href } from "../utils/media.js";

export function renderTalk(t) {
  return `
    <section class="talk">
      <h2 class="talk__type" aria-label="${t.ribbon}">
        <span class="talk__typed" aria-hidden="true"></span><span class="talk__caret" aria-hidden="true"></span><span class="talk__rest" aria-hidden="true">${t.ribbon}</span>
      </h2>
      <h2 class="talk__line"><a href="${href(t.href)}">${t.button}</a></h2>
    </section>`;
}

/* speed: milisegundos por letra */
export function initTalk({ ribbon: text }, speed = 55) {
  const el = document.querySelector(".talk");
  if (!el) return;
  const out = el.querySelector(".talk__typed");
  const rest = el.querySelector(".talk__rest");   // lo que falta por escribir: invisible pero ocupa su lugar

  const type = () => {
    let i = 0;
    const tick = () => {
      out.textContent = text.slice(0, ++i);
      rest.textContent = text.slice(i);
      if (i < text.length) setTimeout(tick, speed);
      else el.classList.add("is-typed");               // terminó: aparece LET'S TALK!
    };
    tick();
  };

  new IntersectionObserver(([e], io) => {
    if (e.isIntersecting) { io.disconnect(); setTimeout(type, 300); }
  }, { threshold: 0.4 }).observe(el);
}
