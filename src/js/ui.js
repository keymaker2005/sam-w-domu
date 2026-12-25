// ui.js — cegiełki interfejsu: ramki kredką, przyciski, kostka, okna, blok do rysowania.
import * as K from "./kredka.js";
import { napis } from "./litery.js";
import { R_IKONY, R_PRZEDMIOTY, R_PULAPKI } from "./rysunki.js";
import { dzwiek } from "./dzwiek.js";
import { img } from "./zasoby.js";

export function h(tag, at = {}, ...dz) {
  const [t, ...kl] = tag.split("."); const e = document.createElement(t || "div"); if (kl.length) e.className = kl.join(" ");
  for (const [k, v] of Object.entries(at ?? {})) {
    if (v == null || v === false) continue; if (k === "html") e.innerHTML = v; /* tylko stałe teksty z tresc.js */ else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "class") e.className += " " + v; else if (k === "styl") e.style.cssText = v; else if (k in e && k !== "list" && k !== "role") e[k] = v; else e.setAttribute(k, v === true ? "" : v);
  }
  e.append(...dz.flat(3).filter((x) => x != null && x !== false)); return e;
}
export const czekaj = (ms) => new Promise((ok) => setTimeout(ok, ms));
export const malyRuch = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// ── ramka kredką za elementem ──
const oRamki = typeof ResizeObserver !== "undefined" ? new ResizeObserver((l) => { for (const x of l) malujRamke(x.target); }) : null;
let nrRamki = 1;
export function ramka(el, o = {}) { el._ramka = { ziarno: nrRamki++, ...o }; el.classList.add("w-ramce"); if (!el._plotno) { el._plotno = h("canvas.ramka", { "aria-hidden": "true" }); el.prepend(el._plotno); oRamki.observe(el); el.addEventListener("pointerenter", () => { if (el._ramka.zywa && !el.disabled) { el._ramka.ziarno += 1; malujRamke(el, true); } }); } malujRamke(el, true); return el; }
export function malujRamke(el, sila) {
  const w = el.offsetWidth, hh = el.offsetHeight, c = el._plotno; if (!w || !hh || !c || (!sila && c._w === w && c._h === hh)) return; c._w = w; c._h = hh; const M = 5, D = Math.min(2, K.DPR());
  c.width = (w + 2 * M) * D; c.height = (hh + 2 * M) * D; c.style.width = w + 2 * M + "px"; c.style.height = hh + 2 * M + "px"; c.style.left = c.style.top = -M - (el.clientLeft || 0) + "px";
  const { kolor = "k", g = 2.6, wyp = null, odstep = 6.5, gw = 6, kat = -38, ziarno } = el._ramka; K.naloz(c.getContext("2d"), K.kreski(K.opisRamki(w + 2 * M, hh + 2 * M, { kolor, g, wyp, odstep, gw, kat }, ziarno), { ziarno }), { dpr: D });
}

export const OPISY = { ...R_IKONY, ...Object.fromEntries(Object.entries(R_PRZEDMIOTY).map(([k, v]) => ["p-" + k, v])), ...Object.fromEntries(Object.entries(R_PULAPKI).map(([k, v]) => ["t-" + k, v])) };
export function ikona(nazwa, roz = 40, kl = "") { const c = K.obrazek(OPISY[nazwa] ?? OPISY["p-wlasny"], roz, { ziarno: K.hasz(nazwa) % 99, grubosc: roz < 34 ? 1.25 : 1, dpr: Math.max(2, Math.min(3, K.DPR())) }); c.className = "ikona " + kl; return c; }
export function kredkowy(tekst, wys, { kolor = "k", g = null, odst = 6, ziarno = 3, maxW = Infinity } = {}) { // napis kredkowymi literami
  const pr = napis(tekst, { h: wys, x: 0, y: 0, kolor, srodek: false, maxW }); let x1 = 0, y0 = 0, y1 = 0; const kr = K.kreski(napis(tekst, { h: wys, kolor, g, srodek: false, maxW }), { ziarno }); for (const q of kr) for (const [a, b] of q.pts) { x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); }
  const w = Math.ceil(x1 + 2 * odst), hh = Math.ceil(y1 - y0 + 2 * odst), c = K.plotno(w, hh); for (const q of kr) for (const p of q.pts) { p[0] += odst; p[1] += odst - y0; } K.naloz(c.getContext("2d"), kr, { dpr: c.dpr }); c.className = "kredkowy"; c.setAttribute("role", "img"); c.removeAttribute("aria-hidden"); c.setAttribute("aria-label", tekst); return pr.length ? c : h("span", {}, tekst);
}

