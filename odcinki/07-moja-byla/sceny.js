// Odcinek 7 „Moja była”: osiem scen. Prowadzi bohaterka, stały prowadzący wchodzi po wybuchu. Czasy z os.json, więc obraz trzyma się głosu.
import os from './os.json';
import {bohaterka} from '../../silnik/bohaterka';
import {CIEMNE, byla, hubert, kelner} from '../../silnik/obsada';
import {kieliszek, obrus, reka, restauracja, swieca, telefonik} from '../../silnik/miejsca';
import {dymZGlowy, lont, scenaWybuchu} from '../../silnik/wybuch';
import {scenaPytania} from '../../silnik/pytanie';
import {narzedzia} from '../../silnik/scena';
import {kaseta} from '../../silnik/przejscia';
import {INK, KREM, O, ROZ, ZOL, ekran, io, kamera, los, mi, mowi, napis, skok, svg, telefon, tlo, winieta, wstrzas, zak, zdjecie} from '../../silnik/rysunki';
import {WE_WLOSACH, chorwacja, dlonZPaznokciami, dostawia, duchBylej, duchMamy, fruwa, goraKrewetek, krewetka, menu, nalewanie, widelec, zdjecieHuberta} from './rysunki';

export {os};
const n = narzedzia(os, {kto: 'ONA', postac: bohaterka}), m = narzedzia(os);
const {Z, S, L, F, host, podpisy, wejscie} = n;
const wpada = (f, od, a = .4) => (f >= od ? a + (1 - a) * skok(f, od, 10, 18) : 0);
const lin = (x) => x;
/** Hubert w kadrze: rusza ustami, gdy mówi. */
const on = (f, st = {}, {x = 440, y = 760, s = .85, id = 'h'} = {}) => svg(`<g filter="url(#drga)" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">${hubert({glos: os.twarze.ON[f] ?? '-', glowa: [0, Math.sin(f * .08) * 3, Math.sin(f * .05) * 1.5], powieki: (f + 30) % 91 < 3 ? 'zamkniete' : 'pol', ...st}, id)}</g>`);
/** Duch: unosi się, lekko kołysze i prześwituje. kto: rysunek ducha, a: krycie. */
const widmo = (f, kto, st, {x, y, s = .75, o = 0, id}, a = 1) => (a <= 0 ? '' : svg(`<g filter="url(#drga)" opacity="${a.toFixed(2)}" transform="translate(${x.toFixed(1)} ${(y + 9 * Math.sin(f * .11 + x)).toFixed(1)}) rotate(${(o + 1.6 * Math.sin(f * .07)).toFixed(2)} ${408 * s} ${600 * s}) scale(${s})"><ellipse cx="408" cy="360" rx="330" ry="380" fill="#9FDCFF" opacity=".22"/>${kto({powieki: 'pol', ...st}, id)}</g>`));
const LEWA = {x: -110, y: 760, s: .85}, SRODEK = {x: 190, y: 556, s: .75, id: 'du'};
const SERCE = 'M0 34 C -48 4 -44 -30 -20 -32 C -8 -33 -2 -26 0 -16 C 2 -26 8 -33 20 -32 C 44 -30 48 4 0 34 Z';

