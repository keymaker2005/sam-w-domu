// Gracze-automaty do sprawdzania silnika i trudności gry (npm run symulacja).
import * as S from "../src/js/silnik.js";
export function losowosc(ziarno) { let a = ziarno >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function partia(ziarno, { styl = "rozsadny", typ = undefined, sledz = null } = {}) {
  const r = losowosc(ziarno); const k6 = () => 1 + Math.floor(r() * 6); const z = (l) => l[Math.floor(r() * l.length)];
  const s = S.nowyStan(); s.bandyci.typ = typ === undefined ? S.TYPY[k6() - 1] : typ;
  const log = (o, zd) => sledz && sledz(o, zd, s);
  S.kup(s, ["a", "b", "c"]); s.faza = "przygotowania"; const t = { rodzaj: "x", nazwa: "X" };
  const kolejnosc = styl === "rozsadny" ? ["par4", "pie4", "par5", "par3", "pie5", "pie6", "pie1", "par1", "par2", "par6"] : null;
  while (s.godzina < S.GODZIN) {
    const slabe = S.pulapkiDoWzmocnienia(s); const wolne = S.przedmiotyWolne(s); const ile = Object.keys(s.pulapki).length;
    let co;
    if (styl === "rozsadny") co = ile < 4 || !slabe.length || !wolne.length ? "zmontuj" : "wzmocnij";
    else co = z(["zmontuj", "zmontuj", "szukaj", "wzmocnij", "mily", "barykady"]);
    if (co === "zmontuj") S.zmontuj(s, kolejnosc?.find((p) => S.pokojeNaPulapke(s).includes(p)) ?? z(S.pokojeNaPulapke(s)), t, k6());
    else if (co === "wzmocnij" && slabe.length && wolne.length) S.wzmocnij(s, z(wolne).i, slabe.sort((a, b) => s.pulapki[b].sila - s.pulapki[a].sila)[0]);
    else if (co === "szukaj") { const k = k6(); const w = S.coDajeSzukanie(s, k); S.szukaj(s, k, { przedmiot: "z", pokoj: w === "wzmocnienie" ? z(slabe) : null }); }
    else if (co === "mily" && !s.milyCzas) S.milyCzas(s, wolne.slice(0, 1 + Math.floor(r() * 2)).map((p) => p.i));
    else if (co === "barykady" && s.barykadyUzycia < 2) { const w = S.wejsciaWolne(s).sort(() => r() - 0.5); S.barykaduj(s, w.slice(0, 2)); }
  }
  s.faza = "kryjowka"; S.schowajSie(s, styl === "rozsadny" ? "pod3" : z(Object.keys(S.POKOJE).filter((p) => S.dostepny(s, p)))); S.zacznijBitwe(s);
  let krokow = 0;
  while (!s.final?.nr) {
    if (++krokow > 4000) throw new Error("pętla bez końca, ziarno " + ziarno + " krok " + s.krok);
    if (s.krok === "wejscie") log("wejscie", S.wejdzDoDomu(s, k6()));
    else if (s.krok === "pulapka") log("pulapka", S.testPulapki(s, k6()));
    else if (s.krok === "przerzut") log("przerzut", S.przerzut(s, styl === "rozsadny" || r() < 0.8));
    else if (s.krok === "schody") log("schody", S.rzutNaSchodach(s, k6()));
    else if (s.krok === "ruch") log("ruch", S.ruch(s, k6()));
    else if (s.krok === "policja") log("policja", S.rzutNaPolicje(s, k6()));
    else if (s.krok === "final") S.rzutFinalowy(s, k6());
    else if (s.krok === "akcja") {
      const a = S.akcjeDostepne(s); const naDrodze = S.pulapkiNaDrodze(s);
      let co = null;
      if (styl === "rozsadny") {
        if (a.includes("przyneta") && naDrodze.length && naDrodze.some((p) => S.pokojeNaPrzynete(s).includes(p) && s.pulapki[p].sila >= 2)) co = "przyneta";
        else if (a.includes("przedmiot")) co = "przedmiot"; else if (a.includes("szybka") && S.pokojeNaSzybka(s).some((p) => S.pietro(p) === S.pietro(s.gdzie))) co = "szybka";
        else if (a.includes("csss") && s.wkurzenie > 0) co = "csss"; else if (!naDrodze.length && a.length) co = a[0];
      } else if (a.length && r() < 0.6) co = z(a);
      if (!co) { S.czekaj(s); log("czekaj", []); }
      else if (co === "szybka") { const p = S.pokojeNaSzybka(s); const tu = p.filter((x) => S.pietro(x) === S.pietro(s.gdzie)); log(co, S.szybkaPulapka(s, z(tu.length ? tu : p), t, k6())); }
      else if (co === "przedmiot") log(co, S.uzyjPrzedmiotu(s, z(S.przedmiotyWolne(s)).i, k6(), k6()));
      else if (co === "csss") log(co, S.csss(s));
      else if (co === "przyneta") { const p = S.pokojeNaPrzynete(s); const dobre = naDrodze.filter((x) => p.includes(x)).sort((x, y) => s.pulapki[y].sila - s.pulapki[x].sila); log(co, S.przyneta(s, styl === "rozsadny" && dobre.length ? dobre[0] : z(p))); }
      else if (co === "zmiana") log(co, S.zmienKryjowke(s, z(S.pokojeNaKryjowke(s))));
    }
  }
  s._krokow = krokow; return s;
}
