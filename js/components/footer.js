/* Footer: copyright y redes (íconos originales del sitio, 39 × 39 px) */
import { img } from "../utils/media.js";

const ICONS = {
  instagram: "11062b_ca1d837ce7194421b781ee7384061a8e~mv2.png",
  linkedin: "11062b_72c275822d4344358ee379f14e7e115f~mv2.png",
};

export function renderFooter(root, site) {
  root.innerHTML = `
    <footer class="footer">
      <p>${site.copyright}</p>
      <div class="social">
        <a href="${site.social.instagram}" aria-label="Instagram"><img src="${img(ICONS.instagram, 78)}" alt=""></a>
        <a href="${site.social.linkedin}" aria-label="LinkedIn"><img src="${img(ICONS.linkedin, 78)}" alt=""></a>
      </div>
    </footer>`;
}
