// Odcinek 5 „Jak brat”: osiem scen, prowadzi stały prowadzący. Czasy z os.json (kwestie.mjs + dzwiek.py), więc obraz trzyma się głosu.
import os from './os.json';
import {MUSZKA, karolina} from '../../silnik/obsada';
import {dymZGlowy, lont, scenaWybuchu} from '../../silnik/wybuch';
import {kartaProwadzacego, scenaPytania} from '../../silnik/pytanie';
import {narzedzia} from '../../silnik/scena';
import {kaseta} from '../../silnik/przejscia';
import {INK, KREM, O, ROZ, ZOL, dymek, ekran, io, kamera, los, mi, mowi, napis, skok, svg, telefon, tlo, winieta, wstrzas, zak, zdjecie} from '../../silnik/rysunki';
import {kieliszek, obrus, restauracja, swieca} from '../../silnik/miejsca';
import {DANIA, klepanie, kranowka, portfel, portret, pudelko, rachunek, serpentyna, ulica, zdjecieKaroliny} from './rysunki';

export {os};
const n = narzedzia(os, {zamiany: {'dwadzieścia osiem lat': '28 lat', 'Sto osiemdziesiąt siedem złotych': '187 złotych'}});
const {Z, S, L, F, host, podpisy, wejscie} = n;
const wpada = (f, od, a = .4) => (f >= od ? a + (1 - a) * skok(f, od, 10, 18) : 0);
const lin = (x) => x;
/** Karolina w kadrze: rusza ustami, gdy mówi. */
const ona = (f, st = {}, {x = 440, y = 760, s = .85, id = 'k'} = {}) => svg(`<g filter="url(#drga)" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">${karolina({glos: os.twarze.ONA[f] ?? '-', glowa: [0, Math.sin(f * .09) * 3, Math.sin(f * .06) * 1.4], powieki: (f + 40) % 97 < 3 ? 'zamkniete' : 'pol', ...st}, id)}</g>`);
const muszka = (s = 1) => (s <= 0 ? '' : `<g transform="translate(406 668) scale(${s.toFixed(3)}) translate(-406 -668)">${MUSZKA}</g>`);

// ---------------------------------------------------------------- 1. hak
const przelew = (s) => (s <= 0 ? '' : `<div style="position:absolute;right:80px;top:800px;width:640px;filter:url(#drgal);transform:rotate(-2deg) scale(${s.toFixed(3)});transform-origin:100% 100%"><div style="background:#FFF6EE;border:10px solid ${INK};border-radius:46px 46px 14px 46px;overflow:hidden;box-shadow:12px 14px 0 rgba(15,5,30,.5);color:${INK};text-align:center"><div style="background:#1BD6A0;font:400 48px 'Titan One';color:#fff;padding:14px;-webkit-text-stroke:10px ${INK};paint-order:stroke fill">prośba o&nbsp;przelew</div><div style="font:400 120px/1.05 'Titan One';padding-top:10px">187 zł</div><div style="font:700 38px Rubik;color:#6B5B78;padding-bottom:20px">tytułem: za&nbsp;siostrę</div></div></div>`);
const s1 = (f) => {
  const po = f >= Z.przelew, [x, y, o] = wstrzas(f, Z.przelew, 20, 12);
  const st = po ? {powieki: 'pol', patrz: [2, 6], brwi: [[0, 6, 0], [0, -14, 6]]} : f >= Z.brat0 ? {powieki: 'gora', zr: 13, patrz: [-2, -16], brwi: [[0, -12, -4], [0, -16, 4]]} : {powieki: 'wysoko', patrz: [-6, -14], brwi: [[0, 0, 0], [0, -4, 0]]};
  return kamera(tlo('#0B0620', '#3A0F3A', '#C81E5A', 480, 1050) + winieta(.75) + host(f, st, {x: 60, y: 1090, s: .95})
    + dymek('Było super!', {y: 236, r: 62, maks: 700, x: 80, o: 1, s: 1}) + dymek('Jesteś dla mnie jak&nbsp;brat', {y: 408, r: 106, maks: 920, x: 80, o: -1.5, s: f < 8 ? mi(f, 0, 8, .97, 1) : 1 + (f >= Z.brat0 ? .05 * Math.exp(-(f - Z.brat0) / 7) : 0)})
    + przelew(wpada(f, Z.przelew)), {s: 1 + mi(f, 0, Z.przelew, 0, .045, lin) + (po ? .02 * skok(f, Z.przelew) : 0), x, y, o, oy: 900});
};

