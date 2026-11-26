/* Bloques del home: proyecto, tríptico, statement y llamado a contacto */
import { img, href } from "../utils/media.js";

const heading = (b) => `
  <h2 class="h2">${b.title}</h2>
  <a class="cta" href="${href(b.href)}">${b.cta}</a>`;

const picture = (im, link, cls = "") => `
  <a class="project__img ${cls}" href="${href(link)}">
    <img src="${img(im.src)}" alt="${im.alt}" loading="lazy">
  </a>`;

const renderers = {
  project: (b) => `
    <article class="project wrap reveal">
      ${heading(b)}
      ${picture(b.image, b.href, `ratio-${b.ratio}`)}
    </article>`,

  triptych: (b) => `
    <article class="project wrap reveal ${b.flush ? "project--flush" : ""}">
      ${heading(b)}
      <div class="triptych">${b.images.map(im => picture(im, b.href)).join("")}</div>
    </article>`,

  statement: (b) => `
    <section class="statement wrap reveal">
      <h2 class="h2">${b.text}</h2>
    </section>`,

  talk: (b) => `
    <section class="talk wrap reveal">
      <h2 class="h2">${b.title}</h2>
      <a class="talk__btn" href="${href(b.href)}">${b.button}</a>
    </section>`,
};

export function renderBlocks(blocks) {
  return blocks.map(b => {
    const render = renderers[b.type];
    if (!render) { console.warn(`Bloque desconocido: ${b.type}`); return ""; }
    return render(b);
  }).join("");
}
