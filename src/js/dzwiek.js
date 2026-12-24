// dzwiek.js — muzyka i efekty liczone w przeglądarce (bez plików, bez sieci).
// Melodie z domeny publicznej: „Cicha noc" (Gruber, 1818), „Jingle Bells" (Pierpont, 1857),
// „Deck the Halls" i „We Wish You a Merry Christmas" (tradycyjne), „W grocie króla gór" (Grieg, 1875).
let ctx = null, glowny, muz, efekt, szum;
const stan = { efekty: true, muzyka: true, tempo: 1 };
let graj = null, zegar = null;

const POLTON = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const hz = (n) => { const [, l, z, o] = n.match(/^([A-G])([#b]?)(\d)$/); return 440 * 2 ** ((POLTON[l] + (z === "#" ? 1 : z === "b" ? -1 : 0) + (+o - 4) * 12 - 9) / 12); };

export function odblokuj() { // tylko z kliknięcia
  if (!ctx) {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    try { ctx = new A(); } catch { return; }
    const komp = ctx.createDynamicsCompressor(); komp.threshold.value = -14; komp.ratio.value = 5; komp.connect(ctx.destination);
    glowny = ctx.createGain(); glowny.gain.value = 1.8; glowny.connect(komp);
    muz = ctx.createGain(); muz.gain.value = stan.muzyka ? 0.34 : 0; muz.connect(glowny);
    efekt = ctx.createGain(); efekt.gain.value = stan.efekty ? 0.9 : 0; efekt.connect(glowny);
    szum = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = szum.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
}
export const ustaw = (co, wl) => { stan[co] = wl; if (!ctx) return; const g = co === "muzyka" ? muz : efekt; g.gain.setTargetAtTime(wl ? (co === "muzyka" ? 0.34 : 0.9) : 0, ctx.currentTime, 0.08); };
export const jest = (co) => stan[co];
if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => { if (!ctx) return; if (document.hidden) ctx.suspend().catch(() => {}); else ctx.resume().catch(() => {}); });

// ── instrumenty ──
function nuta(t, f, dl, { typ = "sine", gl = 0.3, atak = 0.004, wyj = muz, opad = null, do_ = null, filtr = null } = {}) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t); if (do_) o.frequency.exponentialRampToValueAtTime(Math.max(20, do_), t + dl);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gl, t + atak); g.gain.exponentialRampToValueAtTime(0.0001, t + atak + (opad ?? dl));
  let k = o; if (filtr) { const q = ctx.createBiquadFilter(); q.type = "lowpass"; q.frequency.value = filtr; o.connect(q); k = q; } k.connect(g); g.connect(wyj); o.start(t); o.stop(t + atak + (opad ?? dl) + 0.05);
}
function szumek(t, dl, { typ = "bandpass", f = 3000, q = 1, gl = 0.2, atak = 0.004, wyj = efekt, do_ = null } = {}) {
  const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = szum; s.loop = true; b.type = typ; b.frequency.setValueAtTime(f, t); if (do_) b.frequency.exponentialRampToValueAtTime(do_, t + dl); b.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gl, t + atak); g.gain.exponentialRampToValueAtTime(0.0001, t + dl); s.connect(b); b.connect(g); g.connect(wyj); s.start(t, Math.random()); s.stop(t + dl + 0.05);
}
const pozytywka = (t, f, dl, gl = 0.3) => { nuta(t, f, dl, { gl, opad: 1.5 }); nuta(t, f * 3, dl, { gl: gl * 0.18, opad: 0.5 }); nuta(t, f * 5.4, dl, { gl: gl * 0.06, opad: 0.18 }); };
const pizz = (t, f, dl, gl = 0.32) => { nuta(t, f, dl, { typ: "triangle", gl, opad: 0.24, filtr: 1500 }); nuta(t, f * 2, dl, { gl: gl * 0.2, opad: 0.1 }); };
const bas = (t, f, dl, gl = 0.3) => nuta(t, f, dl, { typ: "triangle", gl, opad: 0.34, filtr: 700 });
const dzwonki = (t, gl = 0.035) => { for (const [d, k] of [[0, 1], [0.03, 0.6]]) szumek(t + d, 0.07, { typ: "highpass", f: 7500, gl: gl * k, wyj: muz }); };

