// Testy zasad: oczekiwania z PDF-a autora (strony 2–5) i z KANON.md, nie z zachowania kodu.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import * as S from "../src/js/silnik.js";
import { partia } from "./bot.mjs";

const P = { rodzaj: "x", nazwa: "X" };
const niedozwolone = /Niedozwolony ruch/;

function przygotowania(typ = null) {
  const s = S.nowyStan();
  s.bandyci.typ = typ;
  s.faza = "przygotowania";
  return s;
}
function bitwa({ typ = null, kryjowka = "pod3", pulapki = {}, barykady = [], przedmioty = 0, przerzuty = 0 } = {}) {
  const s = przygotowania(typ);
  for (const [pokoj, sila] of Object.entries(pulapki)) s.pulapki[pokoj] = { ...P, sila, stan: "czeka", szybka: false };
  s.barykady = [...barykady];
  S.kup(s, Array.from({ length: przedmioty }, (_, i) => "p" + i));
  s.przerzuty = przerzuty;
  S.schowajSie(s, kryjowka);
  S.zacznijBitwe(s);
  return s;
}
// Bandyci stoją w pokoju, czeka ruch albo akcja.
function stoja(gdzie, odwiedzone, opcje = {}, krok = "ruch") {
  const s = bitwa(opcje);
  s.gdzie = gdzie;
  s.odwiedzone = [...new Set([...odwiedzone, gdzie])];
  s.trasa = [gdzie];
  s.krok = krok;
  return s;
}
const typy = (zd) => zd.map((z) => z.typ);
const WSZYSTKIE = Object.keys(S.POKOJE);
const naPietrze = (p) => WSZYSTKIE.filter((id) => S.POKOJE[id].pietro === p);

describe("plan domu (strona 5)", () => {
  test("liczby pomieszczeń: piwnica 3, parter 6, piętro 6, poddasze 3; schody to 1, 4, 4, 2", () => {
    assert.deepEqual(S.PIETRA.map((p) => naPietrze(p).length), [3, 6, 6, 3]);
    assert.deepEqual(WSZYSTKIE.filter(S.jestSchodami).sort(), ["par4", "pie4", "piw1", "pod2"]);
  });
  test("wejścia A–F prowadzą do pokojów z planu", () => {
    assert.deepEqual(S.WEJSCIA, { A: "piw3", B: "par1", C: "par3", D: "par2", E: "par6", F: "par5" });
  });
  test("przejścia zgadzają się z drzwiami na planie i działają w obie strony", () => {
    const krawedzie = ["piw1-piw2", "piw2-piw3", "par2-par3", "par3-par4", "par4-par5", "par4-par6", "par1-par5",
      "pie1-pie4", "pie2-pie4", "pie3-pie4", "pie4-pie5", "pie4-pie6", "pod1-pod2", "pod2-pod3",
      "par4-piw1", "par4-pie4", "pie4-pod2"];
    const oczek = krawedzie.flatMap((k) => { const [a, b] = k.split("-"); return [`${a}>${b}`, `${b}>${a}`]; }).sort();
    const jest = Object.entries(S.PRZEJSCIA).flatMap(([a, l]) => l.map((b) => `${a}>${b}`)).sort();
    assert.deepEqual(jest, oczek);
  });
});

describe("początek, południe", () => {
  test("sześć typów bandytów i pięć akcji", () => {
    assert.deepEqual(S.TYPY, ["powodziowi", "srebrni", "elektryczni", "brudni", "oficjalni", "niewidzialni"]);
    assert.deepEqual([...S.AKCJE].sort(), ["csss", "przedmiot", "przyneta", "szybka", "zmiana"]);
  });
  test("zakupy: od 0 do 3 przedmiotów, czwarty odrzucony", () => {
    const s = przygotowania();
    S.kup(s, []); assert.equal(s.przedmioty.length, 0);
    S.kup(s, ["a", "b", "c"]); assert.equal(s.przedmioty.length, 3);
    assert.throws(() => S.kup(s, ["a", "b", "c", "d"]), niedozwolone);
  });
});

