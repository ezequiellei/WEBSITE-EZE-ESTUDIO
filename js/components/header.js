/* Header: selector de idioma, logo y menú hamburguesa con overlay */

export function renderHeader(root, site) {
  root.innerHTML = `
    <header class="header">
      <div class="lang" role="group" aria-label="Language">
        ${site.languages.map((l, i) =>
          `<button aria-pressed="${i === 0}">${l}</button>`).join("")}
      </div>
      <a href="#top" aria-label="EZE ESTUDIO — home">
        <img class="header__mark" src="${site.logo}" alt="EZE ESTUDIO">
      </a>
      <button class="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
    </header>

    <nav class="menu" aria-label="Main">
      <button class="menu__close">CLOSE ✕</button>
      ${site.nav.map(n => `<a href="${n.href}">${n.label}</a>`).join("")}
    </nav>`;

  // Menú
  const menu = root.querySelector(".menu");
  const burger = root.querySelector(".burger");
  const toggle = open => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  };
  burger.addEventListener("click", () => toggle(true));
  root.querySelector(".menu__close").addEventListener("click", () => toggle(false));
  document.addEventListener("keydown", e => e.key === "Escape" && toggle(false));

  // Idiomas (por ahora solo visual; aquí se conectan las traducciones)
  const langs = root.querySelectorAll(".lang button");
  langs.forEach(b => b.addEventListener("click", () =>
    langs.forEach(x => x.setAttribute("aria-pressed", x === b))));
}
