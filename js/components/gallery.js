/* Galería del home: movimiento continuo hacia la izquierda (50 px/s, como el original).
   Se puede arrastrar con el mouse (clic sostenido) o deslizar con el dedo para adelantar
   o devolver las fotos; al soltar sigue con un poco de impulso y vuelve a su movimiento. */
import { img } from "../utils/media.js";
import { draggable } from "../utils/drag.js";

export function renderGallery({ items }) {
  // Tres copias para que nunca se vea el final de la fila
  const all = [...items, ...items, ...items];
  return `
    <section class="gallery" aria-label="Selected images">
      <div class="gallery__track">
        ${all.map((g, i) => `
          <div class="gallery__item" style="aspect-ratio:${g.w} / 273">
            <img src="${img(g.src, 1000)}" alt="" draggable="false" ${i >= items.length ? 'aria-hidden="true"' : ""}>
          </div>`).join("")}
      </div>
    </section>`;
}

export function initGallery({ items, speed }) {
  const el = document.querySelector(".gallery");
  if (!el) return;
  const track = el.querySelector(".gallery__track");
  // largo de una vuelta = distancia entre la primera foto y su primera repetición
  const measure = () => track.children[items.length].offsetLeft - track.children[0].offsetLeft;
  let setWidth = measure();
  addEventListener("resize", () => setWidth = measure());

  let x = -117;            // posición inicial igual al original
  let last = performance.now();

  const drag = draggable(el);   // arrastrar con el mouse o deslizar con el dedo

  function frame(now) {
    const dt = Math.min(now - last, 100) / 1000;
    last = now;
    const { dx, dragging } = drag.step(dt);
    x += dx;
    if (!dragging) x -= speed * dt;          // movimiento continuo
    // vuelta infinita en ambas direcciones
    while (x <= -setWidth) x += setWidth;
    while (x > 0) x -= setWidth;
    track.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
