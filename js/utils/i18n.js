/* ==========================================================
   IDIOMAS
   El idioma elegido se guarda en el navegador y se aplica a todas las páginas.
   Los textos se traducen con js/data/translations.js; lo que no esté ahí
   se muestra en inglés.
   ========================================================== */
import { translations } from "../data/translations.js";

export const LANGS = ["en", "es", "fr", "pt"];

export function getLang() {
  try {
    const l = localStorage.getItem("eze-lang");
    if (LANGS.includes(l)) return l;
  } catch (e) { /* sin almacenamiento: inglés */ }
  return "en";
}

export function setLang(lang) {
  try { localStorage.setItem("eze-lang", lang); } catch (e) {}
  location.reload();
}

/** Traduce un texto al idioma actual. */
export function t(text) {
  const lang = getLang();
  if (lang === "en" || typeof text !== "string") return text;
  return translations[lang]?.[text] ?? text;
}

/* Campos que nunca se traducen (rutas, ids, medidas, nombres de archivo) */
const SKIP = new Set(["src", "img", "thumb", "mobileThumb", "href", "slug", "ratio", "category", "id", "shape",
  "logo", "logoCrop", "wordmark", "portrait", "cv", "align", "valign", "slider",
  "instagram", "linkedin", "short", "long", "type", "speed", "price", "name"]);

/** Devuelve una copia del objeto con todos sus textos traducidos. */
export function localize(obj, key = "") {
  if (getLang() === "en") return obj;
  if (typeof obj === "string") return SKIP.has(key) ? obj : t(obj);
  if (Array.isArray(obj)) return obj.map(x => localize(x, key));
  if (obj && typeof obj === "object") {
    const out = {};
    for (const [k, v] of Object.entries(obj)) out[k] = SKIP.has(k) ? v : localize(v, k);
    return out;
  }
  return obj;
}
