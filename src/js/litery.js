// litery.js — drukowane litery stawiane kredką, jak „WIADRO" i „KOLCE" na szkicu z PDF-a. Wysokość 14.
const L = {
  A: [10, "M0 14 L5 0 L10 14 M2 9 L8 9"], B: [9, "M0 0 L0 14 M0 0 Q9 0 8 4 Q7 7 0 7 Q10 7 9 11 Q8 14 0 14"], C: [9, "M9 2 Q5 -1 2 3 Q-1 7 2 12 Q5 15 9 12"], D: [10, "M0 0 L0 14 Q10 14 10 7 Q10 0 0 0"],
  E: [8, "M8 0 L0 0 L0 14 L8 14 M0 7 L7 7"], F: [8, "M8 0 L0 0 L0 14 M0 7 L7 7"], G: [10, "M9 2 Q5 -1 2 3 Q-1 7 2 12 Q5 15 9 12 L9 8 L6 8"], H: [9, "M0 0 L0 14 M9 0 L9 14 M0 7 L9 7"], I: [2, "M1 0 L1 14"], J: [7, "M7 0 L7 10 Q6 15 0 13"],
  K: [9, "M0 0 L0 14 M8 0 L0 8 M3 6 L9 14"], L: [8, "M0 0 L0 14 L8 14"], M: [12, "M0 14 L1 0 L6 8 L11 0 L12 14"], N: [9, "M0 14 L0 0 L9 14 L9 0"], O: [10, "O5 7 5 7"], P: [9, "M0 14 L0 0 Q9 0 9 4 Q9 8 0 8"], Q: [10, "O5 7 5 7 M6 10 L11 15"],
  R: [9, "M0 14 L0 0 Q9 0 8 4 Q7 7 0 7 M3 7 L9 14"], S: [8, "M8 2 Q4 -1 1 3 Q1 6 5 7 Q9 9 7 12 Q4 15 0 12"], T: [10, "M0 0 L10 0 M5 0 L5 14"], U: [9, "M0 0 L0 9 Q1 14 5 14 Q9 14 9 9 L9 0"], V: [10, "M0 0 L5 14 L10 0"], W: [13, "M0 0 L3 14 L6 4 L10 14 L13 0"],
  X: [9, "M0 0 L9 14 M9 0 L0 14"], Y: [10, "M0 0 L5 7 L10 0 M5 7 L5 14"], Z: [9, "M0 0 L9 0 L0 14 L9 14"],
  0: [9, "O4.5 7 4.5 7"], 1: [5, "M0 4 L4 0 L4 14"], 2: [8, "M0 3 Q3 -1 7 2 Q9 6 0 14 L8 14"], 3: [8, "M0 1 Q8 -1 7 4 Q6 7 2 7 Q9 7 8 11 Q6 15 0 13"], 4: [9, "M6 14 L6 0 L0 10 L9 10"], 5: [8, "M8 0 L1 0 L0 6 Q8 4 8 9 Q7 15 0 13"], 6: [8, "M7 0 Q0 4 0 10 Q1 14 5 14 Q9 12 7 8 Q3 6 0 10"], 7: [8, "M0 0 L8 0 L3 14"], 8: [8, "O4 3.5 3.4 3.5 M4 7 Q8 8 8 11 Q6 14 4 14 Q0 14 0 11 Q1 7 4 7"], 9: [8, "M8 4 Q6 8 2 7 Q-1 4 2 1 Q6 -1 8 4 Q8 10 3 14"],
  "!": [2, "M1 0 L1 9 M1 13 L1 14"], "?": [8, "M0 3 Q3 -1 7 2 Q8 6 4 8 L4 10 M4 13 L4 14"], "-": [6, "M0 8 L6 8"], ".": [2, "M1 13 L1 14"], ",": [2, "M2 12 L0 16"], ":": [2, "M1 4 L1 5 M1 12 L1 13"], "'": [2, "M1 0 L0 3"], "+": [8, "M4 3 L4 11 M0 7 L8 7"], "&": [9, "M9 14 L1 4 Q1 0 4 0 Q7 1 5 5 Q-1 9 1 13 Q5 16 9 8"], "/": [6, "M6 0 L0 14"],
};
const OG = "M7 14 Q5 17 9 18", KR = "M4 -2 L7 -5";
const AKC = { Ą: ["A", OG], Ę: ["E", OG], Ć: ["C", KR], Ń: ["N", KR], Ó: ["O", KR], Ś: ["S", KR], Ź: ["Z", KR], Ż: ["Z", "M4 -4 L5 -3"], Ł: ["L", "M-2 9 L4 5"] };

function znak(c) { if (L[c]) return L[c]; if (AKC[c]) { const [b, a] = AKC[c]; return [L[b][0], L[b][1] + " " + a]; } const p = c.normalize("NFD")[0]; return L[p] ?? null; }
export const szerNapisu = (t) => { let w = 0; for (const c of t.toUpperCase()) w += c === " " ? 6 : (znak(c)?.[0] ?? -3) + 3; return Math.max(0, w - 3); };

// Napis jako kreski kredki; x,y = środek (albo lewy górny róg), h = wysokość liter, maxW = najwyższa szerokość.
export function napis(tekst, { x = 0, y = 0, h = 14, maxW = Infinity, kolor = "n", g = null, srodek = true } = {}) {
  const T = tekst.toUpperCase(), w0 = szerNapisu(T); let s = h / 14; if (w0 * s > maxW) s = maxW / w0;
  let cx = srodek ? x - (w0 * s) / 2 : x; const cy = srodek ? y - 7 * s : y, gr = g ?? Math.max(1.6, 2.1 * s), out = [];
  for (const c of T) {
    if (c === " ") { cx += 6 * s; continue; } const z = znak(c); if (!z) continue; let k = "M", nr = 0;
    out.push(`${kolor} ${gr.toFixed(1)} ` + z[1].replace(/([A-Z])|(-?\d*\.?\d+)/g, (m, lit) => { if (lit) { k = lit; nr = 0; return lit; } const v = +m, i = nr++; if (k === "O") return ((i === 0 ? cx : i === 1 ? cy : 0) + v * s).toFixed(1); return ((i % 2 ? cy : cx) + v * s).toFixed(1); }));
    cx += (z[0] + 3) * s;
  }
  return out;
}