// ── utwory: [nuta, ćwierćnuty] ──
const N = (t) => t.trim().split(/\s+/).map((x) => { const [n, d] = x.split(":"); return [n === "-" ? null : n, +d]; });
const UTWORY = {
  cicha: { bpm: 84, takt: 3, inst: pozytywka, okt: 1, akordy: "C C C C G G C C F F C C F F C C G G C C C G C C".split(" "),
    mel: N("G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:3 -:3") },
  jingle: { bpm: 168, takt: 4, inst: pizz, okt: 1, dzwonki: true, akordy: "C C C F F G G C C C C F F G G C C C C C F C D G C C C C F C G C".split(" "),
    mel: N("G3:1 E4:1 D4:1 C4:1 G3:3 G3:.5 G3:.5 G3:1 E4:1 D4:1 C4:1 A3:4 A3:1 F4:1 E4:1 D4:1 B3:4 G4:1 G4:1 F4:1 D4:1 E4:4 G3:1 E4:1 D4:1 C4:1 G3:4 G3:1 E4:1 D4:1 C4:1 A3:3 A3:1 A3:1 F4:1 E4:1 D4:1 G4:1 G4:1 G4:1 G4:1 A4:1 G4:1 F4:1 D4:1 C4:2 G4:2 E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 G4:1 G4:1 F4:1 D4:1 C4:4") },
  deck: { bpm: 132, takt: 4, inst: pizz, okt: 1, akordy: "C C G G C C G G G C G D C C F G".split(" "),
    mel: N("G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 D4:1.5 E4:.5 F4:1 D4:1 E4:1.5 F4:.5 G4:1 D4:1 E4:.5 F#4:.5 G4:1 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2 G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 A4:.5 A4:.5 A4:.5 A4:.5 G4:1.5 F4:.5 E4:1 D4:1 C4:2") },
  grota: { bpm: 104, takt: 4, inst: pizz, okt: 0, skradanie: true, akordy: "B B B B F# F# F# F#".split(" "),
    mel: N("B2:.5 C#3:.5 D3:.5 E3:.5 F#3:.5 D3:.5 F#3:1 F3:.5 C#3:.5 F3:1 E3:.5 C3:.5 E3:1 B2:.5 C#3:.5 D3:.5 E3:.5 F#3:.5 D3:.5 F#3:.5 B3:.5 A3:.5 F#3:.5 D3:.5 F#3:.5 A3:2 F#3:.5 G#3:.5 A#3:.5 B3:.5 C#4:.5 A#3:.5 C#4:1 D4:.5 A#3:.5 D4:1 C#4:.5 A#3:.5 C#4:1 F#3:.5 G#3:.5 A#3:.5 B3:.5 C#4:.5 A#3:.5 C#4:1 D4:.5 A#3:.5 D4:1 C#4:2") },
  wesolych: { bpm: 176, takt: 3, przed: 1, inst: pozytywka, okt: 1, dzwonki: true, akordy: "G C A D B E C G G D A D G G C G".split(" "),
    mel: N("D4:1 G4:1 G4:.5 A4:.5 G4:.5 F#4:.5 E4:1 E4:1 E4:1 A4:1 A4:.5 B4:.5 A4:.5 G4:.5 F#4:1 D4:1 D4:1 B4:1 B4:.5 C5:.5 B4:.5 A4:.5 G4:1 E4:1 D4:.5 D4:.5 E4:1 A4:1 F#4:1 G4:2 D4:1 G4:1 G4:1 G4:1 F#4:2 F#4:1 G4:1 F#4:1 E4:1 D4:2 A4:1 B4:1 A4:1 G4:1 D5:1 D4:1 D4:.5 D4:.5 E4:1 A4:1 F#4:1 G4:2") },
  smutna: { bpm: 76, takt: 4, inst: pozytywka, okt: 1, akordy: "A A A A D A E E A A A A D A E A".split(" "), moll: true,
    mel: N("C5:1 C5:1 C5:2 C5:1 C5:1 C5:2 C5:1 E5:1 A4:1.5 B4:.5 C5:4 D5:1 D5:1 D5:1.5 D5:.5 D5:1 C5:1 C5:1 C5:.5 C5:.5 C5:1 B4:1 B4:1 C5:1 B4:2 E5:2 C5:1 C5:1 C5:2 C5:1 C5:1 C5:2 C5:1 E5:1 A4:1.5 B4:.5 C5:4 D5:1 D5:1 D5:1.5 D5:.5 D5:1 C5:1 C5:1 C5:.5 C5:.5 E5:1 E5:1 D5:1 B4:1 A4:4") },
};

