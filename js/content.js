/* ==========================================================
   CONTENIDO DEL SITIO
   Todo el texto e imágenes se editan aquí, no en el HTML.
   Para usar imágenes locales: ponlas en assets/img/ y cambia
   la ruta, p. ej. "assets/img/almenara.jpg".
   ========================================================== */

const WIX = "https://static.wixstatic.com/media/";

export const site = {
  logo: WIX + "fe9095_ba149efbbac740ac82e559b04f6768d2~mv2.png",
  wordmark: WIX + "fe9095_9631c07a33fa42e68c22a7eb1f71d8bf~mv2.png",
  nav: [
    { label: "WORK", href: "/work" },
    { label: "ABOUT", href: "/about" },
    { label: "CONTACT", href: "/contact" },
    { label: "SHOP", href: "/shop" },
  ],
  languages: ["EN", "ES", "FR", "PT"],
  social: {
    instagram: "https://www.instagram.com/eze.estudio",
    linkedin: "https://www.linkedin.com/company/ezearchitects",
  },
  copyright: "© EZE ESTUDIO 2026. BOGOTA, CO. ALL RIGHTS RESERVED.",
};

/* Galería: p = vertical 2:3, l = horizontal 3:2, s = cuadrada, b = banner */
export const gallery = [
  { src: WIX + "7bf5f2_014c726153494dfd9f478adba83827e4~mv2.jpg", shape: "p" },
  { src: WIX + "7bf5f2_4431808d279648928a41e8d6f25dda4c~mv2.jpg", shape: "l" },
  { src: WIX + "7bf5f2_a1eb8ca784784419a55baddf889cab60~mv2.jpg", shape: "l" },
  { src: WIX + "7bf5f2_848ae06b81744489807350382eb9b863~mv2.jpg", shape: "p" },
  { src: WIX + "7bf5f2_a0e29bd265914216bd51e8187519af70~mv2.jpg", shape: "b" },
  { src: WIX + "7bf5f2_fb600a6d7efb40209a657d613383dae4~mv2.jpg", shape: "p" },
  { src: WIX + "7bf5f2_886888c1b2964e0a93f9070cea2a9b10~mv2.jpg", shape: "s" },
];

/* Bloques del home, en orden.
   type: "project" (una imagen), "triptych" (tres imágenes),
         "statement" (frase grande), "talk" (llamado a contacto) */
export const blocks = [
  {
    type: "project",
    title: "Almenara's studio<br>An architectural graft",
    cta: "Explore the project",
    href: "/projectoalmenara",
    ratio: "wide",
    image: { src: WIX + "fe9095_d33ab7151fe9412dae883fb19324a527~mv2.jpg", alt: "Almenara's studio" },
  },
  {
    type: "project",
    title: "Finland's new Museum of<br>Architecture and Design",
    cta: "See the proposal",
    href: "/helsinkimuseum",
    ratio: "pano",
    image: { src: WIX + "fe9095_ba2886027b56487f9388c572300ebbb8~mv2.jpg", alt: "Museum of Architecture and Design proposal, Helsinki" },
  },
  {
    type: "statement",
    text: "Eze atelier moves<br>across architecture<br>design, photography<br>&amp; curatorship",
  },
  {
    type: "triptych",
    flush: true,
    title: "LV Apartment",
    cta: "Discover the project",
    href: "/apartamentolv",
    images: [
      { src: WIX + "fe9095_a9bf1b6da6634f80a38e41834f0e889e~mv2.png", alt: "LV Apartment — bathroom" },
      { src: WIX + "fe9095_93acd8c22cf54b8f81e4317e549ca9b2~mv2.jpg", alt: "LV Apartment — detail" },
      { src: WIX + "fe9095_528dbfa4b4834ba0a1481fbdb7438e40~mv2.jpg", alt: "LV Apartment — lamp and towel rail" },
    ],
  },
  {
    type: "project",
    title: 'Collaboration in the book<br>"Among lessons, the work of<br>Carlos Campuzano"',
    cta: "See the book",
    href: "/work",
    ratio: "banner",
    image: { src: WIX + "7bf5f2_2fbf2dd3d93544828de913d59062d935~mv2.jpg", alt: "Among lessons, the work of Carlos Campuzano" },
  },
  {
    type: "talk",
    title: "Feel connected with our work?",
    button: "LET’S TALK!",
    href: "/contact",
  },
];

export const ticker = {
  text: "ARCHITECTURE STARTS WITH A CONVERSATION — LET’S TALK —",
  href: "/contact",
};
