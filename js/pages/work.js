import { mount } from "../layout.js";
import { workOrder, workFilters, getProject } from "../data/projects.js";
import { renderWork, initWorkFilters } from "../components/workGrid.js";

mount(renderWork(workOrder.map(getProject), workFilters), { title: "Work" });
initWorkFilters();
