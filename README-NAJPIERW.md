# Neapol PWA v9 — bezpieczny eksport `gm-v1`

Ta paczka jest **nakładką na istniejące repozytorium v9**. Nie zawiera starych plików `app.js`, `places.js`, `data.js` ani `sw.js`, więc nie może zastąpić późniejszych modułów aplikacji wersją v4.

## Zawartość

- `gm-export.js` — moduł eksportu tylko do odczytu.
- `export.html` — awaryjna, samodzielna strona eksportu na tej samej domenie.
- `index.html` — istniejący plik startowy z dodaną wyłącznie linią `<script src="gm-export.js?v=1"></script>`.

## Bezpieczne wdrożenie na GitHub Pages

1. **Nie usuwaj repozytorium i nie usuwaj obecnych plików v9.**
2. Rozpakuj ZIP.
3. W repozytorium GitHub wybierz **Add file → Upload files**.
4. Wgraj do katalogu głównego trzy pliki publiczne: `index.html`, `export.html`, `gm-export.js`. Pliki `README-NAJPIERW.md` i `.nojekyll` są opcjonalne.
5. Zatwierdź zmiany i odczekaj 1–2 minuty.
6. Otwórz w zwykłym Safari: `https://TWÓJ-LOGIN.github.io/NAZWA-REPO/export.html`.
7. Nie czyść danych Safari i nie usuwaj aplikacji przed zapisaniem oraz sprawdzeniem pliku JSON.

## Gdzie jest przycisk

- W zwykłej aplikacji: zakładka **Więcej** → karta **Eksport ocen Google**.
- Awaryjnie: bezpośrednio na stronie `export.html`.

## Co robi kod

- odczytuje wyłącznie `localStorage.getItem('gm-v1')`;
- sprawdza, czy zawartość jest poprawnym JSON-em;
- zapisuje dokładną zawartość `gm-v1` do pliku `.json`;
- na iPhonie używa systemowego menu udostępniania, aby można było wybrać **Zapisz w Plikach**;
- ma zapasową metodę pobrania pliku.

## Czego kod nie robi

- nie wywołuje `localStorage.setItem`, `removeItem` ani `clear`;
- nie usuwa i nie nadpisuje `gm-v1`;
- nie wysyła danych na serwer;
- nie łączy się z Google API;
- nie dotyka klucza API ani pozostałych ustawień aplikacji.

## Kontrola kopii

Po eksporcie w aplikacji **Pliki** sprawdź:

1. czy plik ma nazwę `neapol-google-oceny-gm-v1-….json`;
2. czy rozmiar jest większy niż 0 KB;
3. czy po dotknięciu pliku widać tekst zaczynający się od `{` albo `[`.

Dopiero wtedy traktuj eksport jako potwierdzoną kopię.