// ---------------------------------------------------------------- 2. profil
const PROFIL = {imie: 'Karolina', wiek: 28, opis: '3 km stąd · „Jestem niezależna”', tagi: ['wino', 'steki', 'desery']};
const paraTlo = `<div style="position:absolute;left:20px;right:20px;top:124px;height:810px;border-radius:30px;border:7px solid ${INK};background:linear-gradient(160deg,#FD267A,#FF6036);display:flex;align-items:center;justify-content:center;text-align:center;font:400 84px/1.05 'Titan One';color:#fff">mamy<br>parę!</div>`;
const s2 = (f) => {
  if (f < Z.karta) return kaseta(f, {od: Z.cofka, koniec: Z.karta, cofa: Z.przelew - 2, kadr: s1, napis: podpisy(f, {r: 118, dol: 1080})});
  const k = Z.karta, w = mi(f, k, k + 13, 0, 1), sw = mi(f, Z.biore, Z.biore + 10, 0, 1, io), po = f >= Z.biore + 6;
  const st = po ? {powieki: 'wysoko', patrz: [2, 4], brwi: [[0, -10, 0], [0, -20, 6]], glowa: [0, -6, 0], naGlowie: muszka(skok(f, Z.biore + 6, 10, 18))} : f >= Z.niezal ? {powieki: 'wysoko', patrz: [24, 0], brwi: [[0, -8, 0], [0, -10, 0]]} : {patrz: [25, 10]};
  return kamera(tlo('#1C1140', '#4A1B5C', '#FF4F78')
    + telefon(ekran(zdjecie(zdjecieKaroliny), {...PROFIL, x: sw * 700, o: sw * 24, lubie: f >= Z.biore - 7 ? skok(f, Z.biore - 7, 14, 20) : 0, pod: paraTlo, serce: f >= Z.biore ? 1 + .35 * Math.exp(-(f - Z.biore) / 4) : 1}), {x: 516 + (1 - w) * 760, y: 505, obrot: 5 + (1 - w) * 14, skala: .9})
    + host(f, st, {x: -118 - (1 - w) * 700, y: 900})
    + napis('Karolina, 28', {y: 236, r: 120, k: KREM, o: -2, s: f >= F('2', 1) - 3 ? wpada(f, F('2', 1) - 3, .7) : 0})
    + podpisy(f, {pomin: ['2.1']}), {s: wejscie(f, k) + mi(f, k, S[1][1], 0, .035, lin)});
};

