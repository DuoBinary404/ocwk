// Sceny odcinka. Każda to funkcja numeru klatki (30 na sekundę), która zwraca HTML kadru 1080 × 1920.
// Ważne rzeczy trzymaj w polu x 90–990, y 220–1540: resztę zasłania interfejs Instagrama.
// Czasy bierz z Z (zdarzenia z dzwiek.py), S (początki i końce scen) i F('id', n) (początek frazy), nigdy z ręki.
import os from './os.json';
import {dymZGlowy, lont, scenaWybuchu} from '../../silnik/wybuch';
import {kartaProwadzacego, scenaPytania} from '../../silnik/pytanie';
import {narzedzia} from '../../silnik/scena';
import {KREM, ROZ, ZOL, dymek, dziewczyna, ekran, kamera, los, mi, napis, pisze, skok, telefon, tlo, winieta, wstrzas, zdjecie} from '../../silnik/rysunki';

export {os};
const n = narzedzia(os, {zamiany: {'dwadzieścia dziewięć lat': '29 lat'}});   // w napisie krócej niż w nagraniu
const {Z, S, F, host, podpisy, wejscie} = n;
const wpada = (f, od) => (f >= od ? .4 + .6 * skok(f, od, 10, 18) : 0);        // sprężyste pojawienie się od klatki „od”
const PYTANIE = 'To jak się wabi ten&nbsp;pies?';

// ---------------------------------------------------------------- 1. hak: najdziwniejsze zdanie od pierwszej sekundy
const s1 = (f) => {
  const po = f >= Z.odp, [x, y, o] = wstrzas(f, Z.odp, 26, 14);
  const mina = po ? {powieki: 'gora', zr: 12, patrz: [-6, -10], brwi: [[0, -16, -4], [0, -20, 4]]} : {powieki: 'wysoko', patrz: [-8, -12], brwi: [[0, 2, 0], [0, 4, 0]]};
  return kamera(tlo('#0B0620', '#3A0F3A', '#C81E5A', 600, 1000) + winieta(.85) + host(f, mina, {x: 330, y: 1090})
    + dymek(PYTANIE, {moje: true, y: 330, r: 84, maks: 860, x: 80, o: -2})
    + pisze(f, {y: 720, x: 80, kto: 'Ola', s: f >= Z.pisze && !po ? 1.25 * skok(f, Z.pisze, 12, 18) : 0})
    + dymek('Nie wiem,<br>to&nbsp;pies kolegi', {y: 700, r: 104, maks: 940, x: 80, o: 2, s: wpada(f, Z.odp)}),
  {s: 1 + mi(f, 0, Z.odp, 0, .045, (q) => q), x, y, o, oy: 900});
};

// ---------------------------------------------------------------- 2. profil
const s2 = (f) => {
  const w = mi(f, Z.karta, Z.karta + 13, 0, 1), pyta = f >= Z.pytam;
  return kamera(tlo('#1C1140', '#4A1B5C', '#FF4F78')
    + telefon(ekran(zdjecie(dziewczyna), {imie: 'Ola', wiek: 29, opis: '5 km stąd · „Kocham psy. Serio”', tagi: ['psy', 'spacery', 'znowu psy']}), {x: 516 + (1 - w) * 760, y: 505, obrot: 5 + (1 - w) * 14, skala: .9})
    + host(f, pyta ? {powieki: 'wysoko', patrz: [4, -10], brwi: [[0, -8, 0], [0, -12, 0]]} : {patrz: [25, 12]}, {x: -118, y: 900})
    + dymek(PYTANIE, {moje: true, y: 250, r: 70, maks: 760, x: 80, o: -2, s: wpada(f, Z.pytam)}) + podpisy(f), {s: wejscie(f, S[1][0]) + mi(f, S[1][0], S[1][1], 0, .035, (q) => q)});
};

// ---------------------------------------------------------------- 3. eskalacja i eksplozja
const s3 = (f) => {
  if (f >= Z.bum) return scenaWybuchu(n, f, {id: '3b', koniec: S[2][1], napisy: [['TO JA', 'QRWA'], ['IDĘ NA', 'RANDKĘ'], ['Z TOBĄ'], ['CZY Z PSEM?!']]});
  const c = lont(n, f, {x: 236, y: 1130, s: .8}), drga = 14 * c.p2;              // c.p: ciśnienie 0–1
  return kamera(tlo('#05081C', '#10204A', '#2B4C9A', 540, 820, .75) + c.tlo + host(f, c.p ? c.mina : {powieki: 'wysoko', patrz: [0, -12]}, c.gdzie) + winieta(.7)
    + dymek('Pożyczam go do&nbsp;zdjęć', {y: 330, r: 84, maks: 860, x: 80, o: -1, s: wpada(f, Z.zdjecia)}) + dymek('Faceci lepiej klikają', {y: 640, r: 84, maks: 860, x: 80, o: 1, s: wpada(f, Z.klikaja)}),
  {s: wejscie(f, S[2][0], .05, 14) + .1 * c.p2, x: (los(f) - .5) * drga, y: (los(f + 9) - .5) * drga - 90 * c.p2, oy: 1300});
};

// ---------------------------------------------------------------- 4. hasło kanału, zmęczonym głosem i z popiołem na twarzy
const s4 = (f) => {
  const [a, b] = S[3], mowi = f >= F('4', 0) - 2, G = {x: 68, y: 580, s: 1.15};
  return kamera(tlo('#120A24', '#33183F', '#8A4A3A', 600, 700) + dymZGlowy(f, G.x + 468, G.y + 64, mi(f, a, b, .9, .35, (q) => q))
    + host(f, {sadza: .32, powieki: mowi ? 'pol' : 'zamkniete', patrz: [2, 12], brwi: [[0, 2, -10], [0, 18, 12]], glowa: [0, mowi ? 8 : 16, 0]}, G)
    + napis('O&nbsp;co&nbsp;wam', {y: 1290, r: 112, k: KREM, o: -1, s: mowi ? .8 + .2 * skok(f, F('4', 0) - 2) : 0}) + napis(`<span style="color:${ZOL}">qrwa</span> chodzi?`, {y: 1414, r: 118, k: KREM, o: -1, s: f >= F('4', 1) - 3 ? .8 + .2 * skok(f, F('4', 1) - 3) : 0}),
  {s: wejscie(f, a) + mi(f, a, b, 0, .03, (q) => q)});
};

// ---------------------------------------------------------------- 5. pytanie do widzów i pętla
const s5 = (f) => scenaPytania(n, f, {id: '5', poczatek: s1(0),
  a: {tlo: '#7CCBEA', napis: 'jej', rysunek: `<g filter="url(#drga)" transform="translate(-48 242) scale(1.3)">${dziewczyna}</g>`},
  b: {tlo: '#E8487A', napis: 'mnie', rysunek: kartaProwadzacego(n, f)}});

export const klatka = n.film([s1, s2, s3, s4, s5]);
export const okladka = () => tlo('#1C1140', '#4A1B5C', '#FF4F78', 620, 800) + host(4, {powieki: 'gora', zr: 12, patrz: [-6, -10], brwi: [[0, -16, -4], [0, -20, 4]]}, {x: 130, y: 760, s: 1})
  + napis(`„To&nbsp;pies<br><span style="color:${ROZ}">kolegi”</span>`, {y: 420, r: 150, k: KREM, o: -2});
