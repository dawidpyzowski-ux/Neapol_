# Neapol PWA v25 — wdrożenie na GitHub Pages

Baza: kompletna paczka `neapol-pwa-v24-github-pages.zip`.

## Jedyna zmiana funkcjonalna

Moduł porannych nagrań ma teraz przy każdym dniu:

- przycisk **„Czytaj głosem iPhone'a”** (Web Speech API);
- automatyczną preferencję polskiego głosu **Zosia**, z pierwszeństwem wariantu oznaczonego przez iOS jako rozszerzony / enhanced / premium;
- wybór dowolnego polskiego głosu udostępnionego przez iOS;
- regulację tempa 0,75×–1,35×;
- przyciski **Pauza**, **Wznów** i **Stop**;
- instrukcję instalacji Zosi (rozszerzonej), gdy głos nie jest dostępny lub Safari nie ujawnia wariantu jakości;
- dotychczasowe nagranie MP3, tempo MP3 i pobieranie pliku jako zapas offline.

Długie teksty są dzielone na krótkie fragmenty, aby stabilniej działały w Safari na iOS.

## Wdrożenie

1. Rozpakuj ZIP.
2. Wgraj całą zawartość do katalogu głównego repozytorium GitHub Pages i nadpisz istniejące pliki.
3. Nie usuwaj istniejącego folderu `icons` — tak jak w v24 nie jest częścią paczki.
4. Otwórz stronę w Safari na Wi‑Fi, odśwież, zamknij PWA i uruchom ją ponownie.
5. Sprawdź `Więcej → Wersja aplikacji: v25`.
6. Otwórz dowolny dzień i przetestuj przycisk **„Czytaj głosem iPhone'a”**, wybór głosu, tempo, pauzę, wznowienie i stop.
7. Odtwórz kilka sekund MP3, aby potwierdzić działanie zapasu offline.

Jeśli Zosia premium nie jest dostępna: **Ustawienia → Dostępność → Treść mówiona → Głosy → Polski → Zosia (rozszerzony)**.

Cache PWA: `napoli-v25-iphone-speech`.

## Zakres zachowania

Wszystkie dane i moduły v24 pozostają bez zmian. Zmienione pliki wykonawcze to wyłącznie `app.js`, `style.css`, `index.html`, `sw.js` oraz znacznik wersji w `v24.js`. Pliki danych, map, kawiarni, transportu, przewodników, importu/eksportu, Leaflet i wszystkie 6 MP3 są binarnie identyczne z v24.

## Testy

Wykonano testy składni wszystkich plików JavaScript, integralności względem paczki v24, preferencji głosu Zosia premium, dzielenia tekstu, sekwencyjnego czytania i dostępności wszystkich wymaganych plików przez lokalny serwer HTTP. Test na fizycznym iPhonie pozostaje do wykonania po wdrożeniu, ponieważ jakość i lista głosów zależą od wersji iOS i głosów pobranych na urządzeniu.
