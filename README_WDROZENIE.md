# Neapol PWA v11 – TOP 20 Google + status GF

To jest **nakładka aktualizacyjna** na obecną aplikację. Nie zawiera `index.html`, ikon, importera ani eksportera ocen, aby ich nie nadpisać.

## Co dodano

- trzeci, osobny widok w `Jedzenie`: **📈 Top 20 Google**;
- dokładnie 20 lokali, posortowanych malejąco według liczby opinii;
- numer rankingu, średnia Google, liczba opinii, adres, mapa i nawigacja;
- osobny status bezglutenowości oparty wyłącznie na danych już obecnych w aplikacji;
- trzy jednoznaczne statusy GF:
  - osobny piec / kuchnia GF,
  - niepotwierdzone / nie dla celiaka,
  - brak danych w aplikacji;
- osobna lista odwiedzonych lokali (`googleTop20Done`) – nie zmienia check-inów, spróbowanych produktów ani ocen Google;
- podniesiony cache service workera do `napoli-v11-top20`.

## Ważna korekta po audycie

Ponowna kontrola wykazała, że poprzednia wersja rankingu nie była w pełni poprawna przy dolnej granicy TOP 20:

- dodano **Concettina ai Tre Santi**;
- **Pizzeria Trianon** (6 272 opinii) jest obecnie tuż poza TOP 20, za **Pizzerią Porzio** (≈6,3 tys.).

Pełna tabela i metodologia znajdują się w `TOP20_AUDIT.md`.

## Wdrożenie na GitHub Pages

1. Nie usuwaj repozytorium ani żadnych obecnych plików.
2. Zachowaj eksport JSON z ocenami jako kopię bezpieczeństwa.
3. Wgraj do katalogu głównego repozytorium i nadpisz tylko:
   - `app.js`
   - `places.js`
   - `style.css`
   - `sw.js`
4. Nie nadpisuj `index.html`, `manifest.json`, ikon, `data.js`, `gm-import.js`, `gm-export.js` ani `export.html`.
5. Odczekaj 1–2 minuty po commitcie.
6. Otwórz aplikację online, zamknij ją całkowicie i uruchom ponownie.
7. Wejdź w **Jedzenie → 📈 Top 20 Google**.

Jeżeli nadal widać starą wersję, otwórz stronę w Safari, odśwież ją i ponownie uruchom PWA. Nie czyść danych witryny – nie jest to potrzebne.

## Testy wykonane przed spakowaniem

- składnia `app.js`, `places.js` i `sw.js`;
- 20 unikalnych pozycji i ciągłość rankingu 1–20;
- malejąca liczba opinii;
- zgodność 7 dokładnych rekordów z eksportem Google Places;
- brak zmian w `data.js`, `index.html`, `manifest.json`, ikonach i modułach importu/eksportu.
