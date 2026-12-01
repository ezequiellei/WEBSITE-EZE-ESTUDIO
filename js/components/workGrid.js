/* Grilla de WORK y SHOP: filtros arriba a la derecha + tarjetas de 4 columnas.
   Al pasar el mouse aparece el nombre (y el precio en SHOP) debajo de la foto. */
import { img, href } from "../utils/media.js";
import { t } from "../utils/i18n.js";

export function renderWork(items, filters, { base = "", showPrice = false } = {}) {
  return `
    <section class="work">
      ${filters.length ? `<nav class="work__filters" aria-label="Filter">
        ${filters.map((f, i) => `<button data-filter="${f.id}" aria-pressed="${i === 0}">${f.label}</button>`).join("")}
      </nav>` : `<div class="work__filters work__filters--empty"></div>`}
      <div class="work__grid">
        ${items.map(p => `
          <${p.slug ? "a" : "div"} class="card" ${p.slug ? `href="${href(base + p.slug + "/")}"` : 'aria-hidden="true"'} data-category="${p.category}">
            <div class="card__img">
              ${p.thumb ? `<picture>
                ${p.mobileThumb ? `<source media="(max-width: 750px)" srcset="${img(p.mobileThumb, 900)}">` : ""}
                <img src="${img(p.thumb, 900)}" alt="${p.title}" loading="lazy"></picture>` : `<div class="placeholder"></div>`}
            </div>
            <h2 class="card__title">${p.title}${showPrice && p.price ? `<span class="card__price">${p.price}</span>` : ""}</h2>
          </${p.slug ? "a" : "div"}>`).join("")}
      </div>
      <p class="work__empty" hidden>${t("WIP")}</p>
    </section>`;
}

export function initWorkFilters(onChange) {
  const buttons = document.querySelectorAll(".work__filters button");
  const cards = document.querySelectorAll(".card");
  const empty = document.querySelector(".work__empty");
  if (!buttons.length) return;

  const apply = (id) => {
    let shown = 0;
    cards.forEach(c => { const on = c.dataset.category === id; c.hidden = !on; shown += on; });
    empty.hidden = shown > 0;
    buttons.forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === id));
    onChange?.(id);
  };
  buttons.forEach(b => b.addEventListener("click", () => apply(b.dataset.filter)));
  apply(buttons[0].dataset.filter);
}
