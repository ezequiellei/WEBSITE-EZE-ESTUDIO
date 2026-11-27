/* ==========================================================
   HOME — galería y bloques, en orden
   (Medidas en css/sections.css, tomadas del original a 1440 px)
   ========================================================== */

/* Galería en movimiento continuo.
   w = ancho de cada imagen a 273 px de alto (igual al original) */
export const gallery = {
  speed: 50, // píxeles por segundo
  items: [
    { src: "7bf5f2_014c726153494dfd9f478adba83827e4~mv2.jpg", w: 182 },
    { src: "7bf5f2_4431808d279648928a41e8d6f25dda4c~mv2.jpg", w: 409 },
    { src: "7bf5f2_a1eb8ca784784419a55baddf889cab60~mv2.jpg", w: 409 },
    { src: "7bf5f2_848ae06b81744489807350382eb9b863~mv2.jpg", w: 182 },
    { src: "7bf5f2_a0e29bd265914216bd51e8187519af70~mv2.jpg", w: 852 },
    { src: "7bf5f2_fb600a6d7efb40209a657d613383dae4~mv2.jpg", w: 182 },
    { src: "7bf5f2_886888c1b2964e0a93f9070cea2a9b10~mv2.jpg", w: 273 },
  ],
};

/* type: "project" (una imagen), "triptych" (tres imágenes) o "ribbon" (cinta negra en movimiento) */
export const blocks = [
  {
    type: "project",
    title: "Almenara's studio<br>An architectural graft",
    cta: "EXPLORE THE PROJECT",
    href: "projectoalmenara/",
    ratio: "1086/652",
    image: { src: "fe9095_d33ab7151fe9412dae883fb19324a527~mv2.jpg", alt: "Almenara's studio" },
  },
  {
    type: "ribbon",
    text: "WE WORK IN THE FIELDS OF ARCHITECTURE, CONSTRUCTION, MANAGEMENT AND DESIGN.",
  },
  {
    type: "project",
    title: "Finland's new Museum of<br>Architecture and Design",
    cta: "SEE THE PROPOSAL",
    href: "helsinkimuseum/",
    ratio: "1086/588",
    image: { src: "fe9095_ba2886027b56487f9388c572300ebbb8~mv2.jpg", alt: "Museum of Architecture and Design proposal, Helsinki" },
  },
  {
    type: "triptych",
    title: "LV Apartment",
    cta: "DISCOVER THE PROJECT",
    href: "apartamentolv/",
    ratio: "350/552",
    images: [
      { src: "fe9095_a9bf1b6da6634f80a38e41834f0e889e~mv2.png", alt: "LV Apartment" },
      { src: "fe9095_93acd8c22cf54b8f81e4317e549ca9b2~mv2.jpg", alt: "LV Apartment" },
      { src: "fe9095_528dbfa4b4834ba0a1481fbdb7438e40~mv2.jpg", alt: "LV Apartment" },
    ],
  },
];

/* Velocidad de las cintas negras, en píxeles por segundo */
export const ribbonSpeed = 140;

/* Cierre: cinta negra en movimiento + LET'S TALK! */
export const talk = {
  ribbon: "LOOKING TO DEVELOP YOUR NEW PROJECT?",
  button: "LET’S TALK!",
  href: "contact/",
};
