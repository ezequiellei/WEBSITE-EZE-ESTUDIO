import { mount } from "../layout.js";
import { workOrder, workFilters, getProject } from "../data/projects.js";
import { renderWork, initWorkFilters } from "../components/workGrid.js";
import { localize } from "../utils/i18n.js";
import { setWip } from "../components/wip.js";

// Secciones aún en construcción: al elegirlas, la página queda borrosa con la tuerca y WIP
const WIP_FILTERS = ["design", "publications"];

mount(renderWork(localize(workOrder.map(getProject)), localize(workFilters)), { title: "Work" });
initWorkFilters((id) => setWip(WIP_FILTERS.includes(id)));