// ---------------------------------------------------------------- 1. hak: rozmarzony Hubert, odjazd kamery pokazuje, że ktoś siedzi naprzeciwko
const s1 = (f) => {
  const z = 1 - mi(f, Z.randka - 5, Z.randka + 6, 0, 1, io), po = f >= Z.randka, sp = f >= Z.widelec, [x, y, o] = wstrzas(f, Z.widelec, 12, 9);
  const serca = z > 0 ? `<g opacity="${z.toFixed(2)}">${[0, 1, 2].map((i) => { const q = ((f + 14) / 46 + i / 3) % 1; return `<path transform="translate(${(640 + 290 * (i % 2) + 26 * Math.sin(i * 3 + q * 5)).toFixed(0)} ${(1010 - 210 * q).toFixed(0)}) scale(${(.72 * Math.sin(Math.PI * q)).toFixed(2)})" d="${SERCE}" fill="${ROZ}" ${O(10)}/>`; }).join('')}</g>` : '';
  return kamera(kamera(restauracja(f) + host(f, {powieki: 'pol', patrz: po ? [f >= Z.randka + 12 ? 2 : 24, f >= Z.randka + 12 ? 6 : 0] : [24, 2], brwi: [[0, 4, 4], [0, -12, 6]]}, LEWA) + on(f, po ? {powieki: 'wysoko', patrz: [-20, 2], brwi: [[0, -10, -4], [0, -12, 4]]} : {powieki: 'wysoko', nastroj: 'lekki', patrz: [14, -16], brwi: [[0, -14, -10], [0, -16, 10]], glowa: [0, Math.sin(f * .08) * 4, 4 + Math.sin(f * .06) * 2]}) + svg(`<g filter="url(#drga)">${serca}${sp ? '' : widelec(396, 1190, 10) + reka(408, 1306, [350, 1700], '#2A9D8F')}${obrus()}${swieca(f, 540, 1412)}${menu(816, 1370, 3)}<circle cx="676" cy="1436" r="34" fill="#F6B791" ${O(10)}/><circle cx="956" cy="1444" r="34" fill="#F6B791" ${O(10)}/>${sp ? widelec(312, 1330 + 60 * Math.min(1, (f - Z.widelec) / 3), 200) : ''}</g>`) + winieta(.35),
    {s: 1 + .56 * z, x: -200 * z, y: 130 * z, ox: 787, oy: 1040})
    + mowi('Moja była zawsze brała tu&nbsp;krewetki', {y: 236, r: 98, maks: 900, x: 80, o: 1, s: f < 8 ? mi(f, 0, 8, .97, 1) : 1 - .3 * (1 - z)}) + podpisy(f, {r: 104}),
  {s: 1 + mi(f, 0, S[0][1], 0, .03, lin), x, y, o, oy: 900});
};

// ---------------------------------------------------------------- 2. profil: na zdjęciu została dłoń byłej
const PROFIL = {imie: 'Hubert', wiek: 34, opis: '4 km stąd · „Nowy rozdział”', tagi: ['wino', 'kino', 'nowy start']};
const s2 = (f) => {
  if (f < Z.karta) return kaseta(f, {od: Z.cofka, koniec: Z.karta, cofa: Z.widelec - 2, kadr: s1, napis: podpisy(f, {r: 118, dol: 1000})});
  const k = Z.karta, we = mi(f, k, k + 13, 0, 1), sp = f >= Z.sprawdz, dl = f >= Z.dlon, tik = sp && [2, 3, 8, 9].includes(f - Z.sprawdz);
  const st = sp ? {powieki: tik ? 'zamkniete' : 'gora', zr: 12, patrz: [f < Z.sprawdz + 22 ? -25 : 2, f < Z.sprawdz + 22 ? -6 : 6], brwi: [[0, -14, -8], [0, -16, 8]], pot: zak((f - Z.sprawdz) / 45, .01, 1)} : f >= Z.rozdzial ? {powieki: 'wysoko', patrz: [24, 0], brwi: [[0, -8, 0], [0, -14, 6]]} : dl ? {powieki: 'pol', patrz: [26, 10], brwi: [[0, 6, 6], [0, -16, 8]]} : {patrz: [25, 8]};
  const zb = mi(f, Z.dlon, Z.dlon + 10, 0, 1, io) * (1 - mi(f, Z.rozdzial + 14, Z.rozdzial + 26, 0, 1, io));
  return kamera(tlo('#1C1140', '#4A1B5C', '#FF4F78')
    + telefon(ekran(zdjecie(zdjecieHuberta(mi(f, Z.dlon + 4, Z.dlon + 18, 0, 1, lin))), PROFIL), {x: 516 + (1 - we) * 760, y: 505, obrot: 5 + (1 - we) * 14, skala: .9})
    + host(f, st, {x: -118 - (1 - we) * 700, y: 900})
    + napis('Hubert, 34', {y: 236, r: 120, k: KREM, o: -2, s: f >= F('2', 1) - 3 ? wpada(f, F('2', 1) - 3, .7) : 0})
    + podpisy(f, {pomin: ['2.1'], r: 92}), {s: wejscie(f, k) + mi(f, k, S[1][1], 0, .035, lin) + .16 * zb, ox: 860, oy: 1080});
};

