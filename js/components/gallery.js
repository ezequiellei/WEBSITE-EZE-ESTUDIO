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
          <div class="gallery__item" style="aspect-ratio:${g.w} / 273">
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
  // largo de una vuelta = un tercio de la fila (la lista está repetida 3 veces)
  let setWidth = (track.scrollWidth + GAP) / 3;
  addEventListener("resize", () => setWidth = (track.scrollWidth + GAP) / 3);

  let x = -117;            // posición inicial igual al original
  let target = null;       // destino cuando se usa la flecha
  let paused = false;
  let last = performance.now();

  el.addEventListener("mouseenter", () => paused = true);
  el.addEventListener("mouseleave", () => paused = false);

  // Flecha: avanza hasta la siguiente imagen
  el.querySelector(".gallery__next").addEventListener("click", () => {
    const pos = -x;
    for (const item of track.children) {
      const edge = item.offsetLeft + item.offsetWidth + GAP;
      if (edge > pos + 1) { target = -edge; break; }
    }
  });

  function frame(now) {
    const dt = Math.min(now - last, 100) / 1000;
    last = now;
    if (target !== null) {
      x += (target - x) * Math.min(1, dt * 8);
      if (Math.abs(target - x) < 0.5) { x = target; target = null; }
    } else if (!paused) {
      x -= speed * dt;
    }
    if (x <= -setWidth) { x += setWidth; if (target !== null) target += setWidth; }
    track.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
