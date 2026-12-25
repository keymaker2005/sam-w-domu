# Stan — 25.12.2026

**Gdzie jesteśmy:** wersja 1.1.1 jest na publicznej stronie od 25.12.2026. To 1.1.0 (powstała po uwagach autora papierowej gry, który podpisuje się „jaszkin”; właściciel: „Tak” na podmianę) z poprawionym dźwiękiem po zgłoszeniu właściciela z iPhone'a: „Nie mam dźwięku w artefakcie”. Właściciel potwierdził na iPhonie 25.12.2026: „Tak, słychać”. Autor po otwarciu gry (25.12.2026): „A jakie zmiany? Bo na pierwszy rzut oka nie widze roznicy”. Właściciel dostał dla niego wiadomość i obrazek `wydania/SAM w DOMu 1.1.1 - co nowego.png`. Czekamy na odpowiedzi autora.

**Dlaczego różnicy nie widać od razu:** ekran tytułowy i wstęp są w 1.0.2 i 1.1.1 identyczne co do piksela; pierwsza różnica to portret, po „Zagraj” i „No to zaczynamy”. „Gram dalej” ze starej partii ją omija. Link otwiera się bez logowania i sam przechodzi na nowsze wersje (był publiczny już przy 1.0.0, a obcy widzi podpis z 1.0.2); numeru wersji z zewnątrz nie dało się odczytać.

**Gdzie leży gra**
- strona na GitHubie (1.1.1): https://keymaker2005.github.io/gra-sam-w-domu/ (od 25.12.2026, 19:43, na prośbę właściciela; publiczna). Plik gry leży w osobnym repozytorium https://github.com/keymaker2005/gra-sam-w-domu, bo repozytorium projektu było wtedy prywatne, a darmowe konto nie robi stron z prywatnych,
- strona na claude.ai (1.1.1): https://claude.ai/artifact/6Uy8hLdfeo9nbrgmnkhgSz (publiczna od 24.12.2026: otworzy ją każdy, kto ma link),
- plik `wydania/SAM w DOMu 1.1.1.html`: to samo co strona, działa bez internetu; obok leżą wszystkie starsze wersje,
- kod i historia: repozytorium https://github.com/keymaker2005/sam-w-domu (od 25.12.2026, na prośbę właściciela; publiczne, decyzja właściciela z 25.12.2026), na Windows `Code\sam-w-domu`.

**Jak zmienić strony:** każda zmiana za osobną zgodą właściciela, zawsze obie (kroki w `CLAUDE.md`, „Nowa wersja”); zapis na claude.ai wymaga podania, że strona jest publiczna. Partia zaczęta w 1.0.2 gra się dalej w 1.1, ale nie przechodzi z jednej strony na drugą.

**Jak cofnąć:** na GitHubie podmień `index.html` na starszy plik z `wydania/`; na claude.ai z historii wersji (1.0.2 to `1798139748-2aed`, 1.1.0 to `1798167018-5baf`, 1.1.1 to `1798197160-13ac`); pliki wszystkich wersji są w `wydania/`, a kod każdej pod znacznikiem od `v1.0.0` do `v1.1.1`. W 1.0.0 podpis jest błędny, więc jej nie rozsyłaj.

**Uwagi autora do 1.0.2:** świetne jak na MVP, „sporo do poprawienia” (listy jeszcze nie podał); jako artefakt mało praktyczne do udostępniania; „jak wszystko robi za ciebie”, gra skróciła się z 40–45 minut do 10; sporo dopisanych treści; boi się zmian zasad, bo wygrana ma być celowo łatwa. Właściciel: „kwestia dobrego gameplay loopu i zmiany wagi akcji”.

