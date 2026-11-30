/* ==========================================================
   PROYECTOS
   Cada proyecto se arma con filas (rows) sobre una retícula de 12 columnas.
   Las 12 columnas equivalen a las 3 columnas del sitio original (4 + 4 + 4).

   Tipos de elemento dentro de una fila:
     { info: true, col, span, align }      → ficha del proyecto (título, lugar, créditos)
     { img, col, span, ratio, inset }      → imagen; ratio = "ancho/alto"; inset = 0–1 (más pequeña y centrada)
     { slider: [img, img], col, span, ratio } → carrusel de imágenes
     { text: ["párrafo", ...], col, span } → texto
   Opcional en cualquiera: valign: "start" | "center" | "end"
   ========================================================== */

const f = (id) => `fe9095_${id}~mv2`;

export const projects = [
  /* ---------------------------------------------------------- */
  {
    slug: "projectoalmenara",
    title: "Almenara's Studio",
    category: "architecture",
    thumb: f("d33ab7151fe9412dae883fb19324a527") + ".jpg",
    info: [
      "Almenara’s Studio",
      "“An architectural graft”",
      "Sutatausa, Colombia",
      "",
      "Ezequiel Leibovich L",
      "Architectural design and interior",
      "",
      "Collaborators: Danna Padilla",
    ],
    rows: [
      [
        { info: true, col: 1, span: 4, align: "right", valign: "end" },
        { img: f("6ad3e6fb3f2244ba8654e2c39e34cbce") + ".jpg", col: 5, span: 8, ratio: "624/391" },
      ],
      [
        { img: f("d33ab7151fe9412dae883fb19324a527") + ".jpg", col: 1, span: 8, ratio: "688/393" },
        { col: 9, span: 4, valign: "end", text: [
          "Located within the characteristic mountainous foothills of Sutatausa, the proposal emerges as an architectural extension conceived as a graft—one that does not replace what exists, but rather establishes a thoughtful dialogue between the existing structure and the new intervention, respecting and harnessing the site’s natural attributes to create a warm, functional, and naturally illuminated workspace.",
        ] },
      ],
      [{ img: f("9cff117d50b749929709470f1e66832c") + ".jpg", col: 1, span: 12, ratio: "953/191" }],
      [
        { img: f("2fcb86ed60744930b5ce0212fd4a620f") + ".jpeg", col: 1, span: 4, ratio: "213/221", inset: .72, valign: "center" },
        { img: f("559cc8f0c2f44afea500381315b22b62") + ".jpg", col: 5, span: 8, ratio: "626/391" },
      ],
      [{ img: f("75805caaf0524dc09a00eb29564db9cc") + ".png", col: 1, span: 12, ratio: "953/522" }],
      [
        { img: f("fcb6cc02c59441729d9a0562d159a7e0") + ".png", col: 1, span: 8, ratio: "624/393" },
        { col: 9, span: 4, valign: "end", text: [
          "Wood becomes the protagonist — a flexible, easily assembled system that shapes the extension while expressing craft, warmth, and constructive clarity.",
          "The intervention is conceived as a lightweight addition, articulated through earthy and warm tones that pay tribute to the surrounding forest.",
          "Rather than competing with the original structure, the graft complements it, extending its logic through texture, proportion, and atmosphere.",
          "Large windows frame the natural setting and draw filtered light deep into the interior, creating a serene and enduring environment suited for study",
        ] },
      ],
      [{ img: f("72f5b781f61c479388829267a03f2466") + ".png", col: 1, span: 12, ratio: "953/435" }],
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "apartamentoje",
    title: "JE Apartment",
    category: "architecture",
    thumb: f("592ccfb2e15b4775bf47f4bc7c133ca6") + ".jpg",
    info: ["JE Apartment", "Bogota, Colombia", "", "Ezequiel Leibovich L", "Architectural design and interior"],
    rows: [
      [
        { info: true, col: 1, span: 4, align: "right", valign: "end" },
        { img: f("bb9ded37f3ed41f6bd1a9e55d91ac58a") + ".jpg", col: 6, span: 2, ratio: "115/215" },
      ],
      [
        { img: f("2864e8abfdf5472fb5553d1fd9befd18") + ".png", col: 1, span: 4, ratio: "296/397" },
        { img: f("05820033bfab49dcbe0b2436e640aa56") + ".jpg", col: 5, span: 4, ratio: "299/397" },
        { col: 9, span: 4, valign: "end", text: [
          "Located in a 1980’s building in an upper neighborhood of Bogotá, next to the mountains, this apartment was repurposed through the use of local materials and a sober, restrained palette. The intervention creates warm, cozy atmospheres supported by carefully designed lighting strategies.",
          "The project emphasizes the tactile and visual qualities of each material, enhancing sensory perception while maintaining clarity and calm. Functionality remains central throughout, with storage solutions and efficient spatial organization ensuring everyday usability.",
        ] },
      ],
      [
        { img: f("74a17bbb0e8344d29dd26121edf5956d") + ".jpg", col: 1, span: 4, ratio: "235/273", inset: .8, valign: "center" },
        { img: f("d98f1df723c44f5899b984dfbc53e6ee") + ".jpg", col: 5, span: 8, ratio: "613/391" },
      ],
      [
        { img: f("592ccfb2e15b4775bf47f4bc7c133ca6") + ".jpg", col: 1, span: 4, ratio: "296/397" },
        { img: f("aeede36560ce45a2b7de8ea2488d7576") + ".jpg", col: 5, span: 4, ratio: "299/397" },
      ],
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "apartamentolv",
    title: "LV Apartment",
    category: "architecture",
    thumb: f("a9bf1b6da6634f80a38e41834f0e889e") + ".png",
    info: ["LV Apartment", "Bogota, Colombia", "", "Ezequiel Leibovich L", "Architectural design and interior"],
    rows: [
      [
        { info: true, col: 1, span: 4, align: "right", valign: "end" },
        { img: f("5bf46c92f90949d8aef1c16029cec499") + ".jpg", col: 5, span: 3, ratio: "229/216" },
      ],
      [
        { img: f("a9bf1b6da6634f80a38e41834f0e889e") + ".png", col: 1, span: 4, ratio: "296/397" },
        { img: f("93acd8c22cf54b8f81e4317e549ca9b2") + ".jpg", col: 5, span: 4, ratio: "299/397" },
        { col: 9, span: 4, valign: "end", text: [
          "Located in a 1960s building in northern Bogotá, this apartment used local and warm materials palette that respects the existing structure. Surfaces were considered for their tactile and visual qualities, with lighting strategies playing a central role in defining the atmosphere of each space.",
          "What can artificial light offer when natural light is entirely absent? Rather than compensating, the lighting here transforms— warm in temperature, layered in intensity, and deliberately placed to dissolve shadows and generate intimacy.",
          "Functionality remains central throughout, with integrated storage and efficient spatial organization ensuring the project efficiency",
        ] },
      ],
      [
        { img: f("a56804e289a44f4ab46de53eb76e39f4") + ".jpg", col: 1, span: 4, ratio: "259/295", inset: .87, valign: "center" },
        { img: f("f9b219cc11db4faba1bc449d0437ab95") + ".jpg", col: 5, span: 8, ratio: "624/408" },
      ],
      [
        { img: f("f8df3368acc042f2aa0842bab539a1dc") + ".jpg", col: 1, span: 4, ratio: "296/397" },
        { img: f("528dbfa4b4834ba0a1481fbdb7438e40") + ".jpg", col: 5, span: 4, ratio: "299/397" },
        { img: f("049035561729464d86ac7d0d39e30069") + ".png", col: 9, span: 4, ratio: "295/397" },
      ],
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "helsinkimuseum",
    title: "Museum of AD of Helsinki",
    category: "architecture",
    thumb: f("0ed55e41d56b4aee84f5e6e0ede436f4") + ".jpg",
    mobileThumb: f("fa148fd733034b44ad07afb6c7900303") + ".png",   // en celular el original usa otra foto
    info: [
      "Museum of Architecture and Design",
      "Helsinki, Finland",
      "International Competition",
      "",
      "Team: Lorenzo Castro, Juan Felipe Gómez,",
      "Salomón Hernandez, Ezequiel Leibovich,",
      "Laura Prada & Christina Sewerin.",
    ],
    rows: [
      [
        { info: true, col: 1, span: 4, align: "right", valign: "end" },
        { img: f("f035442fbd074ec7bed541d161f41b65") + ".jpg", col: 5, span: 8, ratio: "644/403" },
      ],
      [
        { img: f("0ed55e41d56b4aee84f5e6e0ede436f4") + ".jpg", col: 1, span: 8, ratio: "688/393" },
        { col: 9, span: 4, valign: "end", text: [
          "The proposal for the new museum originates from the encounter between the powerful geography of the site and the rich heritage present in the city – the two main aspects we seek to celebrate with the project. The building embraces contemporary, open architecture for the public, allowing its participation and enjoyment, and looking forward to creating a flexible, playful place that can adapt over time.",
        ] },
      ],
      [{ slider: [f("feb53390c0264dd0a9386e28cab4698c") + ".jpg", f("e8e884c3976e479ca5d89c79b391b88e") + ".jpg"], col: 1, span: 12, ratio: "952/587" }],
      [{ img: f("6dcd8028a740467882c30ee9707da229") + ".jpg", col: 1, span: 12, ratio: "952/172" }],
      [{ img: f("ba2886027b56487f9388c572300ebbb8") + ".jpg", col: 1, span: 12, ratio: "953/435" }],
      [
        { col: 1, span: 4, valign: "end", text: [
          "Emerging from the floor as a solid base, the museum arises from the ground alluding to geography and fortress architecture inspired by Suomenlinna. It conforms a platform which allows interior activities to take place from the inside out, with a series of perforations that mark the access points. Two grand stairways allow for a direct connection with the public squares on both ends of the building with its interior. Similarly, the north front builds up as a terraced staircase that invites visitors to and from the bay and maritime promenade.",
        ] },
        { img: f("d3980d8a36c94665ae2a4b48a73a6223") + ".jpg", col: 5, span: 8, ratio: "626/391" },
      ],
      [{ img: f("638e181146e945958abc131f206f0dad") + ".jpg", col: 1, span: 12, ratio: "953/281" }],
      [
        { img: f("f77f51a0fc024a39bca2d2ee09259044") + ".jpg", col: 5, span: 4, ratio: "302/367" },
        { col: 9, span: 4, valign: "end", text: [
          "Contained between curved panes of glass, visitors come together to observe and participate in all the activities that take place in the patio. The open access with urban character establishes relationships with the different public spaces of the project. A ribbon of circulation provides access to outdoor terraces and allows for a playful connection between the interior and exterior, and a grand staircase leads visitors to the exhibition rooms upstairs.",
          "The access to the galleries frames the distant image of Uspenski Cathedral. While the visitors walk through this exhibition space, the interstice between the solid walls start to frame Helsinki Cathedral and Tähtitorninvuori. Exhibition rooms contain varied spatial conditions, and an independent connection to the top floor, where the events spaces are located. A panoramic terrace concludes the public circulation around the building, where views of several churches and buildings with copper roofs can be recognized in the city of Helsinki.",
        ] },
      ],
      [
        { col: 1, span: 4, valign: "end", text: [
          "The materiality contributes to the building’s identity: the façade, and its changing character over time, enhances the presence and beauty of the building. Copper (100% recyclable) dignifies the buildings with the presence of the oxidized coatings which, overtime, acquire a very characteristic green color. The strong presence of the building dialogues with its urban scale; it gazes out delicately in the bay, without interrupting the view of the sea.",
        ] },
        { img: f("3f8baee36cd347dd8ef9444a6fd6579c") + ".jpg", col: 5, span: 8, ratio: "662/290" },
      ],
      [{ img: f("1b99499a937d4efe9661ec49b16196d3") + ".jpg", col: 1, span: 12, ratio: "954/191" }],
    ],
  },

  /* ---------------------------------------------------------- */
  {
    slug: "womenshouse",
    title: "Women's House",
    category: "architecture",
    thumb: f("80a34064360e4f11b8dfed564d9fa47f") + ".jpg",
    info: [
      "Women’s House",
      "Baghere, Southern Senegal",
      "International Competition",
      "",
      "Team: Valeria Álvarez, Júlia Chaves,",
      "Sebastián Delgado, Ezequiel Leibovich",
      "& María Alejandra Naranjo",
    ],
    rows: [
      [
        { info: true, col: 1, span: 4, align: "left", valign: "end" },
        { img: f("88d031173a674925bbd22a6c0b015ac0") + ".jpg", col: 5, span: 8, ratio: "624/391" },
      ],
      [
        { img: f("299cae31f7b6480ca79740d638e592d1") + ".jpg", col: 1, span: 8, ratio: "688/393" },
        { col: 9, span: 4, valign: "end", text: [
          "The project revolves around the idea of gender equality and human rights in Senegal. The main goal is to create a safe space for women and young generations to raise awareness about gender disparity through education and dialogue.",
          "This issue not only concerns women, but society as a whole. That is why our project intends to bring together women, children and men at a starting point, a first step towards equity.",
        ] },
      ],
      [{ img: f("95d244d9edb843dab051cf4357e21a41") + ".jpg", col: 3, span: 8, ratio: "687/454" }],
      [
        { col: 1, span: 4, valign: "end", text: [
          "A central space, where nature rises and unifies its surroundings, is created to establish a visual relationship between two main spaces. We create an environment where everything interacts and multiple activities can coexist.",
          "Building on the translucency of the project, the roof in itself portrays the image of a window towards a brighter light. In addition, the walls and the space between them and the roof are conceived to coax the wind in and sweep the rooms with a breath of new life.",
        ] },
        { img: f("58d8b3825b3f43b18a964e55df2b3f01") + ".jpg", col: 5, span: 8, ratio: "624/391" },
      ],
      [{ img: f("1121fa8a5d00423b851a16c609377178") + ".jpg", col: 2, span: 9, ratio: "750/342" }],
      [
        { col: 1, span: 4, valign: "end", text: [
          "The integration of the project with its site is also shown by the choice of local natural and recycled materials such as laterite earth, bamboo, straw, wood, impermeable waste and tires. The exterior earth walls’ thickness creates a protected space and a fresh environment as a solution to high temperatures in Senegal.",
          "The bamboo structure allows for the roof to be elevated from the exterior wall’s edge, letting the cool air in and carrying the hot air out through the opening in the ceiling.",
        ] },
        { img: f("de738a1fd2fe4f11ab47679c45776863") + ".png", col: 5, span: 8, ratio: "624/391" },
      ],
      [
        { img: f("a078c26b24264f109c1f7f87141c0a3f") + ".jpg", col: 1, span: 4, ratio: "309/330" },
        { img: f("93f20c5340b84257b5ad752fba81f14a") + ".jpg", col: 5, span: 5, ratio: "402/389" },
      ],
    ],
  },
];

/* Orden y filtros de la página WORK */
export const workOrder = ["projectoalmenara", "apartamentoje", "apartamentolv", "helsinkimuseum", "womenshouse"];
export const workFilters = [
  { id: "architecture", label: "Architecture" },
  { id: "design", label: "Design" },
  { id: "publications", label: "Publications" },
];

export const getProject = (slug) => projects.find(p => p.slug === slug);
