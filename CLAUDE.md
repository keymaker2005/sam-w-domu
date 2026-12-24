# SAM w DOMu — instrukcja dla AI

Cyfrowa adaptacja papierowej gry przyjaciela właściciela. Najpierw przeczytaj `KANON.md` (co jest nietykalne) i `STAN.md` (gdzie stanęliśmy). Rozmowa i teksty: po polsku, prosto, „było → jest".

## Zasady pracy
- Zasady gry i teksty z tabel należą do autora: nie zmieniaj ich bez słowa właściciela. Nowe doprecyzowanie = wpis w `KANON.md` **i** w `src/js/zasady.js` (gracz ma je widzieć).
- Najpierw oryginalny rysunek z PDF-a (`src/grafika/`), dopiero potem nowy, i tylko kreską z `kredka.js`.
- Czerwony kolor na planie = bandyci. Niebieski i zielony = bohater.
- Teksty bez rodzaju gracza (czas teraźniejszy, 2. osoba). Imiona tylko w mianowniku.
- Gra nie łączy się z siecią i musi działać z dysku. Żadnych bibliotek z zewnątrz.
- Commit i udostępnianie komukolwiek tylko za zgodą właściciela.

## Komendy (w tym folderze)
| Komenda | Co robi |
|---|---|
| `npm install` | raz, po skopiowaniu folderu |
| `npm run build` | składa wszystko w `../SAM w DOMu.html` (ok. 1 s) |
| `npm test` | zasady: testy z PDF-a i 6000 partii automatu |
| `npm run symulacja` | trudność gry (odsetek wygranych) |
| `npm run partie` | automat przechodzi 4 pełne partie w przeglądarce |
| `npm run ekrany` | wznawianie z każdej fazy i dawne usterki (po `build`) |
| `npm run grafika` | wycina rysunki od nowa ze `zrodla/` |

## Gdzie co jest
`src/js/`: `silnik.js` zasady (bez ekranu i losowania), `gra.js` ekrany i przebieg, `plan.js` plan domu, `kredka.js` rysowanie kredką, `rysunki.js` nowe rysunki, `tresc.js` teksty, `zasady.js` okno zasad, `dzwiek.js` muzyka i efekty, `pamiatka.js` kartka z partii, `ui.js` przyciski, kostka, okna. `narzedzia/`: wycinanie, składanie, zrzuty. `testy/`: `zasady.test.mjs`, `ui-bot.mjs`.

Zrzuty do obejrzenia: `narzedzia/przegladarka.mjs` (`otworz("telefon")`) i gotowe stany partii w `narzedzia/stany.mjs`. Zielone testy to nie „gotowe": obejrzyj ekran na telefonie i komputerze.
