/* Franja de texto en movimiento */
import { href } from "../utils/media.js";

export function renderTicker({ text, href: link }, repeat = 8) {
  const spans = Array(repeat).fill(`<span>${text}</span>`).join("");
  return `
    <a class="ticker" href="${href(link)}" aria-label="${text}">
      <div class="ticker__track">${spans}</div>
    </a>`;
}