// ---------------------------------------------------------------- 3. kolacja: rachunek rośnie
const KARTA = [['tatar', 42, 'tatar'], ['stek', 97, 'stek'], ['woda z&nbsp;kranu', 0, 'kran'], ['szarlotka', 24, 'szarl'], ['szarlotka 2', 24, 'wynos']];
const naStole = (wn, x, y, f, od, s = 1) => (f < od ? '' : `<g transform="translate(${x} ${(y - 260 * (1 - mi(f, od, od + 6, 0, 1, (q) => q * q))).toFixed(0)}) scale(${s})">${wn}</g>`);
const s3 = (f) => {
  const [a, b] = S[2], suma = f >= Z.suma, ile = KARTA.reduce((q, [, c, z]) => q + (f >= Z[z] ? c : 0), 0), ost = KARTA.filter(([, , z]) => f >= Z[z]).pop(), pul = ost ? 1 + .12 * Math.exp(-(f - Z[ost[2]]) / 4) : 1, [wx, wy] = wstrzas(f, Z.suma, 18, 11);
  const st = {naGlowie: muszka(), ...(suma ? {powieki: 'gora', zr: 10, patrz: [2, -18], brwi: [[0, -14, -8], [0, -18, 8]], pot: zak((f - Z.suma) / 40, .01, 1)} : f >= Z.szarl ? {powieki: 'gora', zr: 13, patrz: [20, -8], brwi: [[0, -8, -8], [0, -10, 8]], pot: zak((f - Z.szarl) / 60, .01, 1)} : f >= Z.woda ? {powieki: 'pol', patrz: [f >= Z.kran ? -10 : 22, 2], brwi: [[0, -4, -8], [0, -6, 8]]} : {powieki: 'wysoko', patrz: [f >= Z.tatar ? 4 : 24, f >= Z.tatar ? -18 : 0], brwi: [[0, 0, 0], [0, -8, 4]]})};
  const jej = {nastroj: 'usmiech', patrz: f >= Z.kol ? [-22, 4] : [-6, -10], powieki: f >= Z.tatar ? 'pol' : 'gora', brwi: [[0, -8, 0], [0, -12, 0]]};
  return kamera(restauracja(f) + ona(f, jej) + host(f, st, {x: -110, y: 760, s: .85}) + svg(`<g filter="url(#drga)">${obrus()}${swieca(f, 470, 1412)}${naStole(DANIA.tatar, 650, 1402, f, Z.tatar)}${naStole(DANIA.stek, 850, 1452, f, Z.stek, 1.05)}${naStole(kranowka(0, 0), 330, 1410, f, Z.kran, 1)}${naStole(DANIA.szarlotka, 610, 1500, f, Z.szarl)}${naStole(pudelko(), 928, 1392, f, Z.wynos, 1)}${suma ? portfel(180, 1480, f - Z.suma) : ''}</g>`)
    + winieta(.3)
    + rachunek('rachunek', KARTA.map(([t, c, z]) => [t, c, f >= Z[z] ? wpada(f, Z[z], .6) : 0]), ['razem', ile, ost ? (suma ? wpada(f, Z.suma, 1.4) : pul) : 0, suma ? '#D9202E' : INK], {x: 70, y: 232, w: 410, o: -2, r: 41, s: f >= Z.tatar - 5 ? wpada(f, Z.tatar - 5, .5) : 0})
    + mowi(f >= Z.stek - 3 ? 'Dla mnie tatar. I&nbsp;stek.' : 'Dla mnie tatar.', {y: 300, r: 66, maks: 480, x: 80, o: 1, s: f >= Z.woda ? 0 : wpada(f, L['3a'].od - 1)}) + mowi(['I&nbsp;szarlotka.', 'I&nbsp;druga&nbsp;na&nbsp;wynos,', 'dla&nbsp;koleżanki.'].slice(0, f >= Z.kol ? 3 : f >= F('3c', 1) - 2 ? 2 : 1).join('<br>'), {y: 310, r: 47, maks: 500, x: 70, o: 1, s: wpada(f, L['3c'].od - 1)})
    + podpisy(f, {r: 96}), {s: wejscie(f, a) + mi(f, a, b, 0, .035, lin), x: wx, y: wy, oy: 1000});
};