**Czeka na autora (pytania przekazuje właściciel)**
1. Co poprawić najpierw?
2. Dopisane żarty i gotowe pułapki: zostawić, schować pod „Podpowiedz” czy wyrzucić? Co nie zmieściło się na papierze?
3. Czy na policję można rzucać, gdy na drodze nie ma już pułapek, mimo niezużytych akcji (dziś doprecyzowanie 9)? Czy wynik może być „mniejszy lub równy” liczbie Guzów?
4. Czy gra ma mieć własny adres w internecie, z PDF-em do druku obok? (Adres już jest: strona na GitHubie. PDF-a na niej nie ma, leży w repozytorium projektu.)
5. Starsze: pułapka w pokoju z kryjówką działa, zanim bandyci znajdą dziecko (doprecyzowanie 5).

**Pomiary do rozmowy o zasadach** (symulacja na kopii silnika, cztery style gry)
- Piąta godzina przygotowań dodaje do szansy wygranej: kolejna pułapka 7–14 punktów, miły czas z 2 przedmiotami 7–14, wzmocnienie 3–6, szukanie ok. 2, barykady ok. 1.
- Wygrane: najlepszy plan (5 pułapek i miły czas) 60–73% przy rozsądnej grze, plan autora 44–54%, każda akcja po razie 10–34%. Kto chowa się na poddaszu i tylko czeka, praktycznie nie wygrywa.
- Rzut na policję „mniejszy lub równy” zamiast „mniejszy”: +9 do +16 punktów przy rozsądnej grze.
- Partia „w pośpiechu” to w 1.1 ok. 80 kliknięć, tyle co w 1.0.2. Ile trwa partia z własnymi pomysłami, pokaże pole „Czas partii” w finale.

**Dźwięk (1.1.1), co ustalono**
- iPhone przy wyciszonym telefonie ucisza dźwięk liczony przez stronę (WebAudio), a filmy i nagrania gra. Przełącznik `navigator.audioSession` w ramce strony nie działa (wymaga zgody na mikrofon, której ramka nie daje), dlatego na iPhonie i iPadzie obok muzyki leci cichy plik w pętli. Tylko gdy muzyka w grze jest włączona i dopiero po „Zagraj”.
- To, że gra gra mimo wyciszenia, jest wyborem na prośbę właściciela o dźwięk; łatwo cofnąć (funkcja `sesja` w `dzwiek.js`).
- Testy z `przegladarka.mjs` mają wyłączoną blokadę dźwięku i wyciszenie, więc ciszy nie wykryją. Robi to `testy/dzwiek.mjs`.

**Sprawdzone na pliku 1.1.1:** 45 sprawdzeń startu dźwięku (mysz, dotyk, reguły iPhone'a odtworzone w Chromium), głośność 6 utworów, 78 testów zasad (silnik i teksty autora identyczne z 1.0.2), 12 dawnych usterek, 35 sprawdzeń sposobu gry, wznawianie z 9 faz, 4 pełne partie automatu (telefon, komputer), cała partia w silnikach Safari i Firefox, gra w zamkniętej ramce bez pamięci przeglądarki, przegląd kodu dźwięku świeżym okiem. Wersję 1.1.0 oglądało też 5 testerów AI. Strona po podmianie jest co do bajtu zgodna z plikiem.

**Sprawdzone na stronie na GitHubie (25.12.2026):** plik co do bajtu równy wydaniu 1.1.1, trzy pełne partie automatu (ustawienia iPhone'a w silniku Safari, telefon i komputer w Chromium), „Gram dalej” po odświeżeniu strony, muzyka po „Zagraj” (pomiar sygnału). Na prawdziwym telefonie jeszcze nie.

**Czeka na człowieka**
- zagrać na prawdziwym telefonie, zwłaszcza rysowanie palcem i pisanie na klawiaturze ekranowej (dźwięk na iPhonie już potwierdzony; nie wiadomo, czy telefon był wtedy wyciszony).

**Możliwe następne kroki (nic nie zaczęte):** przycisk „Wyślij znajomym” i link na pamiątce (własny adres już jest), wersja angielska („Kid Alone RPG”), własne powody i bandyci zapisywani na stałe.
