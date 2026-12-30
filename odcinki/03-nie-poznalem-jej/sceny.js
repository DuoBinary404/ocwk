// Odcinek 3 „Nie poznałem jej”: osiem scen. Czasy z os.json (kwestie.mjs + dzwiek.py), więc obraz trzyma się głosu.
import os from './os.json';
import {dymZGlowy, lont, scenaWybuchu} from '../../silnik/wybuch';
import {kartaProwadzacego, scenaPytania} from '../../silnik/pytanie';
import {narzedzia} from '../../silnik/scena';
import {kaseta} from '../../silnik/przejscia';
import {INK, KREM, O, ROZ, ZOL, dymek, ekran, io, kamera, los, mi, napis, pisze, skok, svg, telefon, tlo, winieta, wstrzas, zak, zdjecie} from '../../silnik/rysunki';
import {auto, cegla, jejTelefon, kawiarnia, lada, mowi, reka, rekaZGory, tablica, talerz, wiola, zdjecieWioli, zdjecieZAutem, zdjecieZKolega} from './rysunki';

export {os};
const n = narzedzia(os, {zamiany: {'dwadzieścia dziewięć lat': '29 lat'}});
const {Z, S, L, F, host, podpisy, wejscie} = n;
const wpada = (f, od, a = .4) => (f >= od ? a + (1 - a) * skok(f, od, 10, 18) : 0);
const lin = (x) => x;
/** Wiola w kadrze: rusza ustami, gdy mówi. */
const ona = (f, st = {}, {x = 440, y = 760, s = .85, id = 'w'} = {}) => svg(`<g filter="url(#drga)" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">${wiola({glos: os.twarze.ONA[f] ?? '-', glowa: [0, Math.sin(f * .09) * 3, Math.sin(f * .06) * 1.4], powieki: (f + 40) % 97 < 3 ? 'zamkniete' : 'pol', ...st}, id)}</g>`);
const blat = (wn, dy = 0) => svg(`<g filter="url(#drga)">${lada(dy)}<g transform="translate(0 ${dy.toFixed(0)})">${wn}</g></g>`);

// ---------------------------------------------------------------- 1. hak: ona siedzi tuż obok
const s1 = (f) => {
  const po = f >= Z.obok, w = f >= Z.widelec, q = mi(f, Z.widelec, Z.widelec + 12, 0, 1), [x, y, o] = wstrzas(f, Z.obok, 22, 12), oko = mi(f, Z.widelec - 8, Z.widelec + 14, 0, 1, io);
  const st = po ? {powieki: 'gora', zr: 12, patrz: [-6 + 32 * oko, -6 + 12 * oko], brwi: [[0, -14, -4], [0, -18, 4]]} : {powieki: 'wysoko', patrz: [-6, -12], brwi: [[0, 4, 0], [0, 4, 0]]};
  return kamera(tlo('#0B0620', '#3A0F3A', '#C81E5A', 480, 1050) + winieta(.8) + host(f, st, {x: 60, y: 1050, s: .95})
    + dymek('Gdzie&nbsp;jesteś?', {moje: true, y: 350, r: 104, maks: 960, x: 80, o: -2, s: f < 8 ? mi(f, 0, 8, .97, 1) : 1})
    + pisze(f, {y: 676, x: 80, kto: 'Wiola', s: f >= Z.pisze && !po ? 1.25 * skok(f, Z.pisze, 12, 18) : 0})
    + dymek('Obok ciebie', {y: 636, r: 124, maks: 960, x: 80, o: 2, s: wpada(f, Z.obok)})
    + (w ? svg(`<g filter="url(#drga)">${reka(1130 - 330 * q + 8 * Math.sin(f * .3), 1240 + 10 * Math.sin(f * .22), [1320, 1640])}</g>`) : ''),
  {s: 1 + mi(f, 0, Z.obok, 0, .045, lin) + (po ? .03 * skok(f, Z.obok) : 0), x, y, o, oy: 900});
};