// ---------------------------------------------------------------- 3. jej miejsce: przy stole robi się tłoczno
const s3 = (f) => {
  const [a, b] = S[2], d1 = f >= Z.duch1, d2 = f >= Z.duch2, d3 = f >= Z.duch3, ma = f >= Z.mama, prz = skok(f, Z.duch1 + 8, 7, 8), [wx, wy] = wstrzas(f, Z.mama, 9, 8), nl = mi(f, Z.leje - 12, Z.leje, 0, 1);
  const kryc = !d1 ? 0 : Math.min(1, (f - Z.duch1 + 1) / 5) * (d3 ? .92 : d2 ? .7 : .5);
  const st = ma ? {powieki: 'gora', zr: 10, patrz: [f >= Z.mama + 16 ? 2 : 25, f >= Z.mama + 16 ? 6 : -10], brwi: [[0, -16, -8], [0, -20, 8]]} : d2 ? {powieki: 'pol', patrz: [24, 0], brwi: [[0, -4, -6], [0, -10, 6]]} : d1 ? {powieki: 'gora', zr: 11, patrz: [16, -22], brwi: [[0, -14, -8], [0, -18, 8]]} : {powieki: 'pol', patrz: [24, 0], brwi: [[0, -4, 0], [0, -8, 4]]};
  const pojaw = d3 ? 1 + .1 * Math.exp(-(f - Z.duch3) / 4) : 1;
  return kamera(restauracja(f) + widmo(f, duchBylej, {nastroj: d3 ? 'usmiech' : 'spokoj', patrz: [d2 ? 16 : -10, 8], naGlowie: d3 ? CIEMNE : '', glowa: [0, 0, 4 * Math.sin(f * .1)]}, {...SRODEK, x: -60 + (SRODEK.x + 60) * prz, s: SRODEK.s * pojaw}, kryc)
    + (ma ? widmo(f, duchMamy, {nastroj: 'spokoj', patrz: [-18, 10], brwi: [[0, 10, 10], [0, 10, -10]]}, {x: 720, y: 590 + 260 * (1 - skok(f, Z.mama, 8, 10)), s: .58, id: 'dm', o: -5}, .9) : '')
    + host(f, st, LEWA) + on(f, {powieki: 'pol', patrz: f >= L['3c'].od ? [16, -16] : [-20, 2], brwi: [[0, -12, -10], [0, -14, 10]], nastroj: 'lekki'})
    + svg(`<g filter="url(#drga)">${obrus()}${swieca(f, 700, 1412)}${d3 ? `<g transform="translate(546 1560) scale(${wpada(f, Z.duch3, .5).toFixed(3)}) translate(-546 -1560)">${kieliszek(546, 1560, 1.35, f >= Z.leje + 6 ? '#8E1F3C' : '#DDEBFA')}</g>` : ''}${nl > 0 ? `<g transform="translate(${(-560 * (1 - nl)).toFixed(0)} ${(240 * (1 - nl)).toFixed(0)})">${nalewanie(f, 524, 1356, mi(f, Z.leje, Z.leje + 6, 0, 1))}${reka(338, 1212, [-90, 1640], '#FFF6EE')}</g>` : ''}</g>`) + winieta(.35)
    + mowi('Siedzisz na jej&nbsp;miejscu', {y: 240, r: 92, maks: 860, x: 80, o: 1, s: f >= Z.duch2 - 9 ? 0 : wpada(f, L['3a'].od - 1)}) + mowi('Tam siedziała jej&nbsp;mama', {y: 240, r: 92, maks: 860, x: 80, o: -1, s: wpada(f, L['3c'].od - 1)})
    + podpisy(f, {r: 96}), {s: wejscie(f, a) + mi(f, a, b, 0, .035, lin), x: wx, y: wy, oy: 1000});
};

