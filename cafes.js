// Neapol PWA v19 – kawa, kultowe kawiarnie i poranne wypieki.
// Research: 10.12.2026. Godziny są snapshotem i mogą zmienić się sezonowo.
window.NAPOLI_CAFES = {
  checked: '10.12.2026',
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
      source:'https://caffeciorfito.shop/'
    },
    {
      id:'scaturchio', area:'centro', n:'Giovanni Scaturchio', kind:'historyczna cukiernia i kawiarnia', iconic:true,
      address:'Piazza San Domenico Maggiore 19, Napoli', q:'Pasticceria Scaturchio, Piazza San Domenico Maggiore 19, Napoli', lat:40.848600, lng:14.254700,
      known:'ministeriale, babà, pastiera, sfogliatella i kawa przy barze',
      hours:'codziennie 08:00–21:00 (wg miejskiego zestawienia InfoPoint Napoli)',
      fit:'Jest już w sobotnim planie na śniadanie; to najbardziej naturalny przystanek podczas Spaccanapoli.',
      source:'https://www.infopoint.napoli.it/pasticcerie-di-napoli/'
    },
    {
      id:'mexico-dante', area:'centro', n:'Caffè Mexico – Piazza Dante', kind:'kultowy bar espresso', iconic:true,
      address:'Piazza Dante 86, Napoli', q:'Caffè Mexico, Piazza Dante 86, Napoli', lat:40.849420, lng:14.249810,
      known:'bardzo mocne espresso Passalacqua w rozgrzanej filiżance; standardowo bywa słodzone – powiedz „senza zucchero”, jeśli chcesz bez cukru',
      hours:'Pn–Sb 07:00–20:30, Nd 08:00–14:30; przewodnik 2026 podaje otwarcie 06:30 – rano sprawdź kartę lokalu',
      fit:'Najlepiej przy Piazza Dante / Port’Alba, bez specjalnego objazdu.',
      source:'https://explore.napoli.it/bar/caffe-mexico/'
    },
    {
      id:'ventimetriquadri', area:'vomero', n:'Ventimetriquadri – Specialty Coffee', kind:'specialty coffee', iconic:true,
      address:'Via Gianlorenzo Bernini 64A, Napoli', q:'Ventimetriquadri Specialty Coffee, Via Gianlorenzo Bernini 64A, Napoli', lat:40.845340, lng:14.231612,
      known:'pierwszy specialty café w Neapolu; ziarna jakości specialty i alternatywne metody obok włoskiego espresso',
      hours:'Czw, Pt i Nd 10:00–15:00; Sb 10:00–17:00; Pn–Śr brak potwierdzonych godzin / prawdopodobnie zamknięte',
      fit:'Pasuje w sobotę na Vomero, ale trzeba zdążyć przed 17:00.',
      source:'https://www.coffeeinsurrection.com/coffee-shops/italy/naples/ventimetriquadri-specialty-coffee/'
    },
    {
      id:'gambrinus', area:'toledo', n:'Gran Caffè Gambrinus', kind:'historyczne grand café', iconic:true,
      address:'Via Chiaia 1, Napoli', q:'Gran Caffè Gambrinus, Via Chiaia 1, Napoli', lat:40.836800, lng:14.248500,
      known:'salony Liberty z 1860 r., espresso przy barze, babà, sfogliatella i pastiera; płaci się przede wszystkim za historyczne wnętrze',
      hours:'oficjalny listing: Pn–Pt i Nd 08:00–00:00, Sb 08:00–01:00; przewodnik 2026 podaje 07:00–01:00 – rano sprawdź',
      fit:'Idealnie między Galleria Umberto I a Piazza del Plebiscito w poniedziałek.',
      source:'http://grancaffegambrinus.shop/'
    },
    {
      id:'professore', area:'toledo', n:'Il Vero Bar del Professore', kind:'tradycyjny bar kawowy', iconic:true,
      address:'Piazza Trieste e Trento 46, Napoli', q:'Il Vero Bar del Professore, Piazza Trieste e Trento 46, Napoli', lat:40.837135, lng:14.248374,
      known:'caffè alla nocciola, krótkie espresso i sfogliatella podawana rano na ciepło',
      hours:'Pn–Pt i Nd 06:00–00:00, Sb 06:00–01:30',
      fit:'Kilka kroków od Gambrinusa; wybierz jedno z nich, nie trzeba robić dwóch pełnych postojów.',
      source:'http://www.ilverobardelprofessore.com/'
    },
    {
      id:'mary', area:'toledo', n:'Sfogliatella Mary', kind:'kultowe okienko cukiernicze', iconic:true,
      address:'Galleria Umberto I 66, Napoli', q:'Sfogliatella Mary, Galleria Umberto I 66, Napoli', lat:40.838300, lng:14.249800,
      known:'gorąca sfogliatella riccia i frolla, babà i Santa Rosa; to kiosk bez stolików',
      hours:'codziennie 08:00–21:00 (przewodnik zaktualizowany 30.09.2026)',
      fit:'Najlepsza szybka opcja na wynos podczas przejścia przez Galleria Umberto I.',
      source:'https://explore.napoli.it/bar/sfogliatella-mary/'
    },
    {
      id:'chalet-ciro', area:'lungomare', n:'Chalet Ciro 1952 – Mergellina', kind:'historyczne nadmorskie chalet', iconic:true,
      address:'Via Orazio / Lungomare di Mergellina, Napoli', q:'Chalet Ciro 1952 Mergellina, Via Orazio, Napoli', lat:40.826847, lng:14.220102,
      known:'ciepła graffa, kawa, gelato i taras z widokiem na zatokę',
      hours:'codziennie 06:45–03:00, w sobotę do 04:00',
      fit:'Kultowe, ale leży przy Mergellinie – wyraźny objazd na zachód względem planowanej trasy Plebiscito–Castel dell’Ovo.',
      source:'https://www.chaletciro1952.com/sedi/mergellina/'
    },
    {
      id:'devivo', area:'pompeje', n:'Pasticceria De Vivo dal 1955', kind:'cukiernia, kawiarnia i gelateria', iconic:true,
      address:'Via Roma 36, Pompei', q:'Pasticceria De Vivo dal 1955, Via Roma 36, Pompei', lat:40.749416, lng:14.497285,
      known:'neapolitańskie wypieki, lievitati, lody, kawa, torty i wyroby wytrawne',
      hours:'codziennie 06:00–00:00',
      fit:'Między sanktuarium a wykopaliskami; dobry postój, jeśli plan Wezuwiusza pozwoli.',
      source:'https://www.lapasticceriadevivo.it/'
    },
    {
      id:'bar-santuario', area:'pompeje', n:'Bar Santuario', kind:'klasyczny bar miejski', iconic:false,
      address:'Piazza Bartolo Longo, Pompei', q:'Bar Santuario, Piazza Bartolo Longo, Pompei', lat:40.749348, lng:14.499981,
      known:'wczesna kawa i szybkie śniadanie przy sanktuarium; praktyczny punkt, nie kawiarnia-destynacja',
      hours:'codziennie 06:00–02:00',
      fit:'Dobre awaryjne miejsce, jeśli potrzebujecie kawy przed lub po wykopaliskach.',
      source:'https://barsantuario.shop/'
    },
    {
      id:'museum-paestum', area:'paestum', n:'Bar Gelateria Museum', kind:'bar i gelateria przy parku', iconic:false,
      address:'Via Magna Grecia 913, Capaccio Paestum', q:'Bar Gelateria Museum, Via Magna Grecia 913, Paestum', lat:40.423622, lng:15.006436,
      known:'kawa i gelato obok muzeum; to praktyczny przystanek, nie potwierdzona „kultowa kawiarnia”',
      hours:'źródła są sprzeczne: 09:00–19:00 (Wt–Sb) albo 10:00–00:00; Nd 09:00–12:30 lub 10:00–00:00; Pn zamknięte – sprawdź tego dnia',
      fit:'Najbliżej muzeum i świątyń; traktuj jako plan B, nie jako główny cel.',
      source:'http://www.gelateriamuseo.com/'
    },
    {
      id:'russo-vietri', area:'vietri', n:'Russo Amalfi Coast', kind:'pasticceria, bar i restauracja', iconic:true,
      address:'Corso Umberto I 170, Vietri sul Mare', q:'Russo Amalfi Coast, Corso Umberto I 170, Vietri sul Mare', lat:40.673500, lng:14.727700,
      known:'rzemieślnicze ciasta i wypieki, kawa, pizza oraz widok na morze',
      hours:'Pn i Śr–Nd 06:00–00:00, Wt 06:00–14:00, Sb do 01:00',
      fit:'We wtorek działa tylko do 14:00 – pasuje przy wcześniejszym wejściu do Vietri, nie wieczorem.',
      source:'https://www.russoamalficoastvietri.it/'
    },
    {
      id:'mercanti-salerno', area:'salerno', n:'Caffè dei Mercanti', kind:'centralna kawiarnia / bistrot', iconic:false,
      address:'Via dei Mercanti 58, Salerno', q:'Caffè dei Mercanti, Via dei Mercanti, Salerno', lat:40.679190, lng:14.759040,
      known:'kawa i szybki przystanek na głównej ulicy starego miasta; praktyczny podczas Duomo i Luci d’Artista',
      hours:'Pn–Pt 07:30–00:00, Sb 08:00–02:00, Nd 08:00–23:00',
      fit:'Otwarte we wtorek i dokładnie na Waszej trasie przez Via dei Mercanti.',
      source:'https://www.google.com/maps/search/?api=1&query=Caff%C3%A8%20dei%20Mercanti%2C%20Via%20dei%20Mercanti%2C%20Salerno'
    },
    {
      id:'moka-salerno', area:'salerno', n:'Bar Moka', kind:'klasyczny bar miejski', iconic:false,
      address:'Corso Vittorio Emanuele, Salerno', q:'Bar Moka, Corso Vittorio Emanuele, Salerno', lat:40.676525, lng:14.767523,
      known:'espresso i szybkie śniadanie przy głównym deptaku, blisko dworca',
      hours:'Pn–Pt i Nd 06:30–23:00, Sb 06:30–01:00',
      fit:'Najwygodniejszy po przyjeździe lub przed pociągiem. Historyczne Pantaleone i Romolo są we wtorek zamknięte.',
      source:'http://www.barmokasalerno.it/'
    }
  ],
  nearby: [
    {
      id:'near-capparelli', n:'Pasticceria Capparelli', priority:'Najbliżej – słodkie',
      address:'Via dei Tribunali 327, Napoli', q:'Pasticceria Capparelli, Via dei Tribunali 327, Napoli', lat:40.850890, lng:14.257180,
      walk:'ok. 3–5 min / ok. 250 m – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'Wt–Nd 07:00–21:00; poniedziałek niewymieniony w aktualnym listingu – przyjmij jako niepotwierdzone / możliwe zamknięcie',
      sweet:'sfogliatella, babà, ciasta i klasyczna pasticceria', savory:'oferta wytrawna nie została potwierdzona w źródłach – idź tu głównie po słodkie',
      source:'https://www.facebook.com/Pasticceria-Capparelli-217416791631489/'
    },
    {
      id:'near-ciorfito', n:'Caffè Ciorfito', priority:'Najlepszy balans – kawa + słodkie + coś słonego',
      address:'Via San Biagio dei Librai 90/91, Napoli', q:'Caffè Ciorfito, Via San Biagio dei Librai 90, Napoli', lat:40.849590, lng:14.259084,
      walk:'ok. 4–6 min / ok. 350 m – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'codziennie 06:30–20:00',
      sweet:'cornetti i brioche (w tym warianty roślinne), ciastka', savory:'prosta pizza margherita; dostępność innych słonych rzeczy sprawdź rano przy ladzie',
      source:'https://caffeciorfito.shop/'
    },
    {
      id:'near-coppola', n:'Antico Panificio Coppola', priority:'Najlepszy wybór wytrawny',
      address:'Via dei Tribunali 34, Napoli', q:'Antico Panificio Coppola, Via dei Tribunali 34, Napoli', lat:40.850407, lng:14.255381,
      walk:'ok. 5–7 min / ok. 450 m – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'Pn–Sb 08:00–19:30, Nd 09:00–14:00',
      sweet:'wybór słodki nie został potwierdzony – traktuj jako piekarnię', savory:'chleb, pizza z blachy, focaccia i pieczywo na wynos',
      source:'http://www.anticopanificiocoppola.it/'
    },
    {
      id:'near-capriccio', n:'Pasticceria Bar Al Capriccio', priority:'Kultowe babà',
      address:'Via Carbonara 39, Napoli', q:'Pasticceria Bar Al Capriccio, Via Carbonara 39, Napoli', lat:40.855030, lng:14.262453,
      walk:'ok. 7–9 min / ok. 600 m – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'Wt–Nd 07:00–21:00; Pn zamknięte',
      sweet:'babà al rum i klasyczne desery neapolitańskie', savory:'oferta słona nie została wiarygodnie potwierdzona',
      source:'https://pasticceriacapriccionapoli.it/'
    },
    {
      id:'near-leopoldo', n:'Leopoldo Cafebar – Senza Glutine', priority:'Najszersza oferta słodka i słona – 100% GF',
      address:'Piazza Cavour 78/79, Napoli', q:'Leopoldo Cafebar Senza Glutine, Piazza Cavour 78, Napoli', lat:40.853207, lng:14.251673,
      walk:'ok. 10–12 min / ok. 850 m – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'Pn–Czw 06:30–21:30, Pt–Nd 06:30–22:30',
      sweet:'sfogliatella riccia i frolla, babà, pastiera, zeppole, graffa', savory:'pizzette, crocchè, panini, taralli i pieczywo; wszystko bez glutenu',
      source:'http://leopoldoinfante.it/'
    },
    {
      id:'near-attanasio', n:'Antico Forno Attanasio', priority:'Najwcześniej otwarte – sfogliatella',
      address:'Vico Ferrovia 1/2/3/4, Napoli', q:'Antico Forno delle Sfogliatelle Calde Fratelli Attanasio, Vico Ferrovia, Napoli', lat:40.852900, lng:14.269400,
      walk:'ok. 14–17 min / ok. 1,2 km – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'Wt–Nd 06:00–19:30, Pn zamknięte',
      sweet:'gorąca sfogliatella riccia i frolla – główny powód wizyty', savory:'nie jest to polecany punkt po wytrawne śniadanie',
      source:'https://www.infopoint.napoli.it/pasticcerie-di-napoli/'
    },
    {
      id:'near-carraturo', n:'Antica Pasticceria Carraturo dal 1837', priority:'Historyczna cukiernia',
      address:'Via Casanova 97, Napoli', q:'Antica Pasticceria Carraturo, Via Casanova 97, Napoli', lat:40.855057, lng:14.267263,
      walk:'ok. 14–17 min / ok. 1,1 km – szacunek z punktów adresowych; kliknij „Trasa z noclegu”',
      hours:'Pn i Śr–Nd 07:00–22:00, Wt zamknięte',
      sweet:'sfogliatella, babà, pastiera i sezonowe wypieki', savory:'oferta wytrawna nie została potwierdzona',
      source:'http://www.carraturo.it/'
    }
  ],
  salernoClosedTuesday: [
    'Dolceria Pantaleone – Via dei Mercanti 75: we wtorek zamknięte.',
    'Pasticceria Romolo – Corso Giuseppe Garibaldi 33: we wtorek zamknięte.'
  ]
};
