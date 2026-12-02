/* Cursor personalizado: bola negra de 12 px que sigue al mouse con un leve retraso.
   Se pone azul donde el texto se pone azul (LET'S TALK!, menú, botones de proyecto, links).
   Solo crece un poco sobre lo que lleva a otro proyecto:
   tarjetas de Work y Shop, fotos de proyectos del home y botones EXPLORE / SEE / DISCOVER.
   En el home, después del logo animado y mientras el mouse esté en la parte de arriba,
   la bola se vuelve una flecha delgada hacia abajo; con un clic la página baja hasta la galería.
   Solo en computadores con mouse; en celular y iPad no aparece. */

const TO_PROJECT = ".card, .project__img, .cta";
/* Donde el texto se pone azul al pasar el mouse, la bola también */
const BLUE = ".talk__line a, .menu__nav a, .cta, .link-blue, .social a, .cartbtn, .cart__order, .cline__name, .cline__rm";

/* Desplazamiento lento y suave hasta "to" en "ms" milisegundos */
export function slowScroll(to, ms, done) {
  const from = scrollY, start = performance.now();
  const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;  // suave al inicio y al final
  (function step(now) {
    const t = Math.min((now - start) / ms, 1);
    scrollTo(0, from + (to - from) * ease(t));
    if (t < 1) requestAnimationFrame(step); else done?.();
  })(start);
}

/* Zona de arriba del home: desde el inicio hasta la galería, sin contar el header */
function inIntroZone(e, el) {
  const gallery = document.querySelector(".gallery");
  if (!gallery || !document.body.classList.contains("intro-done")) return false;
  if (el?.closest("#site-header")) return false;
  return e.clientY < gallery.getBoundingClientRect().top;
}

export function initCursor() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const dot = document.createElement("div");
  dot.className = "cursor";
  dot.setAttribute("aria-hidden", "true");
  dot.innerHTML = `<svg viewBox="0 0 24 40"><path d="M12 2v34M2 26l10 10 10-10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  document.body.appendChild(dot);
  document.documentElement.classList.add("has-cursor");

  let x = innerWidth / 2, y = innerHeight / 2;   // posición del mouse
  let cx = x, cy = y;                            // posición de la bola (sigue con retraso)
  let visible = false;

  addEventListener("mousemove", (e) => {
    x = e.clientX; y = e.clientY;
    if (!visible) { cx = x; cy = y; visible = true; dot.classList.add("is-visible"); }
    const el = e.target instanceof Element ? e.target : null;
    dot.classList.toggle("is-grow", !!el?.closest(TO_PROJECT));
    dot.classList.toggle("is-blue", !!el?.closest(BLUE));
    dot.classList.toggle("is-arrow", inIntroZone(e, el));
  });
  // Rueda del mouse: si estás arriba del todo en el home, el primer giro hacia abajo
  // hace la misma bajada lenta hasta la galería
  let busy = false;
  addEventListener("wheel", (e) => {
    const gallery = document.querySelector(".gallery");
    if (!gallery || !document.body.classList.contains("intro-done")) return;
    if (busy) { e.preventDefault(); return; }                    // ignora la rueda mientras baja
    if (e.deltaY <= 0 || scrollY > 10) return;
    if (document.querySelector(".menu.open")) return;
    e.preventDefault();
    busy = true;
    slowScroll(gallery.getBoundingClientRect().top + scrollY - 120, 1600, () => busy = false);
  }, { passive: false });

  // Clic en la zona de arriba: baja hasta la galería
  addEventListener("click", (e) => {
    const el = e.target instanceof Element ? e.target : null;
    if (!inIntroZone(e, el)) return;
    const top = document.querySelector(".gallery").getBoundingClientRect().top + scrollY - 120;
    slowScroll(top, 1600);
  });
  document.addEventListener("mouseleave", () => { visible = false; dot.classList.remove("is-visible"); });

  (function frame() {
    cx += (x - cx) * 0.22;
    cy += (y - cy) * 0.22;
    dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(frame);
  })();
}