// ---------------------------------------------------------------- 4. zdjęcia z Chorwacji i krewetki
const kadrZdjec = (f) => {
  const nr = f >= Z.fota3 ? 2 : f >= Z.fota2 ? 1 : 0, od = [Z.fota, Z.fota2, Z.fota3][nr], q = nr ? mi(f, od, od + 6, 0, 1) : 1, we = mi(f, Z.fota, Z.fota + 8, 0, 1), wy = mi(f, Z.krewetki - 3, Z.krewetki + 6, 0, 1, (t) => t * t);
  if (wy >= 1) return '';
  return svg(`<g filter="url(#drga)" transform="translate(0 ${(900 * (1 - we) + 1000 * wy).toFixed(0)})">${reka(716, 1330, [980, 2000], '#2F4A7C')}<g transform="translate(520 1190) rotate(-3)"><rect x="-206" y="-262" width="412" height="540" rx="46" fill="#2A1B47" ${O(12)}/><clipPath id="fot"><rect x="-180" y="-216" width="360" height="410" rx="14"/></clipPath><g clip-path="url(#fot)">${nr ? `<g transform="translate(${(-190 - 380 * q).toFixed(0)} -210)">${chorwacja(nr - 1)}</g>` : ''}<g transform="translate(${(-190 + 380 * (1 - q)).toFixed(0)} -210)">${chorwacja(nr)}</g></g><rect x="-180" y="-216" width="360" height="410" rx="14" fill="none" ${O(8)}/><rect x="-92" y="206" width="184" height="54" rx="27" fill="#FFF6EE" ${O(7)}/><text y="246" text-anchor="middle" font-family="Rubik" font-weight="800" font-size="36" fill="${INK}">${nr + 1} / 214</text></g><circle cx="708" cy="1300" r="30" fill="#F6B791" ${O(9)}/></g>`);
};
const s4 = (f) => {
  const [a, b] = S[3], kr = f >= Z.krewetki, ta = f >= Z.talerz, ni = f >= Z.nie, za = f >= Z.zawsze, po = f >= Z.podbiera, [wx, wy] = wstrzas(f, Z.talerz, 16, 9), sun = mi(f, Z.krewetki, Z.talerz, 0, 1, io), odj = mi(f, Z.talerz + 6, Z.talerz + 16, 0, 1, io), jeb = mi(f, Z.podbiera, Z.podbiera + 10, 0, 1, io);
  const drga = za && [0, 1, 5, 6, 12, 13, 17, 18].includes(f - L['4d'].do + 6);
  const st = za ? {powieki: drga ? 'pol' : 'gora', zr: 11, patrz: [2, 4], brwi: [[2, 12, 10], [-2, 10, -10]]} : ni ? {powieki: 'pol', patrz: [2, 6], brwi: [[0, 6, 6], [0, -12, 8]]} : ta ? {powieki: 'pol', patrz: [6, 26], brwi: [[0, 6, 6], [0, -10, 6]]} : {powieki: 'pol', patrz: [-24, -8], brwi: [[0, 4, 0], [0, 4, 0]]};
  return kamera(restauracja(f) + widmo(f, duchBylej, {nastroj: 'usmiech', patrz: [0, 14], naGlowie: CIEMNE, glowa: [0, za ? 9 * Math.sin((f - Z.zawsze) * .45) : 0, 3 * Math.sin(f * .1)]}, SRODEK, .9)
    + host(f, st, LEWA) + on(f, {powieki: za ? 'wysoko' : 'pol', patrz: kr ? (za ? [6, -14] : [-20, 2]) : [-12, 20], nastroj: 'lekki', brwi: za ? [[0, -14, -10], [0, -16, 10]] : [[0, -8, -4], [0, -10, 4]]})
    + svg(`<g filter="url(#drga)">${obrus()}${swieca(f, 880, 1412)}${kieliszek(720, 1440, 1.05)}${kr ? `<g transform="translate(${(-620 * (1 - sun)).toFixed(0)} 0)">${`<g transform="translate(300 1470)">${goraKrewetek(jeb > 0 ? 9 : 10)}</g>`}</g><g transform="translate(${(-620 * (1 - sun) - 560 * odj).toFixed(0)} 0)">${reka(150, 1450, [-190, 1700], '#FFF6EE')}</g>` : ''}</g>`)
    + (po ? svg(`<g filter="url(#drga)">${krewetka(320 + 176 * jeb, 1326 - 390 * jeb, 1.15 * (1 - mi(f, Z.podbiera + 12, Z.podbiera + 17, 0, 1)), -20)}${dlonZPaznokciami(410 + 176 * jeb, 1340 - 390 * jeb, .8, 12, true)}</g>`, `opacity:${(.95 * (1 - mi(f, Z.podbiera + 18, Z.podbiera + 26, 0, 1))).toFixed(2)}`) : '')
    + kadrZdjec(f) + winieta(.35)
    + mowi('A&nbsp;tu my w&nbsp;Chorwacji', {y: 240, r: 88, maks: 860, x: 80, o: 1, s: kr ? 0 : wpada(f, L['4a'].od - 1)}) + mowi('Dla pani krewetki', {y: 250, r: 92, maks: 860, x: 80, o: -1, s: ni ? 0 : wpada(f, L['4b'].od - 1)}) + mowi('Zawsze tak mówiła', {y: 250, r: 92, maks: 860, x: 80, o: 1, s: wpada(f, L['4d'].od - 1)})
    + podpisy(f, {r: 96}), {s: wejscie(f, a) + mi(f, a, b, 0, .035, lin), x: wx, y: wy, oy: 1000});
};

