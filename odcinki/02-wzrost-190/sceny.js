// Odcinek 2 „Wzrost 190”: osiem scen. Prowadzi bohaterka, stały prowadzący wchodzi po wybuchu. Czasy z os.json, więc obraz trzyma się głosu.
import os from './os.json';
import {bohaterka} from '../../silnik/bohaterka';
import {dymZGlowy, lont, scenaWybuchu} from '../../silnik/wybuch';
import {scenaPytania} from '../../silnik/pytanie';
import {narzedzia} from '../../silnik/scena';
import {kaseta} from '../../silnik/przejscia';
import {INK, KREM, O, ROZ, ZOL, dymek, ekran, io, kamera, ku, los, mi, napis, pisze, skok, svg, telefon, tlo, winieta, wstrzas, zak, zdjecie} from '../../silnik/rysunki';
import {CM, LAMPA, ON, ZDJ, gwiazdki, jejZdjecie, lampa, metka, norbert, szpilka, zdjecieNorberta} from './rysunki';

export {os};
const ZAM = {'trzydzieści jeden lat': '31 lat', 'Sto dziewięćdziesiąt wzrostu': '190 wzrostu', 'Sto siedemdziesiąt sześć centymetrów': '176 centymetrów'};
/** Okulary: w haku już ma, w scenie 3 zjeżdżają z góry, po wybuchu wiszą krzywo i są pęknięte. */
const okulary = (f) => {
  const {z: Z, sceny: S} = os, w = f - Z.odblask, odblask = w < 0 ? 0 : Math.max(0, w < 3 ? w / 3 : 1 - (w - 12) / 9);
  if (f < S[0][1]) return {okulary: {odblask: f < 24 ? Math.max(0, 1 - Math.abs(f - 12) / 9) : 0}};
  if (f < Z.okulary) return {};
  if (f < Z.odblask) return {okulary: {dy: -330 * (1 - ku(zak((f - Z.okulary + 1) / 6, 0, 1))) + 9 * Math.exp(-Math.max(0, f - Z.okulary - 5) / 2)}};
  return f < Z.bum ? {okulary: {odblask: Math.min(1, odblask)}} : f < Z.zgasl ? {okulary: {pek: true, o: Math.sin(f * 1.9) * 3, dy: Math.sin(f * 1.3) * 5}} : {okulary: {pek: true, o: 9, dy: 26}};
};
const n = narzedzia(os, {kto: 'ONA', postac: bohaterka, stale: okulary, zamiany: ZAM}), m = narzedzia(os);
const {Z, S, L, F, host, podpisy, wejscie} = n;
const wpada = (f, od, a = .4) => (f >= od ? a + (1 - a) * skok(f, od, 10, 18) : 0);
const lin = (x) => x;
const duzaLampa = (x, h, swieci = 1, y = 1925) => svg(`<g filter="url(#drga)" transform="translate(${x} ${y})">${lampa(h, {swieci, gr: 1.5})}</g>`);

// ---------------------------------------------------------------- 1. hak
const s1 = (f) => {
  const po = f >= Z.czym, [x, y, o] = wstrzas(f, Z.czym, 22, 12);
  const st = po ? {powieki: 'pol', patrz: [0, 4], brwi: [[0, 8, 4], [0, -14, 6]]} : {powieki: 'pol', patrz: [-6, -6], brwi: [[0, 6, 0], [0, 6, 0]]};
  return kamera(tlo('#0B0620', '#3A0F3A', '#C81E5A', 620, 1100) + duzaLampa(196, 850) + winieta(.72) + host(f, st, {x: 330, y: 1060, s: .92})
    + dymek('Zmierzyłam cię&nbsp;lampą', {moje: true, y: 310, r: 104, maks: 880, x: 80, o: -2, s: f < 8 ? mi(f, 0, 8, .97, 1) : 1})
    + pisze(f, {y: 720, x: 80, kto: 'Norbert', s: f >= Z.pisze && !po ? 1.25 * skok(f, Z.pisze, 12, 18) : 0})
    + dymek('Czym?', {y: 712, r: 146, maks: 940, x: 80, o: 2, s: wpada(f, Z.czym)}),
  {s: 1 + mi(f, 0, Z.czym, 0, .045, lin) + (po ? .03 * skok(f, Z.czym) : 0), x, y, o, oy: 900});
};

