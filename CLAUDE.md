# SAM w DOMu — instrukcja dla AI

Cyfrowa adaptacja papierowej gry przyjaciela właściciela. Najpierw przeczytaj `KANON.md` (co jest nietykalne) i `STAN.md` (gdzie stanęliśmy). Rozmowa i teksty: po polsku, prosto, „było → jest".

## Zasady pracy
- Zasady gry i teksty z tabel należą do autora: nie zmieniaj ich bez słowa właściciela. Nowe doprecyzowanie = wpis w `KANON.md` **i** w `src/js/zasady.js` (gracz ma je widzieć).
- Najpierw pomysł gracza, gotowiec dopiero na prośbę (`KANON.md`, punkt 0). Nowych żartów nie dopisuj bez autora.
- Najpierw oryginalny rysunek z PDF-a (`src/grafika/`), dopiero potem nowy, i tylko kreską z `kredka.js`.
- Czerwony kolor na planie = bandyci. Niebieski i zielony = bohater.
- Teksty bez rodzaju gracza (czas teraźniejszy, 2. osoba). Imiona tylko w mianowniku.
- Gra nie łączy się z siecią i musi działać z dysku. Żadnych bibliotek z zewnątrz.
- Commit i udostępnianie komukolwiek tylko za zgodą właściciela. Repozytorium jest publiczne: nie wpisuj tu danych prywatnych, a autorem zapisu jest `keymaker2005 <235350348+keymaker2005@users.noreply.github.com>`, nigdy prawdziwy e-mail.

## Komendy (w tym folderze)
| Komenda | Co robi |
|---|---|
| `npm ci` | raz, po pobraniu repozytorium; testy w przeglądarce potrzebują też `npx playwright install chromium`, jeśli jej jeszcze nie ma |
| `npm run build` | składa wszystko w `SAM w DOMu.html` w tym folderze (ok. 1 s); to plik roboczy, git go pomija |
| `npm test` | zasady: testy z PDF-a i 6000 partii automatu |
| `npm run symulacja` | trudność gry (odsetek wygranych) |
| `npm run partie` | automat przechodzi 4 pełne partie w przeglądarce |
| `npm run ekrany` | wznawianie z każdej fazy, dawne usterki, „najpierw pomysł gracza” i dźwięk (po `build`); szybciej w częściach, np. `node testy/usterki.mjs "" 1/3`, ale nie więcej niż 6 przeglądarek naraz |
| `npm run grafika` | wycina rysunki od nowa ze `zrodla/` |

## Nowa wersja
1. Numer w `package.json` i `package-lock.json`, wpis w `CHANGELOG.md`, wiersz w tabeli w `README.md` (w „Na stronie od” wpisz „jeszcze nie”), stan w `STAN.md`.
2. `npm run build`, potem `npm test`, `npm run ekrany` i `npm run partie`. Gotowy plik skopiuj jako `wydania/SAM w DOMu X.Y.Z.html`; wydanego pliku już nie zmieniaj.
3. Za zgodą właściciela: commit „Wersja X.Y.Z: …”, znacznik `git tag -a vX.Y.Z -m "…"`, `git push --follow-tags`.
4. Podmiana publicznych stron to osobna zgoda. Są dwie (adresy w `STAN.md`) i mają pokazywać tę samą wersję:
   - claude.ai: nowa wersja artefaktu; jej identyfikator wpisz w `STAN.md` („Jak cofnąć”).
   - GitHub: sklonuj `keymaker2005/gra-sam-w-domu` do folderu tymczasowego, podmień `index.html` na plik z `wydania/`, zapisz i wypchnij na `main` (autor zapisu jak w „Zasady pracy”). Po 1–2 minutach porównaj sumę sha256 strony z wydanym plikiem.
   - Datę i godzinę wpisz w `README.md` i `CHANGELOG.md`.

## Gdzie co jest
`src/js/`: `silnik.js` zasady (bez ekranu i losowania), `gra.js` ekrany i przebieg, `plan.js` plan domu, `kredka.js` rysowanie kredką, `rysunki.js` nowe rysunki, `tresc.js` teksty, `zasady.js` okno zasad, `dzwiek.js` muzyka i efekty, `pamiatka.js` kartka z partii, `ui.js` przyciski, kostka, okna. `narzedzia/`: wycinanie, składanie, zrzuty. `testy/`: `zasady.test.mjs`, `ui-bot.mjs`, `dzwiek.mjs` (sygnał i głośność; inne testy grają z wyłączoną blokadą dźwięku, więc ciszy nie wykryją). `wydania/`: gotowe pliki wszystkich wersji. `zrodla/`: PDF autora i warstwy rysunków.

Zrzuty do obejrzenia: `narzedzia/przegladarka.mjs` (`otworz("telefon")`) i gotowe stany partii w `narzedzia/stany.mjs`. Zielone testy to nie „gotowe": obejrzyj ekran na telefonie i komputerze.
