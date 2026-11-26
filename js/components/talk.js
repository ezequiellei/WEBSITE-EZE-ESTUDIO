/* "Feel connected with our work? / LET'S TALK!"
   Animación del original: el texto se descubre de izquierda a derecha.
   Primera línea: 3 s. Segunda línea: 1,5 s, empieza cuando termina la primera. */
import { href } from "../utils/media.js";

export function renderTalk(t) {
  return `
    <section class="talk">
      <h2 class="talk__line talk__line--1">${t.title}</h2>
      <h2 class="talk__line talk__line--2"><a href="${href(t.href)}">${t.button}</a></h2>
    </section>`;
}

export function initTalk() {
  const el = document.querySelector(".talk");
  if (!el) return;
  new IntersectionObserver(([e], io) => {
    if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); }
  }, { threshold: 0.4 }).observe(el);
}