// ---------------------------------------------------------------- 2. profil
const PROFIL = {imie: 'Norbert', wiek: 31, opis: '190 cm · bo pytacie', tagi: ['siłownia', 'konkret', '190']};
const paraTlo = `<div style="position:absolute;left:20px;right:20px;top:124px;height:810px;border-radius:30px;border:7px solid ${INK};background:linear-gradient(160deg,#FD267A,#FF6036);display:flex;align-items:center;justify-content:center;text-align:center;font:400 84px/1.05 'Titan One';color:#fff">mamy<br>parę!</div>`;
const s2 = (f) => {
  if (f < Z.karta) return kaseta(f, {od: Z.cofka, koniec: Z.karta, cofa: Z.czym - 2, kadr: s1, napis: podpisy(f, {r: 118, dol: 1000})});
  const k = Z.karta, w = mi(f, k, k + 13, 0, 1), sw = mi(f, Z.biore, Z.biore + 10, 0, 1, io), sz = f >= Z.szpilki, wz = f >= Z.wzrost;
  const st = sz ? {nastroj: f > L['2'].do ? 'usmiech' : 'spokoj', powieki: 'gora', zr: 20, patrz: [8, -14], brwi: [[0, -14, 0], [0, -16, 0]]} : wz ? {powieki: 'wysoko', patrz: [24, -2], brwi: [[0, -4, 0], [0, -18, 6]]} : {patrz: [25, 8]};
  return kamera(tlo('#1C1140', '#4A1B5C', '#FF4F78')
    + telefon(ekran(zdjecie(zdjecieNorberta()), {...PROFIL, x: sw * 700, o: sw * 24, lubie: f >= Z.biore - 6 ? skok(f, Z.biore - 6, 14, 20) : 0, pod: paraTlo, serce: f >= Z.biore ? 1 + .35 * Math.exp(-(f - Z.biore) / 4) : 1}), {x: 516 + (1 - w) * 760, y: 505, obrot: 5 + (1 - w) * 14, skala: .9})
    + host(f, st, {x: -128 - (1 - w) * 700, y: 900})
    + (wz ? napis('190 cm', {y: 226, r: 190, k: ZOL, o: -3, s: wpada(f, Z.wzrost, 1.7)}) : '')
    + (sz ? svg(`<g filter="url(#drga)">${gwiazdki(f, 262, 640, 210)}<g transform="translate(262 ${mi(f, Z.szpilki, Z.szpilki + 8, 380, 640).toFixed(0)}) rotate(${(-8 + 7 * Math.sin(f * .25)).toFixed(1)}) scale(${(1.25 * wpada(f, Z.szpilki)).toFixed(3)})">${szpilka}</g></g>`) : '')
    + podpisy(f, {pomin: ['2.2']}), {s: wejscie(f, k) + mi(f, k, S[1][1], 0, .035, lin)});
};

// ---------------------------------------------------------------- zdjęcie Norberta w kadrze: skala i położenie rogu
const foto = (x, y, s, wn = '', kol = '#FFF6EE') => svg(`<g filter="url(#drga)"><rect x="${x + 6}" y="${y + 12}" width="${500 * s + 14}" height="${810 * s + 14}" rx="${26 * s}" fill="#0A0314" opacity=".5"/><rect x="${x - 16}" y="${y - 16}" width="${500 * s + 32}" height="${810 * s + 32}" rx="${30 * s}" fill="${kol}" ${O(12)}/><clipPath id="fo"><rect x="${x}" y="${y}" width="${500 * s}" height="${810 * s}" rx="${18 * s}"/></clipPath><g clip-path="url(#fo)"><g transform="translate(${x} ${y}) scale(${s})">${wn}</g></g></g>`);

