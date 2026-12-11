# Neapol PWA v23 — wdrożenie na GitHub Pages

## Zakres aktualizacji

v23 powstała bezpośrednio z `neapol-pwa-v22-github-pages.zip`.

- zweryfikowano współrzędne wszystkich źródeł punktów używanych przez aplikację;
- 122 lokale GF zachowują dokładne współrzędne z dostarczonego eksportu Google Places;
- poprawiono 39 odrębnych, wcześniej mapowanych miejsc;
- uzupełniono współrzędne 5 pozycji TOP 20, które wcześniej nie pojawiały się na mapie;
- niejednoznaczne punkty uliczne/obszarowe są oznaczone w popupie Master mapy jako przybliżone;
- pełny wykaz zmian znajduje się w `COORDINATE_AUDIT_V23.md`.

## Wdrożenie

1. Rozpakuj `neapol-pwa-v23-github-pages.zip`.
2. Wgraj całą zawartość do katalogu publikowanego przez GitHub Pages i nadpisz istniejące pliki.
3. **Nie usuwaj ani nie zmieniaj folderu `icons`** — nie jest częścią paczki v23.
4. Odśwież stronę, zamknij i ponownie uruchom PWA.
5. Sprawdź w `Więcej`, czy widnieje `Wersja aplikacji: v23`.
6. Cache service workera powinien mieć nazwę `napoli-v23-coordinate-audit`.

## Kontrola po wdrożeniu

- otwórz `Mapa → Master mapa` i sprawdź nocleg;
- włącz kolejno filtry: transport, atrakcje, kawiarnie, restauracje i GF;
- sprawdź pięć nowych punktów TOP 20: Hachi, Pellone, La Lazzara, Brandi i Porzio;
- zezwól na lokalizację GPS i sprawdź przycisk `Pokaż moją lokalizację`;
- przy punktach obszarowych zwróć uwagę na komunikat `Współrzędne przybliżone`.
