// kredka.js — rysuje na płótnie tak, jak w PDF-ie: jeden kolor, ziarno papieru, postrzępiony brzeg.
// Rysunek to lista napisów: "n 4 M10 10 L50 50" (kolor, grubość, ścieżka)
// albo "n# 4 45 6 M…Z" (bazgranie w kształcie: grubość, kąt, odstęp). O cx cy rx ry = kółko.

export const KOLORY = {
  k: "#0b0b0b", b: "#785225", n: "#3255a4", z: "#25783f", c: "#e81818",
  y: "#fde703", f: "#845991", s: "#435060", w: "#ffffff", j: "#8fb4e0",
};
const RGB = Object.fromEntries(Object.entries(KOLORY).map(([k, v]) => [k, [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16))]));

export function losowosc(ziarno) {
  let a = ziarno >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const hasz = (t) => { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

// Papier: stały szum 256×256; te same miejsca zawsze „łapią" kredkę.
const N = 256;
const PAPIER = new Float32Array(N * N);
{
  const r = losowosc(20261224);
  const gruby = Array.from({ length: 32 * 32 }, r);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const g = gruby[((y >> 3) % 32) * 32 + ((x >> 3) % 32)];
    PAPIER[y * N + x] = 0.82 * r() + 0.18 * g;
  }
}

// ── ścieżki ──
const LICZBY = /[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g;
const pamiecSciezek = new Map();
export function punkty(d) {
  if (pamiecSciezek.has(d)) return pamiecSciezek.get(d);
  const t = d.match(LICZBY) || []; const linie = []; let l = null, x = 0, y = 0, sx = 0, sy = 0, c = "M", i = 0;
  const n = () => parseFloat(t[i++]); const nowa = () => { l = [[x, y]]; linie.push(l); };
  while (i < t.length) {
    if (/[a-zA-Z]/.test(t[i])) c = t[i++];
    const wzgl = c === c.toLowerCase(), C = c.toUpperCase(), bx = wzgl ? x : 0, by = wzgl ? y : 0;
    if (C === "M") { x = bx + n(); y = by + n(); sx = x; sy = y; nowa(); c = wzgl ? "l" : "L"; }
    else if (C === "L") { x = bx + n(); y = by + n(); l.push([x, y]); }
    else if (C === "H") { x = bx + n(); l.push([x, y]); }
    else if (C === "V") { y = by + n(); l.push([x, y]); }
    else if (C === "Q") { const a = bx + n(), b = by + n(), e = bx + n(), f = by + n(), x0 = x, y0 = y; for (let k = 1; k <= 12; k++) { const u = k / 12, v = 1 - u; l.push([v * v * x0 + 2 * v * u * a + u * u * e, v * v * y0 + 2 * v * u * b + u * u * f]); } x = e; y = f; }
    else if (C === "C") { const a = bx + n(), b = by + n(), g = bx + n(), h = by + n(), e = bx + n(), f = by + n(), x0 = x, y0 = y; for (let k = 1; k <= 16; k++) { const u = k / 16, v = 1 - u; l.push([v * v * v * x0 + 3 * v * v * u * a + 3 * v * u * u * g + u * u * u * e, v * v * v * y0 + 3 * v * v * u * b + 3 * v * u * u * h + u * u * u * f]); } x = e; y = f; }
    else if (C === "O") { const a = n(), b = n(), rx = n(), ry = n(); l = []; linie.push(l); for (let k = 0; k <= 26; k++) { const u = -1.9 + (k / 24) * Math.PI * 2; l.push([a + rx * Math.cos(u), b + ry * Math.sin(u)]); } x = a; y = b; }
    else if (C === "Z") { x = sx; y = sy; l.push([x, y]); } else break;
  }
  pamiecSciezek.set(d, linie); return linie;
}

// Bazgranie: równoległe kreski w kształcie, połączone zygzakiem jak ręką dziecka.
export function bazgraj(ksztalt, kat, odstep, r) {
  const a = (kat * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  const w = ksztalt.map((l) => l.map(([x, y]) => [x * ca + y * sa, -x * sa + y * ca]));
  let v0 = Infinity, v1 = -Infinity; for (const l of w) for (const p of l) { v0 = Math.min(v0, p[1]); v1 = Math.max(v1, p[1]); }
  const out = []; let biez = null, strona = 0;
  for (let v = v0 + odstep * (0.3 + 0.4 * r()); v < v1; v += odstep * (0.75 + 0.5 * r())) {
    const xs = []; for (const l of w) for (let i = 0; i < l.length; i++) { const p = l[i], q = l[(i + 1) % l.length]; if (p[1] <= v !== q[1] <= v) xs.push(p[0] + ((v - p[1]) / (q[1] - p[1])) * (q[0] - p[0])); }
    xs.sort((m, n) => m - n);
    if (xs.length === 2 && xs[1] - xs[0] > odstep * 0.4) {
      const e = odstep * 0.35, k = [[xs[0] + e * r(), v + e * (r() - 0.5)], [xs[1] - e * r(), v - odstep * 0.5 * r()]]; if (strona) k.reverse(); strona ^= 1;
      if (biez) biez.push(...k); else { biez = [...k]; out.push(biez); }
    } else { biez = null; for (let i = 0; i + 1 < xs.length; i += 2) if (xs[i + 1] - xs[i] > odstep * 0.4) out.push([[xs[i], v], [xs[i + 1], v]]); }
  }
  return out.map((l) => l.map(([x, y]) => [x * ca - y * sa, x * sa + y * ca]));
}

function zageszcz(l, krok) { const o = [l[0]]; for (let i = 1; i < l.length; i++) { const [x0, y0] = o[o.length - 1], [x1, y1] = l[i], d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(d / krok)); for (let k = 1; k <= n; k++) o.push([x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n]); } return o; }

// Zamienia opis na gotowe kreski { kolor, grubosc, pts } w pikselach ekranu.
export function kreski(opis, { skala = 1, x = 0, y = 0, ziarno = 1, drzenie = 1, grubosc = 1 } = {}) {
  const r = losowosc(ziarno * 7919 + 13), out = [];
  for (const o of opis) {
    const m = o.match(/^([a-z])(#?)\s+(.*)$/); if (!m) continue; const [, kolor, wyp] = m; let reszta = m[3], linie, g;
    if (wyp) { const q = reszta.match(/^([\d.]+)\s+(-?[\d.]+)\s+([\d.]+)\s+(.*)$/); g = +q[1]; linie = bazgraj(punkty(q[4]), +q[2], +q[3], r); }
    else { const q = reszta.match(/^([\d.]+)\s+(.*)$/); g = +q[1]; linie = punkty(q[2]); }
    for (const l of linie) {
      if (!l.length) continue; const amp = drzenie * Math.min(1.1, 0.35 + g * 0.12); const f1 = r() * 9, f2 = r() * 9, w1 = 0.05 + r() * 0.05; let dl = 0, pp = null;
      const pts = zageszcz(l.length === 1 ? [l[0], [l[0][0] + 0.1, l[0][1]]] : l, 4).map(([a, b]) => { if (pp) dl += Math.hypot(a - pp[0], b - pp[1]); pp = [a, b]; return [x + skala * (a + amp * Math.sin(dl * w1 + f1) + amp * 0.35 * (r() - 0.5)), y + skala * (b + amp * Math.cos(dl * w1 * 1.3 + f2) + amp * 0.35 * (r() - 0.5))]; });
      out.push({ kolor, grubosc: Math.max(0.8, g * skala * grubosc), pts });
    }
  }
  return out;
}
export const dlugosc = (kr) => kr.reduce((s, k) => { for (let i = 1; i < k.pts.length; i++) s += Math.hypot(k.pts[i][0] - k.pts[i - 1][0], k.pts[i][1] - k.pts[i - 1][1]); return s + 6; }, 0);

const maska = typeof document !== "undefined" ? document.createElement("canvas") : null;
const mctx = maska?.getContext("2d", { willReadFrequently: true });

// Nakłada kreski na płótno. postep 0..1 rysuje tylko początek (animacja „rysuje się samo").
export function naloz(ctx, kr, { dpr = 1, postep = 1, nacisk = 1, dl = null } = {}) {
  let zostalo = postep >= 1 ? Infinity : (dl ?? dlugosc(kr)) * postep; let i = 0;
  while (i < kr.length && zostalo > 0) {
    const kolor = kr[i].kolor, grupa = []; let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    while (i < kr.length && kr[i].kolor === kolor && zostalo > 0) {
      const k = kr[i++]; let pts = k.pts;
      if (zostalo !== Infinity) { const c = [pts[0]]; for (let j = 1; j < pts.length && zostalo > 0; j++) { const d = Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]); zostalo -= d; c.push(pts[j]); } zostalo -= 6; pts = c; }
      const g = k.grubosc; for (const [a, b] of pts) { if (a - g < x0) x0 = a - g; if (b - g < y0) y0 = b - g; if (a + g > x1) x1 = a + g; if (b + g > y1) y1 = b + g; }
      grupa.push({ g, pts });
    }
    const cw = ctx.canvas.width, ch = ctx.canvas.height;
    const px = Math.max(0, Math.floor(x0 * dpr)), py = Math.max(0, Math.floor(y0 * dpr)), W = Math.min(cw, Math.ceil(x1 * dpr)) - px, H = Math.min(ch, Math.ceil(y1 * dpr)) - py; if (W <= 0 || H <= 0) continue;
    if (maska.width < W || maska.height < H) { maska.width = Math.max(maska.width, W); maska.height = Math.max(maska.height, H); }
    mctx.setTransform(1, 0, 0, 1, 0, 0); mctx.clearRect(0, 0, W, H); mctx.setTransform(dpr, 0, 0, dpr, -px, -py); mctx.lineCap = "round"; mctx.lineJoin = "round"; mctx.strokeStyle = "#000";
    for (const { g, pts } of grupa) { const s = new Path2D(); s.moveTo(pts[0][0], pts[0][1]); for (let j = 1; j < pts.length; j++) s.lineTo(pts[j][0], pts[j][1]); for (const [w, a] of [[1.12, 0.26], [0.8, 0.34], [0.46, 0.34]]) { mctx.globalAlpha = a; mctx.lineWidth = g * w; mctx.stroke(s); } }
    const im = mctx.getImageData(0, 0, W, H), d = im.data, [R, G, B] = RGB[kolor], kom = dpr >= 2.5 ? 2 : 1;
    for (let y = 0; y < H; y++) { const wy = (((py + y) / kom) | 0) & 255; for (let x = 0; x < W; x++) { const q = (y * W + x) * 4, m = d[q + 3]; if (!m) continue; const n = PAPIER[wy * N + ((((px + x) / kom) | 0) & 255)]; let a = ((m / 255) * 1.42 * nacisk - n) * 2.6; a = a < 0 ? 0 : a > 0.94 ? 0.94 : a; d[q] = R; d[q + 1] = G; d[q + 2] = B; d[q + 3] = a * 255; } }
    mctx.setTransform(1, 0, 0, 1, 0, 0); mctx.clearRect(0, 0, W, H); mctx.putImageData(im, 0, 0);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(maska, 0, 0, W, H, px, py, W, H); ctx.restore();
  }
}

export const DPR = () => Math.min(3, Math.max(1, (typeof window !== "undefined" && window.devicePixelRatio) || 1));

// Nowe płótno w wymiarze CSS w × h.
export function plotno(w, h, dpr = DPR()) {
  const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * dpr)); c.height = Math.max(1, Math.round(h * dpr)); c.style.width = w + "px"; c.style.height = h + "px"; c.dpr = dpr; c.setAttribute("aria-hidden", "true"); return c;
}

