# Neapol PWA v13 — przywrócone 122 lokale GF + poprawki v12

## Co zawiera paczka

- pełną bazę **122 unikalnych lokali bezglutenowych**;
- dane z czterech zapisanych zestawień Find Me Gluten Free: ocena, liczba ocen, serduszka bezpieczeństwa, liczba ocen bezpieczeństwa i status „dedicated” (gdy dostępne);
- statyczny snapshot ocen Google dla wszystkich 122 lokali, dzięki czemu nie trzeba uruchamiać Google API;
- bezpośrednie linki do Google Maps i Find Me Gluten Free;
- zachowane funkcje v12: OpenStreetMap bez klucza, zapasowy podkład OSM/HOT, lokalny Leaflet, pomijanie błędnych współrzędnych i idealnie okrągłe znaczniki;
- TOP 20 Google ze statusem GF, kultowe miejsca, plan, mapy, check-iny oraz import/eksport JSON.

## Bezpieczna aktualizacja GitHub Pages

1. **Nie usuwaj repozytorium i nie czyść danych aplikacji ani Safari.**
2. Rozpakuj ZIP.
3. Wgraj całą zawartość paczki do katalogu głównego obecnego repozytorium GitHub Pages, zachowując folder `icons`.
4. Nadpisz pliki o tych samych nazwach i zatwierdź zmiany.
5. Odczekaj 1–2 minuty.
6. Otwórz aplikację raz w Safari przy połączeniu z internetem.
7. Zamknij PWA z przełącznika aplikacji i uruchom ją ponownie. Jeśli nadal widać starą wersję, zrób to drugi raz — nowy Service Worker ma cache `napoli-v13-122`.
8. W zakładce **Więcej** sprawdź napis: `Wersja aplikacji: v13`.

## Szybka kontrola po wdrożeniu

- **Bez glutenu:** licznik pokazuje `122 miejsc`.
- Filtr **Kampania** jest widoczny obok filtrów dzielnic i tras.
- Karty lokali pokazują ocenę Google; dla 113 pozycji dostępny jest również przycisk FMGF i dane FMGF.
- Mapa GF pokazuje pinezki dla lokali z poprawnymi współrzędnymi.
- **Jedzenie → Top 20 Google:** numery 1–20 są okrągłe, również dwucyfrowe.
- Mapy używają zwykłego podkładu OpenStreetMap i nie pokazują komunikatu `API KEY REQUIRED`.

## Dane lokalne

Aktualizacja nie usuwa `localStorage`, więc zachowuje check-iny (`gfdone`, `hitsdone`, `googleTop20Done`), spróbowane produkty, ustawienia filtrów i zaimportowane `gm-v1`. Jeśli urządzenie ma nowszy import `gm-v1`, aplikacja pokazuje go zamiast statycznego snapshotu.
