// Bez glutenu + kultowe miejsca. Weryfikacja źródeł: 07.12.2026.
// lvl: "100" = lokal w 100% bez glutenu; "ded" = osobny piec / kuchnia / laboratorium GF; "opt" = opcje GF – z ostrożnością
// area: centrum | toledo | lungomare | vomero | chiaia | pompeje | paestum | salerno

const GF_INTRO = [
 "Źródła: Find Me Gluten Free (oceny bezpieczeństwa od celiaków), GlutenZero.it (recenzje „glutenscienza”), Celiaquita, Napolike, Gambero Rosso, Campania Senza Glutine, mangiaresenzaglutine.it, wątek celiaczki z Neapolu na r/napoli (Reddit), TripAdvisor, oficjalne strony lokali. Stan na 07.12.2026.",
 "Grupy na Facebooku są zamknięte – nie da się ich przeszukać automatycznie. Opinie lokalnej społeczności celiaków reprezentuje tu m.in. wątek na Reddicie (r/napoli) i serwisy prowadzone przez celiaków (GlutenZero, Campania Senza Glutine).",
 "Zawsze mówcie: „Sono celiaca” (jestem celiaczką). Naklejka „AIC – Alimentazione Fuori Casa” oznacza lokal przeszkolony przez Włoskie Stowarzyszenie Celiakii – ale status AIC trzeba co roku odnawiać, więc pytajcie też o osobny piec i frytownicę."
];