// Rysunek w polu 100×100 → płótno rozmiar × rozmiar.
export function obrazek(opis, rozmiar, { ziarno = 1, grubosc = 1, dpr = DPR(), pole = 100, wys = null } = {}) {
  const c = plotno(rozmiar, wys ?? rozmiar, dpr); naloz(c.getContext("2d"), kreski(opis, { skala: rozmiar / pole, ziarno, grubosc }), { dpr }); return c;
}

// Obietnica: rysunek pojawia się kreska po kresce. co = (postep) => void woła się w trakcie.
export function rysujPowoli(c, kr, ms, { dpr = c.dpr || DPR(), czysc = true, sygnal = null } = {}) {
  const ctx = c.getContext("2d"), dl = dlugosc(kr), t0 = performance.now();
  return new Promise((ok) => { const klatka = (t) => { const p = sygnal?.aborted ? 1 : Math.min(1, (t - t0) / ms); if (czysc) ctx.clearRect(0, 0, c.width, c.height); naloz(ctx, kr, { dpr, postep: p, dl }); if (p < 1) requestAnimationFrame(klatka); else ok(); }; if (ms <= 0) { naloz(ctx, kr, { dpr }); ok(); } else requestAnimationFrame(klatka); });
}

// Krzywa ramka jak na kartkach z PDF-a (ręczny prostokąt).
export function opisRamki(w, h, { kolor = "k", g = 2.4, r = null, wyp = null, odstep = 7, kat = -38, gw = 4.5 } = {}, ziarno = 1) {
  const z = losowosc(ziarno * 31 + 5), o = Math.min(5, h * 0.09, w * 0.05), q = () => (z() - 0.5) * 2 * o, m = g + 1.5 + o * 0.5;
  const A = [m + q() * 0.4, m + q() * 0.6], B = [w - m + q() * 0.4, m + q() * 0.6], C = [w - m + q() * 0.4, h - m + q() * 0.6], D = [m + q() * 0.4, h - m + q() * 0.6];
  const f = (p) => p.map((v) => v.toFixed(1)).join(" "), luk = (P, Q) => `Q${((P[0] + Q[0]) / 2 + q() * 0.6).toFixed(1)} ${((P[1] + Q[1]) / 2 + q() * 0.6).toFixed(1)} ${f(Q)}`;
  const d = `M${f(A)} ${luk(A, B)} ${luk(B, C)} ${luk(C, D)} ${luk(D, [A[0] - o * 0.3, A[1] + o * 0.2])}`;
  return [...(wyp ? [`${wyp}# ${gw} ${kat} ${odstep} M${f(A)} L${f(B)} L${f(C)} L${f(D)} Z`] : []), ...(g ? [`${kolor} ${g} ${d}`] : [])];
}
