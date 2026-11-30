/* About y Contact */
import { img } from "../utils/media.js";
import { close } from "./icons.js";

/* ---------- About ----------
   El nombre se pone azul al pasar el mouse; al hacer clic abre una ventana con la biografía,
   igual que en el sitio original. Se cierra con la X, haciendo clic afuera o con Esc. */
const paragraphs = (list, name) => list.map(p => `<p>${p.replace("{name}",
  `<a class="about__name link-blue" href="#bio" role="button" aria-haspopup="dialog" data-bio>${name}</a>`)}</p>`).join("");

export const renderAbout = (a) => `
  <section class="about">
    <div class="about__img"><img src="${img(a.portrait, 1400)}" alt="${a.name}"></div>
    <div class="about__text about__text--desktop">${paragraphs(a.paragraphs, a.name)}</div>
    <div class="about__text about__text--mobile">${paragraphs(a.mobileParagraphs, a.name)}</div>
  </section>

  <div class="bio" role="dialog" aria-modal="true" aria-label="${a.name}" aria-hidden="true">
    <div class="bio__box">
      <button class="bio__close" aria-label="Close">${close}</button>
      <div class="bio__text">
        ${a.bio.map(p => `<p>${p.replace("{bio}", "<strong>Ezequiel Leibovich</strong>")}</p>`).join("")}
      </div>
    </div>
  </div>`;

export function initAbout() {
  const links = document.querySelectorAll("[data-bio]");
  const modal = document.querySelector(".bio");
  if (!links.length || !modal) return;
  const toggle = (open) => {
    modal.classList.toggle("open", open);
    modal.setAttribute("aria-hidden", !open);
    document.documentElement.style.overflow = open ? "hidden" : "";   // la página de atrás no se mueve
    if (open) modal.querySelector(".bio__close").focus();
  };
  links.forEach(l => l.addEventListener("click", (e) => { e.preventDefault(); toggle(true); }));
  modal.querySelector(".bio__close").addEventListener("click", () => toggle(false));
  modal.addEventListener("click", (e) => { if (e.target === modal) toggle(false); });   // clic afuera
  document.addEventListener("keydown", (e) => e.key === "Escape" && toggle(false));
}

/* ---------- Contact ---------- */
export const renderContact = (c) => `
  <section class="contact">
    <div class="contact__lines">
      ${c.lines.map(l => l.href
        ? `<p><a class="link-blue" href="${l.href}">${l.text}</a></p>`
        : `<p>${l.text}</p>`).join("")}
    </div>
    <p class="contact__note">${c.note}</p>
  </section>`;
