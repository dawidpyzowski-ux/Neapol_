# Neapol PWA v20 – wdrożenie na GitHub Pages

## Co dodano

- Mapa w widoku `Jedzenie → ☕ Kawa → 🥐 Rano koło domu`, z noclegiem i 7 punktami piekarniczo-cukierniczymi.
- Ocena Google i liczba opinii przy kartach kawiarni i piekarni, ale tylko tam, gdzie udało się potwierdzić oba pola.
- Data snapshotu i klikalne źródło przy każdej potwierdzonej ocenie.
- Jawny komunikat „brak potwierdzonego snapshotu” zamiast zgadywania.
- Nowy widok `📍 Kawiarnie obok`: 5 dobrych miejsc w krótkim spacerze od Largo Proprio d'Avellino 4, z oceną Google co najmniej 4,2, ułożonych malejąco według liczby opinii.
- Osobna mapa pobliskich kawiarni z trasą pieszą z noclegu.

## Stan ocen

Snapshot: 10.12.2026. Wyjątek: Leopoldo Cafebar – Senza Glutine korzysta z zapisanego eksportu Google Maps z 08.12.2026. Oceny i liczby opinii mogą zmieniać się po wydaniu paczki. Źródła pośrednie opisane na kartach pokazują oddzielną sekcję Google; przycisk `Google Maps` otwiera bieżącą kartę lokalu.

Dla Antica Pasticceria Carraturo dal 1837 nie wpisano liczby ani średniej, ponieważ nie udało się potwierdzić obu wartości w jednym wiarygodnym snapshotcie. Aplikacja kieruje bezpośrednio do Google Maps.

## Wdrożenie

1. Rozpakuj ZIP w katalogu publikowanym przez GitHub Pages.
2. Nadpisz istniejące pliki.
3. Nie usuwaj folderu `icons`; ikony pozostają bez zmian i nie są częścią ZIP-u.
4. Otwórz stronę online w Safari i odśwież ją.
5. Zamknij i ponownie uruchom PWA.
6. Sprawdź `Więcej → Wersja aplikacji: v20`.

Nie usuwaj aplikacji ani danych Safari. Check-iny i importowane dane pozostają w `localStorage`.

## Szybki test

- `Jedzenie → ☕ Kawa → 🥐 Rano koło domu`: widoczna mapa, nocleg i 7 punktów.
- `Jedzenie → ☕ Kawa → 📍 Kawiarnie obok`: 5 kart i mapa.
- Karty pokazują `⭐ Google`, liczbę opinii, datę snapshotu i źródło; Carraturo pokazuje brak potwierdzonego snapshotu.
- `Bez glutenu`: 122 lokale; filtry, sortowania, GPS i mapa bez zmian.
- `Więcej`: Transport Assistant, Karta Celiaka, ważne informacje, pogoda/Wezuwiusz i wersja v20.