export function guzik(tekst, { rodzaj = "zwykly", ik = null, klik = null, opis = null, kl = "", etykieta = null, wyl = false } = {}) {
  const b = h("button.guzik." + rodzaj, { type: "button", class: kl, "aria-label": etykieta, disabled: wyl, onclick: (e) => { dzwiek("klik"); klik?.(e); } }, ik ? (typeof ik === "string" ? ikona(ik, rodzaj === "kafel" ? 44 : 30) : ik) : null, h("span.guzik-t", {}, tekst, opis ? h("small", {}, opis) : null));
  const st = { glowny: { kolor: "k", wyp: "y", g: 3 }, zwykly: { kolor: "k" }, kafel: { kolor: "k", g: 2.2 }, czerwony: { kolor: "c", g: 3 }, bialy: { kolor: "w", g: 3 }, nieb: { kolor: "n", g: 3 }, ziel: { kolor: "z", g: 3 } }[rodzaj] ?? { kolor: "k" };
  return ramka(b, { ...st, zywa: true });
}

export function pole(etykieta, wartosc, onZmiana, { podpowiedzi = null, max = 60, ph = "", wiele = false, id } = {}) {
  const w = h(wiele ? "textarea.reczne" : "input.reczne", { id, value: wartosc ?? "", maxLength: max, placeholder: ph, rows: wiele ? 3 : null, autocomplete: "off", spellcheck: false, oninput: (e) => onZmiana(e.target.value) });
  const los = podpowiedzi && h("button.losuj", { type: "button", title: "Podpowiedz", "aria-label": "Podpowiedz: " + etykieta, onclick: () => { let n; do n = podpowiedzi[losowa(podpowiedzi.length)]; while (podpowiedzi.length > 1 && n === w.value); w.value = n; onZmiana(n); dzwiek("kreska", 300); w.classList.remove("pisze"); void w.offsetWidth; w.classList.add("pisze"); } }, ikonaKostki(26));
  return h("div.pole" + (wiele ? ".wiele" : ""), {}, h("label", { htmlFor: id }, etykieta), h("span.linia", {}, w, los));
}

// Miejsce na zdanie gracza („Opisz…” z zasad). Główny przycisk czeka na tekst; kto nie chce pisać, ma obok małe „pomiń opis”.
export function opisz(etykieta, wartosc, { glowny, pomin, warunek = () => true, onZmiana = () => {}, ...o }) {
  let t = (wartosc ?? "").trim(); const link = h("button.maly.pomin", { type: "button", onclick: () => { dzwiek("klik"); pomin(); } }, "pomiń opis");
  const odswiez = () => { const mozna = warunek(); for (const g of [glowny].flat()) g.disabled = !mozna || !t; link.hidden = !!t || !mozna; };
  const el = pole(etykieta, wartosc, (v) => { t = v.trim(); onZmiana(t); odswiez(); }, o); el.classList.add("pelne"); if (!o.wiele) el.querySelector("input").addEventListener("keydown", (e) => { const g = [glowny].flat()[0]; if (e.key === "Enter" && !g.disabled) { e.preventDefault(); g.click(); } }); odswiez(); return { el, link, odswiez, tekst: () => t };
}

