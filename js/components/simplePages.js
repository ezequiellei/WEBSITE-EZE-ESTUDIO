/* About, Contact y Shop */
import { img } from "../utils/media.js";

export const renderAbout = (a) => `
  <section class="about">
    <div class="about__img reveal"><img src="${img(a.portrait, 1400)}" alt="Ezequiel Leibovich López"></div>
    <div class="about__text reveal">${a.paragraphs.map(p => `<p>${p}</p>`).join("")}</div>
  </section>`;

export const renderContact = (c) => `
  <section class="contact">
    <div class="contact__lines">
      ${c.lines.map(l => l.href
        ? `<a href="${l.href}">${l.text}</a>`
        : `<p>${l.text}</p>`).join("")}
    </div>
    <p class="contact__note">${c.note}</p>
  </section>`;

export const renderShop = (s) => `
  <section class="shop"><h2 class="h2">${s.title}</h2></section>`;
