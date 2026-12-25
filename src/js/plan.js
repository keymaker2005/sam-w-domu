// plan.js — żywy plan domu. Współrzędne = piksele strony 5 PDF-a (2480 px szerokości).
import * as K from "./kredka.js";
import { POKOJE, WEJSCIA, SCHODY, pietro, zalana } from "./silnik.js";
import { POKOJE_T, NAZWY_PIETER, PULAPKI } from "./tresc.js";
import { R_PULAPKI, zielona } from "./rysunki.js";
import { napis, szerNapisu } from "./litery.js";
import { img, obraz, ATLAS } from "./zasoby.js";

// Kondygnacje od góry domu. vb = [x, y, szer, wys] wycinka strony; podpis = miejsce na nazwę piętra.
export const UKLAD = [
  { id: "poddasze", vb: [30, 2478, 1710, 574], g: "planPoddasze", podpis: [205, 2850] },
  { id: "pietro", vb: [30, 1872, 1710, 500], g: "planPietro", podpis: [400, 2292] },
  { id: "parter", vb: [30, 822, 1710, 978], g: "planParter", podpis: [640, 965] },
  { id: "piwnica", vb: [30, 82, 1710, 640], g: "planPiwnica", podpis: [385, 470] },
];
export const WYSOKOSC = UKLAD.reduce((s, u) => s + u.vb[3], 0); // suma kondygnacji, przy szerokości 1710
// Droga ucieczki ze strony 5: okno stryszku, lina i domek na drzewie (oryginalny rysunek autora, pomniejszony, bo obok domu brak miejsca).
const DOMEK = [1596, 2484, 138], LINA = ["k 7 M1592 2686 C1500 2664 1478 2590 1534 2566 Q1562 2556 1600 2562", "k 7 M1580 2544 L1602 2562 L1582 2580"], LINA_NAPIS = { x: 1400, y: 2604, h: 42, kolor: "k", g: 7 };

