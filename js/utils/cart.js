/* Carrito del Shop: se guarda en el navegador de cada visitante (localStorage),
   así sigue ahí aunque cambie de página o vuelva otro día.
   Cada producto: { slug, qty } */
const KEY = "eze-cart";

const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const write = (items) => {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
  document.dispatchEvent(new CustomEvent("cart:change"));
};

export const cartItems = read;
export const cartCount = () => read().reduce((n, i) => n + i.qty, 0);

export function addToCart(slug, qty = 1) {
  const items = read();
  const it = items.find(i => i.slug === slug);
  it ? (it.qty += qty) : items.push({ slug, qty });
  write(items);
}
export function setQty(slug, qty) {
  write(read().map(i => i.slug === slug ? { ...i, qty } : i).filter(i => i.qty > 0));
}
export const clearCart = () => write([]);
