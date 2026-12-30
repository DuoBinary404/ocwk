// Tekst odcinka 6 „Na luzie” w kolejności mówienia. Po zmianie: npm run glos 06 (nagra tylko to, co się zmieniło).
// Prowadzi ONA (Nikola), ON to Damian (głos Kamil). JA to stały prowadzący, wchodzi dopiero po wybuchu. Mama i babcia milczą.
// „|” dzieli napis na frazy. przed: cisza przed kwestią w sekundach, po: cisza na końcu sceny, [ ]: emocja, nie jest czytana.
const ona = {kto: 'ONA'}, on = {kto: 'ON'};
export const KWESTIE = [
  {id: '1a', s: 1, ...on, przed: 0.08, t: '[casually] Nie szukam nic poważnego.'},
  {id: '1b', s: 1, ...ona, przed: 0.7, t: '[deadpan] Siedzę u twojej mamy| na rosole.', po: 0.6},
  {id: '2', s: 2, ...ona, przed: 0.3, t: '[tired] Cofnijmy się.| Damian, trzydzieści trzy lata.| Bez zobowiązań, na luzie.| Super.| Ja też na luzie.', po: 0.7},
  {id: '3a', s: 3, ...ona, przed: 0.2, t: '[deadpan] Po miesiącu mam u niego szczoteczkę.| Po trzech mamy psa.| Po pół roku pytam:| kim my jesteśmy?'},
  {id: '3b', s: 3, ...on, przed: 0.45, t: '[confused] Po co to nazywać?', po: 0.45},
  {id: '4', s: 4, ...on, przed: 0.35, t: '[cheerfully] Mamo, babciu,| to moja koleżanka.', po: 2.2},
  {id: '5', s: 5, ...ona, styl: 'wrzask', przed: 1.25, t: '[furious] [screaming at the top of her lungs] Babcia pyta o datę ślubu,| a ty nie wiesz,| co my kurwa| robimy?!!', po: 1.0},
  {id: '6a', s: 6, ...on, przed: 0.55, t: '[confused] Czemu dzwoni do mnie| sala weselna?'},
  {id: '6b', s: 6, ...ona, przed: 0.8, t: '[quietly] [embarrassed] Na luzie.| Sto dwadzieścia osób.', po: 1.5},
  {id: '7', s: 7, kto: 'JA', przed: 0.25, t: '[exhausted] [sighs] O co wam| kurwa chodzi?', po: 0.45},
  {id: '8', s: 8, kto: 'JA', przed: 0.1, t: '[tired] Komu tu odwaliło:| jej| czy jemu?| Masz lepszą?| Dawaj w komentarzu.', po: 1.05},
];
