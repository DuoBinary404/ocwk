// Odcinek 6 „Na luzie”: osiem scen. Prowadzi bohaterka, stały prowadzący wchodzi po wybuchu. Czasy z os.json, więc obraz trzyma się głosu.
import os from './os.json';
import {bohaterka} from '../../silnik/bohaterka';
import {OKULARY_BABCI, babcia, damian, mama, pies} from '../../silnik/obsada';
import {dymZGlowy, lont, scenaWybuchu} from '../../silnik/wybuch';
import {scenaPytania} from '../../silnik/pytanie';
import {narzedzia} from '../../silnik/scena';
import {kaseta} from '../../silnik/przejscia';
import {INK, KREM, O, ZOL, dymek, ekran, io, kamera, los, mi, mowi, napis, skok, svg, telefon, tlo, winieta, wstrzas, zak, zdjecie} from '../../silnik/rysunki';
import {reka, telefonik} from '../../silnik/miejsca';
import {NA_GLOWIE, chmurka, chochla, fruwa, jadalnia, kalendarz, lyzka, nalewa, polaroid, rosol, stol, stolek, szczoteczki, teczka, wSwetrach, waza, zPsem, zdjecieDamiana} from './rysunki';

export {os};
const n = narzedzia(os, {kto: 'ONA', postac: bohaterka, zamiany: {'trzydzieści trzy lata': '33 lata', 'Sto dwadzieścia osób': '120 osób'}}), m = narzedzia(os);
const {Z, S, L, F, host, podpisy, wejscie} = n;
const wpada = (f, od, a = .4) => (f >= od ? a + (1 - a) * skok(f, od, 10, 18) : 0);
const lin = (x) => x;
const w = (kto, st, {x, y, s}, id) => svg(`<g filter="url(#drga)" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">${kto(st, id)}</g>`);
/** Damian w kadrze: rusza ustami, gdy mówi. */
const on = (f, st = {}, g = {x: 440, y: 760, s: .85}, id = 'd') => w(damian, {glos: os.twarze.ON[f] ?? '-', glowa: [0, Math.sin(f * .08) * 3, Math.sin(f * .05) * 1.5], powieki: (f + 30) % 91 < 3 ? 'zamkniete' : 'pol', ...st}, g, id);
const LEWA = {x: -110, y: 760, s: .85};

// ---------------------------------------------------------------- 1. hak: odjazd kamery od jej twarzy do rosołu
const s1 = (f) => {
  const q = mi(f, Z.rosol - 4, Z.rosol + 7, 0, 1, io), po = f >= Z.rosol, sp = f >= Z.lyzka, [x, y, o] = wstrzas(f, Z.lyzka, 12, 9), z = 1 - q;
  const st = po ? {powieki: 'pol', patrz: [2, 6], brwi: [[0, 6, 4], [0, -14, 6]]} : {powieki: 'pol', patrz: [-2, -16], brwi: [[0, 4, 0], [0, -8, 6]]};
  return kamera(kamera(jadalnia(f) + (z > 0 ? `<div style="position:absolute;inset:-300px;background:#1C0E2E;opacity:${(.62 * z).toFixed(3)}"></div>` : '') + host(f, st, LEWA) + on(f, {patrz: [-4, 22], powieki: 'pol', nastroj: 'lekki'}) + svg(`<g filter="url(#drga)">${telefonik(700, 1290, -8)}${reka(690, 1326, [760, 1700], '#F2A93B')}${sp ? '' : lyzka(396, 1180, 8) + reka(408, 1316, [350, 1700], '#2A9D8F')}${stol()}${waza(f, 548, 1400, .8)}${sp ? lyzka(318, 1300 + Math.min(1, (f - Z.lyzka) / 3) * 60, 200) : ''}${rosol(f, 250, 1480, 1)}${rosol(f, 820, 1490, 1)}</g>`) + winieta(.35),
    {s: 1 + .62 * z, x: 236 * z, y: 110 * z, ox: 237, oy: 1040})
    + dymek('Nie szukam nic&nbsp;poważnego', {y: 246, r: 100, maks: 930, x: 80, o: -1.5, s: f < 8 ? mi(f, 0, 8, .97, 1) : 1})
    + podpisy(f, {r: 100}), {s: 1 + mi(f, 0, S[0][1], 0, .03, lin), x, y, o, oy: 900});
};

