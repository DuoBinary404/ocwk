// Tekst odcinka 5 „Jak brat” w kolejności mówienia. Po zmianie: npm run glos 05 (nagra tylko to, co się zmieniło).
// JA to prowadzący, ONA to Karolina (Nikola).
// „|” dzieli napis na frazy. przed: cisza przed kwestią w sekundach, po: cisza na końcu sceny, [ ]: emocja, nie jest czytana.
export const KWESTIE = [
  {id: '1a', s: 1, kto: 'ONA', przed: 0.08, t: '[cheerfully] Było super!| Jesteś dla mnie jak brat.'},
  {id: '1b', s: 1, kto: 'JA', przed: 0.7, t: '[deadpan] Sto osiemdziesiąt siedem złotych.', po: 0.5},
  {id: '2', s: 2, kto: 'JA', przed: 0.3, t: '[tired] Cofnijmy się.| Karolina, dwadzieścia osiem lat.| Niezależna, lubi dobrą kuchnię.| No to zaprosiłem ją na kolację.', po: 0.3},
  {id: '3a', s: 3, kto: 'ONA', przed: 0.25, t: '[cheerfully] Dla mnie tatar.| I stek.'},
  {id: '3b', s: 3, kto: 'JA', przed: 0.35, t: '[nervous] Dla mnie woda.| Z kranu.'},
  {id: '3c', s: 3, kto: 'ONA', przed: 0.35, t: '[happily] I szarlotka.| I druga na wynos,| dla koleżanki.', po: 0.7},
  {id: '4a', s: 4, kto: 'JA', przed: 0.15, t: '[tired] Zapłaciłem.| Odprowadziłem.| [hopeful] Zamykam oczy,| czekam na buziaka.'},
  {id: '4b', s: 4, kto: 'ONA', przed: 0.75, t: '[warmly] Jesteś dla mnie jak brat.', po: 0.3},
  {id: '5', s: 5, kto: 'JA', styl: 'wrzask', przed: 1.25, t: '[screaming at the top of his lungs] [furious] Jak brat?!| To ja kurwa zapłaciłem| za obiad| rodzinny?!!', po: 1.0},
  {id: '6', s: 6, kto: 'ONA', przed: 0.15, t: '[calmly] Paznokcie, fryzjer, taksówka.| Jesteś mi winien| dwieście czterdzieści trzy.', po: 1.6},
  {id: '7', s: 7, kto: 'JA', przed: 0.25, t: '[exhausted] [sighs] O co wam| kurwa chodzi?', po: 0.45},
  {id: '8', s: 8, kto: 'JA', przed: 0.1, t: '[tired] Komu tu odwaliło:| jej| czy mnie?| Masz lepszą?| Dawaj w komentarzu.', po: 1.05},
];