// ---------------------------------------------------------------- 5. eksplozja: krewetki, zwiewany duch i niewzruszony kelner
const lata = (f) => {
  const k = f - Z.bum, w = mi(f, Z.bum + 14, Z.bum + 24, 0, 1), dy = 60 * (1 - mi(f, Z.wieje + 20, Z.wieje + 34, 0, 1, io)), wi = f >= Z.wieje ? f - Z.wieje : -1, od = wi < 0 ? 0 : wi;
  const zwiewa = k > 8 && od < 62 ? `<g opacity="${(.95 * (1 - zak((od - 40) / 20, 0, 1))).toFixed(2)}" transform="translate(${(-34 - 1.7 * od + 9 * Math.sin(f * .9)).toFixed(0)} ${(690 - 4.6 * od).toFixed(0)}) rotate(${(-5 - .5 * od + 5 * Math.sin(f * .7)).toFixed(1)} 160 200) scale(.4)"><clipPath id="ogon"><path d="M-300 -200 H 1100 V 860 ${Array.from({length: 7}, (_, i) => `q -50 ${i % 2 ? -90 : 90} -100 0`).join(' ')} H -300 Z"/></clipPath><g clip-path="url(#ogon)">${duchBylej({nastroj: 'spokoj', glos: 'o', powieki: 'gora', zr: 11, patrz: [14, 4], brwi: [[0, -20, -10], [0, -22, 10]], wiatr: -1.4}, 'dw')}</g></g>${wi >= 0 ? `<g transform="translate(${(40 - 1 * od).toFixed(0)} ${(720 - 15 * od + .16 * od * od).toFixed(0)}) rotate(${(-19 * od).toFixed(0)} 180 150) scale(.44)">${CIEMNE}</g>` : ''}` : '';
  return svg(`<g filter="url(#drga)">${zwiewa}${k >= 14 ? `<g transform="translate(${(726 + 420 * (1 - w)).toFixed(0)} 868) scale(.92)">${dostawia(kelner({powieki: 'pol', patrz: [-8, 16], brwi: [[0, -4, 0], [0, -12, 4]], wiatr: 1}, 'kw'), dy)}</g>` : ''}${fruwa(k - 2)}</g>`);
};
const s5 = (f) => {
  if (f >= Z.bum) return scenaWybuchu(n, f, {id: '5', koniec: S[4][1], rekwizyty: lata, napisy: [['JEJ KRZESŁO,', '', 116], ['JEJ WINO,', '', 128], ['JEJ', 'KREWETKI?!', 118, 118, 7], ['TO WRACAJ', 'QRWA', 118, 146, 15], ['DO SANDRY!!!', '', 118]]});
  const c = lont(n, f, LEWA), drga = 14 * c.p2;
  return kamera(restauracja(f) + widmo(f, duchBylej, {nastroj: 'usmiech', patrz: [-16, 8], naGlowie: CIEMNE}, SRODEK, .9 * (1 - .6 * c.p2)) + on(f, {nastroj: 'lekki', patrz: [-18, 2]}) + c.tlo + host(f, c.p ? c.mina : {powieki: 'gora', zr: 11}, c.gdzie) + svg(`<g filter="url(#drga)" transform="translate(0 ${(760 * c.p2).toFixed(0)})">${obrus()}${swieca(f, 880, 1412)}${kieliszek(720, 1440, 1.05)}<g transform="translate(300 1470)">${goraKrewetek(9)}</g></g>`) + winieta(.5),
  {s: 1.04 + .1 * c.p2, x: (los(f) - .5) * drga, y: (los(f + 9) - .5) * drga - 90 * c.p2, oy: 1300});
};

