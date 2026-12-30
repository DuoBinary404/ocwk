// Tekst odcinka 7 „Moja była” w kolejności mówienia. Po zmianie: npm run glos 07 (nagra tylko to, co się zmieniło).
// Prowadzi ONA (Nikola), ON to Hubert (głos Kamil). JA to stały prowadzący, wchodzi dopiero po wybuchu. Duch byłej i kelner milczą.
// „|” dzieli napis na frazy. przed: cisza przed kwestią w sekundach, po: cisza na końcu sceny, [ ]: emocja, nie jest czytana.
const ona = {kto: 'ONA'}, on = {kto: 'ON'};
export const KWESTIE = [
  {id: '1a', s: 1, ...on, przed: 0.08, t: '[dreamily] Moja była| zawsze brała tu krewetki.'},
  {id: '1b', s: 1, ...ona, przed: 0.7, t: '[deadpan] To nasza| pierwsza randka.', po: 0.6},
  {id: '2', s: 2, ...ona, przed: 0.3, t: '[tired] Cofnijmy się.| Hubert, trzydzieści cztery lata.| Po przejściach,| ale zamknął| stary rozdział.| [quickly] Sprawdziłam.', po: 0.7},
  {id: '3a', s: 3, ...on, przed: 0.3, t: '[warmly] Siedzisz na jej miejscu.'},
  {id: '3b', s: 3, ...ona, przed: 0.5, t: '[awkward] Mogę się przesiąść.'},
  {id: '3c', s: 3, ...on, przed: 0.45, t: '[nostalgic] Tam siedziała jej mama.', po: 0.8},
  {id: '4a', s: 4, ...on, przed: 0.25, t: '[proudly] A tu my w Chorwacji.'},
  {id: '4b', s: 4, ...on, przed: 0.75, t: '[politely] Dla pani krewetki.'},
  {id: '4c', s: 4, ...ona, przed: 0.45, t: '[deadpan] Nie znoszę krewetek.'},
  {id: '4d', s: 4, ...on, przed: 0.35, t: '[fondly] Zawsze tak mówiła.', po: 0.6},
  {id: '5', s: 5, ...ona, styl: 'wrzask', przed: 1.25, t: '[furious] [screaming at the top of her lungs] Jej krzesło,| jej wino,| jej krewetki?!| To wracaj kurwa| do Sandry!!!', po: 1.0},
  {id: '6a', s: 6, ...on, przed: 0.7, t: '[confused] Nie mówiłem,| jak ma na imię.'},
  {id: '6b', s: 6, ...ona, przed: 0.85, t: '[quietly] [embarrassed] Zgadłam.', po: 2.9},
  {id: '7', s: 7, kto: 'JA', przed: 0.25, t: '[exhausted] [sighs] O co wam| kurwa chodzi?', po: 0.45},
  {id: '8', s: 8, kto: 'JA', przed: 0.1, t: '[tired] Komu tu odwaliło:| jej| czy jemu?| Masz lepszą?| Dawaj w komentarzu.', po: 1.05},
];
