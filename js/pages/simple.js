/* About / Contact: lee la página de <body data-page="..."> */
import { mount } from "../layout.js";
import { about, contact } from "../data/pages.js";
import { renderAbout, initAbout, renderContact } from "../components/simplePages.js";
import { localize } from "../utils/i18n.js";
import { typewriter } from "../utils/typewriter.js";

const pages = {
  about: () => {
    mount(renderAbout(localize(about)), { title: "About" });
    initAbout();
    typewriter(document.querySelector(".about__text"), { msPerChar: 7 });      // texto largo: más rápido (~7 s)
  },
  contact: () => {
    mount(renderContact(localize(contact)), { title: "Contact" });
    typewriter(document.querySelector(".contact"), { msPerChar: 40 });
  },
};

pages[document.body.dataset.page]?.();
