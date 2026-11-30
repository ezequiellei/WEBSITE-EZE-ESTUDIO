import json, os, sys
from playwright.sync_api import sync_playwright
BASE = os.environ.get("BASE", "http://localhost:8000/")
REF = os.environ.get("REF")  # si se define, también captura el original
VIEWS = [
  ("p320", 320, 568, True), ("p375", 375, 667, True), ("p390", 390, 844, True), ("p430", 430, 932, True),
  ("t768", 768, 1024, True), ("t1024l", 1024, 768, True), ("t1180l", 1180, 820, True),
  ("d1280", 1280, 720, False), ("d1440", 1440, 900, False), ("d1920", 1920, 1080, False), ("d2560", 2560, 1440, False),
  ("p844l", 844, 390, True),
]
PAGES = os.environ.get("PAGES", ",work/,about/,contact/,shop/,helsinkimuseum/,projectoalmenara/,shop/garra-pata-stool/").split(",")
os.makedirs("out", exist_ok=True)
JS = r"""() => {
  const vw = document.documentElement.clientWidth, out = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect(); if (!r.width) continue;
    const cs = getComputedStyle(el); if (cs.position === 'fixed') continue;
    if (r.right > vw + 1 || r.left < -1) {
      let p = el.parentElement, clipped = false;
      while (p && p !== document.body) { const o = getComputedStyle(p).overflowX; if (o === 'hidden' || o === 'clip') { clipped = true; break; } p = p.parentElement; }
      if (!clipped) out.push((el.className && el.className.baseVal === undefined ? el.tagName + '.' + el.className : el.tagName) + ' ' + Math.round(r.left) + '→' + Math.round(r.right));
    }
  }
  const small = [];
  for (const el of document.querySelectorAll('p,a,button,h1,h2,h3,span,li')) {
    if (!el.childNodes.length || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize); const r = el.getBoundingClientRect();
    if (r.width && fs < 10) small.push(el.tagName + ' ' + fs.toFixed(1) + ' ' + el.textContent.trim().slice(0, 30));
  }
  return { vw, sw: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight, overflow: out.slice(0, 25), small: small.slice(0, 15) };
}"""
report = {}
with sync_playwright() as p:
  b = p.chromium.launch()
  for name, w, h, touch in VIEWS:
    ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1, is_mobile=touch and w < 1100, has_touch=touch)
    for path in PAGES:
      pg = ctx.new_page()
      slug = (path.strip("/").replace("/", "_") or "home")
      try:
        pg.goto(BASE + path, wait_until="load", timeout=60000)
        pg.wait_for_timeout(1500 if path else 7000)
        pg.screenshot(path=f"out/{name}-{slug}-top.png")
        H = pg.evaluate("document.documentElement.scrollHeight")
        y = 0
        while y < H:
          pg.evaluate(f"window.scrollTo(0,{y})"); pg.wait_for_timeout(250); y += h // 2
          H = pg.evaluate("document.documentElement.scrollHeight")
        pg.wait_for_timeout(4000)
        pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(500)
        report[f"{name}-{slug}"] = pg.evaluate(JS)
        pg.screenshot(path=f"out/{name}-{slug}-full.png", full_page=True)
      except Exception as e:
        report[f"{name}-{slug}"] = {"error": str(e)}
      pg.close()
    # menú abierto
    pg = ctx.new_page(); pg.goto(BASE + "work/", wait_until="load"); pg.wait_for_timeout(1000)
    try:
      pg.click(".burger"); pg.wait_for_timeout(900); pg.screenshot(path=f"out/{name}-menu.png")
    except Exception as e: report[f"{name}-menu"] = {"error": str(e)}
    pg.close(); ctx.close()
  b.close()
json.dump(report, open("out/report.json", "w"), indent=1, ensure_ascii=False)