// ---------------------------------------------------------------- 2. profil
const PROFIL = {imie: 'Wiola', wiek: 29, opis: '2 km stąd · „Nie znoszę kłamców”', tagi: ['joga', 'smoothie', 'plaża']};
const s2 = (f) => {
  if (f < Z.karta) return kaseta(f, {od: Z.cofka, koniec: Z.karta, cofa: Z.obok - 2, kadr: s1, napis: podpisy(f, {r: 118, dol: 1000})});
  const k = Z.karta, w = mi(f, k, k + 13, 0, 1), sw = mi(f, Z.biore, Z.biore + 10, 0, 1, io), jego = f >= Z.jego;
  const pod = `<div style="position:absolute;left:20px;right:20px;top:124px;height:810px;border-radius:30px;overflow:hidden;border:7px solid ${INK}">${zdjecie(zdjecieZAutem)}<div style="position:absolute;left:18px;top:34px;padding:6px 20px;border-radius:26px;background:rgba(20,5,25,.7);font:700 30px Rubik;color:#fff">Twój profil</div></div>`;
  const st = jego ? {powieki: 'pol', patrz: [22, 4], brwi: [[0, -4, 0], [0, -22, 8]], glowa: [0, -6, -3]} : f >= F('2', 3) - 4 ? {powieki: 'wysoko', patrz: [24, 0], brwi: [[0, -8, 0], [0, -10, 0]]} : {patrz: [25, 10]};
  return kamera(tlo('#1C1140', '#4A1B5C', '#FF4F78')
    + telefon(ekran(zdjecie(zdjecieWioli), {...PROFIL, x: sw * 700, o: sw * 24, lubie: f >= Z.biore - 7 ? skok(f, Z.biore - 7, 14, 20) : 0, pod, serce: f >= Z.biore ? 1 + .35 * Math.exp(-(f - Z.biore) / 4) : 1}), {x: 516 + (1 - w) * 760, y: 505, obrot: 5 + (1 - w) * 14, skala: .9})
    + host(f, st, {x: -118 - (1 - w) * 700, y: 900})
    + (jego ? `<div style="position:absolute;filter:url(#drga);left:560px;top:404px;width:440px;height:128px;border-radius:32px;background:#1BD6A0;border:11px solid ${INK};text-align:center;font:400 62px/104px 'Titan One';color:#fff;transform:rotate(-7deg) scale(${wpada(f, Z.jego, .3).toFixed(3)});-webkit-text-stroke:12px ${INK};paint-order:stroke fill">mamy parę!</div>` : '')
    + napis('Wiola, 29', {y: 236, r: 130, k: KREM, o: -2, s: f >= F('2', 1) - 3 ? wpada(f, F('2', 1) - 3, .7) : 0})
    + podpisy(f, {pomin: ['2.1']}), {s: wejscie(f, k) + mi(f, k, S[1][1], 0, .035, lin)});
};

// ---------------------------------------------------------------- 3. czekanie: pani obok pika
const s3 = (f) => {
  const [a, b] = S[2], p1 = f >= Z.ping1, p2 = f >= Z.ping2, je = (f - a) % 46, q = f < Z.ping2 ? .5 - .5 * Math.cos(Math.min(1, je / 30) * Math.PI * 2) : 0, [wx, wy] = wstrzas(f, Z.ping2, 12, 9);
  const zerka = p2 ? f >= Z.ping2 + 8 : p1 ? f >= Z.ping1 + 5 && f < Z.halo - 6 : f >= Z.sernik + 4 && f < Z.sernik + 30;
  const st = p2 ? {powieki: 'gora', zr: 12, patrz: zerka ? [27, 4] : [4, 14], brwi: [[0, -14, -4], [0, -18, 4]]} : zerka ? {powieki: 'pol', patrz: [27, 2], brwi: [[0, 0, 0], [0, -14, 6]]} : {powieki: 'pol', patrz: [2, 18], brwi: [[0, 4, 0], [0, 4, 0]]};
  const pika = p2 ? f - Z.ping2 : p1 ? f - Z.ping1 : -1;
  return kamera(kawiarnia(f) + ona(f, {glos: '-'}) + host(f, st, {x: -110, y: 760, s: .85})
    + svg(`<g filter="url(#drga)">${rekaZGory(478 + 170 * q, 1352 - 120 * q, q > .5)}</g>`) + tablica() + blat(talerz(492, 1376, 1 - .45 * zak((f - a) / (b - a), 0, 1)) + jejTelefon(790, 1400, pika))
    + winieta(p2 ? .7 : .3)
    + dymek('Jestem', {moje: true, y: 280, r: 92, maks: 700, x: 90, o: -1, s: wpada(f, Z.jestem)}) + dymek('Halo?', {moje: true, y: 520, r: 104, maks: 700, x: 90, o: 1, s: wpada(f, Z.halo)})
    + podpisy(f), {s: wejscie(f, a) + mi(f, a, b, 0, .05, lin) + (p2 ? .06 * mi(f, Z.ping2, b, 0, 1) : 0), x: wx, y: wy, ox: 560, oy: 1150});
};