// r: prostokąt pokoju, nr: środek numeru, c/s: ikona pułapki i jej rozmiar, e/w: napis i jego szerokość, b: bandyci, k: kryjówka
export const GEO = {
  piw1: { r: [820, 372, 1058, 668], nr: [935, 603], c: [1000, 448], s: 104, e: [945, 532], w: 205, b: [950, 505], k: [1012, 608] },
  piw2: { r: [1064, 372, 1378, 668], nr: [1130, 432], c: [1262, 448], s: 126, e: [1220, 556], w: 285, b: [1220, 500], k: [1330, 602] },
  piw3: { r: [1384, 372, 1656, 668], nr: [1438, 572], c: [1470, 446], s: 126, e: [1520, 642], n: [1508, 641, 260], w: 250, b: [1505, 510], k: [1545, 562] },
  par1: { r: [1300, 958, 1654, 1202], nr: [1582, 1029], c: [1412, 1046], s: 146, e: [1475, 1160], w: 320, b: [1478, 1080], k: [1360, 1136] },
  par2: { r: [160, 1220, 432, 1498], nr: [223, 1285], c: [338, 1306], s: 140, e: [306, 1428], w: 212, b: [300, 1366], k: [382, 1436] },
  par3: { r: [438, 1220, 802, 1498], nr: [732, 1290], c: [566, 1308], s: 150, e: [612, 1432], w: 330, b: [618, 1366], k: [498, 1434] },
  par4: { r: [810, 1210, 1288, 1482], nr: [1210, 1280], c: [1064, 1290], s: 140, e: [1040, 1410], w: 420, b: [1046, 1352], k: [1222, 1420] },
  par5: { r: [1294, 1210, 1654, 1484], nr: [1582, 1272], c: [1420, 1296], s: 150, e: [1470, 1420], w: 330, b: [1470, 1352], k: [1352, 1420] },
  par6: { r: [798, 1492, 1298, 1640], nr: [1233, 1548], c: [860, 1562], s: 112, t: [1062, 1592, 24, 32], e: [1062, 1548], n: [1010, 1566, 240], w: 236, b: [1046, 1560], k: [1160, 1566] },
  pie1: { r: [130, 1910, 428, 2204], nr: [360, 1964], c: [238, 2006], s: 146, e: [280, 2134], w: 270, b: [282, 2064], k: [188, 2136] },
  pie2: { r: [434, 1910, 798, 2016], nr: [744, 1962], c: [482, 1962], s: 86, t: [614, 1976, 20, 24], e: [614, 1946], n: [566, 1962, 220], nk: [618, 1962], w: 156, b: [612, 1962], k: [686, 1962] },
  pie3: { r: [434, 2108, 798, 2204], nr: [746, 2156], c: [482, 2156], s: 82, t: [614, 2168, 20, 22], e: [614, 2138], n: [560, 2156, 220], nk: [616, 2156], w: 156, b: [612, 2152], k: [686, 2154] },
  pie4: { r: [804, 1906, 1278, 2196], nr: [1195, 1969], c: [1064, 1992], s: 140, e: [1040, 2116], w: 420, b: [1046, 2054], k: [1216, 2128] },
  pie5: { r: [1284, 1910, 1644, 2208], nr: [1557, 1989], c: [1406, 2008], s: 150, e: [1462, 2140], n: [1462, 2126, 270], w: 330, b: [1464, 2066], k: [1586, 2140] },
  pie6: { r: [808, 2200, 1284, 2346], nr: [1214, 2266], c: [868, 2272], s: 112, t: [1062, 2300, 24, 32], e: [1062, 2256], n: [1000, 2272, 340], nk: [1066, 2272], w: 226, b: [1046, 2268], k: [1140, 2274] },
  pod1: { r: [430, 2700, 798, 2994], nr: [737, 2773], c: [566, 2790], s: 150, e: [614, 2922], w: 330, b: [616, 2850], k: [494, 2922] },
  pod2: { r: [808, 2688, 1284, 2994], nr: [1218, 2765], c: [1074, 2780], s: 140, e: [1044, 2904], w: 420, b: [1046, 2846], k: [1222, 2920] },
  pod3: { r: [1290, 2700, 1644, 2994], nr: [1575, 2775], c: [1406, 2790], s: 150, e: [1424, 2926], w: 240, b: [1456, 2850], k: [1344, 2920] },
};
// Punkty przejścia między pokojami (drzwi), w kolejności z pierwszego do drugiego.
const DRZWI = {
  "piw1-piw2": [[1060, 520]], "piw2-piw3": [[1380, 520]], "par2-par3": [[433, 1360]], "par3-par4": [[803, 1418]], "par4-par5": [[1290, 1406]], "par1-par5": [[1468, 1205]], "par4-par6": [[1042, 1484]],
  "pie1-pie4": [[427, 2062], [620, 2064], [800, 2062]], "pie2-pie4": [[622, 2012], [640, 2062], [800, 2062]], "pie3-pie4": [[618, 2108], [640, 2064], [800, 2062]], "pie4-pie6": [[1070, 2196]], "pie4-pie5": [[1280, 2125]],
  "pod1-pod2": [[803, 2914]], "pod2-pod3": [[1290, 2908]],
};
const STOPNIE = { piwnica: [884, 452], parter: [886, 1296], pietro: [886, 2008], poddasze: [886, 2786] };
const PROG = { A: [[1548, 110], [1548, 372]], B: [[1376, 838], [1376, 962]], C: [[515, 1112], [515, 1226]], D: [[50, 1436], [170, 1436]], E: [[1050, 1784], [1050, 1640]], F: [[1590, 1592], [1590, 1482]] };

const DESKI = { A: [1548, 166], B: [1376, 888], C: [515, 1164], D: [108, 1440], E: [1050, 1722], F: [1590, 1546] };

const przejscie = (a, b) => DRZWI[`${a}-${b}`] ?? [...(DRZWI[`${b}-${a}`] ?? [])].reverse();

