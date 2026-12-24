// silnik.js — zasady gry „SAM w DOMu" bez ekranu i bez losowości.
// Kostki podaje wywołujący, więc każdą partię da się odtworzyć i sprawdzić testem.
// Źródło zasad: PDF autora (cytaty w KANON.md). Każde miejsce doprecyzowane na potrzeby
// komputera ma tu dopisek „DOPRECYZOWANIE" i osobny wpis w KANON.md oraz w oknie „Zasady".

export const PIETRA = ["piwnica", "parter", "pietro", "poddasze"];

export const POKOJE = {
  piw1: { pietro: "piwnica", nr: 1, schody: true },
  piw2: { pietro: "piwnica", nr: 2 },
  piw3: { pietro: "piwnica", nr: 3 },
  par1: { pietro: "parter", nr: 1 },
  par2: { pietro: "parter", nr: 2 },
  par3: { pietro: "parter", nr: 3 },
  par4: { pietro: "parter", nr: 4, schody: true },
  par5: { pietro: "parter", nr: 5 },
  par6: { pietro: "parter", nr: 6 },
  pie1: { pietro: "pietro", nr: 1 },
  pie2: { pietro: "pietro", nr: 2 },
  pie3: { pietro: "pietro", nr: 3 },
  pie4: { pietro: "pietro", nr: 4, schody: true },
  pie5: { pietro: "pietro", nr: 5 },
  pie6: { pietro: "pietro", nr: 6 },
  pod1: { pietro: "poddasze", nr: 1 },
  pod2: { pietro: "poddasze", nr: 2, schody: true },
  pod3: { pietro: "poddasze", nr: 3 },
};

// Drzwi i przejścia odczytane z planu domu (strona 5).
export const PRZEJSCIA = {
  piw1: ["piw2", "par4"], piw2: ["piw1", "piw3"], piw3: ["piw2"],
  par1: ["par5"], par2: ["par3"], par3: ["par2", "par4"],
  par4: ["par3", "par5", "par6", "piw1", "pie4"],
  par5: ["par1", "par4"], par6: ["par4"],
  pie1: ["pie4"], pie2: ["pie4"], pie3: ["pie4"],
  pie4: ["pie1", "pie2", "pie3", "pie5", "pie6", "par4", "pod2"],
  pie5: ["pie4"], pie6: ["pie4"],
  pod1: ["pod2"], pod2: ["pod1", "pod3", "pie4"], pod3: ["pod2"],
};

export const WEJSCIA = { A: "piw3", B: "par1", C: "par3", D: "par2", E: "par6", F: "par5" };
export const LITERY = ["A", "B", "C", "D", "E", "F"];
export const SCHODY = { piwnica: "piw1", parter: "par4", pietro: "pie4", poddasze: "pod2" };
export const TYPY = ["powodziowi", "srebrni", "elektryczni", "brudni", "oficjalni", "niewidzialni"];
export const AKCJE = ["szybka", "przedmiot", "csss", "przyneta", "zmiana"];

export const GODZIN = 6;
export const MAX_ZAKUPOW = 3;
export const MAX_SILA = 3;
export const LIMIT = 6; // sześć Guzów albo sześć Wkurzeń kończy bitwę

export function nowyStan() {
  return {
    wersja: 1,
    faza: "postac",
    postac: { imie: "", ubranie: "", lubi: "", portret: null },
    powod: { nr: 0, tekst: "" },
    bandyci: { typ: null, imiona: ["", ""], wlasnaCecha: "" },
    poranek: { toaleta: null, sniadanie: null, opis: "" },
    zakupyOpis: "",
    przedmioty: [], // { id, skad: "sklep" | "dom", zuzyty: null | "wzmocnienie" | "relaks" | "uzycie" }
    godzina: 0,
    milyCzas: false,
    barykadyUzycia: 0,
    barykady: [],
    zamianaWejsc: false,
    pulapki: {}, // pokój -> { rodzaj, nazwa, sila, stan, szybka }
    przerzuty: 0,
    kryjowka: null,
    akcje: { szybka: false, przedmiot: false, csss: false, przyneta: false, zmiana: false },
    odwiedzone: [],
    gdzie: null,
    wejscie: null,
    trasa: [],
    przynetaGdzie: null,
    cel: null, // dokąd szli, gdy zatrzymał ich rzut na schodach
    bezDecyzji: false,
    czekal: false,
    zignorowano: false,
    guzy: 0,
    wkurzenie: 0,
    tura: 0,
    krok: null, // wejscie | pulapka | przerzut | schody | akcja | ruch | policja | final
    final: null, // { dobry, powod, nr }
    dziennik: [],
  };
}

