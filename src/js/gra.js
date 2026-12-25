// gra.js — przebieg partii: ekrany, przygotowania, bitwa, finał. Zasady liczy silnik.js.
import * as S from "./silnik.js";
import * as T from "./tresc.js";
import * as K from "./kredka.js";
import { h, guzik, pole, opisz, kostka, k6, losowa, okno, ikona, blok, licznik, pasekWynikow, dymek, toast, czekaj, malyRuch, ramka, kredkowy, ikonaKostki } from "./ui.js";
import { planDomu, odcinki, odcinkiWejscia } from "./plan.js";
import { portretLosowy, R_PULAPKI, zielona } from "./rysunki.js";
import { rysujScene } from "./scena.js";
import { img, ATLAS } from "./zasoby.js";
import { pamiatka } from "./pamiatka.js";
import { zasady } from "./zasady.js";
import * as D from "./dzwiek.js";

const { AUTOR, POKOJE_T, PRZEDMIOTY, PULAPKI, LINIE, wstaw } = T;
let s = null, bieg = 0, plan = null, P = null; // s: stan partii, bieg: numer uruchomionego przebiegu, P: pole gry
const kartka = () => document.getElementById("kartka");
const z = (l) => l[losowa(l.length)];
const wielka = (t) => t[0].toUpperCase() + t.slice(1);

// ── pamięć przeglądarki (może jej nie być) ──
const MAG = { czytaj(k) { try { return JSON.parse(localStorage.getItem("samwdomu." + k)); } catch { return null; } }, pisz(k, v) { try { v === null ? localStorage.removeItem("samwdomu." + k) : localStorage.setItem("samwdomu." + k, JSON.stringify(v)); } catch { /* bez zapisu też gramy */ } } };
const zapisz = () => { if (s) MAG.pisz("partia", s); };
export const ust = { szybko: false, ...(MAG.czytaj("ust") ?? {}) };
const zapiszUst = () => MAG.pisz("ust", { ...ust, muzyka: D.jest("muzyka"), efekty: D.jest("efekty") });
for (const k of ["muzyka", "efekty"]) if (ust[k] === false) D.ustaw(k, false);
const album = () => { const a = MAG.czytaj("album") ?? {}, l = (x) => (Array.isArray(x) ? [...new Set(x.filter((n) => n >= 1 && n <= 6))] : []); return { dobry: l(a.dobry), zly: l(a.zly), partie: +a.partie || 0, wygrane: +a.wygrane || 0 }; };
// Zapis bywa uszkodzony albo z innej wersji: wtedy lepiej zacząć od nowa niż pokazać pustą stronę.
function wczytajPartie() {
  const q = MAG.czytaj("partia"), ob = (x) => x && typeof x === "object" && !Array.isArray(x), wz = S.nowyStan(); if (!ob(q) || q.wersja !== wz.wersja || !FAZY.includes(q.faza)) return null;
  for (const k of Object.keys(wz)) if (wz[k] !== null && (Array.isArray(wz[k]) ? !Array.isArray(q[k]) : ob(wz[k]) ? !ob(q[k]) : typeof q[k] !== typeof wz[k])) return null;
  if (["bitwa", "final"].includes(q.faza) && !S.POKOJE[q.kryjowka]) return null; if (q.faza === "final" && !(q.final?.nr >= 1 && q.final.nr <= 6)) return null; return { ...wz, ...q };
}
const FAZY = ["postac", "powod", "bandyci", "poranek", "poludnie", "przygotowania", "kryjowka", "bitwa", "final"];
// Przerwany przebieg (wyjście do tytułu, nowa partia) nie może już niczego rysować ani zapisywać.
const STOP = Symbol("przerwane");
const zywy = (moj) => { if (moj !== bieg) throw STOP; };
const przebieg = (f) => async (...a) => { try { return await f(...a); } catch (e) { if (e !== STOP) throw e; } };