// ---------------------------------------------------------------- 3. podejrzenie i okulary
const s3 = (f) => {
  const [a, b] = S[2], nk = f >= Z.niski, q = mi(f, Z.niski, Z.niski + 14, 0, 1, io);
  if (f < Z.mam) {                                                       // najazd na lukę między czubkiem głowy a kloszem
    const s = 1.5, x = 165, y = 330, gy = y + s * (ZDJ.podloga - (LAMPA + ON) / 2 * CM), gx = x + s * (ZDJ.onX - 70);
    const kolo = nk ? `<ellipse cx="${gx}" cy="${gy + 6}" rx="230" ry="82" fill="none" stroke="#FF2D4F" stroke-width="13" stroke-linecap="round" stroke-dasharray="1100" stroke-dashoffset="${mi(f, Z.niski + 4, Z.niski + 16, 1100, 0).toFixed(0)}" transform="rotate(-4 ${gx} ${gy})"/>` : '';
    return kamera(tlo(nk ? '#1A0410' : '#1C1140', nk ? '#7A0F2C' : '#4A1B5C', nk ? '#FF2D4F' : '#FF4F78', 540, 800) + kamera(foto(x, y, s, zdjecieNorberta()) + svg(kolo), {s: 1 + .75 * q, x: 40 * q, y: 270 * q, ox: gx, oy: gy}) + winieta(nk ? .6 : .4), {s: wejscie(f, a)})
      + podpisy(f, {r: 104});
  }
  const sw = f >= Z.swieci && ![1, 2, 5].includes(f - Z.swieci), dz = f >= Z.odblask, w = mi(f, Z.mam, Z.mam + 10, 0, 1), [wx, wy, wo] = wstrzas(f, Z.odblask, 14, 10);
  const st = f < Z.swieci ? {powieki: 'wysoko', patrz: [-22, 4], brwi: [[0, 2, 0], [0, 4, 0]]} : f < Z.okulary ? {powieki: 'gora', zr: 13, patrz: [-24, -4], brwi: [[0, -12, 0], [0, -14, 0]]} : {powieki: 'pol', patrz: [0, 2], brwi: [[2, 16, 12], [-2, 22, -12]]};
  return kamera(tlo(sw ? '#1B1338' : '#07040F', sw ? '#5A3A2E' : '#120B26', sw ? '#FFB84A' : '#2A1B47', 250, 860, sw ? .75 : .5) + duzaLampa(232 - 260 * (1 - w), 1180, sw ? 1 : 0) + host(f, st, {x: 262 + 500 * (1 - w), y: 800, s: 1.05}) + winieta(sw ? .5 : .8)
    + (dz ? svg(`<g transform="translate(706 1090)">${[0, 1, 2, 3].map((i) => `<path transform="rotate(${i * 45})" d="M0 ${-(260 * Math.exp(-(f - Z.odblask) / 5)).toFixed(0)} L 9 0 L 0 ${(260 * Math.exp(-(f - Z.odblask) / 5)).toFixed(0)} L -9 0 Z" fill="#fff" opacity="${Math.exp(-(f - Z.odblask) / 6).toFixed(2)}"/>`).join('')}</g>`) : '')
    + podpisy(f, {r: 104}), {s: 1 + mi(f, Z.mam, b, 0, .05, lin) + (dz ? .22 * ku(zak((f - Z.odblask) / 10, 0, 1)) : 0), x: wx - (dz ? 110 * ku(zak((f - Z.odblask) / 10, 0, 1)) : 0), y: wy, o: wo, ox: 640, oy: 1130});
};