const blad = (tekst) => { throw new Error("Niedozwolony ruch: " + tekst); };
const kostkaOk = (k) => { if (!Number.isInteger(k) || k < 1 || k > 6) blad("kostka k6 dała " + k); };

export const pietro = (id) => POKOJE[id].pietro;
export const jestSchodami = (id) => !!POKOJE[id].schody;
export const pokojeNa = (p) => Object.keys(POKOJE).filter((id) => POKOJE[id].pietro === p);
export const zalana = (s) => s.bandyci.typ === "powodziowi";
export const dostepny = (s, id) => !(zalana(s) && pietro(id) === "piwnica");
export const odwiedzony = (s, id) => s.odwiedzone.includes(id);

// Numer pomieszczenia z rzutu k6: na piętrach z trzema pokojami 1–2, 3–4, 5–6 (DOPRECYZOWANIE).
export function pokojZKostki(p, k6) {
  const lista = pokojeNa(p);
  const nr = lista.length === 3 ? Math.ceil(k6 / 2) : k6;
  return lista.find((id) => POKOJE[id].nr === nr);
}

// Najkrótsza droga przez drzwi i schody (bez punktu startu). tylkoPietro ogranicza do jednej kondygnacji.
export function droga(z, doPokoju, tylkoPietro = false) {
  if (z === doPokoju) return [];
  const skad = { [z]: null };
  const kolejka = [z];
  while (kolejka.length) {
    const t = kolejka.shift();
    for (const n of PRZEJSCIA[t]) {
      if (n in skad) continue;
      if (tylkoPietro && pietro(n) !== pietro(z)) continue;
      skad[n] = t;
      if (n === doPokoju) {
        const d = [n];
        let p = t;
        while (p !== z) { d.unshift(p); p = skad[p]; }
        return d;
      }
      kolejka.push(n);
    }
  }
  return null;
}

// ───────── Przygotowania (sześć godzin) ─────────

export const przedmiotyWolne = (s) => s.przedmioty.map((p, i) => ({ ...p, i })).filter((p) => !p.zuzyty);
export const pokojeNaPulapke = (s) => Object.keys(POKOJE).filter((id) => dostepny(s, id) && !s.pulapki[id]);
export const pulapkiDoWzmocnienia = (s) => Object.keys(s.pulapki).filter((id) => s.pulapki[id].sila < MAX_SILA);
export const wejsciaWolne = (s) => LITERY.filter((l) => !s.barykady.includes(l) && !(l === "A" && zalana(s)));

export function kup(s, idy) {
  if (idy.length > MAX_ZAKUPOW) blad("najwyżej 3 przedmioty");
  s.przedmioty = idy.map((id) => ({ id, skad: "sklep", zuzyty: null }));
}

function zegar(s) {
  if (s.faza !== "przygotowania") blad("to nie czas przygotowań");
  if (s.godzina >= GODZIN) blad("nie ma już godzin");
  s.godzina += 1;
}

export const silaZRzutu = (k6) => Math.ceil(k6 / 2); // 1–2: 1, 3–4: 2, 5–6: 3

export function zmontuj(s, pokoj, { rodzaj, nazwa }, k6) {
  kostkaOk(k6);
  if (!pokojeNaPulapke(s).includes(pokoj)) blad("tu nie zmieści się pułapka");
  zegar(s);
  s.pulapki[pokoj] = { rodzaj, nazwa, sila: silaZRzutu(k6), stan: "czeka", szybka: false };
  return s.pulapki[pokoj];
}

