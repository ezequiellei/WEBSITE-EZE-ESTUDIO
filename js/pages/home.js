import { mount } from "../layout.js";
import { site } from "../data/site.js";
import { gallery, blocks, ticker } from "../data/home.js";
import { renderHero } from "../components/hero.js";
import { renderGallery } from "../components/gallery.js";
import { renderBlocks } from "../components/blocks.js";
import { renderTicker } from "../components/ticker.js";

mount([
  renderHero(site),
  renderGallery(gallery),
  renderBlocks(blocks),
  renderTicker(ticker),
].join(""), { title: "Home" });
