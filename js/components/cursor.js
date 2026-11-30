/* Cursor personalizado: bola negra de 12 px que sigue al mouse con un leve retraso.
   Se pone azul donde el texto se pone azul (LET'S TALK!, menú, botones de proyecto, links).
   Solo crece un poco sobre lo que lleva a otro proyecto:
   tarjetas de Work y Shop, fotos de proyectos del home y botones EXPLORE / SEE / DISCOVER.
   Solo en computadores con mouse; en celular y iPad no aparece. */

const TO_PROJECT = ".card, .project__img, .cta";
/* Donde el texto se pone azul al pasar el mouse, la bola también */
const BLUE = ".talk__line a, .menu__nav a, .cta, .link-blue";

export function initCursor() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const dot = document.createElement("div");
  dot.className = "cursor";
  dot.setAttribute("aria-hidden", "true");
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
  });
  document.addEventListener("mouseleave", () => { visible = false; dot.classList.remove("is-visible"); });

  (function frame() {
    cx += (x - cx) * 0.22;
    cy += (y - cy) * 0.22;
    dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(frame);
  })();
}
