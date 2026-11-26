/* SHOP: misma grilla que WORK, con precio */
import { mount } from "../layout.js";
import { products, shopFilters } from "../data/products.js";
import { renderWork, initWorkFilters } from "../components/workGrid.js";

mount(renderWork(products, shopFilters, { base: "shop/", showPrice: true }), { title: "Shop" });
initWorkFilters();
