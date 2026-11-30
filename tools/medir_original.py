"""Mide el sitio original (ezeestudio.co) en celular y iPad: textos, imágenes y capturas."""
import json, os
from playwright.sync_api import sync_playwright

PAGES = ["", "work", "about", "contact", "shop", "projectoalmenara", "apartamentoje",
         "apartamentolv", "helsinkimuseum", "womenshouse"]
SIZES = {"mobile": ("iPhone 13", None), "tablet": (None, (820, 1180))}

JS = r"""() => {
  const vis = e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0; };
  const R = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e);
    return { x: Math.round(r.left), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height),
             fs: s.fontSize, fw: s.fontWeight, lh: s.lineHeight, ls: s.letterSpacing, ff: s.fontFamily.split(',')[0],
             color: s.color, align: s.textAlign, tt: s.textTransform }; };
  const leaf = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,a,button,li,span,label')]
    .filter(e => vis(e) && e.innerText && e.innerText.trim() && ![...e.children].some(c => c.innerText && c.innerText.trim()));
  const texts = leaf.map(e => ({ tag: e.tagName, text: e.innerText.trim().slice(0, 80), ...R(e) }));
  const imgs = [...document.querySelectorAll('img, video')].filter(vis).map(i => ({
    id: ((i.currentSrc || i.src || '').match(/media\/([\w~.-]+)/) || [])[1] || '', ...R(i) }))
    .filter(i => i.x > -200 && i.x < innerWidth + 200);
  const btns = [...document.querySelectorAll('button, [role=button]')].filter(vis).map(b => ({
    label: b.getAttribute('aria-label') || b.innerText.trim().slice(0, 20), ...R(b) }));
  return { w: innerWidth, h: document.documentElement.scrollHeight, texts, imgs, btns };
}"""

os.makedirs("out", exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, (device, size) in SIZES.items():
        ctx = b.new_context(**p.devices[device]) if device else b.new_context(viewport={"width": size[0], "height": size[1]})
        pg = ctx.new_page()
        result = {}
        for path in PAGES:
            try:
                pg.goto(f"https://www.ezeestudio.co/{path}", wait_until="load", timeout=90000)
            except Exception as e:
                print("aviso", path, e)
            pg.wait_for_timeout(3500)
            H = pg.evaluate("document.documentElement.scrollHeight")
            for y in range(0, H + 800, 400):                      # baja de a poco: carga fotos y animaciones
                pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(250)
            pg.wait_for_timeout(1500)
            pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(800)
            result[path or "home"] = pg.evaluate(JS)
            pg.screenshot(path=f"out/{name}-{path or 'home'}.png", full_page=True)
        json.dump(result, open(f"out/{name}.json", "w"), ensure_ascii=False, indent=1)
        ctx.close()
    b.close()
print("listo")