// ── drobiazgi ──
const nazwaP = (p) => p.nazwa ?? PRZEDMIOTY[p.id]?.kr ?? "coś";
const tekstP = (p) => (p.id === "wlasny" ? T.WLASNY_PRZEDMIOT : PRZEDMIOTY[p.id]);
const ikonaP = (p) => "p-" + p.id;
const imiona = () => ({ A: wielka(s.bandyci.imiona[0] || "Pierwszy"), B: wielka(s.bandyci.imiona[1] || "Drugi") });
// Linia narracji wraca dopiero, gdy padną wszystkie inne z tej samej listy.
const bylo = new WeakMap();
const kolejna = (l) => { let u = bylo.get(l) ?? []; if (u.length >= l.length) u = l.length > 1 ? u.slice(-1) : []; const w = l.map((_, i) => i).filter((i) => !u.includes(i)), i = z(w); bylo.set(l, [...u, i]); return l[i]; };
const L = (t, dod = {}) => wstaw(Array.isArray(t) ? kolejna(t) : t, { ...imiona(), ...dod });
const godzinaP = () => `${15 + s.godzina}:00`;
const godzinaB = () => { const m = Math.min(s.tura, 40) * 10; return `${String((21 + Math.floor(m / 60)) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };
// moje: słowa gracza (na niebiesko i zawsze na pamiątce); reszta to krótkie hasła, które dopisuje gra
function notuj(t, g = null, moje = false) { s.dziennik.push({ g: g ?? (s.faza === "przygotowania" ? godzinaP() : godzinaB()), t, ...(moje ? { m: 1 } : {}) }); zapisz(); P?.notatki?.(); }
const wpis = (n) => h("li" + (n.m ? ".moje" : ""), {}, h("b", {}, n.g), " " + n.t);
let ostatniRuch = Date.now(); for (const n of ["pointerdown", "pointermove", "keydown"]) addEventListener(n, () => (ostatniRuch = Date.now()), { passive: true });
setInterval(() => { if (s?.sek >= 0 && s.faza !== "final" && document.body.dataset.ekran !== "tytul" && document.visibilityState === "visible" && Date.now() - ostatniRuch < 120000) s.sek += 1; }, 1000);
const akapity = (l) => l.map((t) => h("p", { html: t }));
const tempo = () => globalThis.__TEMPO__ ?? (ust.szybko || malyRuch() ? 0.35 : 1);

function ekran(nazwa, ...dz) {
  document.body.dataset.ekran = nazwa; const k = kartka(); if (plan && nazwa !== "pole") { plan.zniszcz(); plan = null; P = null; }
  const e = h("section.ekran", { class: "ekran-" + nazwa }, dz); k.replaceChildren(e); window.scrollTo(0, 0); k.scrollTop = 0; return e;
}
const naglowek = (t, grafika, kl = "") => h("h2.naglowek", { class: kl }, h("span", {}, t), grafika ? img(grafika, "przy-naglowku") : null);
const dalej = (t, klik, wyl = false) => guzik(t, { rodzaj: "glowny", klik, wyl, kl: "dalej" });
const naDol = (...dz) => h("div.na-dol", {}, dz);

// ───────── TYTUŁ ─────────
export function tytul() {
  bieg++; const zap = wczytajPartie(), a = album(), ile = a.dobry.length + a.zly.length; ustawNiebo("noc");
  const A = (n, bx, by, bw, bh, kl = "") => { const q = ATLAS[n], i = img(n, kl); i.style.cssText = `left:${((q.x - bx) / bw) * 100}%;top:${((q.y - by) / bh) * 100}%;width:${(q.pw / bw) * 100}%`; return i; };
  const lina = K.plotno(700, 90); lina.className = "sznurek"; K.naloz(lina.getContext("2d"), K.kreski(["c 2.6 M147 62 Q330 78 420 52 Q470 38 494 20"], { ziarno: 4 }), { dpr: lina.dpr });
  const dymy = [0, 1, 2].map((i) => { const c = K.obrazek([`w 9 M50 94 Q${30 + i * 20} 78 ${54 - i * 6} 60 Q${70 - i * 8} 44 ${46 + i * 4} 28 Q40 16 ${56 - i * 5} 6`], 60, { ziarno: i }); c.className = "dymek dymek" + i; return c; });
  const grajNowa = () => { D.odblokuj(); D.muzyka("cicha"); D.wznow(); if (zap && zap.faza !== "final") okno("Zacząć od nowa?", h("div", {}, h("p", {}, "Masz rozpoczętą partię. Nowa zajmie jej miejsce."), naDol(guzik("Wracam do tamtej", { klik: wczytaj }), guzik("Zaczynam nową", { rodzaj: "glowny", klik: () => { document.querySelector(".okno")?.remove(); nowa(); } }))), { szer: 460 }); else nowa(); };
  const wczytaj = () => { document.querySelector(".okno")?.remove(); D.odblokuj(); wznowPartie(zap); };
  const e = ekran("tytul",
    h("div.scena-tytul", {}, h("canvas.platki", { "aria-hidden": "true" }), h("button.menu-rog", { type: "button", "aria-label": "Menu: dźwięk i ustawienia", title: "Menu", onclick: () => { D.odblokuj(); D.dzwiek("klik"); menu(); } }, ikona(D.jest("muzyka") || D.jest("efekty") ? "dzwiek" : "cisza", 26)), h("h1", {}, img("logo", "logo", "SAM w DOMu")),
      h("div.diorama", { "aria-hidden": "true" }, h("div.gr-dom", {}, A("dom", 40, 78, 650, 300), A("dziecko", 40, 78, 650, 300, "dziecko"), lina, h("div.komin", {}, dymy)), h("div.gr-auto", {}, A("furgonetka", 2008, 210, 472, 170), A("plot", 2008, 210, 472, 170)), h("div.gr-bandyci", {}, img("bandyta1"), img("bandyta2"))),
      h("div.zaspa", { "aria-hidden": "true" }, h("canvas.zaspa-brzeg"))),
    h("div.menu-tytul", {}, zap && zap.faza !== "final" ? guzik("Gram dalej", { rodzaj: "glowny", klik: wczytaj, opis: zap.postac.imie ? `${zap.postac.imie}, ${opisFazy(zap)}` : opisFazy(zap) }) : null, guzik(zap && zap.faza !== "final" ? "Nowa partia" : "Zagraj", { rodzaj: zap && zap.faza !== "final" ? "zwykly" : "glowny", klik: grajNowa }), h("div.menu-male", {}, guzik("Zasady", { ik: "ksiazka", klik: () => zasady() }), guzik("Album finałów", { ik: "medal", opis: `${ile} z 12`, klik: oknoAlbumu }), zap?.faza === "final" ? guzik("Ostatni finał", { ik: "zeszyt", opis: "plan i pamiątka", klik: () => { D.odblokuj(); wznowPartie(zap); } }) : null)),
    h("p.autor", {}, h("span", {}, "Gra, zasady i rysunki: ", h("b", {}, "jaszkin")), img("podpis", "podpis", "podpis autora"), h("span", {}, "Wersja cyfrowa papierowej gry na jedną osobę.")));
  zaspa(e.querySelector(".zaspa-brzeg")); platki(e.querySelector(".platki"));
}
const opisFazy = (q) => ({ postac: "początek", powod: "początek", bandyci: "początek", poranek: "poranek", poludnie: "zakupy", przygotowania: `przygotowania, ${15 + q.godzina}:00`, kryjowka: "szukam kryjówki", bitwa: `bitwa, Guzy: ${q.guzy}` })[q.faza] ?? "";

function zaspa(c) { const m = () => { const w = c.clientWidth, hh = c.clientHeight; if (!w || c._w === w) return; c._w = w; const d = Math.min(2, K.DPR()); c.width = w * d; c.height = hh * d; const g = c.getContext("2d"), l = [], fala = (x) => hh * 0.45 + Math.sin(x / 130) * hh * 0.18 + Math.sin(x / 47 + 1) * hh * 0.07; for (let r = 0; r < 5; r++) { let q = `w 15 M-10 ${(fala(0) + r * 13).toFixed(0)}`; for (let x = 20; x <= w + 40; x += 34) q += ` L${x} ${(fala(x) + r * 13 + (x % 68 ? 4 : -4)).toFixed(0)}`; l.push(q); } K.naloz(g, K.kreski(l, { ziarno: 8 }), { dpr: d }); }; new ResizeObserver(m).observe(c); m(); }
function platki(c) { // śnieg w zwolnionym, „poklatkowym" ruchu
  const moj = bieg, r = K.losowosc(77), pl = Array.from({ length: 70 }, () => ({ x: r(), y: r(), v: 0.4 + r() * 0.9, d: 1.6 + r() * 2.6, f: r() * 6 })); const kropka = [0, 1, 2].map((i) => K.obrazek([`w ${26 + i * 6} M50 50 L54 52`], 10, { ziarno: i + 1, dpr: 3 })); let t0 = 0;
  const f = (t) => { if (moj !== bieg || !c.isConnected) return; if (t - t0 > 90) { t0 = t; const w = c.clientWidth, hh = c.clientHeight, d = Math.min(2, K.DPR()); if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(hh * d); } const g = c.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, hh); pl.forEach((q, i) => { if (!malyRuch() && i % 3) { q.y += (q.v * 3) / hh; q.x += Math.sin(t / 900 + q.f) * 0.0009; if (q.y > 1.02) { q.y = -0.02; q.x = Math.random(); } } g.globalAlpha = i % 3 ? 0.92 : 0.45 + 0.4 * Math.abs(Math.sin(t / 1300 + q.f)); const k = q.d * 4.2; g.drawImage(kropka[i % 3], q.x * w - k / 2, q.y * hh - k / 2, k, k); }); } requestAnimationFrame(f); }; requestAnimationFrame(f);
}
export function ustawNiebo(p) { document.body.dataset.niebo = p; }

// ───────── POCZĄTEK ─────────
function nowa() { bieg++; s = S.nowyStan(); s.sek = 0; s.faza = "postac"; zapisz(); wstep(); }
export function wznowPartie(q) {
  const ekrany = { postac, powod, bandyci, poranek, poludnie, przygotowania, kryjowka, bitwa, final: finalEkran }; const f = ekrany[q?.faza]; if (!f) return tytul();
  bieg++; s = q; f();
}
const idz = (faza, f) => { s.faza = faza; zapisz(); D.dzwiek("strona"); f(); };

function wstep() {
  ustawNiebo("noc"); ekran("wstep", img("choinka", "oz choinka"), img("bombki", "oz bombki"), img("prezenty", "oz prezenty"), h("div.wstep-tekst", {}, AUTOR.wstep.map((t) => h("p", {}, t))), naDol(dalej("No to zaczynamy", () => idz("postac", postac))));
}

const krokiPoczatku = (n) => h("p.kroki", { "aria-label": `Krok ${n} z 3` }, [1, 2, 3].map((i) => h("span" + (i === n ? ".tu" : i < n ? ".byl" : ""), {}, String(i))));

// Czego gracz nie wymyśli, podpowie gra: kostka przy polu, „Narysuj za mnie” albo losowe imię i portret przy „Dalej”.
const podpowieGra = () => h("span.brak", {}, "Czego nie wymyślisz, podpowie gra.");
function postac() {
  ustawNiebo("ranek"); D.muzyka("cicha"); D.wznow(); const p = s.postac, brak = podpowieGra(), stan = () => (brak.hidden = !!p.imie && !!p.portret);
  const b = blok({ szer: 100, wys: 120, start: [], maxPx: () => Math.max(150, Math.min(innerWidth < 820 ? 232 : 270, (innerHeight - 230) / 1.2)), zacheta: "Narysuj się tutaj. Bazgroł wystarczy.", onZmiana: (kr, reczny) => { if (reczny) { p.portret = kr.length ? { kreski: kr } : null; zapisz(); stan(); } } });
  const losuj = () => { p.portret = { los: 1 + losowa(9999) }; zapisz(); stan(); b.narysuj(portretLosowy(p.portret.los), 1000); };
  ekran("postac", krokiPoczatku(1), naglowek("Na (dobry) początek", "kredki"), h("div.karta-postaci", {},
    h("div.kp-imie", {}, h("p", {}, h("b", {}, "Wybierz"), " imię dla swojej postaci i zastanów się jak wygląda, co lubi robić i w co jest ubrana - pamiętaj, że ma 8 lat!"),
      h("div.formularz", {}, pole("Moje imię:", p.imie, (v) => { p.imie = v.trim(); zapisz(); stan(); }, { id: "imie", podpowiedzi: T.PODPOWIEDZI.imie, max: 26 }), h("div.pole", {}, h("label", {}, "Wiek:"), h("span.linia", {}, h("span.reczne.stale", {}, "8 lat!"))))),
    h("div.portret-bok", {}, h("div.portret-n", {}, h("h3.krzywy", {}, "Tak wyglądam:"), h("button.maly", { type: "button", onclick: () => { D.dzwiek("klik"); losuj(); } }, ikonaKostki(26), "Narysuj za mnie")), b.el, h("p.drobne", {}, "Rysuj palcem albo myszką. Czerwona kredka jest zajęta: to kolor bandytów.")),
    h("div.kp-reszta.formularz", {}, pole("Ubranie:", p.ubranie, (v) => { p.ubranie = v.trim(); zapisz(); }, { id: "ubranie", podpowiedzi: T.PODPOWIEDZI.ubranie, max: 70 }), pole("Co lubię robić?", p.lubi, (v) => { p.lubi = v.trim(); zapisz(); }, { id: "lubi", podpowiedzi: T.PODPOWIEDZI.lubi, max: 70 }), h("p.drobne", {}, "Kostka przy polu podpowiada pomysł."))),
    naDol(brak, dalej("Dalej", () => { if (!p.imie) p.imie = z(T.PODPOWIEDZI.imie); if (!p.portret) p.portret = { los: 1 + losowa(9999) }; idz("powod", powod); })));
  stan(); requestAnimationFrame(() => requestAnimationFrame(() => { if (p.portret?.kreski) b.ustaw(p.portret.kreski); else if (p.portret?.los) b.narysuj(portretLosowy(p.portret.los), 1200); }));
}

// Tabela z PDF-a: rzut kostką albo wybór palcem.
function tabela(lista, { wybrany, onWybor, kolor = "n", kl = "" }) {
  const li = lista.map((t, i) => h("li", {}, h("button.wiersz", { type: "button", "aria-pressed": String(wybrany === i + 1), onclick: () => { D.dzwiek("klik"); ustaw(i + 1); } }, h("span.nr", {}, i + 1 + "."), h("span", {}, t))));
  const kosc = kostka({ roz: 88, kolor: kolor === "c" ? "c" : "s", etykieta: "Rzuć k6" }); kosc.el.addEventListener("click", async () => { D.odblokuj(); for (const x of li) x.firstChild.setAttribute("aria-pressed", "false"); const n = await kosc.rzuc(); kosc.el.disabled = false; ustaw(n); });
  function ustaw(n) { li.forEach((x, i) => { const b = x.firstChild; b.setAttribute("aria-pressed", String(i + 1 === n)); if (i + 1 === n) { ramka(b, { kolor, g: 3.4 }); D.dzwiek("kreska", 260); if (!naWidoku(b)) b.scrollIntoView({ block: "center", behavior: "smooth" }); } }); if (n) kosc.pokaz(n); onWybor(n); }
  if (wybrany) requestAnimationFrame(() => { ramka(li[wybrany - 1].firstChild, { kolor, g: 3.4 }); kosc.pokaz(wybrany); });
  return { el: h("div.tabela", { class: kl + " kol-" + kolor }, h("div.rzut-obok", {}, kosc.el, h("span", {}, h("b", {}, "Rzuć k6"), h("br"), "albo wybierz")), h("ol", {}, li)), wyczysc: () => ustaw(0) };
}
const naWidoku = (e) => { const r = e.getBoundingClientRect(); return r.top > 60 && r.bottom < innerHeight - 90; };

function powod() {
  ustawNiebo("ranek"); const b = dalej("Dalej", () => idz("bandyci", bandyci), !s.powod.tekst), brak = h("span.brak", {}, "Wpisz swój powód albo wybierz z tabeli."), stan = () => (brak.hidden = !b.disabled); let wl;
  const t = tabela(AUTOR.powody, { wybrany: s.powod.nr, onWybor: (n) => { if (!n) return; s.powod = { nr: n, tekst: AUTOR.powody[n - 1] }; wl.querySelector("textarea").value = ""; b.disabled = false; stan(); zapisz(); } });
  wl = pole("Mój powód:", s.powod.nr ? "" : s.powod.tekst, (v) => { if (v.trim()) { t.wyczysc(); s.powod = { nr: 0, tekst: v.trim() }; b.disabled = false; } else if (!s.powod.nr) { s.powod = { nr: 0, tekst: "" }; b.disabled = true; } stan(); zapisz(); }, { id: "wlasny-powod", wiele: true, max: 220 });
  ekran("tabela", krokiPoczatku(2), h("p.pytanie", {}, h("b", {}, "Powiedz"), " dlaczego zostaje sam_a w domu? ", h("b", {}, "Rzuć"), " w ", h("i", {}, "Tabeli Powodów"), ", jeśli potrzebujesz inspiracji!"), wl, h("h2.naglowek", {}, "Tabela ", h("span.podkr-n.krzywy", {}, "powodów"), img("chmurka", "przy-naglowku")), t.el, naDol(brak, guzik("Wstecz", { klik: () => idz("postac", postac) }), b)); stan();
}

function bandyci() {
  ustawNiebo("ranek"); const q = s.bandyci, brak = podpowieGra(), wylosuj = () => z(T.IMIONA_DUETOW[q.typ] ?? T.IMIONA_DUETOW.wlasni); const stan = () => { const cecha = !!(q.typ || q.wlasnaCecha); brak.textContent = cecha ? "Czego nie wymyślisz, podpowie gra." : "Wybierz z tabeli albo wpisz, jacy są bandyci."; brak.hidden = cecha && q.imiona.every(Boolean); };
  const b = dalej("Zaczyna się wigilijny dzień, więc pora działać!", () => { const los = wylosuj(); q.imiona = q.imiona.map((x, i) => x || los[i]); if (!s.powod.nr && s.powod.tekst) notuj(s.powod.tekst, "rano", true); idz("poranek", poranek); }, !q.typ && !q.wlasnaCecha);
  const duet = h("div.duet"); const nr = S.TYPY.indexOf(q.typ) + 1; let wl;
  const losImiona = () => { q.imiona = [...wylosuj()]; zapisz(); rysDuet(); };
  function rysDuet() { const cecha = q.typ ? AUTOR.bandyci[q.typ][0] : q.wlasnaCecha || "?"; duet.replaceChildren(...["portret1", "portret2"].map((g, i) => h("figure", {}, img(g), h("input.reczne", { value: q.imiona[i], maxLength: 16, "aria-label": `Imię bandyty ${i + 1}`, id: "bandyta" + i, placeholder: "imię?", autocomplete: "off", spellcheck: false, oninput: (e) => { q.imiona[i] = e.target.value.trim(); zapisz(); stan(); } }))), h("figure.cecha", {}, q.typ ? ikona(q.typ, 92) : img("pytajnik"), h("figcaption", {}, cecha)), h("button.losuj", { type: "button", "aria-label": "Podpowiedz imiona bandytów", title: "Podpowiedz imiona", onclick: () => { D.dzwiek("kreska", 260); losImiona(); } }, ikonaKostki(30, 4, "c"))); stan(); }
  const t = tabela(S.TYPY.map((k) => [h("b", {}, AUTOR.bandyci[k][0]), " " + AUTOR.bandyci[k][1]]), { kolor: "c", wybrany: nr, onWybor: (n) => { if (!n) return; q.typ = S.TYPY[n - 1]; q.wlasnaCecha = ""; wl.querySelector("input").value = ""; zapisz(); rysDuet(); b.disabled = false; } });
  wl = pole("Albo własna cecha:", q.wlasnaCecha, (v) => { if (v.trim()) { t.wyczysc(); q.typ = null; q.wlasnaCecha = v.trim(); b.disabled = false; } else { q.wlasnaCecha = ""; b.disabled = !q.typ; } zapisz(); rysDuet(); }, { id: "wlasna-cecha", max: 28, ph: "np. Śpiewający" }); wl.append(h("small.pod-polem", {}, "Własna cecha nie zmienia zasad."));
  rysDuet(); ekran("tabela", krokiPoczatku(3), h("p.pytanie", {}, "Kim jest duet włamywaczy i jaka jest ich cecha szczególna? Może to ktoś z ", h("i", {}, "Tabeli Bandytów"), "?"), h("h2.naglowek", {}, "Tabela ", h("span.podkr-c.krzywy2", {}, "BANDYTÓW"), img("wykrzykniki", "przy-naglowku")), duet, t.el, wl, naDol(brak, guzik("Wstecz", { klik: () => idz("powod", powod) }), b));
}

// ───────── PORANEK I POŁUDNIE ─────────
function poranek() {
  ustawNiebo("ranek"); D.muzyka("jingle"); D.wznow(); const p = s.poranek, reakcja = h("p.reakcja", { "aria-live": "polite" }), zwiad = h("div.zwiad", { hidden: true }), brak = h("span.brak");
  const naZakupy = dalej("Idę na zakupy", () => { if (p.opis) notuj(p.opis, "rano", true); idz("poludnie", poludnie); }), b = dalej("Taki był poranek", () => zlodzieje()); naZakupy.hidden = true;
  const zlodzieje = () => { b.hidden = op.link.hidden = brak.hidden = true; naZakupy.hidden = zwiad.hidden = false; D.dzwiek("drzwi"); zwiad.scrollIntoView({ behavior: "smooth", block: "center" }); naZakupy.focus({ preventScroll: true }); };
  const op = opisz("Mój poranek:", p.opis, { id: "poranek-opis", wiele: true, max: 260, podpowiedzi: T.PODPOWIEDZI.poranek, glowny: b, pomin: () => zlodzieje(), warunek: () => !!p.toaleta && !!p.sniadanie && naZakupy.hidden, onZmiana: (v) => { p.opis = v; zapisz(); } });
  let pokazane = !!p.toaleta && !!p.sniadanie; const sprawdz = () => { op.odswiez(); const co = [!p.toaleta && "toaletę", !p.sniadanie && "śniadanie"].filter(Boolean); brak.textContent = "Wybierz " + co.join(" i ") + "."; brak.hidden = !co.length; if (!co.length && !pokazane && !p.opis) { pokazane = true; setTimeout(() => { const r = op.el.getBoundingClientRect(); if (op.el.isConnected && naZakupy.hidden && r.bottom > innerHeight - 90) op.el.scrollIntoView({ block: "center", behavior: "smooth" }); }, 1400 * tempo()); } }; op.el.addEventListener("input", sprawdz); op.el.addEventListener("click", sprawdz);
  const kafle = (klucz, opcje) => h("div.kafle", { role: "group" }, opcje.map(([k, n, ik]) => { const g = guzik(n, { rodzaj: "kafel", ik, klik: () => { p[klucz] = k; for (const x of g.parentElement.children) { x.setAttribute("aria-pressed", String(x === g)); ramka(x, x === g ? { kolor: "n", g: 4 } : { kolor: "k", g: 2.2 }); } D.dzwiek("kreska", 240); reakcja.textContent = T.REAKCJE_PORANKA[k]; zapisz(); sprawdz(); } }); g.setAttribute("aria-pressed", String(p[klucz] === k)); if (p[klucz] === k) requestAnimationFrame(() => ramka(g, { kolor: "n", g: 4 })); return g; }));
  zwiad.append(h("div.ulica", { "aria-hidden": "true" }, img("furgonetka", "auto"), h("div.dwoch", {}, img("bandyta1"), img("bandyta2")), h("div.dymek-tekst", {}, "Dziś wieczorem!")), h("p", { html: AUTOR.poranek[2] }));
  ekran("poranek", naglowek("Poranek", "slonce"), h("div.dwie", {}, h("div", {}, akapity(AUTOR.poranek.slice(0, 1)), h("h3", {}, "Toaleta"), kafle("toaleta", [["woda", "woda kolońska taty", "woda"], ["perfumy", "perfumy mamy", "p-perfumy"]]), h("h3", {}, "Śniadanie"), kafle("sniadanie", [["mac", "Mac&Cheese", "p-mac"], ["pizza", "pizza z samym serem", "p-pizza"]]), reakcja), h("div", {}, akapity(AUTOR.poranek.slice(1, 2)), op.el, zwiad)), naDol(brak, op.link, b, naZakupy)); sprawdz();
}

function poludnie() {
  ustawNiebo("poludnie"); D.muzyka("jingle"); D.wznow(); let kosz = s.przedmioty.map((p) => p.id); const koszyk = h("div.koszyk", { "aria-live": "polite" }), b = dalej("Do kasy!", kasa); const guziki = {};
  const rys = () => { koszyk.replaceChildren(h("span.koszyk-t", {}, "Koszyk:"), ...[0, 1, 2].map((i) => (kosz[i] ? h("span.w-koszu", { title: PRZEDMIOTY[kosz[i]].n }, ikona("p-" + kosz[i], 46), h("small", {}, PRZEDMIOTY[kosz[i]].kr)) : h("span.w-koszu.pusty", {}, "…")))); for (const [id, g] of Object.entries(guziki)) { const jest = kosz.includes(id); g.setAttribute("aria-pressed", String(jest)); g.classList.toggle("pelny", !jest && kosz.length >= 3); } };
  const kartki = T.LISTY.map((n, i) => h("section.lista-zakupow", { styl: `--obrot:${[-0.8, 0.9, -0.5, 0.7, -0.6, 0.5][i]}deg` }, img("kartka" + (i + 1), "kartka-tlo"), h("h3", {}, `${i + 1}. ${n}`), h("ol", {}, T.idyListy(i + 1).map((id) => { const g = (guziki[id] = h("button.pozycja", { type: "button", "data-nr": T.idyListy(i + 1).indexOf(id) + 1, onclick: () => { if (kosz.includes(id)) { kosz = kosz.filter((x) => x !== id); D.dzwiek("klik"); } else if (kosz.length < 3) { kosz.push(id); D.dzwiek("kreska", 220); } else { D.dzwiek("nie"); toast("Koszyk jest mały: najwyżej 3 przedmioty."); } S.kup(s, kosz); zapisz(); rys(); } }, img("ptaszek" + ((i % 2) + 1), "ptaszek"), h("span", {}, PRZEDMIOTY[id].n))); return h("li", {}, g); }))));
  function kasa() { D.dzwiek("kasa"); let poszlo = false; const doDomu = () => { if (poszlo) return; poszlo = true; o.zamknij(); if (s.zakupyOpis) notuj(s.zakupyOpis, "12:00", true); idz("przygotowania", przygotowania); }, g = dalej("Do domu, szybko!", doDomu); const op = opisz("Opisz scenę zakupów:", s.zakupyOpis, { id: "zakupy-opis", wiele: true, max: 260, podpowiedzi: T.PODPOWIEDZI.zakupy, ph: "Pani kasjerka patrzy na ciebie i…", glowny: g, pomin: doDomu, onZmiana: (v) => { s.zakupyOpis = v; zapisz(); } }); const suma = kosz.length ? "1 niewinny uśmiech" : "nic, tylko oglądam"; const o = okno("Paragon", h("div.paragon", {}, h("p", {}, "SKLEP ZA ROGIEM"), h("ul", {}, kosz.length ? kosz.map((id) => h("li", {}, h("span", {}, PRZEDMIOTY[id].n), h("span", {}, "✓"))) : h("li", {}, h("span", {}, "guma do żucia (gratis)"), h("span", {}, "✓"))), h("p.suma", {}, h("span", {}, "Płaci: karta taty"), h("span", {}, suma)), op.el, naDol(h("button.maly", { type: "button", onclick: () => { D.dzwiek("klik"); o.zamknij(); } }, "Jeszcze wybieram"), op.link, g)), { szer: 440 }); }
  ekran("poludnie", naglowek("Południe", "torby"), h("div.szeroko", {}, akapity(AUTOR.poludnie)), h("h3.krzywy.duzy", {}, "Co udało mi się KUPIĆ?"), h("div.kartki", {}, kartki), h("div.pasek-dolny", {}, koszyk, b)); rys();
}

// ───────── POLE GRY: plan, liczniki, panel ─────────
function polePlanu(tryb) {
  if (plan && P?.tryb === tryb && document.body.dataset.ekran === "pole") { plan.odswiez(s); return; }
  if (plan) { plan.zniszcz(); plan = null; } let naPokoj = () => {}, naWejscie = () => {};
  plan = planDomu({ onPokoj: (id) => naPokoj(id), onWejscie: (l) => naWejscie(l), onInfo: (t) => toast(t) });
  const panel = h("div.panel", { "aria-live": "polite" }), lista = h("ol.notatki-lista"), hud = h("div.hud"), rzeczy = h("div.rzeczy");
  const bitwaTryb = tryb === "bitwa", zeg = bitwaTryb ? null : licznik("zegar", "Zużyte godziny: # z 6"), gz = bitwaTryb && licznik("guzy", "Guzy: # z 6"), wk = bitwaTryb && licznik("wkurz", "Wkurzenie: # z 6"), godz = h("div.hud-godz");
  hud.append(...(bitwaTryb ? [h("div.hud-kto", {}, h("b", {}, "Bandyci"), h("span.reczne", {}, `${imiona().A} i ${imiona().B}`), h("small", {}, s.bandyci.typ ? AUTOR.bandyci[s.bandyci.typ][0] : s.bandyci.wlasnaCecha)), h("div.hud-l", {}, h("b", {}, "GUZY:"), gz.el), h("div.hud-l", {}, h("b", {}, "WKURZENIE:"), wk.el)] : [zeg.el, godz]), rzeczy);
  ekran("pole", h("div.pole-gry", { class: "tryb-" + tryb }, hud, h("div.przewijak", { tabIndex: -1 }, plan.el), h("div.bok", {}, panel, h("div.notatki", {}, h("h3", {}, h("span", {}, "WAŻNE"), " notatki!"), lista))));
  P = { tryb, panel, hud, setPokoj: (f) => (naPokoj = f), setWejscie: (f) => (naWejscie = f), notatki() { lista.replaceChildren(...s.dziennik.slice(-7).map(wpis)); lista.scrollTop = 9999; },
    liczby(anim = false) { if (bitwaTryb) { gz.ustaw(s.guzy, anim); wk.ustaw(s.wkurzenie, anim); D.tempo(1 + s.wkurzenie * 0.13 + s.guzy * 0.04); } else { zeg.ustaw(s.godzina, anim); const zost = S.GODZIN - s.godzina; godz.replaceChildren(h("b", {}, godzinaP()), h("small", {}, zost ? `${zost} ${zost === 1 ? "godzina" : zost < 5 ? "godziny" : "godzin"} do 21:00` : "czas się schować")); }
      const w = S.przedmiotyWolne(s); rzeczy.replaceChildren(...w.map((p) => h("span.rzecz", { title: nazwaP(p) }, ikona(ikonaP(p), 34))), s.przerzuty ? h("span.rzecz.przerzuty", { title: "Przerzuty testu na pułapkę" }, ikonaKostki(28), h("b", {}, "×" + s.przerzuty)) : ""); rzeczy.hidden = !w.length && !s.przerzuty; } };
  P.liczby(); P.notatki(); plan.odswiez(s);
}
// Panel: tekst + treść; zwraca obietnicę wybranego przycisku.
function panel(naglow, tekst, ...tresc) { P.panel.replaceChildren(...[naglow ? h("h3.panel-n", {}, naglow) : null, tekst ? h("p.panel-t", {}, tekst) : null, ...tresc.flat()].filter(Boolean)); P.panel.scrollTop = 0; const fok = document.activeElement; if (!fok || fok === document.body || !fok.isConnected || P.panel.contains(fok)) (P.panel.querySelector(".kostka:not(:disabled),.glowny:not(:disabled)") ?? (matchMedia("(pointer:fine)").matches ? P.panel.querySelector("input") : null) ?? P.panel.querySelector("button:not(:disabled):not(.pomin)"))?.focus({ preventScroll: true }); P.panel.classList.remove("nowy"); void P.panel.offsetWidth; P.panel.classList.add("nowy"); }
const wybor = (guziki, wstaw_) => new Promise((ok) => { wstaw_(guziki.map(([id, t, o = {}]) => guzik(t, { ...o, klik: () => ok(id) }))); });
const wybierzPokoj = (idy, opis, { anuluj = true, tytul_ = "Wskaż na planie", podpis = (id) => POKOJE_T[id].n } = {}) => new Promise((ok) => {
  const kon = (w) => { plan.wybierz(null); plan.zaznaczPokoj(null); P.setPokoj(() => {}); ok(w); }; plan.wybierz(idy);
  panel(tytul_, opis, h("div.lista-pokoi", {}, idy.map((id) => h("button.pokoj-link", { type: "button", onclick: () => { D.dzwiek("klik"); kon(id); } }, podpis(id)))), anuluj ? naDol(guzik("Wstecz", { klik: () => kon(null) })) : null); P.setPokoj((id) => { D.dzwiek("klik"); kon(id); });
});
const nazwaPelna = (id) => POKOJE_T[id].n + (S.jestSchodami(id) ? ` (${T.NAZWY_PIETER[S.pietro(id)].toLowerCase()})` : "");

// Rzut kostką w panelu. opis: co się stanie; dobry(n): pasek wyników; auto: bez kliknięcia.
async function rzut(naglow, tekst, przycisk, { dobry = null, opis = "", kolor = "s", podpis = null, dodatki = [], pokoje = null } = {}) {
  const ko = kostka({ roz: 86, kolor, etykieta: przycisk }); const g = guzik(przycisk, { rodzaj: "glowny" }); const pasek = dobry && pasekWynikow(opis, dobry); let reszta;
  let lista = null; const ktory = new Promise((ok) => { ko.el.addEventListener("click", () => ok("rzut")); g.addEventListener("click", () => ok("rzut")); if (pokoje) { const idzie = (id) => { D.dzwiek("klik"); ok({ pokoj: id }); }; plan.wybierz(pokoje.filter((q) => q[2]).map((q) => q[0]), true); P.setPokoj(idzie); lista = h("div.dokad", {}, h("span.dokad-t", {}, "albo wybierz, dokąd idą:"), pokoje.map(([id, nr, wolny]) => { const w = [h("b", {}, nr), " " + POKOJE_T[id].n]; return wolny ? h("button.pokoj-link", { type: "button", onclick: () => idzie(id) }, w) : h("span.byli", { title: "tam już byli" }, w); })); } reszta = dodatki.map(([id, t, kl]) => (kl ? h("button." + kl, { type: "button", onclick: () => { D.dzwiek("klik"); ok(id); } }, t) : guzik(t, { klik: () => ok(id) }))); });
  panel(naglow, tekst, h("div.rzut", {}, ko.el, h("div.rzut-obok2", {}, podpis ? h("p", {}, podpis) : null, pasek, g, reszta)), lista); const co = await ktory; if (pokoje) { plan.wybierz(null); P.setPokoj(() => {}); for (const x of lista.querySelectorAll("button")) x.disabled = true; } if (co?.pokoj) return co; if (co !== "rzut") return { inne: co }; D.odblokuj(); g.disabled = true; for (const r of reszta) r.disabled = true; g.classList.add("schowany");
  const n = await ko.rzuc(); pasek?.children[n - 1].classList.add("wypadlo"); await czekaj(420 * tempo()); return { n, ko, pasek };
}
const dalejPanel = (naglow, tekst, t = "Dalej", ...tresc) => new Promise((ok) => panel(naglow, tekst, ...tresc, naDol(guzik(t, { rodzaj: "glowny", klik: () => ok() }))));

// ───────── POPOŁUDNIE ─────────
const przygotowania = przebieg(async () => {
  const moj = ++bieg; D.muzyka("deck"); D.wznow(); polePlanu("przygotowania"); const niebo = () => ustawNiebo(["g0", "g1", "g2", "g3", "g4", "g5", "noc"][s.godzina]); niebo();
  if (s.godzina === 0 && !s.wstepBylo) { await dalejPanel(h("span", {}, "Późne popołudnie ", img("wiadro", "przy-naglowku")), h("span", { html: AUTOR.popoludnie.slice(0, 2).join("<br>") })); if (moj !== bieg) return; await dalejPanel(h("span", {}, "Plan bitwy ", img("czolgi", "przy-naglowku")), h("span", { html: AUTOR.popoludnie[2] }), "Biorę się do pracy"); if (moj !== bieg) return; if (s.bandyci.typ === "powodziowi") { await dalejPanel("Uwaga, woda!", "Powodziowi na start zaleją piwnicę. Nie zastawiaj tam pułapek i nie licz na kryjówkę przy piecu.", "Dobrze wiedzieć"); if (moj !== bieg) return; } s.wstepBylo = true; zapisz(); }
  while (s.godzina < S.GODZIN) {
    const co = zaczeta(false) ? "zmontuj" : await wybierzPrace(); if (moj !== bieg) return; const zrobione = await { zmontuj, szukaj, wzmocnij, mily, barykady }[co](moj); if (moj !== bieg) return; if (zrobione) { zapisz(); P.liczby(true); niebo(); }
  }
  D.dzwiek("zegar"); idz("kryjowka", kryjowka);
});
function wybierzPrace() {
  const wolne = S.przedmiotyWolne(s).length, slabe = S.pulapkiDoWzmocnienia(s).length;
  const lista = [["zmontuj", !S.pokojeNaPulapke(s).length && "brak miejsca"], ["szukaj", false], ["wzmocnij", !wolne ? "nie masz przedmiotu" : !slabe ? (Object.keys(s.pulapki).length ? "pułapki są już najmocniejsze" : "nie ma czego wzmocnić") : false], ["mily", s.milyCzas && "już było miło"], ["barykady", s.barykadyUzycia >= 2 && "desek już brak"]];
  return new Promise((ok) => panel(h("span", {}, "Lista przygotowań ", h("em.czas", {}, godzinaP())), null, h("div.akcje-lista", {}, lista.map(([k, nie]) => { const g = guzik(T.OPIS_PRZYGOTOWAN[k].n, { rodzaj: "kafel", ik: k, opis: nie || T.OPIS_PRZYGOTOWAN[k].s, wyl: !!nie, klik: () => ok(k) }); return g; }))));
}
async function zmontuj(moj) {
  if (!zaczeta(false)) {
    const id = await wybierzPokoj(S.pokojeNaPulapke(s), "Gdzie ma stanąć pułapka? Każdy pokój pomieści jedną.", { tytul_: "Zmontuj pułapkę", podpis: nazwaPelna }); if (!id || moj !== bieg) return false;
    plan.zaznaczPokoj(id); const p = await wybierzPomysl(id, "Zmontuj pułapkę"); if (moj !== bieg) return false; if (!p) { plan.zaznaczPokoj(null); return zmontuj(moj); } s.zaczeta = { id, p, szybka: false }; zapisz();
  }
  const { id, p } = s.zaczeta; plan.zaznaczPokoj(id); const r = await rzut(p.nazwa, `Skręcasz, kleisz, wiążesz ${POKOJE_T[id].w}. Jak wyjdzie?`, "Rzuć k6", { podpis: h("span.sily", {}, "1-2: siła 1 · 3-4: siła 2 · 5-6: siła 3"), kolor: "n" }); if (moj !== bieg) return false;
  const t = S.zmontuj(s, id, p, r.n); Object.assign(t, { etykieta: p.etykieta, wlasnyRys: p.rys }); delete s.zaczeta; plan.zaznaczPokoj(null); zapisz(); D.dzwiek("mlotek"); const linia = z(LINIE.sila[t.sila]); notuj(`${p.nazwa} ${POKOJE_T[id].w}. Siła ${t.sila}.`, `${14 + s.godzina}:00`);
  panel(p.nazwa, linia, h("p.wynik-duzy", {}, "Siła ", kredkowy(String(t.sila), 30, { kolor: "n", g: 6 }))); D.dzwiek("kreska", 1000 * tempo()); await plan.dorysujPulapke(id, t, 1000 * tempo()); zywy(moj); await czekaj(900 * tempo()); zywy(moj); return true;
}
// Praca gracza nie może zginąć. s.szkic: kartka z rysunkiem i nazwą, przeżywa zamknięcie, „Wstecz” i odświeżenie strony.
// s.zaczeta: pułapka już wymyślona, czeka tylko na rzut na siłę.
const kreskiOk = (l) => Array.isArray(l) && l.every((x) => typeof x === "string"); const kartkaGracza = () => (s.szkic = kreskiOk(s.szkic?.rys) ? { rys: s.szkic.rys, nazwa: String(s.szkic.nazwa ?? "") } : { rys: [], nazwa: "" });
function zaczeta(szybka) { const q = s.zaczeta, ok = !!q?.p?.nazwa && typeof q.p.etykieta === "string" && (q.p.rys == null || kreskiOk(q.p.rys)) && !!q.szybka === szybka && (szybka ? S.pokojeNaSzybka(s) : S.pokojeNaPulapke(s)).includes(q.id); if (!ok) delete s.zaczeta; return ok; }
// Pomysł na pułapkę: najpierw pusta kartka gracza, gotowe pomysły dopiero po „Podpowiedz”.
async function wybierzPomysl(id, tytulP, szybka = false) {
  const uzyte = new Set(Object.values(s.pulapki).map((t) => t.rodzaj)), pasuja = Object.keys(PULAPKI).filter((k) => PULAPKI[k].p.includes(id)).sort((a, b) => uzyte.has(a) - uzyte.has(b) || Math.random() - 0.5); let od = 0;
  for (;;) {
    const moja = await wlasnaPulapka(id, szybka); if (moja !== "podpowiedz") return moja;
    const w = await new Promise((ok) => { const rys = () => panel(tytulP, h("span", {}, "Podpowiedzi na pułapkę ", h("b", {}, POKOJE_T[id].w), ":"), h("div.pomysly", {}, pasuja.slice(od, od + 3).map((k) => guzik(PULAPKI[k].n, { rodzaj: "kafel", ik: "t-" + k, klik: () => ok({ rodzaj: k, nazwa: PULAPKI[k].n, etykieta: PULAPKI[k].e }) })), guzik("Rysuję własną", { rodzaj: "kafel", ik: "olowek", klik: () => ok("rysuje") })), naDol(guzik("Wstecz", { klik: () => ok(null) }), pasuja.length > 3 ? guzik("Inne pomysły", { klik: () => { od = od + 3 >= pasuja.length ? 0 : od + 3; rys(); } }) : null)); rys(); });
    if (w !== "rysuje") return w;
  }
}
function wlasnaPulapka(id, szybka) {
  const k = kartkaGracza(), g = dalej("Gotowe", () => o.zamknij("mam")), stan = () => (g.disabled = !k.rys.length && !k.nazwa);
  const b = blok({ szer: 100, wys: 100, kredki: szybka ? ["z", "n"] : ["n", "z"], start: k.rys, maxPx: () => Math.max(180, Math.min(innerWidth >= 900 ? 320 : 264, innerHeight - 410)), zacheta: "Narysuj pułapkę. Bazgroł wystarczy.", onZmiana: (kr) => { k.rys = kr; stan(); zapisz(); } });
  const o = okno(`${szybka ? "Szybka pułapka" : "Pułapka"} ${POKOJE_T[id].w}`, h("div.wlasna", {}, h("p", {}, "Wymyśl ją, narysuj i nazwij. Trafi na plan domu."), b.el, pole("Nazwa:", k.nazwa, (v) => { k.nazwa = v.trim(); stan(); zapisz(); }, { id: "nazwa-pulapki", max: 22, ph: "np. Zjeżdżalnia" }), naDol(guzik("Podpowiedz", { ik: ikonaKostki(28), klik: () => o.zamknij("podpowiedz") }), g)), { szer: 400, kl: "okno-pulapka", tloZamyka: false }); stan();
  return o.koniec.then((w) => { if (w !== "mam") return w === "podpowiedz" ? w : null; delete s.szkic; return { rodzaj: "wlasna", nazwa: k.nazwa || "Tajny wynalazek", etykieta: (k.nazwa || "WYNALAZEK").toUpperCase(), rys: k.rys.length ? k.rys : null }; });
}
// Rysunek pułapki do panelu: ten z planu, tylko duży.
function rysunekPulapki(t) { const op = t.wlasnyRys ?? R_PULAPKI[t.rodzaj] ?? R_PULAPKI.wlasna, c = K.obrazek(t.szybka && !t.wlasnyRys ? zielona(op) : op, 84, { ziarno: 1 }); c.className = "rys-pulapki"; return c; }
async function szukaj(moj) {
  const jest = S.pulapkiDoWzmocnienia(s).length; const r = await rzut("Poszukaj zasobów", "Szafy, szuflady, pudła pod łóżkiem. Co się trafi?", "Rzuć k6", { podpis: h("span.sily", {}, "1-2: nic · 3-4: przedmiot · 5-6: pułapka +1", jest ? null : h("i", {}, " (bez pułapki do wzmocnienia przepada)")), kolor: "n" }); if (moj !== bieg) return false;
  const co = S.coDajeSzukanie(s, r.n), g = `${15 + s.godzina}:00`;
  if (co === "nic" || co === "przepada") { S.szukaj(s, r.n); zapisz(); D.dzwiek("nie"); notuj(co === "nic" ? "Szukam po całym domu. Nic." : "Znajduję sprężynę, ale nie mam do czego jej użyć.", g); await dalejPanel("Poszukaj zasobów", L(co === "nic" ? LINIE.nic : LINIE.przepada), "Trudno"); return true; }
  if (co === "przedmiot") {
    const mam = new Set(s.przedmioty.map((p) => p.id)), trzy = Object.keys(PRZEDMIOTY).filter((k) => !mam.has(k)).sort(() => Math.random() - 0.5).slice(0, 3); D.dzwiek("tak");
    const w = await new Promise((ok) => panel("Znalezisko!", `${L(LINIE.znalazles)} jest coś użytecznego. Co to?`, h("div.pomysly", {}, trzy.map((k) => guzik(PRZEDMIOTY[k].n, { rodzaj: "kafel", ik: "p-" + k, klik: () => ok({ id: k }) })), guzik("Coś innego…", { rodzaj: "kafel", ik: "p-wlasny", klik: async () => { let n = ""; const o = okno("Co znajdujesz?", h("div", {}, pole("To jest:", "", (v) => (n = v.trim()), { id: "znalezisko", max: 24, ph: "np. stara trąbka" }), naDol(dalej("Biorę", () => o.zamknij(n || null)))), { szer: 380 }); const x = await o.koniec; if (x) ok({ id: "wlasny", nazwa: x }); } })))); if (moj !== bieg) return false;
    S.szukaj(s, r.n, { przedmiot: w.id, nazwa: w.nazwa }); notuj(`Znalezione w domu: ${w.nazwa ?? PRZEDMIOTY[w.id].kr}.`, g); return true;
  }
  D.dzwiek("tak"); const linia = L(LINIE.wzmocnienieZDomu); const id = await wybierzPokoj(S.pulapkiDoWzmocnienia(s), `${linia} Którą pułapkę wzmacniasz?`, { anuluj: false, tytul_: "Od razu do użycia!", podpis: (q) => `${s.pulapki[q].nazwa} (siła ${s.pulapki[q].sila})` }); if (moj !== bieg) return false;
  S.szukaj(s, r.n, { pokoj: id }); await wzrost(id, linia, g, moj); return true;
}
async function wzrost(id, linia, g, moj) { const t = s.pulapki[id]; zapisz(); notuj(`${t.nazwa}: teraz siła ${t.sila}.`, g); D.dzwiek("mlotek"); panel(t.nazwa, linia, h("p.wynik-duzy", {}, "Siła ", kredkowy(String(t.sila), 30, { kolor: "n", g: 6 }))); await plan.odswiez(s); zywy(moj); plan.zaznaczPokoj(id); await czekaj(1500 * tempo()); zywy(moj); plan.zaznaczPokoj(null); }
const wybierzPrzedmiot = (tytulP, opis) => new Promise((ok) => panel(tytulP, opis, h("div.pomysly", {}, S.przedmiotyWolne(s).map((p) => guzik(nazwaP(p), { rodzaj: "kafel", ik: ikonaP(p), klik: () => ok(p) }))), naDol(guzik("Wstecz", { klik: () => ok(null) }))));
async function wzmocnij(moj) {
  const p = await wybierzPrzedmiot("Wzmocnij pułapkę", S.przedmiotyWolne(s).length === 1 ? "To ostatni przedmiot. Jeśli go zużyjesz, na bitwę nic nie zostanie." : "Który przedmiot zużywasz?"); if (!p || moj !== bieg) return false; const id = await wybierzPokoj(S.pulapkiDoWzmocnienia(s), h("span", {}, "Zużywasz: ", h("b", {}, nazwaP(p)), ". Do której pułapki pasuje?"), { tytul_: "Wzmocnij pułapkę", podpis: (q) => `${s.pulapki[q].nazwa} (siła ${s.pulapki[q].sila})` }); if (moj !== bieg) return false; if (!id) return wzmocnij(moj);
  const g = `${15 + s.godzina}:00`; S.wzmocnij(s, p.i, id); await wzrost(id, L(tekstP(p).moc, { X: nazwaP(p) }), g, moj); return true;
}
async function mily(moj) {
  const wolne = S.przedmiotyWolne(s), wyb = new Set(); const co = await new Promise((ok) => { const g = guzik("Święty spokój", { rodzaj: "glowny", klik: () => ok("tak") }); const kaf = wolne.map((p) => { const k = guzik(nazwaP(p), { rodzaj: "kafel", ik: ikonaP(p), klik: () => { wyb.has(p.i) ? wyb.delete(p.i) : wyb.add(p.i); k.setAttribute("aria-pressed", String(wyb.has(p.i))); ramka(k, wyb.has(p.i) ? { kolor: "n", g: 4 } : { kolor: "k", g: 2.2 }); ile.textContent = opisIle(); g.querySelector(".guzik-t").textContent = wyb.size ? "Zużywam i odpoczywam" : "Święty spokój"; } }); k.setAttribute("aria-pressed", "false"); return k; }); const opisIle = () => (wyb.size ? `Przerzuty: +${wyb.size}.${wyb.size === wolne.length ? " Na bitwę nic nie zostanie." : ""}` : "Bez przedmiotu: sama przyjemność, zero przerzutów."); const ile = h("p.drobne", {}, opisIle()); panel("Spędź miły, świąteczny czas", "Bawisz się, jesz coś dobrego, robisz domowe spa, albo pierzesz ubrania (ale pachną!). Co zużywasz?", h("div.pomysly", {}, kaf), ile, naDol(guzik("Wstecz", { klik: () => ok(null) }), g)); }); if (!co || moj !== bieg) return false;
  const g = `${15 + s.godzina}:00`, uz = [...wyb].map((i) => s.przedmioty[i]); S.milyCzas(s, [...wyb]); zapisz(); const tx = uz.length ? uz.map((p) => L(tekstP(p).rel, { X: nazwaP(p) })) : [LINIE.milyPusty]; notuj("Miły, świąteczny czas" + (uz.length ? `: ${uz.map(nazwaP).join(", ")}. Przerzuty: ${uz.length}.` : "."), g); D.dzwiek("tak"); await dalejPanel("Miły, świąteczny czas", h("span", {}, tx.flatMap((t, i) => (i ? [h("br"), t] : [t]))), "Wracam do pracy", h("div.rzad", {}, uz.map((p) => ikona(ikonaP(p), 64)))); return true;
}
async function barykady(moj) {
  const wolne = S.wejsciaWolne(s); let wyb = []; const co = await new Promise((ok) => { const g = guzik("Barykaduję!", { rodzaj: "glowny", wyl: true, klik: () => ok("tak") }), lit = wolne.map((l) => { const k = guzik(l, { rodzaj: "zwykly", kl: "litera", etykieta: `Wejście ${l}: ${POKOJE_T[S.WEJSCIA[l]].n}`, klik: () => przelacz(l) }); k.dataset.l = l; return k; }); const przelacz = (l) => { wyb = wyb.includes(l) ? wyb.filter((x) => x !== l) : [...wyb, l].slice(-2); for (const k of lit) { const j = wyb.includes(k.dataset.l); k.setAttribute("aria-pressed", String(j)); ramka(k, j ? { kolor: "b", g: 5 } : { kolor: "k" }); } plan.zaznaczWejscia(wyb); g.disabled = wyb.length !== 2; };
    plan.wybierzWejscia(wolne); P.setWejscie((l) => { D.dzwiek("klik"); przelacz(l); }); plan.pokazPietro("parter"); panel("Barykady!", "Wybierz 2 wejścia, które zablokujesz i wyłączysz z gry.", h("div.rzad", {}, lit), naDol(guzik("Wstecz", { klik: () => ok(null) }), g)); }); plan.wybierzWejscia(null); plan.zaznaczWejscia([]); P.setWejscie(() => {}); if (!co || moj !== bieg) return false;
  const g = `${15 + s.godzina}:00`; S.barykaduj(s, wyb); zapisz(); notuj(`Barykady: wejścia ${wyb.join(" i ")}.`, g); panel("Barykady!", L(LINIE.barykady)); for (const l of wyb) { plan.pokazPietro(S.pietro(S.WEJSCIA[l])); D.dzwiek("mlotek"); await plan.deski(l); zywy(moj); } plan.odznacz(); await czekaj(700 * tempo()); zywy(moj); return true;
}

// ───────── WIECZÓR ─────────
const kryjowka = przebieg(async () => {
  const moj = ++bieg; ustawNiebo("noc"); D.muzyka("cicha"); D.wznow(); polePlanu("przygotowania"); P.liczby(); await dalejPanel(h("span", {}, "Wieczór ", img("polksiezyc", "przy-naglowku")), h("span", { html: AUTOR.wieczor.join("<br>") }), "Szukam kryjówki"); if (moj !== bieg) return;
  for (;;) {
    const mozna = Object.keys(S.POKOJE).filter((id) => S.dostepny(s, id)); const id = await wybierzPokoj(mozna, "Gdzie się chowasz? Jeśli bandyci wejdą do tego pokoju, będzie po wszystkim.", { anuluj: false, tytul_: "Kryjówka", podpis: nazwaPelna }); if (moj !== bieg) return;
    s.kryjowka = id; plan.ustawPionki(); D.dzwiek("kreska", 300); const lit = Object.keys(S.WEJSCIA).find((l) => S.WEJSCIA[l] === id && S.wejsciaWolne(s).includes(l)); const uw = [lit && `Uwaga: tu jest wejście ${lit}. Mogą trafić prosto na ciebie.`, S.jestSchodami(id) && "Uwaga: tędy bandyci będą chodzić najczęściej.", s.pulapki[id] && "Masz tu pułapkę. Zadziała, zanim cię znajdą."].filter(Boolean);
    const co = await new Promise((ok) => panel(nazwaPelna(id), h("span", {}, POKOJE_T[id].k), uw.map((t) => h("p.uwaga", {}, t)), naDol(guzik("Jednak nie tu", { klik: () => ok(false) }), guzik("Chowam się tutaj", { rodzaj: "glowny", klik: () => ok(true) })))); if (moj !== bieg) return; if (co) break; s.kryjowka = null; plan.ustawPionki();
  }
  S.schowajSie(s, s.kryjowka); notuj(`Moja kryjówka: ${nazwaPelna(s.kryjowka)}.`, "21:00"); S.zacznijBitwe(s); zapisz(); bitwa();
});

// ───────── BITWA ─────────
const bitwa = przebieg(async () => {
  const moj = ++bieg; ustawNiebo("noc"); D.muzyka("grota"); D.wznow(); polePlanu("bitwa"); if (s.gdzie) plan.pokazPietro(S.pietro(s.gdzie), false);
  while (s.faza === "bitwa") { if (s.gdzie) setTimeout(() => { if (moj === bieg && s.gdzie) plan?.pokazPietro(S.pietro(s.gdzie)); }, 90); await { wejscie: kWejscie, akcja: kAkcja, ruch: kRuch, pulapka: kPulapka, przerzut: kPrzerzut, schody: kSchody, policja: kPolicja, final: kFinal }[s.krok](moj); if (moj !== bieg) return; zapisz(); }
});
const nagTury = () => h("span", {}, s.tura ? `Tura ${s.tura} ` : "Punkt 21:00 ", s.tura ? h("em.czas", {}, godzinaB()) : null);
let ostatnio = ""; // ostatnia linia narracji, żeby panel z akcjami nie był niemy
let poPrzerzucie = false;

// Odgrywa zdarzenia silnika: ruch pionków, znaki na planie, teksty, notatki.
async function odegraj(zd, moj) {
  const w = []; const cz = async (o) => { const x = await o; zywy(moj); return x; }; const pokaz = async (t, ms = 1500) => { zywy(moj); w.push(t); ostatnio = t; panel(nagTury(), h("span", {}, w.slice(-3).flatMap((x, i) => (i ? [h("br"), x] : [x])))); await cz(czekaj(ms * tempo())); };
  const krokDz = () => D.dzwiek("krok");
  for (const [nr, q] of zd.entries()) {
    if (moj !== bieg) return; const sch = nr + 1 < zd.length ? zd[nr + 1] : null;
    if (q.typ === "barykada") { D.dzwiek("stop"); await pokaz(L(LINIE.barykadaTrzyma), 1500); }
    else if (q.typ === "wejscie") { const [jak, op] = T.WEJSCIA_T[q.litera]; const dz = { oficjalni: "dzwonek", elektryczni: "pstryk", powodziowi: "woda" }[s.bandyci.typ] ?? "drzwi"; if (LINIE.wejsciePuk[s.bandyci.typ]) { D.dzwiek(dz); if (s.bandyci.typ === "powodziowi") plan.pokazPietro("piwnica"); await pokaz(L(LINIE.wejsciePuk[s.bandyci.typ]), 1700); } plan.ustawPionki(); D.dzwiek("drzwi"); notuj(`Bandyci wchodzą ${jak} (${q.litera}).`, "21:00"); const ide = plan.idz(odcinkiWejscia(q.litera), { ms: 1000 * tempo(), onKrok: krokDz }); await pokaz(op, 300); await cz(ide); }
    else if (q.typ === "cel") { if (q.powod === "srebrni") await pokaz(`Srebrni idą po swoje: ${POKOJE_T[q.cel].do}.`, 700); else if (q.powod === "jedyne") await pokaz(`Zostało im tu jedno miejsce. Idą ${POKOJE_T[q.cel].do}.`, 700); else await pokaz(`Idą ${POKOJE_T[q.cel].do}.`, 500); }
    else if (q.typ === "ruch") { await cz(plan.idz(odcinki(q.z, q.droga), { ms: 900 * tempo(), onKrok: krokDz })); if (q.do !== q.cel && sch?.typ === "sprawdzaja") await pokaz(`Po drodze zatrzymują się ${POKOJE_T[q.do].w}.`, 500); }
    else if (q.typ === "sprawdzaja") { D.dzwiek("kreska", 400); plan.znaczCzerwonym(q.pokoj, 420 * tempo()); if (s.bandyci.typ === "brudni") plan.balagan(q.pokoj); const t = s.pulapki[q.pokoj]; if (!t || t.stan === "zignorowana") { const sreb = s.bandyci.typ === "srebrni" && ["par1", "par2"].includes(q.pokoj); if (!t) await pokaz(L(sreb ? LINIE.srebro : POKOJE_T[q.pokoj].s), 1300); if (!t) notuj(`${nazwaPelna(q.pokoj)}: myszkują.`); } }
    else if (q.typ === "zignorowana") { await cz(plan.znakPoPulapce(q.pokoj, "zignorowana")); notuj(`${s.pulapki[q.pokoj].nazwa}: zignorowana!`); await pokaz(L(LINIE.zignorowana, { X: s.pulapki[q.pokoj].nazwa }), 2400); plan.ustawPionki(); }
    else if (q.typ === "mijaja") await pokaz(L(LINIE.mijaja), 900);
    else if (q.typ === "zmianaPietra") { D.dzwiek("krok"); if (q.powod === "rzut") await pokaz(L(LINIE.wyzej), 600); await cz(plan.idz(odcinki(q.z, q.droga ?? [q.do]), { ms: 1000 * tempo(), onKrok: krokDz })); notuj(q.wGore ? `Idą wyżej: ${T.NAZWY_PIETER[S.pietro(q.do)].toLowerCase()}.` : `Schodzą niżej: ${T.NAZWY_PIETER[S.pietro(q.do)].toLowerCase()}.`); }
    else if (q.typ === "zostaja") await pokaz(L(LINIE.zostaja), 1100);
    else if (q.typ === "krecaSie") await pokaz(L(LINIE.krecaSie), 900);
    else if (q.typ === "guz" || q.typ === "guzPrzedmiot") { P.liczby(true); D.dzwiek("guz"); plan.trzes(); dymek(z(["ŁUP!", "BONK!", "AUĆ!", "TRACH!"]), plan.pozycjaBandytow()); document.body.classList.add("wstrzas"); setTimeout(() => document.body.classList.remove("wstrzas"), 400); if (q.typ === "guz") { const t = s.pulapki[q.pokoj]; await cz(plan.znakPoPulapce(q.pokoj, "zadzialala")); notuj(`${t.nazwa} ${POKOJE_T[q.pokoj].w}: GUZ!`); await pokaz(h("span", {}, h("strong.dobrze", {}, "Guz! "), L((PULAPKI[t.rodzaj] ?? T.WLASNA_PULAPKA).g)), 2600); } else { const p = s.przedmioty[q.indeks]; notuj(`Używam: ${nazwaP(p)}. GUZ!`); await pokaz(h("span", {}, h("strong.dobrze", {}, "Guz! "), swojOpis ? LINIE.swojeTak : L(tekstP(p).uz, { X: nazwaP(p) })), 2600); } }
    else if (q.typ === "pudlo" || q.typ === "pudloPrzedmiot") { P.liczby(true); D.dzwiek("pudlo"); setTimeout(() => D.dzwiek("wkurz"), 500); dymek("GRRR!", plan.pozycjaBandytow()); if (q.typ === "pudlo") { const t = s.pulapki[q.pokoj]; await cz(plan.znakPoPulapce(q.pokoj, "przepadla")); notuj(`${t.nazwa} ${POKOJE_T[q.pokoj].w}: pudło. +1 Wkurzenie.`); await pokaz(h("span", {}, h("strong.zle", {}, "Pudło. "), L((PULAPKI[t.rodzaj] ?? T.WLASNA_PULAPKA).x)), 2500); } else { const p = s.przedmioty[q.indeks]; notuj(`Używam: ${nazwaP(p)}. Pudło. +1 Wkurzenie.`); await pokaz(h("span", {}, h("strong.zle", {}, "Pudło. "), swojOpis ? LINIE.swojeNie : L(tekstP(p).uzP, { X: nazwaP(p) })), 2500); } }
    else if (q.typ === "stoja") await pokaz("Bandyci stoją pod dachem i nie wiedzą, dokąd iść.", 900);
    else if (q.typ === "domSprawdzony") await pokaz(LINIE.domSprawdzony, 1600);
    else if (q.typ === "nicNieZostalo") await pokaz(LINIE.nicNieZostalo, 1800);
    else if (q.typ === "kryjowka") { D.dzwiek("wkurz"); notuj(`Znaleźli mnie: ${nazwaPelna(q.pokoj)}.`); await pokaz(L(LINIE.kryjowka), 2400); }
    else if (q.typ === "koniec" && q.powod === "guzy") await pokaz(L(LINIE.guzyMax), 2300);
    else if (q.typ === "koniec" && q.powod === "wkurzenie") { D.dzwiek("wkurz"); await pokaz(L(LINIE.wkurzenieMax), 2300); }
  }
}
async function kWejscie(moj) {
  plan.odswiez(s); const pw = S.planWejscia(s); const ost = s.dziennik.at(-1)?.t.match(/^Barykada trzyma: wejście (\w)/)?.[1]; let zd;
  if (pw.bezRzutu) { await dalejPanel(nagTury(), pw.powod === "oficjalni" ? "Oficjalni zawsze zaczynają od frontowego wejścia. Ktoś poprawia krawat na wycieraczce." : `Zostało tylko jedno wejście: ${pw.bezRzutu}. Wiadomo, którędy przyjdą.`, "Zaczyna się!"); if (moj !== bieg) return; zd = S.wejdzDoDomu(s); }
  else {
    const zamien = pw.dwa ? [["zamien", `Zamień: 1-3 to ${pw.dwa[1]}, 4-6 to ${pw.dwa[0]}`]] : []; const r = await rzut(nagTury(), ost ? `Barykada trzyma wejście ${ost}! Próbują dalej. Które wejście tym razem?` : "Silnik furgonetki gaśnie. Skrzypi śnieg. Bandyci rzucają kostką, którym wejściem wejdą.", "Rzuć za bandytów", { kolor: "c", podpis: pw.dwa ? `1-3: wejście ${pw.dwa[0]} · 4-6: wejście ${pw.dwa[1]}` : "1-6 to wejścia od A do F", dodatki: zamien }); if (moj !== bieg) return; if (r.inne) { s.zamianaWejsc = !s.zamianaWejsc; return; }
    zd = S.wejdzDoDomu(s, r.n); if (zd[0].typ === "barykada") notuj(`Barykada trzyma: wejście ${zd[0].litera}.`, "21:00");
  }
  zapisz(); await odegraj(zd, moj);
}
// Co da akcja właśnie teraz, krótko na przycisku.
const coDa = (a) => (s.akcje[a] ? "użyta" : a === "przedmiot" && !S.przedmiotyWolne(s).length ? "nie masz już przedmiotów" : a === "csss" ? (S.pietroNizej(s) ? "schodzą piętro niżej" + (s.wkurzenie ? ", −1 Wkurzenie" : "") : s.wkurzenie ? "niżej nie zejdą, ale −1 Wkurzenie" : "teraz nic nie da: niżej nie zejdą") : T.OPIS_AKCJI[a].k);
async function kAkcja(moj) {
  P.liczby(); if (zaczeta(true) && S.akcjeDostepne(s).includes("szybka")) return aSzybka(moj); const mozna = S.akcjeDostepne(s), koniec = S.planRuchu(s).koniec, bezPulapek = !S.pulapkiNaDrodze(s).length; const co = await new Promise((ok) => {
    const kaf = S.AKCJE.map((a) => { const uz = s.akcje[a], g = guzik(T.OPIS_AKCJI[a].n, { rodzaj: "kafel", kl: uz ? "zuzyta" : "", ik: a === "przyneta" ? img("wykrzykniki", "ikona") : a, opis: coDa(a), wyl: !mozna.includes(a), klik: () => ok(a) }); g.querySelector(".guzik-t").prepend(h("span.kolko", { "aria-hidden": "true" }, img("kolko1"), uz ? K.obrazek(["k# 16 -45 13 O50 50 34 32"], 24, { dpr: 3 }) : null)); return g; });
    panel(h("span", {}, "AKCJE! ", h("em.czas", {}, `tura ${s.tura}, ${godzinaB()}`)), ostatnio || "Bandyci są w domu. Możesz użyć jednej akcji albo czekać.", bezPulapek && mozna.length && !koniec ? h("p.wskazowka", {}, "Koniec pułapek na ich drodze. Zadzwonisz na policję, gdy zużyjesz wszystkie akcje.") : null, h("div.akcje-siatka", {}, kaf, guzik(koniec ? "Nic więcej nie robię: dzwonię na policję" : "Czekam, co zrobią", { rodzaj: koniec || !mozna.length ? "glowny" : "zwykly", kl: koniec ? "caly" : "", klik: () => ok("czekaj") })));
  }); if (moj !== bieg) return;
  if (co === "czekaj") { S.czekaj(s); ostatnio = kolejna(LINIE.czekam); return; }
  await { szybka: aSzybka, przedmiot: aPrzedmiot, csss: aCsss, przyneta: aPrzyneta, zmiana: aZmiana }[co](moj);
}
const potwierdz = (a, t, dod = null) => new Promise((ok) => panel(T.OPIS_AKCJI[a].n, T.OPIS_AKCJI[a].o, h("p.sily", {}, T.OPIS_AKCJI[a].s), dod ? h("p.uwaga", {}, dod) : null, naDol(guzik("Wstecz", { klik: () => ok(false) }), guzik(t, { rodzaj: "glowny", klik: () => ok(true) }))));
async function aSzybka(moj) {
  if (!zaczeta(true)) { const id = await wybierzPokoj(S.pokojeNaSzybka(s), T.OPIS_AKCJI.szybka.o, { tytul_: "Szybka pułapka", podpis: nazwaPelna }); if (!id || moj !== bieg) return; plan.zaznaczPokoj(id); const p = await wybierzPomysl(id, "Szybka pułapka", true); plan.zaznaczPokoj(null); if (!p || moj !== bieg) return; s.zaczeta = { id, p, szybka: true }; zapisz(); }
  const { id, p } = s.zaczeta; let k = null;
  if (s.bandyci.typ !== "elektryczni") { const br = s.bandyci.typ === "brudni" ? 1 : 0; const r = await rzut(p.nazwa, br ? LINIE.syf : "Improwizacja! Jak mocna wyjdzie?", "Rzuć k6", { kolor: "z", podpis: `1-3: siła ${1 + br} · 4-6: siła ${2 + br}` }); if (moj !== bieg) return; k = r.n; }
  const zd = S.szybkaPulapka(s, id, p, k), t = s.pulapki[id]; Object.assign(t, { etykieta: p.etykieta, wlasnyRys: p.rys }); delete s.zaczeta; zapisz(); notuj(`Szybka pułapka ${POKOJE_T[id].w}: ${p.nazwa}. Siła ${t.sila}.`); plan.pokazPietro(S.pietro(id)); ostatnio = s.bandyci.typ === "elektryczni" ? LINIE.poCiemku : L(LINIE.szybka); panel("Szybka pułapka", ostatnio, h("p.wynik-duzy", {}, "Siła ", kredkowy(String(zd[0].sila), 30, { kolor: "z", g: 6 }))); D.dzwiek("kreska", 700); await plan.dorysujPulapke(id, t, 700 * tempo()); zywy(moj); await czekaj(700 * tempo());
}
let swojOpis = false; // gracz opisał konfrontację sam, więc gra nie dokłada swojej wersji
async function aPrzedmiot(moj) {
  const p = await wybierzPrzedmiot("Użycie przedmiotu", T.OPIS_AKCJI.przedmiot.o); if (!p || moj !== bieg) return; const roz = innerHeight < 700 ? 60 : 82, ja = kostka({ roz, kolor: "z", etykieta: "Rzuć za siebie" }), oni = kostka({ roz, kolor: "c", n: 2, etykieta: "Kostka bandytów" }), g = guzik("Teraz!", { rodzaj: "glowny" }); oni.el.disabled = true; let start;
  const gotowe = new Promise((ok) => { start = ok; g.addEventListener("click", ok); ja.el.addEventListener("click", ok); }); const op = opisz("Opisz konfrontację:", "", { id: "konfrontacja", max: 90, glowny: [g, ja.el], pomin: () => start() });
  const poj = h("div.pojedynek.przed", {}, h("div", {}, ja.el, h("b.z", {}, "Ty")), ikona(ikonaP(p), 58), h("div", {}, oni.el, h("b.c", {}, "Bandyci"))); panel(wielka(nazwaP(p)), "Bierzesz głęboki wdech i wyskakujesz z kryjówki!", op.el, poj, h("p.sily", {}, "Twój wynik równy lub wyższy: Guz. Niższy: +1 Wkurzenie."), h("div.na-dol.klei", {}, op.link, g)); await gotowe; if (moj !== bieg) return; g.disabled = true; op.link.hidden = true; op.el.querySelector("input").disabled = true; swojOpis = !!op.tekst(); poj.classList.remove("przed"); poj.scrollIntoView({ block: "nearest", behavior: "smooth" }); const a = k6(), b = k6(); await Promise.all([ja.rzuc(a), czekaj(180).then(() => oni.rzuc(b))]); await czekaj(500 * tempo()); if (moj !== bieg) return; const zd = S.uzyjPrzedmiotu(s, p.i, a, b); if (swojOpis) notuj(op.tekst(), null, true); zapisz(); await odegraj(zd, moj); swojOpis = false;
}
async function aCsss(moj) { const nieZejda = !S.pietroNizej(s) && (s.wkurzenie ? "Niżej już nie zejdą, ale trochę się uspokoją: -1 Wkurzenie." : "Niżej już nie zejdą, a Wkurzenie jest równe 0. Teraz ta akcja nic nie da."); if (!(await potwierdz("csss", "Zastygam", nieZejda || null)) || moj !== bieg) return; D.dzwiek("csss"); const nizej = S.pietroNizej(s), zd = S.csss(s); zapisz(); P.liczby(); notuj("Ćśśś. Ani drgnę." + (zd[0].spadek ? " −1 Wkurzenie." : "")); ostatnio = L(nizej ? LINIE.csss : LINIE.csssZostaja); panel("Ćśśś", ostatnio); await czekaj(1900 * tempo()); zywy(moj); await odegraj(zd, moj); }
async function aPrzyneta(moj) {
  const zaKryjowka = Object.keys(S.POKOJE).some((q) => S.dostepny(s, q) && q !== s.gdzie && q !== s.kryjowka && !S.pokojeNaPrzynete(s).includes(q)); const id = await wybierzPokoj(S.pokojeNaPrzynete(s), T.OPIS_AKCJI.przyneta.o + (zaKryjowka ? " Pokoje, do których droga prowadzi przez twoją kryjówkę, odpadają." : ""), { tytul_: h("span", {}, "Przynęta ", img("wykrzykniki", "przy-naglowku")), podpis: (q) => nazwaPelna(q) + (s.pulapki[q]?.stan === "czeka" ? ` · ${s.pulapki[q].nazwa}` : S.odwiedzony(s, q) ? " · już tam byli" : "") }); if (!id || moj !== bieg) return; const w = await new Promise((ok) => { plan.zaznaczPokoj(id); const g = guzik("Tak było!", { rodzaj: "glowny", klik: () => ok({ t: op.tekst() }) }), op = opisz(`Nagle ${POKOJE_T[id].w}…`, "", { id: "przyneta-opis", max: 60, podpowiedzi: T.PODPOWIEDZI.przyneta, glowny: g, pomin: () => ok({ t: "" }) }); panel("Opisz co takiego się wydarzyło!", null, op.el, naDol(guzik("Wstecz", { klik: () => ok(null) }), op.link, g)); }); plan.zaznaczPokoj(null); if (!w || moj !== bieg) return;
  const op = w.t && w.t + (/[.!?…][”"]?$/.test(w.t) ? "" : "!"), zd = S.przyneta(s, id); zapisz(); notuj(`Przynęta ${POKOJE_T[id].w}` + (op ? ": " + op : "."), null, !!op); D.dzwiek("przyneta"); plan.pokazPrzynete(id); plan.pokazPietro(S.pietro(id)); const g0 = s.trasa[s.trasa.length - zd[0].droga.length - 1]; panel("Przynęta", h("span", {}, op ? "Nagle " : "Coś się dzieje ", h("b", {}, POKOJE_T[id].w), `${op ? ": " + op : "!"} Bandyci rzucają się tam na wyścigi.`)); await czekaj(1300 * tempo()); zywy(moj); await plan.idz(odcinki(g0, zd[0].droga), { ms: 800 * tempo(), onKrok: () => D.dzwiek("krok") }); zywy(moj); await odegraj(zd.slice(1), moj); if (moj === bieg) plan.pokazPrzynete(null);
}
async function aZmiana(moj) { const id = await wybierzPokoj(S.pokojeNaKryjowke(s), T.OPIS_AKCJI.zmiana.o, { tytul_: "Zmiana kryjówki", podpis: (q) => nazwaPelna(q) + (S.odwiedzony(s, q) ? " · tu już szukali" : "") }); if (!id || moj !== bieg) return; S.zmienKryjowke(s, id); zapisz(); notuj(`Nowa kryjówka: ${nazwaPelna(id)}.`); plan.pokazPietro(S.pietro(id)); plan.ustawPionki(); D.dzwiek("krok"); ostatnio = `${L(LINIE.zmiana)} ${POKOJE_T[id].k}`; panel("Zmiana kryjówki", ostatnio); await czekaj(2100 * tempo()); }

async function kRuch(moj) {
  const pr = S.planRuchu(s); let zd; plan.ustawPionki();
  if (!pr.rzut) zd = S.ruch(s);
  else { // z zasad: „możesz rzucić k6 na dane piętro, lub ustalić najlepszą fabularną opcję”
    const naPietrze = S.pokojeNa(pr.pietro), nr = (id) => (naPietrze.length === 3 ? { 1: "1-2", 2: "3-4", 3: "5-6" }[S.POKOJE[id].nr] : String(S.POKOJE[id].nr)); const r = await rzut(h("span", {}, "Bandyci ruszają ", h("em.czas", {}, godzinaB())), ostatnio || "Podłoga skrzypi. Dokąd teraz?", "Rzuć: dokąd idą?", { kolor: "c", podpis: "Kostka wskaże pokój na tym piętrze.", pokoje: naPietrze.map((id) => [id, nr(id), pr.kandydaci.includes(id)]) }); if (moj !== bieg) return;
    if (r.pokoj) zd = S.ruch(s, null, r.pokoj);
    else { zd = S.ruch(s, r.n); let ile = 0; while (zd[0].typ === "juzByli") { const pod = P.panel.querySelector(".rzut-obok2 p"); if (pod) pod.textContent = `${nazwaPelna(zd[0].pokoj)}: tam już byli. Rzucają jeszcze raz.`; await czekaj((ile++ ? 260 : 650) * tempo()); if (moj !== bieg) return; const n = await r.ko.rzuc(); await czekaj(320 * tempo()); zd = S.ruch(s, n); } }
  }
  zapisz(); ostatnio = ""; await odegraj(zd, moj);
}
async function kPulapka(moj) {
  const t = s.pulapki[s.gdzie], pr = S.progPulapki(s), gdzie = `Bandyci są ${POKOJE_T[s.gdzie].w}.`, nag = (x) => h("span", {}, x, t.nazwa, " ", h("em.czas", {}, `siła ${t.sila}`)), jeszczeRaz = poPrzerzucie; poPrzerzucie = false; let n;
  if (pr >= 6) { await dalejPanel(nag(""), h("span", {}, rysunekPulapki(t), gdzie + " Siła 3: ta pułapka łapie zawsze."), "ŁUP!"); n = 1; } // 2 × 3 = 6: pudło niemożliwe, więc nie udajemy rzutu
  else n = (await rzut(nag(jeszczeRaz ? "Przerzut: " : ""), h("span", {}, rysunekPulapki(t), jeszczeRaz ? `Jeszcze jedna szansa. Rzuć drugi raz: Guz przy wyniku ${pr} lub mniej.` : `${gdzie} Guz przy wyniku ${pr} lub mniej.`), "Rzuć za bandytów", { kolor: "c", dobry: (k) => k <= pr, opis: `Guz przy wyniku od 1 do ${pr}` })).n;
  if (moj !== bieg) return; const zd = S.testPulapki(s, n); zapisz(); if (zd[0].typ === "moznaPrzerzucic") { ostatnio = `Wypadło ${n}, a trzeba ${pr} lub mniej.`; return; } ostatnio = ""; await odegraj(zd, moj);
}
async function kPrzerzut(moj) { const co = await new Promise((ok) => panel("Prawie!", h("span", {}, ostatnio || "Pułapka zawodzi.", " Miły czas się opłacił: masz przerzut."), h("div.rzad", {}, ikonaKostki(54), h("b", {}, `Przerzuty: ${s.przerzuty}`)), naDol(guzik("Trudno, niech będzie pudło", { klik: () => ok(false) }), guzik("Przerzucam!", { rodzaj: "glowny", klik: () => ok(true) })))); if (moj !== bieg) return; const zd = S.przerzut(s, co); poPrzerzucie = co; zapisz(); P.liczby(); ostatnio = ""; await odegraj(zd, moj); }
async function kSchody(moj) { const n = S.liczbaSprawdzonych(s), sam = !s.cel && S.planRuchu(s).powod === "schody"; const r = await rzut(h("span", {}, "Schody ", h("em.czas", {}, godzinaB())), `${s.cel ? "Przechodzą obok schodów. " : ""}${sam ? L(LINIE.krecaSie) + " " : ""}Sprawdzone pokoje na tym piętrze: ${n}. Wynik mniejszy od ${n} i idą wyżej.`, "Rzuć za bandytów", { kolor: "c", dobry: (k) => !(k < n), opis: `Idą wyżej przy wyniku mniejszym od ${n}` }); if (moj !== bieg) return; const zd = S.rzutNaSchodach(s, r.n); zapisz(); ostatnio = ""; await odegraj(zd, moj); }
async function kPolicja(moj) { let zd; if (s.guzy <= 1) { D.dzwiek("nie"); await dalejPanel("Dzwonię na policję!", L(s.guzy ? LINIE.jedenGuz : LINIE.brakSzans), "O nie…"); if (moj !== bieg) return; zd = S.rzutNaPolicje(s, 6); } else { const r = await rzut("Czy policja zdąży?", `${typeof ostatnio === "string" && ostatnio ? ostatnio + " " : ""}Guzy: ${s.guzy}. Policja zdąży, jeśli wypadnie mniej niż ${s.guzy}.`, "Rzuć k6", { kolor: "n", dobry: (n) => n < s.guzy, opis: `Policja zdąży przy wyniku mniejszym od ${s.guzy}` }); if (moj !== bieg) return; zd = S.rzutNaPolicje(s, r.n); } zapisz(); D.dzwiek(s.final.dobry ? "syrena" : "zly"); panel("Czy policja zdąży?", L(s.final.dobry ? LINIE.policja : LINIE.zaPozno)); notuj(s.final.dobry ? "Policja zdążyła!" : "Policja nie zdążyła."); await czekaj(2300 * tempo()); zywy(moj); await odegraj(zd, moj); }
async function kFinal(moj) { const d = s.final.dobry; const r = await rzut(h("span", {}, d ? "Dobry finał! " : "Zły finał… ", img(d ? "usmiech" : "smutek", "przy-naglowku")), d ? "Rzuć na dobrą Tabelę Finału." : "Rzuć na złą Tabelę Finału…", "Finałowy rzut", { kolor: d ? "z" : "c" }); if (moj !== bieg) return; S.rzutFinalowy(s, r.n); const a = album(), k = d ? "dobry" : "zly"; if (!a[k].includes(r.n)) { a[k].push(r.n); s.final.nowy = true; } a.partie++; if (d) a.wygrane++; MAG.pisz("album", a); zapisz(); D.dzwiek("strona"); finalEkran(true); }

// ───────── FINAŁ ─────────
function finalEkran(swiezy = false) {
  bieg++; const { dobry, nr } = s.final, k = dobry ? "dobry" : "zly"; ustawNiebo(dobry ? "swit" : "noc"); D.muzyka(dobry ? "wesolych" : "smutna"); D.wznow(); const c = K.plotno(560, 315, Math.min(2, K.DPR())); c.className = "scena-finalu"; c.style.width = "100%"; c.style.height = "auto"; c.setAttribute("role", "img"); c.removeAttribute("aria-hidden"); c.setAttribute("aria-label", T.TYTULY_FINALOW[k][nr - 1]); const uz = Object.values(s.pulapki), stat = [["Guzy", s.guzy], ["Wkurzenie", s.wkurzenie], ["Pułapki, które zadziałały", `${uz.filter((t) => t.stan === "zadzialala").length} z ${uz.length}`], ["Sprawdzone pomieszczenia", `${s.odwiedzone.length} z 18`], ...(s.sek > 0 ? [["Czas partii", `${Math.max(1, Math.round(s.sek / 60))} min`]] : [])];
  plan?.zniszcz(); plan = null; const mapa = planDomu(); const e = ekran("final", h("h2.naglowek.srodek", {}, "Tabela ", h("span" + (dobry ? ".podkr-z.krzywy" : ".podkr-c.do-gory"), {}, dobry ? "dobrego" : "złego"), " finału", img(dobry ? "usmiech" : "smutek", "przy-naglowku")), h("div.final-uklad", {}, h("div", {}, h("div.final-karta", {}, c), h("h3.final-tytul", {}, `${nr}. ${T.TYTULY_FINALOW[k][nr - 1]}`, s.final.nowy ? h("span.nowosc", {}, "nowy w albumie!") : null), h("p.final-tekst", {}, AUTOR[k][nr - 1]), h("div.na-dol.final-guziki", {}, guzik("Zapisz pamiątkę", { ik: "zeszyt", klik: () => pamiatka(s, { tytul: T.TYTULY_FINALOW[k][nr - 1], tekst: AUTOR[k][nr - 1], imiona: imiona(), portret: s.postac.portret?.kreski ?? portretLosowy(s.postac.portret?.los ?? 1) }) }), guzik("Zagraj jeszcze raz", { rodzaj: "glowny", klik: () => { D.odblokuj(); nowa(); } })), h("dl.staty", {}, stat.map(([a, b]) => [h("dt", {}, a), h("dd", {}, String(b))])), mojePulapki()), h("div", {}, h("h3.krzywy", {}, "Tak wyglądał plan bitwy:"), h("div.mini-plan", {}, mapa.el))), h("div.na-dol.srodek", {}, guzik("Album finałów", { ik: "medal", klik: oknoAlbumu }), guzik("Ekran tytułowy", { klik: tytul })));
  requestAnimationFrame(() => mapa.odswiez(s)); D.dzwiek("kreska", swiezy ? 2600 : 0); rysujScene(c, dobry, nr, swiezy && !malyRuch() ? 3800 : 0); if (swiezy) e.querySelector("h2").focus?.();
}
// Własne pułapki po partii: rysunek, nazwa i co z niej wyszło.
function mojePulapki() {
  const l = Object.values(s.pulapki).filter((t) => t.rodzaj === "wlasna"), co = { zadzialala: ["dobrze", "Guz!"], przepadla: ["zle", "pudło"], zignorowana: ["", "zignorowana"], czeka: ["", "nie weszli"] };
  return l.length ? [h("h3.krzywy", {}, l.length === 1 ? "Moja pułapka:" : "Moje pułapki:"), h("div.moje-pulapki", {}, l.map((t) => { const [kl, opis] = co[t.stan] ?? ["", ""], c = K.obrazek(t.wlasnyRys ?? R_PULAPKI.wlasna, 96, { ziarno: 1 }); return h("figure", {}, c, h("figcaption", {}, t.nazwa), h("span", { class: kl }, opis)); }))] : null;
}
export function oknoAlbumu() {
  const a = album(); const rzad = (k, t) => [h("h3", {}, t), h("div.album", {}, T.TYTULY_FINALOW[k].map((n, i) => { const jest = a[k].includes(i + 1); const f = h("figure" + (jest ? "" : ".zakryty"), {}, h("figcaption", {}, `${i + 1}. ${jest ? n : "???"}`)); if (jest) { const c = K.plotno(200, 112, 2); c.style.width = "100%"; c.style.height = "auto"; f.prepend(c); rysujScene(c, k === "dobry", i + 1, 0); f.tabIndex = 0; f.title = AUTOR[k][i]; } else f.prepend(img("pytajnik")); return f; }))]; okno("Album finałów", h("div", {}, h("p", {}, a.partie ? `Rozegrane partie: ${a.partie}. Obronione domy: ${a.wygrane}. Odkryte zakończenia: ${a.dobry.length + a.zly.length} z 12.` : "Tu trafi każde zakończenie, które odkryjesz. Jest ich dwanaście."), rzad("dobry", "Dobre finały"), rzad("zly", "Złe finały")), { szer: 760 });
}

// ───────── MENU ─────────
export function menu() {
  const prz = (t, jest, f, op) => { const b = h("button.przelacznik", { type: "button", role: "switch", "aria-checked": String(jest()), onclick: () => { f(!jest()); b.setAttribute("aria-checked", String(jest())); zapiszUst(); D.dzwiek("klik"); } }, h("span", {}, t, op ? h("small", {}, op) : null), h("i", { "aria-hidden": "true" })); return b; };
  const CICHO = "Nic nie słychać? Podgłośnij urządzenie i sprawdź, czy nie jest wyciszone. ", cicho = h("span", { "aria-live": "polite" }), wlaczone = () => D.jest("muzyka") || D.jest("efekty"), opis = (rusza) => { cicho.textContent = !wlaczone() ? "" : rusza ? CICHO : "Dźwięk nie ruszył. Dotknij ekranu, a jeśli to nie pomoże, otwórz grę od nowa. "; }, sprawdz = () => { opis(true); setTimeout(() => opis(D.slychac()), 2000); }; sprawdz();
  const o = okno("Menu", h("div.menu", {}, prz("Muzyka", () => D.jest("muzyka"), (v) => { D.odblokuj(); D.ustaw("muzyka", v); if (v) D.wznow(); sprawdz(); }), prz("Dźwięki", () => D.jest("efekty"), (v) => { D.odblokuj(); D.ustaw("efekty", v); sprawdz(); }), prz("Szybsze animacje", () => ust.szybko, (v) => (ust.szybko = v)), naDol(guzik("Zasady", { ik: "ksiazka", klik: () => { o.zamknij(); zasady(); } }), s?.dziennik.length ? guzik("Notatki", { ik: "zeszyt", klik: () => { o.zamknij(); okno("WAŻNE notatki!", h("ol.notatki-lista.cale", {}, s.dziennik.map(wpis)), { szer: 520 }); } }) : null, document.body.dataset.ekran !== "tytul" ? guzik("Ekran tytułowy", { klik: () => { o.zamknij(); zapisz(); D.muzyka("cicha"); tytul(); } }) : null), h("p.drobne", {}, cicho, `Partia zapisuje się sama w tej przeglądarce. Wersja ${__WERSJA__}.`)), { szer: 440 });
}
export const migawka = () => s;