// ---------------------------------------------------------------- 6. kontra: skąd ona zna to imię
const s6 = (f) => {
  const [a, b] = S[5], im = f >= Z.imie, jak = f >= Z.jak, zg = f >= Z.zgadlam, sms = f >= Z.sms, od = f >= Z.odwraca, [x, y] = wstrzas(f, Z.odwraca + 5, 9, 7), ob = mi(f, Z.odwraca, Z.odwraca + 6, 0, 1, io), dz = sms && f < Z.sms + 28 ? 6 * Math.sin(f * 2.4) : 0, rusza = mi(f, Z.sms - 3, Z.sms + 6, 0, 1, io);
  const st = {sadza: 1, naGlowie: WE_WLOSACH, powieki: od ? 'pol' : sms || jak ? 'gora' : 'pol', zr: jak && !sms ? 10 : 13, patrz: od ? [-24, -14] : sms ? (f < Z.sms + 12 ? [4, 26] : f < Z.sms + 34 ? [25, 0] : [2, 6]) : zg ? [-25, -8] : jak ? [2, 4] : im ? [24, 0] : [2, 8], brwi: sms ? [[0, -20, -12], [0, -22, 12]] : zg ? [[0, -12, -6], [0, -14, 8]] : jak ? [[0, -20, -10], [0, -22, 10]] : [[0, 4, -4], [0, -8, 6]], glowa: [0, 6, 0], pot: sms ? zak((f - Z.sms) / 60, .01, 1) : 0};
  const obaj = {powieki: jak || sms ? 'gora' : 'wysoko', zr: sms ? 9 : 12, brwi: [[0, 6, 6], [0, -22, 8]]};
  return kamera(tlo('#0B0714', '#2A1622', '#8A3A24', 420, 1250, .5) + dymZGlowy(f, -110 + 408 * .85, 850, .9) + widmo(f, duchBylej, {...obaj, nastroj: 'spokoj', patrz: [-18, 14]}, {...SRODEK, y: 632}, .9)
    + host(f, st, {...LEWA, y: 822}) + on(f, {...obaj, patrz: [-20, 4]}, {y: 822})
    + (sms ? svg(`<g filter="url(#drga)"><g transform="translate(${(410 + dz).toFixed(1)} ${(1420 + 500 * (1 - rusza)).toFixed(0)}) rotate(-8) scale(1.7 ${(1.7 * Math.max(.04, Math.abs(1 - 2 * ob))).toFixed(3)})">${ob > .5 ? `<rect x="-46" y="-80" width="92" height="160" rx="18" fill="#3A2758" ${O(8)}/><circle cx="-20" cy="-52" r="13" fill="#231538" ${O(5)}/>` : telefonik(0, 6)}</g>${rusza > 0 ? `<g transform="translate(${(-420 * (1 - rusza)).toFixed(0)} ${(260 * (1 - rusza)).toFixed(0)})">${reka(300, 1470, [40, 2060], '#2A7A72')}</g>` : ''}</g>`) : '') + winieta(.45)
    + mowi(jak ? 'Nie mówiłem,<br>jak ma na&nbsp;imię' : 'Nie mówiłem,', {y: 240, r: 88, maks: 900, x: 80, o: 1, s: sms || !im ? 0 : jak ? .94 + .06 * skok(f, Z.jak) : wpada(f, L['6a'].od - 1)})
    + (sms && ob < 1 ? `<div style="position:absolute;left:90px;right:90px;top:250px;filter:url(#drgal);transform:rotate(-1.5deg) scale(${(wpada(f, Z.sms, .5) * (1 - ob)).toFixed(3)})"><div style="background:#FFF6EE;border:10px solid ${INK};border-radius:44px;padding:28px 34px;display:flex;align-items:center;gap:30px;box-shadow:12px 14px 0 rgba(15,5,30,.5)"><svg width="150" height="150" viewBox="0 0 150 150" style="flex:none"><clipPath id="awa"><circle cx="75" cy="75" r="66"/></clipPath><circle cx="75" cy="75" r="66" fill="#FF9DB4"/><g clip-path="url(#awa)"><g transform="translate(-33 -12) scale(.265)">${byla({nastroj: 'spokoj', powieki: 'pol', patrz: [0, 6], brwi: [[0, 8, 8], [0, -14, 8]]}, 'aw')}</g></g><circle cx="75" cy="75" r="66" fill="none" ${O(9)}/></svg><div style="color:${INK}"><div style="font:400 58px/1.05 'Titan One'">Sandra</div><div style="font:700 56px/1.16 Rubik;margin-top:6px">Czemu lajkujesz mi zdjęcie z&nbsp;2016?</div></div></div></div>` : '')
    + podpisy(f, {r: 136}),
  {s: wejscie(f, a, .04) + mi(f, a, b, 0, .03, lin), x, y});
};

