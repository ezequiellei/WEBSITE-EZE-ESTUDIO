import { mount } from "../layout.js";
import { workOrder, workFilters, getProject } from "../data/projects.js";
import { renderWork, initWorkFilters } from "../components/workGrid.js";
import { localize } from "../utils/i18n.js";
import { setWip } from "../components/wip.js";

// Secciones aún en construcción: al elegirlas, la página queda borrosa con la tuerca y WIP
const WIP_FILTERS = ["design", "publications"];

// 4 proyectos en desarrollo en cada sección WIP (recuadros grises, como en el Shop).
// Cuando haya un proyecto real, se agrega en js/data/projects.js y se quita un recuadro de aquí.
const enDesarrollo = WIP_FILTERS.flatMap(category =>
  Array.from({ length: 4 }, () => ({ slug: "", title: "Coming soon", category, thumb: "" })));

mount(renderWork(localize([...workOrder.map(getProject), ...enDesarrollo]), localize(workFilters)), { title: "Work" });
initWorkFilters((id) => setWip(WIP_FILTERS.includes(id)));