// ---------------------------------------------------------------- 4. obliczenia
const FS = 1.24, FX = 396, FY = 300, px = (cm) => FY + FS * (ZDJ.podloga - cm * CM);       // wysokość w cm → y w kadrze
const LX = FX + FS * ZDJ.lampaX, NX = FX + FS * ZDJ.onX;
const kreda = (d, f, od, k = '#fff', w = 9, dl = 900) => (f < od ? '' : `<path d="${d}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${dl}" stroke-dashoffset="${mi(f, od, od + 9, dl, 0).toFixed(0)}"/>`);
const wzor = (t, x, y, r, f, od, k = '#fff', o = 0) => (f < od ? '' : `<div style="position:absolute;left:${x}px;top:${y}px;white-space:nowrap;font:700 ${r}px Rubik;color:${k};transform:rotate(${o}deg) scale(${wpada(f, od).toFixed(3)});transform-origin:0 50%">${t}</div>`);
const LATA = ['h = ?', 'sin α', '√176', 'a² + b²', '∑ cm', 'x : y', '190 ≠', 'π', '0,96', 'tg β', '∫ szpilki', '169 !'];
const liczba = (f) => { const p = zak((f - Z.licz) / (Z.wynik - Z.licz), 0, 1); return f < Z.licz ? LAMPA + 14 : Math.round(190 - 21 * p); };
const s4 = (f) => {
  const [a, b] = S[3], kr = f >= Z.kreska, kl = f >= Z.klosz, od = f >= Z.odjeta, li = f >= Z.licz, wy = f >= Z.wynik, wl = f >= Z.wlosy, g = mi(f, Z.kreska, Z.kreska + 12, 0, 1, io), [wx, wyy, wo] = wstrzas(f, Z.wynik, 34, 15), [vx, vy] = wstrzas(f, Z.wlosy, 12, 8);
  const tablica = `<div style="position:absolute;inset:-80px;background:linear-gradient(#0B1A3C,#173266)"></div>` + svg(`<path d="${Array.from({length: 13}, (_, i) => `M${i * 90} -80 V2000`).join(' ')} ${Array.from({length: 23}, (_, i) => `M-80 ${i * 90} H1160`).join(' ')}" stroke="#3E63A8" stroke-width="3" opacity=".45"/>`)
    + LATA.map((t, i) => { const q = ((f - a) * (.006 + .004 * los(i)) + los(i + 3)) % 1; return `<div style="position:absolute;left:${(20 + los(i + 8) * 940).toFixed(0)}px;top:${(1760 - q * 1700).toFixed(0)}px;font:700 ${(46 + 30 * los(i + 1)).toFixed(0)}px Rubik;color:#BFD6FF;opacity:${(.5 * Math.sin(q * Math.PI)).toFixed(2)};transform:rotate(${((los(i) - .5) * 30).toFixed(0)}deg)">${t}</div>`; }).join('');
  const st = wy ? {powieki: wl ? 'pol' : 'gora', zr: 14, patrz: [6, 6], brwi: [[2, 14, 12], [-2, 20, -12]]} : f >= Z.persp && !od ? {powieki: 'wysoko', patrz: [12, -16], brwi: [[0, 4, 0], [0, -18, 6]]} : {powieki: 'pol', patrz: [26, -8], brwi: [[2, 12, 10], [-2, 14, -10]]};
  const duch = kr ? `<g transform="translate(${(LX + (NX - LX) * g).toFixed(1)} ${px(0).toFixed(1)}) scale(${FS})">${lampa(LAMPA * CM, {duch: true})}</g>` : '';
  const linie = svg((f >= Z.metka ? kreda(`M${FX + 34} ${px(0)} V${px(LAMPA)} M${FX + 14} ${px(0)} h40 M${FX + 14} ${px(LAMPA)} h40`, f, Z.metka, ZOL, 10, 820) : '') + duch + (kr ? kreda(`M${FX + 10} ${px(LAMPA)} H${FX + 610}`, f, Z.kreska, ZOL, 9, 620) : '') + (kl ? `<rect x="${NX - 110}" y="${px(LAMPA)}" width="360" height="${px(ON) - px(LAMPA)}" fill="#FF2D4F" opacity=".75"/>` + kreda(`M${NX - 110} ${px(ON)} H${FX + 610}`, f, Z.klosz, '#FF5C7C', 9, 460) : ''));
  const p1 = f >= Z.persp && f < Z.licz ? dymek('To&nbsp;perspektywa', {y: 1010, r: 62, maks: 700, x: 392, o: -2, s: wpada(f, Z.persp) * (od ? 1 - .12 * ku(zak((f - Z.odjeta) / 8, 0, 1)) : 1), a: od ? .75 : 1}) + (od ? svg(kreda('M372 1140 C 560 1100 780 1066 980 1040', f, Z.odjeta, '#FF2D4F', 24, 700)) : '') : '';
  return kamera(tablica + foto(FX, FY, FS, zdjecieNorberta({mina: f >= Z.klosz ? 'wpadka' : 'luz'})) + linie
    + metka(56, 262, f >= Z.metka ? wpada(f, Z.metka) : 0, 'KŁAMSTÅD', '176 cm')
    + wzor('190 cm?', 60, 470, 62, f, a + 8, '#BFD6FF', -3) + wzor('klosz: 176', 60, 566, 52, f, Z.kreska + 6, ZOL) + wzor('on: 0,96 × klosz', 60, 640, 35, f, Z.klosz + 4, '#FF9DB0') + wzor('− perspektywa', 60, 702, 40, f, Z.odjeta + 6, '#8CF0C8')
    + host(f, st, {x: -168, y: 950, s: .92}) + p1
    + (li ? `<div style="position:absolute;inset:0;background:#07122C;opacity:${mi(f, Z.licz, Z.wynik, 0, wy ? .5 : .35).toFixed(2)}"></div>` + host(f, st, {x: -168, y: 950, s: .92, id: 'h2'}) + napis(`${liczba(f)}${wy ? '&nbsp;cm' : ''}`, {y: wy ? 500 : 520, r: wy ? 250 : 220, k: wy ? '#FF5C7C' : '#fff', o: -3, s: wy ? wpada(f, Z.wynik, 1.8) : 1 + .04 * Math.sin(f * 2)}) : '')
    + (wl ? napis('z&nbsp;włosami', {y: 770, r: 130, k: KREM, o: 2, s: wpada(f, Z.wlosy)}) : '')
    + podpisy(f, {pomin: ['4d']}), {s: wejscie(f, a) + mi(f, a, b, 0, .03, lin), x: wx + vx, y: wyy + vy, o: wo});
};