// ---------------------------------------------------------------- 2. profil
const PROFIL = {imie: 'Damian', wiek: 33, opis: '2 km stąd · „Bez zobowiązań”', tagi: ['hamak', 'vibe', 'zero spiny']};
const paraTlo = `<div style="position:absolute;left:20px;right:20px;top:124px;height:810px;border-radius:30px;border:7px solid ${INK};background:linear-gradient(160deg,#FD267A,#FF6036);display:flex;align-items:center;justify-content:center;text-align:center;font:400 84px/1.05 'Titan One';color:#fff">mamy<br>parę!</div>`;
const s2 = (f) => {
  if (f < Z.karta) return kaseta(f, {od: Z.cofka, koniec: Z.karta, cofa: Z.lyzka - 2, kadr: s1, napis: podpisy(f, {r: 118, dol: 1000})});
  const k = Z.karta, we = mi(f, k, k + 13, 0, 1), sw = mi(f, Z.super, Z.super + 10, 0, 1, io), ja = f >= Z.jatez, dr = f >= Z.drga, tik = dr && [0, 1, 4, 5, 9, 10, 11, 15].includes(f - Z.drga);
  const st = dr ? {powieki: tik ? 'pol' : 'gora', zr: 12, patrz: [2, 4], brwi: [[0, 4, 6], [0, -22, 10]]} : ja ? {powieki: 'pol', patrz: [2, 6], brwi: [[0, 2, 0], [0, 2, 0]]} : f >= Z.luz ? {powieki: 'wysoko', patrz: [24, 0], brwi: [[0, -8, 0], [0, -14, 6]]} : {patrz: [25, 8]};
  return kamera(tlo('#1C1140', '#4A1B5C', '#FF4F78')
    + telefon(ekran(zdjecie(zdjecieDamiana), {...PROFIL, x: sw * 700, o: sw * 24, lubie: f >= Z.super - 7 ? skok(f, Z.super - 7, 14, 20) : 0, pod: paraTlo, serce: f >= Z.super ? 1 + .35 * Math.exp(-(f - Z.super) / 4) : 1}), {x: 516 + (1 - we) * 760, y: 505, obrot: 5 + (1 - we) * 14, skala: .9})
    + host(f, st, {x: -118 - (1 - we) * 700, y: 900})
    + (dr ? svg(`<g filter="url(#drga)" transform="translate(258 ${560 + 6 * Math.sin(f * .2)}) scale(${(1.06 * wpada(f, Z.drga)).toFixed(3)})">${chmurka}</g>`) : '')
    + napis('Damian, 33', {y: 236, r: 120, k: KREM, o: -2, s: f >= F('2', 1) - 3 ? wpada(f, F('2', 1) - 3, .7) : 0})
    + podpisy(f, {pomin: ['2.1']}), {s: wejscie(f, k) + mi(f, k, S[1][1], 0, .035, lin)});
};

// ---------------------------------------------------------------- 3. album „na luzie”
const ALBUM = [['f1', 272, 440, -6, szczoteczki, 'miesiąc'], ['f2', 808, 460, 5, zPsem, '3 miesiące'], ['f3', 540, 730, -2, wSwetrach, 'pół roku']];
const s3 = (f) => {
  const [a, b] = S[2], kim = f >= Z.kim, po = f >= Z.poco, ost = ALBUM.map(([z]) => Z[z] + 9).filter((q) => f >= q).pop() ?? 0, [wx, wy] = wstrzas(f, ost, 12, 7);
  const st = po ? {powieki: 'gora', zr: 11, patrz: [2, 4], brwi: [[2, 10, 8], [-2, 10, -8]]} : kim ? {powieki: 'wysoko', patrz: [24, -6], brwi: [[0, -14, -6], [0, -18, 6]]} : {powieki: 'pol', patrz: [f >= Z.f3 ? 2 : f >= Z.f2 ? 20 : -18, -22], brwi: [[0, 0, 0], [0, -10, 6]]};
  const blysk = Math.max(0, ...ALBUM.map(([z]) => (f >= Z[z] ? Math.exp(-(f - Z[z]) / 2.5) : 0)));
  return kamera(tlo('#2A1540', '#5A2450', '#FF9A5C', 540, 700, .6) + svg(`<g filter="url(#drga)">${ALBUM.map(([z, x, y, o, r, t], i) => polaroid(x, y, o, r, t, f >= Z[z] ? wpada(f, Z[z], 1.35) * (i === 2 ? .94 : 1.04) : 0, f >= Z[z] + 9 ? wpada(f, Z[z] + 9, 1.7) : 0, i)).join('')}</g>`)
    + host(f, st, {x: 222, y: 950, s: .78}) + winieta(.35)
    + mowi('Po co to&nbsp;nazywać?', {y: 690, r: 88, maks: 880, x: 80, o: 1, s: wpada(f, Z.poco)})
    + podpisy(f, {r: 96}) + `<div style="position:absolute;inset:0;background:#fff;opacity:${(.6 * blysk).toFixed(3)}"></div>`,
  {s: wejscie(f, a) + mi(f, a, b, 0, .03, lin), x: wx, y: wy, oy: 1000});
};