describe("popołudnie: sześć godzin przygotowań", () => {
  test("każda akcja zajmuje godzinę, siódmej nie ma", () => {
    const s = przygotowania();
    for (const [i, pokoj] of ["par1", "par2", "par3", "par4", "par5", "par6"].entries()) {
      S.zmontuj(s, pokoj, P, 1);
      assert.equal(s.godzina, i + 1);
    }
    assert.throws(() => S.zmontuj(s, "pie1", P, 1), niedozwolone);
    assert.throws(() => S.szukaj(s, 1), niedozwolone);
    assert.throws(() => S.barykaduj(s, ["A", "B"]), niedozwolone);
    assert.throws(() => S.milyCzas(s, []), niedozwolone);
  });
  test("zmontuj pułapkę: k6 1–2 siła 1, 3–4 siła 2, 5–6 siła 3", () => {
    const sily = [1, 2, 3, 4, 5, 6].map((k) => S.zmontuj(przygotowania(), "par1", P, k).sila);
    assert.deepEqual(sily, [1, 1, 2, 2, 3, 3]);
  });
  test("jedna pułapka na pokój, na schodach wolno (doprecyzowanie 5)", () => {
    const s = przygotowania();
    S.zmontuj(s, "par4", P, 3);
    assert.throws(() => S.zmontuj(s, "par4", P, 3), niedozwolone);
    assert.equal(s.godzina, 1);
  });
  test("poszukaj zasobów: 1–2 nic", () => {
    for (const k of [1, 2]) {
      const s = przygotowania();
      assert.equal(S.szukaj(s, k), "nic");
      assert.equal(s.przedmioty.length, 0);
      assert.equal(s.godzina, 1);
    }
  });
  test("poszukaj zasobów: 3–4 przedmiot na listę, także czwarty", () => {
    for (const k of [3, 4]) {
      const s = przygotowania();
      S.kup(s, ["a", "b", "c"]);
      assert.equal(S.szukaj(s, k, { przedmiot: "z" }), "przedmiot");
      assert.equal(s.przedmioty.length, 4);
    }
  });
  test("poszukaj zasobów: 5–6 od razu wzmacnia pułapkę o 1", () => {
    for (const k of [5, 6]) {
      const s = przygotowania();
      S.zmontuj(s, "par1", P, 1);
      assert.equal(S.szukaj(s, k, { pokoj: "par1" }), "wzmocnienie");
      assert.equal(s.pulapki.par1.sila, 2);
      assert.equal(s.przedmioty.length, 0);
    }
  });
  test("doprecyzowanie 11: 5–6 bez pułapki do wzmocnienia przepada", () => {
    const s = przygotowania();
    assert.equal(S.szukaj(s, 5), "przepada");
    S.zmontuj(s, "par1", P, 6);
    assert.equal(S.szukaj(s, 6), "przepada");
    assert.equal(s.pulapki.par1.sila, 3);
  });
  test("wzmocnij pułapkę: zużywa przedmiot, +1, najwyżej 3", () => {
    const s = przygotowania();
    S.kup(s, ["a", "b", "c"]);
    S.zmontuj(s, "par1", P, 3);
    S.wzmocnij(s, 0, "par1");
    assert.equal(s.pulapki.par1.sila, 3);
    assert.equal(S.przedmiotyWolne(s).length, 2);
    assert.throws(() => S.wzmocnij(s, 1, "par1"), niedozwolone);
    S.zmontuj(s, "par2", P, 1);
    assert.throws(() => S.wzmocnij(s, 0, "par2"), niedozwolone);
  });
  test("miły czas: każdy zużyty przedmiot to 1 przerzut; drugiego miłego czasu nie ma", () => {
    const s = przygotowania();
    S.kup(s, ["a", "b", "c"]);
    S.milyCzas(s, [0, 1]);
    assert.equal(s.przerzuty, 2);
    assert.equal(s.godzina, 1);
    assert.equal(S.przedmiotyWolne(s).length, 1);
    assert.throws(() => S.milyCzas(s, [2]), niedozwolone);
  });
  test("miły czas: tego samego przedmiotu nie liczy się dwa razy", () => {
    const s = przygotowania();
    S.kup(s, ["a"]);
    assert.throws(() => S.milyCzas(s, [0, 0]), niedozwolone);
  });
  test("barykady: dwa razy po 2 wejścia, trzecie odrzucone", () => {
    const s = przygotowania();
    S.barykaduj(s, ["A", "B"]);
    assert.deepEqual(S.wejsciaWolne(s), ["C", "D", "E", "F"]);
    assert.throws(() => S.barykaduj(s, ["A", "C"]), niedozwolone);
    assert.throws(() => S.barykaduj(s, ["C", "C"]), niedozwolone);
    S.barykaduj(s, ["C", "D"]);
    assert.deepEqual(S.wejsciaWolne(s), ["E", "F"]);
    assert.throws(() => S.barykaduj(s, ["E", "F"]), niedozwolone);
    assert.equal(s.godzina, 2);
  });
});

