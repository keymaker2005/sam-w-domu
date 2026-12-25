// tresc.js — wszystkie teksty gry.
// AUTOR: teksty z PDF-a, przepisane słowo w słowo (nie poprawiać). Reszta: narracja wersji cyfrowej.
// {A} i {B} to imiona bandytów, zawsze w mianowniku i z czasownikiem w czasie teraźniejszym.

export const AUTOR = {
  twierdza: "Na planie domu zaznaczonych jest sześć pomieszczeń na parterze i sześć na piętrze, a do tego po trzy w piwnicy i na poddaszu. Do środka prowadzi sześć wejść (oznaczonych literami A-F) i to nimi do środka mogą dostać się bandyci!",
  wstep: [
    "Stało się! Nadeszły święta, a cała rodzina zjechała się do waszego domu, tylko po to by następnego ranka wyruszyć na świąteczny wyjazd.",
    "Jednak nie wszyscy wyjechali. W domu zostajesz tylko Ty, a dobytek twojej rodziny znalazł się na celowniku lokalnych włamywaczy.",
    "Pora stawić im czoła.",
  ],
  powody: [
    "Wszyscy zaspali na poranny samolot do Paryża i w chaosie przygotowań zapomnieli o jednej osobie - o Tobie!",
    "Rodzina wyjechała do Nowego Jorku na zaproszenie bogatego wujka - ale pakując się do taksówek nie doliczyli się jednej, brakującej osoby - Ciebie!",
    "Wszyscy pojechali na świąteczne zakupy po drugiej stronie miasta, wasz duży van się zepsuł, a ojciec nie wyobraża sobie go zostawić \"na pastwę złodziei\".",
    "Tak dobrze ci się bawiło w chowanego, że kiedy wreszcie wychodzisz z kryjówki, w domu nikogo już nie ma.",
    "Rodzice poprosili starszą sąsiadkę, o opiekę nad tobą, ale wolisz być w swoim domu niż u niej (tam strasznie źle pachnie!)",
    "Twoje niegrzeczne zachowanie sprawiło, że rodzina zostawiła cię w domu - ot tak, po prostu...",
  ],
  bandyci: {
    powodziowi: ["Powodziowi", "zawsze zostawiają odkręcone wszystkie krany w domu i na start zalewają piwnicę (wykreśl wejście A)"],
    srebrni: ["Srebrni", "polują na rodowe puchary, sztućce i talerze - w pierwszej kolejności muszą sprawdzić Kuchnię i Salonik"],
    elektryczni: ["Elektryczni", "wykręcają wszystkie żarówki z domu, a po ciemku trudniej jest działać - szybka pułapka ma max. siłę 1"],
    brudni: ["Brudni", "zawsze wywalają wszystko z szafek i robią straszny syf, ale za to szybka pułapka ma siłę +1, bo masz pod ręką mnóstwo ciekawych przedmiotów"],
    oficjalni: ["Oficjalni", "przebierają się za urzędników albo policjantów i zawsze zaczynają od frontowego wejścia E (chyba, że jest zablokowane, wtedy losują)"],
    niewidzialni: ["Niewidzialni", "do tej pory nie zostawili po sobie ani śladu i są tak ostrożni, że ignorują pierwszą pułapkę, w którą wejdą"],
  },
  poranek: [
    "To oczywiście czas na poranną toaletę (<i>wodę kolońską taty lub perfumy mamy!</i>) i śniadanie (<i>wybierasz Mac&amp;Cheese czy pizzę z samym serem, tylko dla ciebie?</i>)",
    "<b>Opisz</b> jak wygląda twój idealny, dziecięcy poranek w pustym, świątecznym domu.",
    "Około południa orientujesz się, że ktoś krąży pod oknami... to złodzieje na zwiadach! Wygląda na to, że ich celem będzie twój dom i mówili, że chcą się włamać dziś wieczorem!",
  ],
  poludnie: [
    "To właśnie teraz zajmujesz się sprawunkami. <b>Opisz</b> scenę zakupów. Pamiętaj, że w sklepie powinna wystarczyć karta kredytowa ojca i twój niewinny uśmiech do pani kasjerki.",
    "<b>Wybierz do 3 przedmiotów</b> z <i>Listy Zakupów</i>, których użyjesz później do wzmocnienia pułapek (<i>lub relaksu i dobrej zabawy!</i>)",
  ],
  popoludnie: [
    "Zapasy zrobione (<i>w tym pewnie to wielkie opakowanie lodów czekoladowych, które zjesz za chwilę</i>), więc można zająć się szykowaniem pułapek.",
    "Pamiętaj, że włamywacze ruszają do akcji o 9 wieczorem, a każda twoja akcja zajmuje godzinę. Masz <u class=\"czerw\">6 tur</u>, aby działać!",
    "<b>Zerknij</b> na <i>Listę Przygotowań</i> żeby przygotować dom. To właśnie teraz rysujesz plan bitwy - <em class=\"n\">niebieskim</em> lub <em class=\"z\">zielonym</em> pisakiem nanieś swoje pomysły na rysunek domu!",
  ],
  wieczor: [
    "Na sam koniec schowaj się w kryjówce (koniecznie <u class=\"nieb\"><b>zaznacz ją</b></u> na planie domu!) i obserwuj wysiłki włamywaczy - bitwa o dom właśnie się zaczęła!",
    "Czy bandyci zostaną pokonani i przyjedzie ich odebrać (<i>prawdziwa</i>) policja? A może odnajdą twoją kryjówkę i trzeba będzie uciekać po linie do domku na drzewie?",
    "Tego dowiemy się już zaraz!",
  ],
  dobry: [
    "Przyjeżdża policja i błyskawicznie zakuwa bandytów w kajdanki. Niedługo później do domu wraca stęskniona za tobą rodzina!",
    "Hałasy usłyszał sąsiad, który zainterweniował i trzymał bandytów na muszce, aż do przyjazdu policji. Teraz pijecie gorącą czekoladę i czekacie na powrót rodziny.",
    "Bandyci przy ostatniej pułapce mocno oberwali... leżą nieprzytomni i czekają na aresztowanie. Niedługo przed policją przyjechała cała twoja rodzina i teraz przyglądają się efektom twojej heroicznej obrony domu.",
    "Włamywacze uciekają w popłochu, ale silnik ich furgonetki nie chce zapalić. Dwa radiowozy odcinają im drogi ucieczki i zmuszają do poddania się. Twoja rodzina przygląda się temu z samochodu po drugiej stronie ulicy.",
    "Twoja mama wróciła tak szybko jak się dało, a widząc sytuację weszła do domu i ogłuszyła bandytów celnym ciosem ciężkiej torebki. Widać po kim to masz!",
    "Siedzisz w szafie. Mijają kolejne godziny. Wreszcie drzwi otwierają się i widzisz całą rodzinę, która przygląda ci się z zainteresowaniem. Po włamywaczach nie ma śladu oprócz zniszczeń w całym domu. Ale wszystko jest na miejscu i nic nie zginęło. Czy uwierzą w twoją historię i to co się stało, a może zrzucą to na dziecięcą wyobraźnię?",
  ],
  zly: [
    "Bandyci wpadają do kryjówki, a ty nurkując pod ich nogami wyskakujesz przez okno i zjeżdżasz na linie do domku na drzewie. Wrócisz rano, może do tego czasu nie zabiorą wszystkiego...",
    "Włamywacze zabierają co mogą i dają dyla! Spędzasz resztę nocy na sprzątaniu domu tak jak umiesz najlepiej. A może po prostu włączasz TV i oglądasz film o gangsterach?",
    "Dopadli cię i zamknęli w szafie! Siedzisz tam i słyszysz jak zabierają wszystkie cenne rzeczy z waszego domu. Po paru godzinach znajduje cię rodzina - jedyne co możesz na to zrobić to wzruszyć ramionami i rozbrajająco się uśmiechnąć...",
    "Umykasz przez frontowe wejście i kryjesz się w piwnicy sąsiada. Musisz tu tylko przeczekać, przecież nie zabiorą wszystkiego - nie może być aż tak źle, prawda?",
    "Jest tak źle, że w desperacji próbujesz zadzwonić na policję, ale dyspozytor traktuje to jako dziecinny żart i nie wysyła patrolu. Gdy kończysz połączenie zdajesz sobie sprawę, że już wzięli najcenniejsze rzeczy i zniknęli...",
    "Siedzisz w szafie i mijają kolejne godziny. Wychodzisz dopiero kiedy rodzina wraca i zaczyna wołać twoje imię. Odkrywasz wtedy, że wynieśli wszystko co miało jakąkolwiek wartość...",
  ],
};

