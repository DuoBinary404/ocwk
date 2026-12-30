// Odcinek 8 „Nic nie kupuj”: osiem scen, prowadzi stały prowadzący. Czasy z os.json (kwestie.mjs + dzwiek.py), więc obraz trzyma się głosu.
import os from './os.json';
import {magda} from '../../silnik/obsada';
import {dymZGlowy, lont, scenaWybuchu} from '../../silnik/wybuch';
import {kartaProwadzacego, scenaPytania} from '../../silnik/pytanie';
import {narzedzia} from '../../silnik/scena';
import {kaseta} from '../../silnik/przejscia';
import {INK, KREM, O, ROZ, ZOL, ekran, io, kamera, los, mi, mowi, napis, skok, svg, telefon, tlo, winieta, wstrzas, zak, zdjecie} from '../../silnik/rysunki';
import {czat, kalendarz, kanister, lista, naNim, pekajace, plyta, poprawia, prezent, przedpokoj, strzepy, sweter, zdjecieMagdy} from './rysunki';

export {os};
const n = narzedzia(os, {zamiany: {'trzydzieści lat': '30 lat'}});
const {Z, S, L, F, host, podpisy, wejscie} = n;
const wpada = (f, od, a = .4) => (f >= od ? a + (1 - a) * skok(f, od, 10, 18) : 0);
const lin = (x) => x;
/** Magda w kadrze: rusza ustami, gdy mówi. */
const ona = (f, st = {}, {x = 470, y = 806, s = .86, id = 'm'} = {}) => svg(`<g filter="url(#drga)" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">${magda({glos: os.twarze.ONA[f] ?? '-', glowa: [0, Math.sin(f * .09) * 3, Math.sin(f * .06) * 1.4], powieki: (f + 40) % 97 < 3 ? 'zamkniete' : 'pol', ...st}, id)}</g>`);
const JEGO = {x: -52, y: 800, s: .88};
/** Coś wystaje mu zza pleców. Od pierwszej klatki, wyjaśnia się w scenie 6. */
const zaPlecami = (f) => svg(`<g filter="url(#drga)">${kanister(96 + 2 * Math.sin(f * .1), 1500, .82, -13)}</g>`);

// ---------------------------------------------------------------- 1. hak
const s1 = (f) => {
  const po = f >= Z.napis, ci = f >= Z.cisza;
  const st = ci ? {powieki: 'gora', zr: 13, patrz: [f < Z.cisza + 9 ? -25 : 2, f < Z.cisza + 9 ? 8 : 4], brwi: [[0, -12, -8], [0, -14, 8]], pot: zak((f - Z.cisza) / 30, .01, 1)} : po ? {powieki: 'pol', patrz: [24, 0], brwi: [[0, -4, -4], [0, -12, 8]]} : {powieki: 'gora', zr: 13, patrz: [24, 2], brwi: [[0, -14, -6], [0, -16, 6]]};
  const jej = ci ? {powieki: 'pol', patrz: [-20, 2], brwi: [[0, 8, 6], [0, 8, -6]]} : po ? {powieki: 'wysoko', patrz: [-20, 0], brwi: [[0, 2, 4], [0, -14, 8]]} : {powieki: 'gora', patrz: [-18, 2], brwi: [[0, -10, -8], [0, -10, 8]]};
  return kamera(przedpokoj(f) + zaPlecami(f) + ona(f, jej) + host(f, st, JEGO) + svg(`<g filter="url(#drga)">${prezent(806, 1470 + 4 * Math.sin(f * .12), 1.05, 3)}</g>`) + winieta(.35)
    + mowi('Czyli nic nie&nbsp;masz?', {y: 224, r: 110, maks: 900, x: 80, o: 1, s: f < 8 ? mi(f, 0, 8, .97, 1) : 1}) + podpisy(f, {r: 100}),
  {s: 1 + mi(f, 0, S[0][1], 0, .045, lin), oy: 900});
};

