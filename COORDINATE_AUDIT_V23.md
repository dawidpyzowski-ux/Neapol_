# Neapol PWA v23 — audyt i korekta współrzędnych

**Data audytu:** 11.12.2026  
**Baza:** `neapol-pwa-v22-github-pages.zip`  
**Zakres:** nocleg, 122 lokale GF, atrakcje, transport i stacje, kawiarnie, piekarnie, kultowe miejsca, TOP 20 oraz wszystkie punkty planu dni.

## Wynik

- Wszystkie **122 lokale GF** porównano z eksportem Google Places `neapol-google-oceny-gm-v1-2026-12-08T07-50-23-223Z.json`. Każdy identyfikator i każda para `lat/lng` była już zgodna z eksportem; nie było potrzeby zmiany tych 122 rekordów.
- Poprawiono współrzędne **39 odrębnych, wcześniej mapowanych miejsc** (63 wystąpienia w danych, bo część miejsc występuje w kilku widokach).
- Uzupełniono brakujące współrzędne **5 pozycji TOP 20**. Wszystkie 20 pozycji TOP 20 jest teraz na mapie.
- Master mapa zawiera **208 zagregowanych punktów** po scaleniu duplikatów. Wszystkie mają prawidłowy zakres współrzędnych.
- Osiem zapytań reprezentujących ulicę, obszar lub punkt bez jednoznacznego wejścia pozostawiono bez zmiany i oznaczono w popupie Master mapy jako **„współrzędne przybliżone”**.

Odległości poniżej są obliczone po geodezyjnej formule haversine i zaokrąglone do pełnych metrów.

## Nocleg

| Punkt | Zmiana | Nowe współrzędne | Źródło |
|---|---:|---|---|
| Largo Proprio d'Avellino 4 | 140 m | 40.852680, 14.257260 | położenie Palazzo Caracciolo di Avellino — Wikipedia; zgodność z rejonem placu w OpenStreetMap/Mapcarta |

## Kawiarnie, piekarnie i restauracje

| Punkt | Zmiana | Nowe współrzędne | Źródło |
|---|---:|---|---|
| Giovanni Scaturchio | 43 m | 40.848250, 14.254903 | Bing Places, dokładny adres Piazza San Domenico Maggiore |
| Gran Caffè Gambrinus | 20–82 m | 40.836667, 14.248333 | Wikipedia / punkt historycznego lokalu |
| Sfogliatella Mary | 112 m | 40.838490, 14.248490 | Bing Places, Galleria Umberto I 66 |
| Pasticceria Capparelli | 5 m | 40.850913, 14.257232 | Maptons / dane mapowe adresu Via dei Tribunali 327 |
| Pasticceria Bar Al Capriccio | 7 m | 40.854990, 14.262520 | OpenStreetMap przez Mapcarta |
| Antico Forno Attanasio | 49–164 m | 40.853184, 14.268955 | Bing Places, Vico Ferrovia 1 |
| Antica Pizzeria Di Matteo | 48 m | 40.851273, 14.258043 | Bing Places, Via dei Tribunali 94 |
| Pasticceria Poppella | 59 m | 40.857376, 14.253435 | Bing Places, Via Arena della Sanità 28 |
| Tandem Ragù – Via Paladino | 85 m | 40.848260, 14.256333 | Bing Places, Via Giovanni Paladino 51 |
| Mimì alla Ferrovia | 531 m | 40.853485, 14.267225 | Bing Places / oficjalny adres Via Alfonso d'Aragona 19 |
| Osteria della Mattonella | 183 m | 40.836640, 14.244073 | Bing Places, Via Giovanni Nicotera 13 |
| Chalet Ciro 1952 – Mergellina | 199 m | 40.826847, 14.220102 | Bing Places, Via Orazio / Mergellina |

## Atrakcje i transport

