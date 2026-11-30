/* Efecto máquina de escribir para un bloque de texto ya armado (párrafos, links, negritas).
   Escribe letra por letra todo el texto del bloque, respetando su formato,
   con un cursor que parpadea. Empieza cuando el bloque aparece en pantalla.
   msPerChar: milisegundos por letra. */

export function typewriter(el, { msPerChar = 20, delay = 300, onDone } = {}) {
  if (!el) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return onDone?.();

  // Guarda el texto de cada pedazo y lo vacía
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => n.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP,
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const texts = nodes.map(n => n.textContent);

  el.style.minHeight = el.offsetHeight + "px";     // reserva el alto final: la página no salta
  nodes.forEach(n => n.textContent = "");

  const caret = document.createElement("span");
  caret.className = "type-caret";
  caret.setAttribute("aria-hidden", "true");

  let ni = 0, ci = 0;
  const tick = () => {
    if (ni >= nodes.length) {
      caret.classList.add("is-done");
      el.style.minHeight = "";
      return onDone?.();
    }
    const node = nodes[ni];
    if (ci === 0) node.after(caret);
    node.textContent = texts[ni].slice(0, ++ci);
    if (ci >= texts[ni].length) { ni++; ci = 0; }
    setTimeout(tick, msPerChar);
  };

  new IntersectionObserver(([e], io) => {
    if (e.isIntersecting) { io.disconnect(); setTimeout(tick, delay); }
  }, { threshold: 0.2 }).observe(el);
}
