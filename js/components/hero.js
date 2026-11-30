/* Hero del home.
   Entrada: se reproduce una vez el video del logo animado y queda quieto en el último cuadro.
   Cuando termina, aparecen los idiomas y el menú (clase "intro-done" en <body>).
   Si el video no está o no carga, se muestra el logo fijo de siempre. */
import { img, root } from "../utils/media.js";

export function renderHero(site) {
  return `
    <section class="hero ${site.logoVideo ? "hero--video" : ""}">
      ${site.logoVideo ? `
        <video class="hero__video" muted playsinline autoplay preload="auto" aria-label="EZE ESTUDIO">
          <source src="${root()}${site.logoVideo}" type="video/mp4">
        </video>` : ""}
      <div class="hero__static" ${site.logoVideo ? "hidden" : ""}>
        <img class="hero__logo" src="${img(site.logo, 900, site.logoCrop)}" alt="EZE">
        <img class="hero__word" src="${img(site.wordmark, 900)}" alt="ESTUDIO">
      </div>
    </section>`;
}

export function initHero() {
  const done = () => document.body.classList.add("intro-done");
  const video = document.querySelector(".hero__video");
  if (!video) return done();

  const fallback = () => {
    video.remove();
    document.querySelector(".hero").classList.remove("hero--video");
    document.querySelector(".hero__static").hidden = false;
    done();
  };
  video.playbackRate = 1.4;                                    // algo más rápido que el original
  video.addEventListener("loadedmetadata", () => video.playbackRate = 1.4);
  // ESTUDIO aparece entre los 4,1 y 4,8 s del video: esa parte va más despacio
  video.addEventListener("timeupdate", () => { if (video.currentTime >= 4.1) video.playbackRate = 0.9; });
  video.addEventListener("ended", done);                       // queda en el último cuadro
  video.querySelector("source").addEventListener("error", fallback);
  video.play?.().catch(() => {});                              // por si el navegador no lo inicia solo
  setTimeout(() => { if (video.readyState === 0) fallback(); }, 2500);  // no cargó
  setTimeout(done, 12000);                                     // seguro: nunca esconder el menú más de 12 s
}