// ---------------------------------------------------------------- 4. pod domem
const s4 = (f) => {
  const [a, b] = S[3], oc = f >= Z.oczy, kl = f >= Z.klep, br = f >= Z.brat, t = kl ? Math.abs(Math.sin(Math.min(2 * Math.PI, (f - Z.klep) * .42))) : 0, w = mi(f, Z.klep - 9, Z.klep, 0, 1, io), [wx, wy] = wstrzas(f, Z.klep, 12, 8), zbl = mi(f, Z.oczy, Z.buziak + 12, 0, 1, io) * (1 - mi(f, Z.klep, Z.klep + 7, 0, 1));
  const st = {naGlowie: muszka(), ...(kl ? {powieki: 'gora', zr: 10, patrz: br ? [2, 8] : [20, 14], brwi: [[0, -16, -8], [0, -20, 8]], glowa: [0, 4 + 8 * t, 0]} : oc ? {powieki: 'zamkniete', nastroj: f > L['4a'].do ? 'dziobek' : 'spokoj', brwi: [[0, -14, 0], [0, -14, 0]], glowa: [34 * zbl, 6 * zbl, 7 * zbl]} : {powieki: 'pol', patrz: [22, 0], brwi: [[0, -2, 0], [0, -8, 4]]})};
  const jej = {nastroj: br || kl ? 'usmiech' : 'lekki', powieki: oc && !kl ? 'gora' : 'pol', patrz: kl ? [-18, 6] : oc ? [-14, 0] : [-20, 4], brwi: oc && !kl ? [[0, -14, -4], [0, -16, 6]] : [[0, -6, 0], [0, -8, 0]], glowa: [oc && !kl ? 22 * zbl : 0, 0, oc && !kl ? 5 * zbl : 0]};
  const serca = oc && !kl ? svg([0, 1, 2, 3].map((i) => { const q = ((f - Z.oczy) / 38 + i / 4) % 1; return `<path transform="translate(${(400 + 46 * Math.sin(i * 3 + q * 4)).toFixed(0)} ${(880 - 330 * q).toFixed(0)}) scale(${(1.3 * (1 - q)).toFixed(2)})" d="M0 34 C -48 4 -44 -30 -20 -32 C -8 -33 -2 -26 0 -16 C 2 -26 8 -33 20 -32 C 44 -30 48 4 0 34 Z" fill="${ROZ}" ${O(9)}/>`; }).join('')) : '';
  return kamera(ulica(f) + ona(f, jej, {x: 440, y: 800}) + host(f, st, {x: -110, y: 800, s: .88}) + svg(`<g filter="url(#drga)"><g transform="translate(800 1890) rotate(${(Math.sin(f * .1) * 3).toFixed(1)})">${pudelko(1.25)}</g>${w > 0 ? klepanie(500 + 330 * (1 - w), 1476 - 26 * t, [1200, 1790]) : ''}${kl && f < Z.klep + 14 ? `<path d="M396 1400 L 366 1360 M 452 1378 L 440 1330 M 516 1380 L 530 1332" stroke="${ZOL}" stroke-width="14" stroke-linecap="round"/>` : ''}</g>`) + serca + winieta(.45)
    + mowi('Jesteś dla mnie jak&nbsp;brat', {y: 300, r: 92, maks: 880, x: 80, o: 1, s: wpada(f, Z.brat)})
    + podpisy(f, {r: 96}), {s: wejscie(f, a) + mi(f, a, b, 0, .04, lin) + .05 * zbl, x: wx, y: wy, ox: 480, oy: 1150});
};

// ---------------------------------------------------------------- 5. eksplozja: portret rodzinny
const obraz = (f) => {
  const w = mi(f, Z.rama, Z.rama + 9, 0, 1), k = f - Z.peka;
  return svg(`<g filter="url(#drga)">${f >= Z.rama && k < 34 ? `<g transform="translate(${(846 + 520 * (1 - w)).toFixed(0)} 1060) rotate(${(4 + 3 * Math.sin(f * .5)).toFixed(1)}) scale(.56)">${portret(k < 0 ? -1 : k)}</g>` : ''}${f >= Z.bum + 6 ? serpentyna(f, 176, 730) : ''}</g>`);
};
const s5 = (f) => {
  if (f >= Z.bum) return scenaWybuchu(n, f, {id: '5', koniec: S[4][1], rekwizyty: obraz, napisy: [['JAK BRAT?!', '', 128], ['TO JA QRWA', 'ZAPŁACIŁEM', 112, 116, 24], ['ZA OBIAD', '', 128], ['RODZINNY?!!', '', 112]]});
  const c = lont(n, f, {x: -110, y: 800, s: .88}), drga = 14 * c.p2;
  return kamera(ulica(f) + ona(f, {nastroj: 'usmiech', patrz: [-18, 4]}, {x: 440, y: 800}) + c.tlo + host(f, {...(c.p ? c.mina : {powieki: 'gora', zr: 10}), naGlowie: muszka()}, c.gdzie) + winieta(.5),
  {s: 1.04 + .1 * c.p2, x: (los(f) - .5) * drga, y: (los(f + 9) - .5) * drga - 90 * c.p2, oy: 1300});
};

