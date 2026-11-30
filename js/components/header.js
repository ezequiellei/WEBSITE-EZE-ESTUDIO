/* Header: idiomas, logo pequeño y menú de 3 rayas con pantalla blanca */
import { img, href } from "../utils/media.js";
import { LANGS, getLang, setLang } from "../utils/i18n.js";

export function renderHeader(root, site) {
  root.innerHTML = `
    <header class="header">
      <div class="lang" role="group" aria-label="Language">
        ${site.languages.map((l, i) => `
          <button data-lang="${LANGS[i]}" aria-pressed="${LANGS[i] === getLang()}">
            <span class="lang__long">${l.long}</span><span class="lang__short">${l.short}</span>
          </button>`).join("")}
      </div>
      <a class="header__mark" href="${href("")}" aria-label="EZE ESTUDIO — home">
        <img src="${img(site.logo, 200)}" alt="EZE ESTUDIO">
      </a>
      <button class="burger" aria-label="Menu" aria-expanded="false">
        <span class="burger__line"></span><span class="burger__line"></span><span class="burger__line"></span>
      </button>
    </header>

    <div class="menu" role="dialog" aria-label="Menu" aria-hidden="true">
      <nav class="menu__nav">
        ${site.nav.map(n => `<a href="${href(n.href)}">${n.label}</a>`).join("")}
      </nav>
    </div>`;

  // Header translúcido al bajar
  const onScroll = () => root.classList.toggle("is-scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Menú
  const menu = root.querySelector(".menu");
  const btn = root.querySelector(".burger");
  const toggle = open => {
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", !open);
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close" : "Menu");
    document.documentElement.style.overflow = open ? "hidden" : "";   // la página de atrás no se mueve
  };
  // El mismo botón abre y cierra: las tres rayas se transforman en X y viceversa
  btn.addEventListener("click", () => toggle(!menu.classList.contains("open")));
  document.addEventListener("keydown", e => e.key === "Escape" && toggle(false));

  // Idiomas: cambia todo el sitio y lo recuerda en las demás páginas
  root.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.lang !== getLang()) setLang(b.dataset.lang);
  }));

  // En el home el logo pequeño aparece solo después de pasar el logo grande
  const heroLogo = document.querySelector(".hero");
  const mark = root.querySelector(".header__mark");
  if (heroLogo) {
    mark.classList.add("is-hidden");
    new IntersectionObserver(([e]) => mark.classList.toggle("is-hidden", e.isIntersecting))
      .observe(heroLogo);
  }
}
