/* Bloques del home: proyecto, tríptico, statement y llamado a contacto */

const heading = (b) => `
  <h2 class="h2">${b.title}</h2>
  <a class="cta" href="${b.href}">${b.cta}</a>`;

const image = (img, href, cls = "") => `
  <a class="project__img ${cls}" href="${href}">
    <img src="${img.src}" alt="${img.alt}" loading="lazy">
  </a>`;

const renderers = {
  project: (b) => `
    <article class="project wrap reveal">
      ${heading(b)}
      ${image(b.image, b.href, `ratio-${b.ratio}`)}
    </article>`,

  triptych: (b) => `
    <article class="project wrap reveal ${b.flush ? "project--flush" : ""}">
      ${heading(b)}
      <div class="triptych">
        ${b.images.map(img => image(img, b.href)).join("")}
      </div>
    </article>`,

  statement: (b) => `
    <section class="statement wrap reveal">
      <h2 class="h2">${b.text}</h2>
    </section>`,

  talk: (b) => `
    <section class="talk wrap reveal">
      <h2 class="h2">${b.title}</h2>
      <a class="talk__btn" href="${b.href}">${b.button}</a>
    </section>`,
};

export function renderBlocks(blocks) {
  return blocks.map(b => {
    const render = renderers[b.type];
    if (!render) { console.warn(`Bloque desconocido: ${b.type}`); return ""; }
    return render(b);
  }).join("");
}