// ---------------------------------------------------------------- 6. kontra: jej rachunek
const JEJ = [['paznokcie', 160, 'pazn'], ['fryzjer', 180, 'fryz'], ['taksówka', 90, 'taxi']];
const s6 = (f) => {
  const [a, b] = S[5], G = {x: -150, y: 985, s: .98}, wi = f >= Z.winien, wy = f >= Z.wynik, br = f >= Z.brak, [x, y] = wstrzas(f, Z.wynik, 20, 11);
  const st = {sadza: 1, powieki: wy ? 'gora' : 'pol', zr: wy ? 11 : 15, patrz: br ? [f < Z.brak + 16 ? 14 : 0, f < Z.brak + 16 ? 18 : 4] : wy ? [24, 6] : [24, -8], brwi: wy ? [[0, -12, -10], [0, -14, 10]] : [[0, 2, -6], [0, -12, 8]], glowa: [0, 6, 0]};
  const poz = [...JEJ.map(([t, c, z]) => [t, c, f >= Z[z] ? wpada(f, Z[z], .6) : 0]), ['<b style="border-top:5px solid">suma</b>', '430', wi ? wpada(f, Z.winien, .6) : 0], ['− kolacja', '−187', f >= Z.winien + 9 ? wpada(f, Z.winien + 9, .6) : 0]];
  return kamera(tlo('#0B0714', '#2A1622', '#8A3A24', 420, 1250, .5) + dymZGlowy(f, G.x + 408, G.y + 90, .9) + host(f, st, G) + winieta(.5)
    + rachunek('rachunek od&nbsp;niej', poz, ['dopłata', '243', wy ? wpada(f, Z.wynik, 1.5) : 0, '#D9202E'], {x: 500, y: 566, w: 490, o: 2, r: 42, s: wpada(f, Z.pazn - 4, .5)})
    + dymek('Jesteś mi&nbsp;winien 243&nbsp;zł', {y: 246, r: 84, maks: 900, x: 70, o: -1.5, s: wpada(f, Z.winien)})
    + (br ? `<div style="position:absolute;left:500px;right:90px;top:1272px;filter:url(#drgal);transform:translateY(${(500 * (1 - mi(f, Z.brak, Z.brak + 9, 0, 1))).toFixed(0)}px)"><div style="background:#FFF6EE;border:10px solid ${INK};border-radius:44px;padding:24px 20px;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;box-shadow:12px 14px 0 rgba(15,5,30,.5)"><svg width="110" height="110" viewBox="0 0 110 110" style="flex:none"><circle cx="55" cy="55" r="46" fill="#E3213F" ${O(9)}/><path d="M36 36 L 74 74 M 74 36 L 36 74" stroke="#fff" stroke-width="13" stroke-linecap="round"/></svg><div style="font:400 58px/1.05 'Titan One';color:${INK}">Brak środków<div style="font:700 38px Rubik;color:#6B5B78;margin-top:8px">Na&nbsp;koncie: 3,20&nbsp;zł</div></div></div></div>` : ''),
  {s: wejscie(f, a, .04) + mi(f, a, b, 0, .03, lin), x, y});
};

