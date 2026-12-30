# O co wam qrwa chodzi?

Animowane rolki o absurdach z aplikacji randkowych. Bez kamery i montażysty: tekst, głos, dźwięk i obraz powstają z kodu (Remotion, Python, ElevenLabs). Wynik to film 1080 × 1920, 30 kl./s, gotowy na Instagram, TikToka i Shorts.

Zasady kanału, ton i to, czego nie robimy: [CLAUDE.md](CLAUDE.md).

## Nowy odcinek

```
npm run nowy "Pies kolegi"
```

Powstaje folder `odcinki/02-pies-kolegi` z działającym przykładem. Dalej podmieniasz w nim cztery pliki:

| Krok | Plik | Potem |
|---|---|---|
| 1. Pomysł scena po scenie, do akceptacji | `STORYBOARD.md` | |
| 2. Kto co mówi, z jaką emocją i pauzą | `kwestie.mjs` | `npm run glos 02` |
| 3. Kiedy co się dzieje i jaki słychać dźwięk | `dzwiek.py` | `npm run dzwiek 02` |
| 4. Co widać | `sceny.js` | `npm run studio` |
| 5. Film i okładka | | `npm run film 02` |

Opis do publikacji i przypięty komentarz są w `OPIS.md`.

Z Claude Code wystarczy otworzyć ten folder i wkleić rozmowę albo pomysł. Zasady i kolejność pracy Claude czyta z `CLAUDE.md`.

## Polecenia

| Polecenie | Co robi |
|---|---|
| `npm run nowy "Tytuł"` | zakłada odcinek z szablonu |
| `npm run glos 02` | nagrywa tylko kwestie, w których zmienił się tekst, i układa dźwięk |
| `npm run ujecia 02 3b "[furious]"` | nagrywa kilka wersji jednej kwestii do wyboru |
| `npm run wybierz 02 3b 2` | bierze wybraną wersję do filmu |
| `npm run mowa 02` | sprawdza, czy lektor przeczytał to, co miał |
| `npm run dzwiek 02` | układa dźwięk od nowa bez nagrywania |
| `npm run efekty` | nagrywa brakujące efekty z `dzwieki/opisy.mjs` |
| `npm run klatki 02 10 95` | zapisuje wskazane klatki; bez numerów 20 klatek z całości i okładkę |
| `npm run studio` | podgląd w przeglądarce, z dźwiękiem |
| `npm run film 02` | renderuje film i okładkę do folderu odcinka, sprawdza głośność i zgodność z dźwiękiem |
| `npm run typy` | szuka literówek i brakujących importów w scenach |

## Czego potrzeba

- Node.js 20 lub nowszy
- Python 3 z numpy: `pip install numpy`
- ffmpeg dostępny z terminala
- klucz ElevenLabs, tylko do nagrywania: zmienna `ELEVENLABS_API_KEY` albo plik wskazany w `ELEVENLABS_ENV` (domyślnie `~/.guru/elevenlabs.env`). Klucz nigdy nie trafia do repo.

Pierwsze uruchomienie: `npm ci`. Przeglądarkę do renderowania Remotion pobiera sam za pierwszym razem.

## Co gdzie jest

```
silnik/      wspólne dla wszystkich odcinków
  postac.js    prowadzący: miny, usta, popiół, pasek cenzury
  bohaterka.js bohaterka: te same miny i usta, do tego okulary i filtr z psem
  norbert.js   Norbert z odcinka 2, w odcinku 3 kolega z autem
  obsada.js    postacie z odcinków 4–8: Igor, Damian, Karolina, mama, babcia, pies, Hubert, duch byłej, kelner, Magda, i dodatki na głowę
  miejsca.js   restauracja, stół z obrusem, świeca, kieliszek, dłoń, mały telefon
  przejscia.js kaseta „Cofnijmy się”
  rysunki.js   dymki, napisy, telefon z „cringerem”, tła, ruch, kamera
  wybuch.js    eksplozja, znak rozpoznawczy kanału
  pytanie.js   zakończenie „Komu tu odwaliło?” z pętlą
  scena.js     łączy sceny z osią czasu i ruchem ust
dzwieki/     efekty i ich opisy
odcinki/     jeden folder na odcinek, _szablon to wzór dla nowych
skrypty/     polecenia z tabeli wyżej
src/         wejście Remotion, odcinki znajduje samo
```

Jak to działa: `skrypty/uloz.py` skraca pauzy w nagraniach, układa je na osi czasu, wkleja jęk w przekleństwa, dodaje efekty i zapisuje `os.json`. Sceny czytają z niego wszystkie czasy i kształt ust, więc po zmianie tekstu obraz sam przesuwa się za głosem.

## Czego nie ma w repo

Gotowych filmów (`*.mp4`), miksów i folderu `lokalne/` z próbkami. Film i miks odtworzysz poleceniem `npm run film 01`.