// Wynik szukania: "nic" | "przedmiot" | "wzmocnienie" | "przepada". „Od razu możesz użyć" nie da się
// odłożyć na później, więc bez pułapki do wzmocnienia wynik 5–6 przepada.
export function coDajeSzukanie(s, k6) {
  kostkaOk(k6);
  if (k6 <= 2) return "nic";
  if (k6 <= 4) return "przedmiot";
  return pulapkiDoWzmocnienia(s).length ? "wzmocnienie" : "przepada";
}

export function szukaj(s, k6, { przedmiot = null, nazwa = null, pokoj = null } = {}) {
  const wynik = coDajeSzukanie(s, k6);
  if (wynik === "przedmiot" && !przedmiot) blad("brakuje znalezionego przedmiotu");
  if (wynik === "wzmocnienie" && !pulapkiDoWzmocnienia(s).includes(pokoj)) blad("tej pułapki nie da się wzmocnić");
  zegar(s);
  if (wynik === "przedmiot") s.przedmioty.push({ id: przedmiot, ...(nazwa ? { nazwa } : {}), skad: "dom", zuzyty: null });
  if (wynik === "wzmocnienie") s.pulapki[pokoj].sila += 1;
  return wynik;
}

export function wzmocnij(s, indeks, pokoj) {
  const p = s.przedmioty[indeks];
  if (!p || p.zuzyty) blad("nie masz tego przedmiotu");
  if (!pulapkiDoWzmocnienia(s).includes(pokoj)) blad("tej pułapki nie da się wzmocnić");
  zegar(s);
  p.zuzyty = "wzmocnienie";
  s.pulapki[pokoj].sila += 1;
}

export function milyCzas(s, indeksy) {
  if (s.milyCzas) blad("miły czas tylko raz");
  if (new Set(indeksy).size !== indeksy.length || indeksy.some((i) => !s.przedmioty[i] || s.przedmioty[i].zuzyty)) blad("nie masz tego przedmiotu");
  zegar(s);
  s.milyCzas = true;
  for (const i of indeksy) s.przedmioty[i].zuzyty = "relaks";
  s.przerzuty += indeksy.length;
}

export function barykaduj(s, litery) {
  if (s.barykadyUzycia >= 2) blad("barykady najwyżej dwa razy");
  if (litery.length !== 2 || litery[0] === litery[1]) blad("wybierz dwa wejścia");
  if (litery.some((l) => !wejsciaWolne(s).includes(l))) blad("to wejście odpada");
  zegar(s);
  s.barykadyUzycia += 1;
  s.barykady.push(...litery);
}

export function schowajSie(s, pokoj) {
  if (!POKOJE[pokoj] || !dostepny(s, pokoj)) blad("tu się nie schowasz");
  s.kryjowka = pokoj;
}

// ───────── Bitwa ─────────

export function zacznijBitwe(s) {
  if (!s.kryjowka) blad("najpierw kryjówka");
  s.faza = "bitwa";
  s.krok = "wejscie";
}

// Które wejście wskaże kostka: { bezRzutu: litera } albo { mapa: {1:"A", …} }
export function planWejscia(s) {
  const wolne = wejsciaWolne(s);
  if (s.bandyci.typ === "oficjalni" && wolne.includes("E")) return { bezRzutu: "E", powod: "oficjalni" };
  if (wolne.length === 1) return { bezRzutu: wolne[0], powod: "jedyne" };
  if (wolne.length === 2) {
    const [a, b] = s.zamianaWejsc ? [wolne[1], wolne[0]] : wolne;
    return { dwa: [a, b], mapa: { 1: a, 2: a, 3: a, 4: b, 5: b, 6: b } };
  }
  return { mapa: { 1: "A", 2: "B", 3: "C", 4: "D", 5: "E", 6: "F" } };
}

// Wejście do domu to początek bitwy, jeszcze przed pierwszą turą z akcjami (DOPRECYZOWANIE).
export function wejdzDoDomu(s, k6 = null) {
  if (s.krok !== "wejscie") blad("bandyci są już w domu");
  const plan = planWejscia(s);
  let litera = plan.bezRzutu;
  if (!litera) { kostkaOk(k6); litera = plan.mapa[k6]; }
  if (!wejsciaWolne(s).includes(litera)) return [{ typ: "barykada", litera }]; // przerzut losowania
  s.wejscie = litera;
  const pokoj = WEJSCIA[litera];
  const zd = [{ typ: "wejscie", litera, pokoj }];
  s.trasa.push(pokoj);
  wkrocz(s, pokoj, zd);
  return zd;
}

