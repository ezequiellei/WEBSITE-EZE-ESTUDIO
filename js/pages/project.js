/* Página de proyecto o de producto.
   <body data-project="slug"> → proyecto · <body data-product="slug"> → producto */
import { mount } from "../layout.js";
import { getProject } from "../data/projects.js";
import { getProduct } from "../data/products.js";
import { mobileLayouts } from "../data/projects-mobile.js";
import { renderProject, initSliders } from "../components/projectView.js";
import { localize, t } from "../utils/i18n.js";

const { project, product } = document.body.dataset;
const item = localize(project ? getProject(project) : getProduct(product));

if (item) {
  mount(renderProject(item, project && localize(mobileLayouts[project])), { title: item.title });
  initSliders();
} else {
  mount(`<section class="work"><h2 class="h2">${t("Not found")}</h2></section>`);
}