// ---------------------------------------------------------------- 4. poznanie
const polaroid = (f) => { const w = mi(f, Z.kiedy, Z.kiedy + 10, 0, 1), k = f >= Z.kilo; return `<div style="position:absolute;inset:0;transform:translate(${(-620 * (1 - w)).toFixed(0)}px,0) rotate(${(-5 - 12 * (1 - w)).toFixed(1)}deg);transform-origin:290px 540px">` + svg(`<g filter="url(#drga)"><rect x="104" y="262" width="390" height="520" rx="16" fill="#0A0314" opacity=".5"/><rect x="90" y="246" width="390" height="520" rx="16" fill="#FFF6EE" ${O(12)}/><clipPath id="po"><rect x="112" y="268" width="346" height="390"/></clipPath><g clip-path="url(#po)"><g transform="translate(62 104) scale(.8)">${zdjecieWioli}</g></g><rect x="112" y="268" width="346" height="390" fill="none" ${O(7)}/></g>`)
  + `<div style="position:absolute;left:90px;width:390px;top:676px;text-align:center;font:800 ${k ? 50 : 54}px Rubik;color:${k ? '#C81E5A' : INK};transform:scale(${k ? wpada(f, Z.kilo, 1.7).toFixed(3) : 1})">${k ? '30 kilo temu' : 'z&nbsp;kiedy?'}</div></div>`; };
const s4 = (f) => {
  const [a, b] = S[3], t = mi(f, Z.wychyla, Z.wychyla + 11, 0, 1, io), kd = f >= Z.kiedy, tr = f >= Z.troche, [wx, wy] = wstrzas(f, Z.wychyla + 6, 16, 10), mowiO = f >= Z.pepek && f <= L['4d'].do;
  const st = f < Z.fryzura ? {powieki: 'gora', zr: 11, patrz: [26, 0], brwi: [[0, -20, -6], [0, -24, 6]], pot: zak((f - a) / 60, .01, 1)} : f < Z.kiedy ? {powieki: 'pol', patrz: [26, 2], brwi: [[0, 2, 0], [0, -18, 8]]} : tr ? {powieki: 'gora', zr: 13, patrz: [2, 6], brwi: [[0, -4, 0], [0, -22, 8]]} : f < L['4c'].do + 4 ? {powieki: 'wysoko', patrz: [4, -20], brwi: [[0, 6, 8], [0, -10, 4]]} : {powieki: 'pol', patrz: [26, 0], brwi: [[0, 0, 0], [0, -14, 6]]};
  const jeOd = L['4b'].do + 10, je = f >= jeOd && f < L['4d'].od - 6 ? f - jeOd : f > L['4d'].do + 8 ? f - L['4d'].do - 8 : -1, kes = je >= 0 ? (je < 12 ? io(je / 12) : 1 - .8 * io(zak((je - 16) / 14, 0, 1))) : mowiO ? .28 + .08 * Math.sin(f * .5) : .22 + .06 * Math.sin(f * .35);
  const jej = {nastroj: 'szeroki', patrz: f < Z.fryzura + 10 ? [-22, 0] : mowiO ? [-6, 16] : [-24, 4], powieki: f < Z.fryzura ? 'gora' : 'pol', brwi: [[0, -10, 0], [0, -14, 4]], kes, je: je >= 14 ? je : -1};
  return kamera(kawiarnia(f) + (kd ? polaroid(f) : '') + ona(f, jej, {y: 760 + 40 * (1 - t)}) + host(f, st, {x: -110, y: 760, s: .85}) + tablica(620 * t, 24 * t) + blat(talerz(560, 1384, .5) + jejTelefon(842, 1410))
    + winieta(.25)
    + mowi('Zmieniłam<br>fryzurę', {y: 280, r: 96, maks: 760, x: 90, o: 1.5, s: kd ? 0 : wpada(f, Z.fryzura)})
    + mowi('Sprzed&nbsp;30&nbsp;kilo', {y: 268, r: 54, maks: 520, x: 90, o: 1, s: wpada(f, L['4d'].od - 1)}) + mowi('Trochę mnie<br>ulało w&nbsp;pępku', {y: 436, r: 58, maks: 500, x: 90, o: -1, s: wpada(f, Z.pepek)})
    + podpisy(f, {r: tr ? 140 : 88}), {s: wejscie(f, a, .04) + mi(f, a, b, 0, .03, lin) + (tr ? .05 * mi(f, Z.troche, b, 0, 1) : 0), x: wx, y: wy, ox: 500, oy: 1080});
};