function zakoncz(s, dobry, powod, zd) {
  s.final = { dobry, powod, nr: null };
  s.krok = "final";
  s.cel = null;
  zd.push({ typ: "koniec", dobry, powod });
}

// Bandyci zatrzymują się w pokoju. bezDecyzji: w tej turze nie ma już rzutu na schodach.
function wkrocz(s, pokoj, zd, { bezDecyzji = false } = {}) {
  s.gdzie = pokoj;
  s.cel = null;
  s.bezDecyzji = bezDecyzji;
  if (odwiedzony(s, pokoj)) { zd.push({ typ: "mijaja", pokoj }); return poSprawdzeniu(s, zd); }
  s.odwiedzone.push(pokoj);
  zd.push({ typ: "sprawdzaja", pokoj });
  const t = s.pulapki[pokoj];
  if (t && t.stan === "czeka") {
    if (s.bandyci.typ === "niewidzialni" && !s.zignorowano) {
      s.zignorowano = true;
      t.stan = "zignorowana";
      zd.push({ typ: "zignorowana", pokoj });
      return poSprawdzeniu(s, zd);
    }
    s.krok = "pulapka";
    zd.push({ typ: "pulapka", pokoj, prog: 2 * t.sila });
    return;
  }
  poSprawdzeniu(s, zd);
}

export const progPulapki = (s) => 2 * s.pulapki[s.gdzie].sila;

export function testPulapki(s, k6) {
  if (s.krok !== "pulapka") blad("nie ma czego sprawdzać");
  kostkaOk(k6);
  const zd = [];
  if (k6 <= progPulapki(s)) {
    s.pulapki[s.gdzie].stan = "zadzialala";
    s.guzy += 1;
    zd.push({ typ: "guz", pokoj: s.gdzie, k6 });
    poSprawdzeniu(s, zd);
  } else if (s.przerzuty > 0) {
    s.krok = "przerzut";
    zd.push({ typ: "moznaPrzerzucic", k6 });
  } else pudlo(s, zd, k6);
  return zd;
}

function pudlo(s, zd, k6) {
  s.pulapki[s.gdzie].stan = "przepadla";
  s.wkurzenie += 1;
  zd.push({ typ: "pudlo", pokoj: s.gdzie, k6 });
  poSprawdzeniu(s, zd);
}

export function przerzut(s, tak) {
  if (s.krok !== "przerzut") blad("nie ma czego przerzucać");
  const zd = [];
  if (tak) { s.przerzuty -= 1; s.krok = "pulapka"; zd.push({ typ: "przerzut" }); } else pudlo(s, zd, null);
  return zd;
}

const nieodwiedzoneNa = (s, p) => pokojeNa(p).filter((id) => !odwiedzony(s, id) && dostepny(s, id));
const sprawdzoneNa = (s, p) => pokojeNa(p).filter((id) => !jestSchodami(id) && odwiedzony(s, id)).length;
export const liczbaSprawdzonych = (s) => sprawdzoneNa(s, pietro(s.gdzie));

// Srebrni „w pierwszej kolejności muszą sprawdzić Kuchnię i Salonik".
export const celeSrebrnych = (s) => (s.bandyci.typ === "srebrni" ? ["par1", "par2"].filter((id) => !odwiedzony(s, id)) : []);

// Czy na tych schodach wypada rzut: { rzut } | { bezSzans } | null
function decyzjaNaSchodach(s, id) {
  if (!jestSchodami(id) || pietro(id) === "poddasze" || celeSrebrnych(s).length) return null;
  const n = sprawdzoneNa(s, pietro(id));
  return n >= 2 ? { rzut: true, sprawdzone: n } : { bezSzans: true, sprawdzone: n }; // k6 nie da mniej niż 1
}

