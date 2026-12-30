// Odcinek 4 „Zasnąłem”: osiem scen. Prowadzi bohaterka, stały prowadzący wchodzi po wybuchu. Czasy z os.json, więc obraz trzyma się głosu.
import os from './os.json';
import {bohaterka} from '../../silnik/bohaterka';
import {OPASKA, SZLAFMYCA, igor} from '../../silnik/obsada';
import {dymZGlowy, lont, scenaWybuchu} from '../../silnik/wybuch';
import {scenaPytania} from '../../silnik/pytanie';
import {narzedzia} from '../../silnik/scena';
import {kaseta} from '../../silnik/przejscia';
import {INK, KREM, O, ROZ, ZOL, dymek, ekran, io, kamera, los, mi, napis, skok, svg, telefon, tlo, winieta, wstrzas, zak, zdjecie} from '../../silnik/rysunki';
import {budzik, dzien, kartka, korek, mini, mis, serce, skreslenie, skrzynka, stareZdjecie, sznurek, szpital, ufo, zdjecieIgora, zzz} from './rysunki';

export {os};
const n = narzedzia(os, {kto: 'ONA', postac: bohaterka, zamiany: {'trzydzieści dwa lata': '32 lata'}}), m = narzedzia(os);
const {Z, S, L, F, host, podpisy, wejscie} = n;
const wpada = (f, od, a = .4) => (f >= od ? a + (1 - a) * skok(f, od, 10, 18) : 0);
const lin = (x) => x;
const plakietka = (t, {x = 0, y, r = 60, k = INK, kol = '#fff', o = 0, s = 1}) => (s <= 0 ? '' : `<div style="position:absolute;left:${x}px;right:${x ? 'auto' : '0'};top:${y}px;text-align:center;transform:rotate(${o}deg) scale(${s.toFixed(3)})"><span style="display:inline-block;filter:url(#drgal);background:${k};color:${kol};font:800 ${r}px/1.1 Rubik;padding:${r * .28}px ${r * .6}px;border-radius:${r}px;border:8px solid ${INK};white-space:nowrap">${t}</span></div>`);

// ---------------------------------------------------------------- 1. hak: rozmowa zjeżdża do poprzedniej wiadomości
const s1 = (f) => {
  const q = mi(f, Z.data, Z.data + 13, 0, 1, io), po = f >= Z.trzy, tik = po && [6, 7, 13, 14, 15, 22, 23].includes(f - Z.trzy), [x, y, o] = wstrzas(f, Z.data + 9, 18, 11);
  const st = po ? {powieki: tik ? 'pol' : 'gora', zr: 12, patrz: [0, -10], brwi: [[0, 6, 6], [0, -20, 8]]} : f >= Z.data ? {powieki: 'wysoko', patrz: [-4, -20], brwi: [[0, 0, 0], [0, -12, 6]]} : {powieki: 'pol', patrz: [-6, -12], brwi: [[0, 4, 0], [0, 4, 0]]};
  return kamera(tlo('#0B0620', '#2A1550', '#C81E5A', 560, 1100) + winieta(.75) + host(f, st, {x: 130, y: 1060, s: .95})
    + dymek('Do&nbsp;piątku!', {y: 236 - 420 * (1 - q), r: 62, maks: 700, x: 80, o: -1.5, a: .85})
    + plakietka('3 tygodnie temu', {y: 424 - 420 * (1 - q), r: 68, k: ZOL, kol: INK, o: -2, s: f >= Z.data + 7 ? wpada(f, Z.data + 7, 1.6) : q > 0 ? 1 : 0})
    + dymek('Sorki,&nbsp;zasnąłem', {y: 380 + 200 * q, r: 93, maks: 960, x: 80, o: 1.5, s: f < 8 ? mi(f, 0, 8, .97, 1) : 1})
    + podpisy(f, {r: 84, dol: 1020}),
  {s: 1 + mi(f, 0, S[0][1], 0, .05, lin) + (po ? .03 * skok(f, Z.trzy) : 0), x, y, o, oy: 900});
};