// ---------------------------------------------------------------- 2. profil
const PROFIL = {imie: 'Magda', wiek: 30, opis: '3 km stąd · „Mówię wprost”', tagi: ['rower', 'luz', 'zero gierek']};
const paraTlo = `<div style="position:absolute;left:20px;right:20px;top:124px;height:810px;border-radius:30px;border:7px solid ${INK};background:linear-gradient(160deg,#FD267A,#FF6036);display:flex;align-items:center;justify-content:center;text-align:center;font:400 84px/1.05 'Titan One';color:#fff">mamy<br>parę!</div>`;
const lza = (q) => (q <= 0 ? '' : `<path transform="translate(${548 + 4 * q} ${372 + 96 * q}) scale(${(1.25 * Math.min(1, q * 5)).toFixed(2)})" d="M0 -22 C 12 -4 18 6 14 18 C 8 32 -8 32 -14 18 C -18 6 -12 -4 0 -22 Z" fill="#7CC9F0" ${O(7)}/><circle cx="516" cy="350" r="6" fill="#fff"/><circle cx="352" cy="350" r="6" fill="#fff"/>`);
const s2 = (f) => {
  if (f < Z.karta) return kaseta(f, {od: Z.cofka, koniec: Z.karta, cofa: Z.cisza - 2, kadr: s1, napis: podpisy(f, {r: 118, dol: 1000})});
  const k = Z.karta, w = mi(f, k, k + 13, 0, 1), sw = mi(f, Z.wreszcie, Z.wreszcie + 10, 0, 1, io), wr = f >= Z.wreszcie + 4;
  const st = wr ? {powieki: 'wysoko', patrz: [10, -14], brwi: [[0, -14, -14], [0, -14, 14]], glowa: [0, -4, 4], naGlowie: lza(mi(f, Z.wreszcie + 8, S[1][1], 0, 1, lin))} : f >= Z.wprost ? {powieki: 'wysoko', patrz: [24, 0], brwi: [[0, -12, -6], [0, -14, 6]]} : f >= Z.bez ? {powieki: 'pol', patrz: [24, 2], brwi: [[0, 2, 0], [0, -14, 8]]} : {patrz: [25, 10]};
  return kamera(tlo('#1C1140', '#4A1B5C', '#FF4F78')
    + telefon(ekran(zdjecie(zdjecieMagdy), {...PROFIL, x: sw * 700, o: sw * 24, lubie: f >= Z.wreszcie - 7 ? skok(f, Z.wreszcie - 7, 14, 20) : 0, pod: paraTlo, serce: f >= Z.wreszcie ? 1 + .35 * Math.exp(-(f - Z.wreszcie) / 4) : 1}), {x: 516 + (1 - w) * 760, y: 505, obrot: 5 + (1 - w) * 14, skala: .9})
    + host(f, st, {x: -118 - (1 - w) * 700, y: 900})
    + napis('Magda, 30', {y: 236, r: 120, k: KREM, o: -2, s: f >= F('2', 1) - 3 ? wpada(f, F('2', 1) - 3, .7) : 0})
    + podpisy(f, {pomin: ['2.1'], r: 92}), {s: wejscie(f, k) + mi(f, k, S[1][1], 0, .035, lin)});
};