// ---------------------------------------------------------------- 5. „zaokrągliłem” i eksplozja
/** Norbert na palcach: wyskakuje do policzka i nie dosięga. */
const skoczek = (f) => {
  if (f < Z.palce) return '';
  const w = mi(f, Z.palce, Z.palce + 8, 0, 1), hop = f >= Z.cmok ? Math.abs(Math.sin((f - Z.cmok) * .3)) : .25 * Math.abs(Math.sin((f - Z.palce) * .35)), y = 2125 + 420 * (1 - w) - 96 * hop;
  const serca = f >= Z.cmok ? [0, 1, 2].map((i) => { const q = ((f - Z.cmok) / 26 + i / 3) % 1; return `<path transform="translate(${(836 - 60 * q + 30 * Math.sin(i * 4 + q * 5)).toFixed(0)} ${(1110 - 230 * q).toFixed(0)}) scale(${(.9 * (1 - q)).toFixed(2)})" d="M0 34 C -48 4 -44 -30 -20 -32 C -8 -33 -2 -26 0 -16 C 2 -26 8 -33 20 -32 C 44 -30 48 4 0 34 Z" fill="${ROZ}" ${O(9)}/>`; }).join('') : '';
  return svg(`<g filter="url(#drga)"><g transform="translate(912 ${y.toFixed(1)}) rotate(-5) scale(1.62)">${norbert({palce: 1, cmok: 1, glowa: -12})}</g>${serca}</g>`);
};
const s5 = (f) => {
  if (f >= Z.bum) return scenaWybuchu(n, f, {id: '5b', koniec: S[4][1], rekwizyty: skoczek, napisy: [['A NA RANDKĘ BYM', 'ZAŁOŻYŁA SZPILKI', 92, 92, 18], ['I BYŚ', 'NA PALCACH'], ['MUSIAŁ', 'STANĄĆ'], ['ŻEBY', 'POCAŁOWAĆ MNIE', 128, 96, 5], ['W POLICZEK!!!']]});
  const c = lont(n, f, {x: 130, y: 1000, s: .94}), drga = 14 * c.p2;
  return kamera(tlo('#05081C', '#10204A', '#2B4C9A', 540, 820, .75) + c.tlo + host(f, c.p ? c.mina : {powieki: f < Z.zaokr ? 'pol' : 'wysoko', patrz: [0, -14], brwi: f < Z.zaokr ? [[0, 0, 0], [0, 0, 0]] : [[0, 2, 0], [0, -18, 6]]}, c.gdzie) + winieta(.7)
    + dymek('No to<br>zaokrągliłem', {y: 340, r: 112, maks: 960, x: 80, o: -2, s: wpada(f, Z.zaokr)}),
  {s: wejscie(f, S[4][0], .05, 14) + .1 * c.p2, x: (los(f) - .5) * drga, y: (los(f + 9) - .5) * drga - 90 * c.p2, oy: 1300});
};

