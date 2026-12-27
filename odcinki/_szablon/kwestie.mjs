// Tekst odcinka w kolejności mówienia. Po zmianie: npm run glos NN (nagra tylko to, co się zmieniło).
//   id    dowolny, krótki; tych samych id używają sceny.js i dzwiek.py
//   s     numer sceny
//   kto   JA (prowadzący, porusza ustami) albo ONA (rozmówczyni). Inny głos: glos: 'NAZWA' z listy GLOSY w skrypty/wspolne.mjs
//   przed cisza przed kwestią w sekundach, po: cisza na końcu sceny
//   styl  'wrzask' (eksplozja, daj przed: 1.3 na narastanie ciśnienia) albo 'telefon' (głosówka)
//   t     [ ] to emocja, nie jest czytana. „|” dzieli napis na frazy. „kurwa” i „chuj” przecina jęk, najwyżej jedno na kwestię.
export const KWESTIE = [
  {id: '1a', s: 1, kto: 'JA', przed: 0.08, t: '[suspicious] To jak się wabi ten pies?'},
  {id: '1b', s: 1, kto: 'ONA', przed: 1.1, t: '[flat] Nie wiem, to pies kolegi.', po: 0.5},
  {id: '2', s: 2, kto: 'JA', przed: 0.2, t: '[tired] Cofnijmy się.| Ola, dwadzieścia dziewięć lat.| W opisie: kocham psy.| No to pytam o psa.', po: 0.3},
  {id: '3a', s: 3, kto: 'ONA', przed: 0.2, t: '[flat] Pożyczam go do zdjęć.| Faceci lepiej klikają.'},
  {id: '3b', s: 3, kto: 'JA', styl: 'wrzask', przed: 1.3, t: '[screaming in rage] To ja kurwa| idę na randkę,| z tobą| czy z psem?!', po: 1.05},
  {id: '4', s: 4, kto: 'JA', przed: 0.5, t: '[exhausted] [sighs] O co wam| kurwa chodzi?', po: 0.45},
  {id: '5', s: 5, kto: 'JA', przed: 0.1, t: '[tired] Komu tu odwaliło:| jej| czy mnie?| Masz lepszą?| Dawaj w komentarzu.', po: 1.05},
];