// ---------------------------------------------------------------- 4. „to moja koleżanka”
const s4 = (f) => {
  const [a, b] = S[3], ko = f >= Z.kolez;
  if (f < Z.stop) return kamera(jadalnia(f) + host(f, ko ? {powieki: 'gora', zr: 11, patrz: [24, 0], brwi: [[0, -14, -8], [0, -18, 8]]} : {powieki: 'wysoko', patrz: [2, 4], brwi: [[0, -6, 0], [0, -8, 0]], nastroj: 'spokoj'}, LEWA) + on(f, {patrz: ko ? [-20, 0] : [2, 4], powieki: 'wysoko', brwi: [[0, -10, 0], [0, -14, 0]]}) + svg(`<g filter="url(#drga)">${stol()}${waza(f, 548, 1400, .8)}${rosol(f, 250, 1480)}${rosol(f, 820, 1490)}</g>`) + winieta(.35)
    + mowi(ko ? 'Mamo, babciu,<br>to&nbsp;moja&nbsp;koleżanka' : 'Mamo, babciu,', {y: 250, r: 82, maks: 900, x: 80, o: 1, s: ko ? .92 + .08 * skok(f, Z.kolez) : wpada(f, F('4', 0) - 2)}), {s: wejscie(f, a) + mi(f, a, Z.stop, 0, .03, lin)});
  const ba = f >= Z.babcia, ka = f >= Z.kalendarz, [wx, wy] = wstrzas(f, Z.stop, 14, 9), kw = mi(f, Z.kalendarz, Z.kalendarz + 9, 0, 1), bl = f > Z.kalendarz + 14, op = mi(f, Z.babcia, Z.babcia + 5, -190, 0, (q) => q * q);
  return kamera(jadalnia(f, 'zegar') + w(mama, {powieki: 'gora', zr: 10, patrz: [ka ? 18 : 2, 4], brwi: [[0, -16, -8], [0, -20, 8]], nastroj: 'spokoj', glowa: [0, 0, 0]}, LEWA, 'ma')
    + w(babcia, {powieki: ba ? (bl ? 'wysoko' : 'gora') : 'pol', zr: ba ? 17 : 13, patrz: [2, 6], brwi: bl ? [[0, -10, 0], [0, -26, 8]] : [[0, ba ? -10 : 0, 0], [0, ba ? -12 : 0, 0]], nastroj: ka ? 'lekki' : 'spokoj', glowa: [0, ba ? 4 : 0, bl ? 5 : 0], naGlowie: ba ? `<g transform="translate(0 ${op.toFixed(0)})">${OKULARY_BABCI}</g>` : ''}, {x: 440, y: 760, s: .85}, 'ba')
    + svg(`<g filter="url(#drga)">${chochla(f, 392, 1190)}${reka(508, 916, [452, 1700], '#3F73C4')}<g transform="translate(612 1540) scale(.7)">${pies({zaslania: f >= Z.stop + 9, patrz: [0, -4]})}</g>${stol()}${waza(f, 230, 1440, .9)}${ka ? `<g transform="translate(796 ${(1350 + 560 * (1 - kw)).toFixed(0)}) rotate(-3) scale(1.05)">${kalendarz(f)}</g>` : ''}</g>`) + winieta(.4),
  {s: 1.03 + mi(f, Z.stop, b, 0, .09, lin), x: wx, y: wy, ox: ka ? 640 : 540, oy: 1050});
};

// ---------------------------------------------------------------- 5. eksplozja: makaron i niewzruszona babcia
const lata = (f) => { const we = mi(f, Z.bum + 14, Z.bum + 24, 0, 1); return svg(`<g filter="url(#drga)">${f >= Z.bum + 14 ? `<g transform="translate(${(726 + 420 * (1 - we)).toFixed(0)} 868) scale(.92)">${nalewa(f, babcia({powieki: 'pol', patrz: [-14, 14], nastroj: 'lekki', wiatr: 1, glowa: [0, 0, 3], naGlowie: OKULARY_BABCI}, 'bn'))}</g>` : ''}${fruwa(f - Z.bum - 2)}</g>`); };
const s5 = (f) => {
  if (f >= Z.bum) return scenaWybuchu(n, f, {id: '5', koniec: S[4][1], rekwizyty: lata, napisy: [['BABCIA PYTA', 'O DATĘ ŚLUBU', 108, 98, 14], ['A TY NIE WIESZ', '', 88], ['CO MY', 'QRWA', 128, 150, 7], ['ROBIMY?!!', '', 128]]});
  const c = lont(n, f, LEWA), drga = 14 * c.p2;
  return kamera(jadalnia(f) + on(f, {nastroj: 'lekki', patrz: [-18, 2]}) + c.tlo + host(f, c.p ? c.mina : {powieki: 'gora', zr: 11}, c.gdzie) + svg(`<g filter="url(#drga)" transform="translate(0 ${(760 * c.p2).toFixed(0)})">${stol()}${waza(f, 548, 1400, .8)}${rosol(f, 250, 1480)}${rosol(f, 820, 1490)}</g>`) + winieta(.5),
  {s: 1.04 + .1 * c.p2, x: (los(f) - .5) * drga, y: (los(f + 9) - .5) * drga - 90 * c.p2, oy: 1300});
};