export const TYTULY_FINALOW = {
  dobry: ["Kajdanki", "Czekolada z sąsiadem", "Ostatnia pułapka", "Furgonetka nie odpala", "Ciężka torebka", "Kto uwierzy?"],
  zly: ["Lina do domku", "Film o gangsterach", "Zamknięta szafa", "Piwnica sąsiada", "Zły numer", "Puste półki"],
};

export const NAZWY_PIETER = { piwnica: "Piwnica", parter: "Parter", pietro: "Piętro", poddasze: "Poddasze" };

// n: nazwa z planu, w: gdzie?, do: dokąd?, k: kryjówka, s: co robią bandyci, gdy tu zaglądają
export const POKOJE_T = {
  piw1: { n: "Schody", w: "przy schodach w piwnicy", do: "do schodów w piwnicy", k: "Siedzisz pod schodami, za słoikami z ogórkami.", s: ["Macają ścianę w poszukiwaniu włącznika. Znajdują pajęczynę.", "Stopień, stopień, brak stopnia. {A} mruczy coś pod nosem."] },
  piw2: { n: "Pralnia", w: "w pralni", do: "do pralni", k: "Wchodzisz do kosza na pranie i przykrywasz się prześcieradłem.", s: ["Zaglądają do pralki. Same skarpetki, żadna do pary.", "{A} wsadza głowę do suszarki. Nic cennego, za to ciepło."] },
  piw3: { n: "Kotłownia", w: "w kotłowni", do: "do kotłowni", k: "Chowasz się za piecem. Ciepło, ciemno i trochę straszno.", s: ["Piec burczy, {B} odburkuje. Nic tu nie ma.", "Świecą po rurach. Rury nie są na sprzedaż."] },
  par1: { n: "Kuchnia", w: "w kuchni", do: "do kuchni", k: "Zwijasz się w kłębek w szafce pod zlewem.", s: ["Otwierają lodówkę. Znikają dwa pierogi.", "Szuflada po szufladzie. Do worka trafia tylko tłuczek do ziemniaków."] },
  par2: { n: "Salonik", w: "w saloniku", do: "do saloniku", k: "Stoisz za zasłoną. Wystają tylko skarpetki.", s: ["Oglądają porcelanowe pieski. Jeden ląduje w worku.", "{A} siada w fotelu dziadka. Tylko na chwilę, „dla sprawdzenia”."] },
  par3: { n: "Pokój dzienny", w: "w pokoju dziennym", do: "do pokoju dziennego", k: "Leżysz za kanapą, z nosem w zaginionych chrupkach.", s: ["Potrząsają prezentami pod choinką. Jeden grzechocze obiecująco.", "Zaglądają za telewizor. Tylko kable i zaginiony pilot."] },
  par4: { n: "Schody", w: "przy schodach na parterze", do: "do schodów na parterze", k: "Schowek pod schodami. Ciasno, ale wszystko słychać.", s: ["Rozglądają się przy schodach. Góra czy dół, oto jest pytanie.", "Poręcz skrzypi. {B} też."] },
  par5: { n: "Jadalnia", w: "w jadalni", do: "do jadalni", k: "Siedzisz pod stołem, za długim obrusem.", s: ["Liczą krzesła przy stole. „Duża rodzina” — szepcze {B}.", "Zabierają świecznik i jednego pierniczka."] },
  par6: { n: "Hol", w: "w holu", do: "do holu", k: "Wchodzisz między kurtki na wieszaku i udajesz kurtkę.", s: ["Wycierają buty w wycieraczkę. Odruch.", "Przeglądają kieszenie płaszczy. Chusteczki, bilet, guma do żucia."] },
  pie1: { n: "Sypialnia rodziców", w: "w sypialni rodziców", do: "do sypialni rodziców", k: "Szafa rodziców. Pachnie płaszczami i świętami.", s: ["Przeglądają szkatułkę mamy. Sama biżuteria z makaronu.", "{B} kładzie się na wielkim łóżku. „Miękkie”."] },
  pie2: { n: "Łazienka", w: "w łazience", do: "do łazienki", k: "Kładziesz się w wannie i zasuwasz zasłonkę.", s: ["Zaglądają za zasłonkę prysznica. Gumowa kaczka patrzy im prosto w oczy.", "{A} myje ręce. Kultura musi być."] },
  pie3: { n: "Gabinet", w: "w gabinecie", do: "do gabinetu", k: "Wciskasz się pod biurko, obok kosza na papiery.", s: ["Rozkładają papiery taty. Same rachunki. Robi im się przykro.", "Próbują szyfru: 1, 2, 3, 4. To nie sejf, to termostat."] },
  pie4: { n: "Schody", w: "przy schodach na piętrze", do: "do schodów na piętrze", k: "Kucasz za wielką donicą przy schodach.", s: ["Nasłuchują. Cisza. Bardzo podejrzana cisza.", "Świecą na rodzinne zdjęcia. Na każdym ktoś pokazuje język."] },
  pie5: { n: "Sypialnia gości", w: "w sypialni gości", do: "do sypialni gości", k: "Wsuwasz się pod łóżko gości. Kurz też tu mieszka.", s: ["Pod łóżkiem gości: trzy kapcie i walizka cioci.", "Sprawdzają poduszki. Pod jedną leży czekoladka."] },
  pie6: { n: "Twój pokój", w: "w twoim pokoju", do: "do twojego pokoju", k: "Twoja baza z koców. Nikt obcy nie zna hasła.", s: ["„Kto tu mieszka?” Na podłodze tor wyścigowy, na suficie planety.", "Przeszukują twoje skarby. Kamyki, żołędzie, jeden ząb."] },
  pod1: { n: "Graciarnia", w: "w graciarni", do: "do graciarni", k: "Siedzisz w kufrze po pradziadku, wieko uchylone na szparkę.", s: ["Graty, graty, narta, graty. {A} kicha.", "Otwierają kufer. W środku jest drugi kufer."] },
  pod2: { n: "Schody", w: "przy schodach na poddaszu", do: "do schodów na poddaszu", k: "Przycupujesz za belką przy schodach.", s: ["Belka nisko, głowa wysoko. Tym razem o włos.", "Deski trzeszczą. Wyżej jest już tylko dach."] },
  pod3: { n: "Stryszek", w: "na stryszku", do: "na stryszek", k: "Stryszek. Okno uchylone, lina do domku na drzewie w zasięgu ręki.", s: ["Przez okienko widać domek na drzewie. Jeszcze go nie zauważają.", "Świecą po kątach. Kurz wiruje jak śnieg."] },
};

