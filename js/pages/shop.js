/* SHOP: misma grilla que WORK, sin filtros */
import { mount } from "../layout.js";
import { products, shopFilters } from "../data/products.js";
import { renderWork, initWorkFilters } from "../components/workGrid.js";
import { localize } from "../utils/i18n.js";
import { showWip } from "../components/wip.js";

mount(renderWork(localize(products), shopFilters, { base: "shop/", showPrice: true }), { title: "Shop" });
initWorkFilters();
showWip();   // Shop aún en construcción: quitar esta línea cuando esté listo