// ---------------------------------------------------------------- 5. eksplozja: „nic razem nie zbudujemy”
const CEGLY = [['zaufanie', 'c1'], ['kredyt', 'c2'], ['pies', 'c3'], ['wspólne konto', 'c4']];
const budowa = (f) => {
  const wali = f - Z.wali, mur = CEGLY.map(([t, k], i) => { if (f < Z[k]) return ''; const y0 = 1190 - i * 99, y = y0 - 700 * (1 - mi(f, Z[k], Z[k] + 6, 0, 1, (x) => x * x)), chw = i * 1.6 * Math.sin(f * .3 + i);
    return wali < 0 ? cegla(238 + chw, y, t, chw * .5, .88) : cegla(238 + (i % 2 ? 26 : -14) * wali + (los(i) - .3) * 14 * wali, y0 - (15 + 9 * i) * wali + 1.35 * wali * wali, t, (i % 2 ? 9 : -11) * wali, .88); }).join('');
  const w = zak((f - Z.bum) / 6, 0, 1), je = f % 34;
  return svg(`<g filter="url(#drga)"><g transform="translate(640 ${(960 + 6 * Math.sin(f * 1.3)).toFixed(1)}) scale(.5)">${wiola({powieki: 'pol', patrz: [-20, -6], brwi: [[0, -4, 0], [0, -16, 6]], wiatr: w * (.85 + .15 * Math.sin(f * .9)), kes: je < 9 ? io(je / 9) : 1 - .75 * io(zak((je - 13) / 12, 0, 1)), je: je >= 11 || f > Z.bum + 34 ? f : -1}, 'ww')}</g>${mur}</g>`);
};
const s5 = (f) => {
  if (f >= Z.bum) return scenaWybuchu(n, f, {id: '5', koniec: S[4][1], rekwizyty: budowa, napisy: [['MNIE NIE CHODZI', 'O KILOGRAMY!', 100, 118, 14], ['ALE JAK ZACZYNAMY', 'RELACJĘ', 80, 128, 18], ['OD KŁAMSTWA'], ['TO NIC', 'RAZEM', 128, 128, 7], ['NIE', 'ZBUDUJEMY!!!', 128, 90, 5]]});
  const c = lont(n, f, {x: -110, y: 760, s: .85}), drga = 14 * c.p2;
  return kamera(kawiarnia(f) + ona(f, {je: f, kes: .25, patrz: [-24, 0], brwi: [[0, -8, 0], [0, -16, 4]]}) + c.tlo + host(f, c.p ? c.mina : {powieki: 'gora', zr: 13}, c.gdzie) + blat(talerz(560, 1384, .4) + jejTelefon(842, 1410), 700 * c.p2) + winieta(.5),
  {s: 1.03 + .1 * c.p2, x: (los(f) - .5) * drga, y: (los(f + 9) - .5) * drga - 90 * c.p2, oy: 1300});
};

// ---------------------------------------------------------------- 6. kontra: auto kolegi
const s6 = (f) => {
  const [a, b] = S[5], w = mi(f, Z.foto, Z.foto + 10, 0, 1), k = f >= Z.kolegi, szer = mi(f, Z.kolegi + 3, Z.kolegi + 17, 560, 836, io), znika = mi(f, Z.bus - 2, Z.bus + 8, 0, 1, io), bus = f >= Z.bus ? -640 + (f - Z.bus) * 40 : null, [wx, wy] = wstrzas(f, Z.kolegi, 10, 8);
  const st = {sadza: 1, powieki: k ? 'pol' : f < Z.foto ? 'pol' : 'gora', zr: 13, patrz: f >= Z.bus ? [20, -18] : k ? [-24, 14] : f >= Z.foto ? [12, -20] : [26, 0], brwi: k ? [[0, 2, -12], [0, 4, 12]] : [[0, -8, -6], [0, -10, 6]], glowa: [0, k ? 12 : 4, k ? -3 : 0]};
  const foto = `<div style="position:absolute;inset:0;transform:translateY(${(-900 * (1 - w) - 900 * znika).toFixed(0)}px) rotate(-2deg);transform-origin:540px 600px">` + svg(`<g filter="url(#drga)"><rect x="112" y="420" width="${szer + 34}" height="424" rx="18" fill="#0A0314" opacity=".5"/><rect x="98" y="404" width="${szer + 34}" height="424" rx="18" fill="#FFF6EE" ${O(12)}/><clipPath id="af"><rect x="115" y="421" width="${szer}" height="390"/></clipPath><g clip-path="url(#af)"><g transform="translate(115 421) scale(.93 .887)">${zdjecieZKolega}</g></g><rect x="115" y="421" width="${szer}" height="390" fill="none" ${O(7)}/></g>`) + '</div>';
  return kamera(kawiarnia(f, {bus}) + dymZGlowy(f, 236, 850, .8) + ona(f, {patrz: k ? [-24, 4] : f < Z.foto ? [-24, 0] : [-14, -16], powieki: 'pol', brwi: [[0, 0, 0], [0, -26, 10]], nastroj: k && f > L['6b'].do ? 'szeroki' : 'lekki', kes: .2}) + host(f, st, {x: -110, y: 780, s: .85}) + foto + blat(talerz(560, 1384, .4) + jejTelefon(842, 1410)) + winieta(.35)
    + mowi('A&nbsp;gdzie auto ze&nbsp;zdjęcia?', {y: 246, r: 64, maks: 940, x: 70, o: 1, s: f >= Z.bus ? 1 - znika : wpada(f, Z.auto)})
    + podpisy(f, {r: 116}), {s: wejscie(f, a, .04) + mi(f, a, b, 0, .03, lin), x: wx, y: wy, ox: 480, oy: 1050});
};