// ---------------------------------------------------------------- 3. cztery razy nic
const NIC = [['nic1', '1', '1 lutego', 'Walentynki to&nbsp;komercja.<br>Nic nie&nbsp;chcę.', 42], ['nic2', '8', '8 lutego', 'Tylko nic nie&nbsp;kupuj.', 42], ['nic3', '12', '12 lutego', 'Serio. Nic.', 50], ['nic4', '13', '13 lutego', 'NIC!', 104]];
const s3 = (f) => {
  const [a, b] = S[2], ile = NIC.filter(([z]) => f >= Z[z]).length, i = Math.max(0, ile - 1), od = Z[NIC[i][0]], li = f >= Z.lista, pt = f >= Z.ptaszek, wl = mi(f, Z.lista, Z.lista + 9, 0, 1), [wx, wy] = wstrzas(f, od + 3, ile > 3 ? 20 : 9, 8), zr = f - (od - 4);
  const st = pt ? {powieki: 'pol', patrz: [2, 6], brwi: [[0, -8, 0], [0, -16, 4]], glowa: [0, 5 * Math.sin((f - Z.ptaszek) * .5) * Math.exp(-(f - Z.ptaszek) / 14), 0]} : li ? {powieki: 'pol', patrz: [24, 12], brwi: [[0, 4, 4], [0, 2, -4]]} : ile > 3 ? {powieki: 'gora', zr: 12, patrz: [22, -4], brwi: [[0, -14, -6], [0, -16, 6]]} : {powieki: 'pol', patrz: [24, -10], brwi: [[0, -2 * ile, 0], [0, -6 - 2 * ile, 4]], glowa: [0, ile > 1 ? 6 * Math.exp(-(f - od) / 8) : 0, 0]};
  return kamera(tlo('#1C1140', '#4A1B5C', '#FF4F78', 700, 700) + telefon(czat(NIC.map(([z, , d, t, r]) => [d, t, wpada(f, Z[z], .5), r])), {x: 470, y: 232, obrot: 2, skala: .92})
    + host(f, st, {x: -160, y: 960, s: .9}) + svg(`<g filter="url(#drga)">${kalendarz(232, 420, NIC[i][1], i ? NIC[i - 1][1] : '', i ? zr : -1)}</g>`)
    + (ile ? napis(`NIC × ${ile}`, {y: 640, r: 100, lewy: 40, prawy: 656, k: ile > 3 ? ROZ : ZOL, o: -4, s: 1 + .5 * Math.exp(-(f - od) / 4)}) : '')
    + (li ? svg(`<g filter="url(#drga)">${lista(752, 1140 + 900 * (1 - wl), 1.1, -4, mi(f, Z.ptaszek, Z.ptaszek + 9, 0, 1, lin))}</g>`) : '') + winieta(.3)
    + podpisy(f, {r: 112}), {s: wejscie(f, a) + mi(f, a, b, 0, .03, lin), x: wx, y: wy, oy: 1000});
};