// ---------------------------------------------------------------- 2. profil i trzy miesiące czułości
const PROFIL = {imie: 'Igor', wiek: 32, opis: '4 km stąd · „Zawsze odpisuję”', tagi: ['góry', 'kawa', 'zdrowy sen']};
const paraTlo = `<div style="position:absolute;left:20px;right:20px;top:124px;height:810px;border-radius:30px;border:7px solid ${INK};background:linear-gradient(160deg,#FD267A,#FF6036);display:flex;align-items:center;justify-content:center;text-align:center;font:400 84px/1.05 'Titan One';color:#fff">mamy<br>parę!</div>`;
const s2 = (f) => {
  if (f < Z.karta) return kaseta(f, {od: Z.cofka, koniec: Z.karta, cofa: Z.data - 2, kadr: s1, napis: podpisy(f, {r: 118, dol: 1000})});
  const k = Z.karta, w = mi(f, k, k + 13, 0, 1), sw = mi(f, Z.pisal, Z.pisal + 10, 0, 1, io), d = f >= Z.dzien, pt = f >= Z.piatek;
  const st = pt ? {nastroj: f > L['2'].do ? 'usmiech' : 'spokoj', powieki: 'gora', zr: 20, patrz: [16, -8], brwi: [[0, -14, 0], [0, -16, 0]]} : d ? {powieki: 'wysoko', patrz: [24, -10], brwi: [[0, -8, 0], [0, -10, 0]]} : {patrz: [25, 8]};
  const deszcz = d && !pt ? svg(Array.from({length: 13}, (_, i) => { const t = f - Z.dzien - 8 - i * 3; return t < 0 ? '' : serce(420 + los(i) * 580, 420 + t * (17 + 8 * los(i + 5)), .7 + .7 * los(i + 9), i % 3 ? ROZ : '#FF9CB8', (los(i + 2) - .5) * 50); }).join('')) : '';
  const tydzien = pt ? svg(`<g filter="url(#drga)"><g transform="translate(748 880) rotate(5) scale(${(1.35 * wpada(f, Z.piatek)).toFixed(3)})"><rect x="-140" y="-160" width="300" height="340" rx="16" fill="#0A0314" opacity=".45"/><rect x="-150" y="-172" width="300" height="340" rx="16" fill="#FFF6EE" ${O(11)}/><rect x="-150" y="-172" width="300" height="100" rx="16" fill="#E3213F" ${O(11)}/><text y="-100" text-anchor="middle" font-family="Titan One" font-size="62" fill="#fff">PIĄTEK</text><text y="52" text-anchor="middle" font-family="Titan One" font-size="86" fill="${INK}">19:00</text><ellipse cy="22" rx="168" ry="74" fill="none" stroke="#FD267A" stroke-width="15" stroke-linecap="round" stroke-dasharray="900" stroke-dashoffset="${mi(f, Z.piatek + 6, Z.piatek + 15, 900, 0).toFixed(0)}" transform="rotate(-5)"/></g></g>`) : '';
  return kamera(tlo('#1C1140', '#4A1B5C', '#FF4F78')
    + telefon(ekran(zdjecie(zdjecieIgora), {...PROFIL, x: sw * 700, o: sw * 24, lubie: f >= Z.pisal - 7 ? skok(f, Z.pisal - 7, 14, 20) : 0, pod: paraTlo, serce: f >= Z.pisal ? 1 + .35 * Math.exp(-(f - Z.pisal) / 4) : 1}), {x: 516 + (1 - w) * 760, y: 505, obrot: 5 + (1 - w) * 14, skala: .9})
    + host(f, st, {x: -128 - (1 - w) * 700, y: 900})
    + deszcz + (pt ? '' : dymek('Dzień&nbsp;dobry', {y: 600, r: 70, maks: 700, x: 440, o: -3, s: wpada(f, Z.dzien)}) + dymek('Dobranoc', {y: 790, r: 78, maks: 700, x: 500, o: 2, s: wpada(f, Z.dzien + 15)}) + (f >= Z.dzien + 31 ? svg(`<g filter="url(#drga)">${serce(770, 1140, 3 * wpada(f, Z.dzien + 31), ROZ, -8)}</g>`) : '')) + tydzien
    + napis('Igor, 32', {y: 236, r: 130, k: KREM, o: -2, s: f >= F('2', 1) - 3 ? wpada(f, F('2', 1) - 3, .7) : 0})
    + podpisy(f, {pomin: ['2.1', '2.3']}), {s: wejscie(f, k) + mi(f, k, S[1][1], 0, .035, lin)});
};

