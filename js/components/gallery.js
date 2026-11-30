/* Galería del home: movimiento continuo hacia la izquierda (50 px/s, como el original).
   Se puede arrastrar con el mouse (clic sostenido) o deslizar con el dedo para adelantar
   o devolver las fotos; al soltar sigue con un poco de impulso y vuelve a su movimiento. */
import { img } from "../utils/media.js";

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

  // Arrastrar (mouse) o deslizar (dedo)
  let drag = null;         // { id, startX, startY, lastX, lastT, moved, horizontal }
  let fling = 0;           // velocidad de impulso al soltar (px/s)

  el.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    drag = { id: e.pointerId, startX: e.clientX, startY: e.clientY, lastX: e.clientX, lastT: performance.now(), moved: false, horizontal: e.pointerType === "mouse", v: 0 };
    fling = 0;
    if (e.pointerType === "mouse") { el.setPointerCapture(e.pointerId); el.classList.add("is-dragging"); }
  });
  el.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.lastX, now = performance.now();
    if (!drag.moved && Math.abs(e.clientX - drag.startX) > 4) {
      drag.moved = true;
      // con el dedo: solo si el gesto es más horizontal que vertical (si no, la página baja normal)
      if (e.pointerType !== "mouse") drag.horizontal = Math.abs(e.clientX - drag.startX) > Math.abs(e.clientY - drag.startY);
    }
    if (drag.horizontal && drag.moved) {
      x += dx;
      drag.v = dx / Math.max(now - drag.lastT, 1) * 1000;
    }
    drag.lastX = e.clientX; drag.lastT = now;
  });
  const end = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.horizontal && drag.moved) fling = Math.max(-3000, Math.min(3000, drag.v));
    el.classList.remove("is-dragging");
    drag = null;
  };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);

  function frame(now) {
    const dt = Math.min(now - last, 100) / 1000;
    last = now;
    if (!(drag && drag.horizontal && drag.moved)) {
      x += fling * dt;                       // impulso al soltar, que se va frenando
      fling *= Math.pow(0.04, dt);
      if (Math.abs(fling) < 5) fling = 0;
      x -= speed * dt;                       // movimiento continuo
    }
    // vuelta infinita en ambas direcciones
    while (x <= -setWidth) x += setWidth;
    while (x > 0) x -= setWidth;
    track.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