export const WEJSCIA_T = {
  A: ["zewnętrznymi schodami do kotłowni", "Zewnętrzne schody do piwnicy, kłódka robi pstryk."],
  B: ["drzwiami do kuchni", "Drzwi kuchenne uchylają się bez jednego skrzypnięcia."],
  C: ["oknem do pokoju dziennego", "Okno pokoju dziennego jedzie w górę. Do środka wpada śnieg i noga."],
  D: ["oknem do saloniku", "Ktoś gramoli się przez okno saloniku i strąca paprotkę."],
  E: ["frontowymi drzwiami do holu", "Klamka frontowych drzwi powoli idzie w dół."],
  F: ["oknem do jadalni", "Szyba w jadalni robi cichutkie „dzyń”."],
};

export const IMIONA_DUETOW = {
  powodziowi: [["Kran", "Uszczelka"], ["Chlup", "Chlap"], ["Hydrant", "Kapeć"]],
  srebrni: [["Łyżka", "Widelec"], ["Puchar", "Taca"], ["Błysk", "Połysk"]],
  elektryczni: [["Bezpiecznik", "Żarówka"], ["Korek", "Kabel"], ["Pstryk", "Ciemno"]],
  brudni: [["Smar", "Okruszek"], ["Bałagan", "Kurz"], ["Plama", "Skarpeta"]],
  oficjalni: [["Pieczątka", "Teczka"], ["Inspektor Wąs", "Druczek"], ["Kontrola", "Protokół"]],
  niewidzialni: [["Nikt", "Nic"], ["Cień", "Mgła"], ["Pst", "Cyt"]],
  wlasni: [["Łom", "Wytrych"], ["Zyga", "Mundek"], ["Kluska", "Precel"], ["Bolo", "Lolo"]],
};

export const PODPOWIEDZI = {
  imie: ["Franek", "Zosia", "Kuba", "Hania", "Staś", "Maja", "Olek", "Lena", "Tosia", "Ignaś", "Pola", "Bruno", "Jagoda", "Miki", "Sasza", "Iga"],
  ubranie: ["sweter w renifery i dwie różne skarpetki", "piżama w planety, choć jest już południe", "peleryna z ręcznika", "za duża bluza i kalosze", "ogrodniczki z łatą na kolanie", "kapcie-dinozaury i szalik", "czapka z pomponem, nawet w domu", "strój superbohatera, trochę za krótki"],
  lubi: ["budować bazy z koców", "rozkręcać budziki", "czytać komiksy pod kołdrą", "puszczać samochodziki ze schodów", "rysować plany tajnych baz", "podglądać sąsiadów przez lornetkę", "jeść ciasto przed obiadem", "łapać gumowe pająki na wędkę"],
  poranek: ["Zjeżdżam po poręczy, trzy razy, bo nikt nie liczy. Potem skaczę po wszystkich łóżkach w domu.", "Telewizor na cały regulator, nogi na stole, śniadanie pod kocem. Tak wygląda wolność.", "Oglądam wszystkie prezenty pod choinką i potrząsam każdym. Dwa razy.", "Golę się pianką taty. Nie ma czego golić, ale i tak wychodzi elegancko.", "Buduję bazę z poduszek w salonie i ogłaszam niepodległość."],
  zakupy: ["Pani w kasie pyta, gdzie rodzice. „W samochodzie” — odpowiadam i kładę na taśmie największą rzecz w sklepie.", "Pcham wózek, z którego widać tylko moją czapkę. Ochroniarz mi salutuje.", "„Ma pani zniżkę dla obrońców domu?” Pani kasjerka daje mi lizaka. Sprawiedliwie.", "Płacę kartą taty i podpisuję się jego podpisem. Z serduszkiem nad „i”.", "Liczę drobne na głos, bardzo powoli, aż pani kasjerka mówi: „Idź już, dziecko, wesołych świąt”."],
  przyneta: ["telewizor włącza się na cały regulator", "dzwoni telefon i nie chce przestać", "nakręcany pajac wali w talerze", "pozytywka gra sama z siebie", "coś bardzo głośno mówi „halo, policja?”", "budzik terkocze jak wściekły"],
};

export const REAKCJE_PORANKA = {
  woda: "Klepiesz się po policzkach wodą kolońską taty. Szczypie, ale za to pachniesz jak ktoś, kto ma własny samochód.",
  perfumy: "Trzy psiki perfum mamy. Pachniesz jak cała opera.",
  mac: "Mac&Cheese prosto z garnka, najdłuższą łyżką w domu.",
  pizza: "Cała pizza z samym serem. Tylko dla ciebie. Nikt nie pyta, czy się podzielisz.",
};