// ---------------------------------------------------------------- 3. śledztwo
const TWARZE = [[508, 654], [716, 640], [932, 656], [426, 860], [444, 1080], [952, 1270]];
const s3 = (f) => {
  const [a, b] = S[2], so = f >= Z.sob, an = f >= Z.anie, og = f >= Z.oglada, wsz = f >= Z.wszystkie, [wx, wy] = wstrzas(f, Z.oglada, 14, 9);
  const st = wsz ? {powieki: 'gora', zr: 11, patrz: [24, -12], brwi: [[2, 14, 10], [-2, 20, -10]]} : an ? {powieki: 'pol', patrz: [24, og ? 0 : -8], brwi: [[0, 6, 4], [0, -10, 6]]} : f >= Z.szpital ? {powieki: 'gora', zr: 14, patrz: [f >= Z.porwali ? 27 : 14, -20], brwi: [[0, -18, -8], [0, -20, 8]]} : {powieki: 'wysoko', patrz: [-4, -22], brwi: [[0, -8, -6], [0, -10, 6]]};
  const kd = (od, czas) => mi(f, od, od + czas, 0, 1), p = f - Z.sob;
  const kalendarz = kartka(236, 430, 290, 350, -4, dzien(so ? 'SOBOTA' : 'PIĄTEK', so ? wpada(f, Z.sob + 12) : wpada(f, Z.pt + 12)), wpada(f, Z.pt - 6, .8)) + (so && p < 22 ? `<g transform="translate(${236 + 12 * p} ${430 + 1.8 * p * p}) rotate(${-4 + 11 * p})" opacity="${(1 - p / 22).toFixed(2)}"><rect x="-145" y="-175" width="290" height="350" rx="10" fill="#FFF6EE" ${O(9)}/>${dzien('PIĄTEK', 1)}</g>` : '');
  const panel = og ? `<div style="position:absolute;left:486px;top:712px;width:520px;transform:rotate(1.5deg) scale(${wpada(f, Z.oglada, .5).toFixed(3)});filter:url(#drgal)"><div style="background:#FFF6EE;border:10px solid ${INK};border-radius:34px;box-shadow:12px 14px 0 rgba(15,5,30,.45);overflow:hidden"><div style="background:linear-gradient(100deg,#FD267A,#FF6036);color:#fff;font:400 44px 'Titan One';padding:18px 28px">Twoja relacja</div><div style="padding:18px 28px 6px;font:700 34px Rubik;color:#6B5B78">Obejrzeli:</div><div style="height:138px"></div>${['', ''].map((_, i) => `<div style="display:flex;gap:18px;align-items:center;padding:10px 28px 18px"><i style="width:60px;height:60px;border-radius:50%;background:#DCD0E2"></i><i style="width:${220 - 50 * i}px;height:24px;border-radius:12px;background:#DCD0E2"></i></div>`).join('')}</div></div>`
    + svg(`<g filter="url(#drga)" transform="translate(0 0)">${mini(584, 936, 54, 'mp', wpada(f, Z.oglada + 3))}</g>`) + `<div style="position:absolute;left:662px;top:884px;font:800 52px Rubik;color:${INK};transform:rotate(1.5deg) scale(${wpada(f, Z.oglada + 3).toFixed(3)});transform-origin:0 50%">Igor<div style="font:700 34px Rubik;color:#FD267A">zawsze pierwszy</div></div>` : '';
  return kamera(korek + svg(`<g filter="url(#drga)">${kalendarz}${kartka(560, 420, 240, 280, 3, szpital + skreslenie(kd(Z.anie, 6)), f >= Z.szpital ? wpada(f, Z.szpital, 1.6) : 0)}${kartka(860, 420, 240, 280, -3, ufo + skreslenie(kd(Z.anie + 5, 6)), f >= Z.porwali ? wpada(f, Z.porwali, 1.6) : 0)}</g>`)
    + svg(`<g filter="url(#drga)">${TWARZE.map(([x, y], i) => sznurek(x, y, 584, 936, kd(Z.wszystkie + i * 3, 7))).join('')}</g>`) + panel + svg(`<g filter="url(#drga)">${TWARZE.map(([x, y], i) => mini(x, y, 45, 'm' + i, f >= Z.wszystkie + i * 3 ? wpada(f, Z.wszystkie + i * 3, 1.5) : 0)).join('')}</g>`)
    + winieta(.45) + host(f, st, {x: -190, y: 925, s: .92}) + podpisy(f, {r: 96}), {s: wejscie(f, a) + mi(f, a, b, 0, .04, lin), x: wx, y: wy});
};

