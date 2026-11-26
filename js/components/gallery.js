/* Galería del home: movimiento continuo hacia la izquierda (50 px/s, como el original),
   se detiene al pasar el mouse y tiene flecha "siguiente" a la derecha. */
import { img } from "../utils/media.js";
import { nextArrow } from "./icons.js";

const GAP = 21; // separación entre imágenes en el original

export function renderGallery({ items }) {
  // Tres copias para que nunca se vea el final de la fila
  const all = [...items, ...items, ...items];
  return `
    <section class="gallery" aria-label="Selected images">
      <div class="gallery__track">
        ${all.map((g, i) => `
          <div class="gallery__item" style="width:${g.w}px">
            <img src="${img(g.src, 1000)}" alt="" ${i >= items.length ? 'aria-hidden="true"' : ""}>
          </div>`).join("")}
      </div>
      <button class="gallery__next" aria-label="Next Item">${nextArrow}</button>
    </section>`;
}

export function initGallery({ items, speed }) {
  const el = document.querySelector(".gallery");
  if (!el) return;
  const track = el.querySelector(".gallery__track");
  const setWidth = items.reduce((s, g) => s + g.w + GAP, 0); // largo de una vuelta

  let x = -117;            // posición inicial igual al original
  let target = null;       // destino cuando se usa la flecha
  let paused = false;
  let last = performance.now();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  el.addEventListener("mouseenter", () => paused = true);
  el.addEventListener("mouseleave", () => paused = false);

  // Flecha: avanza hasta la siguiente imagen
  el.querySelector(".gallery__next").addEventListener("click", () => {
    let acc = 0;
    const pos = -x;
    for (const g of [...items, ...items]) {
      acc += g.w + GAP;
      if (acc > pos + 1) { target = -acc; break; }
    }
  });

  function frame(now) {
    const dt = Math.min(now - last, 100) / 1000;
    last = now;
    if (target !== null) {
      x += (target - x) * Math.min(1, dt * 8);
      if (Math.abs(target - x) < 0.5) { x = target; target = null; }
    } else if (!paused && !reduce) {
      x -= speed * dt;
    }
    if (x <= -setWidth) { x += setWidth; if (target !== null) target += setWidth; }
    track.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