// ── Lista zakupów: 6 kartek po 6 pozycji (nazwy z PDF-a) ──
// kr: krótka nazwa, b: biernik, moc: wzmacnia pułapkę, uz: użycie udane, uzP: nieudane, rel: miły czas
export const LISTY = ["Narzędzia", "Czystość", "Zabawki", "Kosmetyki", "Jedzenie", "Picie"];
export const PRZEDMIOTY = {
  sznurek: { l: 1, n: "sznurek (lub sznur)", kr: "sznurek", b: "sznurek", moc: "Sznurek dostaje nową pracę: teraz wszystko rusza jednym szarpnięciem.", uz: "Zarzucasz sznurek jak lasso. Bandyci są związani dokładnie tak długo, żeby zdążyć się przewrócić.", uzP: "Lasso łapie wieszak. Wieszak się poddaje, bandyci nie.", rel: "Uczysz się wiązać węzeł żeglarski. Wychodzi kokarda, ale za to jaka!" },
  myszy: { l: 1, n: "pułapki na myszy", kr: "pułapki na myszy", b: "pułapki na myszy", moc: "Klap! Klap! Teraz twoja pułapka ma zęby.", uz: "Garść pułapek na myszy ląduje im pod nogami. Klap w palec, klap w nos, klap w plan napadu.", uzP: "Wszystkie zatrzaskują się w locie. Brzmi to jak brawa.", rel: "Robisz z nich katapulty do pianek. Do kubka z kakao trafiasz za siódmym razem." },
  wiadra: { l: 1, n: "wiadra (lub doniczki)", kr: "wiadra", b: "wiadra", moc: "Jedno wiadro to żart. Trzy wiadra to plan.", uz: "Wiadro na jedną głowę, wiadro na drugą głowę. Dzwoni jak na pasterce.", uzP: "{A} łapie wiadro i grzecznie odstawia je na podłogę. Do góry dnem, złośliwie.", rel: "Grasz na wiadrach świąteczny koncert. Publiczność, czyli kaktus, jest zachwycona." },
  folia: { l: 1, n: "folia aluminiowa", kr: "folia", b: "folię aluminiową", moc: "Folia błyska w ciemności i oślepia każdego, kto świeci latarką.", uz: "Rozwijasz folię i puszczasz w nią światło latarki. Oślepieni wchodzą prosto w ścianę.", uzP: "Folia szeleści tak głośno, że słychać cię trzy pokoje dalej.", rel: "Robisz z folii zbroję i hełm. Na wszelki wypadek także dla pluszaków." },
  gwozdzie: { l: 1, n: "gwoździe", kr: "gwoździe", b: "gwoździe", moc: "Przybijasz wszystko porządnie. Dziadek kiwałby głową z uznaniem.", uz: "Rozsypujesz gwoździe. Turlają się pod butami i podłoga robi się nagle bardzo blisko.", uzP: "Paczka nie chce się otworzyć. Nikt nie boi się zamkniętej paczki gwoździ.", rel: "Wieszasz na ścianie galerię swoich rysunków. Wreszcie nikt nie pyta, czy wolno." },
  magnesy: { l: 1, n: "zestaw magnesów", kr: "magnesy", b: "zestaw magnesów", moc: "Magnesy trzymają całość, dopóki ktoś nie podejdzie. Potem puszczają.", uz: "Magnesy łapią łom, latarkę i klamrę od paska. Bandyci przyklejają się do kaloryfera z głośnym BRZDĘK.", uzP: "Magnesy przyczepiają się do siebie nawzajem i nie chcą się rozstać.", rel: "Układasz na lodówce cały alfabet i jedno słowo, którego nie wolno mówić." },
  papier: { l: 2, n: "papier toaletowy", kr: "papier toaletowy", b: "papier toaletowy", moc: "Owijasz wszystko papierem. Teraz nikt nie widzi, co jest w środku.", uz: "Owijasz ich papierem szybciej, niż zdążą zaprotestować. Dwie mumie wpadają na siebie.", uzP: "Rolka toczy się pod nogi, a potem dalej, przez cały dom. Ładnie, ale bez sensu.", rel: "Bawisz się w mumię. Mumia zjada trzy pierniki." },
  reczniki: { l: 2, n: "ręczniki papierowe", kr: "ręczniki", b: "ręczniki papierowe", moc: "Mokre ręczniki na podłodze: niewidoczne, zimne i bardzo, bardzo śliskie.", uz: "Mokry ręcznik ląduje na oczach z głośnym PLASK. Resztę robi futryna.", uzP: "Ręczniki są superchłonne. Wchłaniają cały twój plan.", rel: "Robisz z nich najdłuższy samolot świata. Leci dwa metry. Liczy się." },
  pranie: { l: 2, n: "płyn do prania", kr: "płyn do prania", b: "płyn do prania", moc: "Podłoga pachnie wiosną i ucieka spod nóg.", uz: "Chlapiesz płynem na podłogę. Bandyci wirują jak skarpetki w pralce.", uzP: "Mają teraz kurtki bez plam i z zapachem lawendy. Nawet dziękują.", rel: "Robisz pranie. Wychodzi różowe, ale za to pachnie!" },
  zmiekczanie: { l: 2, n: "płyn do zmiękczania tkanin", kr: "płyn zmiękczający", b: "płyn do zmiękczania tkanin", moc: "Wszystko robi się miękkie, puszyste i zdradliwe.", uz: "Miękkie lądowanie? Nie tym razem. Płyn jest miękki, podłoga nie.", uzP: "Swetry bandytów robią się mięciutkie jak chmurka. Humory niestety nie.", rel: "Pierzesz ulubioną piżamę. Jest teraz jak przytulas z rękawami." },
  szyby: { l: 2, n: "płyn do mycia szyb", kr: "płyn do szyb", b: "płyn do mycia szyb", moc: "Szyba jest tak czysta, że jej nie widać. O to chodzi.", uz: "Myjesz szklane drzwi do połysku i machasz z drugiej strony. BONK.", uzP: "Psikasz im w okulary. Teraz widzą cię jeszcze lepiej.", rel: "Rysujesz palcem na zaparowanej szybie całą rodzinę. Siebie na środku." },
  odswiezacz: { l: 2, n: "odświeżacz powietrza w spreju", kr: "odświeżacz", b: "odświeżacz powietrza", moc: "Leśna mgiełka zasłania całą robotę. Pachnie podstępem.", uz: "Psssst! „Zimowy las” prosto w nos. Kichają tak mocno, że stukają się głowami.", uzP: "„Mmm, sosna” — mówi {B}. No nie.", rel: "Pryskasz po całym domu i udajesz, że jedziesz saniami przez las." },
  autka: { l: 3, n: "samochodziki", kr: "samochodziki", b: "samochodziki", moc: "Parkujesz samochodziki dokładnie tam, gdzie stanie but.", uz: "Puszczasz całą flotę z górki. {A} jedzie na trzech naraz, bez prawa jazdy.", uzP: "Samochodziki skręcają w lewo. Bandyci stoją po prawej.", rel: "Wielkie Grand Prix Dywanu! Wygrywa żółty, bo jest twój." },
  mis: { l: 3, n: "pluszowy miś", kr: "miś", b: "pluszowego misia", moc: "Miś siada na straży. Wygląda niewinnie i właśnie o to chodzi.", uz: "Sadzasz misia w fotelu i mówisz grubym głosem: „KTO TU?”. Uciekają prosto na szafę.", uzP: "Miś zostaje zakładnikiem. Odzyskasz go, to obietnica.", rel: "Oglądacie z misiem film, którego nie wolno. Miś zasłania oczy łapkami." },
  ciezarowka: { l: 3, n: "sterowana ciężarówka", kr: "ciężarówka", b: "sterowaną ciężarówkę", moc: "Teraz pułapkę odpalasz pilotem. Jak w filmie!", uz: "Ciężarówka wyjeżdża z ciemności na pełnym gazie. Kostka, druga kostka, ŁUP.", uzP: "Baterie. Zawsze baterie.", rel: "Ciężarówka dowozi ci ciastka z kuchni pod sam koc. Sześć kursów." },
  bombki: { l: 3, n: "bombki na choinkę", kr: "bombki", b: "bombki", moc: "Bombki turlają się, błyszczą i nie wybaczają.", uz: "Bombki toczą się jedna za drugą. Bandyci tańczą kankana, a potem leżą.", uzP: "Plastikowe. Odbijają się i grzecznie turlają pod choinkę.", rel: "Ubierasz choinkę po swojemu: wszystkie bombki na jednej gałązce." },
  swieczki: { l: 3, n: "zestaw świątecznych świeczek", kr: "świeczki", b: "świąteczne świeczki", moc: "Świeczki pod dywanikiem działają jak małe kłody. Nikt się tego nie spodziewa.", uz: "Wysypujesz świeczki pod nogi. Toczą się jak kłody, a bandyci razem z nimi.", uzP: "Pachną piernikiem. Bandytom robi się miło, a potem głupio, że im miło.", rel: "Układasz ze świeczek renifera. Nie zapalasz: osiem lat to już rozum." },
  wozek: { l: 3, n: "mini-wózek na kółkach", kr: "mini-wózek", b: "mini-wózek", moc: "Cały ładunek na kółka i gotowe: pułapka, która sama dojeżdża.", uz: "Wózek podjeżdża im pod kolana. Jadą razem przez pół domu i wysiadają na ścianie.", uzP: "Wózek wjeżdża w kapeć i staje. Koniec trasy.", rel: "Pędzisz wózkiem przez korytarz. Nikt nie krzyczy „uważaj”, więc dla porządku krzyczysz to na głos." },
  krem: { l: 4, n: "krem do twarzy", kr: "krem", b: "krem do twarzy", moc: "Cała tubka na klamkę. Kto złapie, ten zjeżdża.", uz: "Tubka robi PLUM i krem ląduje pod butami. To bardzo zadbany upadek.", uzP: "Krem wchłania się w pięć sekund, jak obiecuje opakowanie.", rel: "Robisz sobie maseczkę i straszysz się w lustrze." },
  pianka: { l: 4, n: "pianka do golenia", kr: "pianka", b: "piankę do golenia", moc: "Pianka zakrywa wszystko jak świeży śnieg. Pod śniegiem czeka reszta.", uz: "Psssst! Dwa Mikołaje z pianki zderzają się czołami.", uzP: "{A} korzysta z okazji i zaczyna się golić.", rel: "Golisz się. Nie ma czego, ale i tak jest świetnie." },
  szampon: { l: 4, n: "szampon (nie szczypie w oczy!)", kr: "szampon", b: "szampon", moc: "Nie szczypie w oczy, za to bardzo ślizga w nogi.", uz: "Nie szczypie w oczy, więc widzą dokładnie, jak zbliża się podłoga.", uzP: "Nie szczypie w oczy. I to jest właśnie problem.", rel: "Kąpiel z irokezem z piany. Irokez ma pół metra." },
  perfumy: { l: 4, n: "perfumy (takie jak któregoś z rodziców)", kr: "perfumy", b: "perfumy", moc: "Jeden psik i bandyci idą za zapachem. Prosto w pułapkę.", uz: "Psikasz tak, jak ciocia na wesele: dużo. Tracą orientację, a zaraz potem równowagę.", uzP: "Pachną teraz jak twoja ciocia. Robi się tylko straszniej.", rel: "Psik, psik. Pachniesz dorosłością i wyjściem do teatru." },
  pasta: { l: 4, n: "pasta do zębów", kr: "pasta do zębów", b: "pastę do zębów", moc: "Miętowy pas startowy: długi, biały i śliski.", uz: "Cała tubka pod nogi. Ślad hamowania: trzy metry. Smak: mięta.", uzP: "Bandyci mają teraz świeży oddech i tyle.", rel: "Myjesz zęby przez całe trzy minuty. Nikt nie patrzy, ale duma jest." },
  obcinacz: { l: 4, n: "obcinacz do paznokci", kr: "obcinacz", b: "obcinacz do paznokci", moc: "Ciach, ciach: sznurki równo przycięte, spust działa jak marzenie.", uz: "Ciach! Przecinasz szelki. Spodnie w dół, bandyci też.", uzP: "To najmniejsza broń świata. Śmieją się przez dobrą minutę.", rel: "Domowe spa przy kolędach. Elegancja." },
  hotdogi: { l: 5, n: "mrożone hot-dogi", kr: "hot-dogi", b: "mrożone hot-dogi", moc: "Hot-dogi zamrożone na kość świetnie robią za maczugi na sznurku.", uz: "Zamrożony hot-dog to w zasadzie pałka. BONK. Smacznego.", uzP: "{B} łapie hot-doga w locie i pyta o musztardę.", rel: "Trzy hot-dogi na kolację i nikt nie pyta o warzywa." },
  lody: { l: 5, n: "wielkie pudło lodów", kr: "pudło lodów", b: "wielkie pudło lodów", moc: "Lody na podłodze, lody na klamce. Przykro patrzeć, ale działa.", uz: "Cała gałka trafia za kołnierz. Taki taniec widzi się raz w życiu. Kończy się na szafie.", uzP: "Jedzą. Z twojego pudła. Twoją łyżką.", rel: "Jesz lody prosto z pudła, największą łyżką w domu." },
  pizza: { l: 5, n: "pizza mrożona", kr: "pizza", b: "mrożoną pizzę", moc: "Zamrożona pizza lata jak talerz. Idealny pocisk.", uz: "Rzucasz pizzą jak dyskiem. Cztery sery, jeden guz.", uzP: "Pizza wbija się w ścianę. Zostanie tam do Wielkanocy.", rel: "Cała pizza tylko dla ciebie. Skórki możesz zostawić." },
  mac: { l: 5, n: "mac'n'cheese (do mikrofali)", kr: "mac'n'cheese", b: "mac'n'cheese", moc: "Ciepły ser klei lepiej niż klej.", uz: "Chlust makaronem! Buty kleją się do podłogi, reszta bandytów leci dalej.", uzP: "„Domowy?” — pyta {A} z pełnymi ustami.", rel: "Mac'n'cheese przed telewizorem, pod kocem, z nogami na stole." },
  chipsy: { l: 5, n: "chipsy XXXL", kr: "chipsy", b: "chipsy XXXL", moc: "Rozsypujesz chipsy dookoła. CHRUP i już wiesz, gdzie stoją.", uz: "Strzelasz z nadmuchanej torby po chipsach. HUK! Podskakują i walą głowami w lampę.", uzP: "Torba jest w połowie pusta. Jak zawsze.", rel: "Cała torba XXXL i ani jednego dzielenia się." },
  lasagne: { l: 5, n: "lasagne (do mikrofali)", kr: "lasagne", b: "lasagne", moc: "Siedem warstw. Siedem szans, żeby się poślizgnąć.", uz: "Lasagne spada z góry, warstwa po warstwie. Przy piątej już leżą.", uzP: "W środku wciąż zamrożona, z wierzchu letnia. Ześlizguje się i tyle.", rel: "Jesz lasagne warstwami, od góry. Przy dorosłych tak nie wolno." },
  mleko: { l: 6, n: "mleko w dużej butelce", kr: "mleko", b: "mleko", moc: "Biała kałuża na białej podłodze. Niewidzialna robota.", uz: "Nie ma co płakać nad rozlanym mlekiem. Chyba że się na nim leży.", uzP: "{B} wypija wszystko i ma białe wąsy. Dziękuje.", rel: "Mleko i ciastka. Połowę zostawiasz dla Mikołaja. No, ćwierć." },
  sok: { l: 6, n: "2 galony soku pomarańczowego", kr: "sok", b: "sok pomarańczowy", moc: "Dwa galony lepkości. Kto wejdzie, ten zostaje.", uz: "Dwa galony soku z góry. Fala niesie ich aż do ściany.", uzP: "Witamina C. Bandyci wyglądają zdrowiej niż kiedykolwiek.", rel: "Pijesz sok przez pięć słomek połączonych w jedną." },
  cola: { l: 6, n: "czteropak coli w puszce", kr: "cola", b: "czteropak coli", moc: "Wstrząśnięta cola w środku. Lepiej nie dotykać.", uz: "Wstrząsasz, otwierasz, celujesz. Gejzer! Zanim przetrą oczy, znajdują futrynę.", uzP: "Puszka wybucha w twoją stronę. Czasem wygrywa puszka.", rel: "Odbija ci się tak głośno, że słychać echo. Rekord domu!" },
  kakao: { l: 6, n: "czekoladowe mleko w kartoniku", kr: "czekoladowe mleko", b: "czekoladowe mleko", moc: "Czekoladowa ślizgawka. Szkoda mleka, ale dom ważniejszy.", uz: "Ściskasz kartonik i celujesz słomką. Mleko prosto w oko, a oni prosto w szafę.", uzP: "Słomka się zagina. Wszystkie słomki świata są przeciwko tobie.", rel: "Podgrzewasz czekoladowe mleko i wrzucasz pianki. Dużo pianek." },
  lemoniada: { l: 6, n: "lemoniada w proszku", kr: "lemoniada", b: "lemoniadę w proszku", moc: "Kwaśna chmura czeka na swój moment.", uz: "Dmuchasz proszkiem prosto w nosy. Kwaśne miny, łzy i dwa zderzone czoła.", uzP: "Przeciąg zabiera proszek za okno. Cytrynowy śnieg. Lepiej nikomu nie mówić.", rel: "Jesz proszek palcem, bez wody. Kwaśne! Jeszcze raz." },
  zel: { l: 6, n: "wyciskany żel owocowy", kr: "żel owocowy", b: "żel owocowy", moc: "Żel trzyma jak superklej i pachnie truskawką.", uz: "Wyciskasz żel na podłogę. Krok, ślizg, szpagat. Nikt nie planował szpagatu.", uzP: "Żel zasycha w uroczy truskawkowy kwiatek.", rel: "Wyciskasz żel prosto do buzi, jak na stacji kosmicznej." },
};
export const WLASNY_PRZEDMIOT = { l: 0, moc: "Dokładasz do pułapki coś swojego: {X}. Teraz wygląda to naprawdę groźnie.", uz: "{X}! Nikt się tego nie spodziewa, a już najmniej bandyci. ŁUP!", uzP: "{X} w teorii wygląda świetnie. W praktyce bandyci są tylko bardziej źli.", rel: "{X} i święty spokój. Tak wyglądają święta." };
export const idyListy = (l) => Object.keys(PRZEDMIOTY).filter((id) => PRZEDMIOTY[id].l === l);