export function muzyka(nazwa, { raz = false } = {}) {
  if (graj?.nazwa === nazwa) return; graj = nazwa ? { nazwa, raz, u: UTWORY[nazwa], i: 0, t: 0, takt: 0, tt: 0 } : null; clearInterval(zegar); zegar = null; if (graj && ctx) start();
}
export const tempo = (x) => { stan.tempo = x; };
function start() { graj.t = graj.tt = ctx.currentTime + 0.15; if (graj.u.przed) graj.tt += (graj.u.przed * 60) / (graj.u.bpm * stan.tempo); zegar = setInterval(krok, 60); }
export function wznow() { if (graj && ctx && !zegar) start(); }
function krok() {
  if (!graj || !ctx || ctx.state !== "running") return; const { u } = graj, teraz = ctx.currentTime; if (graj.t < teraz - 0.5) { const d = teraz + 0.1 - graj.t; graj.t += d; graj.tt += d; }
  const beat = () => 60 / (u.bpm * (graj.nazwa === "grota" ? stan.tempo : 1));
  while (graj && graj.t < teraz + 0.25) {
    if (graj.i >= u.mel.length) { if (graj.raz) { clearInterval(zegar); zegar = null; graj = null; return; } graj.i = 0; const p = beat() * (graj.nazwa === "grota" ? 0 : 2); graj.t += p; graj.tt = graj.t + (u.przed ? u.przed * beat() : 0); graj.takt = 0; }
    const [n, d] = u.mel[graj.i++]; if (n) u.inst(graj.t, hz(n) * 2 ** u.okt, d * beat()); graj.t += d * beat();
  }
  while (graj && graj.takt < u.akordy.length && graj.tt < teraz + 0.25) {
    const a = u.akordy[graj.takt], f = hz(a + "2"), b = beat(), moll = u.moll || (graj.nazwa === "wesolych" && a === "E");
    if (u.skradanie) { for (let k = 0; k < 4; k++) bas(graj.tt + k * b, k % 2 ? f * 1.4983 / (f > 90 ? 2 : 1) : f / (f > 90 ? 2 : 1), b, 0.2); }
    else if (u.takt === 3) { bas(graj.tt, f, b, 0.17); for (const k of [1, 2]) { pizz(graj.tt + k * b, f * 2 * (moll ? 1.189 : 1.26), b, 0.07); pizz(graj.tt + k * b, f * 2 * 1.498, b, 0.07); } }
    else for (const [k, m] of [[0, 1], [1, 2.52], [2, 1.498], [3, 2.52]]) bas(graj.tt + k * b, f * (m === 2.52 && moll ? 2.378 : m), b, k % 2 ? 0.08 : 0.17);
    if (u.dzwonki) for (let k = 0; k < u.takt; k++) dzwonki(graj.tt + k * b); graj.tt += u.takt * b; graj.takt++;
  }
}

