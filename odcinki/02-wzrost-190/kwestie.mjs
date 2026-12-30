// Tekst odcinka 2 „Wzrost 190” w kolejności mówienia. Po zmianie: npm run glos 02 (nagra tylko to, co się zmieniło).
// Prowadzi ONA (Nikola), odpisuje ON (Norbert, głos Kamil). JA to stały prowadzący, wchodzi dopiero po wybuchu.
// „|” dzieli napis na frazy. przed: cisza przed kwestią w sekundach, po: cisza na końcu sceny, [ ]: emocja, nie jest czytana.
const ona = {kto: 'ONA'}, on = {kto: 'ON'};
export const KWESTIE = [
  {id: '1a', s: 1, ...ona, przed: 0.08, t: '[deadpan] Zmierzyłam cię lampą.'},
  {id: '1b', s: 1, ...on, przed: 0.9, t: '[confused] Czym?', po: 0.55},
  {id: '2', s: 2, ...ona, przed: 0.3, t: '[tired] Cofnijmy się.| Norbert, trzydzieści jeden lat.| Sto dziewięćdziesiąt wzrostu.| [excited] Wreszcie założę szpilki!', po: 0.3},
  {id: '3a', s: 3, ...ona, przed: 0.15, t: '[suspicious] Ale czekaj.| Coś niski się wydaje.'},
  {id: '3b', s: 3, ...ona, przed: 0.3, t: '[whispers] Ja mam| tę samą lampę.', po: 1.05},
  {id: '4a', s: 4, ...ona, przed: 0.1, t: '[serious] Lampa z Ikei.| Sto siedemdziesiąt sześć centymetrów.| Kończysz się| przed kloszem.'},
  {id: '4b', s: 4, ...on, przed: 0.2, t: '[nervous] To perspektywa.'},
  {id: '4c', s: 4, ...ona, przed: 0.2, t: '[deadpan] Perspektywę odjęłam.'},
  {id: '4d', s: 4, ...ona, przed: 0.55, t: '[slowly] Sto sześćdziesiąt dziewięć.| Z włosami.', po: 0.35},
  {id: '5a', s: 5, ...on, przed: 0.15, t: '[casually] No to zaokrągliłem.'},
  {id: '5b', s: 5, ...ona, styl: 'wrzask', przed: 1.5, t: '[furious] [screaming at the top of her lungs] A na randkę bym założyła szpilki| i byś na palcach| musiał stanąć,| żeby pocałować mnie| w policzek!!!', po: 1.0},
  {id: '6', s: 6, ...on, przed: 0.1, t: '[smug] A ty to co?| Masz na zdjęciu kalendarz| z dwa tysiące szesnastego.', po: 0.9},
  {id: '7', s: 7, kto: 'JA', przed: 0.25, t: '[exhausted] [sighs] O co wam| kurwa chodzi?', po: 0.45},
  {id: '8', s: 8, kto: 'JA', przed: 0.1, t: '[tired] Komu tu odwaliło:| jej| czy jemu?| Masz lepszą?| Dawaj w komentarzu.', po: 1.05},
];
