// Neapol 11–16.12.2026 – komplet danych planu v15 + Transport Assistant v16.
// Weryfikacja danych transportowych: 09.12.2026.
// q = nazwa miejsca do wyszukania w Google/Apple Maps (otwiera kartę konkretnego miejsca).
const HOME = { name:"Nocleg – Largo Proprio d'Avellino 4", q:"Largo Proprio d'Avellino 4, 80138 Napoli", lat:40.8522, lng:14.2588 };

const LINKS = {
  artecard:"https://www.campaniartecard.it/campania-3-days/?lang=en",
  santachiara:"https://www.monasterodisantachiara.it/orari/",
  sotterranea:"https://www.napolisotterranea.org/orari/",
  mann:"https://www.museoarcheologiconapoli.it/en/timetables-and-fares/",
  eavLive:"https://orariotreni.eavsrl.it/",
  bus808:"https://www.eavsrl.it/download/808-pompei-vesuvio/",
  vesuvio:"https://vesuviopark.vivaticket.it/",
  pompei:"https://pompeiisites.org/info-per-la-visita/orari-e-tariffe/",
  sansevero:"https://ticket.museosansevero.it/en/eventi/ingresso/",
  catacombe:"https://www.tickets.catacombedinapoli.it/",
  santelmo:"https://cultura.gov.it/luogo/castel-sant-elmo-e-museo-del-novecento-a-napoli",
  certosa:"https://explore.napoli.it/it/sight/certosa-di-san-martino/",
  duomo:"https://duomonapoli.it/pianifica-la-visita/",
  anm:"https://www.anm.it/",
  trenitalia:"https://www.trenitalia.com/",
  paestum:"https://parchipaestumvelia.cultura.gov.it/info-biglietti/",
  luci:"https://cultura.comune.salerno.it/lucidartista/",
  piomonte:"https://piomontedellamisericordia.it/info-e-orari/",
  unico:"https://www.unicocampania.it/",
  aic:"https://www.celiachia.it/"
};

