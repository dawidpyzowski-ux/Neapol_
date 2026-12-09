# Neapol PWA v16 - wdrożenie i kontrola wersji

## Baza wydania

Wersja v16 jest rozszerzeniem dostarczonej v15, a nie przemianowaną starszą paczką. Zachowane zostały pliki i dane v15, w tym:

- 122 unikalne lokale GF;
- dane FMGF i Google zapisane offline;
- filtry poziomu bezpieczeństwa, obszaru, rodzaju miejsca i rodzaju jedzenia;
- sortowanie ocen Google i FMGF;
- GPS, promień wyszukiwania i lokalizacja użytkownika na mapie;
- mapy, lokalny Leaflet, zapasowy podkład i okrągłe pinezki;
- TOP 20 Google, kultowe miejsca i smaki;
- check-iny oraz import/eksport JSON;
- plan sześciu dni i przewodniki.

## Zmiany v16

### Transport Assistant

Nowy plik `transport.js` zawiera dane dostępne offline. Interfejs jest widoczny:

- przy przejazdach w planie dnia;
- w sekcji `Więcej -> Transport Assistant`.

Zakres: Alibus, Metro L1, Funicolare Centrale, zamknięcie Funicolare Montesanto i Navetta Montesanto, Circumvesuviana Napoli-Sorrento, EAV 808, pociągi Napoli-Paestum-Salerno.

### Sobota - Vomero

- Wjazd podstawowy: Funicolare Centrale Augusteo -> Piazza Fuga.
- Plan B: Metro L1 Dante -> Vanvitelli.
- Powrót podstawowy: Metro L1 Vanvitelli -> Toledo.
- Plan B: Navetta Montesanto z Vanvitelli.
- Funicolare Montesanto nie jest używana, ponieważ pozostaje zamknięta od 15.05.2026.

### Ważne ograniczenia danych

- Godziny są rozkładem planowym, a nie gwarancją realizacji kursu.
- Strona ANM dla Alibusa zawiera sprzeczność: komunikat ogranicza obsługę do 06:00-09:00 i 15:00-18:00, ale ta sama strona publikuje listę kursów całodziennych. Taxi pozostaje planem podstawowym po przylocie i przed wylotem, dopóki kurs nie zostanie potwierdzony online.
- Nowy rozkład Trenitalia obowiązuje od 13.12.2026. Relację Paestum -> Salerno po 15:00 trzeba potwierdzić 14.12; aplikacja nie przedstawia starych 15:23/16:23 jako potwierdzonych.

## Źródła operatorów

- ANM Alibus: https://www.anm.it/s/linea-anm/a0Y7Q000007MPl7UAG/alib?language=it
- ANM Metro L1: https://www.anm.it/s/linea-anm/a0YR200000TerNTMAZ/l1?language=it
- ANM Funicolare Centrale: https://www.anm.it/s/linea-anm/a0Y7Q000007MPl3UAG/funicolare-centrale?language=it
- ANM Funicolare Montesanto: https://www.anm.it/s/linea-anm/a0Y7Q000007MPlNUAW/funicolare-montesanto?language=it
- ANM Navetta Montesanto: https://www.anm.it/s/linea-anm/a0YR200000mViL6MAK/navetta-montesanto?language=it
- EAV rozkłady kolejowe: https://www.eavsrl.it/orari-linee-ferroviarie/
- EAV 808: https://www.eavsrl.it/download/808-pompei-vesuvio/
- Trenitalia: https://www.trenitalia.com/
- RFI Paestum - odjazdy: https://iechub.rfi.it/ArriviPartenze/en/ArrivalsDepartures/Monitor?placeId=104&arrivals=False

Dane transportowe sprawdzono 09.12.2026 o 15:20 (Warszawa).

## Wdrożenie GitHub Pages

1. Rozpakuj paczkę.
2. Wgraj wszystkie pliki z paczki do istniejącego repozytorium i nadpisz pliki o tych samych nazwach.
3. Nie usuwaj folderu `icons` i nie zastępuj ikon. Nie są one dołączone do ZIP.
4. Zachowaj obecny adres GitHub Pages i nie czyść danych witryny, aby utrzymać `localStorage`.
5. Po publikacji odczekaj 1-2 minuty, otwórz stronę online, zamknij PWA i otwórz ją ponownie.
6. W `Więcej` sprawdź `Wersja aplikacji: v16`.

## Kontrola po wdrożeniu

- Plan zawiera 6 dni: 11-16.12.2026.
- `Więcej` pokazuje Transport Assistant oraz v16.
- Baza GF nadal zawiera dokładnie 122 rekordy.
- Działają filtry rodzaju miejsca i jedzenia oraz sortowania.
- Działają GPS, mapy, pinezki i TOP 20.
- Działają check-iny i import/eksport JSON.
- W sobotę nie ma przejazdu Funicolare Montesanto.
- Service worker używa cache `napoli-v16-transport-assistant` i wymaga `transport.js` podczas instalacji.