const GF = [
 // ===== 100% bez glutenu =====
 {id:"zzg",lvl:"100",area:"toledo",n:"Zero Zero Grano",t:"Restauracja",a:"Via Carlo de Cesare 40 (przy Quartieri Spagnoli / Piazza Plebiscito)",q:"Zero Zero Grano, Via Carlo de Cesare 40, Napoli",lat:40.837536,lng:14.246931,
  d:"Najczęściej polecana restauracja dla celiaków w Neapolu: od 2016 r. cała kuchnia bez glutenu i laktozy – do lokalu nie wchodzi mąka pszenna, żytnia ani jęczmienna. Domowy chleb, makaron, desery; kuchnia neapolitańska: parmigiana, fritto (arancini, crocchè), makarony z owocami morza. Mała sala – rezerwacja konieczna.",
  h:"Pn zamknięte; Wt–Sb ok. 12:30/13:00–15:00/16:00 i 19:30/20:00–22:30/23:00; Nd obiad i krótka kolacja (godziny różnią się w źródłach – zadzwoń)",tel:"081 060 6698",when:"Sb kolacja",src:"Find Me Gluten Free (dedykowany GF); Nutrixe (weryfikacja 07.2026); Celiaquita (07.2026); Napolike"},
 {id:"leo",lvl:"100",area:"centrum",n:"Leopoldo Cafebar – Senza Glutine",t:"Cukiernia / bar / rosticceria",a:"Piazza Cavour 78/79 (róg Via Costantinopoli) – 2 min od MANN",q:"Leopoldo Cafebar Senza Glutine, Piazza Cavour 78, Napoli",lat:40.853207,lng:14.251673,
  d:"Kultowe miejsce dla celiaków – nr 1 wśród bezglutenowych cukierni Neapolu na Find Me Gluten Free (142 oceny bezpieczeństwa). Cały lokal bez glutenu, osobne laboratorium na piętrze. Sfogliatella riccia i frolla, babà, pastiera, zeppole, graffa, a do tego pizzette, crocchè, panini, taralli, chleb. Idealne na śniadanie, lunch po MANN i prowiant na wycieczki.",
  h:"Pn–Czw 6:30–21:30, Pt–Nd 6:30–22:30 (wg strony Leopoldo)",tel:"081 010 8582",when:"Sb śniadanie, Pn lunch, prowiant na Nd i Wt",src:"Find Me Gluten Free (nr 1 bakery); mangiaresenzaglutine.it; Reddit r/napoli („Leopoldo wygrywa na każdym polu”); leopoldoinfante.it",
  warn:"Obsługa i tempo bywają oceniane różnie – jakość produktów chwalona."},
 {id:"infante",lvl:"100",area:"vomero",n:"Casa Infante Zero Glutine",t:"Cukiernia / piekarnia / lody",a:"Largo Antignano 20, Vomero",q:"Casa Infante Zero Glutine, Largo Antignano 20, Napoli",lat:40.847622,lng:14.228005,
  d:"Bezglutenowy punkt historycznej cukierni Casa Infante – dedykowane laboratorium: słodkie i słone wypieki, mała pizza, ciasta, a także lody bez glutenu.",
  h:"Sprawdź w Google Maps",tel:"081 1953 4637",when:"Sb – przed Sant'Elmo (ok. 15 min pieszo od Piazza Fuga)",src:"Find Me Gluten Free (dedykowany GF); Salghero Traveler"},
 {id:"siani",lvl:"100",area:"vomero",n:"Siani Senza Glutine",t:"Cukiernia / piekarnia",a:"Via Domenico Fontana 47/A, Vomero-Arenella",q:"Siani Senza Glutine, Via Domenico Fontana 47, Napoli",lat:40.856007,lng:14.229348,
  d:"Cukiernia i piekarnia nastawiona na produkty bez glutenu – słodkości i pieczywo.",
  h:"Wt–Sb 7:30–14:00 i 16:30–19:00; Nd 7:30–14:00; Pn zamknięte (wg Bing)",tel:"081 558 5332",when:"Poza trasą – tylko jeśli będziecie na Vomero",src:"Salghero Traveler; sianisenzaglutine.it",
  warn:"Status „100% GF” wg przewodników – potwierdź na miejscu. Daleko od centrum."},
 {id:"arienzo",lvl:"100",area:"salerno",n:"Arienzo Senza Glutine (Salerno)",t:"Cukiernia / piekarnia / rosticceria",a:"Via Andrea Guglielmini 7, Salerno (boczna uliczka – NIE duża cukiernia Arienzo na głównej ulicy)",q:"Arienzo Senza Glutine, Via Andrea Guglielmini 7, Salerno",lat:40.679443,lng:14.775834,
  d:"Cała cukiernia bez glutenu założona przez ojca i córkę-celiaczkę. Celiacy piszą o „najlepszych pączkach GF w życiu”, świetnych słonych wypiekach (np. ze szpinakiem i ricottą) i bardzo niskich cenach. Także pieczywo i makaron GF na wynos.",
  h:"Wt–Sb 8:30–13:30 i 17:00–20:00; Nd 8:00–13:30; ŚRODA zamknięte",tel:"089 797729",when:"Wt w Salerno – od 17:00",src:"Find Me Gluten Free (dedykowany GF, recenzje celiaków 2026); arienzosenzaglutine.it"},
 {id:"gaiangos",lvl:"100",area:"vomero",n:"Gaiangos Senza Glutine",t:"Cukiernia / piekarnia",a:"Via Risorgimento 70, Arenella",q:"Gaiangos Senza Glutine, Via Risorgimento 70, Napoli",lat:40.8590,lng:14.2290,
  d:"Cukiernia i piekarnia z nazwą „Senza Glutine” – torty, ciasta, wypieki.",
  h:"Sprawdź w Google Maps",tel:"081 241 2191",when:"Poza trasą",src:"Salghero Traveler",
  warn:"Mało niezależnych opinii, daleko od centrum. Współrzędne przybliżone."},

 // ===== Osobny piec / kuchnia GF =====
 {id:"antonio",lvl:"ded",area:"centrum",n:"Pizzeria Antonio Sorbillo",t:"Pizzeria (od 1935)",a:"Via dei Tribunali 38 (3 min od noclegu)",q:"Pizzeria Antonio Sorbillo, Via dei Tribunali 38, Napoli",lat:40.8506,lng:14.2551,
  d:"Każda pizza z menu może być bez glutenu (i bez laktozy). Celiacy na Find Me Gluten Free zgłaszają osobny piec GF i przeszkoloną obsługę. Prawdziwa pizza neapolitańska w sercu Via dei Tribunali.",
  h:"Codziennie od ok. 11:30",tel:"081 033 1009",when:"Pt wieczór, Sb obiad, Nd kolacja, Śr lunch",src:"Find Me Gluten Free (18 ocen bezpieczeństwa, 6× osobny piec GF)",
  warn:"Na tej ulicy jest kilka różnych „Sorbillo”. Celiacy ostrzegają – dla żony Antonio Sorbillo pod nr 38."},
 {id:"vitagliano",lvl:"ded",area:"lungomare",n:"10 Diego Vitagliano – Santa Lucia",t:"Pizzeria (top światowy)",a:"Via Santa Lucia 78 (5 min od Castel dell'Ovo)",q:"10 Diego Vitagliano Pizzeria Santa Lucia, Via Santa Lucia 78, Napoli",lat:40.832314,lng:14.248774,
  d:"Jeden z najlepszych pizzaiolo świata (1. miejsce 50 Top Pizza World 2023) z oszklonym boxem z osobnym piecem i miejscem pracy tylko dla GF – pełne menu bez glutenu w każdym lokalu. Celiacy zgłaszają osobną frytownicę (10×), osobny piec (8×) i osobną kuchnię. Idealne miejsce, żebyście oboje zjedli topową pizzę.",
  h:"Codziennie 12:00–15:15 i 19:00–24:00; bez rezerwacji (kolejka)",tel:"081 1822 0660",when:"Pn kolacja",src:"diegovitagliano.it; Gambero Rosso (pizze senza glutine); Find Me Gluten Free (18 ocen bezpieczeństwa)",
  warn:"Jedna celiaczka (FMGF, 2026) usłyszała od obsługi, że mąka GF „nie jest dla celiaków” – inni chwalą. Powiedzcie wyraźnie „celiaca” i poproście o pizzę z boxu GF."},
 {id:"veraci",lvl:"ded",area:"toledo",n:"Pizzaioli Veraci Toledo",t:"Pizzeria",a:"Vico Tre Re a Toledo 1 (róg Via Toledo)",q:"Pizzaioli Veraci, Vico Tre Re a Toledo 1, Napoli",lat:40.84037,lng:14.248488,
  d:"Pizzeria deklaruje osobny piec i osobny blat dla GF. Lokalna celiaczka na Reddicie: „pracują BARDZO dobrze i są super poważni”, zawsze mają piwo GF. W menu GF: pizza, pizza fritta, calzone, fritti, makarony.",
  h:"Codziennie 12:00–16:00 i 18:00–23:30",tel:"081 020 9641",when:"Sb wieczór (blisko muralu Maradony) lub Pn wieczór",src:"pizzaioliveraci.it; Reddit r/napoli; Find Me Gluten Free; GlutenZero"},
 {id:"mascagni",lvl:"ded",area:"vomero",n:"Ristopizzeria Mascagni (Vomero)",t:"Pizzeria i trattoria (od 1970)",a:"Via Pietro Mascagni 42, Vomero",q:"Ristopizzeria Mascagni, Via Pietro Mascagni 42, Napoli",lat:40.844833,lng:14.220937,
  d:"Lokalna celiaczka na Reddicie nazywa ją „absolutnym GOAT-em” (AIC). Osobny piec opalany drewnem tylko dla GF, czynny w każdej porze; ciasto bez glutenu, laktozy i pszenicy deglutenowanej. Cała karta także GF: fritti (crocchè, arancini, frittatine), makarony, pastiera, piwa GF.",
  h:"12:00–15:30 i 19:30–23:00 (Pt–Sb do 24:00); ŚRODA zamknięte",tel:"081 560 2900",when:"Sb – kolacja na Vomero zamiast powrotu do centrum (opcja)",src:"pizzeriamascagni.it; Reddit r/napoli; Campania Senza Glutine; GlutenZero"},
 {id:"mamaeat",lvl:"ded",area:"chiaia",n:"Mama Eat",t:"Restauracja / pizzeria",a:"Via Alessandro Manzoni 6/A (Posillipo/Vomero)",q:"Mama Eat Napoli, Via Alessandro Manzoni 6, Napoli",lat:40.836693,lng:14.213188,
  d:"„Dwie kuchnie, dwa piece, dwóch szefów kuchni” – całe menu (od przystawek po desery i piwo) w wersji bez glutenu i laktozy. GlutenZero: „pod względem glutenscienza Mama Eat jest nie do pobicia”. Słynne crocchè maxi, rotoloni, domowy chleb.",
  h:"Codziennie 11:00–24:00",tel:"081 714 8696",when:"Poza trasą (taksówka) – gdy chcecie zjeść wszystko bez stresu",src:"Tripadvisor (4,6, nr 1 GF w Neapolu); GlutenZero; Angoli Senza Glutine; Napolike",
  warn:"Drogo i daleko od metra."},
 {id:"cascella",lvl:"ded",area:"chiaia",n:"Pizza 3.0 Ciro Cascella",t:"Pizzeria (Michelin Guide)",a:"Via San Pasquale 68 (Chiaia, wejście GF od Via Carducci)",q:"Pizza 3.0 Ciro Cascella, Via San Pasquale 68, Napoli",lat:40.83591,lng:14.236302,
  d:"Wyróżniana w przewodniku Michelin pizzeria z osobną przestrzenią GF, osobnym piecem i urządzeniami. Fritti GF (arancino, crocchè, frittatine – produkty mrożone) i pizze GF z dopłatą ok. 2 €.",
  h:"Codziennie 12:30–15:30 i 19:30–24:00 (w sobotę bez rezerwacji)",tel:"081 497 6322",when:"Opcja na wieczór w Chiaia",src:"Gambero Rosso; Atly (dedicated kitchen space + oven); cirocascella.it"},
 {id:"marem",lvl:"ded",area:"lungomare",n:"Gino Sorbillo Lievito Madre al Mare",t:"Pizzeria",a:"Via Partenope 1 (nabrzeże)",q:"Gino Sorbillo Lievito Madre al Mare, Via Partenope 1, Napoli",lat:40.8316,lng:14.241766,
  d:"Nadmorski lokal Gino Sorbillo – celiacy zgłaszają dwa osobne piece, oznaczone talerze i nawet calzone GF. Wielkie pizze, widok na zatokę.",
  h:"Codziennie 12:00–24:00",tel:"081 1933 1280",when:"Pn kolacja (alternatywa)",src:"Find Me Gluten Free; Celiaquita (06.2026); GlutenZero",
  warn:"Poza pizzą wybór GF jest mały."},
 {id:"bellillo",lvl:"ded",area:"toledo",n:"Bellillo – A Taste of Napoli",t:"Pizzeria / restauracja (AIC)",a:"Via Agostino Depretis 114/124 (przy Piazza Municipio)",q:"Bellillo A Taste of Napoli, Via Agostino Depretis 124, Napoli",lat:40.840508,lng:14.253759,
  d:"Wpisana do AIC, osobne menu GF: pizza, makaron, arancini, tiramisù, piwo. Celiacy zgłaszają osobny piec i frytownicę GF.",
  h:"Codziennie 12:00–24:00",tel:"081 1889 3799",when:"Nd kolacja lub Śr lunch",src:"GlutenZero (08.2025, AIC); Find Me Gluten Free",
  warn:"Pizza GF wyraźnie droższa (ok. 11,50 € vs 6,90 €)."},
 {id:"munaciello",lvl:"ded",area:"centrum",n:"O' Munaciello",t:"Trattoria / pizzeria",a:"Piazza del Gesù Nuovo 26 (Spaccanapoli)",q:"O' Munaciello, Piazza del Gesù Nuovo 26, Napoli",lat:40.8467,lng:14.2515,
  d:"W samym centrum, obok Gesù Nuovo. Lokalna celiaczka (Reddit): „bardzo dobre ciasto i drugi piec”. Pizza GF z własnego ciasta.",
  h:"Codziennie 11:00–15:00 i 19:00–24:00",tel:"081 552 1144",when:"Sb obiad (5 min od Santa Chiara) lub Śr lunch",src:"Reddit r/napoli; mangiaresenzaglutine.it (forno dedicato); Campania Senza Glutine",
  warn:"Brak smażonych rzeczy GF (poza frytkami). Opinie o obsłudze mieszane."},

 // ===== Opcje GF – z ostrożnością =====
 {id:"vesi",lvl:"opt",area:"centrum",n:"Vesi",t:"Pizzeria (AIC)",a:"Piazzetta Miraglia 38 (przy Via dei Tribunali)",q:"Pizzeria Vesi senza glutine, Piazzetta Miraglia, Napoli",lat:40.8503,lng:14.2519,
  d:"Historycznie pierwsza pizzeria dla celiaków w centrum, wpisana do AIC; pizza i fritto GF.",
  h:"Codziennie, do późna",tel:"081 299995",when:"Awaryjnie w centrum",src:"GlutenZero (02.2026, AIC); Luciano Pignataro (2017); Reddit r/napoli (2024)",
  warn:"Sprzeczne informacje: dawniej osobny lokal z piecem GF, a lokalna celiaczka pisze dziś o JEDNYM piecu (pizza na folii). Dopłata 3 € za GF. Lepiej Antonio Sorbillo."},
 {id:"leocroce",lvl:"opt",area:"centrum",n:"Leopoldo Cafebar – Spaccanapoli",t:"Bar / cukiernia",a:"Via Benedetto Croce 30/31 (Spaccanapoli)",q:"Leopoldo Cafebar, Via Benedetto Croce 30, Napoli",lat:40.8476,lng:14.2540,
  d:"Bar Leopoldo w samym centrum – sprzedaje także zapakowane wypieki GF z laboratorium Leopoldo („świetne i tanie jak na GF”).",
  h:"Pn–Czw 7:30–21:00, Pt–Sb 7:30–24:00, Nd 7:30–23:00",tel:"081 010 8027",when:"Szybka sfogliatella GF w centrum",src:"Find Me Gluten Free (7 ocen bezpieczeństwa); leopoldoinfante.it",
  warn:"Lokal mieszany – bierzcie tylko zapakowane produkty GF."},
 {id:"rossopomodoro",lvl:"opt",area:"toledo",n:"Rossopomodoro – Piazza Trieste e Trento",t:"Pizzeria (sieć)",a:"Piazza Trieste e Trento 8 (przy Gambrinus)",q:"Rossopomodoro, Piazza Trieste e Trento 8, Napoli",lat:40.8375,lng:14.2495,
  d:"Neapolitańska sieć z pizzą GF określaną jako certyfikowana przez AIC. Wygodnie przy Galleria Umberto / Plebiscito.",
  h:"Codziennie",when:"Pn wieczór przy Plebiscito",src:"Napolike (08.2026)",
  warn:"Zapytaj o osobny piec – sieć, mniej opinii celiaków. Współrzędne przybliżone."},
 {id:"grom",lvl:"opt",area:"toledo",n:"GROM – gelato",t:"Lodziarnia",a:"Via Toledo 206",q:"GROM gelato, Via Toledo 206, Napoli",lat:40.8395,lng:14.2490,
  d:"Wszystkie lody bez glutenu, są też wafelki GF.",h:"Codziennie",when:"Sb lub Pn na Via Toledo",src:"Find Me Gluten Free"},
 {id:"gelatosita",lvl:"opt",area:"vomero",n:"Gelatosità",t:"Lodziarnia",a:"Via Mario Fiore 2, Vomero",q:"Gelatosità, Via Mario Fiore 2, Napoli",lat:40.8530,lng:14.2280,
  d:"Lodziarnia deklarująca, że wszystkie smaki są z naturalnie bezglutenowych składników i z kontrolą zanieczyszczeń.",h:"Sprawdź w Google Maps",tel:"081 1957 4347",when:"Poza trasą",src:"Salghero Traveler",warn:"Współrzędne przybliżone."},
 {id:"suisse",lvl:"opt",area:"pompeje",n:"Ristorante Suisse (Pompeje)",t:"Restauracja przy wykopaliskach",a:"Piazza Esedra 10/13, Pompei – przy wejściu dla Artecard",q:"Ristorante Suisse, Piazza Esedra 10, Pompei",lat:40.7483,lng:14.4862,
  d:"Najwygodniejsza opcja na lunch przed Pompejami. Menu GF: pizza, makaron, lasagne, desery. Celiacy: „pyszne, bezpieczne i wygodne”.",h:"Codziennie",when:"Nd lunch",src:"Find Me Gluten Free"},
 {id:"varnelli",lvl:"opt",area:"pompeje",n:"Varnelli Pizzeria Bistrot (Pompeje)",t:"Pizzeria / restauracja",a:"Via Plinio 15, Pompei – przy przystanku autobusu z Wezuwiusza",q:"Varnelli Pizzeria Bistrot Ristorante, Via Plinio 15, Pompei",lat:40.7478,lng:14.4885,
  d:"Celiacy: „prawie wszystkie pizze i makarony mogą być GF i bezpieczne dla celiaka”.",h:"Codziennie",when:"Nd lunch (wysiadacie z 808 na Via Plinio!)",src:"Find Me Gluten Free (6 ocen bezpieczeństwa)",warn:"Współrzędne przybliżone."},
 {id:"ventuno",lvl:"opt",area:"pompeje",n:"Ventuno grammi – anima in cucina (Pompeje)",t:"Restauracja",a:"Via Plinio 12, Pompei",q:"Ventuno grammi anima in cucina, Via Plinio 12, Pompei",lat:40.7480,lng:14.4880,
  d:"„Niesamowita pizza GF, najlepsza jaką jadłam” – recenzja celiaczki. Pizza, makaron, tiramisù GF.",h:"Sprawdź w Google Maps",when:"Nd lunch (alternatywa)",src:"Find Me Gluten Free (5 ocen bezpieczeństwa)",warn:"Współrzędne przybliżone."},
 {id:"alleria",lvl:"ded",area:"pompeje",n:"Alleria Pizzeria Newpolitana (Pompeje)",t:"Pizzeria",a:"Via Sacra 23–27, Pompei (centrum miasta)",q:"Alleria Pizzeria Newpolitana, Via Sacra 25, Pompei",lat:40.7487,lng:14.4985,
  d:"Najwyżej oceniana pizza GF w Pompejach, z wydzieloną przestrzenią do przygotowania GF.",h:"Od 12:00",when:"Nd – ok. 15 min pieszo od Piazza Esedra",src:"Find Me Gluten Free (24 oceny bezpieczeństwa)"},
 {id:"peppino",lvl:"opt",area:"pompeje",n:"Osteria da Peppino (Pompeje)",t:"Osteria (AIC)",a:"Via Duca d'Aosta 39, Pompei",q:"La Dispensa dell'Oste Osteria da Peppino, Via Duca d'Aosta 39, Pompei",lat:40.74792,lng:14.502045,
  d:"Wpisana do AIC; prawie całe menu, z domowym makaronem i chlebem, dostępne bez glutenu.",h:"12:00–15:30 i 18:00–23:30",tel:"081 850 4821",when:"Alternatywa w Pompejach",src:"GlutenZero (AIC, 8/10)"},
 {id:"oasi",lvl:"opt",area:"paestum",n:"Oasi Ristorante Pizzeria (Paestum)",t:"Pizzeria / restauracja",a:"Via Magna Graecia 816, Paestum",q:"Oasi Ristorante Pizzeria, Via Magna Graecia 816, Paestum",lat:40.4235,lng:15.0055,
  d:"Opcje GF: pizza, makaron, desery, piwo. Najlepsza dostępna opcja przy świątyniach.",h:"Zimą godziny skrócone – sprawdź",when:"Wt lunch – z ostrożnością",src:"Find Me Gluten Free (2 oceny)",warn:"Mało opinii – najpewniej prowiant z Leopoldo."},
 {id:"salerno",lvl:"opt",area:"salerno",n:"Salerno Centro Pizzeria Gourmet",t:"Pizzeria",a:"Via Roma 212/214, Salerno",q:"Salerno Centro Pizzeria Gourmet, Via Roma 212, Salerno",lat:40.6788,lng:14.7575,
  d:"Pizza i fritto bez glutenu, personel zna procedury przeciw zanieczyszczeniu krzyżowemu. Blisko trasy Luci d'Artista.",h:"Wieczorem – zadzwoń",tel:"339 629 6555",when:"Wt kolacja",src:"Celiaquita; celiachiaitalia.com",warn:"Mniej niezależnych opinii – zadzwońcie wcześniej."}
];

