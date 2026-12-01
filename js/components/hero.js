/* Hero del home.
   Entrada: se reproduce una vez el video del logo animado y queda quieto en el último cuadro.
   Cuando termina, aparecen los idiomas y el menú (clase "intro-done" en <body>).
   Si el video no está o no carga, se muestra el logo fijo de siempre. */
import { img, root } from "../utils/media.js";

export function renderHero(site) {
  return `
    <section class="hero ${site.logoVideo ? "hero--video" : ""}">
      ${site.logoVideo ? `
        <video class="hero__video" muted playsinline ${site.introBlur ? "" : "autoplay"} preload="auto" aria-label="EZE ESTUDIO">
          <source src="${root()}${site.logoVideo}" type="video/mp4">
        </video>` : ""}
      <div class="hero__static" ${site.logoVideo ? "hidden" : ""}>
        <img class="hero__logo" src="${img(site.logo, 900, site.logoCrop)}" alt="EZE">
        <img class="hero__word" src="${img(site.wordmark, 900)}" alt="ESTUDIO">
      </div>
    </section>`;
}

export function initHero(site = {}) {
  const blur = site.introBlur;
  if (!blur) return startLogo();
  // 1) la página aparece borrosa  2) se aclara  3) arranca el logo
  const page = document.getElementById("top");
  page.style.filter = "blur(18px)";
  page.getBoundingClientRect();                                // fija el estado borroso antes de animar
  setTimeout(() => {
    page.style.transition = `filter ${blur.fade}ms ease-out`;
    page.style.filter = "blur(0)";
    setTimeout(() => { page.style.filter = page.style.transition = ""; }, blur.fade + 50);
  }, blur.hold);
  setTimeout(startLogo, blur.hold + blur.fade * 0.8);          // el logo empieza justo cuando la página ya casi está nítida
}

function startLogo() {
  const done = () => document.body.classList.add("intro-done");
  const video = document.querySelector(".hero__video");
  if (!video) return done();

  let fellBack = false;
  const fallback = () => {
    if (fellBack || video.currentTime > 0.3) return;       // si ya arrancó, se deja seguir
    fellBack = true;
    video.remove();
    document.querySelector(".hero").classList.remove("hero--video");
    document.querySelector(".hero__static").hidden = false;
    done();
  };
  video.playbackRate = 1.3;                                    // algo más rápido que el original
  video.addEventListener("loadedmetadata", () => video.playbackRate = 1.3);
  // ESTUDIO aparece entre los 4,1 y 4,8 s del video: esa parte va más despacio
  video.addEventListener("timeupdate", () => { if (video.currentTime >= 4.1) video.playbackRate = 0.9; });
  video.addEventListener("ended", done);                       // queda en el último cuadro
  video.querySelector("source").addEventListener("error", fallback);
  video.addEventListener("error", fallback);
  // El celular puede bloquear la reproducción automática (p. ej. iPhone en ahorro de batería):
  // en ese caso el video se queda en blanco, así que se muestra el logo con su animación CSS.
  const p = video.play?.();
  if (p) p.catch(fallback);
  // Si en 1,8 s el video no ha avanzado (no cargó o no arrancó), también se usa el logo
  setTimeout(() => { if (video.currentTime === 0) fallback(); }, 1800);
  setTimeout(done, 12000);                                     // seguro: nunca esconder el menú más de 12 s
}
