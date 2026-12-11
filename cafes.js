// Neapol PWA v21 – kawa, specialty coffee, przelewy, oceny Google i poranne wypieki.
// Research: 10.12.2026. Godziny są snapshotem i mogą zmienić się sezonowo.
window.NAPOLI_CAFES = {
  checked: '10.12.2026',
  ratingsNote: 'Oceny Google: snapshot z 10.12.2026; Leopoldo: zapis Google Maps z 08.12.2026. Liczby zmieniają się na bieżąco.',
  specialtyChecked: '11.12.2026',
  specialtyNote: 'Specialty coffee i metody przelewowe: weryfikacja 11.12.2026. Dostępność konkretnego ziarna i metody może zmieniać się z dnia na dzień – zapytaj baristę przed zamówieniem.',
  areas: [
    ['all','Wszystkie'],['centro','Centro Storico'],['vomero','Vomero'],
    ['toledo','Toledo / Plebiscito'],['lungomare','Lungomare'],
    ['pompeje','Pompeje'],['paestum','Paestum'],['vietri','Vietri sul Mare'],['salerno','Salerno']
  ],
  guide: [
    {
      id:'ciorfito', area:'centro', n:'Caffè Ciorfito', kind:'kawiarnia / śniadanie', iconic:true,
      address:'Via San Biagio dei Librai 90/91, Napoli', q:'Caffè Ciorfito, Via San Biagio dei Librai 90, Napoli', lat:40.849590, lng:14.259084,
      known:'krótkie neapolitańskie espresso, cappuccino, cornetti i brioche; ma też prostą ofertę wytrawną, m.in. pizzę margheritę',
      hours:'codziennie 06:30–20:00',
      fit:'Bardzo blisko noclegu; dobry pierwszy bar rano i po drodze na Spaccanapoli.',
       rating:4.4, reviews:1559, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Caffe-ciorfito-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://caffeciorfito.shop/'
    },
    {
      id:'scaturchio', area:'centro', n:'Giovanni Scaturchio', kind:'historyczna cukiernia i kawiarnia', iconic:true,
      address:'Piazza San Domenico Maggiore 19, Napoli', q:'Pasticceria Scaturchio, Piazza San Domenico Maggiore 19, Napoli', lat:40.848250, lng:14.254903,
      known:'ministeriale, babà, pastiera, sfogliatella i kawa przy barze',
      hours:'codziennie 08:00–21:00 (wg miejskiego zestawienia InfoPoint Napoli)',
      fit:'Jest już w sobotnim planie na śniadanie; to najbardziej naturalny przystanek podczas Spaccanapoli.',
       rating:4.3, reviews:6543, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Scaturchio-Naples-2', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://www.infopoint.napoli.it/pasticcerie-di-napoli/'
    },
    {
      id:'mexico-dante', area:'centro', n:'Caffè Mexico – Piazza Dante', kind:'kultowy bar espresso', iconic:true,
      address:'Piazza Dante 86, Napoli', q:'Caffè Mexico, Piazza Dante 86, Napoli', lat:40.849420, lng:14.249810,
      known:'bardzo mocne espresso Passalacqua w rozgrzanej filiżance; standardowo bywa słodzone – powiedz „senza zucchero”, jeśli chcesz bez cukru',
      hours:'Pn–Sb 07:00–20:30, Nd 08:00–14:30; przewodnik 2026 podaje otwarcie 06:30 – rano sprawdź kartę lokalu',
      fit:'Najlepiej przy Piazza Dante / Port’Alba, bez specjalnego objazdu.',
       rating:3.9, reviews:698, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Mexico-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://explore.napoli.it/bar/caffe-mexico/'
    },
    {
      id:'ventimetriquadri', area:'vomero', n:'Ventimetriquadri – Specialty Coffee', kind:'specialty coffee', iconic:true,
      address:'Via Gianlorenzo Bernini 64A, Napoli', q:'Ventimetriquadri Specialty Coffee, Via Gianlorenzo Bernini 64A, Napoli', lat:40.845340, lng:14.231612,
      known:'pierwszy specialty café w Neapolu; ziarna jakości specialty i alternatywne metody obok włoskiego espresso',
      hours:'Czw, Pt i Nd 10:00–15:00; Sb 10:00–17:00; Pn–Śr brak potwierdzonych godzin / prawdopodobnie zamknięte',
      fit:'Pasuje w sobotę na Vomero, ale trzeba zdążyć przed 17:00.',
       rating:4.6, reviews:753, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Ventimetriquadri-Specialty-Coffee-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://www.coffeeinsurrection.com/coffee-shops/italy/naples/ventimetriquadri-specialty-coffee/'
    },
    {
      id:'gambrinus', area:'toledo', n:'Gran Caffè Gambrinus', kind:'historyczne grand café', iconic:true,
      address:'Via Chiaia 1, Napoli', q:'Gran Caffè Gambrinus, Via Chiaia 1, Napoli', lat:40.836667, lng:14.248333,
      known:'salony Liberty z 1860 r., espresso przy barze, babà, sfogliatella i pastiera; płaci się przede wszystkim za historyczne wnętrze',
      hours:'oficjalny listing: Pn–Pt i Nd 08:00–00:00, Sb 08:00–01:00; przewodnik 2026 podaje 07:00–01:00 – rano sprawdź',
      fit:'Idealnie między Galleria Umberto I a Piazza del Plebiscito w poniedziałek.',
       rating:3.9, reviews:15798, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Gran-Caffe-Gambrinus-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'http://grancaffegambrinus.shop/'
    },
    {
      id:'professore', area:'toledo', n:'Il Vero Bar del Professore', kind:'tradycyjny bar kawowy', iconic:true,
      address:'Piazza Trieste e Trento 46, Napoli', q:'Il Vero Bar del Professore, Piazza Trieste e Trento 46, Napoli', lat:40.837135, lng:14.248374,
      known:'caffè alla nocciola, krótkie espresso i sfogliatella podawana rano na ciepło',
      hours:'Pn–Pt i Nd 06:00–00:00, Sb 06:00–01:30',
      fit:'Kilka kroków od Gambrinusa; wybierz jedno z nich, nie trzeba robić dwóch pełnych postojów.',
       rating:3.4, reviews:2267, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Il-vero-bar-del-professore-Naples-3', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'http://www.ilverobardelprofessore.com/'
    },
    {
      id:'mary', area:'toledo', n:'Sfogliatella Mary', kind:'kultowe okienko cukiernicze', iconic:true,
      address:'Galleria Umberto I 66, Napoli', q:'Sfogliatella Mary, Galleria Umberto I 66, Napoli', lat:40.838490, lng:14.248490,
      known:'gorąca sfogliatella riccia i frolla, babà i Santa Rosa; to kiosk bez stolików',
      hours:'codziennie 08:00–21:00 (przewodnik zaktualizowany 30.09.2026)',
      fit:'Najlepsza szybka opcja na wynos podczas przejścia przez Galleria Umberto I.',
       rating:4.6, reviews:1627, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Sfogliatella-Mary-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://explore.napoli.it/bar/sfogliatella-mary/'
    },
    {
      id:'chalet-ciro', area:'lungomare', n:'Chalet Ciro 1952 – Mergellina', kind:'historyczne nadmorskie chalet', iconic:true,
      address:'Via Orazio / Lungomare di Mergellina, Napoli', q:'Chalet Ciro 1952 Mergellina, Via Orazio, Napoli', lat:40.826847, lng:14.220102,
      known:'ciepła graffa, kawa, gelato i taras z widokiem na zatokę',
      hours:'codziennie 06:45–03:00, w sobotę do 04:00',
      fit:'Kultowe, ale leży przy Mergellinie – wyraźny objazd na zachód względem planowanej trasy Plebiscito–Castel dell’Ovo.',
       rating:4.3, reviews:12424, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Chalet-Ciro-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://www.chaletciro1952.com/sedi/mergellina/'
    },
    {
      id:'devivo', area:'pompeje', n:'Pasticceria De Vivo dal 1955', kind:'cukiernia, kawiarnia i gelateria', iconic:true,
      address:'Via Roma 36, Pompei', q:'Pasticceria De Vivo dal 1955, Via Roma 36, Pompei', lat:40.749416, lng:14.497285,
      known:'neapolitańskie wypieki, lievitati, lody, kawa, torty i wyroby wytrawne',
      hours:'codziennie 06:00–00:00',
      fit:'Między sanktuarium a wykopaliskami; dobry postój, jeśli plan Wezuwiusza pozwoli.',
       rating:4.2, reviews:2531, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/De-Vivo-Boscoreale', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://www.lapasticceriadevivo.it/'
    },
    {
      id:'bar-santuario', area:'pompeje', n:'Bar Santuario', kind:'klasyczny bar miejski', iconic:false,
      address:'Piazza Bartolo Longo, Pompei', q:'Bar Santuario, Piazza Bartolo Longo, Pompei', lat:40.749348, lng:14.499981,
      known:'wczesna kawa i szybkie śniadanie przy sanktuarium; praktyczny punkt, nie kawiarnia-destynacja',
      hours:'codziennie 06:00–02:00',
      fit:'Dobre awaryjne miejsce, jeśli potrzebujecie kawy przed lub po wykopaliskach.',
       rating:3.5, reviews:1826, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Grand-Bar-del-Santuario-di-Nina-Pietro-Pompeii', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://barsantuario.shop/'
    },
    {
      id:'museum-paestum', area:'paestum', n:'Bar Gelateria Museum', kind:'bar i gelateria przy parku', iconic:false,
      address:'Via Magna Grecia 913, Capaccio Paestum', q:'Bar Gelateria Museum, Via Magna Grecia 913, Paestum', lat:40.423622, lng:15.006436,
      known:'kawa i gelato obok muzeum; to praktyczny przystanek, nie potwierdzona „kultowa kawiarnia”',
      hours:'źródła są sprzeczne: 09:00–19:00 (Wt–Sb) albo 10:00–00:00; Nd 09:00–12:30 lub 10:00–00:00; Pn zamknięte – sprawdź tego dnia',
      fit:'Najbliżej muzeum i świątyń; traktuj jako plan B, nie jako główny cel.',
       rating:3.5, reviews:491, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Ristorante-Museo-Paestum', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'http://www.gelateriamuseo.com/'
    },
    {
      id:'russo-vietri', area:'vietri', n:'Russo Amalfi Coast', kind:'pasticceria, bar i restauracja', iconic:true,
      address:'Corso Umberto I 170, Vietri sul Mare', q:'Russo Amalfi Coast, Corso Umberto I 170, Vietri sul Mare', lat:40.673500, lng:14.727700,
      known:'rzemieślnicze ciasta i wypieki, kawa, pizza oraz widok na morze',
      hours:'Pn i Śr–Nd 06:00–00:00, Wt 06:00–14:00, Sb do 01:00',
      fit:'We wtorek działa tylko do 14:00 – pasuje przy wcześniejszym wejściu do Vietri, nie wieczorem.',
       rating:4.4, reviews:839, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.com/Russo-Cafe-Pasticceria-Vietri-Sul-Mare', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://www.russoamalficoastvietri.it/'
    },
    {
      id:'mercanti-salerno', area:'salerno', n:'Caffè dei Mercanti', kind:'centralna kawiarnia / bistrot', iconic:false,
      address:'Via dei Mercanti 58, Salerno', q:'Caffè dei Mercanti, Via dei Mercanti, Salerno', lat:40.679190, lng:14.759040,
      known:'kawa i szybki przystanek na głównej ulicy starego miasta; praktyczny podczas Duomo i Luci d’Artista',
      hours:'Pn–Pt 07:30–00:00, Sb 08:00–02:00, Nd 08:00–23:00',
      fit:'Otwarte we wtorek i dokładnie na Waszej trasie przez Via dei Mercanti.',
       rating:4.2, reviews:113, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/I-Mercanti-Salerno', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://www.google.com/maps/search/?api=1&query=Caff%C3%A8%20dei%20Mercanti%2C%20Via%20dei%20Mercanti%2C%20Salerno'
    },
    {
      id:'moka-salerno', area:'salerno', n:'Bar Moka', kind:'klasyczny bar miejski', iconic:false,
      address:'Corso Vittorio Emanuele, Salerno', q:'Bar Moka, Corso Vittorio Emanuele, Salerno', lat:40.676525, lng:14.767523,
      known:'espresso i szybkie śniadanie przy głównym deptaku, blisko dworca',
      hours:'Pn–Pt i Nd 06:30–23:00, Sb 06:30–01:00',
      fit:'Najwygodniejszy po przyjeździe lub przed pociągiem. Historyczne Pantaleone i Romolo są we wtorek zamknięte.',
       rating:3.9, reviews:911, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Bar-Moka-Salerno-2', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'http://www.barmokasalerno.it/'
    }
  ],
  specialty: [
    {
      id:'specialty-diaz', n:'Diaz Microtorrefazione', priority:'Najbliżej noclegu · najlepszy pierwszy wybór',
      address:'Via dei Tribunali 25, Napoli', q:'Diaz Microtorrefazione, Via dei Tribunali 25, Napoli', lat:40.8502064, lng:14.254866,
      walk:'ok. 5–7 min / ok. 500 m – szacunek; sprawdź trasę na żywo',
      hours:'Pn–Śr i Pt–Sb 07:00–19:00; Czw 09:00–19:00; Nd zamknięte (zweryfikowano 11.2026)',
      specialty:'Rodzinna mikro-palarnia; ziarna palone na miejscu, single origin m.in. z Etiopii, Peru, Meksyku i Kolumbii.',
      filter:'Tak – potwierdzone: V60, French press i tradycyjna cuccumella; źródło podaje też kawę filtrowaną, cold brew i nitro.',
      filterStatus:'confirmed', methods:['V60','French press','Cuccumella'],
      fit:'Najłatwiejsza szansa na przelew bez zmiany planu: lokal jest na Via dei Tribunali, kilka minut od noclegu.',
      rating:4.8, reviews:2057, ratingChecked:'11.12.2026', ratingSource:'https://restaurantguru.com/Diaz-Microtorrefazione-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://extract.coffee/cafe/diaz-naples', sourceLabel:'Metody i godziny – Extract Coffee'
    },
    {
      id:'specialty-zero', n:'Zero – Healthy Bar & Specialty Coffee Napoli', priority:'V60 i AeroPress przy Via Toledo',
      address:'Via Giuseppe Verdi 8, Napoli', q:'Zero Healthy Bar Specialty Coffee Napoli, Via Giuseppe Verdi 8, Napoli', lat:40.838596, lng:14.250236,
      walk:'ok. 22–27 min / ok. 2 km – szacunek; sprawdź trasę na żywo',
      hours:'Pn–Pt i Nd 08:00–22:00; Sb 08:00–22:30',
      specialty:'Specialty coffee obok zdrowego jedzenia; rotacyjne ziarna, w aktualnym zestawieniu Vereda wskazano La Cabra.',
      filter:'Tak – potwierdzone: V60, AeroPress i cold brew.',
      filterStatus:'confirmed', methods:['V60','AeroPress','Cold brew'],
      fit:'Dobra opcja przy Teatro di San Carlo, Municipio i Piazza del Plebiscito; nie trzeba jechać specjalnie na Vomero.',
      rating:4.8, reviews:848, ratingChecked:'11.12.2026', ratingSource:'https://intravel.net/naples/restaurants-cafes/zero-healthy-bar-and-coffee', ratingSourceLabel:'InTravel – sekcja Google',
      source:'https://www.vereda.guide/naples/zero-healthy-bar-specialty-coffee-napoli', sourceLabel:'Metody – Vereda',
      hoursSource:'https://zerohealthy.it/menu-zero-napoli/'
    },
    {
      id:'specialty-sansone', n:'Caffè Sansone – Artisan Microroastery', priority:'Najszerszy wybór metod przelewowych',
      address:'Corso Vittorio Emanuele 610, Napoli', q:'Caffè Sansone, Corso Vittorio Emanuele 610, Napoli', lat:40.839590, lng:14.240165,
      walk:'ok. 30–35 min / ok. 2,6 km – szacunek; sprawdź trasę na żywo',
      hours:'Pn–Sb 07:00–20:00; Nd 07:00–14:00',
      specialty:'Mikro-palarnia działająca od 2012 r.; rotacyjne arabiki single origin i palenie w małych partiach na miejscu.',
      filter:'Tak – potwierdzone: V60, Chemex, AeroPress i French press. To najszersza potwierdzona lista metod w tym zestawieniu.',
      filterStatus:'confirmed', methods:['V60','Chemex','AeroPress','French press'],
      fit:'Najlepszy cel, jeśli chcesz porównać kilka metod. Pasuje do Chiaia / Corso Vittorio Emanuele; z noclegu to osobny spacer.',
      rating:4.9, reviews:2816, ratingChecked:'11.12.2026', ratingSource:'https://restaurantguru.it/Caffetteria-Sansone-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://www.vereda.guide/naples', sourceLabel:'Metody – Vereda',
      hoursSource:'https://caffesansone.it/en/pages/dove-siamo'
    },
    {
      id:'specialty-venti', n:'Ventimetriquadri – Specialty Coffee', priority:'Specialty na Vomero · V60',
      address:'Via Gian Lorenzo Bernini 64A, Napoli', q:'Ventimetriquadri Specialty Coffee, Via Gian Lorenzo Bernini 64A, Napoli', lat:40.845340, lng:14.231612,
      walk:'ok. 40–45 min / ok. 3,2 km pieszo pod górę – szacunek; lepiej połączyć z Vomero',
      hours:'Pn–Śr zamknięte; Czw–Pt i Nd 10:00–15:00; Sb 10:00–17:00',
      specialty:'Jeden z pionierów specialty coffee w Neapolu; ziarna zmieniają się rotacyjnie, obok espresso serwuje filtr i cold brew.',
      filter:'Tak – V60 potwierdzone w przewodniku specialty; European Coffee Trip potwierdza także filter coffee i cold brew/drip.',
      filterStatus:'confirmed', methods:['V60','Filter coffee','Cold brew / drip'],
      fit:'Najlepiej w sobotę podczas planu na Vomero – przyjdź przed 17:00. Nie rób osobnego podejścia z centrum pieszo.',
      rating:4.6, reviews:753, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Ventimetriquadri-Specialty-Coffee-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://europeancoffeetrip.com/cafe/ventimetriquadri-naples/', sourceLabel:'Godziny i filtr – European Coffee Trip',
      methodsSource:'https://spinach.guide/venues/ventimetriquadri-specialty-coffee-88863/'
    },
    {
      id:'specialty-blue-turtle', n:'Blue Turtle caffetteria', priority:'Specialty, filtr i winyle w Chiaia',
      address:'Passeggiata Colonna, Piazza Amedeo 16C, Napoli', q:'Blue Turtle caffetteria, Piazza Amedeo 16C, Napoli', lat:40.8372081, lng:14.2341806,
      walk:'ok. 38–45 min / ok. 3,2 km – szacunek; sprawdź trasę na żywo',
      hours:'Pn 10:00–13:30; Wt 20:00–23:30; Śr–Czw 10:00–13:30 i 16:00–19:30; Pt 10:30–13:30 i 19:00–23:59; Sb 10:30–13:30; Nd zamknięte – godziny nietypowe, sprawdź przed wyjściem',
      specialty:'Listening café w Chiaia; espresso, kawa filtrowana i cold brew na ziarnach Garage Coffee Bros, do tego winyle i jazz.',
      filter:'Kawa filtrowana jest potwierdzona, ale publiczne źródło nie wskazuje konkretnego drippera. Zapytaj na miejscu, jaka metoda jest dziś dostępna.',
      filterStatus:'generic', methods:['Filter coffee','Cold brew'],
      fit:'Pasuje do spaceru po Chiaia. Ze względu na dzielone godziny i brak otwarcia w niedzielę zawsze sprawdź przed wyjściem.',
      rating:4.9, reviews:114, ratingChecked:'11.12.2026', ratingSource:'https://restaurantguru.it/Blue-Turtle-caffetteria-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://extract.coffee/cafe/blueturtle-naples', sourceLabel:'Filtr i godziny – Extract Coffee'
    }
  ],
  homeCafes: [
    {
      id:'home-scaturchio', n:'Giovanni Scaturchio', kind:'historyczna cukiernia i kawiarnia', iconic:true,
      address:'Piazza San Domenico Maggiore 19, Napoli', q:'Pasticceria Scaturchio, Piazza San Domenico Maggiore 19, Napoli', lat:40.848250, lng:14.254903,
      walk:'ok. 8–10 min / ok. 700 m – szacunek; sprawdź trasę na żywo', hours:'codziennie 08:00–21:00',
      known:'ministeriale, babà, pastiera, sfogliatella i kawa przy barze', fit:'Najwięcej potwierdzonych opinii Google wśród dobrych kawiarni blisko noclegu; sensowny wybór na pełne śniadanie.',
      rating:4.3, reviews:6543, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Scaturchio-Naples-2', ratingSourceLabel:'Restaurant Guru – sekcja Google', source:'https://www.infopoint.napoli.it/pasticcerie-di-napoli/'
    },
    {
      id:'home-centrale', n:'Centrale del Caffè', kind:'espresso bar / pasticceria', iconic:true,
      address:'Via Benedetto Croce 16, Napoli', q:'Centrale del Caffè, Via Benedetto Croce 16, Napoli', lat:40.847900, lng:14.253600,
      walk:'ok. 9–11 min / ok. 850 m – szacunek; sprawdź trasę na żywo', hours:'zwykle 07:00–20:00; we wtorek od 07:30, w sobotę do 21:00',
      known:'rzemieślnicze espresso, świeże cornetti i sfogliatelle na Spaccanapoli', fit:'Bardzo dobry balans: wysoka ocena, dużo opinii i nadal krótki spacer od domu.',
      rating:4.4, reviews:1666, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Centrale-del-Caffe-Naples-5', ratingSourceLabel:'Restaurant Guru – sekcja Google', source:'http://www.centraledelcaffe.it/'
    },
    {
      id:'home-intra', n:'Caffè Letterario Intra Moenia', kind:'kawiarnia literacka / bar', iconic:true,
      address:'Piazza Bellini 67, Napoli', q:'Caffè Letterario Intra Moenia, Piazza Bellini 67, Napoli', lat:40.850080, lng:14.252340,
      walk:'ok. 9–11 min / ok. 800 m – szacunek; sprawdź trasę na żywo', hours:'codziennie 10:00–02:00',
      known:'kawa na Piazza Bellini, książki i dłuższy odpoczynek przy stoliku', fit:'Dobra na późniejszą kawę, nie na wczesne śniadanie – otwiera się dopiero około 10:00.',
      rating:4.2, reviews:1651, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Intra-Moenia-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google', source:'https://www.intramoenia.it/caffe-letterario/'
    },
    {
      id:'home-ciorfito', n:'Caffè Ciorfito', kind:'kawiarnia / śniadanie', iconic:true,
      address:'Via San Biagio dei Librai 90/91, Napoli', q:'Caffè Ciorfito, Via San Biagio dei Librai 90, Napoli', lat:40.849590, lng:14.259084,
      walk:'ok. 4–6 min / ok. 350 m – szacunek; sprawdź trasę na żywo', hours:'codziennie 06:30–20:00',
      known:'mocne espresso, cappuccino, cornetti i brioche; także prosta oferta słona', fit:'Najbliższy z tej selekcji i najlepszy na szybkie espresso albo śniadanie od 06:30.',
      rating:4.4, reviews:1559, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Caffe-ciorfito-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google', source:'https://caffeciorfito.shop/'
    },
    {
      id:'home-nilo', n:'Bar Nilo', kind:'kultowy bar espresso', iconic:true,
      address:'Via San Biagio dei Librai 129, Napoli', q:'Bar Nilo, Via San Biagio dei Librai 129, Napoli', lat:40.848724, lng:14.256404,
      walk:'ok. 6–8 min / ok. 550 m – szacunek; sprawdź trasę na żywo', hours:'codziennie 06:00–20:00',
      known:'espresso i małe sanktuarium Maradony; bardzo neapolitański klimat, brioche i szybkie śniadanie', fit:'Najwcześniej otwarty i blisko; mniej opinii niż liderzy, ale nadal dobra średnia Google.',
      rating:4.3, reviews:680, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Bar-Nilo-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google', source:'https://www.facebook.com/bar.nilo/'
    }
  ],
  nearby: [
    {
      id:'near-capparelli', n:'Pasticceria Capparelli', priority:'Najbliżej – słodkie',
      address:'Via dei Tribunali 327, Napoli', q:'Pasticceria Capparelli, Via dei Tribunali 327, Napoli', lat:40.8509133, lng:14.2572317,
      walk:'ok. 3–5 min / ok. 250 m – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'Wt–Nd 07:00–21:00; poniedziałek niewymieniony w aktualnym listingu – przyjmij jako niepotwierdzone / możliwe zamknięcie',
      sweet:'sfogliatella, babà, ciasta i klasyczna pasticceria', savory:'oferta wytrawna nie została potwierdzona w źródłach – idź tu głównie po słodkie',
       rating:3.7, reviews:1117, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Pasticceria-Capparelli-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://www.facebook.com/Pasticceria-Capparelli-217416791631489/'
    },
    {
      id:'near-ciorfito', n:'Caffè Ciorfito', priority:'Najlepszy balans – kawa + słodkie + coś słonego',
      address:'Via San Biagio dei Librai 90/91, Napoli', q:'Caffè Ciorfito, Via San Biagio dei Librai 90, Napoli', lat:40.849590, lng:14.259084,
      walk:'ok. 4–6 min / ok. 350 m – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'codziennie 06:30–20:00',
      sweet:'cornetti i brioche (w tym warianty roślinne), ciastka', savory:'prosta pizza margherita; dostępność innych słonych rzeczy sprawdź rano przy ladzie',
       rating:4.4, reviews:1559, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Caffe-ciorfito-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://caffeciorfito.shop/'
    },
    {
      id:'near-coppola', n:'Antico Panificio Coppola', priority:'Najlepszy wybór wytrawny',
      address:'Via dei Tribunali 34, Napoli', q:'Antico Panificio Coppola, Via dei Tribunali 34, Napoli', lat:40.850407, lng:14.255381,
      walk:'ok. 5–7 min / ok. 450 m – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'Pn–Sb 08:00–19:30, Nd 09:00–14:00',
      sweet:'wybór słodki nie został potwierdzony – traktuj jako piekarnię', savory:'chleb, pizza z blachy, focaccia i pieczywo na wynos',
       rating:4.6, reviews:228, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Panetteria-Coppola-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'http://www.anticopanificiocoppola.it/'
    },
    {
      id:'near-capriccio', n:'Pasticceria Bar Al Capriccio', priority:'Kultowe babà',
      address:'Via Carbonara 39, Napoli', q:'Pasticceria Bar Al Capriccio, Via Carbonara 39, Napoli', lat:40.854990, lng:14.262520,
      walk:'ok. 7–9 min / ok. 600 m – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'Wt–Nd 07:00–21:00; Pn zamknięte',
      sweet:'babà al rum i klasyczne desery neapolitańskie', savory:'oferta słona nie została wiarygodnie potwierdzona',
       rating:4.1, reviews:558, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Capriccio-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://pasticceriacapriccionapoli.it/'
    },
    {
      id:'near-leopoldo', n:'Leopoldo Cafebar – Senza Glutine', priority:'Najszersza oferta słodka i słona – 100% GF',
      address:'Piazza Cavour 78/79, Napoli', q:'Leopoldo Cafebar Senza Glutine, Piazza Cavour 78, Napoli', lat:40.853207, lng:14.251673,
      walk:'ok. 10–12 min / ok. 850 m – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'Pn–Czw 06:30–21:30, Pt–Nd 06:30–22:30',
      sweet:'sfogliatella riccia i frolla, babà, pastiera, zeppole, graffa', savory:'pizzette, crocchè, panini, taralli i pieczywo; wszystko bez glutenu',
       rating:4.2, reviews:3521, ratingChecked:'08.12.2026', ratingSource:'https://maps.google.com/?cid=11266253265320554768&hl=it&gl=it', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'http://leopoldoinfante.it/'
    },
    {
      id:'near-attanasio', n:'Antico Forno Attanasio', priority:'Najwcześniej otwarte – sfogliatella',
      address:'Vico Ferrovia 1/2/3/4, Napoli', q:'Antico Forno delle Sfogliatelle Calde Fratelli Attanasio, Vico Ferrovia, Napoli', lat:40.853184, lng:14.268955,
      walk:'ok. 14–17 min / ok. 1,2 km – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'Wt–Nd 06:00–19:30, Pn zamknięte',
      sweet:'gorąca sfogliatella riccia i frolla – główny powód wizyty', savory:'nie jest to polecany punkt po wytrawne śniadanie',
       rating:4.6, reviews:8043, ratingChecked:'10.12.2026', ratingSource:'https://restaurantguru.it/Antico-Forno-Attanasio-Naples', ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'https://www.infopoint.napoli.it/pasticcerie-di-napoli/'
    },
    {
      id:'near-carraturo', n:'Antica Pasticceria Carraturo dal 1837', priority:'Historyczna cukiernia',
      address:'Via Casanova 97, Napoli', q:'Antica Pasticceria Carraturo, Via Casanova 97, Napoli', lat:40.855057, lng:14.267263,
      walk:'ok. 14–17 min / ok. 1,1 km – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'Pn i Śr–Nd 07:00–22:00, Wt zamknięte',
      sweet:'sfogliatella, babà, pastiera i sezonowe wypieki', savory:'oferta wytrawna nie została potwierdzona',
       rating:null, reviews:null, ratingChecked:'10.12.2026', ratingSource:null, ratingSourceLabel:'Restaurant Guru – sekcja Google',
      source:'http://www.carraturo.it/'
    }
  ],
  salernoClosedTuesday: [
    'Dolceria Pantaleone – Via dei Mercanti 75: we wtorek zamknięte.',
    'Pasticceria Romolo – Corso Giuseppe Garibaldi 33: we wtorek zamknięte.'
  ]
};