// ── Pułapki ──  e: napis na planie, n: nazwa, p: gdzie pasują, g: Guz, x: pudło
export const PULAPKI = {
  wiadro: { e: "WIADRO", n: "Wiadro nad drzwiami", p: ["par6", "par3", "pie6", "pie5", "piw2", "par2"], g: ["Drzwi skrzypią, wiadro leci. {A} stoi z wiadrem na głowie i pyta, kto zgasił światło.", "Chlust! Lodowata woda, a za nią wiadro. {B} dzwoni zębami głośniej niż dzwonki przy saniach."], x: ["Wiadro spada… pół metra za nimi. {A} kopie je ze złości przez cały pokój.", "{B} otwiera drzwi łomem, z daleka. Cała woda ląduje na podłodze."] },
  kolce: { e: "KOLCE", n: "Kolce z choinkowych haczyków", p: ["par6", "pie1", "par2", "piw1", "pod2"], g: ["{A} robi krok. Potem bardzo szybko robi jeszcze osiem, wszystkie na palcach.", "Auć, auć, auć i jeszcze raz auć. {B} siada, żeby obejrzeć stopę. Siada na kolcach."], x: ["Grube podeszwy. {A} nawet nie zwalnia.", "{B} zauważa błysk na podłodze i zmiata wszystko miotłą. Twoją miotłą."] },
  klocki: { e: "KLOCKI", n: "Pole minowe z klocków", p: ["pie6", "par3", "pie4", "pie5"], g: ["Klocki wygrywają z każdym butem. {A} skacze na jednej nodze prosto w drugą kupkę.", "Trzask, chrup, wrzask. Rodzice mają rację: klocków nie zostawia się na podłodze."], x: ["{B} odsuwa klocki nogą i psuje przy tym twoją bazę kosmiczną. Tego już za wiele!", "Idą przy samej ścianie, krok za krokiem. Klocki leżą i się nudzą."] },
  linka: { e: "LINKA", n: "Sznurek w poprzek przejścia", p: ["par4", "pie4", "piw1", "pod2", "par6"], g: ["Sznurek brzęczy jak struna. {A} leci szczupakiem, a {B} ląduje na wierzchu.", "Jeden sznurek, dwa nosy na podłodze. Uczciwa wymiana."], x: ["{B} świeci latarką, widzi sznurek i robi z niego kokardkę. Bezczelność.", "Sznurek pęka jak nitka. Nikt nawet nie zauważa, że miał być wypadek."] },
  klej: { e: "KLEJ", n: "Klej na klamce", p: ["pie3", "pie1", "par2", "pod1", "par1"], g: ["{A} łapie za klamkę i już jej nie puszcza. {B} ciągnie. Klamka też.", "Rękawiczka zostaje na klamce, but na progu, a {B} na podłodze."], x: ["Klej wysechł. Klamka jest teraz tylko trochę bardziej błyszcząca.", "Popychają drzwi łokciem. Klamka patrzy na ciebie z wyrzutem."] },
  piora: { e: "PIÓRA", n: "Poduszka i wentylator", p: ["pie1", "pie5", "pod1", "pie6"], g: ["Wentylator rusza, poduszka wybucha. Po pokoju chodzą dwie wielkie, kichające kury.", "{A} kicha raz, drugi, a za trzecim razem uderza czołem w szafę."], x: ["Wentylator robi pyk i gaśnie. Jedno piórko ląduje na podłodze.", "Pióra lecą w złą stronę. Pokój wygląda jak po wojnie na poduszki, a bandyci są czyści."] },
  slisko: { e: "ŚLISKO", n: "Podłoga wysmarowana mydłem", p: ["pie2", "par1", "piw2", "par5", "par4"], g: ["{A} jedzie przez cały pokój jak na lodowisku. Zatrzymuje się dopiero na ścianie.", "Nogi w prawo, głowa w lewo, latarka w górę. Piękny piruet, słabe lądowanie."], x: ["{B} rzuca na podłogę ręcznik i przechodzą suchą nogą. To twój ulubiony ręcznik!", "Mydło zaschło. Skrzypi, ale nie ślizga."] },
  kulki: { e: "KULKI", n: "Tysiąc szklanych kulek", p: ["par4", "pie4", "par2", "pie3", "par5"], g: ["Kulki ruszają wszystkie naraz. Bandyci tańczą coś pomiędzy walcem a upadkiem.", "Łapią się siebie nawzajem i lecą razem. Kulki turlają się dalej, jakby nigdy nic."], x: ["Kulki rozjeżdżają się po kątach, zanim ktokolwiek na nie nadepnie.", "{B} wkłada kilka kulek do kieszeni. Teraz jeszcze kradną ci kulki!"] },
  maka: { e: "MĄKA", n: "Worek mąki nad drzwiami", p: ["par1", "par5", "piw3", "piw2"], g: ["Puf! W drzwiach stoją dwa bałwany. Jeden trzyma łom, drugi kicha.", "Mąka jest wszędzie: w oczach, w uszach, w planie napadu. {A} wchodzi prosto w szafkę."], x: ["Worek spada, nie pęka i grzecznie stoi na podłodze. Będzie na pierniki.", "Mąka sypie się na wszystko oprócz bandytów. Zrobiło się za to bardzo zimowo."] },
  garnki: { e: "GARNKI", n: "Wieża z garnków i pokrywek", p: ["par1", "par5", "pod1", "piw3"], g: ["BRZDĘK! Cała wieża ląduje na dwóch głowach. W uszach dzwoni im aż do Nowego Roku.", "{B} dostaje pokrywką, {A} patelnią. Kolacja podana."], x: ["Łapią wieżę w ostatniej chwili. Odkładają garnek po garnku i są z siebie bardzo dumni.", "Garnki spadają obok. Hałas jest świetny, guza brak."] },
  lampki: { e: "LAMPKI", n: "Sieć z choinkowych lampek", p: ["par3", "par2", "pie4", "pod3", "par6"], g: ["Im bardziej się wyplątują, tym bardziej są choinką. Brakuje tylko gwiazdy na czubku.", "Lampki łapią ich za kostki. Bum. Mrug, mrug. Bum."], x: ["{A} ma w kieszeni kombinerki. Ciach. Po lampkach.", "Supeł jest tak wielki, że wystarczy go obejść."] },
  lod: { e: "LÓD", n: "Stopnie polane lodowatą wodą", p: ["piw1", "par4", "pod2", "pie4", "piw3"], g: ["Zjeżdżają na siedzeniach: bum, bum, bum. Liczysz po cichu: dwanaście stopni.", "{A} łapie się poręczy. Poręcz też jest śliska. O wszystkim pomyślane!"], x: ["Lód się rozpuścił, zostały kałuże. {B} wyciera buty w dywan.", "Posypują stopnie solą. Kto nosi na włamania sól?!"] },
  pudla: { e: "PUDŁA", n: "Wieża z kartonów", p: ["pod1", "pod2", "piw3", "pod3", "pie5"], g: ["Wieża chwilę się zastanawia, a potem wali się dokładnie tam, gdzie trzeba.", "Spod kartonów wystają cztery buty. Wyglądają na zmęczone."], x: ["Kartony są puste. Spadają na nich jak wielkie, leniwe płatki śniegu.", "{B} kicha i wieża przewraca się za wcześnie."] },
  autka: { e: "AUTKA", n: "Samochodziki na podłodze", p: ["pie6", "pie4", "par4", "par6"], g: ["{A} staje na wyścigówce i wygrywa wyścig do ściany. Rekord toru!", "Dwa buty, cztery samochodziki, żadnych hamulców."], x: ["Samochodziki odjeżdżają spod nóg i parkują pod szafą. Tchórze.", "{B} przystaje i ogląda czerwony. Potem idzie dalej, w jeszcze gorszym humorze."] },
  budziki: { e: "BUDZIKI", n: "Dziesięć budzików naraz", p: ["pie1", "pie5", "pie3", "pod3"], g: ["DRRRYŃ! Podskakują tak wysoko, że obie głowy zaliczają lampę.", "Budziki dzwonią z szafy, zza pudeł i z kapcia. Bandyci zderzają się ze sobą, szukając wyłącznika."], x: ["Ups. Nastawione na siódmą rano.", "{B} wyłącza wszystkie po kolei i mówi: „jeszcze pięć minut”."] },
  pilki: { e: "PIŁKI", n: "Szafa pełna piłek", p: ["pie6", "piw2", "pod1", "pie5"], g: ["Otwierają szafę, a szafa otwiera ogień. Kosz, noga, ręczna i jedna do rugby.", "Piłki odbijają się od ścian, od podłogi i od dwóch zdziwionych nosów."], x: ["Wypada jedna smutna piłeczka do ping-ponga. Puk. Puk. Puk.", "{A} podpiera drzwi szafy plecami i nic nie wypada. Jeszcze."] },
  krzeslo: { e: "KRZESŁO", n: "Krzesło na trzech nogach", p: ["par5", "pie3", "par2", "par1"], g: ["{B} siada, żeby odpocząć. Krzesło ma inne plany.", "Krzesło łamie się z takim trzaskiem, że {A} chowa się pod stołem i nabija guza o blat."], x: ["Krzesło wytrzymuje. Dziadek zawsze mówi, że to porządna robota.", "Oglądają krzesło, kiwają głowami i odstawiają je pod ścianę."] },
  ketchup: { e: "KETCHUP", n: "Ketchupowa fontanna", p: ["par1", "par5", "piw2"], g: ["Psssst! Czerwono na suficie. {A} mdleje, bo myśli, że to nie ketchup.", "Ketchup trafia prosto w oczy. Dalej idą po omacku i znajdują kant szafki."], x: ["Butelka robi „pff”. Zostało tylko na dnie, jak zawsze.", "{B} oblizuje palec i prosi o frytki."] },
  dywanik: { e: "DYWANIK", n: "Dywanik na wypastowanej podłodze", p: ["par6", "par2", "pie1", "par3", "pie3"], g: ["Dywanik rusza bez ostrzeżenia. Jadą na nim do najbliższej ściany. Przystanek końcowy!", "Latający dywan istnieje. Tylko lądować nie umie."], x: ["Dywanik ani drgnie. To była pasta do butów, nie do podłogi.", "Zwijają dywanik pod pachę. Jeszcze go ukradną!"] },
  pajaki: { e: "PAJĄKI", n: "Gumowe pająki na nitkach", p: ["pod3", "pod1", "piw3", "piw2", "pie2"], g: ["Pająk ląduje na nosie. {A} wrzeszczy, cofa się i wpada na regał. Regał oddaje.", "{B} boi się tylko jednej rzeczy na świecie. Właśnie wisi ich tu dwanaście."], x: ["„O, gumowe!” {A} strzela jednym z palca prosto w żarówkę.", "Prawdziwe pająki patrzą na gumowe z politowaniem. Bandyci też."] },
  sadza: { e: "SADZA", n: "Worek sadzy", p: ["piw3", "piw1", "par3"], g: ["Bum i ciemno. Z chmury wychodzą cztery oczy i jeden wielki kaszel.", "Sadza opada, bandyci też."], x: ["Sadza leci w górę, prosto do komina, tam gdzie jej miejsce.", "Kaszlą, otrzepują się i wyglądają teraz jeszcze groźniej."] },
  worek: { e: "WOREK", n: "Worek ziemniaków na linie", p: ["par4", "pie4", "par6", "pod2"], g: ["Worek nadlatuje z ciemności jak wielki, ziemniaczany nietoperz. BUM.", "Pierwszy przelot: {A}. Powrotny: {B}. Ziemniaki nie biorą jeńców."], x: ["Kucają w ostatniej chwili. Worek wraca i rozsypuje się po podłodze. Zupa odwołana.", "Lina jest za krótka i worek tylko macha im na powitanie."] },
  katapulta: { e: "KATAPULTA", n: "Katapulta z deski do prasowania", p: ["piw2", "pie1", "par3", "pod1", "pie3"], g: ["Deska robi KLAP i wysyła poduszkę prosto między oczy. Druga poduszka już w drodze.", "{B} staje na jednym końcu deski. Na drugim stoi doniczka. Fizyka robi resztę."], x: ["Deska skrzypi i się składa. Deski do prasowania nigdy nie słuchają.", "Poduszka mija ich o metr i trafia w twoje zdjęcie z przedszkola."] },
  piana: { e: "PIANA", n: "Wanna, z której ucieka piana", p: ["pie2", "piw2"], g: ["Piana sięga po pas. Gdzieś pod nią jest próg. O, już go znaleźli.", "Wchodzą w pianę, wychodzą bez butów i z guzem."], x: ["Piana opadła. Została letnia woda i kaczka.", "{A} robi sobie brodę z piany. Bawią się za dobrze."] },
  duch: { e: "DUCH", n: "Prześcieradło z latarką w środku", p: ["pod1", "pod3", "pie5", "piw1", "pie2"], g: ["UUUU! {A} ucieka prosto we framugę.", "Duch mówi „buuu”, bandyci mówią „aaaa”, a drzwi mówią „łup”."], x: ["Baterie siadają. Duch robi się zwykłym prześcieradłem.", "{B} ściąga prześcieradło i pyta, czy to egipska bawełna."] },
};
export const WLASNA_PULAPKA = { g: ["Twój wynalazek działa! Bandyci lądują na podłodze i nie bardzo wiedzą, co się stało.", "Nikt tego nie przewidział, a już na pewno nie oni. ŁUP!"], x: ["Na rysunku działało. W życiu bandyci po prostu przechodzą obok.", "Wynalazek robi „pyk” i się rozpada. Każdy wynalazca ma takie dni."] };

