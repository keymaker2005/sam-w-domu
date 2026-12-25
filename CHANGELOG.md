# Historia zmian

## 1.1.1 — 25.12.2026 (na publicznej stronie od 25.12.2026)
Po zgłoszeniu właściciela z iPhone'a: „Nie mam dźwięku w artefakcie”. Zasady, teksty i silnik bez zmian.
- iPhone i iPad: wyciszony telefon uciszał całą grę, bo system traktuje dźwięk liczony przez stronę jak dzwonek → gra brzmi jak film, także przy wyciszonym telefonie. Kto wyłączy muzykę w Menu, temu gra nie przerywa własnej muzyki ani podcastu.
- Gdy strona sama się odświeżyła w trakcie partii, muzyka nie wracała mimo klikania → wraca po pierwszym dotknięciu.
- Dźwięk mógł nie ruszyć po rozmowie telefonicznej albo zablokowaniu ekranu → gra próbuje przy każdym dotknięciu, a gdy nic nie pomaga, stawia go od nowa.
- Muzyka była za cicha (od −22 do −32 LUFS, zwykły film ma ok. −14), a melodia z bitwy zbyt niska dla głośnika telefonu → wszystkie utwory mają zbliżoną głośność (od −19 do −22 LUFS), melodia z bitwy gra też oktawę wyżej, a ogranicznik pilnuje, żeby nic nie trzeszczało.
- Menu podpowiada, co zrobić, gdy nic nie słychać, i pokazuje pełny numer wersji.
- Nowy stały test `testy/dzwiek.mjs`: mierzy sygnał w zamkniętej ramce, z blokadą autoodtwarzania i z regułami iPhone'a.

## 1.1.0 — 25.12.2026 (na publicznej stronie 25.12.2026, do wersji 1.1.1)
Po uwagach autora („jak wszystko robi za ciebie, gra skróciła się do 10 minut”), za zgodą właściciela. Zasady i silnik bez zmian.
- Portret: był od razu narysowany → pusta ramka, „Narysuj za mnie” na prośbę.
- Pułapki: trzy gotowe pomysły i „Rysuję własną” na końcu → najpierw kartka na rysunek i nazwę, gotowce pod „Podpowiedz”. Rysunek pułapki widać duży, gdy wchodzą w nią bandyci.
- Powód i imiona bandytów: najpierw własne, tabela i kostka jako inspiracja.
- „Opisz…” (poranek, zakupy, przynęta, konfrontacja): można było nie zauważyć → gra czeka na zdanie albo „pomiń opis”; zdania trafiają na niebiesko do notatek i na pamiątkę.
- Bitwa: na każdej akcji widać, co da; „Czekam” nie jest już głównym przyciskiem; drogę bandytów można wskazać obok kostki albo na planie; gra uprzedza, że bez zużycia akcji nie ma rzutu na policję; przy sile 3 nie udajemy rzutu.
- Praca gracza nie ginie: rysunek i nazwa pułapki przeżywają zamknięcie kartki, „Wstecz” i odświeżenie strony, a wymyślona pułapka czeka na rzut także po wyjściu do tytułu.
- Finał i pamiątka: „Zapisz pamiątkę” od razu pod zakończeniem, w statystykach czas partii, rysunki własnych pułapek w dużym rozmiarze pod nagłówkiem „Moje pułapki”. Na pamiątce słowa gracza są zawsze całe.
- Usterki: pizza z samym serem bez salami; na planie jest lina i domek na drzewie ze strony 5 PDF-a; policjant przy jednym Guzie nie mówi już „ani jednego”; „pasujący przedmiot” przy wzmacnianiu; gdy barykada trzyma, mówi o tym też ekran z kostką; przy zużywaniu ostatniego przedmiotu gra uprzedza, że na bitwę nic nie zostanie; linie narracji nie powtarzają się, dopóki nie padną wszystkie.

## 1.0.2 — 24.12.2026
- Ekran tytułowy: obok rysunku podpisu jest czytelne „jaszkin”, bo rysowane „k” i „n” łatwo odczytać jako h i v (zgoda właściciela 24.12.2026).

## 1.0.1 — 24.12.2026
- Podpis autora: było „jaszhiv” (źle odczytane z rysunku), jest „jaszkin”. Dotyczy stopki pamiątki i opisu rysunku podpisu na ekranie tytułowym; sam rysunek podpisu bez zmian.

## 1.0.0 — 24.12.2026
Pierwsza pełna wersja: cała gra z PDF-a do przejścia na telefonie i komputerze.
- Wszystkie zasady autora, sześć typów bandytów, 36 przedmiotów, 18 pomieszczeń, 12 finałów z ilustracjami.
- 80 rysunków wyciętych z PDF-a w oryginale, nowe elementy w tej samej kresce.
- Własny portret i własne pułapki rysowane kredką na ekranie.
- Zapis partii, album finałów, pamiątka do zapisania jako obrazek, muzyka i dźwięki.
