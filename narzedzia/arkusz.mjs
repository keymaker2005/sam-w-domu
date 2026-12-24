// Arkusz kontrolny wszystkich wyciętych rysunków: node narzedzia/arkusz.mjs <plik.png> [tło] [filtr]
import sharp from "sharp"; import fs from "node:fs";
const [, , out, tlo = "#c9ced6", filtr = ""] = process.argv; const A = JSON.parse(fs.readFileSync("src/grafika/atlas.json", "utf8"));
const naz = Object.keys(A).filter((n) => new RegExp(filtr).test(n)); const C = 190, K = 8, R = Math.ceil(naz.length / K); const war = [];
for (const [i, n] of naz.entries()) { const x = (i % K) * C, y = Math.floor(i / K) * C;
  const b = await sharp(`src/grafika/${n}.webp`).resize(C - 14, C - 34, { fit: "inside", withoutEnlargement: true }).png().toBuffer(); war.push({ input: b, left: x + 6, top: y + 4 });
  war.push({ input: Buffer.from(`<svg width="${C}" height="24"><text x="6" y="16" font-family="Arial" font-size="13" fill="#000">${n} ${A[n].w}×${A[n].h} ${A[n].kb}k</text></svg>`), left: x, top: y + C - 26 }); }
await sharp({ create: { width: C * K, height: C * R, channels: 3, background: tlo } }).composite(war).png().toFile(out);
