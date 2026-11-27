import { mount } from "../layout.js";
import { workOrder, workFilters, getProject } from "../data/projects.js";
import { renderWork, initWorkFilters } from "../components/workGrid.js";
import { localize } from "../utils/i18n.js";

mount(renderWork(localize(workOrder.map(getProject)), localize(workFilters)), { title: "Work" });
initWorkFilters();
