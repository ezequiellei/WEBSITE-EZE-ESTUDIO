/* Aparición suave de las secciones al hacer scroll */

export function initReveal(selector = ".reveal") {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(selector).forEach(el => io.observe(el));
}
