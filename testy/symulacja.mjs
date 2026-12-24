import { partia } from "./bot.mjs"; import { TYPY } from "../src/js/silnik.js";
const N = Number(process.argv[2] || 20000);
for (const styl of ["rozsadny", "losowy"]) {
  const p = {}; let dobre = 0, tury = 0, guzy = 0, maxT = 0; const rozkl = Array(7).fill(0);
  for (let i = 0; i < N; i++) { const s = partia(i + 1, { styl }); dobre += s.final.dobry; tury += s.tura; maxT = Math.max(maxT, s.tura); guzy += s.guzy; rozkl[s.guzy]++; p[s.final.powod] = (p[s.final.powod] || 0) + 1; }
  console.log(`${styl}: wygrane ${(100 * dobre / N).toFixed(1)}%, tur śr. ${(tury / N).toFixed(1)} (max ${maxT}), Guzów śr. ${(guzy / N).toFixed(2)}`);
  console.log("  powody:", Object.entries(p).map(([k, v]) => `${k} ${(100 * v / N).toFixed(1)}%`).join(", "), "| Guzy 0–6:", rozkl.map((x) => (100 * x / N).toFixed(0) + "%").join(" "));
  console.log("  wg bandytów:", [...TYPY, null].map((typ) => { let d = 0; for (let i = 0; i < N / 5; i++) d += partia(i + 7, { styl, typ }).final.dobry; return `${typ ?? "własni"} ${(100 * d / (N / 5)).toFixed(0)}%`; }).join(", "));
}
