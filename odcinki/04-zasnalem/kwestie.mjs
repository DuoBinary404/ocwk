// Tekst odcinka 4 „Zasnąłem” w kolejności mówienia. Po zmianie: npm run glos 04 (nagra tylko to, co się zmieniło).
// Prowadzi ONA (Nikola), odpisuje ON (Igor, głos Kamil). JA to stały prowadzący, wchodzi dopiero po wybuchu.
// „|” dzieli napis na frazy. przed: cisza przed kwestią w sekundach, po: cisza na końcu sceny, [ ]: emocja, nie jest czytana.
const ona = {kto: 'ONA'}, on = {kto: 'ON'};
export const KWESTIE = [
  {id: '1a', s: 1, ...on, przed: 0.08, t: '[sleepy] Sorki, zasnąłem.'},
  {id: '1b', s: 1, ...ona, przed: 0.75, t: '[deadpan] Trzy tygodnie temu?', po: 0.6},
  {id: '2', s: 2, ...ona, przed: 0.3, t: '[tired] Cofnijmy się.| Igor, trzydzieści dwa lata.| Pisał codziennie.| Dzień dobry, dobranoc, serduszko.| Umówiliśmy się na piątek.', po: 0.3},
  {id: '3a', s: 3, ...ona, przed: 0.2, t: '[worried] W piątek cisza.| W sobotę cisza.'},
  {id: '3b', s: 3, ...ona, przed: 0.25, t: '[anxious] Może szpital?| Może porwali?'},
  {id: '3c', s: 3, ...ona, przed: 0.45, t: '[deadpan] A nie.| Ogląda moje relacje.| Wszystkie.', po: 0.45},
  {id: '4a', s: 4, ...ona, przed: 0.2, t: '[suspicious] O trzeciej w nocy| polubiłeś mi zdjęcie| sprzed czterech lat.'},
  {id: '4b', s: 4, ...on, przed: 0.45, t: '[sleepy] Przez sen.', po: 0.55},
  {id: '5', s: 5, ...ona, styl: 'wrzask', przed: 1.3, t: '[furious] [screaming at the top of her lungs] Trzy tygodnie spałeś?!| Niedźwiedź| by się kurwa| obudził!!!', po: 1.0},
  {id: '6', s: 6, ...on, przed: 0.15, t: '[smug] Mój współlokator| czeka od marca,| aż mu odpiszesz.', po: 2.7},
  {id: '7', s: 7, kto: 'JA', przed: 0.25, t: '[exhausted] [sighs] O co wam| kurwa chodzi?', po: 0.45},
  {id: '8', s: 8, kto: 'JA', przed: 0.1, t: '[tired] Komu tu odwaliło:| jej| czy jemu?| Masz lepszą?| Dawaj w komentarzu.', po: 1.05},
];
