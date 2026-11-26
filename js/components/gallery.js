/* Galería: franja de imágenes en bucle infinito.
   La lista se duplica para que el desplazamiento no tenga cortes. */

export function renderGallery(images) {
  const items = [...images, ...images].map((img, i) => `
    <div class="gallery__item ${img.shape}">
      <img src="${img.src}" alt="" loading="lazy" ${i >= images.length ? 'aria-hidden="true"' : ""}>
    </div>`).join("");

  return `
    <section class="gallery" aria-label="Selected images">
      <div class="gallery__track">${items}</div>
    </section>`;
}
