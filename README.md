# Neapol 11–16.12.2026 – PWA v16

Wersja v16 została zbudowana bezpośrednio na pełnej bazie v15. Zachowuje 122 lokale GF, dane FMGF i Google, wszystkie filtry i sortowania, GPS, mapy z okrągłymi pinezkami, TOP 20, check-iny, import/eksport JSON, plan sześciu dni i przewodniki.

## Co dodano w v16

- Transport Assistant w `Więcej → Transport Assistant` oraz przy odpowiednich przejazdach w planie.
- Poprawiony sobotni wjazd na Vomero i powrót:
  - wjazd: Funicolare Centrale Augusteo → Piazza Fuga, z Metro L1 Dante → Vanvitelli jako planem B;
  - powrót: Metro L1 Vanvitelli → Toledo;
  - zamknięta Funicolare Montesanto nie jest już używana; jako rezerwa pokazana jest Navetta Montesanto.
- Rozkłady i statusy: Alibus, Metro L1, funikulary, Circumvesuviana, EAV 808 oraz pociągi Napoli–Paestum–Salerno.
- Wszystkie dane transportowe są dostępne offline; linki prowadzą do bieżących komunikatów operatorów.

## Aktualizacja GitHub Pages

1. Rozpakuj ZIP.
2. Wgraj całą zawartość paczki do obecnego repozytorium i nadpisz pliki o tych samych nazwach.
3. **Nie usuwaj folderu `icons` z repozytorium.** Ikony nie są częścią tej paczki i mają pozostać bez zmian.
4. Nie zmieniaj adresu GitHub Pages – check-iny, filtry i zaimportowane oceny są zapisane dla obecnego adresu w `localStorage`.
5. Po wdrożeniu odczekaj 1–2 min, otwórz aplikację online i uruchom ją ponownie.
6. W zakładce `Więcej` sprawdź napis `Wersja aplikacji: v16`.

Szczegóły wdrożenia i kontroli regresji: `README_WDROZENIE_V16.md`.
