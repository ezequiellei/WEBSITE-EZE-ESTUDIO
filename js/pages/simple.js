/* About / Contact: lee la página de <body data-page="..."> */
import { mount } from "../layout.js";
import { about, contact } from "../data/pages.js";
import { renderAbout, initAbout, renderContact } from "../components/simplePages.js";
import { localize } from "../utils/i18n.js";

const pages = {
  about: () => { mount(renderAbout(localize(about)), { title: "About" }); initAbout(); },
  contact: () => mount(renderContact(localize(contact)), { title: "Contact" }),
};

pages[document.body.dataset.page]?.();