// ---------------------------------------------------------------- 6. kontra: kalendarz
const s6 = (f) => {
  const [a, b] = S[5], G = {x: -96, y: 985, s: .98}, w = mi(f, F('6', 1) - 4, F('6', 1) + 8, 0, 1), k = f >= Z.kalendarz, ci = f >= Z.cisza, q = mi(f, Z.kalendarz, Z.kalendarz + 9, 0, 1), [x, y] = wstrzas(f, Z.kalendarz, 16, 10);
  const st = {sadza: 1, powieki: ci ? 'gora' : 'pol', zr: 14, patrz: ci ? [f < Z.cisza + 12 ? -26 : 26, 2] : [14, -14], brwi: ci ? [[0, -12, -8], [0, -14, 8]] : [[0, 2, -6], [0, -14, 8]], glowa: [0, 6, 0]};
  const zdj = `<div style="position:absolute;inset:0;transform:translateX(${(700 * (1 - w)).toFixed(0)}px) rotate(${(4 + 14 * (1 - w)).toFixed(1)}deg);transform-origin:760px 800px;margin-top:88px">` + svg(`<g filter="url(#drga)"><rect x="504" y="532" width="500" height="600" rx="16" fill="#0A0314" opacity=".5"/><rect x="490" y="516" width="500" height="600" rx="16" fill="#FFF6EE" ${O(12)}/><clipPath id="jz"><rect x="516" y="542" width="448" height="502"/></clipPath><g clip-path="url(#jz)"><g transform="translate(516 542) scale(.896)">${jejZdjecie}</g></g><rect x="516" y="542" width="448" height="502" fill="none" ${O(7)}/></g>`
    + (k ? `<ellipse cx="876" cy="676" rx="112" ry="128" fill="none" stroke="#FF2D4F" stroke-width="16" stroke-linecap="round" stroke-dasharray="800" stroke-dashoffset="${(800 * (1 - q)).toFixed(0)}" transform="rotate(8 876 676)"/>` : '')) + `<div style="position:absolute;left:490px;width:500px;top:1050px;text-align:center;font:700 40px Rubik;color:${INK}">jej profilowe</div></div>`;
  return kamera(tlo('#0B0714', '#2A1622', '#8A3A24', 420, 1250, .5) + dymZGlowy(f, G.x + 408, G.y + 90, .9) + host(f, st, G) + zdj + winieta(.55)
    + dymek(k ? 'A&nbsp;ty to&nbsp;co?<br>Masz na&nbsp;zdjęciu<br>kalendarz z&nbsp;2016' : 'A&nbsp;ty to&nbsp;co?', {y: 236, r: k ? 70 : 96, maks: 920, x: 70, o: -1.5, s: k ? .85 + .15 * skok(f, Z.kalendarz) : wpada(f, Z.kontra)}),
  {s: wejscie(f, a, .04) + mi(f, a, b, 0, .03, lin), x, y});
};