// ── kostka ──
export const losowa = (n) => { const a = new Uint32Array(1), lim = Math.floor(2 ** 32 / n) * n; do crypto.getRandomValues(a); while (a[0] >= lim); return a[0] % n; };
export const k6 = () => { const z = globalThis.__KOSTKI__?.shift(); return z >= 1 && z <= 6 ? z : 1 + losowa(6); };
const OCZKA = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] };
export const opisKostki = (n, kol = "s") => { const p = (x, y, g = 10) => `${kol} ${g} M${x} ${y} L${x + 1} ${y + 0.6}`; const bok = n % 6 || 1; return [`${kol} 4.6 M7 31 L68 33 L66 94 L6 90 Z`, `${kol} 4.6 M7 31 L30 9 L93 12 L68 33`, `${kol} 4.6 M93 12 L92 71 L66 94`, ...OCZKA[n].map(([a, b]) => p(21 + a * 16, 47 + b * 15.5)), p(42 + (bok % 2) * 4, 20, 6), ...(n > 3 ? [p(60, 21, 6)] : []), p(79, 46, 6), ...(n % 2 ? [p(83, 62, 6)] : [])]; };
export const ikonaKostki = (r, n = 5, kol = "s") => { const c = K.obrazek(opisKostki(n, kol), r, { ziarno: n, grubosc: r < 40 ? 0.95 : 1, dpr: Math.max(2, K.DPR()) }); c.className = "ikona"; return c; };
export function kostka({ roz = 92, kolor = "s", n = 5, etykieta = "Rzuć kostką" } = {}) {
  const c = K.plotno(roz, roz), b = h("button.kostka", { type: "button", "aria-label": etykieta, styl: `width:${roz}px;height:${roz}px` }, c); const maluj = (x, z) => { const g = c.getContext("2d"); g.clearRect(0, 0, c.width, c.height); K.naloz(g, K.kreski(opisKostki(x, kolor), { skala: roz / 100, ziarno: z, drzenie: 1.2 }), { dpr: c.dpr }); }; maluj(n, 1);
  return { el: b, pokaz: (x) => maluj(x, x), async rzuc(wynik = k6()) { b.classList.add("leci"); b.disabled = true; dzwiek("kostka"); const kl = malyRuch() ? 2 : 9; let p = 0; for (let i = 0; i < kl; i++) { let x; do x = 1 + losowa(6); while (x === p); p = x; maluj(x, i * 7 + x); c.style.transform = `translateY(${-26 * Math.abs(Math.sin((i / kl) * Math.PI * 2.4)) * (1 - i / kl)}px) rotate(${(i % 2 ? 1 : -1) * (22 - i * 2)}deg)`; await czekaj(malyRuch() ? 40 : 74); } maluj(wynik, wynik * 3); c.style.transform = ""; b.classList.remove("leci"); b.classList.add("stop"); dzwiek("stop"); setTimeout(() => b.classList.remove("stop"), 260); b.setAttribute("aria-label", `Wypadło ${wynik}`); return wynik; } };
}
// Pasek sześciu wyników: które są dobre dla gracza.
export function pasekWynikow(opis, dobry) { return h("div.pasek", { role: "img", "aria-label": opis }, [1, 2, 3, 4, 5, 6].map((n) => h("span.wynik" + (dobry(n) === true ? ".tak" : dobry(n) === false ? ".nie" : ""), { "data-n": n }, String(n)))); }

