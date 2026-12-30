// Tekst odcinka 8 „Nic nie kupuj” w kolejności mówienia. Po zmianie: npm run glos 08 (nagra tylko to, co się zmieniło).
// JA to prowadzący, ONA to Magda (Nikola).
// „|” dzieli napis na frazy. przed: cisza przed kwestią w sekundach, po: cisza na końcu sceny, [ ]: emocja, nie jest czytana.
export const KWESTIE = [
  {id: '1a', s: 1, kto: 'ONA', przed: 0.08, t: '[disappointed] Czyli nic nie masz?'},
  {id: '1b', s: 1, kto: 'JA', przed: 0.6, t: '[confused] Napisałaś,| że nic nie chcesz.', po: 0.6},
  {id: '2', s: 2, kto: 'JA', przed: 0.3, t: '[tired] Cofnijmy się.| Magda, trzydzieści lat.| Bezproblemowa.| Mówi wprost,| czego chce.| [relieved] No wreszcie.', po: 0.45},
  {id: '3a', s: 3, kto: 'ONA', przed: 0.3, t: '[casually] Walentynki to komercja.| Nic nie chcę.'},
  {id: '3b', s: 3, kto: 'ONA', przed: 0.45, t: '[cheerfully] Tylko nic nie kupuj.'},
  {id: '3c', s: 3, kto: 'ONA', przed: 0.45, t: '[seriously] Serio.| Nic.'},
  {id: '3d', s: 3, kto: 'ONA', przed: 0.4, t: '[firmly] Nic!'},
  {id: '3e', s: 3, kto: 'JA', przed: 0.4, t: '[satisfied] Nic.| Zapisałem.', po: 0.6},
  {id: '4a', s: 4, kto: 'ONA', przed: 0.25, t: '[sweetly] To dla ciebie.| Drobiazg.'},
  {id: '4b', s: 4, kto: 'JA', przed: 0.8, t: '[terrified] Sweter.| Z moją twarzą.'},
  {id: '4c', s: 4, kto: 'ONA', przed: 0.6, t: '[coldly] [passive aggressive] Nic się nie stało.', po: 0.7},
  {id: '5', s: 5, kto: 'JA', styl: 'wrzask', przed: 1.25, t: '[screaming at the top of his lungs] [furious] Cztery razy!| Cztery razy napisałaś| kurwa nic!!!', po: 1.0},
  {id: '6a', s: 6, kto: 'JA', przed: 0.5, t: '[quietly] [defeated] Dobra.| Coś mam.| Płyn do spryskiwaczy.| Zimowy.'},
  {id: '6b', s: 6, kto: 'ONA', przed: 0.9, t: '[deadpan] Nie mam samochodu.', po: 1.5},
  {id: '7', s: 7, kto: 'JA', przed: 0.25, t: '[exhausted] [sighs] O co wam| kurwa chodzi?', po: 0.45},
  {id: '8', s: 8, kto: 'JA', przed: 0.1, t: '[tired] Komu tu odwaliło:| jej| czy mnie?| Masz lepszą?| Dawaj w komentarzu.', po: 1.05},
];