// ---------------------------------------------------------------- 7. hasło: wchodzi stały prowadzący
const s7 = (f) => {
  const [a, b] = S[6], mowi = f >= F('7', 0) - 2, w = mi(f, a, a + 10, 0, 1), G = {x: -30 - 700 * (1 - w), y: 640, s: 1.08};
  return kamera(tlo('#120A24', '#33183F', '#8A4A6A', 640, 800) + dymZGlowy(f, 871, 880, .6) + n.host(f, {sadza: 1, powieki: 'pol', patrz: [-24, 6], brwi: [[0, 4, -8], [0, 0, 8]]}, {x: 520, y: 812, s: .86, id: 'tl'}) + `<div style="position:absolute;inset:-80px;background:#120A24;opacity:.35"></div>`
    + m.host(f, {powieki: mowi ? 'pol' : 'zamkniete', patrz: [2, 12], brwi: [[0, 2, -10], [0, 18, 12]], glowa: [0, mowi ? 6 : 14, 0]}, G)
    + napis('O&nbsp;co&nbsp;wam', {y: 1290, r: 112, k: KREM, o: -1, s: mowi ? wpada(f, F('7', 0) - 2, .8) : 0}) + napis(`<span style="color:${ZOL}">qrwa</span> chodzi?`, {y: 1414, r: 118, k: KREM, o: -1, s: f >= F('7', 1) - 3 ? wpada(f, F('7', 1) - 3, .8) : 0}),
  {s: wejscie(f, a) + mi(f, a, b, 0, .03, lin)});
};

// ---------------------------------------------------------------- 8. pytanie do widzów i pętla
const s8 = (f) => {
  const b = f >= Z.b, hop = b && f < Z.masz + 12 ? 14 * Math.abs(Math.sin((f - Z.b) * .3)) : 0;
  return scenaPytania(m, f, {id: '8', poczatek: s1(0),
    a: {tlo: '#7A2E9A', napis: 'jej', rysunek: `<g filter="url(#drga)" transform="translate(-20 560) scale(.75)">${bohaterka({powieki: 'pol', patrz: f >= Z.masz ? [2, 8] : [24, 4], brwi: [[2, 10, 10], [-2, 14, -10]], okulary: {odblask: Math.max(0, 1 - Math.abs(f - Z.a - 6) / 6)}, glowa: [0, Math.sin(f * .3) * 3, Math.sin(f * .15) * 1.5]}, 'ka')}</g>`},
    b: {tlo: '#2B6CB0', napis: 'jemu', rysunek: `<g filter="url(#drga)"><g transform="translate(660 1240) scale(1.06)">${lampa(LAMPA * CM)}</g><g transform="translate(850 ${(1240 - hop).toFixed(1)}) scale(1.06)">${norbert({mina: 'wpadka', palce: b ? 1 : 0})}</g></g>`}});
};

export const klatka = n.film([s1, s2, s3, s4, s5, s6, s7, s8]);
export const okladka = () => tlo('#0B1A3C', '#4A1B5C', '#FF4F78', 640, 1000) + duzaLampa(180, 1230) + host(12, {powieki: 'pol', patrz: [0, 2], brwi: [[2, 14, 12], [-2, 20, -12]], okulary: {odblask: .75}}, {x: 200, y: 800, s: 1.02})
  + napis(`„Mam <span style="color:${ZOL}">190”</span>`, {y: 330, r: 178, k: KREM, o: -3, lewy: 120, prawy: 40}) + napis('Zmierzyłam lampą', {y: 1425, r: 104, k: ROZ, o: -2});