// ── okna ──
export function okno(tytul, tresc, { szer = 640, kl = "", bezX = false, tloZamyka = true, naZamkniecie = null } = {}) {
  const poprz = document.activeElement; const karta = h("div.okno-karta", { role: "dialog", "aria-modal": "true", "aria-label": tytul, tabIndex: -1, styl: `max-width:${szer}px` }, h("div.okno-tasma", { "aria-hidden": "true" }), h("div.okno-srodek", { tabIndex: 0 }, tytul ? h("h2", {}, tytul) : null, tresc)); const tlo = h("div.okno", { class: kl }, karta);
  let zam; const obietnica = new Promise((ok) => { zam = (w) => { if (!tlo.isConnected) return; tlo.classList.add("znika"); document.removeEventListener("keydown", klaw, true); setTimeout(() => tlo.remove(), 160); poprz?.focus?.({ preventScroll: true }); naZamkniecie?.(w); ok(w); }; });
  const klaw = (e) => { if (e.key === "Escape" && !bezX) { e.stopPropagation(); zam(null); } if (e.key === "Tab") { const f = [...karta.querySelectorAll("button:not([disabled]),input,textarea,a[href]")].filter((x) => x.offsetParent); if (!f.length) return; const i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } };
  if (!bezX) { karta.append(h("button.okno-x", { type: "button", "aria-label": "Zamknij", onclick: () => { dzwiek("klik"); zam(null); } }, ikona("iks", 26))); tlo.addEventListener("pointerdown", (e) => { if (e.target === tlo && tloZamyka) zam(null); }); }
  document.addEventListener("keydown", klaw, true); document.getElementById("okna").append(tlo); ramka(karta, { kolor: "k", g: 3 }); dzwiek("strona"); karta.querySelector(".okno-srodek").focus({ preventScroll: true }); return { el: karta, zamknij: zam, koniec: obietnica };
}