describe("kryjówka i wejście", () => {
  test("bez zaznaczonej kryjówki bitwa się nie zaczyna", () => {
    assert.throws(() => S.zacznijBitwe(przygotowania()), niedozwolone);
  });
  test("k6 1–6 to wejścia A–F", () => {
    ["A", "B", "C", "D", "E", "F"].forEach((l, i) => {
      const s = bitwa();
      S.wejdzDoDomu(s, i + 1);
      assert.equal(s.wejscie, l);
      assert.equal(s.gdzie, S.WEJSCIA[l]);
    });
  });
  test("trafienie w barykadę: przerzut losowania", () => {
    const s = bitwa({ barykady: ["A", "B"] });
    assert.deepEqual(typy(S.wejdzDoDomu(s, 2)), ["barykada"]);
    assert.equal(s.krok, "wejscie");
    assert.deepEqual(s.odwiedzone, []);
    S.wejdzDoDomu(s, 3);
    assert.equal(s.wejscie, "C");
  });
  test("dwa wolne wejścia: 1–3 pierwsze, 4–6 drugie", () => {
    for (let k = 1; k <= 6; k++) {
      const s = bitwa({ barykady: ["A", "B", "C", "D"] });
      S.wejdzDoDomu(s, k);
      assert.equal(s.wejscie, k <= 3 ? "E" : "F", "k6=" + k);
    }
  });
  test("jedno wolne wejście (Powodziowi i dwie barykady): wchodzą nim", () => {
    const s = bitwa({ typ: "powodziowi", barykady: ["B", "C", "D", "E"] });
    S.wejdzDoDomu(s);
    assert.equal(s.wejscie, "F");
  });
  test("doprecyzowanie 1: wejście jest przed pierwszą akcją, pokój wejściowy sprawdzają i pułapka działa", () => {
    const s = bitwa({ pulapki: { par1: 2 } });
    assert.equal(s.krok, "wejscie");
    assert.throws(() => S.czekaj(s), niedozwolone);
    S.wejdzDoDomu(s, 2);
    assert.deepEqual(s.odwiedzone, ["par1"]);
    assert.equal(s.krok, "pulapka");
    S.testPulapki(s, 1);
    assert.equal(s.krok, "akcja");
  });
});

describe("pułapki", () => {
  const przyPulapce = (sila, opcje = {}) => { const s = bitwa({ pulapki: { par1: sila }, ...opcje }); S.wejdzDoDomu(s, 2); return s; };
  for (const sila of [1, 2, 3]) {
    test(`siła ${sila}: k6 do ${2 * sila} włącznie to Guz, wyżej pudło i +1 Wkurzenie`, () => {
      for (let k = 1; k <= 6; k++) {
        const s = przyPulapce(sila);
        S.testPulapki(s, k);
        assert.equal(s.guzy, k <= 2 * sila ? 1 : 0, "guzy przy k6=" + k);
        assert.equal(s.wkurzenie, k <= 2 * sila ? 0 : 1, "wkurzenie przy k6=" + k);
        assert.notEqual(s.pulapki.par1.stan, "czeka");
      }
    });
  }
  test("przerzut z miłego czasu: nowy rzut zamiast pudła", () => {
    const s = przyPulapce(1, { przerzuty: 1 });
    S.testPulapki(s, 6);
    assert.equal(s.krok, "przerzut");
    assert.equal(s.wkurzenie, 0);
    S.przerzut(s, true);
    S.testPulapki(s, 2);
    assert.deepEqual([s.guzy, s.wkurzenie, s.przerzuty], [1, 0, 0]);
  });
  test("rezygnacja z przerzutu: pudło, przerzut zostaje", () => {
    const s = przyPulapce(1, { przerzuty: 1 });
    S.testPulapki(s, 3);
    S.przerzut(s, false);
    assert.deepEqual([s.guzy, s.wkurzenie, s.przerzuty, s.pulapki.par1.stan], [0, 1, 1, "przepadla"]);
  });
  test("doprecyzowanie 5: pułapka działa raz", () => {
    const s = przyPulapce(3);
    S.testPulapki(s, 1);
    s.gdzie = "par5"; s.odwiedzone.push("par5"); s.trasa.push("par5"); s.krok = "akcja";
    S.przyneta(s, "par1");
    assert.equal(s.guzy, 1);
    assert.notEqual(s.krok, "pulapka");
  });
  test("doprecyzowanie 5: szósty Guz w pokoju z kryjówką ratuje", () => {
    const s = bitwa({ kryjowka: "par1", pulapki: { par1: 3 } });
    s.guzy = 5;
    S.wejdzDoDomu(s, 2);
    S.testPulapki(s, 6);
    assert.deepEqual([s.final.dobry, s.final.powod], [true, "guzy"]);
  });
  test("pudło w pokoju z kryjówką kończy się źle", () => {
    const s = bitwa({ kryjowka: "par1", pulapki: { par1: 1 } });
    S.wejdzDoDomu(s, 2);
    S.testPulapki(s, 6);
    assert.equal(s.final.dobry, false);
  });
});