| Punkt | Zmiana | Nowe współrzędne | Źródło |
|---|---:|---|---|
| Lotnisko Napoli Capodichino | 173 m | 40.884444, 14.290833 | Wikipedia / współrzędne lotniska NAP |
| Krużganek Santa Chiara — wejście 49/C | 44 m | 40.846100, 14.253100 | strona dojścia Santa Chiara, punkt wejścia biletowego |
| Chiesa del Gesù Nuovo | 117 m | 40.847435, 14.251992 | dane mapowe adresu / Wikipedia |
| Via San Gregorio Armeno | 11 m | 40.850400, 14.257700 | OpenStreetMap / punkt ulicy |
| Napoli Sotterranea — Piazza San Gaetano 68 | 8 m | 40.851056, 14.256833 | oficjalna strona dojścia Napoli Sotterranea |
| Funicolare Centrale — Piazza Fuga | 268 m | 40.842490, 14.233700 | OpenStreetMap przez Mapcarta |
| Certosa di San Martino | 28 m | 40.843100, 14.241100 | Wikipedia / Bing Maps |
| Metro Vanvitelli | 222 m | 40.843890, 14.231940 | Wikipedia, stacja Vanvitelli |
| Largo Maradona | 382 m | 40.841380, 14.245110 | OpenStreetMap przez Mapcarta |
| Port'Alba | 85 m | 40.849400, 14.251800 | Wikipedia / Wikidata |
| Napoli Porta Nolana | 183 m | 40.849200, 14.269200 | Wikipedia / EAV |
| Pompei Scavi – Villa dei Misteri | 236–289 m | 40.748610, 14.481110 | Wikipedia, stacja Circumvesuviana |
| Palazzo dello Spagnolo | 120 m | 40.856794, 14.254397 | Wikipedia, Via Vergini 19 |
| Duomo di Napoli — Via Duomo 147 | 23 m | 40.852589, 14.259174 | Bing Maps, punkt adresowy |
| Metro Toledo | 25 m | 40.842487, 14.248911 | Bing Places / Wikipedia |
| Galleria Umberto I | 14 m | 40.838628, 14.249569 | Wikipedia |
| Castel dell'Ovo | 18 m | 40.828239, 14.247289 | Wikipedia |
| Metro Municipio | 75 m | 40.839700, 14.252200 | Wikipedia |
| Napoli Centrale | 78 m | 40.852303, 14.272092 | Wikipedia, stacja kolejowa |
| Porta Sirena, Paestum | 873 m | 40.421640, 15.013580 | OpenStreetMap przez Mapcarta |
| Stacja Paestum | 905 m | 40.421738, 15.014695 | Wikipedia, stacja kolejowa |
| Stacja Vietri sul Mare–Amalfi | 317 m | 40.674200, 14.727814 | Wikipedia / RFI |
| Villa Comunale di Salerno | 134 m | 40.678300, 14.754700 | publiczne dane mapowe miejsca |
| Stacja Salerno | 45 m | 40.675297, 14.772355 | Bing Places / RFI, Piazza Vittorio Veneto 30 |
| Napoli Piazza Garibaldi – L2 | 146 m | 40.852431, 14.270431 | Wikipedia, stacja L2 |
| Napoli Campi Flegrei | 89 m | 40.822500, 14.194722 | Wikipedia, stacja kolejowa |

## TOP 20 — wcześniej bez współrzędnych

| Punkt | Nowe współrzędne | Źródło |
|---|---|---|
| Hachi Ristorante Giapponese | 40.843315, 14.228090 | Bing Places, Via Luca Giordano 33 |
| Pizzeria Pellone | 40.856130, 14.274039 | Bing Places, Via Nazionale 93 |
| La Lazzara Trattoria e Pizzeria | 40.840380, 14.254380 | Bing Places, Piazza Francese 9 |
| Pizzeria Brandi | 40.836650, 14.246799 | Bing Places, Salita Sant'Anna di Palazzo 1 |
| Pizzeria Porzio | 40.840900, 14.198463 | Bing Places, Via Cornelia dei Gracchi 27 |

## Punkty pozostawione jako przybliżone

Nie znaleziono jednego, jednoznacznego punktu wejścia albo cel sam jest ulicą/obszarem. Współrzędne pozostały bez zmian, a popup Master mapy pokazuje ostrzeżenie:

1. Via dei Tribunali, Napoli.
2. Funicolare Centrale Augusteo, Napoli — różne źródła wskazują punkt peronu, wejście lub cały kompleks.
3. Gran Cono del Vesuvio, Ercolano — dwa punkty logistyczne Quota 1000 w planie.
4. Piazza Esedra, Pompei.
5. Wejście „Scavi di Pompei ingresso Piazza Esedra”.
6. Via Magna Grecia, Capaccio Paestum.
7. Corso Umberto I, Vietri sul Mare.
8. Corso Vittorio Emanuele, Salerno.

## Źródła i zasada rozstrzygania

1. **Lokale GF:** wyłącznie dostarczony eksport Google Places (122/122 zgodne).
2. **Firmy i lokale:** Bing Places lub jednoznaczny punkt adresowy; przy konflikcie nazwa i pełny adres musiały pasować.
3. **Stacje i zabytki:** Wikipedia/Wikidata, oficjalne strony i RFI/ANM; dla obiektów OSM — OpenStreetMap przez Mapcarta.
4. **Brak jednoznacznego potwierdzenia:** brak zmiany i jawne oznaczenie „współrzędne przybliżone”.

Nie zmieniono ocen, opisów, filtrów, sortowania, planu, godzin, statusów GF ani zawartości folderu `icons`.
