/* Bloques del home: proyecto (una imagen) y tríptico (tres imágenes) */
import { img, href } from "../utils/media.js";
import { circleArrow } from "./icons.js";
import { renderRibbon } from "./ribbon.js";

const heading = (b) => `
  <h2 class="title">${b.title}</h2>
  <a class="cta" href="${href(b.href)}">
    <span class="cta__icon">${circleArrow}</span><span class="cta__label">${b.cta}</span>
  </a>`;

const picture = (im, link, ratio) => `
  <a class="project__img" href="${href(link)}" style="aspect-ratio:${ratio}">
    <img src="${img(im.src)}" alt="${im.alt}" loading="lazy">
  </a>`;

const renderers = {
  ribbon: (b) => `<div class="project project--ribbon">${renderRibbon(b.text)}</div>`,

  project: (b) => `
    <article class="project">
      ${heading(b)}
      ${picture(b.image, b.href, b.ratio)}
    </article>`,

  triptych: (b) => `
    <article class="project">
      ${heading(b)}
      <div class="triptych">${b.images.map(im => picture(im, b.href, b.ratio)).join("")}</div>
    </article>`,
};

export function renderBlocks(blocks) {
  return blocks.map(b => renderers[b.type]?.(b) ?? "").join("");
}