// ── blok rysunkowy ──
export const KREDKI = { k: "czarna", b: "brązowa", n: "niebieska", z: "zielona", y: "żółta", f: "fioletowa" };
export function blok({ szer = 100, wys = 120, kredki = ["k", "b", "n", "z", "y", "f"], start = [], onZmiana = () => {}, maxPx = 300, zacheta = "" } = {}) {
  let kreski = [...start], kolor = kredki[0] === "k" && kredki.length > 2 ? "n" : kredki[0], gr = 4, biez = null, D = Math.min(2, K.DPR()), px = 0; const c = h("canvas.blok-papier", { "aria-label": "Kartka do rysowania", role: "img" }), staly = document.createElement("canvas"); const skala = () => px / szer;
  const ops = (o) => K.kreski([o], { skala: skala(), ziarno: 1, drzenie: 0 }); const g = c.getContext("2d"); const zach = h("div.blok-zacheta", { "aria-hidden": "true" }, zacheta), pokazZach = () => (zach.hidden = !zacheta || !!kreski.length || !!biez);
  function calosc() { pokazZach(); const s = staly.getContext("2d"); s.clearRect(0, 0, staly.width, staly.height); K.naloz(s, K.kreski(kreski, { skala: skala(), ziarno: 1, drzenie: kreski._los ? 1 : 0 }), { dpr: D }); g.clearRect(0, 0, c.width, c.height); g.drawImage(staly, 0, 0); }
  const najw = () => (typeof maxPx === "function" ? Math.round(maxPx()) : maxPx); function rozmiar() { if (px && !el.isConnected) return removeEventListener("resize", rozmiar); const w = Math.min(najw(), el.clientWidth || najw()); if (!w || w === px) return; px = w; c.style.width = w + "px"; c.style.height = (w * wys) / szer + "px"; c.width = staly.width = Math.round(w * D); c.height = staly.height = Math.round((w * wys * D) / szer); calosc(); }
  const pkt = (e) => { const r = c.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * szer, ((e.clientY - r.top) / r.height) * wys].map((v) => +v.toFixed(1)); };
  const opisB = () => `${biez.k} ${biez.g} M` + biez.p.map((q) => q.join(" ")).join(" L"); let zaplanowane = false;
  c.addEventListener("pointerdown", (e) => { e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch { /* starsze przeglądarki */ } biez = { k: kolor, g: gr, p: [pkt(e)] }; pokazZach(); dzwiek("kreska", 100); rys(); });
  c.addEventListener("pointermove", (e) => { if (!biez) return; for (const q of e.getCoalescedEvents?.() ?? [e]) { const [x, y] = pkt(q), [a, b] = biez.p[biez.p.length - 1]; if (Math.hypot(x - a, y - b) > 0.8) biez.p.push([x, y]); } if (Math.random() < 0.12) dzwiek("kreska", 100); if (!zaplanowane) { zaplanowane = true; requestAnimationFrame(() => { zaplanowane = false; rys(); }); } if (biez.p.length > 90) koniec(true); });
  const rys = () => { if (!biez) return; g.clearRect(0, 0, c.width, c.height); g.drawImage(staly, 0, 0); K.naloz(g, ops(opisB()), { dpr: D }); };
  function koniec(dalej) { if (!biez) return; const o = opisB(), ost = biez.p[biez.p.length - 1]; kreski.push(o); kreski._los = false; K.naloz(staly.getContext("2d"), ops(o), { dpr: D }); g.clearRect(0, 0, c.width, c.height); g.drawImage(staly, 0, 0); biez = dalej === true ? { k: kolor, g: gr, p: [ost] } : null; onZmiana([...kreski], true); }
  for (const z of ["pointerup", "pointercancel"]) c.addEventListener(z, () => koniec(false));
  const wybory = kredki.map((k) => h("button.kredka", { type: "button", "aria-label": "Kredka " + KREDKI[k], "aria-pressed": String(k === kolor), styl: `--k:${K.KOLORY[k]}`, onclick: (e) => { kolor = k; for (const x of wybory) x.setAttribute("aria-pressed", String(x === e.currentTarget)); dzwiek("klik"); } }));
  const el = h("div.blok", {}, h("div.blok-kartka", {}, c, zach), h("div.kredki", { role: "group", "aria-label": "Kredki" }, wybory, h("button.maly", { type: "button", onclick: () => { kreski.pop(); calosc(); onZmiana([...kreski], true); dzwiek("klik"); } }, "cofnij"), h("button.maly", { type: "button", onclick: () => { kreski = []; calosc(); onZmiana([], true); dzwiek("strona"); } }, "wyczyść")));
  new ResizeObserver(rozmiar).observe(el); addEventListener("resize", rozmiar); requestAnimationFrame(rozmiar);
  return { el, ustaw: (op, los = false) => { kreski = [...op]; kreski._los = los; calosc(); onZmiana([...kreski], false); }, async narysuj(op, ms = 900) { kreski = [...op]; kreski._los = true; pokazZach(); onZmiana([...kreski], false); if (!px) return; const ja = (this._t = {}), kr = K.kreski(kreski, { skala: skala(), ziarno: 1 }), dl = K.dlugosc(kr), t0 = performance.now(); dzwiek("kreska", ms); staly.getContext("2d").clearRect(0, 0, staly.width, staly.height); await new Promise((ok) => { const f = (t) => { if (this._t !== ja || biez) return ok(); const p = malyRuch() ? 1 : Math.min(1, (t - t0) / ms); g.clearRect(0, 0, c.width, c.height); K.naloz(g, kr, { dpr: D, postep: p, dl }); p < 1 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); }); K.naloz(staly.getContext("2d"), kr, { dpr: D }); }, puste: () => !kreski.length, kreski: () => [...kreski] };
}

