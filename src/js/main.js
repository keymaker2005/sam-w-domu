// main.js — start gry.
import { tytul, menu, migawka, wznowPartie } from "./gra.js";
import { ikona } from "./ui.js";
import { ATLAS, img } from "./zasoby.js";
import { odblokuj, dzwiek } from "./dzwiek.js";

const niebo = document.querySelector("#niebo .pas"); // nagłówek ze strony 1 PDF-a, złożony z osobnych rysunków
for (const n of ["dom", "dziecko", "dym", "logo", "gorka", "kopce", "bandyta1", "bandyta2", "furgonetka", "plot", "ksiezyc", "gwiazda"]) { const a = ATLAS[n], i = img(n, "n-" + n); i.style.cssText = `left:${(a.x / 2480) * 100}%;top:${(a.y / 354) * 100}%;width:${(a.pw / 2480) * 100}%`; niebo.append(i); }
niebo.append(img("slonce", "n-slonce"));
const m = document.getElementById("menu"); m.append(ikona("zeszyt", 30)); m.addEventListener("click", () => { odblokuj(); dzwiek("klik"); menu(); });
addEventListener("pointerdown", odblokuj, { once: true });
function start(d) { document.fonts?.load("20px 'Purple Purse'").catch(() => {}); document.fonts?.load("20px 'La Belle Aurore'").catch(() => {}); d?.partia?.faza && !["final"].includes(d.partia.faza) ? wznowPartie(d.partia) : tytul(); document.body.classList.add("gotowe"); }
const hot = window.claude?.hot; // nowa wersja strony nie gubi trwającej partii
if (hot?.ready) { hot.snapshot?.(() => ({ partia: document.body.dataset.ekran === "tytul" ? null : migawka() })); hot.ready(start); } else start(hot?.data);
