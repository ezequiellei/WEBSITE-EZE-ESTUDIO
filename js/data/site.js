/* ==========================================================
   DATOS GENERALES — logo, menú, redes, footer
   ========================================================== */

export const site = {
  logo: "fe9095_ba149efbbac740ac82e559b04f6768d2~mv2.png",
  /* El PNG del logo tiene margen blanco; el original lo recorta así: */
  logoCrop: "x_372,y_371,w_917,h_909",
  wordmark: "fe9095_9631c07a33fa42e68c22a7eb1f71d8bf~mv2.png",
  /* Logo animado de entrada (home). Pon el video en esta ruta.
     Si no está, se muestra el logo fijo. */
  logoVideo: "assets/video/logo-animado.mp4",
  /* Entrada del home: la página aparece borrosa y se aclara; luego arranca el logo.
     hold = cuánto se queda borrosa (ms) · fade = cuánto tarda en aclararse (ms).
     Para quitar el efecto: introBlur: false */
  introBlur: { hold: 350, fade: 1100 },
  nav: [
    { label: "WORK", href: "work/" },
    { label: "ABOUT", href: "about/" },
    { label: "CONTACT", href: "contact/" },
    { label: "SHOP", href: "shop/" },
  ],
  languages: [
    { short: "EN", long: "English" },
    { short: "ES", long: "Español" },
    { short: "FR", long: "Français" },
    { short: "PT", long: "Português" },
  ],
  social: {
    instagram: "https://www.instagram.com/eze.estudio",
    linkedin: "https://www.linkedin.com/company/ezearchitects",
  },
  copyright: "© EZE ESTUDIO 2026. BOGOTA, CO. ALL RIGHTS RESERVED.",
};