function poSprawdzeniu(s, zd) {
  if (s.guzy >= LIMIT) return zakoncz(s, true, "guzy", zd);
  if (s.gdzie === s.kryjowka) { zd.push({ typ: "kryjowka", pokoj: s.gdzie }); return zakoncz(s, false, "kryjowka", zd); }
  if (s.wkurzenie >= LIMIT) return zakoncz(s, false, "wkurzenie", zd);
  if (!s.bezDecyzji) {
    const d = decyzjaNaSchodach(s, s.gdzie);
    if (d?.rzut) { s.krok = "schody"; zd.push({ typ: "schody", sprawdzone: d.sprawdzone }); return; }
    if (d?.bezSzans) zd.push({ typ: "schodyBezSzans", sprawdzone: d.sprawdzone });
  }
  koniecTury(s, zd);
}

function zmienPietro(s, dokad, powod, zd) {
  const cel = SCHODY[dokad];
  const wGore = PIETRA.indexOf(dokad) > PIETRA.indexOf(pietro(s.gdzie));
  zd.push({ typ: "zmianaPietra", z: s.gdzie, do: cel, wGore, powod });
  s.trasa.push(cel);
  wkrocz(s, cel, zd, { bezDecyzji: true });
}

export function rzutNaSchodach(s, k6) {
  if (s.krok !== "schody") blad("to nie schody");
  kostkaOk(k6);
  const zd = [];
  const p = pietro(s.gdzie);
  if (k6 < sprawdzoneNa(s, p)) { zmienPietro(s, PIETRA[PIETRA.indexOf(p) + 1], "rzut", zd); return zd; }
  zd.push({ typ: "zostaja", k6 });
  if (s.cel) idzDo(s, s.cel, zd, { poRzucie: true }); // szli dalej, więc idą dalej
  else koniecTury(s, zd);
  return zd;
}

function koniecTury(s, zd) {
  s.tura += 1;
  s.przynetaGdzie = null;
  s.krok = pulapkiNaDrodze(s).length || akcjeDostepne(s).length ? "akcja" : "policja";
  zd.push({ typ: s.krok === "policja" ? "nicNieZostalo" : "tura", nr: s.tura });
}

// „Na drodze bandytów": nieodwiedzone pokoje na ich piętrze i wyżej, bo sami idą tylko w górę.
export function pulapkiNaDrodze(s) {
  let i = PIETRA.indexOf(pietro(s.gdzie));
  if (celeSrebrnych(s).length) i = Math.min(i, PIETRA.indexOf("parter"));
  return PIETRA.slice(i).flatMap((p) => nieodwiedzoneNa(s, p)).filter((id) => s.pulapki[id]?.stan === "czeka");
}

export const pokojeNaSzybka = (s) => Object.keys(POKOJE).filter((id) => dostepny(s, id) && !odwiedzony(s, id) && !s.pulapki[id]);
export const pokojeNaKryjowke = (s) => Object.keys(POKOJE).filter((id) => dostepny(s, id) && id !== s.gdzie && id !== s.kryjowka);
// Przynęty nie stawiamy tam, dokąd droga prowadzi przez kryjówkę: weszliby prosto do niej (DOPRECYZOWANIE).
export const pokojeNaPrzynete = (s) => Object.keys(POKOJE).filter((id) => dostepny(s, id) && id !== s.gdzie && !droga(s.gdzie, id).includes(s.kryjowka));

export function akcjeDostepne(s) {
  return AKCJE.filter((a) => {
    if (s.akcje[a]) return false;
    if (a === "przedmiot") return przedmiotyWolne(s).length > 0;
    if (a === "szybka") return pokojeNaSzybka(s).length > 0;
    if (a === "przyneta") return pokojeNaPrzynete(s).length > 0;
    return true;
  });
}

function uzyj(s, a) {
  if (s.krok !== "akcja") blad("teraz nie można użyć akcji");
  if (!akcjeDostepne(s).includes(a)) blad("tej akcji już nie masz");
  s.akcje[a] = true;
  s.czekal = false;
}

export function czekaj(s) {
  if (s.krok !== "akcja") blad("teraz nie można czekać");
  s.czekal = true;
  s.krok = "ruch";
}

// Elektryczni: najwyżej siła 1 (po ciemku). Brudni: +1.
export function silaSzybkiej(s, k6) {
  if (s.bandyci.typ === "elektryczni") return 1;
  return (k6 <= 3 ? 1 : 2) + (s.bandyci.typ === "brudni" ? 1 : 0);
}

