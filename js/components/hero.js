/* Hero del home: logo grande (recortado como en el original) + ESTUDIO */
import { img } from "../utils/media.js";

export function renderHero(site) {
  return `
    <section class="hero">
      <img class="hero__logo" src="${img(site.logo, 900, site.logoCrop)}" alt="EZE">
      <img class="hero__word" src="${img(site.wordmark, 900)}" alt="ESTUDIO">
    </section>`;
}
