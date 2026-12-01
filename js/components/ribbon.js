/* Cinta negra con texto blanco en movimiento continuo (carrusel infinito).
   Se usa en el home: entre proyectos y antes de LET'S TALK!
   Se puede arrastrar con el mouse o deslizar con el dedo para adelantar o devolver el texto. */
import { draggable } from "../utils/drag.js";

export function renderRibbon(text) {
  const item = `<span class="ribbon__item">${text}</span>`;
  return `
    <div class="ribbon" role="marquee" aria-label="${text}">
      <div class="ribbon__track" aria-hidden="true">${item.repeat(8)}</div>
    </div>`;
}

/* speed: píxeles por segundo */
export function initRibbons(speed = 140) {
  // En celular la pantalla es más angosta y la cinta se siente más rápida: allí va un poco más lenta
  const phone = matchMedia("(max-width: 750px)");
  document.querySelectorAll(".ribbon__track").forEach(track => {
    const drag = draggable(track.parentElement);
    let x = 0, last = performance.now();
    (function frame(now) {
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      const loop = track.scrollWidth / 2;   // el texto está repetido: media cinta = una vuelta
      const { dx, dragging } = drag.step(dt);
      x += dx;
      if (!dragging) x -= (phone.matches ? speed * 0.7 : speed) * dt;
      // vuelta infinita en ambas direcciones
      if (loop) { while (x <= -loop) x += loop; while (x > 0) x -= loop; }
      track.style.transform = `translate3d(${x}px,0,0)`;
      requestAnimationFrame(frame);
    })(last);
  });
}
