// Neapol PWA v16 - dane Transport Assistant zapisane offline.
// Stan sprawdzony 09.12.2026. Rozkład planowy nie jest gwarancją realizacji kursu.
window.NAPOLI_TRANSPORT = {
  meta: {
    appVersion: "v16",
    dataChecked: "09.12.2026, 15:20",
    mode: "offline + oficjalny status online",
    warning: "Godziny zapisane w aplikacji są planowe. Bezpośrednio przed wyjściem sprawdź komunikaty operatora."
  },
  links: {
    anmAlibus: "https://www.anm.it/s/linea-anm/a0Y7Q000007MPl7UAG/alib?language=it",
    anmL1: "https://www.anm.it/s/linea-anm/a0YR200000TerNTMAZ/l1?language=it",
    anmCentrale: "https://www.anm.it/s/linea-anm/a0Y7Q000007MPl3UAG/funicolare-centrale?language=it",
    anmMontesanto: "https://www.anm.it/s/linea-anm/a0Y7Q000007MPlNUAW/funicolare-montesanto?language=it",
    anmNavetta: "https://www.anm.it/s/linea-anm/a0YR200000mViL6MAK/navetta-montesanto?language=it",
    eavRail: "https://www.eavsrl.it/orari-linee-ferroviarie/",
    eavLive: "https://orariotreni.eavsrl.it/",
    eav808: "https://www.eavsrl.it/download/808-pompei-vesuvio/",
    eavAlerts: "https://www.eavsrl.it/category/infomobilita/",
    trenitalia: "https://www.trenitalia.com/",
    rfiPaestum: "https://iechub.rfi.it/ArriviPartenze/en/ArrivalsDepartures/Monitor?placeId=104&arrivals=False"
  },
  itemCards: {
    alibus: {
      label: "Alibus - wariant warunkowy",
      status: "Sprawdź online",
      lines: [
        "ANM ogłasza od 1.11.2026 eksperymentalną obsługę Stazione Centrale - Aeroporto tylko 06:00-09:00 i 15:00-18:00.",
        "Ta sama strona publikuje jednocześnie kursy całodzienne - dane są niespójne.",
        "Po przylocie w piątek taxi pozostaje wariantem podstawowym. W środę wybierz Alibus tylko po potwierdzeniu kursu na żywo."
      ],
      times: "Z lotniska (lista opublikowana przez ANM): 05:30, 05:45, 06:00, 06:15, 06:30, 06:45, 07:00, 07:15, 07:30, 07:35, 07:45, 08:15, 08:30, 08:35, 08:45, 08:55, 09:00, 09:10, 09:50, 10:00, 10:05, 10:10, 10:25, 10:30, 10:35, 11:20, 11:35, 11:40, 11:50, 12:00, 12:15, 12:55, 13:10, 13:25, 13:40, 13:50, 14:35, 14:45, 15:00, 15:15, 15:30, 16:10, 16:25, 16:40, 16:50, 17:05, 17:55, 18:00, 18:15, 18:20, 18:30, 18:40, 19:30, 19:35, 19:50, 20:00, 20:05, 20:20, 20:55, 21:05, 21:20, 21:25, 21:35, 21:50, 22:10, 22:20, 22:35, 22:40, 22:45, 23:00, 23:20, 23:30, 23:45, 23:50, 00:00.",
      urlKey: "anmAlibus"
    },
    vomeroUp: {
      label: "Vomero - wjazd",
      status: "Plan podstawowy",
      lines: [
        "Funikular Centrale: Augusteo -> Piazza Fuga; ANM oznacza linię jako czynną.",
        "W sobotę kursuje 07:00-02:00, zwykle co 10 min; kurs bezpośredni co 30 min od 08:30.",
        "Plan B: Metro L1 Dante -> Vanvitelli, kierunek Piscinola."
      ],
      times: "Cel: dojść do Augusteo ok. 15:45 i jechać pierwszym kursem; zapasowo L1 z Dante ok. 15:45-16:00.",
      urlKey: "anmCentrale"
    },
    vomeroDown: {
      label: "Vomero - powrót",
      status: "Poprawiony v16",
      lines: [
        "Plan podstawowy: Metro L1 Vanvitelli -> Toledo, kierunek Centro Direzionale.",
        "Funicolare Montesanto jest zamknięta od 15.05.2026 - nie kieruj się do stacji Morghen.",
        "Plan B: Navetta Montesanto z Vanvitelli do Dante / Matteotti."
      ],
      times: "L1 co ok. 10 min do 20:00. Navetta z Vanvitelli: 17:05, 17:35, 18:05, 18:40, 19:15, 20:00, 20:50, 21:40.",
      urlKey: "anmL1"
    },
    circumvesuviana: {
      label: "Circumvesuviana do Pompei Scavi",
      status: "Rozkład offline",
      lines: [
        "Wybierz linię Napoli - Sorrento z Porta Nolana, nie pociąg kończący w Torre Annunziata.",
        "Pompei Scavi - Villa dei Misteri jest na linii do Sorrento; planowa częstotliwość od 17.10.2026 to 30 min.",
        "EAV zastrzega możliwe opóźnienia i odwołania."
      ],
      times: "Plan dnia: 07:30 -> ok. 08:09. Alternatywy z Porta Nolana: ok. 07:00 i 08:00; potwierdź w EAV przed wyjściem.",
      urlKey: "eavLive"
    },
    bus808Up: {
      label: "EAV 808 Pompei -> Vesuvio",
      status: "Rozkład zimowy",
      lines: [
        "Wsiądź przy Pompei - Villa dei Misteri; autobus jedzie przez Via Plinio do Vesuvio quota 1000.",
        "Oficjalny rozkład zimowy obowiązuje od 01.12.2026; serwis w kierunku Vesuvio działa planowo w przedziale ok. 08:30-14:30.",
        "Bilet kup osobno; autobus nie jest objęty Artecard."
      ],
      times: "Plan dnia: odjazd ok. 08:35, przyjazd ok. 09:25. Bądź na przystanku 10-15 min wcześniej.",
      urlKey: "eav808"
    },
    bus808Down: {
      label: "EAV 808 Vesuvio -> Pompei",
      status: "Rozkład zimowy",
      lines: [
        "Plan podstawowy: odjazd z quota 1000 ok. 11:00; plan B ok. 12:00.",
        "Od 01.12.2026 ostatni kurs z Vesuvio przesunięto z 16:50 na 16:30.",
        "Wysiadka przy Via Plinio / Piazza Esedra daje najwygodniejsze dojście do wejścia do Pompejów."
      ],
      times: "Cel: 11:00 -> ok. 11:45; rezerwa: 12:00 -> ok. 12:45. Sprawdź komunikaty EAV rano.",
      urlKey: "eav808"
    },
    trainPaestum: {
      label: "Napoli Centrale -> Paestum (15.12)",
      status: "Nowy rozkład od 13.12",
      lines: [
        "Dostępne opublikowane połączenia bezpośrednie na 15.12 obejmują poranne kursy do Paestum.",
        "Dla Artecard wybierz Regionale i pokaż kod QR konduktorowi; Intercity nie jest objęty kartą.",
        "Bądź na Napoli Centrale co najmniej 20 min przed odjazdem."
      ],
      times: "Opcje planowe: 05:40-07:16, 06:45-08:12, 07:35-08:55, 07:50-09:13. Plan dnia: 07:50-09:13.",
      urlKey: "trenitalia"
    },
    trainPaestumSalerno: {
      label: "Paestum -> Salerno (15.12)",
      status: "Potwierdź 14.12",
      lines: [
        "Połączenia są bezpośrednie, ale pełna lista godzin po zmianie rozkładu 13.12 nie była jeszcze stabilnie publikowana we wszystkich źródłach.",
        "Kurs 14:02-14:34 jest widoczny w nowym układzie, lecz jest za wczesny dla planu zwiedzania.",
        "Nie traktuj dawnych 15:23/16:23 jako potwierdzonych bez sprawdzenia w Trenitalia."
      ],
      times: "Po wyjściu z parku wybierz pierwszy potwierdzony Regionale po 15:00. Plan ma 30-60 min rezerwy na dojście do stacji.",
      urlKey: "trenitalia"
    },
    trainSalernoNapoli: {
      label: "Salerno -> Napoli Centrale (15.12)",
      status: "Potwierdź przed kolacją",
      lines: [
        "Na tej relacji kursuje kilka pociągów na godzinę; wybieraj cel Napoli Centrale, nie tylko Napoli Piazza Garibaldi / Metropolitano.",
        "Ostatni bezpośredni pociąg jest planowany ok. 22:40.",
        "Zwykły bilet kup przed wejściem; sprawdź numer pociągu i peron w Trenitalia/RFI."
      ],
      times: "Praktyczne kandydaty wieczorne: ok. 20:31, 21:28, 22:01, 22:17 i 22:40. Plan dnia celuje w odjazd ok. 21:28.",
      urlKey: "trenitalia"
    }
  },
  sections: [
    {id:"airport", icon:"✈️", title:"Lotnisko - Alibus", cards:["alibus"]},
    {id:"vomero", icon:"🚇", title:"Vomero, metro i funikulary", cards:["vomeroUp","vomeroDown"]},
    {id:"pompeii", icon:"🌋", title:"Pompeje i Wezuwiusz", cards:["circumvesuviana","bus808Up","bus808Down"]},
    {id:"trains", icon:"🚆", title:"Paestum i Salerno", cards:["trainPaestum","trainPaestumSalerno","trainSalernoNapoli"]}
  ]
};