const DAYS = [
{ id:"pt", short:"Pt", date:"2026-12-11", label:"Pt 11.12", title:"Przylot",
  walk:"Z lotniska taksówką (postój przed halą przylotów). Adres: Largo Proprio d'Avellino 4. Jeśli taksówka nie wjedzie w uliczkę – wysiądź przy Via Duomo / Via dei Tribunali, 3–5 min pieszo.",
  artecard:"NIE aktywuj karty – aktywacja dopiero w niedzielę rano na bramce Circumvesuviany.",
  remember:"Przed jazdą ustal stałą stawkę: „tariffa predeterminata”.",
  weather:"Prognoza (7.12): w dzień słaby deszcz, wieczorem raczej sucho; ok. 15°C / 9°C.",
  guide:{ steps:"ok. 1–2 tys. kroków", wear:"Ubranie na podróż + lekka kurtka przeciwdeszczowa. Wieczorem ok. 9–10°C.",
   sections:[
    ["Na co się nastawić","Krótki wieczór: lądowanie 22:45, taksówka, zameldowanie. Nie planujcie niczego poza spacerem po Via dei Tribunali – w piątek wieczorem centrum żyje do późna, część pizzerii działa po 23:00."],
    ["Gdzie mieszkacie","Largo Proprio d'Avellino leży w samym środku Centro Storico – historycznego centrum wpisanego na listę UNESCO. Układ ulic to wciąż siatka greckiego Neapolis z V w. p.n.e.: trzy równoległe „decumani” (Via dei Tribunali to dawny decumanus maior) przecinane wąskimi „cardini”. Chodzicie dosłownie po planie miasta sprzed 2500 lat."],
    ["Na co uważać","Taksówka: zawsze ustal cenę przed wejściem („tariffa predeterminata”). W wąskich uliczkach jeżdżą skutery – trzymajcie się bliżej ścian. Telefon i portfel w przedniej kieszeni."],
    ["🌾 Dla celiaka","Po przylocie najprościej: Pizzeria Antonio Sorbillo (Via dei Tribunali 38 – NIE Gino Sorbillo pod nr 32) – celiacy zgłaszają osobny piec GF. Sprawdźcie godzinę zamknięcia kuchni – po 23:00 bywa już zamknięta. Na wszelki wypadek miejcie przekąskę GF z Polski."]
   ]},
  items:[
  {from:"20:20",to:"22:45",cat:"Lot",title:"Lot Wizz Air W4 1457 WAW → NAP",place:"Lotnisko Napoli Capodichino",q:"Aeroporto Internazionale di Napoli Capodichino",lat:40.8860,lng:14.2908,ac:"out",acText:"Poza kartą",how:"–",res:"Kupione"},
  {from:"23:10",to:"23:45",cat:"Transport",title:"Taksówka do noclegu",place:"Largo Proprio d'Avellino 4",q:HOME.q,price:12.5,lat:40.8522,lng:14.2588,ac:"out",acText:"Poza kartą",how:"🚕 Postój TAXI przed halą przylotów → Largo Proprio d'Avellino 4 (20–30 min). Jeśli auto nie wjedzie w uliczkę: wysiadka przy Via Duomo / Via dei Tribunali.",notes:"Ok. 25 € za kurs. Stałe stawki: 21 € Stazione Centrale, 24 € Beverello – do Centro Storico potwierdź PRZED jazdą."},
  {from:"23:45",to:"00:30",cat:"Spacer",title:"Zameldowanie + krótki spacer",place:"Via dei Tribunali",q:"Via dei Tribunali, Napoli",lat:40.8513,lng:14.2565,ac:"none",how:"🚶 Pieszo 2 min"}
]},
{ id:"sb", short:"Sb", date:"2026-12-12", label:"Sb 12.12", title:"Stare Miasto, Vomero o zachodzie, Quartieri",
  walk:"Rano pieszo: Via dei Tribunali → w dół Via San Gregorio Armeno → Spaccanapoli na zachód → Piazza San Domenico Maggiore (ok. 8 min). Po Sotterranei: ok. 20 min na Via Toledo do funikularu CENTRALE (stacja Augusteo).",
  artecard:"Karta NIEAKTYWNA – dziś wszystko płatne normalnie (także funikulary). NIE skanuj karty.",
  remember:"Sotterranea bez rezerwacji (kolejka). Santa Chiara – bilet tylko w kasie. Certosa: ostatnie wejście 17:30. Bilet ANM na funikular kup w kiosku tabacchi (2 przejazdy).",
  weather:"Prognoza (7.12): przeważnie słonecznie, ok. 14°C / 7°C – dobre warunki na zachód słońca z Vomero (ok. 16:35).",
  guide:{ steps:"ok. 16–19 tys. kroków (11–13 km), sporo schodów (136 w Sotterranei, wzgórze Vomero)", wear:"Wygodne buty z dobrą podeszwą (śliski bazalt w uliczkach!), warstwy: koszulka + bluza/sweter + kurtka. Na Vomero o zachodzie wieje – czapka. Do kościołów zakryte ramiona. W podziemiach ok. 15–17°C cały rok.",
   sections:[
    ["Na co się nastawić","Najbardziej „neapolitański” dzień wyjazdu: tłum, hałas, skutery, zapach kawy i smażonego ciasta. Rano spokojniej (Santa Chiara, Gesù Nuovo), od południa San Gregorio Armeno będzie zatłoczone – grudzień to szczyt sezonu szopek. Po południu funikularem na Vomero i zachód słońca nad zatoką z Wezuwiuszem w tle. Wieczorem kontrast: najgęstsze, najbardziej żywe uliczki Quartieri Spagnoli."],
    ["Spaccanapoli i Gesù Nuovo","Spaccanapoli („rozcinająca Neapol”) to dawny decumanus inferior – z Vomero widać, że ta prosta linia dzieli miasto na pół. Gesù Nuovo ma surową fasadę z kamiennych „diamentów” (bugnato) – to XV-wieczny pałac przerobiony przez jezuitów na kościół, a za nią jedno z najbardziej przepychowych wnętrz barokowych w Europie. Na kamieniach fasady wyryte są tajemnicze znaki – zapytajcie o legendę o „ukrytej muzyce”."],
    ["Santa Chiara","Kościół ufundowali w XIV w. Andegawenowie – francuska dynastia królów Neapolu. W 1943 r. spłonął po bombardowaniu i odbudowano go w surowej, gotyckiej formie. Największy skarb to krużganek klarysek: w XVIII w. Domenico Antonio Vaccaro obłożył ławki i kolumny majoliką z motywami cytryn, winorośli i scen z codzienności."],
    ["San Gregorio Armeno","Ulica rzemieślników szopek (presepe). Neapolitańska szopka to cały świat XVIII-wiecznego Neapolu: karczmy, sprzedawcy ryb, pizzaioli. Obok tradycyjnych figurek – karykatury polityków, piłkarzy i celebrytów z ostatniego roku. Kupując, wybierajcie ręcznie malowaną terakotę."],
    ["Napoli Sotterranea","Pod Neapolem ciągnie się labirynt w miękkim tufie: Grecy wydobywali tu kamień, Rzymianie zrobili akwedukt i cysterny, a w II wojnie tunele były schronami. Zobaczycie też ruiny teatru rzymskiego schowane pod kamienicami (wejście przez mieszkanie!). Jeden wąski korytarz (ok. 50 cm) przechodzi się przy świecy – można go pominąć."],
    ["Castel Sant'Elmo i Certosa","Gwiaździsta forteca z XVI w. pilnowała miasta z góry. Z murów najlepsza panorama Neapolu: Wezuwiusz, zatoka, Capri, prosta linia Spaccanapoli. Obok Certosa di San Martino – dawny klasztor kartuzów, arcydzieło neapolitańskiego baroku, z wielkim krużgankiem i presepe Cuciniello."],
    ["Quartieri Spagnoli","Dzielnica powstała w XVI w. jako kwatery hiszpańskich żołnierzy – stąd regularna siatka bardzo wąskich uliczek. Najbardziej ludowy Neapol: pranie nad głową, kapliczki, „bassi” (mieszkania z drzwiami prosto na ulicę). Largo Maradona to sanktuarium kultu Diego Maradony, który dał Napoli mistrzostwa Włoch w 1987 i 1990 r."],
    ["Na co uważać","Certosa: ostatnie wejście 17:30. Bilety ANM na funikular kupcie rano w kiosku tabacchi (karta nieaktywna). W Quartieri skutery jeżdżą szybko i pod prąd. Wieczorem w tłumie – plecak z przodu."],
    ["🌾 Dla celiaka","Śniadanie: Leopoldo Senza Glutine (Piazza Cavour 78, cały lokal bez glutenu: sfogliatella, babà, pastiera GF). Obiad: Antonio Sorbillo (Via dei Tribunali 38, osobny piec) albo O' Munaciello (Piazza del Gesù, osobny piec, bez fritto GF). Kolacja: Zero Zero Grano (Via Carlo de Cesare 40, 100% bez glutenu, przy Quartieri) – zarezerwujcie! Alternatywa: Pizzaioli Veraci Toledo (Vico Tre Re a Toledo 1, osobne laboratorium GF)."]
   ]},
  items:[
  {from:"09:30",to:"10:15",cat:"Jedzenie",title:"Śniadanie: sfogliatella + espresso",place:"Scaturchio, Piazza S. Domenico Maggiore 19",q:"Pasticceria Scaturchio, Piazza San Domenico Maggiore 19, Napoli",price:5,lat:40.8486,lng:14.2547,ac:"none",how:"🚶 Pieszo ok. 8 min: nocleg → Via dei Tribunali (zachód) → w lewo Via San Gregorio Armeno (w dół) → Spaccanapoli na zachód → Piazza San Domenico Maggiore",gf:"Leopoldo Senza Glutine, Piazza Cavour 78 (100% GF, ok. 12 min pieszo)",gfq:"Leopoldo Cafebar Senza Glutine, Piazza Cavour 78, Napoli"},
  {from:"10:15",to:"11:15",cat:"Zwiedzanie",title:"Krużganek Santa Chiara",place:"Via Santa Chiara 49/c",q:"Chiostro di Santa Chiara, Via Santa Chiara 49/c, Napoli",price:7,link:LINKS.santachiara,lat:40.8462,lng:14.2536,ac:"out",acText:"Poza kartą",how:"🚶 Pieszo 5 min: Spaccanapoli (Via B. Croce) na zachód → w lewo Via Santa Chiara → wejście 49/c",res:"Nie – tylko kasa",notes:"7 €; Pn–Sb 9:30–17:00, Nd 10:00–14:00; bilet TYLKO w kasie; bazylika bezpłatna.",
   rating:"Nice to have",desc:"Wewnętrzny krużganek klasztoru z ławkami i kolumnami pokrytymi XVIII-wieczną majoliką – malowane cytryny i winorośl."},
  {from:"11:15",to:"12:00",cat:"Zwiedzanie",title:"Gesù Nuovo + Spaccanapoli",place:"Piazza del Gesù Nuovo",q:"Chiesa del Gesù Nuovo, Napoli",price:0,lat:40.8469,lng:14.2508,ac:"none",how:"🚶 Pieszo 2 min – kościół po drugiej stronie placu",notes:"Zakryte ramiona w kościołach.",
   rating:"Must have",desc:"Spaccanapoli – prosta ulica przecinająca Stare Miasto. Gesù Nuovo: fasada z kamiennych „diamentów” i olśniewające barokowe wnętrze."},
  {from:"12:00",to:"12:30",cat:"Spacer",title:"Ulica szopek San Gregorio Armeno",place:"Via San Gregorio Armeno",q:"Via San Gregorio Armeno, Napoli",price:0,lat:40.8505,lng:14.2577,ac:"none",how:"🚶 Pieszo 8–10 min: Spaccanapoli na wschód → w lewo Via San Gregorio Armeno (pod górę)",notes:"W grudniu szczyt sezonu – tłoczno.",
   rating:"Must have (w grudniu)",desc:"Ulica rzemieślników szopek – od tradycyjnych po satyryczne figurki polityków i piłkarzy."},
  {from:"12:30",to:"13:45",cat:"Jedzenie",title:"Obiad: pizza",place:"Sorbillo, Via dei Tribunali",q:"Gino e Toto Sorbillo, Via dei Tribunali 32, Napoli",price:12,lat:40.85037,lng:14.25527,ac:"none",how:"🚶 Pieszo 2 min. Dla Ciebie: Gino Sorbillo (nr 32, kultowy). Dla żony: Antonio Sorbillo (nr 38) – sąsiednie lokale.",notes:"Na Via dei Tribunali są DWA różne Sorbillo: Gino (nr 32) i Antonio (nr 38).",gf:"Antonio Sorbillo nr 38 – osobny piec GF (najprościej zjeść razem tam)",gfq:"Pizzeria Antonio Sorbillo, Via dei Tribunali 38, Napoli"},
  {from:"14:00",to:"15:30",cat:"Zwiedzanie",title:"Napoli Sotterranea – podziemia + teatr rzymski",place:"Piazza San Gaetano 68",q:"Napoli Sotterranea, Piazza San Gaetano 68, Napoli",price:18,link:LINKS.sotterranea,lat:40.85113,lng:14.256823,ac:"out",acText:"Poza kartą",how:"🚶 Pieszo 1–3 min: Via dei Tribunali → Piazza San Gaetano (obok San Paolo Maggiore)",res:"Nie (grupy <10 os.)",notes:"18 €; wejścia co godzinę 10–18 (IT/EN); ok. 1 h 20 min; 136 schodów.",
   rating:"Nice to have",desc:"Zejście 40 m pod ziemię: greckie i rzymskie cysterny, schrony z II wojny, teatr rzymski w kamienicy."},
  {from:"15:30",to:"15:50",cat:"Spacer",title:"Przejście do funikularu Centrale",place:"Funicolare Centrale – stacja Augusteo",q:"Funicolare Centrale Augusteo, Napoli",price:0,lat:40.8394,lng:14.2490,ac:"none",how:"🚶 Pieszo ok. 20 min: Via dei Tribunali na zachód → Piazza Bellini → Port'Alba → Piazza Dante → Via Toledo na południe → FUNICOLARE CENTRALE „Augusteo” (przy Galleria Umberto I)"},
  {from:"15:50",to:"16:10",cat:"Transport",title:"Funikular Centrale → Piazza Fuga",place:"Stacja Piazza Fuga (Vomero)",q:"Funicolare Centrale Piazza Fuga, Napoli",price:1.5,link:"https://www.anm.it/s/linea-anm/a0Y7Q000007MPl3UAG/funicolare-centrale?language=it",lat:40.8433,lng:14.2367,ac:"inactive",acText:"Karta nieaktywna – płać",how:"🚡 FUNIKULAR CENTRALE: Augusteo → PIAZZA FUGA (ok. 5 min). Potem 🚶 10–12 min pod górę: Via Morghen → Via Tito Angelini → Castel Sant'Elmo.",notes:"ANM: linia czynna; w sobotę 7:00–2:00, zwykle co 10 min. Plan B: Metro L1 Dante → Vanvitelli."},
  {from:"16:10",to:"16:50",cat:"Zwiedzanie",title:"Castel Sant'Elmo – panorama 360° i zachód słońca",place:"Via Tito Angelini 20",q:"Castel Sant'Elmo, Via Tito Angelini 20, Napoli",price:5,link:LINKS.santelmo,lat:40.844444,lng:14.238884,ac:"inactive",acText:"Karta nieaktywna – płać",how:"🚶 Wejście od Via Tito Angelini 20/A",notes:"Intero 5 €; codziennie 8:30–19:30.",
   rating:"Nice to have",desc:"Gwiaździsta twierdza na szczycie Vomero – najlepsza panorama 360° na miasto, Wezuwiusza i zatokę."},
  {from:"16:55",to:"17:50",cat:"Zwiedzanie",title:"Certosa di San Martino – kościół, krużganek, taras",place:"Largo San Martino 5",q:"Certosa e Museo di San Martino, Largo San Martino 5, Napoli",price:6,link:LINKS.certosa,lat:40.8430,lng:14.2408,ac:"inactive",acText:"Karta nieaktywna – płać",how:"🚶 Pieszo 2 min w dół na Largo San Martino",notes:"6 €; OSTATNIE WEJŚCIE 17:30; zamknięte we wtorki.",
   rating:"Nice to have",desc:"Dawny klasztor kartuzów: barokowy kościół, wielki krużganek, taras i presepe Cuciniello."},
  {from:"17:55",to:"18:20",cat:"Transport",title:"Metro L1 Vanvitelli → Toledo",place:"Stacja Vanvitelli → Toledo",q:"Stazione Vanvitelli metropolitana Napoli",price:1.5,link:"https://www.anm.it/s/linea-anm/a0YR200000TerNTMAZ/l1?language=it",lat:40.8420,lng:14.2328,ac:"inactive",acText:"Karta nieaktywna – płać",how:"🚶 12–15 min: Largo San Martino → Via Morghen → Piazza Vanvitelli. 🚇 L1 kierunek CENTRO DIREZIONALE → TOLEDO.",notes:"Poprawka v16: Funicolare Montesanto jest zamknięta od 15.05.2026. Plan B: Navetta Montesanto z Vanvitelli o 18:05 lub 18:40 do Dante."},
  {from:"18:20",to:"19:15",cat:"Spacer",title:"Quartieri Spagnoli + mural Maradony",place:"Largo Maradona",q:"Murales Maradona, Largo Maradona, Napoli",price:0,lat:40.8445,lng:14.2470,ac:"none",how:"🚶 Ze stacji Toledo: Via Toledo → Via Emanuele de Deo → uliczkami Quartieri Spagnoli → Largo Maradona (10–15 min)",
   rating:"Nice to have",desc:"Wąskie uliczki i kult Maradony – najbardziej żywe miejsce wieczorem."},
  {from:"19:15",to:"20:15",cat:"Spacer",title:"Via Toledo → Piazza Dante → Port'Alba",place:"Port'Alba",q:"Port'Alba, Napoli",price:0,lat:40.8495,lng:14.2508,ac:"none",how:"🚶 Largo Maradona → Via Toledo na północ do Piazza Dante (10 min) → łuk Port'Alba"},
  {from:"20:30",to:"22:00",cat:"Jedzenie",title:"Kolacja: ragù",place:"Tandem, Via Giovanni Paladino 51",q:"Tandem Ragù, Via Giovanni Paladino 51, Napoli",price:25,lat:40.8475,lng:14.2563,ac:"none",how:"🚶 10 min: Port'Alba → Piazza Bellini → Via S. Pietro a Majella → Piazza S. Domenico → Via Mezzocannone → Via Paladino 51.",res:"Zalecana",gf:"Zero Zero Grano, Via Carlo de Cesare 40 (100% GF, przy Quartieri) – REZERWACJA 081 060 6698",gfq:"Zero Zero Grano, Via Carlo de Cesare 40, Napoli"}
]},
{ id:"nd", short:"Nd", date:"2026-12-13", label:"Nd 13.12", title:"Wezuwiusz + Pompeje (aktywacja karty)",
  walk:"Wyjście 7:10. Via dei Tribunali na wschód → Castel Capuano → Via Pietro Colletta / Corso Garibaldi → stacja Circumvesuviana NAPOLI PORTA NOLANA (15–20 min). Pociąg 7:30 linii Napoli–Sorrento → POMPEI SCAVI – VILLA DEI MISTERI (ok. 8:09).",
  artecard:"AKTYWACJA przed bramką Porta Nolana: „ATTIVA” w aplikacji (każdy na swoim telefonie) + skan QR TRANSPORTOWY. Pompeje = DARMOWE #1. Autobus 808 i krater – poza kartą.",
  remember:"Krater online na 10:00 (±120 min) – kup 10–11.12 po prognozie. Autobus 808: TYLKO kurs 8:35 (następny 9:55). Bilet 808 u kierowcy 3,10 €. Silny wiatr/mgła → od razu Pompeje.",
  weather:"Prognoza (7.12): słonecznie, ok. 12°C / 8°C, wiatr ok. 15 km/h. Na kraterze (1170 m) szacunkowo 3–6°C – czapka, rękawiczki, kurtka przeciwwiatrowa.",
  guide:{ steps:"ok. 22–26 tys. kroków (15–18 km): krater ok. 4 km z podejściem, Pompeje 8–10 km po nierównym bruku", wear:"Buty trekkingowe lub sportowe z grubą podeszwą (żwir na Wezuwiuszu, wielkie kamienie w Pompejach). Na krater: czapka, rękawiczki, kurtka przeciwwiatrowa. W Pompejach warstwy do schowania w małym plecaku (max 30×30×15 cm – większych nie wpuszczą!). Woda, przekąski, krem z filtrem, powerbank.",
   sections:[
    ["Na co się nastawić","Najdłuższy i najbardziej wymagający dzień. Wczesna pobudka (ok. 6:30), sztywny poranny plan (pociąg 7:30 → autobus 8:35 – kolejny dopiero 9:55), potem ok. 4 godziny chodzenia po Pompejach. Wieczorem kolacja blisko noclegu."],
    ["Wezuwiusz","Jedyny czynny wulkan na lądzie Europy kontynentalnej. Obecny stożek (Gran Cono) wyrósł wewnątrz starszego wulkanu Somma. Erupcja z 79 r. n.e. zasypała Pompeje, Herkulanum i Stabie; ostatni wybuch był w 1944 r. Wulkan stale monitoruje Obserwatorium Wezuwiusza (1841) – najstarsze obserwatorium wulkanologiczne świata. Szlak nr 5: ok. 3,8 km w obie strony po luźnym żwirze. Na krawędzi zobaczycie fumarole i całą zatokę."],
    ["Pompeje – co zrozumieć przed wejściem","Całe rzymskie miasto (ok. 66 ha) zatrzymane w 79 r. Nie zabiła go lawa, lecz chmura pyłu i gorących gazów (spływ piroklastyczny). Puste przestrzenie po ciałach w popiele wypełniono w XIX w. gipsem – stąd słynne odlewy ofiar. Najbardziej poruszające jest to, jak „współczesne” było to miasto: przejścia dla pieszych z kamieni, bary uliczne (thermopolia), graffiti wyborcze i miłosne, koleiny od wozów."],
    ["Pompeje – trasa","Piazza Esedra → Forum (widok na Wezuwiusza) → Termy Stabiańskie → Lupanar → Dom Fauna (kopia mozaiki z Aleksandrem – oryginał jutro w MANN!) → Via dell'Abbondanza → Teatry → Amfiteatr (najstarszy zachowany na świecie). Villa dei Misteri jest na drugim końcu – idźcie tam najpóźniej o 15:00. Oficjalna aplikacja parku działa jak audioprzewodnik i mapa."],
    ["Na co uważać","Na przystanku autobusu 808 bądźcie 8:25. Przy silnym wietrze lub mgle park zamyka szlak (wtedy zwrot) – jedźcie od razu do Pompejów. W Pompejach mało cienia i ławek, toalety tylko w kilku punktach. Circumvesuviana: kieszonkowcy."],
    ["🌾 Dla celiaka","Lunch przy wejściu: Ristorante Suisse (Piazza Esedra 10/13, menu GF). W Pompejach także Varnelli i Ventuno grammi (Via Plinio – przy przystanku autobusu z Wezuwiusza) oraz Alleria (Via Sacra, wydzielona strefa GF). Na krater własne przekąski GF (na placu q.1000 nic nie ma). Kolacja w Neapolu: Antonio Sorbillo (Via dei Tribunali 38) albo Bellillo (Via Depretis 124, AIC)."]
   ]},
  items:[
  {from:"06:55",to:"07:10",cat:"Jedzenie",title:"Szybkie śniadanie (bar)",place:"Okolica noclegu",q:HOME.q,price:4,lat:40.8522,lng:14.2588,ac:"none",how:"–",gf:"Śniadanie GF kupcie dzień wcześniej w Leopoldo Senza Glutine",gfq:"Leopoldo Cafebar Senza Glutine, Piazza Cavour 78, Napoli"},
  {from:"07:30",to:"08:09",cat:"Transport",title:"Circumvesuviana 7:30 → Pompei Scavi",place:"Napoli Porta Nolana",q:"Stazione Circumvesuviana Napoli Porta Nolana",price:0,link:LINKS.eavLive,lat:40.8508,lng:14.2697,ac:"transport",acText:"AKTYWACJA + w cenie",how:"🚶 15–20 min do NAPOLI PORTA NOLANA. 🚆 Linia NAPOLI–SORRENTO (NIE Sarno / Poggiomarino!) → wysiadka POMPEI SCAVI – VILLA DEI MISTERI (ok. 39 min).",notes:"Odjazdy z Porta Nolana co 30 min (7:00, 7:30, 8:00). Sprawdź w aplikacji EAV."},
  {from:"08:35",to:"09:25",cat:"Transport",title:"Autobus EAV 808 → Vesuvio q.1000",place:"Przystanek Pompei – Villa dei Misteri",q:"Pompei Scavi Villa dei Misteri stazione",price:3.1,link:LINKS.bus808,lat:40.7490,lng:14.4845,ac:"out",acText:"Poza kartą",how:"🚌 EAV 808 z przystanku „Pompei – Villa dei Misteri” przy stacji → końcowy „Vesuvio – Quota 1000”, ok. 50 min",res:"Bilet u kierowcy",notes:"Rozkład zimowy od 1.12.2026, codziennie. To JEDYNY pasujący kurs!"},
  {from:"09:30",to:"10:50",cat:"Natura",title:"Krater Wezuwiusza – Gran Cono",place:"Vesuvio – Quota 1000 (szlak nr 5)",q:"Gran Cono del Vesuvio, Ercolano",price:11.68,link:LINKS.vesuvio,lat:40.8212,lng:14.4260,ac:"out",acText:"Poza kartą",how:"🥾 Z placu q.1000: kontrola biletów → szlak nr 5 „Il Gran Cono”; zejście tą samą drogą",res:"TAK – online, 10:00",notes:"11,68 €, TYLKO vesuviopark.vivaticket.it; wejście ±120 min; w grudniu 9:00–15:00; brak WC na placu.",
   rating:"Must have (przy dobrej pogodzie)",desc:"Wejście na krawędź czynnego wulkanu – widok w głąb krateru i na całą Zatokę Neapolitańską."},
  {from:"11:00",to:"11:45",cat:"Transport",title:"Autobus EAV 808 powrót → Pompei",place:"Vesuvio q.1000",q:"Gran Cono del Vesuvio, Ercolano",price:3.1,link:LINKS.bus808,lat:40.8170,lng:14.4180,ac:"out",acText:"Poza kartą",how:"🚌 EAV 808 z Quota 1000 → wysiadka Pompei „Via Plinio (Oro e Pietra)”. Powiedz kierowcy: „Scavi, Piazza Esedra”.",notes:"Plan B: kurs 12:00 → Pompeje ok. 12:45."},
  {from:"11:50",to:"12:40",cat:"Jedzenie",title:"Lunch",place:"Okolice Piazza Esedra",q:"Piazza Esedra, Pompei",price:12,lat:40.7482,lng:14.4860,ac:"none",how:"🚶 5 min: Via Plinio → Piazza Esedra / Porta Marina",gf:"Ristorante Suisse, Piazza Esedra 10/13 (menu GF, przy bramie)",gfq:"Ristorante Suisse, Piazza Esedra 10, Pompei"},
  {from:"12:45",to:"17:00",cat:"Zwiedzanie",title:"Pompeje – Forum, Termy, Lupanar, Dom Fauna, Teatry, Amfiteatr",place:"Wejście Piazza Esedra",q:"Scavi di Pompei ingresso Piazza Esedra",price:0,link:LINKS.pompei,lat:40.7485,lng:14.4840,ac:"free",acText:"DARMOWE #1 – QR + dowód",how:"🚶 Wejście dla Artecard: PIAZZA ESEDRA (obok Porta Marina)",notes:"Normalnie 20 €. Zimą 9:00–17:00, ostatnie wejście 15:30. Bilety imienne. Torby max 30×30×15 cm!",
   rating:"Must have",desc:"Całe rzymskie miasto zasypane w 79 r.: forum, ulice z koleinami, domy z freskami, termy, lupanar, amfiteatr i odlewy ofiar."},
  {from:"15:00",to:"15:45",cat:"Zwiedzanie",title:"Villa dei Misteri",place:"Porta Ercolano",q:"Villa dei Misteri, Pompei",price:8,link:LINKS.pompei,lat:40.7535,lng:14.4775,ac:"discount",acText:"Dopłata 8 € w kasie",how:"🚶 15–20 min przez wykopaliska: Forum → Via Consolare → Porta Ercolano → Via dei Sepolcri.",notes:"Ostatnie wejście przez Porta Ercolano zimą 15:30.",
   rating:"Nice to have",desc:"Willa za murami miasta ze słynnym cyklem fresków na pompejańskiej czerwieni."},
  {from:"17:15",to:"18:00",cat:"Transport",title:"Circumvesuviana powrót → Porta Nolana",place:"Pompei Scavi – Villa dei Misteri",q:"Stazione Pompei Scavi Villa dei Misteri",price:0,link:LINKS.eavLive,lat:40.7492,lng:14.4838,ac:"transport",acText:"W cenie – QR",how:"🚆 Kierunek NAPOLI → końcowa PORTA NOLANA. 🚶 15–20 min do noclegu",notes:"Uważaj na kieszonkowców."},
  {from:"20:00",to:"21:30",cat:"Jedzenie",title:"Spokojna kolacja",place:"Centro Storico",q:"Via dei Tribunali, Napoli",price:25,lat:40.8515,lng:14.2570,ac:"none",how:"🚶 Pieszo",gf:"Antonio Sorbillo (Via dei Tribunali 38) lub Bellillo (Via Depretis 124, AIC)",gfq:"Pizzeria Antonio Sorbillo, Via dei Tribunali 38, Napoli"}
]},
{ id:"pn", short:"Pn", date:"2026-12-14", label:"Pn 14.12", title:"Sansevero, MANN, katakumby, Lungomare",
  walk:"Wyjście 9:50. Sansevero 3–5 min (Via San Gregorio Armeno → Via De Sanctis). Z Sansevero do MANN 15 min (Via Costantinopoli). Z MANN do Sanità 10 min, do katakumb kolejne 10 min pod górę.",
  artecard:"Dzień 2. MANN = DARMOWE #2 – zeskanuj QR w MANN PRZED katakumbami. Katakumby – ZNIŻKA. Metro – w cenie.",
  remember:"Sansevero 10:00 (kupione). Katakumby 15:00 – rezerwacja obowiązkowa, bądź 15 min wcześniej (spóźnieni nie wchodzą).",
  weather:"Prognoza (7.12, niepewna): ok. 9°C / 4°C – dzień głównie pod dachem.",
  guide:{ steps:"ok. 15–18 tys. kroków (10–12 km), dużo stania w muzeum", wear:"Najzimniejszy dzień (ok. 4–9°C) – ciepła kurtka, szalik. W MANN i katakumbach jedna warstwa do zdjęcia. Wieczorem nad morzem wieje – czapka. W MANN zostawcie plecak w szatni.",
   sections:[
    ["Na co się nastawić","Dzień „pod dachem” i najbardziej intelektualny: rzeźba, archeologia, podziemia. Rano kameralna kaplica (ok. 45 min), potem 3 godziny w jednym z najważniejszych muzeów świata, po południu katakumby i dzielnica Sanità. Wieczorem kontrast: elegancka Via Toledo, Piazza del Plebiscito i nabrzeże z zamkiem."],
    ["Cappella Sansevero","Prywatna kaplica książąt di Sangro. Raimondo di Sangro (1710–1771) – alchemik, wynalazca, wolnomularz – uchodził za czarnoksiężnika. „Chrystus Zasłonięty” Giuseppe Sanmartino (1753): welon z jednego bloku marmuru wygląda na przezroczysty – legenda mówiła, że książę „zamienił w marmur” prawdziwą tkaninę. Zobaczcie też „Rozczarowanie” (Disinganno) – człowieka wyplątującego się z marmurowej sieci. W podziemiu dwie „maszyny anatomiczne”. Zakaz zdjęć."],
    ["MANN – co koniecznie zobaczyć","Priorytety: 1) parter – Kolekcja Farnese (Herkules Farnese, Byk Farnese); 2) antresola – mozaiki z Pompejów, przede wszystkim Mozaika Aleksandra (bitwa pod Issos – wczoraj widzieliście kopię w Domu Fauna); 3) Gabinetto Segreto – erotyczne freski i przedmioty z Pompejów, przez stulecia zamknięte; 4) 1. piętro – freski z willi wezuwiańskich i model Pompejów. MANN to „druga połowa” wczorajszych Pompejów."],
    ["Katakumby San Gennaro i Sanità","Wczesnochrześcijańskie cmentarzysko z II–X w. na dwóch poziomach, wykute w tufie. Tu pochowano San Gennaro, patrona miasta – zobaczycie jego najstarszy wizerunek. Katakumby prowadzi spółdzielnia młodych ludzi z Sanità – symbol odrodzenia jednej z najtrudniejszych dzielnic Neapolu (tu urodził się Totò). Palazzo dello Spagnolo ma słynne „skrzydlate” schody."],
    ["Wieczór: Toledo, Plebiscito, Castel dell'Ovo","Stacja metra Toledo (2012) uchodzi za jedną z najpiękniejszych w Europie – zjedźcie na najniższy poziom i spójrzcie w górę. Galleria Umberto I (1890) to szklana „katedra handlu”. Piazza del Plebiscito z kościołem wzorowanym na Panteonie. Castel dell'Ovo – wg legendy Wergiliusz ukrył w fundamentach magiczne jajo: gdy pęknie, miasto spotka nieszczęście."],
    ["Na co uważać","Kolejność Artecard: najpierw MANN (darmowe #2), dopiero potem katakumby (zniżka). Katakumby tylko z przewodnikiem o pełnej godzinie. Ostatnie metro z Municipio sprawdźcie wieczorem."],
    ["🌾 Dla celiaka","Leopoldo Senza Glutine jest na Piazza Cavour 78 – 2 minuty od MANN! Po muzeum zjedzcie tam lunch (pizzette, crocchè, panini, babà, sfogliatella – wszystko GF) zamiast w Concettina ai Tre Santi (tam jeden wspólny piec). Kupcie też prowiant GF na wtorek. Kolacja: Diego Vitagliano (Via Santa Lucia 78 – box z osobnym piecem GF, 5 min od Castel dell'Ovo) lub Gino Sorbillo al Mare (Via Partenope 1, dwa piece)."]
   ]},
  items:[
  {from:"09:15",to:"09:50",cat:"Jedzenie",title:"Śniadanie",place:"Okolica noclegu",q:HOME.q,price:5,lat:40.8522,lng:14.2588,ac:"none",how:"–"},
  {from:"10:00",to:"10:45",cat:"Zwiedzanie",title:"Cappella Sansevero – Chrystus Zasłonięty",place:"Via Francesco De Sanctis 19/21",q:"Museo Cappella Sansevero, Via Francesco De Sanctis 19, Napoli",price:12,link:LINKS.sansevero,lat:40.849297,lng:14.25486,ac:"out",acText:"Poza kartą",how:"🚶 3–5 min: Via dei Tribunali → Via San Gregorio Armeno → Spaccanapoli → Via F. De Sanctis 19",res:"TAK – 10:00",notes:"12 €; zamknięte we wtorki; bez zwrotu; zakaz zdjęć; audioprzewodnik 3,50 €.",
   rating:"Must have",desc:"„Chrystus Zasłonięty” – marmur, w którym welon wygląda na przezroczysty."},
  {from:"11:00",to:"14:00",cat:"Zwiedzanie",title:"MANN – Muzeum Archeologiczne",place:"Piazza Museo 19",q:"Museo Archeologico Nazionale di Napoli",price:0,link:LINKS.mann,lat:40.8536,lng:14.250545,ac:"free",acText:"DARMOWE #2 – QR w kasie",how:"🚶 15 min: Piazza S. Domenico → Via S. Pietro a Majella → Piazza Bellini → Via Costantinopoli → MANN",notes:"Normalnie 20 €; 9:00–19:30, ostatnie wejście 18:30; zamknięte we wtorki.",
   rating:"Must have",desc:"Mozaika Aleksandra, freski z Pompejów, rzeźby Farnese i Gabinetto Segreto."},
  {from:"14:10",to:"14:50",cat:"Jedzenie",title:"Lunch: pizza",place:"Concettina ai Tre Santi, Via Arena della Sanità 7",q:"Pizzeria Concettina ai Tre Santi, Via Arena della Sanità 7, Napoli",price:12,lat:40.857433,lng:14.252263,ac:"none",how:"🚶 10–12 min: MANN → Via Foria na wschód → w lewo Via Vergini → Via Arena della Sanità 7",gf:"Leopoldo Senza Glutine, Piazza Cavour 78 – 2 min od MANN (100% GF). Concettina NIE dla celiaka.",gfq:"Leopoldo Cafebar Senza Glutine, Piazza Cavour 78, Napoli"},
  {from:"15:00",to:"16:00",cat:"Zwiedzanie",title:"Katakumby San Gennaro (z przewodnikiem)",place:"Via Capodimonte 13",q:"Catacombe di San Gennaro, Via Capodimonte 13, Napoli",price:9,link:LINKS.catacombe,lat:40.865063,lng:14.247458,ac:"discount",acText:"ZNIŻKA – 9 € zamiast 13 €",how:"🚶 15 min pod górę lub 🚕 5 min. Kasa przy Bazylice Madre del Buon Consiglio",res:"TAK – 15:00",notes:"ZAMKNIĘTE W ŚRODY; tylko z przewodnikiem; spóźnieni nie wchodzą.",
   rating:"Nice to have",desc:"Wczesnochrześcijańskie podziemia z najstarszym wizerunkiem San Gennaro."},
  {from:"16:00",to:"16:45",cat:"Spacer",title:"Rione Sanità – Palazzo dello Spagnolo",place:"Via Vergini 19",q:"Palazzo dello Spagnolo, Via Vergini 19, Napoli",price:0,lat:40.8570,lng:14.2530,ac:"none",how:"🚶 W dół do Rione Sanità"},
  {from:"17:00",to:"17:45",cat:"Zwiedzanie",title:"Duomo + kaplica San Gennaro",place:"Via Duomo 147",q:"Duomo di Napoli, Via Duomo 147",price:0,link:LINKS.duomo,lat:40.852398,lng:14.259069,ac:"none",how:"🚶 20 min: Via Vergini → Via Foria → Via Duomo na południe",notes:"Katedra 8:30–19:30, wstęp wolny; kaplica Skarbca do 18:00.",
   rating:"Średnie",desc:"Katedra z kaplicą patrona miasta, gdzie przechowywana jest jego krew."},
  {from:"17:50",to:"18:10",cat:"Transport",title:"Metro L1 Duomo → Toledo",place:"Stacja metra Toledo",q:"Stazione Toledo metropolitana Napoli",price:0,link:LINKS.anm,lat:40.8427,lng:14.2490,ac:"transport",acText:"W cenie – QR",how:"🚇 5 min do stacji DUOMO → kierunek PISCINOLA → TOLEDO (3 przystanki)",
   rating:"Nice to have",desc:"Stacja Toledo uchodzi za jedną z najpiękniejszych w Europie."},
  {from:"18:10",to:"19:00",cat:"Spacer",title:"Galleria Umberto I, Piazza del Plebiscito",place:"Galleria Umberto I",q:"Galleria Umberto I, Napoli",price:0,lat:40.8385,lng:14.2496,ac:"none",how:"🚶 10 min: Via Toledo → Galleria Umberto I → Gran Caffè Gambrinus → Piazza del Plebiscito"},
  {from:"19:00",to:"20:00",cat:"Spacer",title:"Lungomare + Castel dell'Ovo nocą",place:"Castel dell'Ovo",q:"Castel dell'Ovo, Napoli",price:0,lat:40.8282,lng:14.2475,ac:"none",how:"🚶 15 min: Plebiscito → Via Cesario Console → Via Partenope → grobla do zamku",
   rating:"Nice to have",desc:"Nadmorska promenada z widokiem na Wezuwiusza i zamek na wysepce."},
  {from:"20:15",to:"21:45",cat:"Jedzenie",title:"Kolacja: pizza u mistrza – Diego Vitagliano",place:"Via Santa Lucia 78",q:"10 Diego Vitagliano Pizzeria Santa Lucia, Via Santa Lucia 78, Napoli",price:20,lat:40.832314,lng:14.248774,ac:"none",how:"🚶 5–7 min od Castel dell'Ovo w głąb Via Santa Lucia",notes:"Bez rezerwacji – kolejka. Alternatywa z owocami morza (tylko dla Ciebie): Borgo Marinari.",gf:"Diego Vitagliano ma box z osobnym piecem GF i pełne menu GF – zjecie razem",gfq:"10 Diego Vitagliano Pizzeria Santa Lucia, Via Santa Lucia 78, Napoli"},
  {from:"22:00",to:"22:30",cat:"Transport",title:"Powrót: metro Municipio → Duomo",place:"Stacja metra Municipio",q:"Stazione Municipio metropolitana Napoli",price:0,link:LINKS.anm,lat:40.8400,lng:14.2530,ac:"transport",acText:"W cenie (do północy)",how:"🚶 15 min do MUNICIPIO → 🚇 L1 kierunek GARIBALDI → DUOMO (2 przystanki) → 🚶 8–10 min",notes:"Sprawdź ostatnie metro; alternatywa taksówka."}
]},
{ id:"wt", short:"Wt", date:"2026-12-15", label:"Wt 15.12", title:"Paestum + Salerno (Luci d'Artista)",
  walk:"Wyjście 7:25. Via dei Tribunali na wschód → Castel Capuano → Via A. Poerio → Piazza Garibaldi → NAPOLI CENTRALE (perony naziemne Trenitalia, NIE podziemna stacja). 20–25 min.",
  artecard:"Dzień 3 (ostatni). Pociąg REGIONALE do Paestum w cenie (QR konduktorowi; Intercity NIE). Paestum – ZNIŻKA w kasie. Salerno → Napoli: kup zwykły bilet.",
  remember:"NOWY ROZKŁAD Trenitalia od 13.12 – sprawdź godziny 13–14.12. Z Salerno pociąg do NAPOLI CENTRALE (nie „Metropolitano”). Pełny teren Paestum do 15:00.",
  weather:"Prognoza (7.12, niepewna): ok. 11°C / 4°C, możliwy przelotny deszcz – muzeum jako schronienie.",
  guide:{ steps:"ok. 17–20 tys. kroków (12–14 km), płasko", wear:"Paestum to otwarty teren bez cienia i schronienia – kurtka przeciwdeszczowa, czapka. Po deszczu bywa błotniście. Wieczorem w Salerno 4–6°C nad morzem – ciepła warstwa. Powerbank.",
   sections:[
    ["Na co się nastawić","Dzień wyjazdowy: ok. 1 h 20 min pociągiem w jedną stronę. Rano spokój – Paestum zimą bywa niemal puste. Wieczorem Salerno pełne ludzi i świateł. Wracacie ok. 22:00."],
    ["Paestum – historia","Miasto założyli Grecy ok. 600 r. p.n.e. jako Poseidonię (miasto Posejdona). Potem Lukanowie, a od 273 r. p.n.e. Rzymianie. W średniowieczu malaria i bagna wyludniły okolicę – i to uratowało świątynie: nikt nie rozbierał ich na budulec. Odkryte ponownie w XVIII w., zachwyciły Goethego. Jedne z najlepiej zachowanych świątyń greckich na świecie."],
    ["Paestum – co oglądać","1) Świątynia Hery I (tzw. Bazylika, ok. 550 p.n.e.) – najstarsza, z „spuchniętymi” kolumnami; 2) Świątynia Neptuna (ok. 460 p.n.e.) – niemal kompletna; 3) Świątynia Ateny na północy. Między nimi forum rzymskie, amfiteatr i mury (4,7 km). W muzeum KONIECZNIE „Grób Nurka” (ok. 480 p.n.e.) – jedyne zachowane greckie malowidło figuralne z epoki klasycznej. Pełny teren tylko do 15:00."],
    ["Mozzarella di bufala","Okolica Paestum to serce produkcji mozzarelli z mleka bawolego (DOP). Świeża, z dnia produkcji, smakuje zupełnie inaczej niż ta w Polsce – i jest naturalnie bezglutenowa."],
    ["Salerno i Luci d'Artista","Salerno było siedzibą Schola Medica Salernitana – najstarszej szkoły medycznej średniowiecznej Europy. Katedra San Matteo (XI w., Normanowie) kryje relikwie św. Mateusza – zejdźcie do krypty. Luci d'Artista to świąteczne iluminacje projektowane przez artystów – najładniejsze w Villa Comunale, na Lungomare Trieste i Piazza della Libertà."],
    ["Na co uważać","Nowy rozkład Trenitalia od 13.12. Do Paestum tylko REGIONALE. Bilet papierowy skasujcie przed wejściem. Z Salerno – pociąg z celem NAPOLI CENTRALE, nie „Metropolitano”."],
    ["🌾 Dla celiaka","W Paestum brak w pełni pewnego miejsca – zabierzcie prowiant GF z Leopoldo (kupiony w poniedziałek). Na miejscu z ostrożnością: Oasi (Via Magna Graecia 816). W SALERNO perełka: Arienzo Senza Glutine (Via Andrea Guglielmini 7) – cała cukiernia/piekarnia bez glutenu, celiacy zachwyceni pączkami i słonymi wypiekami; otwarte Wt 17:00–20:00 (rano 8:30–13:30). Kolacja: Salerno Centro Pizzeria Gourmet (Via Roma 212) – zadzwońcie wcześniej."]
   ]},
  items:[
  {from:"07:00",to:"07:20",cat:"Jedzenie",title:"Szybkie śniadanie",place:"Okolica noclegu",q:HOME.q,price:4,lat:40.8522,lng:14.2588,ac:"none",how:"–"},
  {from:"07:50",to:"09:13",cat:"Transport",title:"Pociąg REGIONALE Napoli Centrale → Paestum",place:"Napoli Centrale",q:"Stazione di Napoli Centrale",price:0,link:LINKS.trenitalia,lat:40.8530,lng:14.2720,ac:"transport",acText:"W cenie – tylko Regionale",how:"🚶 20–25 min do dworca. 🚆 REGIONALE kierunek Salerno / Agropoli / Sapri – na tablicy „Partenze” sprawdź postój PAESTUM.",notes:"Nowy rozkład od 13.12: plan 07:50 → 09:13; wcześniejsze opcje 06:45 → 08:12 i 07:35 → 08:55. Potwierdź numer pociągu 14.12."},
  {from:"09:15",to:"09:30",cat:"Spacer",title:"Dojście do parku",place:"Porta Sirena",q:"Porta Sirena, Paestum",price:0,lat:40.4200,lng:15.0035,ac:"none",how:"🚶 800 m: Via della Stazione → Porta Sirena → Via Magna Grecia."},
  {from:"09:30",to:"15:00",cat:"Zwiedzanie",title:"Paestum: świątynie Hery, Neptuna, Ateny + Muzeum",place:"Parco Archeologico di Paestum, Via Magna Grecia 919",q:"Parco Archeologico di Paestum, Via Magna Grecia 919, Capaccio Paestum",price:5,link:LINKS.paestum,lat:40.419483,lng:15.005652,ac:"discount",acText:"ZNIŻKA w kasie (QR)",how:"🚶 Kasa: Museo, Via Magna Grecia 919 – świątynie po drugiej stronie ulicy",res:"NIE kupuj online",notes:"Intero 10 € (gru–lut), obejmuje muzeum; PEŁNE zwiedzanie terenu do 15:00.",
   rating:"Must have",desc:"Trzy greckie świątynie z VI–V w. p.n.e. i fresk „Grób Nurka”."},
  {from:"12:30",to:"13:30",cat:"Jedzenie",title:"Lunch (+ mozzarella di bufala!)",place:"Paestum",q:"Via Magna Grecia, Capaccio Paestum",price:15,lat:40.4215,lng:15.0070,ac:"none",how:"🚶 Okolice Via Magna Grecia",gf:"Najpewniej: prowiant GF z Leopoldo; na miejscu z ostrożnością Oasi",gfq:"Oasi Ristorante Pizzeria, Via Magna Graecia 816, Paestum"},
  {from:"15:10",to:"16:30",cat:"Transport",title:"Pociąg REGIONALE Paestum → Salerno",place:"Stacja Paestum",q:"Stazione di Paestum",price:0,link:LINKS.trenitalia,lat:40.4183,lng:15.0050,ac:"transport",acText:"W cenie (QR)",how:"🚶 10–15 min do stacji. 🚆 Wybierz pierwszy potwierdzony REGIONALE po 15:00 → SALERNO (zwykle 35–45 min).",notes:"Pełna lista po zmianie rozkładu 13.12 nie jest jeszcze spójna. Dawne 15:23/16:23 nie są potwierdzone – sprawdź 14.12 w Trenitalia."},
  {from:"16:00",to:"17:00",cat:"Spacer",title:"Salerno: Duomo San Matteo, Via dei Mercanti",place:"Duomo di Salerno",q:"Duomo di Salerno, Piazza Alfano I",price:0,lat:40.6810,lng:14.7600,ac:"none",how:"🚶 10–15 min: stacja → Corso Vittorio Emanuele → Via dei Mercanti → Duomo",gf:"Od 17:00 Arienzo Senza Glutine (100% GF) – słodkie i słone wypieki",gfq:"Arienzo Senza Glutine, Via Andrea Guglielmini 7, Salerno"},
  {from:"17:00",to:"19:30",cat:"Spacer",title:"Luci d'Artista – iluminacje",place:"Villa Comunale, Lungomare Trieste, Piazza della Libertà",q:"Villa Comunale di Salerno",price:0,link:LINKS.luci,lat:40.6790,lng:14.7560,ac:"none",how:"🚶 Duomo → Villa Comunale → Lungomare Trieste → Piazza della Libertà (2–3 km)",notes:"7.11.2026–24.01.2027, wstęp wolny.",
   rating:"Nice to have",desc:"Świąteczne iluminacje Salerno – instalacje świetlne w parku, na ulicach i nad morzem."},
  {from:"19:30",to:"20:45",cat:"Jedzenie",title:"Kolacja",place:"Centrum Salerno",q:"Corso Vittorio Emanuele, Salerno",price:25,lat:40.6775,lng:14.7590,ac:"none",how:"🚶 Pieszo",gf:"Salerno Centro Pizzeria Gourmet, Via Roma 212/214 – zadzwoń wcześniej",gfq:"Salerno Centro Pizzeria Gourmet, Via Roma 212, Salerno"},
  {from:"21:15",to:"22:15",cat:"Transport",title:"Pociąg Salerno → Napoli Centrale",place:"Stacja Salerno",q:"Stazione di Salerno",price:4,link:LINKS.trenitalia,lat:40.6750,lng:14.7720,ac:"out",acText:"Kup zwykły bilet",how:"🚆 Do NAPOLI CENTRALE (NIE tylko „Metropolitano” / Piazza Garibaldi). Potem 🚶 20–25 min lub 🚕.",notes:"Celuj w odjazd ok. 21:28; planowe alternatywy ok. 22:01, 22:17 i 22:40. Potwierdź numer, kategorię i peron przed kolacją."}
]},
{ id:"sr", short:"Śr", date:"2026-12-16", label:"Śr 16.12", title:"Spokojny poranek i wylot",
  walk:"Wszystko pieszo 5–10 min. Bagaż zostaw w noclegu. Na lotnisko taksówką albo Alibusem z Piazza Garibaldi.",
  artecard:"Karta NIEWAŻNA. Alibus nie jest objęty kartą (5 €, płatność kartą u kierowcy).",
  remember:"Najpóźniej 14:45 wyjazd na lotnisko.",
  weather:"Prognoza (7.12, niepewna): ok. 11°C / 4°C, częściowe zachmurzenie.",
  guide:{ steps:"ok. 6–9 tys. kroków", wear:"Ubranie na podróż. Bagaż podręczny Wizz Air – sprawdźcie wymiary i płyny (limoncello, babà w syropie – max 100 ml w podręcznym!).",
   sections:[
    ["Na co się nastawić","Luźny dzień na pożegnanie: jedno arcydzieło (Caravaggio), kawa, pamiątki i ostatnia pizza. Pilnujcie tylko godziny 14:45."],
    ["Pio Monte della Misericordia","Instytucja dobroczynna założona w 1602 r. przez siedmiu młodych arystokratów – działa do dziś. W ołtarzu wisi „Siedem uczynków miłosierdzia” Caravaggia (1607) – w miejscu, dla którego powstał. Caravaggio przybył do Neapolu, uciekając z Rzymu po zabójstwie; w jednym obrazie zmieścił wszystkie siedem uczynków jako scenę z neapolitańskiej uliczki."],
    ["Zakupy na koniec","San Gregorio Armeno – figurki do szopki, „cornicello” (czerwony róg na szczęście). Kawa, makaron z Gragnano, pomidory San Marzano – w supermarkecie taniej."],
    ["Na co uważać","Bagaż zostawcie w noclegu (uzgodnijcie wcześniej). Taksówka na lotnisko: ustalcie cenę przed wejściem."],
    ["🌾 Dla celiaka","Ostatnie słodkości GF: Leopoldo Senza Glutine (Piazza Cavour 78) albo bliżej – Leopoldo Cafebar Spaccanapoli (Via Benedetto Croce 30, sprzedaje wypieki GF z laboratorium Leopoldo, lokal mieszany). Lunch: Antonio Sorbillo (Via dei Tribunali 38) lub O' Munaciello (Piazza del Gesù). Na lotnisko przekąski GF."]
   ]},
  items:[
  {from:"09:00",to:"09:45",cat:"Logistyka",title:"Śniadanie, wymeldowanie, bagaż",place:"Nocleg",q:HOME.q,price:5,lat:40.8522,lng:14.2588,ac:"none",how:"–"},
  {from:"10:00",to:"11:00",cat:"Zwiedzanie",title:"OPCJA: Pio Monte della Misericordia (Caravaggio)",place:"Via dei Tribunali 253",q:"Pio Monte della Misericordia, Via dei Tribunali 253, Napoli",price:10,link:LINKS.piomonte,lat:40.85196,lng:14.260359,ac:"none",how:"🚶 3–5 min: Via dei Tribunali na wschód (naprzeciw Piazza Riario Sforza)",notes:"10 €; Pn–Sb 10:00–18:00. Bez zdjęć.",
   rating:"Nice to have",desc:"Caravaggio „Siedem uczynków miłosierdzia” w ołtarzu, dla którego powstał."},
  {from:"11:00",to:"12:30",cat:"Spacer",title:"Kawa, sfogliatella, pamiątki",place:"San Gregorio Armeno",q:"Via San Gregorio Armeno, Napoli",price:5,lat:40.8505,lng:14.2577,ac:"none",how:"🚶 Via dei Tribunali → San Gregorio Armeno",gf:"Sfogliatella GF: Leopoldo (Piazza Cavour 78 lub Via B. Croce 30)",gfq:"Leopoldo Cafebar Senza Glutine, Piazza Cavour 78, Napoli"},
  {from:"12:30",to:"13:45",cat:"Jedzenie",title:"Lunch: pizza",place:"Di Matteo, Via dei Tribunali 94",q:"Pizzeria Di Matteo, Via dei Tribunali 94, Napoli",price:12,lat:40.8517,lng:14.2580,ac:"none",how:"🚶 Pieszo",gf:"Antonio Sorbillo (Via dei Tribunali 38) lub O' Munaciello (Piazza del Gesù)",gfq:"Pizzeria Antonio Sorbillo, Via dei Tribunali 38, Napoli"},
  {from:"14:45",to:"15:20",cat:"Transport",title:"Wyjazd na lotnisko",place:"Lotnisko NAP",q:"Aeroporto Internazionale di Napoli Capodichino",price:12.5,link:LINKS.anm,lat:40.8860,lng:14.2908,ac:"out",acText:"Poza kartą",how:"🚕 Taksówka (20–30 min) LUB 🚌 20–25 min pieszo do Piazza Garibaldi → ALIBUS (5 €)"},
  {from:"17:25",to:"19:45",cat:"Lot",title:"Lot Wizz Air W4 1458 NAP → WAW",place:"Lotnisko NAP",q:"Aeroporto Internazionale di Napoli Capodichino",lat:40.8860,lng:14.2908,ac:"out",acText:"Poza kartą",how:"–",res:"Kupione"}
]}];

