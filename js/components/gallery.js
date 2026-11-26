/* Galería del home: franja de imágenes en bucle infinito.
   La lista se duplica para que el desplazamiento no tenga cortes. */
import { img } from "../utils/media.js";

export function renderGallery(images) {
  const items = [...images, ...images].map((g, i) => `
    <div class="gallery__item ${g.shape}">
      <img src="${img(g.src, 1200)}" alt="" loading="lazy" ${i >= images.length ? 'aria-hidden="true"' : ""}>
    </div>`).join("");

  return `
    <section class="gallery" aria-label="Selected images">
      <div class="gallery__track">${items}</div>
    </section>`;
}