// ---------------------------------------------------------------- 7. hasło: prowadzący przy czwartym nakryciu, duch na ramieniu
const s7 = (f) => {
  const [a, b] = S[6], mw = f >= F('7', 0) - 2, q = mi(f, a, a + 10, 0, 1), G = {x: -90 - 700 * (1 - q), y: 590, s: 1.05};
  return kamera(restauracja(f) + `<div style="position:absolute;inset:-80px;background:linear-gradient(180deg,rgba(18,10,36,.5),rgba(40,16,40,.4))"></div>`
    + widmo(f, duchBylej, {nastroj: 'usmiech', naGlowie: CIEMNE, patrz: [0, 6]}, {x: 316, y: 560, s: .92, id: 'd7', o: -13}, .9 * mi(f, a + 6, a + 16, 0, 1))
    + m.host(f, {powieki: mw ? 'pol' : 'zamkniete', patrz: [2, 12], brwi: [[0, 2, -10], [0, 18, 12]], glowa: [0, mw ? 6 : 14, 0]}, G)
    + svg(`<g filter="url(#drga)"><g transform="translate(${(-700 * (1 - q)).toFixed(0)} ${(5 * Math.sin(f * .12)).toFixed(1)})">${krewetka(520, 1086, 1.4, -30)}${reka(508, 1166, [420, 1640], '#6C62B0')}</g>${obrus(-150)}<g transform="translate(800 1256)">${goraKrewetek(8)}</g></g>`) + winieta(.4)
    + napis('O&nbsp;co&nbsp;wam', {y: 1296, r: 112, k: KREM, o: -1, s: mw ? wpada(f, F('7', 0) - 2, .8) : 0}) + napis(`<span style="color:${ZOL}">qrwa</span> chodzi?`, {y: 1418, r: 118, k: KREM, o: -1, s: f >= F('7', 1) - 3 ? wpada(f, F('7', 1) - 3, .8) : 0}),
  {s: wejscie(f, a) + mi(f, a, b, 0, .03, lin)});
};

