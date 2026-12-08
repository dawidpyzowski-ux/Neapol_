# Neapol PWA v14 – sortowanie GF i restauracje obok mnie

Ta paczka jest pełną wersją aplikacji zbudowaną bezpośrednio na v13. Zachowuje 122 lokale GF, dane FMGF i Google zapisane offline, TOP 20 Google, poprawki map z v12, plan, przewodniki, check-iny oraz import/eksport ocen.

## Co zmieniono

- Przywrócono sortowanie lokali bezglutenowych:
  - ocena Google malejąco,
  - liczba opinii Google malejąco,
  - ocena FMGF malejąco,
  - liczba ocen FMGF malejąco,
  - ocena bezpieczeństwa FMGF malejąco,
  - liczba ocen bezpieczeństwa malejąco,
  - najbliżej mnie,
  - nazwa A–Z.
- Dodano moduł „Restauracje obok mnie” w zakładce „Bez glutenu”.
- Dodano promienie 500 m, 1 km, 2 km, 5 km, 10 km, 25 km i „Bez limitu”.
- Pozycja użytkownika jest pokazana na mapie jako niebieski punkt wraz z okręgiem dokładności GPS.
- Odległość od użytkownika jest wyświetlana na kartach lokali.
- Lokalizacja nie jest zapisywana w localStorage ani wysyłana przez aplikację; działa tylko w pamięci bieżącej sesji.

## Aktualizacja GitHub Pages

1. Rozpakuj ZIP.
2. W repozytorium GitHub wgraj całą zawartość paczki i zaakceptuj nadpisanie plików o tych samych nazwach.
3. Nie usuwaj repozytorium. Dane check-inów i importowane dane Google są zapisane w pamięci przeglądarki dla tego samego adresu strony.
4. Odczekaj 1–2 minuty po wdrożeniu.
5. Zamknij PWA na iPhonie i otwórz ją ponownie. W razie potrzeby powtórz to drugi raz, aby nowy service worker przejął aplikację.
6. W zakładce „Więcej” sprawdź napis „Wersja aplikacji: v14”.

## Jak używać lokalizacji

1. Otwórz „Bez glutenu”.
2. Naciśnij „Pokaż moją lokalizację”.
3. Zezwól aplikacji na dostęp do lokalizacji.
4. Wybierz promień wyszukiwania. Lista automatycznie przełączy się na sortowanie „Najbliżej mnie”.
5. Możesz potem wybrać dowolne inne sortowanie, zachowując filtr promienia.

Lokalizacja wymaga HTTPS; GitHub Pages spełnia ten warunek. Bez internetu nadal działają zapisane dane i interfejs, ale pobranie bieżącej pozycji oraz kafelków mapy może zależeć od ustawień iPhone’a i dostępności sieci.