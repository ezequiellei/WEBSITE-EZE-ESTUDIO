/* Carrito de compras del Shop
   - Ícono arriba a la derecha (al lado del menú) con el número de productos.
   - Al tocarlo se abre un panel desde la derecha: productos, cantidades y total.
   - "PEDIR POR WHATSAPP" abre el WhatsApp Business del estudio con el pedido ya escrito. */
import { products, shop } from "../data/products.js";
import { cartItems, cartCount, setQty, addToCart } from "../utils/cart.js";
import { img, href } from "../utils/media.js";
import { t, localize } from "../utils/i18n.js";

const bag = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 10h20l-1.6 17H7.6z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M11.5 13V8.5a4.5 4.5 0 0 1 9 0V13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;

const money = (n) => n == null ? "" :
  new Intl.NumberFormat(shop.locale, { style: "currency", currency: shop.currency, maximumFractionDigits: 0 }).format(n) + " " + shop.currency;

export function initCart() {
  const header = document.querySelector(".header__right");
  header.insertAdjacentHTML("afterbegin", `
    <button class="cartbtn" aria-label="${t("Cart")}">${bag}<span class="cartbtn__n" hidden></span></button>`);
  document.body.insertAdjacentHTML("beforeend", `
    <div class="cart" aria-hidden="true">
      <div class="cart__shade"></div>
      <aside class="cart__panel" role="dialog" aria-label="${t("Cart")}">
        <div class="cart__head">
          <h2 class="cart__title">${t("CART")}</h2>
          <button class="cart__close" aria-label="${t("Close")}"><span></span><span></span></button>
        </div>
        <div class="cart__list"></div>
        <div class="cart__foot"></div>
      </aside>
    </div>`);

  const btn = document.querySelector(".cartbtn");
  const cart = document.querySelector(".cart");
  const open = (on) => {
    cart.classList.toggle("open", on);
    cart.setAttribute("aria-hidden", !on);
    document.documentElement.style.overflow = on ? "hidden" : "";
  };
  btn.addEventListener("click", () => open(true));
  cart.querySelector(".cart__close").addEventListener("click", () => open(false));
  cart.querySelector(".cart__shade").addEventListener("click", () => open(false));
  document.addEventListener("keydown", e => e.key === "Escape" && open(false));

  // + / − / quitar
  cart.addEventListener("click", (e) => {
    const b = e.target.closest("[data-qty]");
    if (!b) return;
    const it = cartItems().find(i => i.slug === b.dataset.slug);
    if (it) setQty(it.slug, b.dataset.qty === "remove" ? 0 : it.qty + Number(b.dataset.qty));
  });

  // Botones "AGREGAR AL CARRITO" de las páginas de producto
  document.querySelectorAll("[data-add]").forEach(a => a.addEventListener("click", (e) => {
    e.preventDefault();
    addToCart(a.dataset.add);
    a.textContent = t("ADDED ✓");
    setTimeout(() => (a.textContent = t("ADD TO CART")), 1600);
    btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
  }));

  const draw = () => {
    const n = cartCount();
    const badge = btn.querySelector(".cartbtn__n");
    badge.hidden = !n; badge.textContent = n;

    const lines = cartItems().map(i => ({ ...i, p: localize(products.find(p => p.slug === i.slug)) })).filter(l => l.p);
    cart.querySelector(".cart__list").innerHTML = lines.length ? lines.map(({ slug, qty, p }) => `
      <div class="cline">
        <a class="cline__img" href="${href("shop/" + slug + "/")}">${p.thumb ? `<img src="${img(p.thumb, 400)}" alt="">` : `<div class="placeholder"></div>`}</a>
        <div class="cline__body">
          <a class="cline__name" href="${href("shop/" + slug + "/")}">${p.title}</a>
          <p class="cline__price">${p.amount != null ? money(p.amount * qty) : t("Price to be confirmed")}</p>
          <div class="cline__qty">
            <button data-qty="-1" data-slug="${slug}" aria-label="−">−</button><span>${qty}</span><button data-qty="1" data-slug="${slug}" aria-label="+">+</button>
            <button class="cline__rm" data-qty="remove" data-slug="${slug}">${t("Remove")}</button>
          </div>
        </div>
      </div>`).join("") : `<p class="cart__empty">${t("Your cart is empty")}</p>`;

    const priced = lines.every(l => l.p.amount != null);
    const total = lines.reduce((s, l) => s + (l.p.amount || 0) * l.qty, 0);
    cart.querySelector(".cart__foot").innerHTML = lines.length ? `
      ${priced ? `<p class="cart__total"><span>${t("Total")}</span><span>${money(total)}</span></p>` : ""}
      <a class="cart__order" href="${whatsappLink(lines, priced ? total : null)}" target="_blank" rel="noopener">${t("ORDER ON WHATSAPP")}</a>
      <p class="cart__note">${t("We will confirm availability, shipping and payment by WhatsApp.")}</p>` : "";
  };
  document.addEventListener("cart:change", draw);
  addEventListener("storage", draw);    // si el carrito cambia en otra pestaña
  draw();
}

/* Mensaje de WhatsApp con el pedido ya escrito */
function whatsappLink(lines, total) {
  const text = [
    t("Hello EZE ESTUDIO, I would like to place this order:"),
    "",
    ...lines.map(l => `• ${l.qty} × ${l.p.title}${l.p.amount != null ? ` — ${money(l.p.amount * l.qty)}` : ""}`),
    ...(total != null ? ["", `${t("Total")}: ${money(total)}`] : []),
  ].join("\n");
  return `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(text)}`;
}
