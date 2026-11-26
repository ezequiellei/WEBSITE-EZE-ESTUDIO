/* Página WORK: filtros + grilla de proyectos */
import { img, href } from "../utils/media.js";

export function renderWork(projects, filters) {
  return `
    <section class="work">
      <nav class="work__filters" aria-label="Filter">
        ${filters.map((f, i) => `<button data-filter="${f.id}" aria-pressed="${i === 0}">${f.label}</button>`).join("")}
      </nav>
      <div class="work__grid">
        ${projects.map(p => `
          <a class="card" href="${href(p.slug + "/")}" data-category="${p.category}">
            <div class="card__img"><img src="${img(p.thumb, 900)}" alt="${p.title}" loading="lazy"></div>
            <h2 class="card__title">${p.title}</h2>
          </a>`).join("")}
      </div>
      <p class="work__empty" hidden>WIP</p>
    </section>`;
}

export function initWorkFilters() {
  const buttons = document.querySelectorAll(".work__filters button");
  const cards = document.querySelectorAll(".card");
  const empty = document.querySelector(".work__empty");

  const apply = (id) => {
    let shown = 0;
    cards.forEach(c => { const on = c.dataset.category === id; c.hidden = !on; shown += on; });
    empty.hidden = shown > 0;
    buttons.forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === id));
  };
  buttons.forEach(b => b.addEventListener("click", () => apply(b.dataset.filter)));
  apply(buttons[0].dataset.filter);
}
