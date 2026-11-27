import { mount } from "../layout.js";
import { site } from "../data/site.js";
import { gallery, blocks, talk } from "../data/home.js";
import { renderHero } from "../components/hero.js";
import { renderGallery, initGallery } from "../components/gallery.js";
import { renderBlocks } from "../components/blocks.js";
import { renderTalk, initTalk } from "../components/talk.js";

mount([
  renderHero(site),
  renderGallery(gallery),
  `<div class="home-projects">${renderBlocks(blocks)}</div>`,
  renderTalk(talk),
].join(""), { title: "Home" });

initGallery(gallery);
initTalk(talk);