// ---------------------------------------------------------------- 4. sweter
const s4 = (f) => {
  const [a, b] = S[3];
  if (f < Z.sweter) {
    const ot = f >= Z.otwiera, q = mi(f, Z.prezent, Z.prezent + 16, 0, 1, io), dr = ot ? Math.sin(f * 2.6) * 4 : 0, k = f - Z.otwiera - 7;
    return kamera(przedpokoj(f) + zaPlecami(f) + ona(f, {powieki: 'pol', patrz: [-20, 6], nastroj: ot ? 'usmiech' : 'spokoj', brwi: [[0, -10, 0], [0, -12, 0]]}) + host(f, ot ? {powieki: 'wysoko', patrz: [12, 26], brwi: [[0, -8, -6], [0, -10, 6]]} : {powieki: 'pol', patrz: [22, 14], brwi: [[0, -4, -4], [0, -10, 6]]}, JEGO) + svg(`<g filter="url(#drga)">${k < 3 ? prezent(806 - 270 * q + dr, 1470 - 30 * q, 1.05 + .06 * q, 3 - 5 * q + dr, false) : ''}${k < 3 ? `<circle cx="${(690 - 270 * q + dr).toFixed(0)}" cy="${1500 - 30 * q}" r="38" fill="#F6B791" ${O(10)}/><circle cx="${(934 - 270 * q + dr).toFixed(0)}" cy="${1500 - 30 * q}" r="38" fill="#F6B791" ${O(10)}/>` : ''}${strzepy(k, 540, 1420)}</g>`) + winieta(.35)
      + mowi(f >= F('4a', 1) - 2 ? 'To dla ciebie.<br>Drobiazg.' : 'To dla ciebie.', {y: 240, r: 92, maks: 860, x: 80, o: 1, s: f >= F('4a', 1) - 2 ? .94 + .06 * skok(f, F('4a', 1) - 2) : wpada(f, L['4a'].od - 1)}), {s: wejscie(f, a) + mi(f, a, Z.sweter, 0, .03, lin), oy: 1000});
  }
  if (f < Z.usmiech) {
    const tw = f >= Z.twarz, zb = mi(f, Z.twarz, Z.twarz + 7, 0, 1, io), [x, y] = wstrzas(f, Z.twarz, 16, 10), we = wpada(f, Z.sweter, .55);
    return kamera(przedpokoj(f, {y: 330, balony: false}) + host(f, tw ? {powieki: 'gora', zr: 9, patrz: [f >= Z.twarz + 18 ? 2 : 24, f >= Z.twarz + 18 ? 4 : 6], brwi: [[0, -18, -10], [0, -20, 10]]} : {powieki: 'wysoko', patrz: [24, 8], brwi: [[0, -8, -4], [0, -12, 6]]}, {x: -176, y: 850, s: .94})
      + svg(`<g filter="url(#drga)">${sweter(704, 1010 + 5 * Math.sin(f * .15), 1.06 * we, 2 + 1.5 * Math.sin(f * .12))}${strzepy(f - Z.sweter + 6, 640, 1300)}<circle cx="500" cy="800" r="40" fill="#F6B791" ${O(10)}/><circle cx="918" cy="812" r="40" fill="#F6B791" ${O(10)}/></g>`) + winieta(.4)
      + podpisy(f, {r: 116, dol: 1520}), {s: 1.02 + .06 * zb, x, y, ox: 800, oy: 1080});
  }
  const n5 = f >= Z.nic5, tik = [3, 4, 9, 10, 13, 20, 21, 25, 26, 33, 34, 39, 40, 46].includes(f - Z.usmiech), [x, y] = wstrzas(f, Z.nic5 + 2, 20, 10);
  return kamera(przedpokoj(f, {y: -500, balony: false}) + `<div style="position:absolute;inset:-80px;background:radial-gradient(circle at 50% 46%,transparent 24%,rgba(20,4,40,.78))"></div>` + ona(f, {nastroj: 'lekki', powieki: 'gora', zr: 9, patrz: [tik ? 3 : 0, 4], brwi: [[0, tik ? 0 : -12, 0], [0, -14, 0]], glowa: [tik ? 3 : 0, 0, 0]}, {x: 40, y: 560, s: 1.22, id: 'mz'}) + winieta(.3)
    + mowi('Nic się nie&nbsp;stało', {y: 236, r: 104, maks: 880, x: 80, o: 1, s: wpada(f, L['4c'].od - 1)}) + (n5 ? napis('NIC × 5', {y: 1330, r: 190, k: ROZ, o: -4, s: 1 + .9 * Math.exp(-(f - Z.nic5) / 3)}) : ''), {s: 1 + mi(f, Z.usmiech, b, 0, .1, lin), x, y, oy: 960});
};

