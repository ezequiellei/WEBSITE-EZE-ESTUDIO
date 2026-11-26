/* About / Contact / Shop: lee la página de <body data-page="..."> */
import { mount } from "../layout.js";
import { about, contact, shop } from "../data/pages.js";
import { renderAbout, renderContact, renderShop } from "../components/simplePages.js";

const pages = {
  about: () => mount(renderAbout(about), { title: "About" }),
  contact: () => mount(renderContact(contact), { title: "Contact" }),
  shop: () => mount(renderShop(shop), { title: "Shop" }),
};

pages[document.body.dataset.page]?.();
