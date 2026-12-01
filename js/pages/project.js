/* Página de proyecto o de producto.
   <body data-project="slug"> → proyecto · <body data-product="slug"> → producto */
import { mount } from "../layout.js";
import { getProject } from "../data/projects.js";
import { getProduct } from "../data/products.js";
import { mobileLayouts } from "../data/projects-mobile.js";
import { renderProject, initSliders } from "../components/projectView.js";
import { localize, t } from "../utils/i18n.js";
import { typewriter } from "../utils/typewriter.js";
import { showWip } from "../components/wip.js";

const { project, product } = document.body.dataset;
const item = localize(project ? getProject(project) : getProduct(product));

if (item) {
  mount(renderProject(item, project && localize(mobileLayouts[project])), { title: item.title });
  initSliders();
  // Los datos del proyecto se escriben como máquina de escribir (la ficha visible: computador o celular)
  const phone = matchMedia("(max-width: 750px)").matches && document.querySelector(".pmobile");
  typewriter(document.querySelector(phone ? ".pmobile .pinfo" : ".prow--first .pinfo"), { msPerChar: 22, delay: 150 });
  if (product) showWip();   // Shop aún en construcción: quitar esta línea cuando esté listo
} else {
  mount(`<section class="work"><h2 class="h2">${t("Not found")}</h2></section>`);
}
