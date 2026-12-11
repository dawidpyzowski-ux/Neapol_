# Neapol 11–16.12.2026 – PWA v21

Wersja v21 została zbudowana bezpośrednio na kompletnej paczce `neapol-pwa-v20-github-pages.zip`. Poza opisaną niżej kartą specialty coffee i zmianą numeru wersji pliki danych planu, lokali GF, przewodników oraz transportu pozostały bez zmian.

## Zmiany v21

- Nowy widok `Jedzenie → ☕ Kawa → 🫘 Specialty i przelew`.
- 5 sprawdzonych kawiarni specialty w Neapolu: Diaz Microtorrefazione, Zero, Caffè Sansone, Ventimetriquadri i Blue Turtle.
- Przy każdym miejscu: adres, Google Maps, trasa z noclegu, godziny, szacowana odległość, opis specialty, status kawy przelewowej oraz potwierdzone metody.
- 4 miejsca mają potwierdzoną konkretną metodę przelewową: V60, Chemex, AeroPress, French press, cuccumella lub cold brew/drip zależnie od lokalu. Blue Turtle ma potwierdzoną kawę filtrowaną, ale bez publicznie wskazanego drippera.
- Osobna mapa z okrągłymi pinezkami dla wszystkich 5 miejsc i pinezką noclegu.
- Oceny Google są pokazane wyłącznie ze wskazanym źródłem i datą snapshotu; dostępność konkretnego ziarna i metody należy potwierdzić przy barze.
- Cache service workera: `napoli-v21-specialty-pourover`.

Pełny audyt nowych danych znajduje się w `SPECIALTY_COFFEE_AUDIT.md`.

Wersja v20 została zbudowana bezpośrednio na kompletnej paczce `neapol-pwa-v19-github-pages.zip`. Zachowano 122 lokale GF, dane FMGF i Google, filtry, sortowania, GPS, mapy, TOP 20, check-iny, import/eksport JSON, plan sześciu dni, Transport Assistant, Kartę Celiaka, ważne informacje, pogodę i oznaczenia przewodników/nagród.

## Zmiany v20

- Mapa 7 piekarni i cukierni w widoku `Rano koło domu`.
- Ocena Google i liczba opinii na kartach kawiarni i piekarni, razem z datą snapshotu i źródłem; brakujące dane są oznaczone zamiast zgadywane.
- Nowy widok `Kawiarnie obok`: 5 dobrych lokali w krótkim spacerze od noclegu, próg Google ≥ 4,2, kolejność według liczby opinii.
- Mapa pobliskich kawiarni i bezpośrednia trasa piesza z Largo Proprio d'Avellino 4.
- Nowy cache service workera: `napoli-v20-coffee-ratings-maps`.

## Zmiany v19

- Nowa karta `Jedzenie → ☕ Kawa` bez dodawania kolejnej pozycji do dolnego menu.
- 14 sprawdzonych punktów kawowych w obszarach planu: Centro Storico, Vomero, Toledo/Plebiscito, Lungomare, Pompeje, Paestum, Vietri sul Mare i Salerno.
- Osobny widok `🥐 Rano koło domu`: 7 piekarni/cukierni przy Largo Proprio d'Avellino 4, z godzinami, ofertą słodką/wytrawną, linkiem do Google Maps i trasą pieszą z noclegu.
- Rozbieżne albo niepotwierdzone godziny są oznaczone wprost; aplikacja nie uzupełnia ich domysłem.
- Ikony pozostają bez zmian i nie są częścią ZIP-u.

## Zmiany v17

- Poniedziałek: Cappella Sansevero 9:30, status **bilety kupione**, MANN 10:30–13:30.
- Wtorek: Paestum 9:30–13:30 → Vietri sul Mare 15:00–17:00 → Salerno 17:30–21:00.
- Środa: spacer zewnętrzny wokół Stadio Diego Armando Maradona; L2 Piazza Garibaldi ↔ Campi Flegrei; Pio Monte usunięte tylko z planu tego dnia.
- Transport: rozkłady offline, pierwsze/ostatnie kursy i częstotliwość dla dnia powszedniego/weekendu, jeden przycisk odjazdów na żywo konkretnej stacji i instrukcja zakupu biletu.
- Januarius dodany wyłącznie do „Kultowych miejsc”, z ostrzeżeniem GF i informacją o zamknięciu we wtorki.
- Michelin: plakietki przy kartach i pełna tabela audytu w `Więcej`; potwierdzone wpisy mają link do oficjalnej karty.
- Gault&Millau Italia: brak oznaczeń restauracji, ponieważ pierwsza włoska edycja jest zapowiedziana na styczeń 2027; stan na 10.12.2026.

## Wdrożenie na GitHub Pages

1. Rozpakuj ZIP.
2. Wgraj całą zawartość do katalogu publikowanego przez GitHub Pages i nadpisz istniejące pliki.
3. Nie usuwaj istniejącego folderu `icons` w repozytorium – zgodnie z bazą v16 ikony pozostają bez zmian i nie są częścią tej paczki.
4. Po wdrożeniu otwórz stronę w Safari online, odśwież ją i uruchom PWA ponownie. Nie usuwaj PWA ani danych Safari – zapisane check-iny i importy są w `localStorage`.

## Kontrola

- `Więcej` pokazuje `v20`.
- `Bez glutenu` pokazuje dokładnie 122 lokale.
- `Kultowe miejsca` zawiera Januarius i łącznie 21 pozycji.
- Poniedziałek: Sansevero 9:30, MANN 10:30.
- Wtorek zawiera Vietri sul Mare.
- Środa zawiera stadion i dwa przejazdy L2.
- Przy przejazdach są odjazdy na żywo i instrukcje biletowe.
- W `Więcej` jest tabela Michelin/Gault&Millau.
- `Jedzenie → ☕ Kawa` pokazuje trzy widoki: `Kultowe kawiarnie`, `Rano koło domu` i `Kawiarnie obok`.
- `Rano koło domu` zawiera mapę 7 piekarni/cukierni, a `Kawiarnie obok` mapę 5 wyselekcjonowanych kawiarni.


## Zmiany v18

Zobacz `README_WDROZENIE_V18.md`. Plan sześciu dni nie został zmieniony.