// ---------------------------------------------------------------- 6. kontra: sala na 120 osób
const s6 = (f) => {
  const [a, b] = S[5], sa = f >= Z.sala, lu = f >= Z.luzie, wp = f >= Z.wpis - 6, dz = f >= Z.dzwoni && f < L['6a'].od + 4, [x, y] = wstrzas(f, Z.sala, 12, 8), bw = mi(f, Z.wpis - 6, Z.wpis + 5, 0, 1);
  const st = {sadza: 1, powieki: lu ? 'pol' : sa ? 'gora' : 'pol', zr: 13, patrz: lu ? [f >= Z.osob ? 2 : -24, f >= Z.osob ? 6 : -4] : [24, sa ? 0 : -4], brwi: lu ? [[0, -10, 0], [0, -14, 6]] : sa ? [[0, -18, -10], [0, -22, 10]] : [[0, 2, -6], [0, -12, 8]], glowa: [0, 6, 0], nastroj: 'spokoj', naGlowie: NA_GLOWIE};
  const jego = lu ? {powieki: 'gora', zr: f >= Z.osob ? 8 : 12, patrz: [f >= Z.osob ? -18 : -20, 2], brwi: [[0, -18, -8], [0, -22, 8]], pot: f >= Z.osob ? zak((f - Z.osob) / 50, .01, 1) : 0} : {powieki: 'pol', patrz: f < L['6a'].od ? [-8, 22] : [-18, 4], brwi: [[0, 6, 6], [0, -14, 8]]};
  const drz = dz ? 7 * Math.sin(f * 2.4) : 0;
  return kamera(tlo('#0B0714', '#2A1622', '#8A3A24', 420, 1250, .5) + dymZGlowy(f, -110 + 408 * .85, 850, .9) + host(f, st, {...LEWA, y: 822}) + on(f, jego, {x: 440, y: 822, s: .85}) + svg(`<g filter="url(#drga)">${telefonik(742 + drz, 1400, -8, 1.25)}${reka(730, 1450, [960, 2060], '#F2A93B')}</g>`) + winieta(.45)
    + mowi('Czemu dzwoni do&nbsp;mnie<br>sala weselna?', {y: 236, r: 70, maks: 940, x: 80, o: 1, s: lu && f >= Z.osob ? 0 : wpada(f, L['6a'].od - 1)})
    + (sa ? `<div style="position:absolute;left:110px;right:110px;top:${f >= Z.osob ? 330 : 540}px;filter:url(#drgal);transform:rotate(-1.5deg) scale(${wpada(f, Z.sala, .5).toFixed(3)})"><div style="background:#FFF6EE;border:10px solid ${INK};border-radius:44px;padding:26px 36px;display:flex;align-items:center;gap:30px;box-shadow:12px 14px 0 rgba(15,5,30,.5)"><svg width="120" height="120" viewBox="0 0 120 120" style="flex:none"><circle cx="60" cy="60" r="52" fill="#1BD6A0" ${O(9)}/><path d="M36 40 C 40 28 52 34 52 46 C 52 54 44 54 50 64 C 56 74 66 80 72 74 C 80 68 92 78 86 88 C 76 98 56 88 44 72 C 36 60 32 50 36 40 Z" fill="#fff" ${O(6)}/></svg><div style="color:${INK}"><div style="font:400 50px/1.05 'Titan One'">Sala Pod&nbsp;Łabędziem</div><div style="font:700 42px/1.2 Rubik;color:#6B5B78;margin-top:8px">Potwierdzamy sobotę, 18&nbsp;września</div></div></div></div>` : '')
    + (wp ? svg(`<g filter="url(#drga)" transform="translate(0 ${(900 * (1 - bw)).toFixed(0)})"><g transform="translate(268 1130) scale(.68)">${babcia({powieki: 'pol', patrz: [2, 18], nastroj: 'usmiech', brwi: [[0, -8, 0], [0, -12, 0]], glowa: [0, 10, 0], naGlowie: OKULARY_BABCI}, 'bw')}</g><g transform="translate(540 1690) rotate(-2) scale(1.25)">${kalendarz(f, mi(f, Z.wpis + 3, b - 8, 0, 1, lin), false)}</g></g>`) : '')
    + podpisy(f, {r: 116}),
  {s: wejscie(f, a, .04) + mi(f, a, b, 0, .03, lin), x, y});
};