// Odcinki do przejścia: [{ p: piętro, pts: [[x,y],…] }]; zmiana piętra dzieli drogę na dwa odcinki.
export function odcinki(z, drogaPokoi) {
  const out = []; let akt = { p: pietro(z), pts: [GEO[z].b] }; let od = z;
  for (const t of drogaPokoi) {
    if (pietro(t) !== pietro(od)) { akt.pts.push(STOPNIE[pietro(od)]); out.push(akt); akt = { p: pietro(t), pts: [STOPNIE[pietro(t)], GEO[t].b] }; }
    else akt.pts.push(...przejscie(od, t), GEO[t].b);
    od = t;
  }
  out.push(akt); return out;
}
export const odcinkiWejscia = (l) => [{ p: pietro(WEJSCIA[l]), pts: [...PROG[l], GEO[WEJSCIA[l]].b] }];

// Punkty śladów wzdłuż łamanej: co KROK px, raz lewa, raz prawa stopa.
const KROK = 44;
export function slady(pts, od = 0) {
  const out = []; let reszta = KROK * 0.6, lewa = od % 2 === 0;
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = Math.hypot(x1 - x0, y1 - y0); if (!d) continue; const ux = (x1 - x0) / d, uy = (y1 - y0) / d; let s = reszta; while (s < d) { const b = lewa ? 13 : -13; out.push({ x: x0 + ux * s - uy * b, y: y0 + uy * s + ux * b, kat: Math.atan2(uy, ux), nr: out.length + od }); lewa = !lewa; s += KROK; } reszta = s - d; }
  return out;
}

