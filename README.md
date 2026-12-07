# Neapol PWA v5

## Publikacja na GitHub Pages

1. Rozpakuj ZIP.
2. W repozytorium GitHub usuń stare pliki aplikacji i wgraj **całą zawartość folderu `neapol-pwa-v5`** do katalogu publikowanego przez GitHub Pages.
3. Poczekaj na zakończenie wdrożenia Pages.
4. Otwórz `.../service-worker.js` oraz `.../places.js`, by potwierdzić brak błędu 404.
5. Na iPhonie zamknij aplikację, otwórz ponownie i odśwież. W zakładce „Więcej” musi być `Wersja aplikacji: v5`.

## Co jest w wersji 5

- 52 lokale w zakładce „Bez glutenu”: unia wpisów publicznie widocznych na czterech wskazanych listach Find Me Gluten Free oraz lokale zachowane z v4.
- Pola FMGF: liczba opinii, liczba ocen bezpieczeństwa, dedicated GF, kategoria, cena, zgłoszone menu, zabezpieczenia, komentarz, link do profilu.
- FMGF nie udostępnia liczbowych średnich smaku/bezpieczeństwa w publicznej warstwie tekstowej użytej do pobrania danych. Pola średnich celowo mają `—`; aplikacja nie zgaduje wartości.
- Konkretne linki Google Maps są zbudowane z pełnej nazwy i adresu lokalu.
- Filtry, mapa, zapisywane lokalnie check-iny, pełny plan podróży i 20 kultowych lokali.
- Awaryjny tryb bez mapy: lista i linki Google Maps działają nawet wtedy, gdy Leaflet lub kafelki OSM nie wczytają się.

## Ważne

Oceny, liczby i statusy FMGF są dynamiczne; stan danych: 7.12.2026. Dla celiaka zawsze potwierdź aktualny sposób przygotowania bez glutenu i ryzyko zanieczyszczenia krzyżowego.