// ---------------------------------------------------------------- 7. hasło: prowadzący z rosołem, pies patrzy z dołu
const s7 = (f) => {
  const [a, b] = S[6], mw = f >= F('7', 0) - 2, q = mi(f, a, a + 10, 0, 1), G = {x: -110 - 700 * (1 - q), y: 610, s: 1.08};
  return kamera(jadalnia(f, 'zegar') + `<div style="position:absolute;inset:-80px;background:linear-gradient(180deg,rgba(18,10,36,.72),rgba(40,16,40,.55))"></div>`
    + svg(`<g filter="url(#drga)" transform="translate(${(-700 * (1 - q)).toFixed(0)} ${(4 * Math.sin(f * .12)).toFixed(1)})">${reka(742, 838, [620, 1600], '#6C62B0')}${rosol(f, 760, 740, 1.05)}</g>`)
    + m.host(f, {powieki: mw ? 'pol' : 'zamkniete', patrz: [2, 12], brwi: [[0, 2, -10], [0, 18, 12]], glowa: [0, mw ? 6 : 14, 0]}, G)
    + svg(`<g filter="url(#drga)">${stolek(884, 1286)}<g transform="translate(884 1284) scale(.86)">${pies({patrz: [-9, -9], jezyk: true, ogon: 14 * Math.sin(f * .8)})}</g></g>`) + winieta(.4)
    + napis('O&nbsp;co&nbsp;wam', {y: 1290, r: 112, k: KREM, o: -1, s: mw ? wpada(f, F('7', 0) - 2, .8) : 0}) + napis(`<span style="color:${ZOL}">qrwa</span> chodzi?`, {y: 1414, r: 118, k: KREM, o: -1, s: f >= F('7', 1) - 3 ? wpada(f, F('7', 1) - 3, .8) : 0}),
  {s: wejscie(f, a) + mi(f, a, b, 0, .03, lin)});
};

// ---------------------------------------------------------------- 8. pytanie do widzów i pętla
const s8 = (f) => { const p = f >= Z.masz, kiw = [0, Math.sin(f * .3) * 3, Math.sin(f * .15) * 1.5];
  return scenaPytania(m, f, {id: '8', poczatek: s1(0),
    a: {tlo: '#7A2E9A', napis: 'jej', rysunek: `<g filter="url(#drga)" transform="translate(-20 600) scale(.75)">${bohaterka({powieki: 'pol', patrz: p ? [2, 8] : [24, 4], brwi: [[0, -4, 0], [0, -16, 8]], glowa: kiw, naGlowie: NA_GLOWIE}, 'ka')}</g><g filter="url(#drga)" transform="translate(424 1110) rotate(-6)">${teczka}</g>`},
    b: {tlo: '#2B8C7A', napis: 'jemu', rysunek: `<g filter="url(#drga)" transform="translate(492 590) scale(.73)">${damian({powieki: 'pol', patrz: p ? [2, 8] : [-20, 6], brwi: [[0, 4, 4], [0, -14, 8]], glowa: kiw.map((q) => -q), nastroj: 'lekki'}, 'kb')}</g><g filter="url(#drga)">${telefonik(948, 1100, 8, 1)}</g>`}}); };

export const klatka = n.film([s1, s2, s3, s4, s5, s6, s7, s8]);
export const okladka = () => jadalnia(4, 'pusta') + host(4, {powieki: 'gora', zr: 11, patrz: [2, 4], brwi: [[2, 14, 10], [-2, 20, -10]]}, LEWA) + on(2, {nastroj: 'usmiech', powieki: 'pol', patrz: [-18, 2], glos: '-'}) + svg(`<g filter="url(#drga)">${stol()}${waza(4, 548, 1400, .8)}${rosol(4, 250, 1480)}${rosol(4, 820, 1490)}</g>`) + winieta(.4)
  + napis('„Na luzie”', {y: 340, r: 156, k: KREM, o: -3}) + napis('na&nbsp;rosole u&nbsp;mamy', {y: 540, r: 98, o: -2});
