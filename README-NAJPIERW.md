# Neapol PWA v10 — bezpieczny import ocen Google z JSON

Ta paczka jest **nakładką aktualizacyjną** na działającą aplikację v9. Nie zawiera ani nie zastępuje `app.js`, `data.js`, `places.js`, `style.css`, `sw.js`, `leaflet.js` i `leaflet.css`, dlatego zachowuje wszystkie obecne moduły, mapy, filtry, check-iny i dane.

## Wdrożenie na GitHub Pages

1. **Nie usuwaj repozytorium ani obecnych plików aplikacji.**
2. Rozpakuj ZIP.
3. W repozytorium wybierz **Add file → Upload files**.
4. Wgraj całą zawartość tej paczki do katalogu głównego repozytorium, zachowując folder `icons`.
5. Potwierdź nadpisanie `index.html` i `manifest.json`, a następnie wykonaj commit.
6. Nie usuwaj istniejących plików `app.js`, `data.js`, `places.js`, `style.css`, `sw.js`, `leaflet.js` ani `leaflet.css`.
7. Otwórz aplikację online raz po aktualizacji. Na iPhonie zamknij PWA i uruchom ją ponownie; jeśli trzeba, otwórz najpierw stronę w Safari.

## Import na iPhonie

1. Zachowaj plik `neapol-google-oceny-gm-v1-2026-12-08T07-50-23-223Z.json` w aplikacji Pliki.
2. Otwórz zainstalowaną PWA z ekranu początkowego.
3. Wejdź w **Więcej → Import ocen Google z JSON**.
4. Naciśnij **Wybierz i importuj JSON** i wskaż plik.
5. Po komunikacie o powodzeniu wybierz **Odśwież widok ocen**.

## Nowa ikona na iPhonie

Nowe nazwy plików ikon omijają starą pamięć podręczną. Jeśli iOS nadal pokazuje poprzednią ikonę, najpierw wykonaj import i zachowaj JSON w aplikacji Pliki, a dopiero potem usuń skrót PWA z ekranu początkowego i dodaj go ponownie z Safari. Gdyby iOS utworzył nowy magazyn danych, zaimportuj ten sam JSON ponownie w zakładce **Więcej**.

## Bezpieczeństwo danych

- Import nie korzysta z `fetch`, Google API ani klucza API.
- Modyfikuje wyłącznie `localStorage['gm-v1']` i przed podmianą tworzy lokalną kopię starej wartości.
- Nie czyści `localStorage` i nie dotyka check-inów, spróbowanych produktów, filtrów, planu ani map.
- Dane z pliku są walidowane przed zapisem.
- Jeśli urządzenie ma nowszy wpis dla lokalu, starszy wpis z pliku go nie zastąpi.
- Plik z ocenami nie jest dołączony do paczki i nie trafia do publicznego repozytorium.

## Zawartość paczki

- `index.html` — ten sam układ i moduły, plus skrypty eksportu/importu.
- `gm-import.js` — walidacja, kopia bezpieczeństwa i scalanie `gm-v1`.
- `gm-export.js`, `export.html` — zachowany bezpieczny eksport.
- `import.html` — awaryjna strona importu; na iPhonie preferuj import wewnątrz PWA.
- `manifest.json` oraz `icons/*` — nowa ikona: pizza, przekreślony kłos, „Neapol”, zgaszony zielony.

## Wersja

Nakładka: **v10-safe-import**. Nie zmienia numeru ani kodu rdzenia aplikacji v9.