// ── efekty ──
const E = {
  klik: (t) => { szumek(t, 0.04, { f: 2400, q: 2, gl: 0.16 }); nuta(t, 420, 0.05, { wyj: efekt, gl: 0.08, do_: 260 }); },
  kreska: (t, ms = 350) => { const n = Math.max(1, Math.round(ms / 95)); for (let i = 0; i < n; i++) szumek(t + i * 0.095, 0.1, { f: 2600 + (i % 2 ? 1500 : 0) + Math.random() * 500, q: 0.9, gl: 0.11, atak: 0.02, do_: i % 2 ? 2700 : 4200 }); },
  kostka: (t) => { for (const d of [0, 0.07, 0.13, 0.22, 0.29, 0.4, 0.47, 0.6]) { szumek(t + d, 0.045, { f: 1500 + Math.random() * 900, q: 3, gl: 0.36 }); nuta(t + d, 260 + Math.random() * 160, 0.04, { wyj: efekt, typ: "triangle", gl: 0.14 }); } },
  stop: (t) => { szumek(t, 0.06, { f: 900, q: 2, gl: 0.4 }); nuta(t, 190, 0.09, { wyj: efekt, typ: "triangle", gl: 0.26, do_: 120 }); },
  krok: (t) => { szumek(t, 0.07, { typ: "lowpass", f: 340, gl: 0.42 }); nuta(t, 92, 0.08, { wyj: efekt, gl: 0.26, do_: 58 }); if (Math.random() < 0.18) nuta(t + 0.02, 330 + Math.random() * 90, 0.2, { wyj: efekt, typ: "sawtooth", gl: 0.012, do_: 430 }); },
  guz: (t) => { nuta(t, 520, 0.16, { wyj: efekt, typ: "square", gl: 0.12, do_: 90, filtr: 1800 }); szumek(t, 0.12, { typ: "lowpass", f: 900, gl: 0.7 }); nuta(t + 0.12, 210, 0.5, { wyj: efekt, gl: 0.3, do_: 540 }); for (const [i, f] of [1318, 1568, 2093].entries()) nuta(t + 0.3 + i * 0.09, f, 0.3, { wyj: efekt, gl: 0.09 }); },
  pudlo: (t) => { nuta(t, 311, 0.28, { wyj: efekt, typ: "sawtooth", gl: 0.11, do_: 294, filtr: 900 }); nuta(t + 0.27, 277, 0.6, { wyj: efekt, typ: "sawtooth", gl: 0.12, do_: 196, filtr: 800 }); },
  wkurz: (t) => { for (let i = 0; i < 5; i++) nuta(t + i * 0.055, 105 + i * 9, 0.08, { wyj: efekt, typ: "sawtooth", gl: 0.15, filtr: 620 }); },
  csss: (t) => { szumek(t, 0.9, { typ: "highpass", f: 4800, gl: 0.1, atak: 0.14 }); },
  strona: (t) => { szumek(t, 0.24, { f: 900, q: 0.7, gl: 0.2, atak: 0.05, do_: 3800 }); },
  tasma: (t) => { szumek(t, 0.3, { typ: "highpass", f: 2200, gl: 0.16, atak: 0.02, do_: 5200 }); },
  kasa: (t) => { nuta(t, 1865, 0.5, { wyj: efekt, gl: 0.16 }); nuta(t + 0.07, 2489, 0.7, { wyj: efekt, gl: 0.16 }); szumek(t + 0.16, 0.16, { f: 600, gl: 0.3 }); },
  tak: (t) => { nuta(t, 784, 0.12, { wyj: efekt, typ: "triangle", gl: 0.14 }); nuta(t + 0.08, 1175, 0.22, { wyj: efekt, typ: "triangle", gl: 0.14 }); },
  nie: (t) => { nuta(t, 233, 0.12, { wyj: efekt, typ: "triangle", gl: 0.2 }); nuta(t + 0.1, 175, 0.2, { wyj: efekt, typ: "triangle", gl: 0.2 }); },
  mlotek: (t) => { for (const d of [0, 0.2, 0.4]) { szumek(t + d, 0.05, { f: 1900, q: 3, gl: 0.42 }); nuta(t + d, 330, 0.07, { wyj: efekt, typ: "triangle", gl: 0.24, do_: 190 }); } },
  dzwonek: (t) => { nuta(t, 659, 0.9, { wyj: efekt, gl: 0.26 }); nuta(t, 1318, 0.5, { wyj: efekt, gl: 0.07 }); nuta(t + 0.42, 523, 1.2, { wyj: efekt, gl: 0.26 }); },
  pstryk: (t) => { for (const d of [0, 0.28, 0.6]) szumek(t + d, 0.02, { f: 3200, q: 5, gl: 0.5 }); },
  woda: (t) => { szumek(t, 1.5, { typ: "lowpass", f: 700, gl: 0.3, atak: 0.3 }); for (let i = 0; i < 9; i++) nuta(t + 0.1 + i * 0.14, 280 + Math.random() * 380, 0.09, { wyj: efekt, gl: 0.09, do_: 720 + Math.random() * 300 }); },
  drzwi: (t) => { nuta(t, 190, 0.7, { wyj: efekt, typ: "sawtooth", gl: 0.035, do_: 330, filtr: 1400 }); szumek(t + 0.7, 0.1, { typ: "lowpass", f: 420, gl: 0.5 }); },
  zegar: (t) => { for (const d of [0, 0.7, 1.4]) { nuta(t + d, 392, 1.4, { wyj: efekt, gl: 0.22 }); nuta(t + d, 988, 0.7, { wyj: efekt, gl: 0.06 }); } },
  syrena: (t) => { for (let i = 0; i < 5; i++) { nuta(t + i * 0.5, 660, 0.25, { wyj: efekt, typ: "triangle", gl: 0.2, opad: 0.28 }); nuta(t + i * 0.5 + 0.25, 880, 0.25, { wyj: efekt, typ: "triangle", gl: 0.2, opad: 0.28 }); } },
  przyneta: (t) => { for (let i = 0; i < 8; i++) nuta(t + i * 0.06, i % 2 ? 1760 : 1480, 0.05, { wyj: efekt, typ: "square", gl: 0.05, filtr: 3800 }); },
  zly: (t) => { for (const [i, f] of [392, 370, 349, 330].entries()) nuta(t + i * 0.34, f, i === 3 ? 1.1 : 0.3, { wyj: efekt, typ: "sawtooth", gl: 0.12, filtr: 1000, do_: i === 3 ? 285 : f * 0.985 }); },
};
export function dzwiek(nazwa, arg) { if (!ctx || !stan.efekty || ctx.state !== "running") return; try { E[nazwa]?.(ctx.currentTime + 0.01, arg); } catch { /* dźwięk nigdy nie zatrzymuje gry */ } }
export const NAZWY = { efekty: Object.keys(E), utwory: Object.keys(UTWORY) };

