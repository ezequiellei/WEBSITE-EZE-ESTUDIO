/* Footer: copyright y redes */
import { instagram, linkedin } from "./icons.js";

export function renderFooter(root, site) {
  root.innerHTML = `
    <footer class="footer">
      <p>${site.copyright}</p>
      <div class="social">
        <a href="${site.social.instagram}" aria-label="Instagram">${instagram}</a>
        <a href="${site.social.linkedin}" aria-label="LinkedIn">${linkedin}</a>
      </div>
    </footer>`;
}