describe("ruch bandytów", () => {
  test("doprecyzowanie 2: 6 pokoi to k6 = numer, 3 pokoje to 1–2, 3–4, 5–6", () => {
    assert.deepEqual([1, 2, 3, 4, 5, 6].map((k) => S.pokojZKostki("parter", k)), ["par1", "par2", "par3", "par4", "par5", "par6"]);
    for (const [p, pre] of [["piwnica", "piw"], ["poddasze", "pod"]])
      assert.deepEqual([1, 2, 3, 4, 5, 6].map((k) => S.pokojZKostki(p, k)), [1, 1, 2, 2, 3, 3].map((n) => pre + n));
  });
  test("doprecyzowanie 2: pokój już sprawdzony, więc rzut jeszcze raz", () => {
    const s = stoja("par1", []);
    assert.deepEqual(typy(S.ruch(s, 1)), ["juzByli"]);
    assert.equal(s.krok, "ruch");
    assert.equal(s.gdzie, "par1");
  });
  test("doprecyzowanie 2: ostatni pokój piętra bez rzutu", () => {
    const s = stoja("pod1", ["pod2"]);
    assert.equal(S.planRuchu(s).cel, "pod3");
    S.ruch(s);
    assert.ok(s.odwiedzone.includes("pod3"));
  });
  test("doprecyzowanie 3: stają w pierwszym niesprawdzonym pokoju po drodze", () => {
    const s = stoja("par2", []);
    S.ruch(s, 1); // cel: Kuchnia, po drodze Pokój dzienny
    assert.equal(s.gdzie, "par3");
    assert.deepEqual(s.odwiedzone, ["par2", "par3"]);
  });
  test("doprecyzowanie 3: sprawdzone mijają", () => {
    const s = stoja("par2", ["par3"]);
    S.ruch(s, 1);
    assert.equal(s.gdzie, "par4");
    assert.deepEqual(s.trasa, ["par2", "par3", "par4"]);
  });
  test("doprecyzowanie 13: w trybie opowieści wskazuje się niesprawdzony pokój", () => {
    const s = stoja("par1", []);
    assert.throws(() => S.ruch(s, null, "par1"), niedozwolone);
    assert.throws(() => S.ruch(s, null, "pie1"), niedozwolone);
    S.ruch(s, null, "par5");
    assert.equal(s.gdzie, "par5");
  });
});

