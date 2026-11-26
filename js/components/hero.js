/* Hero del home: logo grande + "ESTUDIO" */
import { img } from "../utils/media.js";

export function renderHero(site) {
  return `
    <section class="hero">
      <img class="hero__logo" src="${img(site.logo, 600)}" alt="EZE">
      <img class="hero__word" src="${img(site.wordmark, 600)}" alt="ESTUDIO">
    </section>`;
}
