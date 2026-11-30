/* About y Contact */
import { img, href } from "../utils/media.js";
import { close } from "./icons.js";
import { t } from "../utils/i18n.js";

/* ---------- About: nombre en azul al pasar el mouse; al hacer clic abre la hoja de vida ---------- */
export const renderAbout = (a) => `
  <section class="about">
    <div class="about__img"><img src="${img(a.portrait, 1400)}" alt="${a.name}"></div>
    <div class="about__text">
      ${a.paragraphs.map(p => `<p>${p.replace("{name}",
        `<a class="about__name link-blue" href="${href(a.cv)}" data-cv>${a.name}</a>`)}</p>`).join("")}
    </div>
  </section>

  <div class="cv" role="dialog" aria-label="CV" aria-hidden="true">
    <button class="cv__close" aria-label="Close">${close}</button>
    <iframe class="cv__frame" title="CV — ${a.name}"></iframe>
    <a class="cv__open link-blue" href="${href(a.cv)}" target="_blank" rel="noopener">${t("OPEN PDF")}</a>
  </div>`;

export function initAbout() {
  const link = document.querySelector("[data-cv]");
  const modal = document.querySelector(".cv");
  if (!link || !modal) return;
  const frame = modal.querySelector(".cv__frame");
  const toggle = (open) => {
    if (open && !frame.src) frame.src = link.href;
    modal.classList.toggle("open", open);
    modal.setAttribute("aria-hidden", !open);
    document.documentElement.style.overflow = open ? "hidden" : "";   // la página de atrás no se mueve
  };
  link.addEventListener("click", (e) => { e.preventDefault(); toggle(true); });
  modal.querySelector(".cv__close").addEventListener("click", () => toggle(false));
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
