/* Arrastrar con el mouse (clic sostenido) o deslizar con el dedo una fila en movimiento
   (galería del home y cintas negras). Al soltar sigue con un poco de impulso.

   const d = draggable(el);
   en cada cuadro:  const { dx, dragging } = d.step(dt);
   - dx: cuánto mover la fila (px) por el arrastre o el impulso
   - dragging: true mientras el usuario la sostiene (la fila no avanza sola) */
export function draggable(el) {
  let drag = null;      // gesto en curso
  let fling = 0;        // velocidad de impulso al soltar (px/s)
  let pending = 0;      // movimiento acumulado desde el último cuadro

  el.style.touchAction = "pan-y";   // el dedo desliza la fila sin bloquear el scroll de la página
  el.addEventListener("dragstart", e => e.preventDefault());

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
      pending += dx;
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

  return {
    step(dt) {
      const dragging = !!(drag && drag.horizontal && drag.moved);
      let dx = pending; pending = 0;
      if (!dragging && fling) {
        dx += fling * dt;                    // impulso que se va frenando
        fling *= Math.pow(0.04, dt);
        if (Math.abs(fling) < 5) fling = 0;
      }
      return { dx, dragging };
    },
  };
}
