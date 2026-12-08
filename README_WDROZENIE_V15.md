# Neapol PWA v15 - filtry rodzaju miejsca i specjalnosci

Ta paczka jest pelna wersja aplikacji zbudowana bezposrednio na v14. Zachowuje 122 lokale GF, wszystkie dotychczasowe filtry i sortowania, lokalizacje i promien, mapy z poprawkami v12, TOP 20 Google, dane FMGF i Google zapisane offline, plan, przewodniki, check-iny oraz import/eksport ocen.

## Co dodano

### 1. Filtr "Rodzaj miejsca"

Jeden lokal moze nalezec do kilku kategorii. Dostepne sa:

- Pizzeria
- Restauracja / trattoria
- Kawiarnia / brunch
- Cukiernia / desery
- Piekarnia
- Lodziarnia
- Street food / na wynos
- Bar / pub
- Sklep GF
- Healthy / vegan / bowl
- Nocleg z opcja GF
- Inne

### 2. Filtr "Na co mamy ochote?"

- Pizza GF
- Makaron / risotto
- Slodkie / wypieki
- Lody
- Pieczywo / focaccia
- Fritti / smazone
- Kawa
- Piwo GF
- Sniadanie / brunch
- Owoce morza
- Kanapki / burgery
- Bowle / salatki

Oba nowe filtry dzialaja lacznie z istniejacymi filtrami poziomu bezpieczenstwa GF i obszaru, a takze z sortowaniem, lokalizacja i promieniem.

### 3. "Z czego slynie / co warto sprawdzic"

Na kazdej karcie lokalu pojawila sie krotka informacja o specjalnosci. Dla 27 miejsc opisanych recznie wykorzystano istniejacy research i opisy zrodlowe. Dla pozostalych lokali informacje pochodza z zapisanych pozycji menu i wskazan Find Me Gluten Free. Eksport Google zapisany w aplikacji zawiera srednia ocene, liczbe opinii, status i wspolrzedne, ale nie tresc recenzji - dlatego aplikacja nie przedstawia automatycznie wywnioskowanych dan jako cytatow z opinii Google.

## Zachowane elementy v14

- 122 unikalne lokale GF i ich stale identyfikatory
- wszystkie sortowania Google i FMGF
- wyszukiwanie restauracji obok mnie
- promienie od 500 m do 25 km oraz bez limitu
- lokalizacja uzytkownika na mapie
- filtry poziomu GF i obszaru
- check-iny, TOP 20 Google, kultowe miejsca i smaki
- import/eksport ocen Google
- poprawki map, lokalny Leaflet i zapasowy podklad

## Aktualizacja GitHub Pages

1. Rozpakuj ZIP.
2. Wgraj cala zawartosc paczki do obecnego repozytorium i nadpisz pliki o tych samych nazwach.
3. Nie usuwaj repozytorium ani danych witryny/PWA - check-iny i zaimportowane oceny sa zapisane dla tego samego adresu strony.
4. Odczekaj 1-2 minuty.
5. Otworz aplikacje online w Safari, zamknij ja z przelacznika aplikacji i uruchom ponownie. W razie potrzeby powtorz drugi raz, aby nowy service worker przejal aplikacje.
6. W zakladce "Wiecej" sprawdz napis "Wersja aplikacji: v15".