export const LINIE = {
  sila: { 1: ["Nie wygląda to dobrze…", "Trochę krzywo i trochę odpada. Ale jest!"], 2: ["Zwykła pułapka. Powinno zadziałać.", "Porządna robota. Bez fajerwerków."], 3: ["Świetna pułapka! Aż szkoda, że nikt tego nie widzi.", "Dzieło sztuki. Sam sufit bije brawo."] },
  nic: ["Szukasz w szafie, pod łóżkiem i w lodówce. W lodówce dwa razy. Nic.", "Skarpetka, guzik i stary cukierek. Pułapki z tego nie będzie.", "Mija godzina, a ty wiesz już tylko, gdzie mama chowa prezenty."],
  przepada: ["Idealna sprężyna! Tylko nie ma jeszcze pułapki, do której by pasowała. Przepada."],
  znalazles: ["W szafie w holu, za butami narciarskimi,", "Pod łóżkiem w sypialni gości", "Na najwyższej półce, tej zakazanej,", "W kieszeni zimowego płaszcza taty", "W pudle z napisem „NIE RUSZAĆ”", "Za pralką, pod trzema skarpetkami,"],
  wzmocnienieZDomu: ["Sprężyna od starego materaca! Pasuje jak ulał.", "Zapasowe śrubki taty. Teraz nic nie odpadnie.", "Taśma klejąca, cała rolka. Taśma naprawia wszystko."],
  barykady: ["Szafka, krzesło, stół, jeszcze jedno krzesło. Tędy nikt nie wejdzie.", "Deski, taśma i kanapa na dokładkę. Zamknięte!"],
  milyPusty: "Leżysz na kanapie i patrzysz w sufit. Godzina świętego spokoju.",
  wejsciePuk: { oficjalni: "Ding-dong! „Dobry wieczór, kontrola kominów”. Akurat.", niewidzialni: "Nikogo nie widać. Tylko śnieg na wycieraczce jest wydeptany.", elektryczni: "Pstryk. Pstryk. Pstryk. Żarówki gasną jedna po drugiej.", powodziowi: "Gdzieś w dole bulgocze woda. Piwnicy już nie ma, jest basen.", srebrni: "„Najpierw kuchnia i salonik” — szepcze {A}. „Tam trzymają srebro”.", brudni: "Zostawiają na progu błoto, papierki i pół kanapki." },
  barykadaTrzyma: ["Barykada trzyma! Kopią, sapią i idą szukać innego wejścia.", "ŁUP. Szafka ani drgnie. {A} masuje ramię. Próbują gdzie indziej."],
  juzByli: ["Tam już byli. Rzucają jeszcze raz.", "Sprawdzone! Kostka jeszcze raz."],
  srebro: ["Srebrne łyżeczki! {A} liczy je dwa razy.", "Puchar dziadka za brydża. Prosto do worka."],
  zignorowana: ["Pułapka „{X}” na nic! Niewidzialni omijają ją szerokim łukiem. „Amatorszczyzna” — szepcze {B}. Drugi raz im się nie uda.", "Przechodzą przez pułapkę „{X}”, jakby jej nie było. Albo jakby to ich nie było. Następnej już nie ominą."],
  zostaja: ["„Tu jeszcze coś jest” — mówi {A}. Zostają na tym piętrze.", "Stają na pierwszym stopniu. Skrzypi. Zawracają.", "„Ty pierwszy”. „Nie, ty”. Nikt nie idzie na górę."],
  wyzej: ["Skrzyp, skrzyp, skrzyp. Idą wyżej.", "„Na górze trzymają najlepsze rzeczy” — szepcze {B}. Idą wyżej."],
  krecaSie: ["Całe piętro sprawdzone. Kręcą się przy schodach i kłócą, którędy dalej.", "{A} wraca po rękawiczkę, {B} po latarkę. Ciągle to samo piętro.", "Oglądają schody, jakby widzieli je pierwszy raz."],
  mijaja: ["Tu już wszystko przewrócone. Mijają.", "Tędy już szli. Nawet nie zwalniają."],
  csss: ["Nie oddychasz. Nie mrugasz. „Słyszysz coś?” „Nie”. „To chodźmy sprawdzić na dole”.", "Zastygasz jak bałwan. Cisza uspokaja nawet bandytów. Schodzą niżej."],
  csssZostaja: ["Siedzisz jak mysz pod miotłą. Niżej zejść nie mogą, ale złość trochę im przechodzi."],
  przyneta: ["Nagle {w}: {X}! Bandyci rzucają się tam na wyścigi."],
  zmiana: ["Na palcach, przy samej ścianie, z kapciami w ręce. Udało się."],
  szybka: ["Raz, dwa, byle szybko! I z powrotem do kryjówki.", "Ręce się trzęsą, ale wychodzi. Biegiem do kryjówki!"],
  poCiemku: "Po ciemku lepiej się nie da: siła 1.",
  syf: "W tym bałaganie wszystko jest pod ręką: siła +1.",
  czekam: ["Siedzisz cicho i liczysz kroki.", "Wstrzymujesz oddech. Podłoga skrzypi.", "Zerkasz przez szparę. Latarka tańczy po ścianach."],
  kryjowka: ["Snop latarki. Dwie pary butów. „No proszę, kogo my tu mamy”.", "Drzwi się otwierają. „A kuku” — mówi {A}. To nie jest dobre „a kuku”."],
  wkurzenieMax: ["Teraz to już sprawa osobista. {A} odkłada worek i podwija rękawy.", "Są tak wkurzeni, że przestają szeptać. Biegną prosto do ciebie."],
  guzyMax: ["Szósty Guz! {A} siada na podłodze i mówi: „ja już nie chcę”. {B} też już nie chce."],
  policja: ["Syreny! Coraz bliżej. Niebieskie światło tańczy po suficie."],
  zaPozno: ["Nasłuchujesz syren. Cisza. Słychać tylko worek ciągnięty po podłodze."],
  brakSzans: ["Policjant w telefonie wzdycha: „Dwóch bandytów i ani jednego porządnego guza?”. Nikt nie przyjedzie."],
  jedenGuz: ["Policjant w telefonie wzdycha: „Dwóch bandytów i tylko jeden guz?”. Nikt nie przyjedzie."],
  // gdy gracz sam opisał, co robi, gra nie dokłada swojej wersji
  swojeTak: "Udało się!", swojeNie: "Nie wyszło.",
  nicNieZostalo: "Nie ma już pułapek na ich drodze, a tobie skończyły się akcje. Teraz wszystko zależy od policji.",
  domSprawdzony: "Bandyci stoją pod samym dachem i nie mają już dokąd iść. Pora zadzwonić po policję.",
};

