// zasoby.js — oryginalne rysunki z PDF-a. Wersja z dysku; build podmienia ADRES na dane wklejone do pliku.
export const ADRES = globalThis.__GRAFIKA__ ?? null;
export const ATLAS = globalThis.__ATLAS__ ?? {};
const pamiec = new Map();
export const adres = (n) => (ADRES ? ADRES[n] : `src/grafika/${n}.webp`);
export function obraz(n) {
  if (!pamiec.has(n)) pamiec.set(n, new Promise((ok, zle) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => zle(new Error("brak rysunku " + n)); i.src = adres(n); }));
  return pamiec.get(n);
}
export function img(n, klasa = "", alt = "") { const i = new Image(); i.src = adres(n); i.alt = alt; i.className = klasa; i.draggable = false; const a = ATLAS[n]; if (a) { i.width = a.w; i.height = a.h; } return i; }
