# SAM w DOMu

Cyfrowa wersja papierowej gry. Autor zasad, rysunków i tekstów z tabel podpisuje się **jaszkin**. Całą partię, od poranka do finału, rozgrywa się na telefonie albo komputerze, bez instrukcji i bez internetu.

**Zagraj:** https://keymaker2005.github.io/gra-sam-w-domu/ (ta sama gra jest też [na claude.ai](https://claude.ai/artifact/6Uy8hLdfeo9nbrgmnkhgSz))

**Bez internetu:** na komputerze kliknij „plik” w tabeli, pobierz go strzałką w dół i otwórz dwuklikiem.

## Wersje

| Wersja | Co nowego | Gra | Na stronie od |
|---|---|---|---|
| [**1.1.1**](https://github.com/keymaker2005/sam-w-domu/tree/v1.1.1) | dźwięk słychać na iPhonie | [plik](wydania/SAM%20w%20DOMu%201.1.1.html) | 25.12.2026, 12:12 |
| [1.1.0](https://github.com/keymaker2005/sam-w-domu/tree/v1.1.0) | najpierw wymyśla gracz: portret, pułapki, opisy | [plik](wydania/SAM%20w%20DOMu%201.1.0.html) | 25.12.2026, 3:50 |
| [1.0.2](https://github.com/keymaker2005/sam-w-domu/tree/v1.0.2) | czytelny podpis autora na ekranie tytułowym | [plik](wydania/SAM%20w%20DOMu%201.0.2.html) | 24.12.2026, 20:15 |
| [1.0.1](https://github.com/keymaker2005/sam-w-domu/tree/v1.0.1) | podpis autora poprawiony na „jaszkin” | [plik](wydania/SAM%20w%20DOMu%201.0.1.html) | 24.12.2026, 20:06 |
| [1.0.0](https://github.com/keymaker2005/sam-w-domu/tree/v1.0.0) | cała gra z PDF-a; podpis autora jeszcze z błędem | [plik](wydania/SAM%20w%20DOMu%201.0.0.html) | 24.12.2026, 17:43 |

Numer wersji prowadzi do jej kodu. Pełna lista zmian: [CHANGELOG.md](CHANGELOG.md).

## Historia projektu

- **24.12.2026, ok. 16:00.** Punkt wyjścia: [PDF z papierową grą](zrodla/SAM%20w%20DOMu%20v1%20DC.pdf), sześć stron. Cel: świąteczna niespodzianka dla autora, z jego rysunkami i na jego zasadach.
- **17:43, wersja 1.0.0.** Cała gra do przejścia na ekranie. Rysunki wycięte z PDF-a, nowe elementy w tej samej kresce.
- **20:06 i 20:15, wersje 1.0.1 i 1.0.2.** Podpis autora był źle odczytany z rysunku. Jest „jaszkin”, a obok rysunku podpisu stoi to samo słowo zwykłym pismem.
- **Noc z 24 na 25.12, uwagi autora.** Świetne jak na pierwszą wersję, ale „jak wszystko robi za ciebie”: partia skróciła się z 40–45 minut do 10, a w grze jest sporo dopisanych treści.
- **25.12.2026, 3:50, wersja 1.1.0.** Odpowiedź na te uwagi: komputer pilnuje zasad, wymyśla gracz. Zasady i teksty autora bez zmian.
- **12:12, wersja 1.1.1.** Na iPhonie gry nie było słychać. Dźwięk poprawiony i potwierdzony na telefonie.
- **Po południu, autor po otwarciu gry:** „A jakie zmiany? Bo na pierwszy rzut oka nie widze roznicy”. Ekran tytułowy i wstęp są takie same jak wcześniej, różnice zaczynają się od portretu. Dla autora powstał obrazek poniżej.
- **19:43, strona na GitHubie.** Ta sama wersja 1.1.1 dostała prosty adres, bez ramki claude.ai.

Co dalej i na co czekamy: [STAN.md](STAN.md).

Co się zmieniło od 1.0.2 do 1.1.1:

<img src="wydania/SAM%20w%20DOMu%201.1.1%20-%20co%20nowego.png" alt="Portret, pułapki i akcje: jak było w 1.0.2 i jak jest w 1.1.1" width="420">

## Co jest w środku

| Miejsce | Co tam jest |
|---|---|
| `wydania/` | gotowe pliki gry, wszystkie wersje |
| `zrodla/` | PDF autora i wycięte z niego warstwy rysunków |
| `src/` | kod i grafika gry |
| `narzedzia/`, `testy/` | składanie gry i sprawdzanie |
| [KANON.md](KANON.md) | co jest nietykalne: zasady i rysunki autora |
| [CLAUDE.md](CLAUDE.md) | instrukcja dla AI i komendy |

Historię zapisów odtworzono 25.12.2026 z zachowanych kopii; daty to godziny publikacji i plików. Kod każdej wersji daje tę samą grę co wydany plik (w 1.1.0 różnią się tylko komentarze w kodzie).

Repozytorium jest prywatne. Jest w nim oryginalny PDF autora, więc zanim dostęp dostanie ktoś jeszcze, potrzebna jest zgoda autora. Darmowe konto na GitHubie nie robi stron z prywatnych repozytoriów, dlatego strona ma osobne, publiczne: [gra-sam-w-domu](https://github.com/keymaker2005/gra-sam-w-domu), z samą grą.