// ---------------------------------------------------------------- 7. hasło: ona podsuwa mu resztkę sernika
const s7 = (f) => {
  const [a, b] = S[6], m = f >= F('7', 0) - 2, G = {x: 68, y: 580, s: 1.15}, q = mi(f, Z.talerz, Z.talerz + 11, 0, 1), po = f >= Z.talerz + 8;
  return kamera(tlo('#120A24', '#33183F', '#8A4A3A', 600, 700) + dymZGlowy(f, G.x + 468, G.y + 64, mi(f, a, b, .9, .35, lin))
    + host(f, {sadza: .32, powieki: m ? 'pol' : 'zamkniete', patrz: po ? [24, 16] : [2, 12], brwi: [[0, 2, -10], [0, 18, 12]], glowa: [0, m ? 8 : 16, 0]}, G)
    + svg(`<g filter="url(#drga)" transform="translate(${(760 * (1 - q)).toFixed(0)} 0)"><path d="M1240 1300 L 1010 1232" stroke="${INK}" stroke-width="118" stroke-linecap="round"/><path d="M1240 1300 L 1010 1232" stroke="#F6B791" stroke-width="94" stroke-linecap="round"/>${talerz(858, 1208, .34, .95)}<path d="M940 1236 C 950 1206 1000 1200 1022 1224 C 1024 1254 960 1262 940 1236 Z" fill="#F6B791" ${O(9)}/></g>`)
    + napis('O&nbsp;co&nbsp;wam', {y: 1290, r: 112, k: KREM, o: -1, s: m ? wpada(f, F('7', 0) - 2, .8) : 0}) + napis(`<span style="color:${ZOL}">qrwa</span> chodzi?`, {y: 1414, r: 118, k: KREM, o: -1, s: f >= F('7', 1) - 3 ? wpada(f, F('7', 1) - 3, .8) : 0}),
  {s: wejscie(f, a) + mi(f, a, b, 0, .03, lin)});
};

// ---------------------------------------------------------------- 8. pytanie do widzów i pętla
const s8 = (f) => scenaPytania(n, f, {id: '8', poczatek: s1(0),
  a: {tlo: '#E89A3C', napis: 'jej', rysunek: `<g filter="url(#drga)" transform="translate(-8 566) scale(.73)">${wiola({nastroj: 'szeroki', patrz: f >= Z.masz ? [2, 8] : [22, 4], brwi: [[0, -8, 0], [0, -14, 4]], kes: .3 + .06 * Math.sin(f * .4), glowa: [0, Math.sin(f * .3) * 3, Math.sin(f * .15) * 1.5]}, 'ka')}</g>`},
  b: {tlo: '#3D6FC4', napis: 'mnie', rysunek: `${kartaProwadzacego(n, f)}<g filter="url(#drga)" transform="translate(548 1196) scale(.8)">${auto}</g>`}});

export const klatka = n.film([s1, s2, s3, s4, s5, s6, s7, s8]);
export const okladka = () => tlo('#1C1140', '#4A1B5C', '#FF9A4F', 760, 900) + ona(2, {nastroj: 'szeroki', patrz: [-24, 0], brwi: [[0, -10, 0], [0, -14, 4]], kes: .3, powieki: 'gora', glos: '-'}, {x: 420, y: 830, s: .95}) + host(4, {powieki: 'gora', zr: 12, patrz: [26, 2], brwi: [[0, -16, -4], [0, -20, 4]]}, {x: -130, y: 830, s: .95})
  + napis(`Nie poznałem <span style="color:${ROZ}">jej</span>`, {y: 330, r: 168, k: KREM, o: -3});