// ---------------------------------------------------------------- 5. eksplozja: cztery kamienne „NIC”, balony i Magda, która poprawia włosy
const PLYTY = [[158, 720, -7], [922, 690, 6], [164, 930, 5], [918, 484, -5]];
const spada = (f) => { const k = f - Z.bum, w = mi(f, Z.bum + 14, Z.bum + 24, 0, 1); return svg(`<g filter="url(#drga)">${pekajace(f, k)}${k >= 14 ? `<g transform="translate(${(694 + 420 * (1 - w)).toFixed(0)} 868) scale(.92)">${poprawia(f, magda({nastroj: 'lekki', powieki: 'pol', patrz: [-12, 8], brwi: [[0, -8, 0], [0, -14, 4]], wiatr: .7}, 'mw'))}</g>` : ''}${PLYTY.map(([x, y, o], i) => { const od = Z.plyty + 5 * i, q = mi(f, od - 5, od, 0, 1, (t) => t * t); return f < od - 5 ? '' : plyta(x, y - 900 * (1 - q), 1.02, o, f >= Z.peka + 2 * i ? f - Z.peka - 2 * i : -1, i); }).join('')}</g>`); };
const s5 = (f) => {
  if (f >= Z.bum) return scenaWybuchu(n, f, {id: '5', koniec: S[4][1], rekwizyty: spada, napisy: [['CZTERY RAZY!', '', 112], ['CZTERY RAZY', 'NAPISAŁAŚ', 112, 122, 17], ['QRWA', 'NIC!!!', 132, 156, 16]]});
  const c = lont(n, f, JEGO), drga = 14 * c.p2;
  return kamera(przedpokoj(f) + (c.p2 < .08 ? zaPlecami(f) : '') + ona(f, {nastroj: 'lekki', powieki: 'gora', zr: 11, patrz: [-18, 4]}) + c.tlo + host(f, c.p ? c.mina : {powieki: 'gora', zr: 10}, c.gdzie) + winieta(.5),
  {s: 1.04 + .1 * c.p2, x: (los(f) - .5) * drga, y: (los(f + 9) - .5) * drga - 90 * c.p2, oy: 1300});
};

// ---------------------------------------------------------------- 6. kontra: jednak coś ma
const s6 = (f) => {
  const [a, b] = S[5], G = {...JEGO, y: 790}, ma = f >= Z.mam, pl = f >= Z.plyn, zi = f >= Z.zimowy, au = f >= Z.auto, w = mi(f, Z.mam, Z.mam + 12, 0, 1, io), [x, y] = wstrzas(f, Z.mam + 10, 10, 8), pul = 1 + .1 * Math.exp(-(f - Z.zimowy) / 5) * (zi ? 1 : 0), zb = mi(f, Z.plyn - 4, Z.plyn + 10, 0, 1, io) * (1 - mi(f, Z.auto - 14, Z.auto - 3, 0, 1, io));
  const st = {sadza: 1, powieki: 'pol', zr: 14, patrz: au ? [f >= L['6b'].do + 4 ? 2 : 24, f >= L['6b'].do + 4 ? 6 : -2] : pl ? [20, 24] : ma ? [10, 24] : f >= Z.dobra ? [-22, 10] : [2, 8], brwi: au ? [[0, -10, -10], [0, -14, 10]] : [[0, 2, -8], [0, -4, 10]], glowa: [0, 6, 0]};
  const jej = au ? {powieki: 'pol', patrz: [f < Z.auto + 4 ? -6 : -20, 2], brwi: [[0, 8, 6], [0, -14, 8]]} : pl ? {powieki: 'gora', zr: 12, patrz: [-16, 24], brwi: [[0, -14, -8], [0, -16, 8]]} : ma ? {powieki: 'gora', patrz: [-18, 22], brwi: [[0, -14, 0], [0, -16, 0]]} : {powieki: 'pol', patrz: [-20, 2], brwi: [[0, 4, 4], [0, -12, 8]]};
  return kamera(tlo('#0B0714', '#2A1622', '#8A3A24', 420, 1250, .5) + dymZGlowy(f, G.x + 408 * G.s, G.y + 90, .9) + (w < .02 ? `<div style="position:absolute;inset:0;transform:translateY(-60px)">${zaPlecami(f)}</div>` : '') + ona(f, jej, {y: 796}) + host(f, st, G) + winieta(.45)
    + (ma ? svg(`<g filter="url(#drga)">${kanister(120 + 430 * w, 1450 - 60 * w, (.82 + .2 * w) * pul, -13 * (1 - w) + 2 * Math.sin(f * .09), {spalona: true, paragon: wpada(f, Z.plyn + 6, .3)})}<circle cx="${(-50 + 440 * w).toFixed(0)}" cy="${(1490 - 60 * w).toFixed(0)}" r="42" fill="#D8BDB6" ${O(10)}/></g>`) : '')
    + mowi('Nie mam samochodu', {y: 250, r: 100, maks: 880, x: 80, o: 1, s: wpada(f, L['6b'].od - 1)})
  , {s: wejscie(f, a, .04) + mi(f, a, b, 0, .03, lin) + .1 * zb, x, y, oy: 1200}) + podpisy(f, {r: 116, dol: 450});
};