describe("schody", () => {
  const naSchodach = (sprawdzone) => { const s = stoja("par3", sprawdzone); S.ruch(s, 4); return s; };
  test("0 i 1 sprawdzony pokój: bez rzutu (doprecyzowanie 4)", () => {
    const zero = bitwa();
    zero.gdzie = "par3"; zero.odwiedzone = []; zero.krok = "ruch"; zero.trasa = ["par3"];
    S.ruch(zero, 4);
    assert.equal(zero.krok, "akcja");
    assert.equal(naSchodach([]).krok, "akcja"); // sprawdzony tylko par3
  });
  test("k6 mniejszy od liczby sprawdzonych: idą wyżej; równy: zostają; schody się nie liczą", () => {
    for (let k = 1; k <= 6; k++) {
      const s = naSchodach(["par1", "par5"]); // sprawdzone bez schodów: par1, par3, par5 = 3
      assert.equal(s.krok, "schody");
      S.rzutNaSchodach(s, k);
      assert.equal(S.pietro(s.gdzie), k < 3 ? "pietro" : "parter", "k6=" + k);
    }
  });
  test("doprecyzowanie 4: rzut także przy przechodzeniu przez schody, raz na turę", () => {
    const s = stoja("par3", ["par2", "par4"]);
    S.ruch(s, 5); // do Jadalni przez schody
    assert.equal(s.krok, "schody");
    assert.equal(s.gdzie, "par4");
    S.rzutNaSchodach(s, 6);
    assert.equal(s.gdzie, "par5");
    assert.equal(s.krok, "akcja");
  });
  test("po wejściu na górę w tej turze nie ma drugiego rzutu", () => {
    const s = stoja("par3", ["par1", "par5", "pie1", "pie2", "pie3"]);
    S.ruch(s, 4);
    S.rzutNaSchodach(s, 1);
    assert.equal(s.gdzie, "pie4");
    assert.equal(s.krok, "akcja");
  });
  test("doprecyzowanie 4: z poddasza nie ma wyżej", () => {
    const s = stoja("pod1", ["pod3"]);
    S.ruch(s);
    assert.equal(s.gdzie, "pod2");
    assert.equal(s.krok, "akcja");
  });
  test("całe piętro sprawdzone i stoją na schodach: znów rzut, sami nie schodzą w dół", () => {
    const s = stoja("par4", naPietrze("parter"));
    S.ruch(s);
    assert.equal(s.krok, "schody");
    S.rzutNaSchodach(s, 6);
    assert.equal(s.gdzie, "par4");
  });
});

describe("akcje", () => {
  const wAkcji = (opcje = {}, gdzie = "par1", odw = []) => stoja(gdzie, odw, opcje, "akcja");
  test("jedna akcja na turę i każda tylko raz na grę", () => {
    const s = wAkcji({ przedmioty: 2 });
    S.uzyjPrzedmiotu(s, 0, 6, 1);
    assert.throws(() => S.csss(s), niedozwolone);
    s.krok = "akcja";
    assert.throws(() => S.uzyjPrzedmiotu(s, 1, 6, 1), niedozwolone);
    assert.ok(!S.akcjeDostepne(s).includes("przedmiot"));
  });
  test("szybka pułapka: 1–3 siła 1, 4–6 siła 2", () => {
    const sily = [1, 2, 3, 4, 5, 6].map((k) => { const s = wAkcji(); S.szybkaPulapka(s, "par5", P, k); return s.pulapki.par5.sila; });
    assert.deepEqual(sily, [1, 1, 1, 2, 2, 2]);
  });
  test("szybka pułapka tylko w nieodwiedzonym pokoju bez pułapki; na schodach wolno", () => {
    const s = wAkcji({ pulapki: { par5: 1 } });
    assert.throws(() => S.szybkaPulapka(s, "par1", P, 1), niedozwolone);
    assert.throws(() => S.szybkaPulapka(s, "par5", P, 1), niedozwolone);
    S.szybkaPulapka(s, "par4", P, 1);
    assert.equal(s.krok, "ruch");
  });
  test("użycie przedmiotu: ja ≥ oni daje Guza (remis też), inaczej +1 Wkurzenie", () => {
    for (const [ja, oni, g, w] of [[4, 4, 1, 0], [1, 1, 1, 0], [6, 1, 1, 0], [3, 4, 0, 1], [1, 6, 0, 1]]) {
      const s = wAkcji({ przedmioty: 1 });
      S.uzyjPrzedmiotu(s, 0, ja, oni);
      assert.deepEqual([s.guzy, s.wkurzenie], [g, w], `${ja} vs ${oni}`);
      assert.equal(S.przedmiotyWolne(s).length, 0);
    }
  });
  test("bez przedmiotów z przygotowań nie ma akcji „użycie przedmiotu”", () => {
    assert.ok(!S.akcjeDostepne(wAkcji()).includes("przedmiot"));
  });
  test("ćśśś: piętro niżej i −1 Wkurzenie, to jest ich ruch (doprecyzowanie 7)", () => {
    for (const [z, na] of [["pod1", "pie4"], ["pie1", "par4"], ["par1", "piw1"]]) {
      const s = wAkcji({ kryjowka: "par6" }, z);
      s.wkurzenie = 3;
      S.csss(s);
      assert.equal(s.gdzie, na);
      assert.equal(s.wkurzenie, 2);
      assert.equal(s.krok, "akcja");
      assert.equal(s.tura, 1);
    }
  });
  test("doprecyzowanie 7: gdy nie ma gdzie zejść (piwnica, zalana piwnica), tylko −1 Wkurzenie", () => {
    for (const [opcje, z] of [[{}, "piw2"], [{ typ: "powodziowi" }, "par1"]]) {
      const s = wAkcji(opcje, z);
      s.wkurzenie = 2;
      S.csss(s);
      assert.equal(s.gdzie, z);
      assert.equal(s.wkurzenie, 1);
      assert.equal(s.krok, "ruch");
    }
  });
  test("ćśśś przy 0 Wkurzeń nie schodzi poniżej zera", () => {
    const s = wAkcji();
    S.csss(s);
    assert.equal(s.wkurzenie, 0);
  });
  test("doprecyzowanie 8: przynęta w dowolny pokój, po drodze nic nie sprawdzają", () => {
    const s = wAkcji({ pulapki: { par5: 3 } });
    S.przyneta(s, "pie6");
    assert.equal(s.gdzie, "pie6");
    assert.deepEqual(s.odwiedzone, ["par1", "pie6"]);
    assert.equal(s.pulapki.par5.stan, "czeka");
    assert.deepEqual(s.trasa, ["par1", "par5", "par4", "pie4", "pie6"]);
  });
  test("doprecyzowanie 8: przynęty nie da się postawić tam, dokąd droga prowadzi przez kryjówkę", () => {
    const s = wAkcji({ kryjowka: "par5" });
    assert.ok(!S.pokojeNaPrzynete(s).includes("pie6"));
    assert.ok(!S.pokojeNaPrzynete(s).includes("par5"));
    assert.throws(() => S.przyneta(s, "pie6"), niedozwolone);
  });
  test("zmiana kryjówki: inne pomieszczenie", () => {
    const s = wAkcji({ kryjowka: "pod3" });
    assert.throws(() => S.zmienKryjowke(s, "pod3"), niedozwolone);
    S.zmienKryjowke(s, "pie1");
    assert.equal(s.kryjowka, "pie1");
    assert.equal(s.krok, "ruch");
  });
  test("kolejność tury: akcja, potem ruch, potem pułapka", () => {
    const s = wAkcji();
    assert.throws(() => S.ruch(s, 5), niedozwolone);
    S.szybkaPulapka(s, "par5", P, 4);
    assert.throws(() => S.testPulapki(s, 1), niedozwolone);
    S.ruch(s, 5);
    assert.equal(s.krok, "pulapka");
    S.testPulapki(s, 4);
    assert.equal(s.krok, "akcja");
  });
  test("doprecyzowanie 6: kryjówka, znajdują cię także przechodząc przez sprawdzony pokój", () => {
    const s = stoja("par3", ["par4"], { kryjowka: "par4" });
    S.ruch(s, 5);
    assert.deepEqual([s.final.dobry, s.final.powod, s.gdzie], [false, "kryjowka", "par4"]);
  });
});