// ---------------------------------------------------------------- 4. przesłuchanie
const s4 = (f) => {
  const [a, b] = S[3], sw = f >= Z.lampa && ![2, 3].includes(f - Z.lampa), pol = f >= Z.polubil, lat = f >= Z.lat, sen = f >= Z.sen, ci = f >= Z.cisza, buj = Math.sin(f * .06) * 2.2;
  const st = ci ? {powieki: [4, 5, 12, 13].includes(f - Z.cisza) ? 'zamkniete' : 'gora', zr: 12, patrz: [0, 4], brwi: [[0, -4, 0], [0, -4, 0]]} : sen ? {powieki: 'gora', zr: 13, patrz: [25, -2], brwi: [[0, 0, 4], [0, -20, 8]]} : {powieki: 'pol', patrz: [25, 0], brwi: [[2, 14, 10], [-2, 18, -10]]};
  const lampa = svg(`<g transform="rotate(${buj.toFixed(2)} 770 -60)">${sw ? '<path d="M690 250 L 420 1500 H 1130 L 850 250 Z" fill="#FFE9A8" opacity=".2"/>' : ''}<path d="M770 -60 V 130" ${O(12)}/><path d="M640 262 C 660 150 880 150 900 262 Z" fill="#3E8E6B" ${O(12)}/><ellipse cx="770" cy="264" rx="74" ry="22" fill="${sw ? '#FFF3A8' : '#5A5468'}" ${O(8)}/></g>`);
  const tel = `<div style="width:540px;height:1130px;position:relative;overflow:hidden;background:${sw ? '#24365E' : '#10182E'}"><div style="position:absolute;top:70px;left:0;right:0;text-align:center;font:400 54px 'Titan One';color:#fff">Igor<div style="font:600 30px Rubik;opacity:.75">${sen ? 'odpisuje' : 'podejrzany'}</div></div><svg width="540" height="1130" style="position:absolute;left:0;top:0"><g filter="url(#drga)" transform="translate(-54 ${(330 + 5 * Math.sin(f * .08)).toFixed(1)}) scale(.79)">${igor({glos: os.twarze.ON[f] ?? '-', powieki: ci || (f + 20) % 80 < 4 ? 'zamkniete' : sen ? 'pol' : 'gora', zr: sen ? 17 : 12, patrz: sen ? [0, 6] : [-22, 4], brwi: sen ? [[0, -6, 0], [0, -6, 0]] : [[0, -18, -8], [0, -18, 8]], pot: sen ? 0 : zak((f - Z.polubil) / 60, 0, 1), glowa: [0, ci ? 16 : 0, ci ? 9 : 0], naGlowie: sen ? SZLAFMYCA : ''}, 'ti')}</g></svg></div>`;
  const dowod = pol ? `<div style="position:absolute;inset:0;transform:rotate(-5deg) scale(${wpada(f, Z.polubil, 1.5).toFixed(3)});transform-origin:270px 520px">` + svg(`<g filter="url(#drga)"><rect x="82" y="300" width="400" height="500" rx="16" fill="#0A0314" opacity=".5"/><rect x="66" y="284" width="400" height="500" rx="16" fill="#FFF6EE" ${O(12)}/><clipPath id="sz"><rect x="88" y="306" width="356" height="366"/></clipPath><g clip-path="url(#sz)"><g transform="translate(88 306) scale(.915)">${stareZdjecie}</g></g><rect x="88" y="306" width="356" height="366" fill="none" ${O(7)}/>${serce(440, 596, 1.8 * wpada(f, Z.polubil + 5), '#FF2D4F', 10)}</g>`)
    + `<div style="position:absolute;left:66px;width:400px;top:694px;text-align:center;font:800 54px Rubik;color:${lat ? '#C81E5A' : INK};transform:scale(${lat ? wpada(f, Z.lat, 1.6).toFixed(3) : 1})">${lat ? '4 lata temu' : '3:12 w&nbsp;nocy'}</div></div>` : '';
  return kamera(`<div style="position:absolute;inset:-80px;background:${sw ? 'linear-gradient(#0E1424,#1B2A3E)' : '#06080F'}"></div>` + lampa + telefon(tel, {x: 548, y: 540, obrot: 3, skala: .84}) + winieta(.75) + host(f, st, {x: -170, y: 930, s: .92}) + dowod
    + dymek('Przez&nbsp;sen', {y: 392, r: 80, maks: 700, x: 400, o: 2, s: wpada(f, Z.sen)}) + (ci ? svg(zzz(f - Z.cisza, 900, 860, 1.2)) : '')
    + podpisy(f, {r: 88}), {s: wejscie(f, a, .04) + mi(f, a, b, 0, .05, lin) + (ci ? .05 * mi(f, Z.cisza, b, 0, 1) : 0), ox: 420, oy: 1100});
};

