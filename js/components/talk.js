/* Cierre del home:
   1. Cinta negra con texto blanco que se mueve sola (carrusel infinito).
   2. LET'S TALK! debajo: se descubre de izquierda a derecha y se pone azul con el mouse. */
import { href } from "../utils/media.js";

export function renderTalk(t) {
  const item = `<span class="ribbon__item">${t.ribbon}</span><span class="ribbon__sep" aria-hidden="true">—</span>`;
  return `
    <section class="talk">
      <div class="ribbon" aria-label="${t.ribbon}">
        <div class="ribbon__track" aria-hidden="true">${item.repeat(8)}</div>
      </div>
      <h2 class="talk__line"><a href="${href(t.href)}">${t.button}</a></h2>
    </section>`;
}

export function initTalk({ ribbonSpeed = 90 } = {}) {
  const el = document.querySelector(".talk");
  if (!el) return;

  // LET'S TALK! aparece al llegar a la sección
  new IntersectionObserver(([e], io) => {
    if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); }
  }, { threshold: 0.4 }).observe(el);

  // Cinta: movimiento continuo hacia la izquierda
  const track = el.querySelector(".ribbon__track");
  const loop = track.scrollWidth / 2;      // el texto está repetido: media cinta = una vuelta
  let x = 0, last = performance.now();
  (function frame(now) {
    x -= ribbonSpeed * Math.min(now - last, 100) / 1000;
    last = now;
    if (x <= -loop) x += loop;
    track.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(frame);
  })(last);
}
