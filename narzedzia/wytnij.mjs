// Wycina rysunki z warstw PDF-a (zrodla/) do src/grafika/*.webp. Uruchom: npm run grafika
import sharp from "sharp"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."); const OUT = path.join(root, "src/grafika");
fs.mkdirSync(OUT, { recursive: true });
const TYLKO = process.argv[2] ? new RegExp(process.argv[2]) : null; // node narzedzia/wytnij.mjs "^dom$" wycina tylko pasujące
const warstwy = {};
const strony = TYLKO && process.argv[3] ? process.argv[3].split(",") : ["p1", "p2", "p3", "p4", "p5", "p6"];
for (const p of strony) {
  let im = sharp(path.join(root, "zrodla", `${p}-rysunki.png`), { limitInputPixels: false }); if (p === "p2") im = im.rotate(270);
  const { data, info } = await im.raw().toBuffer({ resolveWithObject: true }); warstwy[p] = { d: data, w: info.width, h: info.height };
}
const kolor = (r, g, b) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (mn > 200) return "bialy"; if (mx < 60) return "czarny"; if (r > 200 && g > 170) return "zolty"; if (r > 190 && g < 110) return "czerwony"; if (b > 130 && r < 110) return "niebieski"; if (g > 95 && r < 80 && b < 110) return "zielony"; if (r > 100 && b < 70 && g > 50) return "braz"; if (r > 105 && b > 110) return "fiolet"; return "szary"; };
const atlas = TYLKO ? JSON.parse(fs.readFileSync(path.join(OUT, "atlas.json"), "utf8")) : {};
// o: tylko/bez = lista kolorów, wymaz = [[x0,y0,x1,y1]] w pikselach strony, skala, x2 = powiększenie z nowym ziarnem, obrot
async function tnij(nazwa, p, x, y, w, h, o = {}) {
  if (TYLKO && !TYLKO.test(nazwa)) return;
  const L = warstwy[p]; x = Math.max(0, x); y = Math.max(0, y); w = Math.min(w, L.w - x); h = Math.min(h, L.h - y);
  const b = Buffer.alloc(w * h * 4); let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const s = ((y + j) * L.w + x + i) * 4, a = L.d[s + 3]; if (a < 6) continue; const r = L.d[s], g = L.d[s + 1], bl = L.d[s + 2];
    if (o.tylko || o.bez) { const k = kolor(r, g, bl); if (o.tylko && !o.tylko.includes(k)) continue; if (o.bez && o.bez.includes(k)) continue; }
    if (o.wymaz?.some(([a0, b0, a1, b1]) => x + i >= a0 && x + i < a1 && y + j >= b0 && y + j < b1)) continue;
    const t = (j * w + i) * 4; const zm = o.zamien && kolor(r, g, bl) === "czerwony" ? o.zamien : null; b[t] = zm ? zm[0] : r; b[t + 1] = zm ? zm[1] : g; b[t + 2] = zm ? zm[2] : bl; b[t + 3] = a; if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j;
  }
  if (o.ramka) { x0 = 0; y0 = 0; x1 = w - 1; y1 = h - 1; } // bez przycinania: zachowaj układ strony
  let im = sharp(b, { raw: { width: w, height: h, channels: 4 } }).extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 });
  let W = x1 - x0 + 1, H = y1 - y0 + 1;
  if (o.obrot) { const r = await im.png().toBuffer(); const q = await sharp(r).rotate(o.obrot, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).trim({ threshold: 4 }).png().toBuffer({ resolveWithObject: true }); im = sharp(q.data); W = q.info.width; H = q.info.height; }
  const skala = o.x2 || o.skala || 1;
  if (skala !== 1) { W = Math.round(W * skala); H = Math.round(H * skala); im = sharp(await im.png().toBuffer()).resize(W, H, { kernel: "lanczos3" }); }
  if (o.x2) { // powiększony rysunek dostaje świeże ziarno kredki
    const { data, info } = await im.raw().toBuffer({ resolveWithObject: true }); let z = 7; const los = () => ((z = (z * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < data.length; i += 4) { const a = data[i + 3] / 255; const v = (a - 0.34) * 2.1 + (los() - 0.5) * 0.75 * (a > 0.05 ? 1 : 0); data[i + 3] = Math.round(255 * Math.min(0.96, Math.max(0, v))); }
    im = sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } });
  }
  const f = path.join(OUT, nazwa + ".webp"); await im.webp({ quality: o.q ?? 80, alphaQuality: o.aq ?? 82, effort: 6 }).toFile(f);
  atlas[nazwa] = { w: W, h: H, x: x + x0, y: y + y0, pw: x1 - x0 + 1, ph: y1 - y0 + 1, kb: +(fs.statSync(f).size / 1024).toFixed(1) };
}
const bezBialego = { bez: ["bialy"] };
// — nagłówek (strona 1)
await tnij("logo", "p1", 955, 45, 600, 255, { ...bezBialego, x2: 1.8 });
await tnij("dziecko", "p1", 40, 95, 165, 285, { ...bezBialego, x2: 2, wymaz: [[180, 0, 400, 156]] });
await tnij("dzieckoZ", "p1", 40, 95, 165, 168, { ...bezBialego, x2: 1.6, wymaz: [[180, 0, 400, 156]], zamien: [37, 120, 63] });
await tnij("dzieckoCale", "p1", 40, 95, 165, 285, { ...bezBialego, x2: 2, wymaz: [[180, 0, 400, 156]], zamien: [37, 120, 63] });
await tnij("dom", "p1", 236, 78, 455, 298, { ...bezBialego, x2: 2, wymaz: [[0, 0, 518, 162]] });
await tnij("dym", "p1", 490, 0, 120, 90, { tylko: ["bialy"], x2: 2 });
await tnij("gorka", "p1", 1020, 312, 565, 82, { ...bezBialego, x2: 1.6 });
await tnij("kopce", "p1", 688, 330, 330, 60, { ...bezBialego, x2: 1.6 });
await tnij("bandyta1", "p1", 1716, 262, 92, 114, { ...bezBialego, x2: 2 });
await tnij("bandyta2", "p1", 1836, 258, 98, 122, { ...bezBialego, x2: 2 });
await tnij("furgonetka", "p1", 2008, 214, 264, 156, { ...bezBialego, x2: 2 });
await tnij("plot", "p1", 2280, 285, 200, 95, { ...bezBialego, x2: 1.6 });
await tnij("ksiezyc", "p1", 2284, 28, 118, 130, { ...bezBialego, x2: 2 });
await tnij("gwiazda", "p1", 2222, 24, 62, 48, { ...bezBialego, x2: 2 });
await tnij("naglowek", "p1", 0, 0, 2480, 392, { ramka: true, skala: 0.7 });
// — ozdoby i ikony
await tnij("choinka", "p1", 60, 556, 340, 490); await tnij("bombki", "p1", 2120, 430, 360, 416); await tnij("prezenty", "p1", 2040, 852, 400, 304);
await tnij("drukarka", "p1", 1124, 1290, 232, 258); await tnij("kredki", "p1", 1044, 1576, 252, 216); await tnij("kostka", "p1", 924, 1784, 248, 216);
await tnij("zamek", "p1", 1212, 2084, 292, 262, { wymaz: [[1212, 2318, 1420, 2400]] }); await tnij("plansza", "p1", 1368, 1320, 1112, 1396, { skala: 0.6, wymaz: [[1360, 2060, 1500, 2720], [1360, 2610, 2300, 2720]] });
await tnij("portret1", "p1", 1290, 2620, 316, 424); await tnij("portret2", "p1", 1606, 2628, 310, 380); await tnij("pytajnik", "p1", 1972, 2664, 188, 340);
await tnij("podpis", "p1", 2064, 3200, 416, 308);
await tnij("slonce", "p2", 504, 20, 224, 200); await tnij("torby", "p2", 552, 1044, 200, 200); await tnij("wiadro", "p2", 840, 1844, 330, 236); await tnij("polksiezyc", "p2", 1664, 44, 132, 160);
await tnij("lista", "p2", 1948, 992, 224, 244); await tnij("szkic", "p2", 0, 3012, 1304, 496, { skala: 0.7 });
await tnij("ptaszek1", "p2", 1720, 1216, 72, 108, { tylko: ["zielony"] }); await tnij("ptaszek2", "p2", 1912, 2812, 84, 112, { tylko: ["zielony"] });
await tnij("kreskaCzerw", "p2", 712, 2584, 152, 32); await tnij("kreskaNieb", "p2", 1564, 328, 268, 32);
await tnij("wybuch", "p3", 1544, 8, 224, 204); await tnij("czolgi", "p3", 620, 80, 530, 116);
await tnij("slad1", "p3", 1956, 3180, 90, 44, { obrot: 8 }); await tnij("slad2", "p3", 1828, 3164, 92, 48, { obrot: 14 }); await tnij("slad3", "p3", 1756, 3232, 84, 48, { obrot: 16 }); await tnij("slad4", "p3", 2220, 3204, 80, 64, { obrot: 36 });
await tnij("chmurka", "p4", 620, 0, 280, 130); await tnij("wykrzykniki", "p4", 1976, 40, 172, 160); await tnij("bazgrol", "p4", 1540, 112, 416, 84);
await tnij("usmiech", "p4", 784, 1596, 148, 120); await tnij("smutek", "p4", 1944, 1620, 132, 132); await tnij("falaZielona", "p4", 312, 1684, 260, 72); await tnij("falaCzerwona", "p4", 1544, 1608, 212, 72);
// — plan domu (strona 5): ściany i okna osobno od wejść i numerów
const mury = { tylko: ["braz", "niebieski"], ramka: true, skala: 0.75 };
await tnij("planPiwnica", "p5", 740, 190, 980, 540, mury); await tnij("planParter", "p5", 100, 910, 1620, 800, mury);
await tnij("planPietro", "p5", 80, 1860, 1640, 540, mury); await tnij("planPoddasze", "p5", 380, 2640, 1340, 420, mury);
for (const [l, x, y, w, h] of [["A", 1500, 85, 160, 120], ["B", 1355, 825, 140, 115], ["C", 485, 1100, 130, 110], ["D", 38, 1405, 105, 150], ["E", 1020, 1690, 140, 110], ["F", 1550, 1500, 140, 120]]) await tnij("wejscie" + l, "p5", x, y, w, h, { tylko: ["czerwony"] });
for (let n = 1; n <= 6; n++) { const [x, y] = [[1530, 980], [165, 1235], [680, 1235], [1160, 1225], [1530, 1220], [1175, 1475]][n - 1]; await tnij("nr" + n, "p5", x, y, 115, 115, { tylko: ["czarny"] }); }
await tnij("domekNaDrzewie", "p5", 1960, 2280, 300, 390, { tylko: ["braz"] }); await tnij("lina", "p5", 1540, 2440, 470, 270, { tylko: ["czarny"] });
// — karta gracza (strona 6)
await tnij("zegar", "p6", 1332, 264, 352, 284); await tnij("guzy", "p6", 2444, 452, 880, 104); await tnij("wykrzyk", "p6", 2616, 620, 640, 192);
await tnij("kolko1", "p6", 2764, 1004, 108, 84); await tnij("linia1", "p6", 432, 100, 572, 48); await tnij("linia2", "p6", 1020, 876, 932, 60); await tnij("linia3", "p6", 76, 1108, 924, 68); await tnij("linia4", "p6", 1072, 1224, 940, 44);
for (const [n, x, y, w, h] of [[1, 44, 1625, 562, 660], [2, 606, 1640, 570, 740], [3, 1170, 1590, 530, 760], [4, 1704, 1590, 548, 780], [5, 2256, 1610, 524, 720], [6, 2783, 1620, 612, 850]]) await tnij("kartka" + n, "p6", x, y, w, h);
await tnij("tasma", "p6", 1782, 1602, 332, 86);
await tnij("gwiazdki", "p1", 1580, 0, 620, 354, { tylko: ["bialy"], ramka: true, skala: 0.8 });
fs.writeFileSync(path.join(OUT, "atlas.json"), JSON.stringify(atlas, null, 1));
console.log(Object.keys(atlas).length, "rysunków,", Object.values(atlas).reduce((a, b) => a + b.kb, 0).toFixed(0), "KB");
