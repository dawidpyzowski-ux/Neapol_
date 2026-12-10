// Neapol PWA v17 - Transport Assistant: rozkłady offline, odjazdy konkretnej stacji i bilety.
// Stan sprawdzony 10.12.2026. Rozkład planowy nie jest gwarancją realizacji kursu.
window.NAPOLI_TRANSPORT = {
  meta: {
    appVersion: "v17",
    dataChecked: "10.12.2026, 08:52",
    mode: "offline + oficjalne odjazdy konkretnej stacji",
    warning: "Godziny zapisane w aplikacji są planowe. Przed wyjściem naciśnij jeden przycisk odjazdów na żywo przy danym przejeździe."
  },
  links: {
    anmAlibus: "https://www.anm.it/s/linea-anm/a0Y7Q000007MPl7UAG/alib?language=it",
    anmL1: "https://www2.anm.it/index.php?Itemid=98&id=71&option=com_content&task=view",
    anmCentrale: "https://www2.anm.it/index.php?option=com_content&task=view&id=81&Itemid=383",
    anmNavetta: "https://www.anm.it/s/linea-anm/a0YR200000mViL6MAK/navetta-montesanto?language=it",
    eavRail: "https://www.eavsrl.it/orari-linee-ferroviarie/",
    eavLive: "https://orariotreni.eavsrl.it/",
    eav808: "https://www.eavsrl.it/download/808-pompei-vesuvio/",
    eavAlerts: "https://www.eavsrl.it/category/infomobilita/",
    trenitalia: "https://www.trenitalia.com/",
    rfiNapoli: "https://iechub.rfi.it/ArriviPartenze/en/ArrivalsDepartures/Monitor?Arrivals=False&PlaceId=1888",
    rfiPaestum: "https://iechub.rfi.it/ArriviPartenze/en/ArrivalsDepartures/Monitor?placeId=104&arrivals=False",
    rfiVietri: "https://iechub.rfi.it/ArriviPartenze/en/ArrivalsDepartures/Monitor?placeId=3049&arrivals=False",
    rfiSalerno: "https://iechub.rfi.it/ArriviPartenze/en/ArrivalsDepartures/Monitor?placeId=2617&arrivals=False",
    rfiGaribaldi: "https://iechub.rfi.it/ArriviPartenze/en/ArrivalsDepartures/Monitor?Arrivals=False&PlaceId=1880",
    rfiCampi: "https://iechub.rfi.it/ArriviPartenze/en/ArrivalsDepartures/Monitor?Arrivals=False&PlaceId=1873",
    unico: "https://www.unicocampania.it/"
  },
  itemCards: {
    alibus: {
      label: "Alibus: Piazza Garibaldi → lotnisko",
      status: "Sprawdź przed wyjazdem",
      lines: [
        "ANM publikowała sprzeczne informacje o obsłudze po 1.11.2026; taksówka pozostaje planem podstawowym.",
        "Jeśli Alibus działa: przystanek przy Napoli Centrale / Piazza Garibaldi, bilet 5 €, czas zwykle ok. 15–25 min."
      ],
      times: "Opublikowana lista z lotniska obejmuje 05:30–00:00; dla kierunku z centrum potwierdź konkretny kurs na stronie ANM.",
      service:{weekday:"Pierwszy/ostatni: niepotwierdzone z centrum · częstotliwość zwykle 15–20 min",weekend:"Pierwszy/ostatni: niepotwierdzone z centrum · częstotliwość zwykle 15–20 min"},
      liveLabel:"Status linii Alibus (ANM)", liveKey:"anmAlibus", sourceKey:"anmAlibus",
      buy:"Najmniej kliknięć: kup u kierowcy / zapłać zbliżeniowo zgodnie z oznaczeniem w autobusie. Cena 5 €; Artecard nie obowiązuje."
    },
    vomeroUp: {
      label: "Vomero: Funicolare Centrale Augusteo → Piazza Fuga",
      status: "Rozkład offline",
      lines:["Plan: dojść do Augusteo ok. 15:45 i wsiąść w pierwszy kurs.","Plan B: Metro L1 Dante → Vanvitelli, kierunek Piscinola."],
      times:"Sobota: pierwszy 07:00, ostatni 02:00; co 10 min. Kurs bezpośredni od 08:30 co 30 min.",
      service:{weekday:"Pn–Wt 07:00–22:30; Śr–Czw 07:00–00:30 · co 10 min",weekend:"Pt–Sb 07:00–02:00; Nd 07:00–00:30 · co 10 min"},
      liveLabel:"Status Funicolare Centrale",liveKey:"anmCentrale",sourceKey:"anmCentrale",
      buy:"Kup bilet ANM w tabacchi / automacie albo użyj Tap&Go na bramce. W sobotę Artecard jest jeszcze nieaktywna."
    },
    vomeroDown: {
      label:"Vomero: Metro L1 Vanvitelli → Toledo",
      status:"Plan podstawowy",
      lines:["Nie idź do zamkniętej Funicolare Montesanto.","Plan B: Navetta Montesanto z Vanvitelli do Dante / Matteotti."],
      times:"Plan ok. 17:55; L1 co 10 min do 20:00. Navetta: 18:05 lub 18:40.",
      service:{weekday:"Centro Direzionale 06:15–23:00; Piscinola 06:00–22:30 · co 10 min do 20:00, potem co 14 min",weekend:"Pt–Sb: Centro Direzionale do 01:32, Piscinola do 01:20 · co 10/14 min; Nd jak dzień standardowy"},
      liveLabel:"Status Metro L1 (ANM)",liveKey:"anmL1",sourceKey:"anmL1",
      buy:"Kup bilet ANM w automacie / tabacchi albo użyj Tap&Go na bramce. W sobotę Artecard jest nieaktywna."
    },
    circumvesuviana: {
      label:"Circumvesuviana Porta Nolana → Pompei Scavi",
      status:"Rozkład offline",
      lines:["Wybierz linię Napoli–Sorrento, nie Sarno/Poggiomarino.","Plan: 07:30 → ok. 08:09; alternatywy ok. 07:00 i 08:00."],
      times:"Odjazdy planowo co 30 min. EAV zastrzega możliwe opóźnienia i odwołania.",
      service:{weekday:"Pierwszy z Porta Nolana ok. 05:30; ostatni do Sorrento ok. 22:00 · co 30 min",weekend:"Opublikowany rozkład zasadniczo co 30 min; pierwszy/ostatni sprawdź w EAV"},
      liveLabel:"Odjazdy EAV – wybierz Porta Nolana",liveKey:"eavLive",sourceKey:"eavRail",
      buy:"W cenie Artecard po aktywacji: pokaż transportowy QR na bramce. Bez karty kup bilet w kasie/automacie przed wejściem."
    },
    bus808Up: {
      label:"EAV 808 Pompei → Vesuvio quota 1000",
      status:"Rozkład zimowy od 01.12",
      lines:["Wsiądź przy Pompei – Villa dei Misteri.","Plan: 08:35 → ok. 09:25; bądź na przystanku 10–15 min wcześniej."],
      times:"Pierwszy z Pompei ok. 08:30/08:35; ostatni kurs w górę ok. 14:30. Łącznie ok. 9 kursów dziennie, nieregularnie.",
      service:{weekday:"Około 08:30–14:30 · 9 kursów, nieregularnie",weekend:"Rozkład zimowy codzienny: około 08:30–14:30 · 9 kursów"},
      liveLabel:"Komunikaty EAV dla linii 808",liveKey:"eavAlerts",sourceKey:"eav808",
      buy:"Kup u kierowcy, 3,10 €. Artecard nie obowiązuje; przygotuj drobne / kartę zgodnie z informacją kierowcy."
    },
    bus808Down: {
      label:"EAV 808 Vesuvio → Pompei",
      status:"Rozkład zimowy od 01.12",
      lines:["Plan podstawowy: 11:00 → ok. 11:45; plan B: 12:00 → ok. 12:45.","Wysiądź przy Via Plinio / Piazza Esedra."],
      times:"Pierwszy kurs powrotny po porannym wjeździe; ostatni z Vesuvio quota 1000 o 16:30.",
      service:{weekday:"Kursy nieregularne; ostatni 16:30",weekend:"Rozkład zimowy codzienny; ostatni 16:30"},
      liveLabel:"Komunikaty EAV dla linii 808",liveKey:"eavAlerts",sourceKey:"eav808",
      buy:"Kup u kierowcy, 3,10 €. To osobny bilet; Artecard nie obowiązuje."
    },
    trainPaestum: {
      label:"Napoli Centrale → Paestum (15.12)",
      status:"Nowy rozkład od 13.12",
      lines:["Plan: Regionale 07:50–09:13.","Kandydaci wcześniejsi: 06:45–08:12 i 07:35–08:55. Bądź na dworcu min. 20 min wcześniej."],
      times:"Rozkład planowy na 15.12; numer i peron potwierdź 14.12 oraz na tablicy Napoli Centrale.",
      service:{weekday:"Kilka połączeń porannych; pierwszy/ostatni dla całej relacji zależy od rozkładu po 13.12",weekend:"Inny rozkład – nie dotyczy dnia planu; sprawdź Trenitalia"},
      liveLabel:"Odjazdy na żywo – Napoli Centrale",liveKey:"rfiNapoli",sourceKey:"trenitalia",
      buy:"Z Artecard wybierz REGIONALE i pokaż QR konduktorowi. Bez karty: w Trenitalia wyszukaj Napoli Centrale → Paestum, 15.12, 07:00–08:00; unikaj Intercity, jeśli liczysz na kartę.",buyKey:"trenitalia"
    },
    trainPaestumVietri: {
      label:"Paestum → Vietri sul Mare przez Salerno",
      status:"Potwierdź 14.12",
      lines:["Wyjdź z parku 13:30 i idź 10–15 min do stacji.","Wybierz pierwszy Regionale około 14:00 do Salerno, następnie lokalny do Vietri S.Mare-Amalfi."],
      times:"Cel: wyjazd około 14:00 i przyjazd do Vietri około 15:00. Dawne godziny 15:23/16:23 nie są potwierdzeniem nowego rozkładu.",
      service:{weekday:"Połączenia regionalne w ciągu dnia; częstotliwość nieregularna, konieczna przesiadka",weekend:"Rozkład odrębny – nie dotyczy wtorku"},
      liveLabel:"Odjazdy na żywo – Paestum",liveKey:"rfiPaestum",sourceKey:"trenitalia",
      buy:"W Trenitalia wyszukaj Paestum → Vietri sul Mare-Amalfi około 14:00. Jeśli aplikacja rozdzieli bilety, kup Paestum→Salerno i Salerno→Vietri; sprawdź zakres Artecard.",buyKey:"trenitalia"
    },
    trainVietriSalerno: {
      label:"Vietri sul Mare → Salerno",
      status:"Plan około 17:15",
      lines:["Dojdź na stację 10 min wcześniej.","Przejazd zwykle trwa 8–12 min; wysiądź na Salerno."],
      times:"Cel: kurs około 17:15 → Salerno około 17:30. Sprawdź konkretny numer na tablicy RFI.",
      service:{weekday:"Kilka kursów w ciągu dnia; częstotliwość nieregularna",weekend:"Mniej kursów; nie dotyczy wtorku"},
      liveLabel:"Odjazdy na żywo – Vietri S.Mare-Amalfi",liveKey:"rfiVietri",sourceKey:"trenitalia",
      buy:"Kup zwykły bilet regionalny w Trenitalia / automacie przed wejściem. Wyszukaj Vietri sul Mare-Amalfi → Salerno około 17:00.",buyKey:"trenitalia"
    },
    trainSalernoNapoli: {
      label:"Salerno → Napoli Centrale (15.12)",
      status:"Sprawdź przed kolacją",
      lines:["Celuj w Regionale około 21:28.","Planowe alternatywy: około 22:01, 22:17 i 22:40. Wybieraj cel Napoli Centrale."],
      times:"Kilka pociągów na godzinę; ostatni bezpośredni planowany około 22:40.",
      service:{weekday:"Kilka kursów/h; ostatni bezpośredni około 22:40",weekend:"Rozkład odrębny – nie dotyczy wtorku"},
      liveLabel:"Odjazdy na żywo – Salerno",liveKey:"rfiSalerno",sourceKey:"trenitalia",
      buy:"Kup zwykły bilet w Trenitalia / automacie przed wejściem. Wyszukaj Salerno → Napoli Centrale; nie wybieraj samego Metropolitano/Piazza Garibaldi.",buyKey:"trenitalia"
    },
    stadiumOut: {
      label:"L2 Piazza Garibaldi → Campi Flegrei",
      status:"Środa rano",
      lines:["Plan: około 09:25 → 09:50, potem 8–10 min pieszo do stadionu.","Kierunek Pozzuoli / Campi Flegrei; sprawdź stację docelową na wyświetlaczu."],
      times:"L2 kursuje średnio co ok. 8 min w dzień powszedni; w święta/weekend zwykle ok. co 15 min.",
      service:{weekday:"Okno linii ok. 05:17–22:53 · średnio co 8 min",weekend:"Okno zależne od dnia · zwykle ok. co 15 min"},
      liveLabel:"Odjazdy na żywo – Napoli Piazza Garibaldi",liveKey:"rfiGaribaldi",sourceKey:"rfiGaribaldi",
      buy:"Kup bilet miejski w automacie / punkcie sprzedaży przed bramką. L2 obsługuje Trenitalia; sprawdź oznaczenie Tap&Go na wejściu.",buyKey:"unico"
    },
    stadiumBack: {
      label:"L2 Campi Flegrei → Piazza Garibaldi",
      status:"Powrót około 11:10",
      lines:["Kierunek Napoli San Giovanni-Barra / Salerno.","Wysiądź na Napoli Piazza Garibaldi i wróć pieszo do Centro Storico."],
      times:"W dzień powszedni średnio ok. co 8 min; ostatni z Campi Flegrei w kierunku wschodnim około 22:53.",
      service:{weekday:"Pierwszy z Campi Flegrei w kierunku wschodnim ok. 05:17; ostatni ok. 22:53 · średnio co 8 min",weekend:"Zwykle ok. co 15 min; pierwszy/ostatni sprawdź na tablicy RFI"},
      liveLabel:"Odjazdy na żywo – Napoli Campi Flegrei",liveKey:"rfiCampi",sourceKey:"rfiCampi",
      buy:"Kup bilet miejski przed wejściem / użyj dozwolonego Tap&Go. Zachowaj bilet do wyjścia.",buyKey:"unico"
    }
  },
  sections: [
    {id:"airport",icon:"✈️",title:"Lotnisko – Alibus",cards:["alibus"]},
    {id:"vomero",icon:"🚇",title:"Vomero – funikular i Metro L1",cards:["vomeroUp","vomeroDown"]},
    {id:"pompeii",icon:"🌋",title:"Pompeje i Wezuwiusz",cards:["circumvesuviana","bus808Up","bus808Down"]},
    {id:"trains",icon:"🚆",title:"Paestum, Vietri i Salerno",cards:["trainPaestum","trainPaestumVietri","trainVietriSalerno","trainSalernoNapoli"]},
    {id:"stadium",icon:"⚽",title:"Stadion – Metro L2",cards:["stadiumOut","stadiumBack"]}
  ]
};
