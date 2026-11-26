/* Hero: logo grande + "ESTUDIO" */

export function renderHero(site) {
  return `
    <section class="hero">
      <img class="hero__logo" src="${site.logo}" alt="EZE">
      <img class="hero__word" src="${site.wordmark}" alt="ESTUDIO">
    </section>`;
}
