/* Punto de entrada: arma el home a partir de content.js */

import { site, gallery, blocks, ticker } from "./content.js";
import { renderHeader } from "./components/header.js";
import { renderHero } from "./components/hero.js";
import { renderGallery } from "./components/gallery.js";
import { renderBlocks } from "./components/blocks.js";
import { renderTicker } from "./components/ticker.js";
import { renderFooter } from "./components/footer.js";
import { initReveal } from "./utils/reveal.js";

renderHeader(document.getElementById("site-header"), site);

document.getElementById("top").innerHTML = [
  renderHero(site),
  renderGallery(gallery),
  renderBlocks(blocks),
  renderTicker(ticker),
].join("");

renderFooter(document.getElementById("site-footer"), site);

initReveal();
