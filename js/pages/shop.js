/* SHOP: misma grilla que WORK, sin filtros */
import { mount } from "../layout.js";
import { products, shopFilters } from "../data/products.js";
import { renderWork, initWorkFilters } from "../components/workGrid.js";
import { localize } from "../utils/i18n.js";
import { showWip } from "../components/wip.js";
import { initCart } from "../components/cart.js";
import { shopOpen } from "../utils/shopMode.js";

mount(renderWork(localize(products), shopFilters, { base: "shop/", showPrice: true }), { title: "Shop" });
initWorkFilters();
// Shop en construcción: borroso para el público; abierto con carrito en la vista previa (?preview)
shopOpen() ? initCart() : showWip();
