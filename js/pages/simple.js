/* About / Contact: lee la página de <body data-page="..."> */
import { mount } from "../layout.js";
import { about, contact } from "../data/pages.js";
import { renderAbout, initAbout, renderContact } from "../components/simplePages.js";

const pages = {
  about: () => { mount(renderAbout(about), { title: "About" }); initAbout(); },
  contact: () => mount(renderContact(contact), { title: "Contact" }),
};

pages[document.body.dataset.page]?.();