const GF_AVOID = [
 ["Sfogliate e Sfogliatelle (San Gregorio Armeno 24)","Bywa błędnie podawana jako „bezglutenowa” – wg składu na stronie lokalu wszystko z mąki pszennej."],
 ["Concettina ai Tre Santi (Sanità)","Jeden wspólny piec; recenzja celiaka z 2025 r.: „nie robią już bez glutenu”."],
 ["Starita a Materdei","Celiak opisał (TripAdvisor), że „drugi piec GF” był używany głównie do pizz na wynos z glutenem."],
 ["50 Kalò (Ciro Salvo)","Kultowa pizza dla Ciebie, ale celiacy w recenzjach skarżyli się na brak oferty GF – nie planujcie tam posiłku dla żony."],
 ["Gino Sorbillo, Via dei Tribunali 32","Inny lokal niż Antonio Sorbillo pod nr 38 – celiacy ostrzegają przed myleniem."],
 ["Klasyczne cukiernie i friggitorie","Sfogliatelle, babà, cuoppo, pizza fritta – wszystko z mąki pszennej, wspólny olej. Słodkości tylko w Leopoldo Senza Glutine / Casa Infante / Arienzo."]
];

const GF_TIPS = [
 "Zwroty: „Sono celiaca” – jestem celiaczką; „Senza glutine, per favore”; „Forno separato?” – osobny piec?; „Friggitrice separata?” – osobna frytkownica?; „Contaminazione” – zanieczyszczenie.",
 "Naturalnie bezpieczne zwykle są: mozzarella di bufala, grillowana ryba/mięso, caprese, warzywa – ale pytajcie o mąkę w sosie i wspólny olej.",
 "Fritto (arancini, crocchè, frytki) tylko z osobnej frytkownicy.",
 "Apteki (farmacia) i supermarkety mają działy „senza glutine”.",
 "Aplikacje: AIC Mobile (oficjalna lista AIC) i Find Me Gluten Free."
];