const TODO = [
 {id:"ac",t:"Campania Artecard 3 giorni ×2",d:"1–2 dni przed wyjazdem · 41 €/os. · 2 osobne konta e-mail",l:LINKS.artecard},
 {id:"ves",t:"Wezuwiusz – Gran Cono, Nd 13.12, 10:00",d:"Kup 10–11.12 po prognozie · 11,68 € · bez zwrotu",l:LINKS.vesuvio},
 {id:"san",t:"Cappella Sansevero, Pn 14.12, 10:00",d:"12 € · bez zwrotu",l:LINKS.sansevero},
 {id:"cat",t:"Katakumby San Gennaro, Pn 14.12, 15:00",d:"Po MANN! 9 € z Artecard (lub w kasie z QR)",l:LINKS.catacombe},
 {id:"zzg",t:"🌾 Rezerwacja Zero Zero Grano – Sb 12.12 kolacja",d:"Tel. 081 060 6698 (100% bez glutenu, mała sala)",l:"tel:+390810606698"},
 {id:"tr",t:"Sprawdź godziny pociągów na 15.12",d:"13–14.12, nowy rozkład Trenitalia",l:LINKS.trenitalia},
 {id:"eav",t:"Sprawdź Circumvesuvianę na niedzielę",d:"Pociąg 7:30 z Porta Nolana",l:LINKS.eavLive},
 {id:"wx",t:"Sprawdź wiatr na Wezuwiuszu",d:"Sobota wieczór i niedziela rano",l:"https://www.google.com/search?q=meteo+vesuvio"}
];

