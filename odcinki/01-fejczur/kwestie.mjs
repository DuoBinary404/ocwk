// Tekst odcinka 1 „Fejczur” w kolejności mówienia. „|” dzieli napis na frazy. przed: cisza przed kwestią w sekundach.
// Znaczniki w [ ] sterują emocją głosu i nie są czytane. „kurwa” i „chuj” przecina jęk, w napisie jest „qrwa” i „ch♥j”.
// styl: 'wrzask' (eksplozja) albo 'telefon' (głosówka). po: cisza na końcu sceny. s: numer sceny.
export const KWESTIE = [
  {id: '1a', s: 1, kto: 'JA', przed: 0.08, t: '[suspicious] Imię się chociaż zgadza?'},
  {id: '1b', s: 1, kto: 'ONA', przed: 1.4, t: '[flat] Nie.', po: 0.6},
  {id: '2', s: 2, kto: 'JA', przed: 0.3, t: '[tired] Cofnijmy się.| Kasia, dwadzieścia siedem lat.| Ładna, miła, odpisuje.| Już wtedy powinna mi się| zapalić lampka.', po: 0.35},
  {id: '3a', s: 3, kto: 'JA', przed: 0.15, t: '[whispers] Coś mi nie grało w tych zdjęciach.| I już wiem co.'},
  {id: '3b', s: 3, kto: 'ONA', przed: 1.15, t: '[flat] To był fejczur od samego początku.', po: 0.25},
  {id: '4a', s: 4, kto: 'ONA', przed: 0.1, t: '[flat] Ale pisać, to piszę jako ja.'},
  {id: '4b', s: 4, kto: 'JA', przed: 0.25, t: '[deadpan] Aha.| Czyli zdjęcia cudze,| imię też cudze,| ale literówki własne.', po: 0.3},
  {id: '5a', s: 5, kto: 'ONA', przed: 0.1, t: '[flat] Na Insta jestem legit.'},
  {id: '5b', s: 5, kto: 'JA', przed: 0.12, t: '[curious] Wchodzę.| Lustro,| telefon'},
  {id: '5c', s: 5, kto: 'JA', przed: 0.12, t: '[surprised] i lampa prosto w twarz.', po: 0.0},
  {id: '5d', s: 5, kto: 'JA', przed: 0.55, t: '[deadpan] Nie zczaiła,| że ma lampę.| Lepiej ją widziałem,| jak była Kasią.', po: 0.3},
  {id: '6a', s: 6, kto: 'JA', przed: 0.2, t: '[serious] Uważasz, że to w porządku?'},
  {id: '6b', s: 6, kto: 'ONA', przed: 0.35, t: '[quietly] No nie.| Ale jak miałam swoje zdjęcia,| pisało tylu zboków,| że aż usunęłam konto.'},
  {id: '6c', s: 6, kto: 'JA', styl: 'wrzask', przed: 1.3, t: '[screaming in rage] To na chuj ustawiasz| półnagie zdjęcie modelki,| jak ci przeszkadzają| losowe falusy!!!', po: 1.05},
  {id: '7a', s: 7, kto: 'JA', przed: 0.1, t: '[tired] To jak mam się do ciebie zwracać?'},
  {id: '7b', s: 7, kto: 'ONA', przed: 0.35, t: '[warmly] Sandra.'},
  {id: '7c', s: 7, kto: 'JA', przed: 0.25, t: '[deadpan] Miło mi.| Po raz drugi.'},
  {id: '7d', s: 7, kto: 'JA', przed: 0.45, t: '[exhausted] [sighs] O co wam| kurwa chodzi?', po: 0.45},
  {id: '9', s: 9, kto: 'JA', przed: 0.1, t: '[tired] Komu tu odwaliło:| jej| czy mnie?| Masz lepszą?| Dawaj w komentarzu.', po: 1.05},
];
