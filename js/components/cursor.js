/* Cursor personalizado: bola negra de 12 px que sigue al mouse con un leve retraso.
   - Sobre links y botones: crece.
   - Sobre LET'S TALK!, el menú, los botones de proyecto y el nombre en About: azul.
   - Sobre fotos: se vuelve un aro que no tapa la imagen.
   Solo en computadores con mouse; en celular y iPad no aparece. */

const BLUE = ".talk__line a, .menu__nav a, .cta, .about__name, .work__filters button, .link-blue";
const RING = ".project__img, .card, .gallery, .pimg, .pslider, .about__img";
const GROW = "a, button, [role=button]";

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
    const ring = el?.closest(RING) && !el.closest(".cta");
    const blue = el?.closest(BLUE);
    dot.classList.toggle("is-ring", !!ring && !blue);
    dot.classList.toggle("is-blue", !!blue);
    dot.classList.toggle("is-grow", !!el?.closest(GROW) && !ring && !blue);
  });
  document.addEventListener("mouseleave", () => { visible = false; dot.classList.remove("is-visible"); });
  addEventListener("mousedown", () => dot.classList.add("is-down"));
  addEventListener("mouseup", () => dot.classList.remove("is-down"));

  (function frame() {
    cx += (x - cx) * 0.22;
    cy += (y - cy) * 0.22;
    dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(frame);
  })();
}
