# Neapol PWA v17 – wdrożenie

Baza: kompletna paczka v16 z OneDrive, zbudowana wcześniej na dostarczonych plikach v15. Wersja v17 nie jest odtworzeniem starszej aplikacji.

## Pliki v17

Najważniejsze zmiany są w: `data.js`, `places.js`, `transport.js`, `guides.js`, `app.js`, `style.css`, `index.html`, `sw.js`.

## Cache i odświeżenie

Service worker używa cache `napoli-v17-guides-vietri-stadium`. Wszystkie zmienione pliki mają parametr wersji v17. Folder `icons` pozostaje w istniejącym repozytorium i nie jest dołączony do ZIP, tak jak w paczce v16.

## Walidacja danych

- GF: 122 pozycje.
- Kultowe: 21 pozycji, w tym Januarius.
- TOP 20 Google: 20 pozycji.
- Michelin: 6 unikalnych potwierdzonych lokali w audytowanych listach po dodaniu Januarius; pozostałe oznaczono jako „niepotwierdzone”, bez zgadywania.
- Gault&Millau Italia: brak opublikowanej selekcji przed premierą pierwszej włoskiej edycji w styczniu 2027.
