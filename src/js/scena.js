// scena.js — ilustracje finałów: nowe kreski razem z oryginalnymi rysunkami z PDF-a.
import * as K from "./kredka.js";
import { rozwin, SCENY } from "./rysunki.js";
import { obraz } from "./zasoby.js";

export const POLE = [320, 180];

// Dzieli opis na etapy: ciągi kresek i obrazki, w kolejności rysowania.
function etapy(opis, skala, ziarno) {
  const out = [];
  for (const o of opis) {
    if (o[0] === "%") { const [, n, x, y, w] = o.match(/^%(\w+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+([\d.]+)$/); out.push({ obraz: n, x: +x * skala, y: +y * skala, w: +w * skala }); continue; }
    const kr = K.kreski(rozwin([o]), { skala, ziarno: ziarno + out.length, drzenie: 0.7 });
    const ost = out[out.length - 1]; if (ost?.kr) ost.kr.push(...kr); else out.push({ kr });
  }
  for (const e of out) e.dl = e.kr ? K.dlugosc(e.kr) : 260 * skala;
  return out;
}

export async function narysujScene(ctx, opis, { skala = 1, dpr = 1, ziarno = 1 } = {}) {
  for (const e of etapy(opis, skala, ziarno)) {
    if (e.kr) K.naloz(ctx, e.kr, { dpr }); else { const im = await obraz(e.obraz); ctx.save(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.drawImage(im, e.x, e.y, e.w, (e.w * im.naturalHeight) / im.naturalWidth); ctx.restore(); }
  }
}

// Scena rysuje się na oczach gracza; ms <= 0 = od razu.
export async function rysujScene(canvas, dobry, nr, ms) {
  const opis = SCENY[dobry ? "dobry" : "zly"][nr - 1], dpr = canvas.dpr, ctx = canvas.getContext("2d"), skala = canvas.width / dpr / POLE[0];
  const et = etapy(opis, skala, nr * 13); await Promise.all(et.filter((e) => e.obraz).map(async (e) => (e.im = await obraz(e.obraz))));
  const suma = et.reduce((s, e) => s + e.dl, 0);
  const wklej = (e, p) => { ctx.save(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = p; ctx.drawImage(e.im, e.x, e.y, e.w, (e.w * e.im.naturalHeight) / e.im.naturalWidth); ctx.restore(); };
  if (ms <= 0) { for (const e of et) e.kr ? K.naloz(ctx, e.kr, { dpr }) : wklej(e, 1); return; }
  const tlo = document.createElement("canvas"); tlo.width = canvas.width; tlo.height = canvas.height; const tc = tlo.getContext("2d");
  for (const e of et) {
    const t0 = performance.now(), czas = Math.max(90, (ms * e.dl) / suma);
    await new Promise((ok) => { const f = (t) => { const p = canvas.isConnected ? Math.min(1, (t - t0) / czas) : 1; ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(tlo, 0, 0); e.kr ? K.naloz(ctx, e.kr, { dpr, postep: p, dl: e.dl }) : wklej(e, p); p < 1 ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); });
    tc.clearRect(0, 0, tlo.width, tlo.height); tc.drawImage(canvas, 0, 0);
  }
}