// ===== TOP 20 restauracji wg liczby opinii Google =====
// Ranking: liczba opinii malejąco. Snapshot 08.12.2026.
// exact: true = dokładna liczba z eksportu Google Places; false = wartość zaokrąglona z publicznego rankingu opartego na Google Maps.
// gf: "ded" = osobny piec / kuchnia GF; "avoid" = aplikacja nie potwierdza bezpiecznej opcji dla celiaka; "unknown" = brak statusu w obecnej bazie aplikacji.
const GOOGLE_TOP20 = [
 {rank:1,id:"gt-michele",n:"L'Antica Pizzeria da Michele",rating:4.3,reviews:53800,exact:false,a:"Via Cesare Sersale 1",q:"L'Antica Pizzeria da Michele, Via Cesare Sersale 1, Napoli",lat:40.849735,lng:14.263349,gf:"avoid",gfText:"Tylko dla Ciebie – brak bezpiecznej opcji GF potwierdzonej w aplikacji."},
 {rank:2,id:"gt-gino",n:"Gino e Toto Sorbillo",rating:4.5,reviews:30400,exact:false,a:"Via dei Tribunali 32",q:"Gino e Toto Sorbillo, Via dei Tribunali 32, Napoli",lat:40.85037,lng:14.25527,gf:"avoid",gfText:"Nie dla celiaka wg aplikacji – nie mylić z Antonio Sorbillo pod nr 38."},
 {rank:3,id:"gt-nennella",n:"Trattoria da Nennella",rating:4.3,reviews:23800,exact:false,a:"Piazza Carità 22",q:"Trattoria da Nennella, Piazza Carità 22, Napoli",lat:40.844643,lng:14.249792,gf:"avoid",gfText:"Tylko dla Ciebie – brak bezpiecznej opcji GF potwierdzonej w aplikacji."},
 {rank:4,id:"gt-kalo",n:"50 Kalò",rating:4.5,reviews:18300,exact:false,a:"Piazza Sannazaro 201/C",q:"50 Kalò, Piazza Sannazaro 201, Napoli",lat:40.82836,lng:14.220152,gf:"avoid",gfText:"Nie dla celiaka wg aplikacji – brak pewnej oferty GF."},
 {rank:5,id:"gt-hachi",n:"Hachi Ristorante Giapponese",rating:4.9,reviews:18000,exact:false,a:"Via Luca Giordano 33",q:"Hachi Ristorante Giapponese, Via Luca Giordano 33, Napoli",gf:"unknown",gfText:"Brak potwierdzonego statusu bezglutenowości w aplikacji."},
 {rank:6,id:"gt-marenaro",n:"'A Figlia d'o Marenaro",rating:4.5,reviews:15400,exact:false,a:"Via Foria 180/182",q:"'A Figlia d'o Marenaro, Via Foria 180, Napoli",lat:40.859337,lng:14.262172,gf:"unknown",gfText:"Brak potwierdzonego statusu bezglutenowości w aplikacji."},
 {rank:7,id:"gt-starita",n:"Pizzeria Starita",rating:4.6,reviews:14311,exact:true,a:"Via Materdei 27/28",q:"Pizzeria Starita, Via Materdei 27, Napoli",lat:40.8559311,lng:14.2464158,gf:"avoid",gfText:"Nie dla celiaka wg aplikacji – ostrzeżenie dotyczące używania pieca GF."},
 {rank:8,id:"gt-marem",n:"Gino Sorbillo Lievito Madre al Mare",rating:3.8,reviews:14226,exact:true,a:"Via Partenope 1A",q:"Gino Sorbillo Lievito Madre al Mare, Via Partenope 1A, Napoli",lat:40.8317152,lng:14.2417292,gf:"ded",gfText:"Osobne piece; pizza GF – status z bazy bezglutenowej aplikacji."},
 {rank:9,id:"gt-dimatteo",n:"Antica Pizzeria Di Matteo",rating:4.2,reviews:14000,exact:false,a:"Via dei Tribunali 94",q:"Antica Pizzeria Di Matteo, Via dei Tribunali 94, Napoli",lat:40.8517,lng:14.2580,gf:"avoid",gfText:"Tylko dla Ciebie – brak bezpiecznej opcji GF potwierdzonej w aplikacji."},
 {rank:10,id:"gt-antonioantonio",n:"Antonio & Antonio",rating:4.1,reviews:12029,exact:true,a:"Via Partenope 26",q:"Antonio & Antonio, Via Partenope 26, Napoli",lat:40.8301233,lng:14.2454025,gf:"unknown",gfText:"Brak potwierdzonego statusu bezglutenowości w aplikacji."},
 {rank:11,id:"gt-pellone",n:"Pizzeria Pellone",rating:4.4,reviews:11700,exact:false,a:"Via Nazionale 93",q:"Pizzeria Pellone, Via Nazionale 93, Napoli",gf:"unknown",gfText:"Brak potwierdzonego statusu bezglutenowości w aplikacji."},
 {rank:12,id:"gt-concettina",n:"Concettina ai Tre Santi",rating:3.9,reviews:11500,exact:false,a:"Via Arena della Sanità 7/bis",q:"Pizzeria Concettina ai Tre Santi, Via Arena della Sanità 7, Napoli",lat:40.857433,lng:14.252263,gf:"avoid",gfText:"Nie dla celiaka wg aplikacji – jeden wspólny piec / brak aktualnie potwierdzonej oferty GF."},
 {rank:13,id:"gt-lazzara",n:"La Lazzara Trattoria e Pizzeria",rating:4.7,reviews:8500,exact:false,a:"Piazza Francese 9",q:"La Lazzara Trattoria e Pizzeria, Piazza Francese 9, Napoli",gf:"unknown",gfText:"Brak potwierdzonego statusu bezglutenowości w aplikacji."},
 {rank:14,id:"gt-purgatorio",n:"Pizzeria e Trattoria del Purgatorio",rating:4.6,reviews:7848,exact:true,a:"Via dei Tribunali 351/352",q:"Pizzeria e Trattoria del Purgatorio, Via dei Tribunali 351, Napoli",lat:40.8504571,lng:14.2560098,gf:"unknown",gfText:"Brak potwierdzonego statusu bezglutenowości w aplikacji."},
 {rank:15,id:"gt-brandi",n:"Pizzeria Brandi",rating:4.2,reviews:7200,exact:false,a:"Salita Sant’Anna di Palazzo 1/2",q:"Pizzeria Brandi, Salita Sant'Anna di Palazzo 1, Napoli",gf:"unknown",gfText:"Brak potwierdzonego statusu bezglutenowości w aplikacji."},
 {rank:16,id:"gt-antonio",n:"Pizzeria Antonio Sorbillo",rating:4.8,reviews:7199,exact:true,a:"Via dei Tribunali 38",q:"Pizzeria Antonio Sorbillo, Via dei Tribunali 38, Napoli",lat:40.8504865,lng:14.2556153,gf:"ded",gfText:"Osobny piec / procedura GF – status z bazy bezglutenowej aplikacji."},
 {rank:17,id:"gt-bettola",n:"Signora Bettola – Napoli (Chiaia)",rating:4.6,reviews:7072,exact:true,a:"Vico Satriano 3B",q:"Signora Bettola Chiaia, Vico Satriano 3B, Napoli",lat:40.833462,lng:14.240465,gf:"unknown",gfText:"Brak potwierdzonego statusu bezglutenowości w aplikacji."},
 {rank:18,id:"gt-tandem",n:"Tandem Ragù – Via Paladino",rating:4.4,reviews:7000,exact:false,a:"Via Giovanni Paladino 51",q:"Tandem Ragù, Via Giovanni Paladino 51, Napoli",lat:40.8475,lng:14.2563,gf:"avoid",gfText:"Tylko dla Ciebie – brak bezpiecznej opcji GF potwierdzonej w aplikacji."},
 {rank:19,id:"gt-vitabagnoli",n:"10 Diego Vitagliano Pizzeria – Bagnoli",rating:4.4,reviews:6546,exact:true,a:"Via Nuova Agnano 1",q:"10 Diego Vitagliano Pizzeria Bagnoli, Via Nuova Agnano 1, Napoli",lat:40.8170977,lng:14.1756869,gf:"ded",gfText:"Sieć ma w aplikacji pełne menu GF; potwierdź na miejscu wydzielony box/piec w lokalu Bagnoli."},
 {rank:20,id:"gt-porzio",n:"Pizzeria Porzio",rating:4.5,reviews:6300,exact:false,a:"Via Cornelia dei Gracchi 27",q:"Pizzeria Porzio, Via Cornelia dei Gracchi 27, Napoli",gf:"unknown",gfText:"Brak potwierdzonego statusu bezglutenowości w aplikacji."}
];

