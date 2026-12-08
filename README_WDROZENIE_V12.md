# Neapol PWA v12 — naprawa mapy i znaczników

## Co zostało naprawione

1. Podkład CARTO, który wyświetlał kafelki „API KEY REQUIRED”, został usunięty.
2. Główny podkład mapy korzysta teraz z OpenStreetMap bez klucza API; drugi podkład OSM/HOT jest automatycznym zapasem.
3. `leaflet.js` i `leaflet.css` są dołączone do paczki, więc mapa nie zależy wyłącznie od zewnętrznego CDN.
4. Service Worker ma nową wersję cache (`napoli-v12-map-fix`) i usuwa stary cache kafelków CARTO.
5. Znaczniki mapy oraz numery rankingu mają wymuszone identyczne wymiary w pionie i poziomie, dzięki czemu pozostają okrągłe także dla numerów 10–20.
6. Punkty z niepełnymi lub błędnymi współrzędnymi są pomijane zamiast blokować uruchomienie całej mapy.
7. Zachowano TOP 20 Google, statusy GF, import i eksport ocen oraz nowe ikony.

## Wdrożenie na GitHub Pages

1. Nie usuwaj repozytorium i nie czyść danych aplikacji na iPhonie.
2. Rozpakuj ZIP.
3. Wgraj całą zawartość paczki do katalogu głównego repozytorium, zachowując folder `icons`.
4. Zatwierdź nadpisanie plików o tych samych nazwach.
5. Nie usuwaj istniejących `data.js`, `import.html`, `export.html` ani pliku JSON z kopią ocen.
6. Odczekaj 1–2 minuty na publikację GitHub Pages.
7. Najpierw otwórz adres aplikacji w Safari z dostępem do internetu. Następnie zamknij PWA z przełącznika aplikacji i uruchom ponownie.
8. W zakładce „Więcej” powinien być widoczny napis `Wersja aplikacji: v12`.

## Szybki test

- Plan dnia: mini-mapa pokazuje zwykły podkład OpenStreetMap, bez napisu „API KEY REQUIRED”.
- Zakładka „Mapa”: mapa pełnoekranowa działa i pokazuje trasę.
- „Jedzenie → Top 20 Google”: znaczniki 1–20 są okrągłe, również dwucyfrowe.
- „Bez glutenu”: filtry oraz mapa nadal działają.

Aktualizacja nie usuwa danych zapisanych w `localStorage`, w tym check-inów, spróbowanych produktów i zaimportowanych ocen Google.