const ARTECARD = [
 ["Zakup","2 karty Campania 3 giorni (41 €/os.) w aplikacji >artecard lub na stronie. Każda na OSOBNE konto e-mail i telefon. Zapisz numery kart."],
 ["Aktywacja","Nd 13.12 ok. 7:25 przed bramką Porta Nolana: „ATTIVA” → skan QR transportowego. Ważna Nd, Pn, Wt – każdy dzień do północy."],
 ["Muzea","QR muzealny w kasie. DARMOWE są 2 pierwsze miejsca: Pompeje (Nd), MANN (Pn). Dalej zniżki: katakumby (9 €), Paestum."],
 ["Transport","Metro, funikulary, Circumvesuviana, pociągi REGIONALE (nie Intercity). Poza kartą: Alibus, autobus 808, promy."],
 ["Gdy nie działa","Bramka nie czyta → pokaż aplikację obsłudze („non funziona”). Aplikacja nie działa → kasjer może wpisać numer karty."],
 ["Sobota","Karta NIEAKTYWNA – nie skanuj jej nigdzie!"]
];

const FOOD = [
 { id:"dania", icon:"🍝", name:"Dania obiadowe", items:[
  {id:"margherita",n:"Pizza margherita",d:"Neapolitańska klasyka z miękkim, „lamparcim” brzegiem.",w:"Da Michele, Sorbillo, Starita, 50 Kalò",q:"L'Antica Pizzeria da Michele, Napoli"},
  {id:"pizzafritta",n:"Pizza fritta",d:"Smażony pieróg z ricottą, ciccioli i pomidorem.",w:"La Masardona, Di Matteo, Zia Esterina Sorbillo",q:"Antica Friggitoria La Masardona, Piazza Vittoria 5, Napoli"},
  {id:"portafoglio",n:"Pizza a portafoglio",d:"Mała pizza złożona na cztery „jak portfel”, jedzona na ulicy.",w:"Di Matteo, okienka na Via dei Tribunali",q:"Pizzeria Di Matteo, Via dei Tribunali 94, Napoli"},
  {id:"montanara",n:"Pizza montanara",d:"Najpierw smażona, potem dopiekana – chrupiąca z wierzchu, miękka w środku.",w:"Starita a Materdei",q:"Pizzeria Starita, Via Materdei 27, Napoli"},
  {id:"frittatina",n:"Frittatina di pasta",d:"Smażony krążek z makaronu, beszamelu, groszku i szynki.",w:"Di Matteo, friggitorie",q:"Pizzeria Di Matteo, Via dei Tribunali 94, Napoli"},
  {id:"cuoppo",n:"Cuoppo fritto",d:"Rożek z papieru pełen smażonych przysmaków.",w:"Friggitorie w Centro Storico",q:"friggitoria Napoli centro storico"},
  {id:"ragu",n:"Ragù napoletano",d:"Sos z mięsa duszonego wiele godzin.",w:"Tandem (Via Paladino)",q:"Tandem Ragù, Via Giovanni Paladino 51, Napoli"},
  {id:"genovese",n:"Pasta alla genovese",d:"Makaron z wołowiną i cebulą duszoną na słodko.",w:"Osteria della Mattonella, trattorie",q:"Osteria della Mattonella, Napoli"},
  {id:"vongole",n:"Spaghetti alle vongole",d:"Makaron z małżami, czosnkiem i natką.",w:"Mimì alla Ferrovia, Borgo Marinari",q:"Mimì alla Ferrovia, Napoli"},
  {id:"pastapatate",n:"Pasta e patate con provola",d:"Kremowy makaron z ziemniakami i wędzonym serem.",w:"Trattoria da Nennella (Piazza Carità 22)",q:"Trattoria da Nennella, Piazza Carità 22, Napoli"},
  {id:"parmigiana",n:"Parmigiana di melanzane",d:"Zapiekane bakłażany z pomidorami i mozzarellą.",w:"Da Donato, Zero Zero Grano (GF)",q:"Zero Zero Grano, Via Carlo de Cesare 40, Napoli"},
  {id:"mozzarella",n:"Mozzarella di bufala (świeża)",d:"Z mleka bawolicy – w Paestum jesteście w sercu jej produkcji.",w:"Caseifici w okolicy Paestum",q:"caseificio mozzarella di bufala Paestum"},
  {id:"friarielli",n:"Salsiccia e friarielli",d:"Kiełbaska z gorzkawymi pędami brokułu.",w:"Pizzerie, panini",q:"salsiccia e friarielli Napoli"}
 ]},
 { id:"desery", icon:"🧁", name:"Desery", items:[
  {id:"sfogliatella",n:"Sfogliatella riccia",d:"Chrupiąca muszelka z ciasta warstwowego z ricottą.",w:"Pintauro 1785, Attanasio, Sfogliatella Mary; GF: Leopoldo Senza Glutine",q:"Pasticceria Pintauro 1785, Via Toledo 275, Napoli"},
  {id:"frolla",n:"Sfogliatella frolla",d:"Miękka wersja z kruchego ciasta (wynalazek Carraturo, 1837).",w:"Pintauro, Carraturo",q:"Antica Pasticceria Carraturo, Via Casanova 97, Napoli"},
  {id:"baba",n:"Babà al rum",d:"Drożdżowe ciastko nasączone rumem.",w:"Scaturchio, Gambrinus; GF: Leopoldo",q:"Gran Caffè Gambrinus, Napoli"},
  {id:"ministeriale",n:"Ministeriale",d:"Czekoladowy medalion z kremem likierowym.",w:"Scaturchio",q:"Pasticceria Scaturchio, Piazza San Domenico Maggiore 19, Napoli"},
  {id:"struffoli",n:"Struffoli",d:"Świąteczne kuleczki w miodzie – tylko w grudniu!",w:"Każda cukiernia w grudniu",q:"pasticceria struffoli Napoli"},
  {id:"roccoco",n:"Roccocò i mostaccioli",d:"Świąteczne ciastka z migdałami i przyprawami.",w:"Carraturo, Pintauro",q:"Antica Pasticceria Carraturo, Napoli"},
  {id:"fiocco",n:"Fiocco di neve",d:"Bułeczka z kremem z ricotty – kultowa w Sanità.",w:"Pasticceria Poppella",q:"Pasticceria Poppella, Via Arena della Sanità, Napoli"},
  {id:"pastiera",n:"Pastiera",d:"Tarta z ricottą, pszenicą i wodą z kwiatu pomarańczy.",w:"Leopoldo, Pintauro; GF: Leopoldo Senza Glutine",q:"pastiera Napoli pasticceria"},
  {id:"zeppola",n:"Graffa",d:"Neapolitański pączek z ziemniaczanego ciasta.",w:"Chalet Ciro (Mergellina)",q:"Chalet Ciro, Mergellina, Napoli"},
  {id:"delizia",n:"Delizia al limone",d:"Biszkoptowa kopułka z kremem cytrynowym.",w:"Cukiernie",q:"delizia al limone pasticceria Napoli"},
  {id:"caprese",n:"Torta caprese",d:"Ciasto czekoladowo-migdałowe z Capri (bez mąki pszennej – ale pytaj o GF).",w:"Cukiernie",q:"torta caprese Napoli"},
  {id:"cioccolata",n:"Czekolada Gay-Odin",d:"Historyczna manufaktura czekolady.",w:"Gay-Odin",q:"Gay-Odin, Napoli"}
 ]},
 { id:"sklep", icon:"🛒", name:"Produkty ze sklepu", items:[
  {id:"pastagragnano",n:"Pasta di Gragnano IGP",d:"Makaron ciągnięty przez brązowe matryce.",w:"Supermarkety, delikatesy",q:"pasta di Gragnano negozio Napoli"},
  {id:"sanmarzano",n:"Pomidory San Marzano DOP",d:"Podłużne pomidory z puszki.",w:"Supermarkety",q:"supermercato centro storico Napoli"},
  {id:"piennolo",n:"Pomodorino del Piennolo del Vesuvio",d:"Pomidorki z wulkanicznych zboczy.",w:"Delikatesy",q:"pomodorino del piennolo del Vesuvio negozio"},
  {id:"limoncello",n:"Limoncello",d:"Likier z cytryn – limity płynów w bagażu!",w:"Sklepy w Centro Storico",q:"limoncello negozio Napoli"},
  {id:"caffe",n:"Kawa neapolitańska",d:"Mocno palone mieszanki (Kimbo, Passalacqua, Borbone).",w:"Supermarkety",q:"supermercato Napoli"},
  {id:"taralli",n:"Taralli 'nzogna e pepe",d:"Obwarzanki ze smalcem, pieprzem i migdałami.",w:"Taralleria Leopoldo; GF: Leopoldo Senza Glutine",q:"Leopoldo Taralli, Napoli"},
  {id:"colatura",n:"Colatura di alici di Cetara",d:"Sos z sardeli (rzymskie garum).",w:"Delikatesy",q:"colatura di alici di Cetara negozio Napoli"},
  {id:"provolone",n:"Provolone del Monaco DOP",d:"Dojrzewający ser z Półwyspu Sorrentyńskiego.",w:"Delikatesy",q:"salumeria Napoli centro storico"},
  {id:"torrone",n:"Torrone",d:"Świąteczny nugat z orzechami.",w:"Cukiernie, sklepy",q:"torrone Napoli"},
  {id:"babavasetto",n:"Babà w słoiku",d:"Babà w syropie – uwaga na płyny w podręcznym.",w:"Cukiernie, sklepy",q:"babà in barattolo Napoli"}
 ]},
 { id:"napoje", icon:"☕", name:"Napoje", items:[
  {id:"espresso",n:"Espresso al banco",d:"Pite na stojąco przy barze.",w:"Gambrinus, Caffè Mexico",q:"Caffè Mexico, Piazza Garibaldi, Napoli"},
  {id:"sospeso",n:"Caffè sospeso",d:"Zapłać za dwie kawy – jedna „zawieszona” dla potrzebującego.",w:"Gran Caffè Gambrinus",q:"Gran Caffè Gambrinus, Napoli"},
  {id:"nocciola",n:"Caffè alla nocciola",d:"Espresso z kremem orzechowym.",w:"Bary w Centro Storico",q:"caffè nocciola Napoli bar"},
  {id:"cioccolatacalda",n:"Cioccolata calda",d:"Gęsta gorąca czekolada.",w:"Gambrinus, Gay-Odin",q:"Gran Caffè Gambrinus, Napoli"},
  {id:"limoncellobar",n:"Limoncello (na zimno)",d:"Podawany jako digestivo.",w:"Każda trattoria",q:"limoncello Napoli"},
  {id:"lacryma",n:"Lacryma Christi del Vesuvio",d:"Wino ze zboczy Wezuwiusza.",w:"Restauracje, enoteki",q:"enoteca Napoli centro"},
  {id:"falanghina",n:"Falanghina",d:"Świeże białe wino z Kampanii.",w:"Restauracje",q:"enoteca Napoli"},
  {id:"aglianico",n:"Aglianico / Taurasi",d:"Mocne czerwone z Irpinii.",w:"Trattorie",q:"enoteca Napoli"},
  {id:"fiano",n:"Fiano di Avellino / Greco di Tufo",d:"Najlepsze białe DOCG regionu.",w:"Enoteki",q:"enoteca Napoli"},
  {id:"nocillo",n:"Nocillo / finocchietto",d:"Domowe likiery: orzechowy i koprowy.",w:"Trattorie",q:"trattoria Napoli"},
  {id:"acquaelimone",n:"Acqua e limone (con bicarbonato)",d:"Uliczny napój ze świeżej cytryny z sodą.",w:"Kioski na Lungomare",q:"chiosco acqua e limone Napoli"}
 ]}
];
