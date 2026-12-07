# Neapol 11–16.12.2026 – aplikacja na iPhone (PWA) – wersja 9

## WAŻNE – aktualizacja repozytorium (naprawa mapy)
1. W repozytorium na GitHubie **usuń stare pliki** (albo załóż nowe repozytorium) – zwłaszcza stary folder `vendor`.
2. **Add file → Upload files** → przeciągnij WSZYSTKIE pliki z tego folderu:
   `index.html, app.js, data.js, places.js, style.css, sw.js, manifest.json, leaflet.js, leaflet.css, .nojekyll, README.md` + folder `icons`.
   Plik `.nojekyll` jest ukryty – na Macu pokaż go skrótem Cmd+Shift+. (kropka). Jeśli go nie wgrasz, aplikacja i tak zadziała.
3. **Commit changes**, odczekaj 1–2 min.
4. Sprawdź w przeglądarce: `https://TWOJ-LOGIN.github.io/neapol/leaflet.js` – musi wyświetlić kod (nie błąd 404).
5. Na iPhonie: zamknij aplikację i otwórz ponownie (czasem 2×). Na dole zakładki „Więcej” powinno być: „Wersja aplikacji: v9”.
   Jeśli nadal stara wersja: Ustawienia → Safari → Zaawansowane → Dane witryn → usuń github.io, potem dodaj aplikację ponownie do ekranu początkowego.

## Co nowego w v7
- Naprawione mapy: biblioteka map w głównym folderze + automatyczne pobranie z CDN, gdy plik lokalny nie działa; zapasowy podkład mapy.
- 🌾 Bez glutenu: 27 miejsc (6× 100% GF, 10× osobny piec / kuchnia), filtry wg poziomu bezpieczeństwa i dzielnicy, lista miejsc do unikania.
- 🍕 Jedzenie → „Kultowe miejsca”: 20 legendarnych adresów (TasteAtlas, 50 Top Pizza, Gambero Rosso), z oznaczeniem, czy żona też zje.

### Co nowego w v7
- Baza v4 bez zmian (plan, przewodnik dnia, mapy, smaki, kultowe miejsca, Więcej).
- Bez glutenu: 58 lokali (+31 z list Find Me Gluten Free), przy lokalach dane FMGF: liczba opinii, ocen bezpieczeństwa, dedicated, menu GF, zabezpieczenia, listy, link do FMGF.
- Nowe filtry: „FMGF dedicated”, „Neapol – poza centrum”, „Kampania (poza trasą)”.

### Co nowego w v7
- Naprawiona mapa: podkład CARTO zaczął wymagać klucza API („API KEY REQUIRED”) – teraz OpenStreetMap + zapasowo Esri. Stary cache kafelków jest czyszczony automatycznie.
- Bez glutenu: komplet 113 lokali z 4 list FMGF (+9 z innych źródeł = 122), przy każdym: średnia gwiazdek, liczba opinii, średnia serduszek, liczba ocen bezpieczeństwa, dedicated, menu GF, cena, kategoria, pozycje GF, cytat z opinii, miejsce na listach.
- Sortowanie: bezpieczeństwo / liczba opinii / ocena.

### Co nowego w v8
- Wszystkie lokale bezglutenowe na mapie: 54 z ustalonymi współrzędnymi, pozostałe są lokalizowane automatycznie z adresu przy pierwszym uruchomieniu (ok. 1,5 min, raz; wynik zapisuje się w telefonie). Pinezki ustalone z adresu mają przerywaną obwódkę.

### Co nowego w v9 – oceny z Google Maps
Przy każdym lokalu bezglutenowym: średnia ocena Google, liczba ocen, status (np. zamknięty na stałe), link do karty Google Maps; sortowanie po ocenie i liczbie ocen. Dodatkowo dokładne pinezki z Google.

**Jak uzyskać klucz Google API (ok. 10 min, jednorazowo):**
1. Wejdź na https://console.cloud.google.com/ → utwórz projekt (np. „Neapol”).
2. Billing → podepnij kartę (wymagane przez Google; przy ok. 120 zapytaniach mieścisz się w darmowym limicie miesięcznym).
3. APIs & Services → Library → włącz **Maps JavaScript API** oraz **Places API (New)**.
4. APIs & Services → Credentials → Create credentials → API key.
5. Edytuj klucz → Application restrictions: **Websites** → dodaj `https://TWOJ-LOGIN.github.io/*`; API restrictions: tylko te dwa API.
6. W aplikacji: Więcej → „Oceny z Google Maps” → wklej klucz → „Zapisz i pobierz oceny” (ok. 1 min).
Klucz zapisuje się tylko w telefonie. Oceny zapisują się w pamięci – później działają bez internetu.
