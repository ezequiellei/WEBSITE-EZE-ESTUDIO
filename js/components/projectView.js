/* Página de proyecto: filas sobre una retícula de 12 columnas */
import { img } from "../utils/media.js";

const place = (it) =>
  `style="grid-column:${it.col} / span ${it.span};${it.valign ? `align-self:${it.valign};` : ""}"`;

const items = {
  info: (it, p) => `
    <div class="pinfo pinfo--${it.align || "right"}" ${place(it)}>
      ${p.info.map(l => `<p>${l || "&nbsp;"}</p>`).join("")}
      ${p.buy ? `<p class="pinfo__buy"><a class="link-blue" href="${p.buy.href || "#"}" ${p.buy.add ? `data-add="${p.buy.add}"` : ""}>${p.buy.label}</a></p>` : ""}
    </div>`,

  img: (it) => `
    <figure class="pimg" ${place(it)}>
      <div class="pimg__frame" style="aspect-ratio:${it.ratio};${it.inset ? `width:${it.inset * 100}%;margin-inline:auto;` : ""}">
        ${it.img ? `<img src="${img(it.img)}" alt="" loading="lazy">` : `<div class="placeholder"></div>`}
      </div>
    </figure>`,

  slider: (it) => `
    <div class="pslider" ${place(it)} style="aspect-ratio:${it.ratio}">
      <div class="pslider__track">
        ${it.slider.map(s => `<img src="${img(s)}" alt="" loading="lazy">`).join("")}
      </div>
      <button class="pslider__btn pslider__btn--prev" aria-label="Previous">‹</button>
      <button class="pslider__btn pslider__btn--next" aria-label="Next">›</button>
    </div>`,

  text: (it) => `
    <div class="ptext" ${place(it)}>
      ${it.text.map(t => `<p>${t}</p>`).join("")}
      ${it.note ? `<p class="ptext__note">${it.note}</p>` : ""}
    </div>`,
};

const kind = (it) => it.info ? "info" : it.slider ? "slider" : ("img" in it) ? "img" : "text";

/* Versión celular: una columna con el orden, recortes y espacios del original */
const mobilePlace = (it) => `style="margin-top:${it.mt}px;margin-left:${it.x}vw;width:${it.w}vw"`;
const mobileItems = {
  info: (it, p) => `
    <div class="pinfo pinfo--right" ${mobilePlace(it)}>
      ${p.info.map(l => `<p>${l || "&nbsp;"}</p>`).join("")}
    </div>`,
  img: (it) => `
    <div class="pimg__frame" ${mobilePlace(it)}><div style="aspect-ratio:${it.ratio}">
      <img src="${img(it.img, 1200)}" alt="" loading="lazy"></div></div>`,
  slider: (it) => `
    <div class="pslider" ${mobilePlace(it)}><div style="aspect-ratio:${it.ratio}">
      <div class="pslider__track">${it.slider.map(s => `<img src="${img(s, 1200)}" alt="" loading="lazy">`).join("")}</div>
      <button class="pslider__btn pslider__btn--prev" aria-label="Previous">‹</button>
      <button class="pslider__btn pslider__btn--next" aria-label="Next">›</button></div></div>`,
  text: (it) => `<div class="ptext" ${mobilePlace(it)}>${it.text.map(t => `<p>${t}</p>`).join("")}</div>`,
  end: (it) => `<div style="height:${Math.max(0, it.mt - 40)}px"></div>`,   // el footer ya tiene 40 px arriba
};
const mobileKind = (it) => it.end ? "end" : kind(it);

export function renderProject(p, mobile) {
  // La primera fila (datos del proyecto + imagen principal) se ve completa y sin espera al entrar
  const rows = p.rows.map((row, i) => `
    <div class="prow ${i === 0 ? "prow--first" : "reveal"}">
      ${row.map(it => items[kind(it)](it, p)).join("")}
    </div>`).join("");

  const phone = mobile ? `
    <article class="pmobile">
      ${mobile.map(it => mobileItems[mobileKind(it)](it, p)).join("")}
    </article>` : "";

  return `<article class="pgrid ${mobile ? "has-mobile" : ""}">${rows}</article>${phone}`;
}

/* Carruseles: flechas + teclado */
export function initSliders() {
  document.querySelectorAll(".pslider").forEach(s => {
    const track = s.querySelector(".pslider__track");
    if (!track) return;
    const n = track.children.length;
    let i = 0;
    const go = (d) => { i = (i + d + n) % n; track.style.transform = `translateX(-${i * 100}%)`; };
    s.querySelector(".pslider__btn--prev").addEventListener("click", () => go(-1));
    s.querySelector(".pslider__btn--next").addEventListener("click", () => go(1));
  });
}