describe("typy bandytów", () => {
  test("Powodziowi: A wykreślone, kostka 1 to przerzut", () => {
    const s = bitwa({ typ: "powodziowi" });
    assert.deepEqual(S.wejsciaWolne(s), ["B", "C", "D", "E", "F"]);
    assert.deepEqual(typy(S.wejdzDoDomu(s, 1)), ["barykada"]);
  });
  test("doprecyzowanie 12: Powodziowi, cała piwnica odpada (pułapki, kryjówka, przynęta, szybka)", () => {
    const p = przygotowania("powodziowi");
    for (const id of ["piw1", "piw2", "piw3"]) {
      assert.throws(() => S.zmontuj(p, id, P, 1), niedozwolone);
      assert.throws(() => S.schowajSie(p, id), niedozwolone);
    }
    const s = stoja("par1", [], { typ: "powodziowi" }, "akcja");
    for (const lista of [S.pokojeNaPrzynete(s), S.pokojeNaSzybka(s), S.pokojeNaKryjowke(s)])
      assert.ok(!lista.some((id) => id.startsWith("piw")));
  });
  test("Srebrni: najpierw Kuchnia i Salonik, bez rzutu na pokój", () => {
    const s = stoja("par6", [], { typ: "srebrni" });
    assert.equal(S.planRuchu(s).powod, "srebrni");
    assert.ok(["par1", "par2"].includes(S.planRuchu(s).cel));
    for (let i = 0; i < 12 && !["par1", "par2"].every((id) => s.odwiedzone.includes(id)); i++) {
      assert.equal(s.krok, "ruch");
      S.ruch(s);
      assert.notEqual(s.krok, "schody");
      s.krok = "ruch";
    }
    assert.ok(s.odwiedzone.includes("par1") && s.odwiedzone.includes("par2"));
  });
  test("doprecyzowanie 12: Srebrni z piwnicy wchodzą bez rzutu", () => {
    const s = stoja("piw1", ["piw2", "piw3"], { typ: "srebrni" });
    S.ruch(s);
    assert.equal(s.gdzie, "par4");
    assert.equal(s.krok, "akcja");
  });
  test("Srebrni po sprawdzeniu obu pokojów rzucają na schodach jak inni", () => {
    const s = stoja("par4", ["par1", "par2", "par3", "par5", "par6"], { typ: "srebrni" });
    S.ruch(s);
    assert.equal(s.krok, "schody");
  });
  test("Elektryczni: szybka pułapka najwyżej siła 1; przygotowane normalne", () => {
    const s = stoja("par1", [], { typ: "elektryczni" }, "akcja");
    S.szybkaPulapka(s, "par5", P, 6);
    assert.equal(s.pulapki.par5.sila, 1);
    assert.equal(S.zmontuj(przygotowania("elektryczni"), "par1", P, 6).sila, 3);
  });
  test("Brudni: szybka pułapka +1; przygotowane bez premii", () => {
    for (const [k, sila] of [[1, 2], [3, 2], [4, 3], [6, 3]]) {
      const s = stoja("par1", [], { typ: "brudni" }, "akcja");
      S.szybkaPulapka(s, "par5", P, k);
      assert.equal(s.pulapki.par5.sila, sila, "k6=" + k);
    }
    assert.equal(S.zmontuj(przygotowania("brudni"), "par1", P, 1).sila, 1);
  });
  test("Oficjalni: zawsze E", () => {
    const s = bitwa({ typ: "oficjalni" });
    S.wejdzDoDomu(s);
    assert.equal(s.wejscie, "E");
  });
  test("Oficjalni: E zablokowane, więc losują", () => {
    const s = bitwa({ typ: "oficjalni", barykady: ["E", "A"] });
    assert.deepEqual(typy(S.wejdzDoDomu(s, 5)), ["barykada"]);
    S.wejdzDoDomu(s, 2);
    assert.equal(s.wejscie, "B");
  });
  test("Niewidzialni: ignorują pierwszą pułapkę, druga działa", () => {
    const s = bitwa({ typ: "niewidzialni", pulapki: { par1: 3, par5: 3 } });
    S.wejdzDoDomu(s, 2);
    assert.deepEqual([s.guzy, s.wkurzenie, s.krok], [0, 0, "akcja"]);
    s.krok = "ruch";
    S.ruch(s, 5);
    assert.equal(s.krok, "pulapka");
  });
});

