/* SHOP: misma grilla que WORK, sin filtros */
import { mount } from "../layout.js";
import { products, shopFilters } from "../data/products.js";
import { renderWork, initWorkFilters } from "../components/workGrid.js";
import { localize } from "../utils/i18n.js";

mount(renderWork(localize(products), shopFilters, { base: "shop/", showPrice: true }), { title: "Shop" });
initWorkFilters();
