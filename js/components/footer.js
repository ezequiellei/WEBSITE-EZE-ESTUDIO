/* Footer: copyright, navegación y redes */

const icons = {
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.3 21 14.7V21h-4v-5.6c0-1.33-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95V21H9z"/></svg>`,
};

export function renderFooter(root, site) {
  root.innerHTML = `
    <footer class="footer">
      <p>${site.copyright}</p>
      <nav aria-label="Footer">
        ${site.nav.map(n => `<a href="${n.href}">${n.label}</a>`).join("")}
      </nav>
      <div class="social">
        <a href="${site.social.instagram}" aria-label="Instagram">${icons.instagram}</a>
        <a href="${site.social.linkedin}" aria-label="LinkedIn">${icons.linkedin}</a>
      </div>
    </footer>`;
}
