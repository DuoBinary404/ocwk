# Kanał „O co wam qrwa chodzi?”

Animowane rolki na Instagram (te same na TikToka i Shorts) o kuriozalnych sytuacjach z Tindera i Badoo. Śmieszy to, jak ludzie się nie rozumieją. Obrywa się obu płciom, to nie jest kanał nienawiści do nikogo.

- **Cel:** zasięg i zabawa. Widz ma się pokłócić w komentarzach i dorzucić swoją historię.
- **Odbiorca:** 25–38 lat, na aplikacjach albo świeżo po.
- **Rytm:** 2 rolki tygodniowo. Zgłoszenia historii na razie tylko w komentarzach.
- **Pisownia:** nazwa zawsze przez „qrwa”.

## Jak powstaje odcinek

1. Dostajesz historię, zrzuty rozmowy albo pomysł. Wybierz najlepsze momenty, podkręć napięcie, skróć.
2. `npm run nowy "Tytuł"` i storyboard w `STORYBOARD.md`: sceny, kwestie, obraz, dźwięk. **Czekasz na akceptację.** Przed nią nie nagrywasz głosu i nie robisz scen.
3. Po akceptacji: `kwestie.mjs` → `npm run glos NN` → `npm run mowa NN` → `dzwiek.py` i `sceny.js` → `npm run typy` → `npm run klatki NN` i obejrzenie arkuszy → `npm run film NN`.
4. Oddajesz film, okładkę i tekst z `OPIS.md`. Zapis w gicie i push po akceptacji filmu.

Dźwięku nie da się sprawdzić z kodu na słuch. Powiedz to przy oddaniu i podaj, co sprawdzono pomiarem.

## Szkielet (35–50 s)

| Czas | Co |
|---|---|
| 0–3 s | Hak: najdziwniejsze zdanie z rozmowy, czytelne od pierwszej klatki |
| do 10 s | „Cofnijmy się”, profil na „cringerze” |
| do 30 s | Eskalacja: każda wiadomość gorsza od poprzedniej |
| ok. 35 s | Ciśnienie → eksplozja → wykrzyczana puenta → cisza |
| potem | Zmęczonym głosem: „O co wam qrwa chodzi?” |
| koniec | „Komu tu odwaliło?” A czy B, „Masz lepszą? Dawaj w komentarzu”, przejście w pierwszą klatkę |

## Stałe elementy

- **Prowadzący:** zmęczony singiel po trzydziestce, fioletowa bluza z kapturem, wory pod oczami, zarost. Rysunek w `silnik/postac.js`, nie zmieniaj go na podobieństwo prawdziwej osoby.
- **Bohaterka:** rudobordowy kok, turkusowy sweter, kolczyki. Rysunek w `silnik/bohaterka.js`. Prowadzi odcinki opowiadane z jej strony (od odcinka 2): `narzedzia(os, {kto: 'ONA', postac: bohaterka})` i `TWARZE = ['ONA']` w `dzwiek.py`. Hasło i pytanie na końcu zostają u prowadzącego.
- **Eksplozja to znak rozpoznawczy kanału.** Jedna na odcinek, w puencie, ciężka: `lont` i `scenaWybuchu` z `silnik/wybuch.js`. Po wybuchu jasny popiół i smugi na twarzy. Nigdy jednolicie ciemna twarz, bo kojarzy się z blackface.
- **Głosy:** prowadzący to Jacek, wiadomości kobiet i bohaterkę czyta Nikola, wiadomości facetów Kamil (`kto: 'ON'`), śmiertelnie poważnie. Model `eleven_v4`. Wrzask nagrywaj ze znacznikiem `[screaming in rage]`.
- **Przekleństwa:** krótki jęk tylko przecina słowo („ku-jęk-rwa”), słowo zostaje słyszalne. W tym czasie na ustach pasek cenzury z sercem. W napisach „qrwa” i „ch♥j”. Robi to `skrypty/uloz.py` i `silnik/scena.js`.
- **Aplikacja** nazywa się „cringer”: układ i kolory jak w Tinderze, własny znak zapałki. Zdjęcia profilowe zawsze rysowane, w tej samej kresce.
- **Styl:** kreskówka, gruby kontur, drgająca kreska, nocne kolory.

## Czego nie robimy

- Prawdziwych imion, nicków, zdjęć i zrzutów ekranu. Nie trafiają do filmu, do plików ani do historii gita. Zmień imię, miasto i szczegóły, po których da się kogoś poznać. Zrzuty trzymaj poza repo albo w `lokalne/`.
- Napisu „Rekonstrukcja. Imiona i szczegóły zmienione” ani podobnych zastrzeżeń w filmie.
- Oryginalnych nagrań głosowych innych ludzi.
- Marki, maskotki i nazwy Guru.
- Kluczy w repo. Klucza ElevenLabs nie wypisuj ani nie kopiuj, skrypty same go czytają.

## Zasady kodu

- Każda klatka to czysta funkcja numeru klatki. Bez `Math.random`, stanu i przejść CSS; losowość daje `los(n)`.
- Czasy w scenach bierz z `Z`, `S`, `L` i `F`, nigdy z ręki. Po zmianie tekstu wszystko ma się przesunąć samo.
- Nowe zdarzenie dopisz w `zdarzenia()` w `dzwiek.py`, wtedy widzą je dźwięk i obraz.
- Ważne elementy w polu x 90–990, y 220–1540.
- Rzecz potrzebna w dwóch odcinkach przenosi się do `silnik/`. Po zmianie w silniku sprawdź klatki wcześniejszych odcinków, żeby nie zmienił się gotowy film.
- Wersje pakietów Remotion muszą być identyczne, podnoś je razem.