// ---------------------------------------------------------------- 5. eksplozja, obok śpi niedźwiedź
const spiacy = (f) => {
  if (f < Z.mis) return '';
  const w = mi(f, Z.mis, Z.mis + 9, 0, 1), k = f - Z.budzik, ws = k >= 0 ? zak(skok(f, Z.budzik + 2, 9, 15), 0, 1.1) : 0;
  return svg(`<g filter="url(#drga)"><g transform="translate(${(846 + 460 * (1 - w)).toFixed(0)} 1086) rotate(3) scale(.62)">${mis({wstal: ws, oddech: Math.sin(f * .22)})}</g>${ws ? '' : zzz(f, 890, 950, .9)}<g transform="translate(${(214 - 460 * (1 - w)).toFixed(0)} ${k < 0 ? 1130 : 1100}) scale(1.12)">${k > 26 ? '' : budzik(f, k)}</g></g>`);
};
const s5 = (f) => {
  if (f >= Z.bum) return scenaWybuchu(n, f, {id: '5', koniec: S[4][1], rekwizyty: spiacy, napisy: [['TRZY TYGODNIE', 'SPAŁEŚ?!', 104, 128, 20], ['NIEDŹWIEDŹ', '', 116], ['BY SIĘ', 'QRWA', 120, 150, 8], ['OBUDZIŁ!!!', '', 128]]});
  const c = lont(n, f, {x: 130, y: 1000, s: .94}), drga = 14 * c.p2;
  return kamera(tlo('#05081C', '#1B1A44', '#4C3A8A', 540, 820, .75) + c.tlo + host(f, c.p ? c.mina : {powieki: 'gora', zr: 13}, c.gdzie) + winieta(.7),
  {s: 1.03 + .1 * c.p2, x: (los(f) - .5) * drga, y: (los(f + 9) - .5) * drga - 90 * c.p2, oy: 1300});
};