export const OPIS_AKCJI = {
  // k: krótko na przycisku
  szybka: { n: "Szybka pułapka", k: "tam, gdzie jeszcze nie byli", o: "Rysujesz na planie domu improwizowaną pułapkę w nieodwiedzonym pomieszczeniu i ukradkiem wycofujesz się do kryjówki.", s: "k6: 1-3 siła 1, 4-6 siła 2" },
  przedmiot: { n: "Użycie przedmiotu", k: "twoja kostka równa lub wyższa = Guz", o: "Jeśli zostało ci coś z przygotowań, teraz jest pora aby tego użyć.", s: "twoja k6 równa lub wyższa = Guz, inaczej +1 Wkurzenie" },
  csss: { n: "Ćśśś", o: "Zastygasz w bezruchu w swojej kryjówce - bandyci schodzą jedno piętro.", s: "piętro niżej i -1 Wkurzenie" },
  przyneta: { n: "Przynęta", k: "biegną tam, gdzie wskażesz", o: "Stawiasz na mapie znak „!!!”, który przyciąga włamywaczy do wybranego pokoju.", s: "biegną prosto tam" },
  zmiana: { n: "Zmiana kryjówki", k: "przekradasz się gdzie indziej", o: "Wybierz inne pomieszczenie w domu i po cichu się do niego przekradnij.", s: "nowe miejsce na planie" },
};
export const OPIS_PRZYGOTOWAN = {
  zmontuj: { n: "Zmontuj pułapkę", s: "k6: 1-2 siła 1, 3-4 siła 2, 5-6 siła 3" },
  szukaj: { n: "Poszukaj zasobów", s: "k6: 1-2 nic, 3-4 przedmiot, 5-6 pułapka +1" },
  wzmocnij: { n: "Wzmocnij pułapkę", s: "zużyj pasujący przedmiot, siła +1 (max. 3)" },
  mily: { n: "Spędź miły, świąteczny czas", s: "raz: 1 przedmiot = 1 przerzut przy pułapce" },
  barykady: { n: "Barykady!", s: "2 razy: zablokuj 2 wejścia" },
};

// Wstawia imiona i nazwy: {A}, {B}, {X}, {w}
export const wstaw = (t, m) => t.replace(/\{(\w)\}/g, (_, k) => m[k] ?? "").replace(/(^|[.!?]\s+|„)(\p{Ll})/gu, (c, a, b) => (a === "„" ? c : a + b.toUpperCase()));