export function szybkaPulapka(s, pokoj, { rodzaj, nazwa }, k6) {
  if (s.bandyci.typ !== "elektryczni") kostkaOk(k6);
  if (!pokojeNaSzybka(s).includes(pokoj)) blad("tu nie zdążysz");
  uzyj(s, "szybka");
  s.pulapki[pokoj] = { rodzaj, nazwa, sila: silaSzybkiej(s, k6), stan: "czeka", szybka: true };
  s.krok = "ruch";
  return [{ typ: "szybka", pokoj, sila: s.pulapki[pokoj].sila }];
}

export function uzyjPrzedmiotu(s, indeks, k6Ja, k6Oni) {
  kostkaOk(k6Ja); kostkaOk(k6Oni);
  const p = s.przedmioty[indeks];
  if (!p || p.zuzyty) blad("nie masz tego przedmiotu");
  uzyj(s, "przedmiot");
  p.zuzyty = "uzycie";
  const zd = [];
  if (k6Ja >= k6Oni) { s.guzy += 1; zd.push({ typ: "guzPrzedmiot", indeks, k6Ja, k6Oni }); }
  else { s.wkurzenie += 1; zd.push({ typ: "pudloPrzedmiot", indeks, k6Ja, k6Oni }); }
  s.krok = "ruch";
  if (s.guzy >= LIMIT) zakoncz(s, true, "guzy", zd);
  else if (s.wkurzenie >= LIMIT) zakoncz(s, false, "wkurzenie", zd);
  return zd;
}

export function pietroNizej(s) {
  const i = PIETRA.indexOf(pietro(s.gdzie));
  if (i === 0) return null;
  const nizej = PIETRA[i - 1];
  return nizej === "piwnica" && zalana(s) ? null : nizej;
}

// Zejście piętro niżej JEST ruchem bandytów w tej turze (DOPRECYZOWANIE).
export function csss(s) {
  uzyj(s, "csss");
  const zd = [{ typ: "csss", spadek: s.wkurzenie > 0 }];
  s.wkurzenie = Math.max(0, s.wkurzenie - 1);
  const nizej = pietroNizej(s);
  if (!nizej) { s.krok = "ruch"; zd.push({ typ: "niemaNizej" }); return zd; }
  const cel = SCHODY[nizej];
  const d = droga(s.gdzie, cel);
  zd.push({ typ: "zmianaPietra", z: s.gdzie, do: cel, droga: d, wGore: false, powod: "csss" });
  przejdz(s, d, zd, { bezDecyzji: true });
  return zd;
}

// Bandyci biegną prosto do przynęty: po drodze niczego nie sprawdzają (DOPRECYZOWANIE).
export function przyneta(s, pokoj) {
  if (!pokojeNaPrzynete(s).includes(pokoj)) blad("tu przynęta nie zadziała");
  uzyj(s, "przyneta");
  s.przynetaGdzie = pokoj;
  const d = droga(s.gdzie, pokoj);
  const zd = [{ typ: "przyneta", pokoj, droga: d }];
  przejdz(s, d, zd);
  return zd;
}

// Bieg całą drogą naraz; pokój z kryjówką zatrzymuje ich zawsze.
function przejdz(s, d, zd, opcje) {
  const k = d.indexOf(s.kryjowka);
  const przebyta = k === -1 ? d : d.slice(0, k + 1);
  s.trasa.push(...przebyta);
  wkrocz(s, przebyta[przebyta.length - 1], zd, opcje);
}

export function zmienKryjowke(s, pokoj) {
  if (!pokojeNaKryjowke(s).includes(pokoj)) blad("tam się nie przekradniesz");
  uzyj(s, "zmiana");
  const z = s.kryjowka;
  s.kryjowka = pokoj;
  s.krok = "ruch";
  return [{ typ: "zmianaKryjowki", z, do: pokoj }];
}

