# Neapol PWA v22 – wdrożenie na GitHub Pages

## Co dodano

- **Master mapa** dostępna w zakładce `Mapa` przez przełącznik `🧭 Master mapa`.
- Jeden widok wszystkich punktów, które już miały współrzędne w v21: nocleg, atrakcje, kawiarnie, restauracje, lokale bezglutenowe, piekarnie oraz transport i logistykę.
- Filtry kategorii z licznikami, przyciski `Zaznacz wszystko` i `Wyczyść`.
- Odrębne kolory i ikony pinezek dla każdej kategorii.
- Klikalny popup każdego punktu z linkami do Google Maps i trasy pieszej.
- Przycisk `Pokaż moją lokalizację`, okrąg dokładności GPS i możliwość ukrycia pozycji.
- Zapamiętywanie wybranych filtrów w `localStorage`.

Master mapa nie dodaje ani nie zgaduje nowych współrzędnych. Łączy wyłącznie punkty obecne w danych v21. Powtarzające się miejsca są scalane, a lokal może należeć do kilku filtrów, np. `Bez glutenu` i `Restauracje`.

## Aktualizacja

1. Rozpakuj `neapol-pwa-v22-github-pages.zip`.
2. Wgraj całą zawartość do katalogu publikowanego przez GitHub Pages i nadpisz istniejące pliki.
3. **Nie usuwaj folderu `icons`**. Tak jak w v21 ikony są celowo pominięte w ZIP-ie i pozostają bez zmian w repozytorium.
4. Otwórz aplikację online w Safari i odśwież stronę.
5. Zamknij i ponownie uruchom PWA, aby service worker pobrał cache `napoli-v22-master-map`.
6. Sprawdź `Więcej → Wersja aplikacji: v22`.

Nie usuwaj PWA ani danych Safari. Check-iny, ustawienia i dane importowane są przechowywane w `localStorage`; aktualizacja plików ich nie kasuje.

## Szybka kontrola

- `Mapa → Mapa dnia` nadal pokazuje mapę wybranego dnia oraz trasę.
- `Mapa → Master mapa` pokazuje 207 unikalnych punktów przy zaznaczeniu wszystkich filtrów.
- Liczniki filtrów: nocleg 1, atrakcje 26, kawiarnie 34, restauracje 98, bez glutenu 122, piekarnie 40, transport i logistyka 16. Kategorie nakładają się, więc ich suma jest większa od liczby unikalnych punktów.
- `Zaznacz wszystko` przywraca pełny widok.
- Kliknięcie pinezki pokazuje nazwę, kategorie, źródła w aplikacji, Google Maps i trasę.
- Przycisk lokalizacji działa na GitHub Pages przez HTTPS po udzieleniu zgody przeglądarce.
- `Bez glutenu` nadal zawiera 122 lokale.
- Plan, mapy dni, Transport Assistant, TOP 20, kultowe miejsca, kawa, Karta Celiaka, ważne informacje, pogoda, check-iny oraz import/eksport pozostają bez zmian funkcjonalnych.
