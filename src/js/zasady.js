// zasady.js — okno „Zasady": tekst autora z PDF-a oraz to, co komputer musiał doprecyzować (KANON.md).
import { h, okno } from "./ui.js";
import { img } from "./zasoby.js";
import * as T from "./tresc.js";

const c = (t) => `<em class="c">${t}</em>`;
export const ZASADY = {
  "Dom to twoja twierdza": ["zamek", [[null, [T.AUTOR.twierdza]]]],
  "Lista przygotowań": ["lista", [
    ["Zmontuj pułapkę", ["1-2: nie wygląda to dobrze (Siła 1)", "3-4: zwykła pułapka (Siła 2)", "5-6: świetna pułapka (Siła 3)"]],
    ["Poszukaj zasobów (w domu)", ["1-2: nic nie znajdujesz", "3-4: znajdujesz użyteczny przedmiot i dopisujesz go do <b>Listy zakupów</b>", "5-6: znajdujesz coś co od razu możesz użyć - wzmocnij jedną pułapkę (Siła +1)"]],
    ["Wzmocnij pułapkę", ["zużyj pasujący przedmiot z zakupów i podnieś Siłę wybranej pułapki o 1 (max. 3)"]],
    ["Spędź miły, świąteczny czas (max. 1 użycie)", ["bawisz się, jesz coś dobrego, robisz domowe spa, albo pierzesz ubrania (<i>ale pachną!</i>)", "za każdy zużyty w tej akcji przedmiot zyskujesz jeden przerzut testu Bandytów na pułapkę"]],
    ["Barykady! (max. 2 użycia)", ["wybierz 2 wejścia, które zablokujesz i wyłączysz z gry", "przerzuć losowanie wejścia jeśli bandyci trafią na barykadę", "jeśli zostaną tylko dwa wejścia wynik 1-3 to pierwsze z nich, a 4-6 drugie (<i>wskaż które jest które</i>)"]],
  ]],
  "Plan bitwy": ["czolgi", [
    [null, ["Na początek bandyci <b>rzucają k6,</b> żeby ustalić, którym wejściem wchodzą do domu (oznaczone na planie od A do F)", "W każdej turze bandyci przechodzą do kolejnego pomieszczenia - możesz rzucić k6 na dane piętro, lub ustalić najlepszą fabularną opcję", "Jeśli w pokoju jest pułapka, <b>rzuć k6:</b><br>• wynik mniejszy lub równy podwójnej sile pułapki to nabity <b>Guz</b> dla bandytów,<br>• w przeciwnym razie pułapka przepada, a bandytom dopisujesz <b>+1 Wkurzenie.</b>", `Drogę włamywaczy zaznaczasz na planie domu ${c("czerwonym")} pisakiem`, `Jeśli bandyci są w pomieszczeniu ze schodami <b>rzuć k6:</b><br>• jeśli wynik jest mniejszy od liczby sprawdzonych ${c("(czerwonych)")} pomieszczeń na tym piętrze, bandyci wchodzą wyżej<br>• schody nie liczą się do sprawdzanych pomieszczeń`, `Odwiedzone ${c("(czerwone)")} pomieszczenia bandyci tylko mijają - nie sprawdzają ich drugi raz`, "Jeśli włamywacze nabiją sobie sześć <b>Guzów</b> to moment aby rzucić na <i>dobrą Tabelę Finału</i>", "Jednak jeśli ich <b>Wkurzenie</b> dojdzie do sześciu lub wejdą do pomieszczenia z kryjówką - to znaczy, że musisz rzucić na <i>złą Tabelę Finału...</i>", "Jeśli na drodze bandytów nie ma już pułapek, a ty nie masz żadnej akcji, od razu <b>rzuć k6:</b><br>• wynik mniejszy od liczby Guzów oznacza, że policja zdążyła - <b>rzuć</b> na <i>dobrą Tabelę Finału</i><br>• w przeciwnym wypadku rzuć na <i>złą Tabelę Finału!</i>"]],
  ]],
  "Akcje": ["wybuch", [
    [null, ["Podczas łażenia bandytów po domu masz kilka możliwości (po jednej w turze, każdej możesz użyć raz na grę):"]],
    ["Szybka pułapka", ["Rysujesz na planie domu improwizowaną pułapkę w nieodwiedzonym pomieszczeniu i ukradkiem wycofujesz się do kryjówki. Siła pułapki zależy od <b>rzutu k6</b> (1-3: siła 1, 4-6: siła 2)."]],
    ["Użycie przedmiotu", ["Jeśli zostało ci coś z przygotowań, teraz jest pora aby tego użyć - <b>opisz</b> konfrontację i <b>rzuć k6</b> za swoją akcję oraz k6 za bandytów - jeśli masz równy lub wyższy wynik nabijasz im <b>Guza!</b> Jeśli nie, to ich <b>Wkurzenie</b> rośnie o 1!"]],
    ["Ćśśś", ["Zastygasz w bezruchu w swojej kryjówce - bandyci schodzą jedno piętro - jeśli byli na piętrze, wracają na parter, a jeśli na parterze, schodzą do piwnicy (o ile nie jest zalana). Dodatkowo trochę się uspokajają (<b>-1 Wkurzenie</b>)."]],
    ["Przynęta", ["Stawiasz na mapie znak „!!!”, który przyciąga włamywaczy do wybranego pokoju. <b>Opisz</b> co takiego się wydarzyło!"]],
    ["Zmiana kryjówki", ["Wybierz inne pomieszczenie w domu i po cichu się do niego przekradnij."]],
  ]],
  "Kolejność tury": [null, [["#", ["Możesz użyć jednej <b>akcji</b> (jeśli jakaś ci pozostała)", `Bandyci przemieszczają się po domu (narysuj ich ruch ${c("czerwonym")} pisakiem)`, "Sprawdzasz efekt pułapki, decyzję na schodach lub przechodzisz do Finałowego Rzutu"]]]],
};
export const DOPRECYZOWANIA = [
  "Wejście do domu to początek bitwy, jeszcze przed pierwszą akcją. Pokój, do którego wchodzą, od razu sprawdzają.",
  "Kostka wskazuje pokój na ich piętrze. Jeśli już tam byli, rzucają jeszcze raz. W piwnicy i na poddaszu są po trzy pokoje: 1-2, 3-4 i 5-6. Do ostatniego niesprawdzonego idą bez rzutu.",
  "Bandyci chodzą przez drzwi narysowane na planie i zatrzymują się w pierwszym niesprawdzonym pomieszczeniu po drodze.",
  "Rzut na schodach wypada, gdy bandyci tam staną albo tamtędy przechodzą, najwyżej raz na turę. Sami idą tylko w górę.",
  "W pokoju mieści się jedna pułapka i działa raz. Na schodach też wolno. W pokoju z kryjówką pułapka działa, zanim cię znajdą: szósty Guz ratuje skórę.",
  "Znajdują cię zawsze, gdy wejdą do pokoju z kryjówką, także gdy tylko przechodzą.",
  "Ćśśś: zejście piętro niżej to cały ich ruch w tej turze, bez rzutu na schodach. Gdy nie mają gdzie zejść, tylko się uspokajają.",
  "Przynęta działa w całym domu. Biegną prosto do niej i po drodze nic nie sprawdzają. Nie da się jej postawić tam, dokąd droga prowadzi przez twoją kryjówkę.",
  "„Na drodze bandytów” to niesprawdzone pokoje na ich piętrze i wyżej. „Nie masz akcji” znaczy, że żadnej nie da się już użyć.",
  "Gdy sprawdzą całe poddasze, nie mają dokąd iść. Możesz dalej używać akcji albo od razu zadzwonić na policję.",
  "Wynik 5-6 przy szukaniu zasobów przepada, jeśli nie ma pułapki do wzmocnienia.",
  "Powodziowi: cała piwnica odpada z gry. Srebrni: dopóki nie sprawdzą Kuchni i Saloniku, nie idą wyżej, a z piwnicy wychodzą bez rzutu.",
  "„Ustalić najlepszą fabularną opcję”: przy każdym ruchu bandytów można zamiast rzutu wskazać pokój, do którego idą.",
  "Pułapka o sile 3 łapie przy każdym wyniku kostki (2 × 3 = 6), więc przy niej nie trzeba rzucać.",
];
export function zasady() {
  const sek = Object.entries(ZASADY).map(([t, [g, cz]]) => h("section", {}, h("h3.naglowek", {}, h("span", {}, t), g ? img(g, "przy-naglowku") : null), cz.map(([n, l]) => [n && n !== "#" ? h("h4", {}, n) : null, l.length === 1 ? h("p", { html: l[0] }) : h(n === "#" ? "ol" : "ul", {}, l.map((x) => h("li", { html: x })))])));
  const band = h("section", {}, h("h3.naglowek", {}, h("span", {}, "Tabela BANDYTÓW"), img("wykrzykniki", "przy-naglowku")), h("ol", {}, Object.values(T.AUTOR.bandyci).map(([a, b]) => h("li", {}, h("b", {}, a), " " + b))));
  okno("Zasady", h("div.zasady", {}, h("p", {}, "Bronisz domu przez jeden wigilijny dzień: rano poznajesz bohatera i bandytów, w południe robisz zakupy, przez sześć godzin zastawiasz pułapki, a o 21:00 zaczyna się bitwa. Komputer pilnuje zasad i podpowiada, co teraz."), sek, band, h("section.doprecyzowania", {}, h("h3.naglowek", {}, "Co doprecyzowała wersja cyfrowa"), h("p", {}, "Zasady wyżej to słowa autora. Na papierze wątpliwości rozstrzyga gracz, tutaj musi to zrobić program:"), h("ol", {}, DOPRECYZOWANIA.map((t) => h("li", {}, t)))), h("p.drobne", {}, "Muzyka: melodie z domeny publicznej („Cicha noc”, „Jingle Bells”, „Deck the Halls”, „We Wish You a Merry Christmas”, „W grocie króla gór” Griega) w nowym, komputerowym wykonaniu. Kroje pisma: Purple Purse, Lora, La Belle Aurore (licencja OFL).")), { szer: 820, kl: "okno-zasady" });
}