// Jak bandyci wybiorą następne pomieszczenie:
// { rzut:true, kandydaci } | { cel, powod: "srebrni" | "jedyne" | "schody" } | { koniec:true }
export function planRuchu(s) {
  const p = pietro(s.gdzie);
  const cele = celeSrebrnych(s);
  if (cele.length) {
    const cel = cele.map((c) => [c, droga(s.gdzie, c).length]).sort((a, b) => a[1] - b[1])[0][0];
    return { cel, powod: "srebrni" };
  }
  const kandydaci = nieodwiedzoneNa(s, p);
  if (kandydaci.length > 1) return { rzut: true, pietro: p, kandydaci };
  if (kandydaci.length === 1) return { cel: kandydaci[0], powod: "jedyne" };
  return p === "poddasze" ? { koniec: true } : { cel: SCHODY[p], powod: "schody" };
}

// Ruch bandytów. Kostka wskazuje pokój na ich piętrze; sprawdzony pokój = rzut jeszcze raz.
// Idą przez drzwi i zatrzymują się w pierwszym niesprawdzonym pomieszczeniu po drodze (DOPRECYZOWANIE).
// wybor = „ustalić najlepszą fabularną opcję" zamiast rzutu.
export function ruch(s, k6 = null, wybor = null) {
  if (s.krok !== "ruch") blad("to nie ruch bandytów");
  const plan = planRuchu(s);
  const zd = [];
  if (plan.koniec) {
    // Nie mają dokąd iść. Kto użył akcji i ma następne, gra dalej; kto czeka, mówi „nic więcej nie robię".
    if (!s.czekal && akcjeDostepne(s).length) { zd.push({ typ: "stoja" }); koniecTury(s, zd); return zd; }
    s.krok = "policja"; zd.push({ typ: "domSprawdzony" }); return zd;
  }
  let cel = plan.cel;
  if (plan.rzut) {
    if (wybor) {
      if (!plan.kandydaci.includes(wybor)) blad("tam teraz nie pójdą");
      cel = wybor;
    } else {
      kostkaOk(k6);
      cel = pokojZKostki(plan.pietro, k6);
      if (!plan.kandydaci.includes(cel)) return [{ typ: "juzByli", pokoj: cel, k6 }];
    }
  }
  if (cel === s.gdzie) { // całe piętro sprawdzone, stoją na schodach i kombinują, co dalej
    zd.push({ typ: "krecaSie", pokoj: cel });
    s.bezDecyzji = false;
    poSprawdzeniu(s, zd);
    return zd;
  }
  zd.push({ typ: "cel", cel, powod: plan.powod ?? (wybor ? "fabula" : "rzut"), k6: plan.rzut && !wybor ? k6 : null });
  idzDo(s, cel, zd);
  return zd;
}

function idzDo(s, cel, zd, { poRzucie = false } = {}) {
  const z = s.gdzie;
  const d = droga(z, cel);
  let i = d.findIndex((id) => !odwiedzony(s, id) || id === s.kryjowka);
  if (i === -1) i = d.length - 1;
  // Przechodzą przez sprawdzone schody: tam też wypada rzut (raz na turę).
  if (!poRzucie) {
    const j = d.findIndex((id, n) => n < i && decyzjaNaSchodach(s, id)?.rzut);
    if (j !== -1) {
      const odcinek = d.slice(0, j + 1);
      s.gdzie = d[j];
      s.cel = cel;
      s.trasa.push(...odcinek);
      s.krok = "schody";
      zd.push({ typ: "ruch", z, droga: odcinek, do: s.gdzie, cel });
      zd.push({ typ: "schody", sprawdzone: sprawdzoneNa(s, pietro(s.gdzie)), poDrodze: true });
      return;
    }
  }
  const przebyta = d.slice(0, i + 1);
  zd.push({ typ: "ruch", z, droga: przebyta, do: d[i], cel });
  s.trasa.push(...przebyta);
  wkrocz(s, d[i], zd, { bezDecyzji: poRzucie });
}

// ───────── Finał ─────────

export function rzutNaPolicje(s, k6) {
  if (s.krok !== "policja") blad("jeszcze nie pora na policję");
  kostkaOk(k6);
  const zd = [];
  zakoncz(s, k6 < s.guzy, k6 < s.guzy ? "policja" : "zaPozno", zd);
  return zd;
}

export function rzutFinalowy(s, k6) {
  if (s.krok !== "final" || !s.final || s.final.nr) blad("to nie finał");
  kostkaOk(k6);
  s.final.nr = k6;
  s.faza = "final";
  return s.final;
}
