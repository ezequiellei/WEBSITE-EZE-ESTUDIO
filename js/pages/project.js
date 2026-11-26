/* Página de proyecto genérica: lee el slug de <body data-project="..."> */
import { mount } from "../layout.js";
import { getProject } from "../data/projects.js";
import { renderProject, initSliders } from "../components/projectView.js";

const p = getProject(document.body.dataset.project);

if (p) {
  mount(renderProject(p), { title: p.title });
  initSliders();
} else {
  mount(`<section class="shop"><h2 class="h2">Project not found</h2></section>`);
}