// ---------------------------------------------------------------- 6. kontra: czternastu nieodczytanych
const ODP = 'Sorki, zasnęłam';
const s6 = (f) => {
  const [a, b] = S[5], G = {x: -140, y: 985, s: .98}, no = f >= Z.nieodcz, pi = f >= Z.pisze, wy = f >= Z.wyslij, w = mi(f, Z.nieodcz, Z.nieodcz + 11, 0, 1), [x, y] = wstrzas(f, Z.nieodcz, 14, 9);
  const st = {sadza: 1, powieki: wy ? 'pol' : pi ? 'pol' : no ? 'gora' : 'pol', zr: 14, patrz: wy ? [f < Z.wyslij + 9 ? -26 : 2, f < Z.wyslij + 9 ? 0 : -18] : pi ? [22, 14] : f >= Z.zerka ? [-26, 0] : no ? [25, 0] : [10, -18], brwi: wy ? [[0, -8, 0], [0, -20, 8]] : no ? [[0, -12, -8], [0, -14, 8]] : [[0, 2, -6], [0, -14, 8]], glowa: [0, pi && !wy ? 12 : 6, 0], nastroj: 'spokoj'};
  const ile = Math.round(mi(f, Z.pisze + 3, Z.wyslij - 5, 0, ODP.length, lin)), kursor = f % 12 < 7 ? '|' : '&nbsp;';
  const czat = `<div style="width:560px;height:700px;background:#2A1B47;border:11px solid ${INK};border-radius:44px;overflow:hidden;box-shadow:14px 16px 0 rgba(15,5,30,.5);position:relative"><div style="padding:22px 30px;background:#FFF6EE;font:400 46px 'Titan One';color:${INK};border-bottom:8px solid ${INK}">Bartek</div><div style="text-align:center;font:600 30px Rubik;color:#CFC0E8;margin:26px 0 18px">11 marca</div><div style="margin-left:24px;display:inline-block;background:#FFF6EE;border:8px solid ${INK};border-radius:44px 44px 44px 12px;padding:20px 30px;font:800 46px Rubik;color:${INK}">Hej, żyjesz?</div>${wy ? `<div style="position:absolute;right:20px;top:360px;background:linear-gradient(100deg,#FD267A,#FF6036);border:8px solid ${INK};border-radius:44px 44px 12px 44px;padding:20px 26px;font:800 48px Rubik;color:#fff;white-space:nowrap;transform:scale(${wpada(f, Z.wyslij).toFixed(3)});transform-origin:100% 100%">${ODP}</div>` : ''}<div style="position:absolute;left:20px;right:20px;bottom:24px;height:96px;border-radius:48px;background:#FFF6EE;border:7px solid ${INK};padding:0 30px;font:700 44px/84px Rubik;color:${INK};white-space:nowrap">${wy ? '' : ODP.slice(0, ile) + kursor}</div></div>`;
  return kamera(tlo('#0B0714', '#2A1622', '#8A3A24', 420, 1250, .5) + dymZGlowy(f, G.x + 408, G.y + 90, .9) + host(f, st, G) + winieta(.5)
    + (no ? `<div style="position:absolute;left:${(452 + 700 * (1 - w)).toFixed(0)}px;top:640px;transform:rotate(${(2 + 10 * (1 - w)).toFixed(1)}deg)">${pi ? czat : skrzynka(f >= Z.zerka)}</div>` : '')
    + dymek(['Mój&nbsp;współlokator', 'czeka od&nbsp;marca,', 'aż&nbsp;mu&nbsp;odpiszesz'].slice(0, f >= F('6', 2) - 2 ? 3 : no ? 2 : 1).join('<br>'), {y: 236, r: 72, maks: 940, x: 70, o: -1.5, s: no ? .9 + .1 * skok(f, f >= F('6', 2) - 2 ? F('6', 2) - 2 : Z.nieodcz) : wpada(f, Z.kontra)}),
  {s: wejscie(f, a, .04) + mi(f, a, b, 0, .03, lin), x, y});
};