// ---------------------------------------------------------------- 8. pytanie do widzów i pętla
const s8 = (f) => { const p = f >= Z.masz, kiw = [0, Math.sin(f * .3) * 3, Math.sin(f * .15) * 1.5];
  return scenaPytania(m, f, {id: '8', poczatek: s1(0),
    a: {tlo: '#7A2E9A', napis: 'jej', rysunek: `<g filter="url(#drga)" transform="translate(-20 590) scale(.75)">${bohaterka({powieki: p ? 'pol' : 'gora', zr: 13, patrz: p ? [2, 8] : [20, 22], brwi: [[0, -8, -4], [0, -16, 8]], glowa: kiw}, 'ka')}</g><g filter="url(#drga)">${telefonik(430, 1010, 10, 1.35)}<path d="M470 1300 L 446 1090" stroke="${INK}" stroke-width="92" stroke-linecap="round"/><path d="M470 1300 L 446 1090" stroke="#2A9D8F" stroke-width="70" stroke-linecap="round"/><circle cx="446" cy="1072" r="40" fill="#F6B791" ${O(9)}/></g>`},
    b: {tlo: '#2B8C7A', napis: 'jemu', rysunek: `<g filter="url(#drga)" transform="translate(476 600) scale(.75)">${hubert({powieki: 'pol', patrz: p ? [2, 8] : [-20, 6], brwi: [[0, -8, -8], [0, -10, 8]], glowa: kiw.map((q) => -q), nastroj: 'lekki'}, 'kb')}</g><g filter="url(#drga)">${dlonZPaznokciami(960, 1120, 1, -10, true)}</g>`}}); };

export const klatka = n.film([s1, s2, s3, s4, s5, s6, s7, s8]);
export const okladka = () => restauracja(4) + widmo(4, duchBylej, {nastroj: 'usmiech', naGlowie: CIEMNE, patrz: [0, 6]}, {...SRODEK, y: 640}, .95) + host(4, {powieki: 'gora', zr: 11, patrz: [2, 4], brwi: [[2, 14, 10], [-2, 20, -10]]}, {...LEWA, y: 800}) + on(2, {nastroj: 'lekki', powieki: 'wysoko', patrz: [-12, -14], brwi: [[0, -12, -10], [0, -14, 10]], glos: '-'}, {y: 800}) + svg(`<g filter="url(#drga)">${obrus(40)}${swieca(4, 880, 1452)}${kieliszek(640, 1490, 1.1)}<g transform="translate(300 1510)">${goraKrewetek()}</g></g>`) + winieta(.4)
  + napis('„Moja była”', {y: 300, r: 150, k: KREM, o: -3}) + napis('na&nbsp;naszej randce', {y: 490, r: 98, o: -2});
