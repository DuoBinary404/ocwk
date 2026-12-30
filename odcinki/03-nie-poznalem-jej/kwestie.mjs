// Tekst odcinka 3 „Nie poznałem jej” w kolejności mówienia. Po zmianie: npm run glos 03 (nagra tylko to, co się zmieniło).
// JA to prowadzący, ONA to Wiola (Nikola). „|” dzieli napis na frazy. przed: cisza przed kwestią w sekundach, po: cisza na końcu sceny, [ ]: emocja, nie jest czytana.
export const KWESTIE = [
  {id: '1a', s: 1, kto: 'JA', przed: 0.08, t: '[annoyed] Gdzie jesteś?'},
  {id: '1b', s: 1, kto: 'ONA', przed: 0.95, t: '[flat] Obok ciebie.', po: 0.95},
  {id: '2', s: 2, kto: 'JA', przed: 0.3, t: '[tired] Cofnijmy się.| Wiola, dwadzieścia dziewięć lat.| Joga, smoothie, zdjęcie z plaży.| No to się umówiłem.', po: 0.95},
  {id: '3a', s: 3, kto: 'JA', przed: 0.12, t: '[tired] Siedzę, czekam.| Obok jakaś pani je sernik.'},
  {id: '3b', s: 3, kto: 'JA', przed: 0.15, t: '[deadpan] Piszę: jestem.'},
  {id: '3c', s: 3, kto: 'JA', przed: 0.5, t: '[deadpan] Pani pika.'},
  {id: '3d', s: 3, kto: 'JA', przed: 0.15, t: '[suspicious] Piszę: halo?'},
  {id: '3e', s: 3, kto: 'JA', przed: 0.55, t: '[whispers] Pani znowu pika.', po: 0.55},
  {id: '4a', s: 4, kto: 'JA', przed: 0.2, t: '[shocked] Wiola?| Nie poznałem cię.'},
  {id: '4b', s: 4, kto: 'ONA', przed: 0.25, t: '[cheerfully] Zmieniłam fryzurę.'},
  {id: '4c', s: 4, kto: 'JA', przed: 0.35, t: '[suspicious] A z kiedy jest to zdjęcie?'},
  {id: '4d', s: 4, kto: 'ONA', przed: 0.25, t: '[casually] Sprzed trzydziestu kilo.| Trochę mnie ulało| w pępku.'},
  {id: '4e', s: 4, kto: 'JA', przed: 0.35, t: '[deadpan] Trochę?', po: 0.1},
  {id: '5', s: 5, kto: 'JA', styl: 'wrzask', przed: 1.25, t: '[furious] [screaming at the top of his lungs] Mnie nie chodzi o kilogramy!| Ale jak zaczynamy relację| od kłamstwa,| to nic razem| nie zbudujemy!!!', po: 1.0},
  {id: '6a', s: 6, kto: 'ONA', przed: 0.1, t: '[calmly] A gdzie auto ze zdjęcia?'},
  {id: '6b', s: 6, kto: 'JA', przed: 0.8, t: '[quietly] [embarrassed] Kolegi.', po: 1.75},
  {id: '7', s: 7, kto: 'JA', przed: 0.25, t: '[exhausted] [sighs] O co wam| kurwa chodzi?', po: 0.45},
  {id: '8', s: 8, kto: 'JA', przed: 0.1, t: '[tired] Komu tu odwaliło:| jej| czy mnie?| Masz lepszą?| Dawaj w komentarzu.', po: 1.05},
];