describe("koniec gry", () => {
  test("szósty Guz z przedmiotu: dobry finał od razu", () => {
    const s = stoja("par1", [], { przedmioty: 1 }, "akcja");
    s.guzy = 5;
    S.uzyjPrzedmiotu(s, 0, 2, 2);
    assert.deepEqual([s.guzy, s.final.dobry, s.krok], [6, true, "final"]);
  });
  test("szóste Wkurzenie z przedmiotu i z pułapki: zły finał", () => {
    const a = stoja("par1", [], { przedmioty: 1 }, "akcja");
    a.wkurzenie = 5;
    S.uzyjPrzedmiotu(a, 0, 1, 2);
    assert.equal(a.final.dobry, false);
    const b = bitwa({ pulapki: { par1: 1 } });
    b.wkurzenie = 5;
    S.wejdzDoDomu(b, 2);
    S.testPulapki(b, 3);
    assert.deepEqual([b.wkurzenie, b.final.dobry, b.final.powod], [6, false, "wkurzenie"]);
  });
  test("wejście do pokoju z kryjówką: zły finał", () => {
    const s = bitwa({ kryjowka: "par1" });
    S.wejdzDoDomu(s, 2);
    assert.deepEqual([s.final.dobry, s.final.powod], [false, "kryjowka"]);
  });
  test("policja: k6 mniejszy od liczby Guzów to dobry finał (0, 1, 2 Guzy, remis, reszta)", () => {
    for (let g = 0; g <= 5; g++) for (let k = 1; k <= 6; k++) {
      const s = bitwa();
      s.guzy = g; s.krok = "policja";
      S.rzutNaPolicje(s, k);
      assert.equal(s.final.dobry, k < g, `guzy ${g}, k6 ${k}`);
    }
  });
  const bezAkcji = (s) => { for (const a of S.AKCJE) s.akcje[a] = true; return s; };
  test("doprecyzowanie 9: brak pułapek na ich piętrze i wyżej oraz brak akcji, więc rzut na policję", () => {
    const s = bezAkcji(bitwa({ pulapki: { piw2: 1 } })); // pułapka niżej nie liczy się
    S.wejdzDoDomu(s, 2);
    assert.equal(s.krok, "policja");
  });
  test("doprecyzowanie 9: pułapka wyżej jeszcze trzyma grę", () => {
    const s = bezAkcji(bitwa({ pulapki: { pie1: 1 } }));
    S.wejdzDoDomu(s, 2);
    assert.equal(s.krok, "akcja");
    assert.throws(() => S.rzutNaPolicje(s, 1), niedozwolone);
  });
  test("doprecyzowanie 9: została akcja, więc jeszcze nie policja", () => {
    const s = bitwa();
    S.wejdzDoDomu(s, 2);
    assert.equal(s.krok, "akcja");
  });
  test("doprecyzowanie 10: poddasze sprawdzone, „nic więcej nie robię” prowadzi do rzutu na policję", () => {
    const s = stoja("pod2", naPietrze("poddasze"), { kryjowka: "par6" }, "akcja");
    S.czekaj(s);
    S.ruch(s);
    assert.equal(s.krok, "policja");
  });
  test("doprecyzowanie 10: po zwykłej akcji na sprawdzonym poddaszu pozostałe akcje nie przepadają", () => {
      const s = stoja("pod2", naPietrze("poddasze"), { kryjowka: "par6", przedmioty: 1, pulapki: { par1: 3 } }, "akcja");
      s.guzy = 4;
      S.uzyjPrzedmiotu(s, 0, 6, 1);
      S.ruch(s);
      assert.ok(S.akcjeDostepne(s).includes("przyneta"));
      assert.equal(s.krok, "akcja"); // gracz nie powiedział „nic więcej nie robię”
    });
  test("finałowy rzut k6 wybiera pozycję z tabeli, tylko raz", () => {
    for (let k = 1; k <= 6; k++) {
      const s = bitwa();
      s.krok = "policja";
      S.rzutNaPolicje(s, 1);
      assert.equal(S.rzutFinalowy(s, k).nr, k);
      assert.throws(() => S.rzutFinalowy(s, k), niedozwolone);
    }
  });
  test("kostka spoza 1–6 jest odrzucana", () => {
    for (const k of [0, 7, 1.5, null]) assert.throws(() => S.wejdzDoDomu(bitwa(), k), niedozwolone);
  });
});