// ---------------------------------------------------------------- 7. hasło: w swetrze, z kanistrem
const s7 = (f) => {
  const [a, b] = S[6], mw = f >= F('7', 0) - 2, G = {x: 40, y: 232, s: 1};
  return kamera(tlo('#120A24', '#33183F', '#8A4A3A', 600, 700) + dymZGlowy(f, G.x + 408, G.y + 60, mi(f, a, b, .9, .35, lin))
    + host(f, {sadza: .32, powieki: mw ? 'pol' : 'zamkniete', patrz: [2, 12], brwi: [[0, 2, -10], [0, 18, 12]], glowa: [0, mw ? 6 : 14, 0]}, G)
    + svg(`<g filter="url(#drga)"><g transform="translate(${G.x} ${G.y})">${naNim}</g>${kanister(862, 1030, .9, 7, {spalona: true})}<circle cx="704" cy="1076" r="44" fill="#F0B79A" ${O(10)}/></g>`) + winieta(.35)
    + napis('O&nbsp;co&nbsp;wam', {y: 1346, r: 100, k: KREM, o: -1, s: mw ? wpada(f, F('7', 0) - 2, .8) : 0}) + napis(`<span style="color:${ZOL}">qrwa</span> chodzi?`, {y: 1448, r: 106, k: KREM, o: -1, s: f >= F('7', 1) - 3 ? wpada(f, F('7', 1) - 3, .8) : 0}),
  {s: wejscie(f, a) + mi(f, a, b, 0, .03, lin)});
};

// ---------------------------------------------------------------- 8. pytanie do widzów i pętla
const s8 = (f) => scenaPytania(n, f, {id: '8', poczatek: s1(0),
  a: {tlo: '#7A4AC0', napis: 'jej', rysunek: `<g filter="url(#drga)" transform="translate(-16 590) scale(.74)">${magda({nastroj: 'lekki', powieki: f >= Z.masz ? 'pol' : 'gora', patrz: f >= Z.masz ? [2, 8] : [22, 4], brwi: [[0, -8, 0], [0, -14, 4]], glowa: [0, Math.sin(f * .3) * 3, Math.sin(f * .15) * 1.5]}, 'ka')}</g><g filter="url(#drga)">${prezent(400, 1090, .62, -5, false)}</g>`},
  b: {tlo: '#3D6FC4', napis: 'mnie', rysunek: `${kartaProwadzacego(n, f)}<g filter="url(#drga)">${kanister(928, 1056, .5, 8)}</g>`}});

export const klatka = n.film([s1, s2, s3, s4, s5, s6, s7, s8]);
export const okladka = () => przedpokoj(4, {y: 640}) + ona(2, {nastroj: 'lekki', powieki: 'gora', zr: 10, patrz: [-18, 2], brwi: [[0, -8, 0], [0, -14, 4]], glos: '-'}, {y: 880}) + svg(`<g filter="url(#drga)">${kanister(96, 1560, .82, -13)}</g>`) + host(4, {powieki: 'gora', zr: 11, patrz: [2, 6], brwi: [[0, -14, -8], [0, -18, 8]]}, {...JEGO, y: 874}) + svg(`<g filter="url(#drga)">${prezent(806, 1500, 1.05, 3)}</g>`)
  + napis(`„Tylko <span style="color:${ROZ}">nic</span>`, {y: 300, r: 150, k: KREM, o: -3}) + napis('nie kupuj”', {y: 450, r: 150, k: KREM, o: -3});