// Znaczniki na karcie gracza (strona 6 PDF-a): koło godzin, Guzy, Wkurzenie.
const wiel = (p) => "M" + p.map((q) => q.map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z";
const ZEGAR = (() => { const X = (x) => ((x * 2.5057 - 1340) / 336) * 100, Y = (y) => ((y * 2.5057 - 272) / 336) * 100, s = [599, 160], b = [[603, 110], [630, 114], [651, 130], [667, 160], [642, 196], [622, 211], [596, 214], [567, 209], [545, 193], [537, 163], [552, 136], [575, 115], [603, 110]]; return [0, 1, 2, 3, 4, 5].map((i) => wiel([s, b[2 * i], b[2 * i + 1], b[2 * i + 2]].map(([x, y]) => [X(x), Y(y)]))); })();
const GUZY = [[2458, 2588], [2618, 2741], [2766, 2892], [2919, 3039], [3059, 3180], [3190, 3310]].map(([a, b]) => { const s = 100 / 861, w = b - a, x = (v) => (v - 2456) * s, y = (v) => (v - 460) * s; return wiel([[x(a + 0.18 * w), y(540)], [x(a + 0.4 * w), y(474)], [x(a + 0.5 * w), y(464)], [x(a + 0.6 * w), y(474)], [x(a + 0.82 * w), y(540)]]); });
const WKURZ = [[2628, 2721, 2656, 757], [2739, 2834, 2746, 757], [2839, 2927, 2841, 769], [2949, 3032, 2959, 769], [3047, 3130, 3054, 769], [3155, 3245, 3157, 777]].map(([a, b, cx, cy]) => { const s = 100 / 624, x = (v) => (v - 2624) * s, y = (v) => (v - 630) * s, gy = cy - 118; return [wiel([[x(a + 6), y(gy + 6)], [x(b - 8), y(gy + 8)], [x(a + 0.32 * (b - a)), y(gy + 86)]]), `O${x(cx).toFixed(1)} ${y(cy).toFixed(1)} 2.2 2.2`]; });
export function licznik(rodzaj, opis) {
  const g = { zegar: ["zegar", 336, 268], guzy: ["guzy", 861, 87], wkurz: ["wykrzyk", 624, 175] }[rodzaj]; const c = h("canvas.licznik-farba", { "aria-hidden": "true" }), el = h("div.licznik." + rodzaj, { role: "img", "aria-label": opis, styl: `aspect-ratio:${g[1]}/${g[2]}` }, img(g[0]), c); let ile = 0, w = 0; const D = Math.min(3, Math.max(2, K.DPR()));
  const kr = (i) => K.kreski(rodzaj === "zegar" ? [`n# 5 ${-50 + i * 37} 6 ${ZEGAR[i]}`] : rodzaj === "guzy" ? [`c# 1.8 -50 1.7 ${GUZY[i]}`] : [`c# 2.6 -50 2.2 ${WKURZ[i][0]}`, `c 3.4 ${WKURZ[i][1]}`], { skala: w / 100, ziarno: i + 2, drzenie: 0.3, grubosc: rodzaj === "zegar" ? 1 : 1.15 });
  function maluj(n = ile, postep = 1) { const r = Math.round(el.clientWidth); if (!r) return; if (r !== w) { w = r; c.width = w * D; c.height = (w * g[2] * D) / g[1]; } const x = c.getContext("2d"); x.clearRect(0, 0, c.width, c.height); for (let i = 0; i < n; i++) K.naloz(x, kr(i), { dpr: D, postep: i === n - 1 ? postep : 1 }); }
  new ResizeObserver(() => { if (Math.round(el.clientWidth) !== w) maluj(); }).observe(el);
  return { el, ustaw(n, animuj = false) { const wzrost = n > ile; ile = n; el.setAttribute("aria-label", opis.replace("#", n)); if (!animuj || !wzrost || malyRuch()) return maluj(); el.classList.remove("puls"); void el.offsetWidth; el.classList.add("puls"); const t0 = performance.now(), f = (t) => { const p = Math.min(1, (t - t0) / 420); maluj(ile, p); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); } };
}
export function dymek(tekst, prostokat, kolor = "c") { const e = h("div.wielki-napis", { "aria-hidden": "true", styl: `left:${prostokat.left + prostokat.width / 2}px;top:${prostokat.top}px` }, kredkowy(tekst, 40, { kolor, g: 7 })); document.body.append(e); setTimeout(() => e.remove(), 1250); }
export function toast(t) { const o = document.getElementById("toast"); o.textContent = t; o.classList.add("jest"); clearTimeout(o._t); o._t = setTimeout(() => o.classList.remove("jest"), 2600); }
