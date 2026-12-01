import { mount } from "../layout.js";
import { site } from "../data/site.js";
import { gallery, blocks, talk, ribbonSpeed } from "../data/home.js";
import { renderHero, initHero } from "../components/hero.js";
import { renderGallery, initGallery } from "../components/gallery.js";
import { renderBlocks } from "../components/blocks.js";
import { renderTalk, initTalk } from "../components/talk.js";
import { initRibbons } from "../components/ribbon.js";
import { localize } from "../utils/i18n.js";

mount([
  renderHero(site),
  renderGallery(gallery),
  `<div class="home-projects">${renderBlocks(localize(blocks))}</div>`,
  renderTalk(localize(talk)),
].join(""), { title: "Home" });

initHero(site);
initGallery(gallery);
initRibbons(ribbonSpeed);
initTalk(localize(talk));