// Do testów: gra utwór lub efekt do pamięci i zwraca próbki.
export async function nagraj(nazwa, sek, czyUtwor) {
  const stary = [ctx, glowny, muz, efekt, szum, graj, zegar]; const off = new OfflineAudioContext(1, 44100 * sek, 44100); ctx = off; glowny = off.createGain(); glowny.gain.value = 0.85; glowny.connect(off.destination);
  muz = off.createGain(); muz.gain.value = 0.34; muz.connect(glowny); efekt = off.createGain(); efekt.gain.value = 0.9; efekt.connect(glowny); szum = off.createBuffer(1, 88200, 44100); const d = szum.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  if (czyUtwor) { const u = UTWORY[nazwa]; let t = 0.1; const b = 60 / u.bpm; for (const [n, k] of u.mel) { if (t > sek) break; if (n) u.inst(t, hz(n) * 2 ** u.okt, k * b); t += k * b; } } else E[nazwa](0.05);
  const buf = await off.startRendering(); [ctx, glowny, muz, efekt, szum, graj, zegar] = stary; return buf.getChannelData(0);
}
export const dlugoscUtworu = (n) => { const u = UTWORY[n], s = u.mel.reduce((a, [, d]) => a + d, 0) - (u.przed || 0); return { cwiercnuty: s, taktyMelodii: s / u.takt, akordy: u.akordy.length }; };