// ---------------------------------------------------------------- 7. hasło: kranówka z kieliszka do wina
const s7 = (f) => {
  const [a, b] = S[6], mw = f >= F('7', 0) - 2, G = {x: 40, y: 580, s: 1.15};
  return kamera(tlo('#120A24', '#33183F', '#8A4A3A', 600, 700) + dymZGlowy(f, G.x + 468, G.y + 64, mi(f, a, b, .9, .35, lin))
    + host(f, {sadza: .32, powieki: mw ? 'pol' : 'zamkniete', patrz: [2, 12], brwi: [[0, 2, -10], [0, 18, 12]], glowa: [0, mw ? 8 : 16, 0], naGlowie: `<g transform="rotate(-24 406 668)">${MUSZKA}</g>`}, G)
    + svg(`<g filter="url(#drga)" transform="translate(0 ${(4 * Math.sin(f * .12)).toFixed(1)})">${kieliszek(880, 1180, 1.45, '#7CC4EA', 6)}<path d="M1200 1330 L 960 1190" stroke="${INK}" stroke-width="150" stroke-linecap="round"/><path d="M1200 1330 L 960 1190" stroke="#6C62B0" stroke-width="124" stroke-linecap="round"/><path d="M836 1150 C 816 1124 846 1100 878 1110 L 944 1112 C 990 1126 996 1190 958 1212 C 924 1230 872 1222 856 1196 C 838 1188 830 1168 836 1150 Z" fill="#F6B791" ${O(10)}/><path d="M850 1150 L 906 1146 M 858 1180 L 910 1176" fill="none" ${O(7)}/></g>`)
    + napis('O&nbsp;co&nbsp;wam', {y: 1290, r: 112, k: KREM, o: -1, s: mw ? wpada(f, F('7', 0) - 2, .8) : 0}) + napis(`<span style="color:${ZOL}">qrwa</span> chodzi?`, {y: 1414, r: 118, k: KREM, o: -1, s: f >= F('7', 1) - 3 ? wpada(f, F('7', 1) - 3, .8) : 0}),
  {s: wejscie(f, a) + mi(f, a, b, 0, .03, lin)});
};

// ---------------------------------------------------------------- 8. pytanie do widzów i pętla
const s8 = (f) => scenaPytania(n, f, {id: '8', poczatek: s1(0),
  a: {tlo: '#D9682B', napis: 'jej', rysunek: `<g filter="url(#drga)" transform="translate(-12 580) scale(.73)">${karolina({nastroj: 'usmiech', powieki: 'pol', patrz: f >= Z.masz ? [2, 8] : [22, 4], brwi: [[0, -8, 0], [0, -14, 4]], glowa: [0, Math.sin(f * .3) * 3, Math.sin(f * .15) * 1.5]}, 'ka')}</g><g filter="url(#drga)" transform="translate(420 1180) rotate(-4)">${pudelko(.95)}</g>`},
  b: {tlo: '#3D6FC4', napis: 'mnie', rysunek: `${kartaProwadzacego(n, f)}<g filter="url(#drga)" transform="translate(934 590) rotate(6)"><path d="M-62 -90 H 62 V 170 L 42 152 L 21 170 L 0 152 L -21 170 L -42 152 L -62 170 Z" fill="#FFFDF6" ${O(9)}/><text y="40" text-anchor="middle" font-family="Titan One" font-size="56" fill="#D9202E">187</text><path d="M-40 70 H 40 M -40 98 H 20 M -40 -30 H 40" stroke="#C9B6D6" stroke-width="9" stroke-linecap="round"/></g>`}});

export const klatka = n.film([s1, s2, s3, s4, s5, s6, s7, s8]);
export const okladka = () => tlo('#2A0F22', '#4A1830', '#FF9A4F', 560, 1000) + ona(2, {nastroj: 'usmiech', patrz: [-20, 2], powieki: 'pol', brwi: [[0, -8, 0], [0, -14, 4]], glos: '-'}, {x: 420, y: 880, s: .92}) + host(4, {powieki: 'gora', zr: 11, patrz: [2, 6], brwi: [[0, -14, -8], [0, -18, 8]], naGlowie: MUSZKA}, {x: -130, y: 880, s: .95})
  + napis(`„Jesteś jak <span style="color:${ROZ}">brat”</span>`, {y: 330, r: 142, k: KREM, o: -3}) + napis('187 zł', {y: 660, r: 150, o: 3});