export function planDomu({ onPokoj = () => {}, onWejscie = () => {}, onInfo = () => {} } = {}) {
  const el = document.createElement("div"); el.className = "plan"; const P = {}; let stan = null, wybor = null, wyborWejsc = null, szer = 0, gen = 0;
  for (const u of UKLAD) {
    const [vx, vy, vw, vh] = u.vb, b = document.createElement("section"); b.className = "pietro pietro-" + u.id; b.style.aspectRatio = `${vw} / ${vh}`; b.setAttribute("aria-label", NAZWY_PIETER[u.id]);
    const poz = (e, x, y, w, h) => { e.style.left = ((x - vx) / vw) * 100 + "%"; e.style.top = ((y - vy) / vh) * 100 + "%"; if (w) e.style.width = (w / vw) * 100 + "%"; if (h) e.style.height = (h / vh) * 100 + "%"; return e; };
    const grafika = (n, klasa) => { const a = ATLAS[n]; return poz(img(n, klasa), a.x, a.y, a.pw, a.ph); };
    b.append(grafika(u.g, "mury")); if (u.id === "poddasze") { const a = ATLAS.domekNaDrzewie, [x, y, w] = DOMEK; b.append(poz(img("domekNaDrzewie", "ozdoba"), x, y, w, (w * a.ph) / a.pw)); }
    const t = document.createElement("h3"); t.textContent = NAZWY_PIETER[u.id]; b.append(poz(t, ...u.podpis));
    const spod = document.createElement("canvas"); spod.className = "warstwa"; const wierzch = document.createElement("canvas"); wierzch.className = "warstwa"; b.append(spod);
    const o = (P[u.id] = { b, vb: u.vb, spod, wierzch, poz, pokoje: {}, wejscia: {} });
    for (const id of Object.keys(POKOJE).filter((id) => pietro(id) === u.id)) {
      const g = GEO[id], a = ATLAS["nr" + POKOJE[id].nr], k = document.createElement("button"); k.type = "button"; k.className = "pokoj"; k.dataset.id = id; k.setAttribute("aria-label", `${POKOJE_T[id].n} (${NAZWY_PIETER[u.id]})`); poz(k, g.r[0], g.r[1], g.r[2] - g.r[0], g.r[3] - g.r[1]); k.addEventListener("click", () => (wybor?.includes(id) ? onPokoj(id) : onInfo(k.getAttribute("aria-label")))); b.append(k);
      const nz = document.createElement("span"); nz.className = "nazwa"; nz.textContent = POKOJE[id].schody ? "" : POKOJE_T[id].n; const [nx, ny, nw] = g.n ?? [...g.e, g.w]; poz(nz, nx, ny); nz.style.maxWidth = (nw / vw) * 100 + "%"; b.append(nz);
      const nr = poz(img("nr" + POKOJE[id].nr, "numer"), g.nr[0] - a.pw * 0.44, g.nr[1] - a.ph * 0.44, a.pw * 0.88); b.append(nr); o.pokoje[id] = { k, nz, nr };
    }
    for (const [l, id] of Object.entries(WEJSCIA)) if (pietro(id) === u.id) { const a = ATLAS["wejscie" + l], k = document.createElement("button"); k.type = "button"; k.className = "wejscie"; k.dataset.l = l; k.setAttribute("aria-label", `Wejście ${l}`); poz(k, a.x - 12, a.y - 12, a.pw + 24, a.ph + 24); const g = img("wejscie" + l, "", ""); k.append(g); k.addEventListener("click", () => { if (wyborWejsc?.includes(l)) onWejscie(l); }); b.append(k); o.wejscia[l] = k; }
    b.append(wierzch); el.append(b);
  }
  const ciemno = document.createElement("div"); ciemno.className = "ciemnosc"; el.append(ciemno);
  const kryj = img("dzieckoZ", "pionek kryjowka", "Twoja kryjówka"); const band = document.createElement("span"); band.className = "pionek bandyci"; band.setAttribute("role", "img"); band.setAttribute("aria-label", "Bandyci"); band.append(img("bandyta1"), img("bandyta2")); const wab = img("wykrzykniki", "pionek przyneta", "Przynęta");
  let gdzieBandyci = null;

  const dpr = () => Math.min(2.5, K.DPR());
  function rozmiar() { const w = Math.round(el.clientWidth); if (!w || w === szer) return !!w; szer = w; for (const o of Object.values(P)) { const h = (w * o.vb[3]) / o.vb[2]; for (const c of [o.spod, o.wierzch]) { c.width = Math.round(w * dpr()); c.height = Math.round(h * dpr()); } } return true; }
  const skala = () => szer / 1710;
  const wSkali = (o, opis, ziarno, gr = 1) => K.kreski(opis, { skala: skala(), x: -o.vb[0] * skala(), y: -o.vb[1] * skala(), ziarno, grubosc: gr, drzenie: 2.4 });

  function kreskiPulapki(id, t) {
    const g = GEO[id], op = t.wlasnyRys ?? R_PULAPKI[t.rodzaj] ?? R_PULAPKI.wlasna, kol = t.szybka ? "z" : "n", s = g.s / 100, [cx, cy] = g.c;
    const ikona = (t.szybka ? zielona(op) : op).map((l) => l.replace(/^(\w#?) ([\d.]+)/, (_, c, gr) => `${c} ${Math.max(4.4, gr * s * 1.15).toFixed(1)}`).replace(/([MLHVQCOZ])([^A-Z]*)/g, (_, c, reszta) => { const v = reszta.trim().split(/[\s,]+/).filter(Boolean).map(Number); return c + v.map((n, i) => (c === "H" ? cx + (n - 50) * s : c === "V" ? cy + (n - 50) * s : c === "O" ? (i % 4 === 0 ? cx + (n - 50) * s : i % 4 === 1 ? cy + (n - 50) * s : n * s) : i % 2 ? cy + (n - 50) * s : cx + (n - 50) * s).toFixed(1)).join(" "); }));
    // "kolor# grubość kąt odstęp": odstęp też w skali
    const popr = ikona.map((l) => l.replace(/^(\w#) ([\d.]+) (-?[\d.]+) ([\d.]+)/, (_, c, gr, k, od) => `${c} ${gr} ${k} ${(od * s).toFixed(1)}`));
    const opisE = etykieta(t.etykieta, g, kol);
    const ptaszki = Array.from({ length: t.sila }, (_, i) => { const [tx, y, od, wy] = g.t ?? [cx + g.s * 0.6, cy - g.s * 0.36, 24, 46], x = tx + (g.t ? (i - (t.sila - 1) / 2) * od : i * od); return `${kol} ${wy > 40 ? 9 : 8} M${x} ${y} L${x - 5} ${y + wy}`; });
    return [...popr, ...opisE, ...ptaszki];
  }

  // Napis pod pułapką. Gdy w jednej linii byłby za drobny, dzieli się na dwie.
  function etykieta(txt, g, kolor) {
    const h = g.t ? Math.min(44, g.s * 0.42) : 44, W = g.w * 0.93, wys = (l) => Math.min(h, (W * 14) / Math.max(1, ...l.map(szerNapisu))), sl = txt.trim().split(/\s+/), pol = sl.slice(1).map((_, i) => [sl.slice(0, i + 1).join(" "), sl.slice(i + 1).join(" ")]).sort((a, b) => wys(b) - wys(a))[0];
    if (!pol || wys([txt]) > h * 0.62) return napis(txt, { x: g.e[0], y: g.e[1], h, maxW: W, kolor, g: 7 });
    const w = Math.min(wys(pol), h * 0.78), y = g.e[1] - (g.t ? 0 : 8); return pol.flatMap((l, i) => napis(l, { x: g.e[0], y: y + (i ? 0.62 : -0.62) * w, h: w, maxW: W, kolor, g: 6 }));
  }

  function naPlotnie(c) { const x = c.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); return x; }
  function rysujSlady(o, lista) { const x = naPlotnie(o.wierzch), s = skala() * dpr(); return Promise.all([1, 2, 3].map((n) => obraz("slad" + n))).then((im) => { for (const q of lista) { const i = im[q.nr % 3]; x.save(); x.translate((q.x - o.vb[0]) * s, (q.y - o.vb[1]) * s); x.rotate(q.kat); const w = 34 * s, h = (w * i.naturalHeight) / i.naturalWidth; x.globalAlpha = 0.9; x.drawImage(i, -w / 2, -h / 2, w, h); x.restore(); } }); }

  // Rysuje cały stan od razu (po wczytaniu, zmianie rozmiaru, zmianie fazy).
  async function odswiez(s = stan) {
    stan = s; if (!stan || !rozmiar()) return; const ta = ++gen; const D = dpr();
    for (const o of Object.values(P)) for (const c of [o.spod, o.wierzch]) naPlotnie(c).clearRect(0, 0, c.width, c.height);
    K.naloz(naPlotnie(P.poddasze.spod), wSkali(P.poddasze, [...LINA, ...napis("LINA", LINA_NAPIS)], 7), { dpr: D });
    if (zalana(s)) zalej(1);
    for (const id of s.odwiedzone) znaczCzerwonym(id, 1);
    if (s.bandyci.typ === "brudni") for (const id of s.odwiedzone) balagan(id);
    for (const [id, t] of Object.entries(s.pulapki)) { const o = P[pietro(id)]; K.naloz(naPlotnie(o.spod), wSkali(o, kreskiPulapki(id, t), K.hasz(id) % 97), { dpr: D }); if (t.stan !== "czeka") znakPoPulapce(id, t.stan, 1); }
    for (const l of s.barykady) deski(l, 1);
    odznacz();
    if (s.wejscie) { let nr = 0; const wszystkie = [...odcinkiWejscia(s.wejscie)]; const tr = s.trasa; for (let i = 1; i < tr.length; i++) if (tr[i] !== tr[i - 1]) wszystkie.push(...odcinki(tr[i - 1], [tr[i]])); for (const q of wszystkie) { if (ta !== gen) return; const l = slady(q.pts, nr); nr += l.length; await rysujSlady(P[q.p], l); } }
    if (ta !== gen) return;
    ustawPionki();
  }
  function ustawPionki() {
    const s = stan; if (s.kryjowka) { const o = P[pietro(s.kryjowka)], g = GEO[s.kryjowka]; o.poz(kryj, ...(s.pulapki[s.kryjowka] ? g.k : [g.c[0], g.c[1] + (g.t ? 0 : 6)])); o.b.append(kryj); } else kryj.remove();
    if (s.gdzie) postawBandytow(pietro(s.gdzie), GEO[s.gdzie].b); else { band.remove(); gdzieBandyci = null; }
    pokazPrzynete(s.przynetaGdzie);
    el.classList.toggle("noc", s.faza === "bitwa" || s.faza === "final"); el.classList.toggle("ciemno", s.bandyci.typ === "elektryczni" && !!s.wejscie); band.classList.toggle("duchy", s.bandyci.typ === "niewidzialni" && !s.zignorowano); odznacz(); swiatlo();
  }
  function pokazPrzynete(id) { if (!id) return wab.remove(); const o = P[pietro(id)], g = GEO[id]; o.poz(wab, g.c[0], g.c[1]); o.b.append(wab); }
  function postawBandytow(p, [x, y]) { const o = P[p]; o.poz(band, x, y); if (band.parentNode !== o.b) o.b.append(band); gdzieBandyci = { p, x, y }; }
  function swiatlo() { if (!gdzieBandyci || !el.classList.contains("ciemno")) return; const o = P[gdzieBandyci.p], x = ((gdzieBandyci.x - o.vb[0]) / o.vb[2]) * o.b.clientWidth + o.b.offsetLeft, y = ((gdzieBandyci.y - o.vb[1]) / o.vb[3]) * o.b.clientHeight + o.b.offsetTop; ciemno.style.setProperty("--x", x + "px"); ciemno.style.setProperty("--y", y + "px"); }

  function animuj(o, warstwa, opis, ziarno, ms, gr) { const kr = wSkali(o, opis, ziarno, gr), c = o[warstwa], x = naPlotnie(c), D = dpr(); if (ms <= 0) { K.naloz(x, kr, { dpr: D }); return Promise.resolve(); } const tlo = document.createElement("canvas"); tlo.width = c.width; tlo.height = c.height; tlo.getContext("2d").drawImage(c, 0, 0); const dl = K.dlugosc(kr), t0 = performance.now(); return new Promise((ok) => { const f = (t) => { const p = Math.min(1, (t - t0) / ms); if (c.width === tlo.width) { x.clearRect(0, 0, c.width, c.height); x.drawImage(tlo, 0, 0); K.naloz(x, kr, { dpr: D, postep: p, dl }); } p < 1 && el.isConnected ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); }); }
  function znaczCzerwonym(id, natychmiast, ms = 420) { const [a, b, c, d] = GEO[id].r, o = P[pietro(id)], m = 16; const zPulapka = !!stan?.pulapki[id]; return animuj(o, "spod", [`c# ${zPulapka ? 6 : 7} ${-42 + (K.hasz(id) % 12)} ${zPulapka ? 66 : 40} M${a + m} ${b + m} L${c - m} ${b + m} L${c - m} ${d - m} L${a + m} ${d - m} Z`], K.hasz(id) % 91, natychmiast ? 0 : ms, 0.8); }
  function znakPoPulapce(id, co, natychmiast) {
    const [x, y] = GEO[id].c, r = GEO[id].s * 0.52, o = P[pietro(id)];
    if (co === "zadzialala") return obraz("wybuch").then((im) => { const c = naPlotnie(o.wierzch), s = skala() * dpr(), w = GEO[id].s * 0.72 * s; c.drawImage(im, (x + r * 0.5 - o.vb[0]) * s - w / 2, (y - r * 0.55 - o.vb[1]) * s - w / 2, w, w * 0.88); });
    const opis = co === "przepadla" ? [`c 10 M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`] : [`s 8 M${x - r} ${y} L${x - r * 0.4} ${y} M${x - r * 0.1} ${y} L${x + r * 0.4} ${y} M${x + r * 0.7} ${y} L${x + r} ${y}`];
    return animuj(o, "wierzch", opis, 5, natychmiast ? 0 : 320);
  }
  function balagan(id) { const [a, b, c, d] = GEO[id].r, r = K.losowosc(K.hasz(id)), o = P[pietro(id)], l = []; for (let i = 0; i < 7; i++) { const x = a + 30 + r() * (c - a - 60), y = b + 24 + r() * (d - b - 48); l.push(i % 2 ? `b 6 M${x} ${y} L${x + 18} ${y + 8} L${x + 4} ${y + 18}` : `s 6 O${x} ${y} 9 6`); } animuj(o, "spod", l, 3, 0); }
  function deski(l, natychmiast) { // dwie deski na krzyż w poprzek strzałki wejścia
    const a = ATLAS["wejscie" + l], o = P[pietro(WEJSCIA[l])], [x, y] = DESKI[l]; o.wejscia[l].classList.add("zabite"); const d = (x0, y0, x1, y1) => { const dl = Math.hypot(x1 - x0, y1 - y0), nx = (-(y1 - y0) / dl) * 13, ny = ((x1 - x0) / dl) * 13, k = "M" + [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]].map((q) => q.map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z"; return ["b# 9 " + ((Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI).toFixed(1) + " 8 " + k, "b 7 " + k]; };
    const gw = (gx, gy) => "k 10 M" + (x + gx) + " " + (y + gy) + " L" + (x + gx + 1) + " " + (y + gy); const opis = [...d(x - 78, y - 30, x + 78, y + 26), ...d(x - 76, y + 32, x + 78, y - 28), gw(-60, -23), gw(60, 20), gw(-58, 25), gw(60, -21)]; return animuj(o, "wierzch", opis, a.x, natychmiast ? 0 : 420); }
  function zalej(natychmiast) { const o = P.piwnica, l = []; for (let y = 410; y < 660; y += 44) { let d = `n 8 M822 ${y}`; for (let x = 822; x < 1650; x += 60) d += ` Q${x + 15} ${y - 18} ${x + 30} ${y} Q${x + 45} ${y + 18} ${x + 60} ${y}`; l.push(d); } o.wejscia.A.classList.add("zabite"); l.push("n 13 M1490 110 L1650 200 M1650 104 L1496 204"); return animuj(o, "spod", l, 9, natychmiast ? 0 : 900); }

  function odznacz() { for (const o of Object.values(P)) { for (const [id, q] of Object.entries(o.pokoje)) { q.k.classList.toggle("mozna", !!wybor?.includes(id)); q.k.tabIndex = wybor?.includes(id) ? 0 : -1; const t = stan?.pulapki[id]; q.nz.hidden = !!t; const g = GEO[id]; if (g.nk) o.poz(q.nz, ...(stan?.kryjowka === id ? g.nk : g.n)); q.k.setAttribute("aria-label", [POKOJE_T[id].n + " (" + NAZWY_PIETER[pietro(id)] + ")", t && t.nazwa + ", siła " + t.sila, stan?.odwiedzone.includes(id) && "sprawdzony", stan?.kryjowka === id && "twoja kryjówka"].filter(Boolean).join(", ")); } for (const [l, k] of Object.entries(o.wejscia)) { k.classList.toggle("mozna", !!wyborWejsc?.includes(l)); k.disabled = !wyborWejsc?.includes(l); k.classList.toggle("zabite", !!stan && (stan.barykady.includes(l) || (l === "A" && zalana(stan)))); } } el.classList.toggle("wybieranie", !!(wybor || wyborWejsc)); }

  async function idz(kawalki, { ms = 900, onKrok = () => {}, stop = null } = {}) {
    const dl = (pts) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0), suma = kawalki.reduce((s, k) => s + dl(k.pts), 0) || 1; let nr = Math.round(performance.now()) % 2; const czas = Math.min(ms * 2.2, Math.max(ms * 0.7, (suma / 620) * ms));
    for (const [i, k] of kawalki.entries()) {
      const o = P[k.p], sl = slady(k.pts, nr), d = dl(k.pts), t0 = performance.now(), cz = (czas * d) / suma; nr += sl.length; if (i) { band.classList.add("znika"); await czekajMs(stop?.aborted ? 0 : 140); postawBandytow(k.p, k.pts[0]); band.classList.remove("znika"); } pokazPietro(k.p); let j = 0; band.classList.add("idzie");
      await new Promise((ok) => { const f = (t) => { const p = stop?.aborted || !el.isConnected ? 1 : Math.min(1, (t - t0) / cz); let s = p * d, q = k.pts[k.pts.length - 1]; for (let m = 1; m < k.pts.length; m++) { const [x0, y0] = k.pts[m - 1], [x1, y1] = k.pts[m], l = Math.hypot(x1 - x0, y1 - y0); if (s <= l && l > 0) { q = [x0 + ((x1 - x0) * s) / l, y0 + ((y1 - y0) * s) / l]; break; } s -= l; } postawBandytow(k.p, q); swiatlo(); const ile = Math.floor(p * sl.length + 1e-6); if (ile > j) { rysujSlady(o, sl.slice(j, ile)); if (p < 1) onKrok(); j = ile; } p < 1 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); });
      band.classList.remove("idzie");
    }
  }
  const czekajMs = (ms) => new Promise((ok) => setTimeout(ok, ms));
  function pokazPietro(p, plynnie = true) { // przewija tylko, gdy trzeba; w niskim oknie celuje w pokój z bandytami
    const o = P[p], sc = el.closest(".przewijak"); if (!o || !sc || sc.scrollHeight <= sc.clientHeight + 4) return; const b = o.b, okno = sc.clientHeight, gora = b.offsetTop, dol = gora + b.clientHeight, st = sc.scrollTop; if (b.clientHeight <= okno && gora >= st && dol <= st + okno) return;
    let y = gora - (okno - b.clientHeight) / 2; if (b.clientHeight > okno && gdzieBandyci?.p === p) y = gora + ((gdzieBandyci.y - o.vb[1]) / o.vb[3]) * b.clientHeight - okno / 2; sc.scrollTo({ top: Math.max(0, y), behavior: plynnie ? "smooth" : "auto" }); }

  const ro = new ResizeObserver(() => { if (Math.round(el.clientWidth) !== szer) odswiez().then(() => gdzieBandyci && pokazPietro(gdzieBandyci.p, false)); }); ro.observe(el);
  return {
    el, odswiez, idz, pokazPietro, odznacz, ustawPionki, pokazPrzynete, zalej, balagan,
    wybierz: (idy, droga = false) => { wybor = idy; el.classList.toggle("droga", droga); odznacz(); }, wybierzWejscia: (l) => { wyborWejsc = l; odznacz(); },
    zaznaczWejscia: (l) => { for (const o of Object.values(P)) for (const [k, e] of Object.entries(o.wejscia)) e.classList.toggle("wybrane", l.includes(k)); },
    zaznaczPokoj: (id) => { for (const o of Object.values(P)) for (const [k, q] of Object.entries(o.pokoje)) q.k.classList.toggle("wybrany", k === id); },
    dorysujPulapke: (id, t, ms) => { const o = P[pietro(id)]; o.pokoje[id].nz.hidden = true; return animuj(o, "spod", kreskiPulapki(id, t), K.hasz(id) % 97, ms); },
    znaczCzerwonym: (id, ms) => znaczCzerwonym(id, false, ms).then(() => { const t = stan?.pulapki[id], o = P[pietro(id)]; if (t && el.isConnected) K.naloz(naPlotnie(o.spod), wSkali(o, kreskiPulapki(id, t), K.hasz(id) % 97), { dpr: dpr() }); }), znakPoPulapce: (id, co) => znakPoPulapce(id, co, false), deski: (l) => deski(l, false),
    trzes: () => { band.classList.remove("auc"); void band.offsetWidth; band.classList.add("auc"); }, pozycjaBandytow: () => band.getBoundingClientRect(), pozycjaPokoju: (id) => P[pietro(id)].pokoje[id].k.getBoundingClientRect(),
    zniszcz: () => ro.disconnect(), SCHODY,
  };
}