// ===== Kultowe miejsca z jedzeniem (dla Ciebie) =====
// gfok: true = żona też zje bezpiecznie na miejscu; false = tylko dla Ciebie
const HITS = [
 {id:"michele",cat:"Pizza",n:"L'Antica Pizzeria da Michele",since:"XIX w.",a:"Via Cesare Sersale 1 (przy Corso Umberto, 10 min od noclegu)",q:"L'Antica Pizzeria da Michele, Via Cesare Sersale 1, Napoli",lat:40.849735,lng:14.263349,
  why:"Najsłynniejsza pizzeria świata: w karcie praktycznie tylko margherita i marinara. Stała się legendą po książce i filmie „Jedz, módl się, kochaj”. TasteAtlas: „najbardziej ikoniczna” pizza napoletana, margherita i marinara na świecie.",score:"TasteAtlas 4,4 · ok. 25 tys. ocen",tip:"Kolejka (często ponad godzinę) – weź numerek przy wejściu. Najszybciej rano ok. 10:30–11:00.",gfok:false,h:"Codziennie 10:30–23:00"},
 {id:"gino",cat:"Pizza",n:"Gino e Toto Sorbillo",since:"1935",a:"Via dei Tribunali 32",q:"Gino e Toto Sorbillo, Via dei Tribunali 32, Napoli",lat:40.85037,lng:14.25527,
  why:"Najbardziej rozpoznawalny pizzaiolo Neapolu; wysoko w rankingu 50 Top Pizza Italia. Ogromne pizze, kolejka na ulicy. Kombinacja idealna: Ty u Gino, żona po sąsiedzku u Antonio Sorbillo (nr 38, piec GF).",score:"TasteAtlas 4,5 · ok. 21 tys. ocen",tip:"Zapisz się na liście u wejścia. Niedziela – zamknięte (Pn–Sb).",gfok:false,h:"Pn–Sb 12:00–23:30"},
 {id:"starita",cat:"Pizza",n:"Pizzeria Starita a Materdei",since:"1901",a:"Via Materdei 27 (10 min od MANN)",q:"Pizzeria Starita, Via Materdei 27, Napoli",lat:40.85593,lng:14.246435,
  why:"Numer 1 na liście tradycyjnych restauracji Neapolu wg TasteAtlas. Miejsce narodzin pizzy montanara (smażona, potem dopiekana) – „najbardziej ikoniczna na świecie”.",score:"TasteAtlas 4,6 · ok. 11 tys. ocen (Google ok. 14 tys.)",tip:"Zamknięte w PONIEDZIAŁKI. Pasuje w sobotę (przed MANN) lub niedzielę wieczorem.",gfok:false,h:"Wt–Nd 12:00–15:30 i 19:00–23:30"},
 {id:"kalo",cat:"Pizza",n:"50 Kalò di Ciro Salvo",since:"2014",a:"Piazza Sannazaro 201/B (Mergellina)",q:"50 Kalò, Piazza Sannazzaro 201, Napoli",lat:40.82836,lng:14.220152,
  why:"Pizza „najbardziej ikoniczna na świecie” wg TasteAtlas; Ciro Salvo – trzecie pokolenie pizzaiolo, Tre Spicchi Gambero Rosso, czołówka 50 Top Pizza. Słynne ultralekkie ciasto i najlepsze fritti.",score:"TasteAtlas 4,5 · ok. 13 tys. ocen",tip:"Daleko od centrum (metro L2 Mergellina / taksówka). Dla żony – brak pewnej opcji GF.",gfok:false,h:"Codziennie 12:00–16:30 i 18:30–00:30"},
 {id:"vitagliano",cat:"Pizza",n:"10 Diego Vitagliano – Santa Lucia",since:"",a:"Via Santa Lucia 78",q:"10 Diego Vitagliano Pizzeria Santa Lucia, Via Santa Lucia 78, Napoli",lat:40.832314,lng:14.248774,
  why:"1. miejsce 50 Top Pizza World 2023 i 50 Top Pizza Italia 2024. Nowoczesna pizza z wysokim, alweolowanym rantem. Oboje zjecie – osobny box z piecem GF.",score:"Tripadvisor 4,2 · ok. 330 opinii (nowy lokal)",tip:"Bez rezerwacji – kolejka. W planie: poniedziałkowa kolacja.",gfok:true,h:"Codziennie 12:00–15:15 i 19:00–24:00"},
 {id:"concettina",cat:"Pizza",n:"Concettina ai Tre Santi",since:"",a:"Via Arena della Sanità 7/bis (Sanità)",q:"Pizzeria Concettina ai Tre Santi, Via Arena della Sanità 7, Napoli",lat:40.857433,lng:14.252263,
  why:"Rodzinna pizzeria Ciro Olivy – symbol odrodzenia dzielnicy Sanità, w czołówce rankingu 50 Top Pizza Italia. TasteAtlas: najbardziej ikoniczne pizzelle napoletane.",score:"50 Top Pizza Italia – czołówka rankingu",tip:"Pn – w planie w okolicy (lunch po MANN). Nie dla celiaka.",gfok:false,h:"Pn–Sb (niedziela zamknięte)"},
 {id:"dimatteo",cat:"Street food",n:"Antica Pizzeria e Friggitoria Di Matteo",since:"",a:"Via dei Tribunali 94 (2 min od noclegu)",q:"Pizzeria Di Matteo, Via dei Tribunali 94, Napoli",lat:40.8517,lng:14.2580,
  why:"Kultowe okienko z frittatiną di pasta, arancini i pizzą a portafoglio. TasteAtlas: najbardziej ikoniczna pizza fritta i calzone. Klasyka street foodu Via dei Tribunali.",score:"TasteAtlas – „most iconic” pizza fritta",tip:"Bierz frittatinę z okienka „na wynos” – kosztuje grosze.",gfok:false,h:"Pn–Sb"},
 {id:"masardona",cat:"Street food",n:"La Masardona",since:"1945",a:"Piazza Vittoria 5 (Lungomare) · siedziba historyczna: Via G. C. Capaccio 27",q:"Antica Friggitoria La Masardona, Piazza Vittoria 5, Napoli",lat:40.832764,lng:14.241853,
  why:"„Mama pizzy smażonej” – od 1945 r., założona przez Annę Manfredi. Pizza fritta „Completa” z cicoli, ricottą i pomidorem oraz mały format „Battilocchio”. W rankingu 50 Top Pizza Italia.",score:"Tripadvisor 4,6 · ok. 2,8 tys. opinii",tip:"Piazza Vittoria jest 5 min od Castel dell'Ovo – idealny przystanek w poniedziałek wieczorem.",gfok:false,h:"12:00–16:30 i 19:00–23:00/24:00"},
 {id:"attanasio",cat:"Słodkie",n:"Antico Forno delle Sfogliatelle Calde Fratelli Attanasio",since:"",a:"Vico Ferrovia 1–4 (przy dworcu Centrale)",q:"Sfogliatelle Attanasio, Vico Ferrovia 1, Napoli",lat:40.8524,lng:14.2706,
  why:"Sfogliatelle podawane gorące, prosto z pieca. TasteAtlas: „najbardziej ikoniczna sfogliatella na świecie”.",score:"TasteAtlas 4,6 · ok. 3,5 tys. ocen",tip:"Po drodze na dworzec Centrale we wtorek rano!",gfok:false,h:"Wt–Nd od ok. 6:30"},
 {id:"pintauro",cat:"Słodkie",n:"Pasticceria Pintauro 1785",since:"1785",a:"Via Toledo 275",q:"Pasticceria Pintauro 1785, Via Toledo 275, Napoli",lat:40.83937,lng:14.248373,
  why:"Miejsce, gdzie sfogliatella przybrała dzisiejszą formę (Pasquale Pintauro, XIX w.). Po remoncie ponownie otwarta w marcu 2026 w historycznym lokalu. Spróbuj też frolli.",score:"Tripadvisor 4,0 · ok. 1 tys. opinii",tip:"Na trasie Via Toledo (Sb i Pn).",gfok:false,h:"Codziennie 9:00–21:00"},
 {id:"scaturchio",cat:"Słodkie",n:"Pasticceria Scaturchio",since:"",a:"Piazza San Domenico Maggiore 19",q:"Pasticceria Scaturchio, Piazza San Domenico Maggiore 19, Napoli",lat:40.8486,lng:14.2547,
  why:"Historyczna cukiernia w sercu Spaccanapoli – słynie z czekoladowego „ministeriale”, babà i sfogliatelli.",score:"Klasyk przewodników",tip:"W planie: sobotnie śniadanie.",gfok:false,h:"Codziennie"},
 {id:"carraturo",cat:"Słodkie",n:"Antica Pasticceria Carraturo",since:"1837",a:"Via Casanova 97 (Porta Capuana)",q:"Antica Pasticceria Carraturo, Via Casanova 97, Napoli",lat:40.855057,lng:14.267263,
  why:"Historyczna cukiernia z 1837 r.; przypisuje się jej wynalezienie sfogliatelli frolla. TasteAtlas: polecane roccocò.",score:"TasteAtlas – polecane",tip:"10 min od noclegu na wschód. Wt zamknięte (wg Bing).",gfok:false,h:"Pn, Śr–Nd 7:00–22:00"},
 {id:"gambrinus",cat:"Kawa",n:"Gran Caffè Gambrinus",since:"1860",a:"Via Chiaia 1 (Piazza Trieste e Trento)",q:"Gran Caffè Gambrinus, Via Chiaia 1, Napoli",lat:40.8372,lng:14.2490,
  why:"Najsłynniejsza kawiarnia Neapolu – secesyjne sale, tradycja caffè sospeso. Espresso al banco i babà.",score:"Klasyk przewodników",tip:"Kawa przy barze jest dużo tańsza niż przy stoliku.",gfok:false,h:"Codziennie"},
 {id:"poppella",cat:"Słodkie",n:"Pasticceria Poppella",since:"",a:"Via Arena della Sanità (Sanità)",q:"Pasticceria Poppella, Via Arena della Sanità, Napoli",lat:40.8576,lng:14.2528,
  why:"„Fiocco di neve” – bułeczka z kremem z ricotty i mleka, bardzo popularna w mediach społecznościowych.",score:"Popularna w social mediach",tip:"Pn, obok Concettiny – po MANN.",gfok:false,h:"Sprawdź w Google Maps"},
 {id:"nennella",cat:"Trattoria",n:"Trattoria da Nennella",since:"1949",a:"Piazza Carità 22 (przy Via Toledo)",q:"Trattoria da Nennella, Piazza Carità 22, Napoli",lat:40.844643,lng:14.249792,
  why:"Kultowa, głośna trattoria z kelnerami tańczącymi między stolikami – show i pasta e patate con provola. Menu ok. 17 € (pierwsze, drugie, dodatek).",score:"Tripadvisor 4,0 · ok. 11,9 tys. opinii",tip:"Rezerwacja tylko tego samego dnia od 10:00 telefonicznie (081 414338) lub osobiście. Niedziela zamknięte.",gfok:false,h:"Pn–Sb 12:00–15:30 i 18:45–23:30"},
 {id:"tandem",cat:"Trattoria",n:"Tandem Ragù",since:"",a:"Via Giovanni Paladino 51",q:"Tandem Ragù, Via Giovanni Paladino 51, Napoli",lat:40.8475,lng:14.2563,
  why:"TasteAtlas: „najbardziej ikoniczne” ragù napoletano. Cała karta kręci się wokół ragù – makaron, „scarpetta” z chlebem.",score:"TasteAtlas – most iconic ragù",tip:"W planie: sobota wieczór (żona – Zero Zero Grano).",gfok:false,h:"Codziennie"},
 {id:"donato",cat:"Trattoria",n:"Antica Trattoria e Pizzeria da Donato",since:"1956",a:"Okolice Piazza Garibaldi",q:"Antica Trattoria e Pizzeria da Donato, Napoli",lat:40.8510,lng:14.2700,
  why:"Na liście najlepszych tradycyjnych restauracji Neapolu wg TasteAtlas – słynie z parmigiany z kopru, gattò ziemniaczanego i ziti z ragù.",score:"TasteAtlas 4,6 · ok. 2,4 tys. ocen",tip:"Współrzędne przybliżone – otwórz kartę w Google Maps.",gfok:false,h:"Sprawdź w Google Maps"},
 {id:"mimi",cat:"Trattoria",n:"Mimì alla Ferrovia",since:"",a:"Okolice dworca Centrale",q:"Mimì alla Ferrovia, Napoli",lat:40.8540,lng:14.2735,
  why:"Historyczna restauracja przy dworcu, polecana przez TasteAtlas za spaghetti alle vongole.",score:"TasteAtlas – polecane",tip:"Współrzędne przybliżone.",gfok:false,h:"Sprawdź w Google Maps"},
 {id:"mattonella",cat:"Trattoria",n:"Osteria della Mattonella",since:"",a:"Okolice Chiaia / Monte di Dio",q:"Osteria della Mattonella, Napoli",lat:40.8350,lng:14.2440,
  why:"TasteAtlas: „najbardziej ikoniczna” pasta alla genovese.",score:"TasteAtlas – most iconic genovese",tip:"Mała osteria – lepiej zarezerwować. Współrzędne przybliżone.",gfok:false,h:"Sprawdź w Google Maps"},
 {id:"chalet",cat:"Słodkie",n:"Chalet Ciro (Mergellina)",since:"",a:"Via Francesco Caracciolo, Mergellina",q:"Chalet Ciro, Mergellina, Napoli",lat:40.8285,lng:14.2210,
  why:"TasteAtlas: „najbardziej ikoniczne” graffe napoletane. Kultowy kiosk z lodami i pączkami nad morzem.",score:"TasteAtlas – most iconic graffe",tip:"Łącz z 50 Kalò (to samo miejsce).",gfok:false,h:"Codziennie"}
];