describe("niezmienniki na partiach bota", () => {
  for (const styl of ["rozsadny", "losowy"]) {
    test(`3000 partii, styl ${styl}`, () => {
      for (let ziarno = 1; ziarno <= 3000; ziarno++) {
        const uzyte = {};
        const sprawdz = (co, zd, s) => {
          const gdzie = `ziarno ${ziarno}, po „${co}”`;
          if (S.AKCJE.includes(co)) uzyte[co] = (uzyte[co] || 0) + 1;
          assert.ok(s.guzy >= 0 && s.guzy <= 6, gdzie + ": guzy " + s.guzy);
          assert.ok(s.wkurzenie >= 0 && s.wkurzenie <= 6, gdzie + ": wkurzenie " + s.wkurzenie);
          for (const t of Object.values(s.pulapki)) assert.ok([1, 2, 3].includes(t.sila), gdzie + ": siła " + t.sila);
          assert.equal(new Set(s.odwiedzone).size, s.odwiedzone.length, gdzie + ": powtórzony pokój");
          for (let i = 1; i < s.trasa.length; i++)
            assert.ok(S.PRZEJSCIA[s.trasa[i - 1]].includes(s.trasa[i]), `${gdzie}: skok ${s.trasa[i - 1]} → ${s.trasa[i]}`);
        };
        const s = partia(ziarno, { styl, sledz: sprawdz });
        sprawdz("koniec", [], s);
        for (const [a, n] of Object.entries(uzyte)) assert.equal(n, 1, `ziarno ${ziarno}: akcja ${a} użyta ${n} razy`);
        assert.ok(s.final && s.final.nr >= 1 && s.final.nr <= 6, "partia bez końca, ziarno " + ziarno);
        assert.equal(s.faza, "final");
      }
    });
  }
});
