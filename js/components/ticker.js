/* Franja de texto en movimiento */

export function renderTicker({ text, href }, repeat = 8) {
  const spans = Array(repeat).fill(`<span>${text}</span>`).join("");
  return `
    <a class="ticker" href="${href}" aria-label="${text}">
      <div class="ticker__track">${spans}</div>
    </a>`;
}