// ---------------------------------------------------------------- 7. hasło: prowadzący w opasce, niedźwiedź śpi dalej
const s7 = (f) => {
  const [a, b] = S[6], mowi = f >= F('7', 0) - 2, w = mi(f, a, a + 10, 0, 1), G = {x: -70 - 700 * (1 - w), y: 610, s: 1.08};
  return kamera(tlo('#120A24', '#251B4A', '#5B4B9A', 640, 800) + svg(`<g filter="url(#drga)"><g transform="translate(812 1060) scale(1.02)">${mis({oddech: Math.sin(f * .16)})}</g>${zzz(f, 880, 850, 1.1)}</g>`) + winieta(.4)
    + m.host(f, {powieki: mowi ? 'pol' : 'zamkniete', patrz: [2, 12], brwi: [[0, 2, -10], [0, 18, 12]], glowa: [0, mowi ? 6 : 14, 0], naGlowie: OPASKA}, G)
    + napis('O&nbsp;co&nbsp;wam', {y: 1290, r: 112, k: KREM, o: -1, s: mowi ? wpada(f, F('7', 0) - 2, .8) : 0}) + napis(`<span style="color:${ZOL}">qrwa</span> chodzi?`, {y: 1414, r: 118, k: KREM, o: -1, s: f >= F('7', 1) - 3 ? wpada(f, F('7', 1) - 3, .8) : 0}),
  {s: wejscie(f, a) + mi(f, a, b, 0, .03, lin)});
};

// ---------------------------------------------------------------- 8. pytanie do widzów i pętla
const s8 = (f) => { const p = f >= Z.masz, kiw = [0, Math.sin(f * .3) * 3, Math.sin(f * .15) * 1.5];
  return scenaPytania(m, f, {id: '8', poczatek: s1(0),
    a: {tlo: '#7A2E9A', napis: 'jej', rysunek: `<g filter="url(#drga)" transform="translate(-20 580) scale(.75)">${bohaterka({powieki: 'pol', patrz: p ? [2, 8] : [24, 4], brwi: [[0, -4, 0], [0, -16, 8]], glowa: kiw}, 'ka')}</g><g filter="url(#drga)" transform="translate(440 610) rotate(8)"><circle r="58" fill="#FD267A" ${O(11)}/><text y="22" text-anchor="middle" font-family="Titan One" font-size="62" fill="#fff">14</text></g>`},
    b: {tlo: '#2B6CB0', napis: 'jemu', rysunek: `<g filter="url(#drga)" transform="translate(492 590) scale(.73)">${igor({powieki: f % 70 < 26 ? 'zamkniete' : 'pol', patrz: p ? [2, 8] : [-20, 6], naGlowie: SZLAFMYCA, glowa: [0, 6 + Math.sin(f * .1) * 5, 3], nastroj: 'lekki'}, 'kb')}</g>`}}); };

export const klatka = n.film([s1, s2, s3, s4, s5, s6, s7, s8]);
export const okladka = () => tlo('#0B0620', '#2A1550', '#C81E5A', 560, 1000) + svg(`<g filter="url(#drga)" transform="translate(420 850) scale(.92)">${igor({powieki: 'pol', nastroj: 'lekki', patrz: [-18, 8], naGlowie: SZLAFMYCA, glowa: [0, 0, 4]}, 'ok')}</g>`) + host(4, {powieki: 'gora', zr: 12, patrz: [24, 2], brwi: [[2, 14, 10], [-2, 18, -10]]}, {x: -120, y: 870, s: .95})
  + napis('„Zasnąłem”', {y: 356, r: 146, k: KREM, o: -3}) + napis('na 3 tygodnie', {y: 540, r: 118, k: ROZ, o: -2});
