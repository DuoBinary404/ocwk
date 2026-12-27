// Odcinek 1 „Fejczur”: osiem scen. Czasy pochodzą z os.json (kwestie.mjs + dzwiek.py), więc obraz trzyma się głosu.
import os from './os.json';
import {cenzura, prowadzacy} from '../../silnik/postac';
import {dymZGlowy, lont, scenaWybuchu, zalacznik} from '../../silnik/wybuch';
import {kartaProwadzacego, scenaPytania} from '../../silnik/pytanie';
import {narzedzia} from '../../silnik/scena';
import {INK, KREM, O, ROZ, ZOL, dymek, ekran, io, kamera, kasia, ku, los, lustro, mi, napis, nb, pisze, sandra, skok, smiech, svg, telefon, tlo, winieta, wstrzas, zak, zarowka, zdjecie} from '../../silnik/rysunki';

export {os};
const n = narzedzia(os, {zamiany: {'dwadzieścia siedem': '27'}});
const {Z, S, L, F, host, podpisy, wejscie} = n;
const NIE = (r, f, od) => `<span style="white-space:nowrap">Nie ${smiech(r * .98, Math.sin((f - od) * .5) * 7, skok(f, od + 4))} ${smiech(r * .98, Math.sin((f - od) * .5 + 1) * 7, skok(f, od + 8))}</span>`;
const ZDJ = 'Coś mi nie&nbsp;grało w&nbsp;tych zdjęciach.', FEJCZUR = `to był fejczur od&nbsp;samego początku`;

// ---------------------------------------------------------------- 1. hak
const s1 = (f) => {
  const n = Z.nie, po = f >= n, b = Math.exp(-((f % 27) / 9)), [wx, wy, wo] = wstrzas(f, n, 26, 14);
  const st = !po ? {powieki: 'wysoko', patrz: [-8, -12], brwi: [[0, 2, 0], [0, 4, 0]]} : f < n + 24 ? {powieki: 'gora', zr: 12, patrz: [-6, -10], brwi: [[0, -16, -4], [0, -20, 4]], glowa: [0, 8, 0], pot: 0} : {powieki: 'pol', patrz: [4, 8], brwi: [[0, 6, 0], [0, -8, 6]], glowa: [0, 6, 2]};
  const kr = (a, z) => (f >= a && f < z ? skok(f, a, 12, 18) : 0);
  return kamera(tlo('#0B0620', '#3A0F3A', '#C81E5A', 600, 1000, (po ? .95 : .55) + .3 * b * (po ? 0 : 1)) + winieta(.85) + host(f, st, {x: 330, y: 1090, s: .9})
    + dymek('Imię się chociaż zgadza?', {moje: true, y: 430, r: 84, maks: 860, x: 80, o: -2, s: f < 8 ? mi(f, 0, 8, .97, 1) : 1})
    + pisze(f, {y: 800, x: 80, s: 1.25 * (kr(Z.kropki1, Z.kropki1x) || kr(Z.kropki2, Z.kropki2x))})
    + (po ? dymek(NIE(130, f, n), {y: 770, r: 130, x: 80, maks: 980, o: 2, s: .4 + .6 * skok(f, n, 10, 18)}) : ''),
  {s: 1 + mi(f, 0, n, 0, .045, (x) => x) + (po ? .05 * skok(f, n) : 0), x: wx, y: wy, o: wo, oy: 900});
};

// ---------------------------------------------------------------- 2. cofka i para
const kaseta = (f) => {
  const p = zak((f - Z.cofka) / (Z.karta - Z.cofka), 0, 1), zr = Math.round(Math.max(0, (Z.nie + 24) * (1 - io(p)))), j = (los(f) - .5) * 26;
  const pasy = Array.from({length: 5}, (_, i) => { const y = (los(i + Math.floor(f / 2) * 7) * 1920), h = 14 + los(i * 3 + f) * 60; return `<div style="position:absolute;left:0;right:0;top:${y.toFixed(0)}px;height:${h.toFixed(0)}px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.75) 0 ${(6 + los(i + f) * 30).toFixed(0)}px,rgba(255,255,255,.08) 0 ${(40 + los(i * 9 + f) * 90).toFixed(0)}px);opacity:.55"></div>`; }).join('');
  return `<div style="position:absolute;inset:0;filter:saturate(.55) contrast(1.12) brightness(1.1);transform:translateX(${j.toFixed(1)}px) skewX(${(j * .05).toFixed(2)}deg)">${s1(zr)}</div><div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.28) 0 4px,transparent 4px 9px)"></div>${pasy}`
    + `<div style="position:absolute;left:70px;top:236px;display:flex;align-items:center;gap:22px;font:800 64px Rubik;color:#fff;opacity:${f % 14 < 10 ? 1 : .25}"><svg width="120" height="66" viewBox="0 0 120 66"><path d="M58 4 L4 33 L58 62 Z M114 4 L60 33 L114 62 Z" fill="#fff"/></svg>COFAM</div>` + podpisy(f, {r: 118, dol: 1040});
};
const para = (f) => { const s = skok(f, Z.para, 10, 16), kolo = (vb, x, tl, wn) => `<div style="position:absolute;left:${x}px;top:250px;width:212px;height:212px;border-radius:50%;overflow:hidden;border:9px solid ${INK};background:${tl}"><svg width="194" height="194" viewBox="${vb}" preserveAspectRatio="xMidYMid slice">${wn}</svg></div>`;
  return `<div style="position:absolute;left:20px;right:20px;top:124px;height:810px;border-radius:30px;overflow:hidden;border:7px solid ${INK};background:linear-gradient(160deg,#FD267A,#FF6036)">${kolo('140 240 250 330', 26, '#7CCBEA', kasia)}${kolo('170 40 480 560', 246, '#5B4BC4', prowadzacy({powieki: 'pol', patrz: [-20, 10]}, 'm'))}<div style="position:absolute;left:0;right:0;top:500px;text-align:center;font:700 34px/1.3 Rubik;color:#fff">Ty i&nbsp;Kasia<br>wpadliście sobie w&nbsp;oko</div><svg width="110" height="110" viewBox="0 0 40 40" style="position:absolute;left:188px;top:398px;overflow:visible;transform:scale(${(s * (1 + .08 * Math.sin(f * .4))).toFixed(3)})"><path d="M20 35 C 4 24 3 15 7 10 C 11 5 18 6 20 13 C 22 6 29 5 33 10 C 37 15 36 24 20 35 Z" fill="#fff" ${O(3)}/></svg></div>`; };
const s2 = (f) => {
  if (f < Z.karta) return kaseta(f);
  const k = Z.karta, w = mi(f, k, k + 13, 0, 1), sw = mi(f, Z.przesun, Z.przesun + 11, 0, 1, io), zar = F('2', 3) - 6, p = Z.pstryk, na = [0, 1, 6, 7, 11].includes(f - p), pop = f >= p + 14;
  const st = f < zar ? {patrz: [25, 12], brwi: [[0, 0, 0], [0, f > Z.para ? -14 : 0, 0]]} : !pop ? {powieki: 'wysoko', patrz: [-14, -14], brwi: [[0, -8, 0], [0, -10, 0]]} : {powieki: 'pol', patrz: [4, 12], brwi: [[0, 8, 0], [0, 10, 0]], glowa: [0, 8, 1]};
  return kamera(tlo('#1C1140', '#4A1B5C', '#FF4F78')
    + telefon(ekran(zdjecie(kasia), {x: sw * 700, o: sw * 24, lubie: f >= Z.przesun - 5 ? skok(f, Z.przesun - 5, 14, 20) : 0, pod: para(f), serce: 1 + .35 * Math.exp(-Math.max(0, f - Z.przesun) / 4) * (f >= Z.przesun ? 1 : 0)}), {x: 516 + (1 - w) * 760, y: 505, obrot: 5 + (1 - w) * 14, skala: .9})
    + host(f, st, {x: -118 - (1 - w) * 700, y: 900}) + svg(`<g filter="url(#drga)">${f >= zar ? zarowka(236, mi(f, zar, zar + 9, 400, 740) + (pop ? 14 * Math.sin((f - p) * .1) * Math.exp(-(f - p) / 30) : 0), 1.05, na, pop ? 16 * Math.exp(-(f - p - 14) / 14) * Math.cos((f - p) * .45) + 8 : 0) : ''}</g>`)
    + (f >= Z.para ? `<div style="position:absolute;filter:url(#drga);left:556px;top:700px;width:440px;height:128px;border-radius:32px;background:#1BD6A0;border:11px solid ${INK};text-align:center;font:400 62px/104px 'Titan One';color:#fff;transform:rotate(-7deg) scale(${(.3 + .7 * skok(f, Z.para, 9, 17)).toFixed(3)});-webkit-text-stroke:12px ${INK};paint-order:stroke fill">mamy parę!</div>` : '')
    + napis('Kasia, 27.', {y: 206, r: 112, k: KREM, o: -2, s: f >= F('2', 1) - 3 ? .7 + .3 * skok(f, F('2', 1) - 3) : 0}) + napis('Za idealna.', {y: 320, r: 112, k: ROZ, o: -2, s: f >= F('2', 2) - 2 ? .7 + .3 * skok(f, F('2', 2) - 2) : 0})
    + podpisy(f, {pomin: ['2.1']}), {s: 1 + mi(f, k, S[1][1], 0, .035, (x) => x)});
};

// ---------------------------------------------------------------- 3. podejrzenie
const LUPA = [[1260, 1050], [380, 800], [610, 600], [420, 420], [700, 640], [765, 305]];
const s3 = (f) => {
  const [a] = S[2], z = Z.znalazl, d = Z.pisze1 - 4, q = zak((f - a) / (z - a), 0, 1) * (LUPA.length - 1), i = Math.min(LUPA.length - 2, Math.floor(q)), e = io(q - i), cx = LUPA[i][0] + (LUPA[i + 1][0] - LUPA[i][0]) * e, cy = LUPA[i][1] + (LUPA[i + 1][1] - LUPA[i][1]) * e;
  const zn = f >= z, r = 226 + (zn ? 26 * Math.exp(-(f - z) / 7) * Math.cos((f - z) * .7) : 0), dr = mi(f, d, d + 12, 0, 1, io), m = 1.6 + (zn ? .06 : 0), [wx, wy, wo] = wstrzas(f, z, 16, 10), [vx, vy, vo] = wstrzas(f, Z.fejczur, 20, 12);
  const obraz = `<g transform="rotate(-2 540 590)"><g clip-path="url(#k3)"><g transform="translate(120 150) scale(1.68)">${kasia}</g><rect x="120" y="210" width="840" height="760" fill="#5A0028" opacity="${zn ? .42 : .14}"/></g>`;
  const gora = kamera(svg(`<clipPath id="k3"><rect x="120" y="210" width="840" height="760" rx="46"/></clipPath><clipPath id="l3"><circle cx="${cx}" cy="${cy}" r="${r - 14}"/></clipPath><rect x="138" y="236" width="840" height="760" rx="46" fill="#0A0314" opacity=".6" transform="rotate(-2 540 590)"/>${obraz}<rect x="120" y="210" width="840" height="760" rx="46" fill="none" ${O(13)}/></g>
    <path d="M${cx + r * .72} ${cy + r * .72} l 130 150" stroke="${INK}" stroke-width="66" stroke-linecap="round"/><path d="M${cx + r * .72} ${cy + r * .72} l 130 150" stroke="#FF9A3D" stroke-width="38" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r - 14}" fill="#7CCBEA"/><g clip-path="url(#l3)"><g transform="translate(${cx} ${cy}) scale(${m}) translate(${-cx} ${-cy})"><g transform="rotate(-2 540 590)"><g transform="translate(120 150) scale(1.68)">${kasia}</g></g></g><path d="M${cx - r * .6} ${cy - r * .2} C ${cx - r * .5} ${cy - r * .6} ${cx - r * .2} ${cy - r * .72} ${cx} ${cy - r * .74}" stroke="#fff" stroke-width="16" stroke-linecap="round" fill="none" opacity=".6"/></g>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" ${O(34)}/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${zn ? '#FF3B4E' : '#FFC95C'}" stroke-width="14"/>`), {y: -1250 * dr, s: zn ? 1 + mi(f, z, d, 0, .06) : 1, ox: 765, oy: 305});
  const kr = (x, y) => (f >= x && f < y ? skok(f, x, 12, 18) : 0), po = f >= Z.fejczur;
  const st = f < z ? {powieki: 'pol', patrz: [18, -8]} : f < d ? {powieki: 'pol', patrz: [16, -14], brwi: [[2, 12, 10], [-2, 12, -8]]} : !po ? {powieki: 'wysoko', patrz: [-12, -14], brwi: [[0, 0, 0], [0, 2, 0]]} : {powieki: f < Z.fejczur + 30 ? 'gora' : 'pol', zr: f < Z.fejczur + 30 ? 12 : 17, patrz: [-8, f < Z.fejczur + 30 ? -10 : 10], brwi: [[0, -10, 0], [0, -14, 0]], pot: zak((f - Z.fejczur) / 50, .01, 1)};
  return kamera(tlo(zn ? '#1A0410' : '#1C1140', zn ? '#7A0F2C' : '#4A1B5C', zn ? '#FF2D4F' : '#FF4F78', 560, 760) + gora + host(f, st, {x: -110 + 420 * dr, y: 1130 - 30 * dr, s: .86 + .02 * dr}) + winieta(zn ? .6 : .35)
    + dymek(ZDJ, {moje: true, y: 1030 - 800 * dr, r: 54, maks: 640, x: 56, o: 1, s: f >= F('3a', 0) - 2 ? skok(f, F('3a', 0) - 2) : 0}) + dymek('I&nbsp;już wiem co.', {moje: true, y: 1240 - 800 * dr, r: 74, maks: 700, x: 56, o: -2, s: zn ? skok(f, F('3a', 1) - 2, 9, 17) : 0})
    + pisze(f, {y: 760, x: 56, s: 1.2 * kr(Z.pisze1, Z.pisze1x) || 1.65 * kr(Z.pisze2, Z.fejczur)})
    + (po ? dymek(`${smiech(82, Math.sin(f * .5) * 6)} ${smiech(82, Math.sin(f * .5 + 1) * 6)} to&nbsp;był&nbsp;fejczur<br>od&nbsp;samego początku`, {y: 690, r: 80, maks: 980, x: 50, o: -1.5, s: .4 + .6 * skok(f, Z.fejczur, 10, 18)}) : ''),
  {s: wejscie(f, a) + (f > d ? mi(f, d, S[2][1], 0, .06, (x) => x) : 0), x: wx + vx, y: wy + vy, o: wo + vo, oy: 860});
};

// ---------------------------------------------------------------- 4. co jest jej
const wiersz = (t, ok, y, f, od) => { const s = f >= od ? .2 + .8 * skok(f, od, 11, 20) : 0; return `<div style="position:absolute;left:560px;top:${y}px;display:flex;align-items:center;gap:22px;font:800 52px Rubik;color:${INK};transform:translateX(${f >= od ? (4 * Math.exp(-(f - od) / 3)).toFixed(1) : 0}px)"><svg width="70" height="70" viewBox="0 0 60 60" style="overflow:visible"><rect x="5" y="5" width="50" height="50" rx="12" fill="#fff" ${O(6)}/><g transform="translate(30 30) scale(${(s * 1.12).toFixed(3)}) translate(-30 -30)">${ok ? '<path d="M14 30 L27 44 L52 8" stroke="#12A77A" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M17 17 L43 43 M43 17 L17 43" stroke="#FD267A" stroke-width="11" stroke-linecap="round"/>'}</g></svg><span style="${f >= od && !ok ? 'opacity:.45;text-decoration:line-through;text-decoration-thickness:7px' : ''}">${t}</span></div>`; };
const s4 = (f) => {
  const [a, b] = S[3], w = mi(f, a, a + 9, 0, 1), od = L['4b'].od - 4, n = mi(f, od, od + 11, 0, 1), v = f >= Z.v3 - 3, [wx, wy] = wstrzas(f, Z.v3, 12, 9);
  const st = f < Z.jakoja + 6 ? {powieki: 'wysoko', patrz: [4, -14]} : f < od ? {powieki: 'pol', patrz: [10, -8], brwi: [[0, 0, 0], [0, -16, 6]]} : f < Z.v3 - 6 ? {powieki: 'pol', patrz: [25, 14]} : {powieki: 'pol', patrz: [5, 10], brwi: [[0, 8, 0], [0, -20, 6]], glowa: [6, 4, 2]};
  return kamera(tlo('#1C1140', '#34206A', '#7D5BFF', 700, 900) + dymek(`${smiech(62)} ${smiech(62)} ${FEJCZUR}`, {y: 230 + 460 * (1 - w), r: 62, maks: 820, x: 56, o: -1, s: 1 + .29 * (1 - w)}) + dymek('Ale pisać, to piszę jako&nbsp;ja', {y: 510, r: 66, maks: 720, x: 56, o: 1, s: f >= Z.jakoja ? skok(f, Z.jakoja) : 0})
    + `<div style="position:absolute;inset:0;transform:translateX(${(1 - n) * 700}px) rotate(${4 + (1 - n) * 16}deg);transform-origin:780px 1070px">` + svg(`<g filter="url(#drga)"><rect x="524" y="820" width="500" height="560" rx="26" fill="#0A0314" opacity=".45"/><rect x="510" y="800" width="500" height="560" rx="26" fill="#FFF1C9" ${O(12)}/><rect x="660" y="770" width="200" height="60" rx="16" fill="#B9B6D0" ${O(9)}/></g>`)
    + `<div style="position:absolute;left:510px;width:500px;top:858px;text-align:center;font:400 56px 'Titan One';color:${INK}">co jest jej</div>${wiersz('zdjęcia', false, 960, f, Z.x1)}${wiersz('imię', false, 1070, f, Z.x2)}${wiersz('literówki', true, 1180, f, Z.v3)}</div>`
    + host(f, st, {x: -150, y: 900}) + podpisy(f), {s: 1 + mi(f, a, b, 0, .03, (x) => x) + (v ? .05 * ku(zak((f - Z.v3) / 14, 0, 1)) : 0), x: wx, y: wy, ox: 380, oy: 1200});
};

// ---------------------------------------------------------------- 5. lampa
const profil = (f) => `<div style="width:540px;height:1130px;background:#FFF6EE;position:relative;overflow:hidden"><div style="position:absolute;left:36px;top:130px;width:140px;height:140px;border-radius:50%;background:linear-gradient(45deg,#FFB03D,#FD267A,#7D5BFF);border:7px solid ${INK};display:flex;align-items:center;justify-content:center"><i style="width:104px;height:104px;border-radius:50%;background:#D9CFE0;border:6px solid #FFF6EE"></i></div>
  <div style="position:absolute;left:210px;top:150px;width:240px;height:36px;border-radius:18px;background:#CBBFCB;filter:blur(5px)"></div><div style="position:absolute;left:210px;top:208px;font:700 28px Rubik;color:${INK}">1 post · legit</div><div style="position:absolute;left:36px;top:308px;right:36px;height:70px;border-radius:20px;background:#FD267A;border:6px solid ${INK};text-align:center;font:400 34px/56px 'Titan One';color:#fff">obserwuj</div>
  ${Array.from({length: 9}, (_, i) => `<div style="position:absolute;left:${24 + (i % 3) * 166}px;top:${430 + Math.floor(i / 3) * 176}px;width:160px;height:168px;border-radius:14px;${i ? 'border:5px dashed #D9CFE0' : `border:6px solid ${INK};background:linear-gradient(#8FC6D8 40%,#5A4488)`}"></div>`).join('')}
  <div style="position:absolute;left:${104 - 60}px;top:${514 - 60}px;width:120px;height:120px;border-radius:50%;background:rgba(253,38,122,.35);border:7px solid #FD267A;transform:scale(${f >= Z.laduj - 9 ? (1.5 - .5 * skok(f, Z.laduj - 9)).toFixed(2) : 0})"></div></div>`;
const wczytuje = (f, y) => { const kl = []; for (let i = 0; i < 8; i++) for (let j = 0; j < 14; j++) kl.push(`<rect x="${i * 135}" y="${j * 135}" width="136" height="136" fill="${['#8C7FA6', '#9A8DB4', '#7D7099', '#A79BC0'][(i * 7 + j * 3) % 4]}" opacity="${(.7 + .3 * Math.sin(f * .3 + i + j * .7)).toFixed(2)}"/>`); return `<div style="position:absolute;left:0;top:0;width:1080px;height:${y.toFixed(0)}px;overflow:hidden;background:#94879E">${svg(kl.join('') + `<g transform="translate(540 ${y / 2 + 60}) rotate(${f * 14})"><circle r="70" fill="none" stroke="${INK}" stroke-width="34" opacity=".3"/><path d="M0 -70 A 70 70 0 0 1 70 0" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/></g>`)}</div><div style="position:absolute;left:0;right:0;top:${(y - 8).toFixed(0)}px;height:16px;background:#fff;box-shadow:0 0 40px 14px rgba(255,255,255,.6)"></div>`; };
const s5 = (f) => {
  const [a, b] = S[4], we = F('5b', 0) - 3, bl = Z.blysk, d = L['5d'].od - 9, o = f * .012;
  if (f < Z.laduj) {
    const t = mi(f, we, we + 9, 0, 1), st = f < we ? {powieki: 'pol', patrz: [2, -8], brwi: [[0, 8, 0], [0, -22, 7]], glowa: [0, 0, 3]} : {patrz: [25, 0]};
    return kamera(tlo('#1C1140', '#4A1B5C', '#FF4F78') + host(f, st, {x: mi(f, we, we + 9, 170, -190), y: mi(f, we, we + 9, 860, 890), s: .98}) + dymek('Na&nbsp;Insta<br>jestem legit', {y: 430, r: 116, maks: 960, x: 56, o: -2, s: skok(f, Z.legit), a: 1 - t, dy: -260 * t}) + telefon(profil(f), {x: 420 + 700 * (1 - t), y: 330, obrot: 3 + 12 * (1 - t), skala: .98}) + podpisy(f), {s: wejscie(f, a)});
  }
  if (f < d) {
    const y = f < F('5b', 2) ? mi(f, Z.laduj, F('5b', 1) + 8, 1860, 1330) : f < F('5c', 0) ? mi(f, F('5b', 2), F('5b', 2) + 9, 1330, 1130) : mi(f, F('5c', 0), bl, 1130, 1090), r = mi(f, Z.laduj, Z.laduj + 8, 0, 1, io), po = f >= bl, [wx, wy] = wstrzas(f, bl, 30, 16);
    const c = [(1 - r) * 780, (1 - r) * 430, (1 - r) * 960, (1 - r) * 470].map((q) => q.toFixed(0) + 'px').join(' '), biel = !po ? 0 : f < bl + 3 ? 1 : Math.exp(-(f - bl - 3) / 7);
    return (r < 1 ? tlo('#1C1140', '#4A1B5C', '#FF4F78') + host(f, {patrz: [25, 0]}, {x: -190, y: 890, s: .98}) + telefon(profil(f), {x: 420, y: 330, obrot: 3, skala: .98}) : '') + `<div style="position:absolute;inset:0;clip-path:inset(${c} round ${40 * (1 - r)}px)">` + kamera(lustro(po ? 165 + 10 * Math.sin(f * .6) + 60 * Math.exp(-(f - bl) / 6) : 0, o) + (po ? '' : wczytuje(f, y)), {s: po ? 1 + mi(f, bl, d, .1, 0) : 1, x: wx, y: wy, ox: 494, oy: 1010}) + '</div>'
      + (po ? napis('„Na&nbsp;Insta<br>jestem legit”', {y: 206, r: 104, k: KREM, o: -2, s: f >= bl + 12 ? .7 + .3 * skok(f, bl + 12) : 0}) : '') + podpisy(f, {r: po ? 92 : 100}) + `<div style="position:absolute;inset:0;background:#FFFDF2;opacity:${biel.toFixed(3)}"></div>`;
  }
  const t = mi(f, d, d + 12, 0, 1, io), s = 1 - .36 * t, zw = Z.zarowka, na = f >= zw || f === zw - 6, kw = Z.kasiawraca;
  const st = f < zw ? {patrz: [20, -8], brwi: [[0, 0, 0], [0, -6, 0]]} : f < F('5d', 2) ? {powieki: 'gora', patrz: [6, 4], zr: 15, brwi: [[0, -16, -3], [0, -22, 4]], glowa: [0, -8, -1]} : {powieki: 'pol', patrz: [25, f < kw ? -4 : 20], brwi: [[0, 6, 0], [0, -12, 5]]};
  return kamera(tlo('#1C1140', '#4A1B5C', '#FF4F78', 620, 700) + (na ? `<div style="position:absolute;inset:0;background:radial-gradient(circle at 205px 700px,rgba(255,225,90,.42),transparent 620px)"></div>` : '')
    + `<div style="position:absolute;inset:0;transform-origin:0 0;transform:translate(${(374 * t).toFixed(1)}px,${(-45 * t).toFixed(1)}px) rotate(${2.5 * t}deg) scale(${s.toFixed(4)});clip-path:inset(${430 * t}px ${40 * t}px ${390 * t}px ${40 * t}px round ${70 * t}px)">${lustro(165 + 8 * Math.sin(f * .6), o)}<div style="position:absolute;left:40px;top:430px;width:1000px;height:1100px;border-radius:70px;border:20px solid ${INK};opacity:${t}"></div></div>`
    + host(f, st, {x: -140 - 600 * (1 - t), y: 905}) + svg(`<g filter="url(#drga)">${zarowka(205, mi(f, d + 3, d + 14, 300, 735), 1.05, na, na ? 0 : 8)}</g>`)
    + (f >= kw ? `<div style="position:absolute;filter:url(#drgal);left:640px;top:880px;width:360px;padding:20px 20px 0;background:#FFF6EE;border:10px solid ${INK};border-radius:18px;box-shadow:14px 16px 0 rgba(15,5,30,.5);transform:rotate(${(7 + 10 * (1 - skok(f, kw))).toFixed(2)}deg) scale(${(.4 + .6 * skok(f, kw, 9, 17)).toFixed(3)})"><svg width="300" height="330" viewBox="60 214 400 440" style="display:block;border:7px solid ${INK}">${kasia}</svg><div style="text-align:center;font:400 46px/76px 'Titan One';color:${INK}">Kasia</div></div>` : '')
    + podpisy(f), {s: 1 + mi(f, d, b, 0, .035, (x) => x)});
};

// ---------------------------------------------------------------- 6. zwrot: bez żartu
const ZLE = ['hej', 'hej??', 'czemu nie odpisujesz', 'halo', 'HALO', 'widzę, że czytasz', 'no odpisz', '???', 'ładna jesteś', 'co robisz sama', 'hej piękna', 'odpisz', 'czemu mnie olewasz', 'gdzie mieszkasz', 'HEJ', 'daj numer', 'no weź', 'widziałem, że byłaś online'];
const rekwizyty = (f, fr) => {
  const zdj = f >= fr[1] - 2 && f < fr[2] - 2 ? `<div style="position:absolute;left:64px;top:236px;width:330px;padding:18px 18px 0;background:#FFF6EE;border:10px solid ${INK};border-radius:18px;transform:rotate(${(-11 + Math.sin(f * 1.3) * 2).toFixed(1)}deg) scale(${(.3 + .7 * skok(f, fr[1] - 2, 10, 17)).toFixed(3)})"><svg width="274" height="372" viewBox="60 214 400 543" style="display:block;border:7px solid ${INK}">${kasia}${cenzura(96, 640, 330, 104, -5)}</svg><div style="text-align:center;font:400 40px/66px 'Titan One';color:${INK}">modelka</div></div>` : '';
  const spam = f >= fr[2] - 2 ? Array.from({length: 9}, (_, n) => { const od = (n < 3 ? fr[2] : fr[3]) - 2 + (n % 3) * 3 + (n >= 6 ? 6 : 0); if (f < od) return ''; const q = f - od, a = [-2.5, -.6, -1.9, -2.9, -.2, -1.2, -2.2, -.9, -1.57][n], v = 1 - Math.exp(-q / 5); return `<div style="position:absolute;left:${(540 + Math.cos(a) * 430 * v - 95).toFixed(0)}px;top:${(760 + Math.sin(a) * (n > 4 ? 520 : 400) * v + q * q * .12 - 80).toFixed(0)}px;transform:rotate(${(n * 37 % 50 - 25 + q * (n % 2 ? 1.2 : -1.2)).toFixed(0)}deg) scale(${skok(f, od, 12, 18).toFixed(3)})">${zalacznik(200)}</div>`; }).join('') : '';
  return zdj + spam;
};
const wybuch = (f) => scenaWybuchu(n, f, {id: '6c', koniec: S[5][1], rekwizyty, napisy: [['TO NA CH♥J', 'USTAWIASZ', 128, 128, 20], ['PÓŁNAGIE', 'ZDJĘCIE MODELKI', 128, 98, 7], ['JAK CI', 'PRZESZKADZAJĄ', 128, 97, 3], ['LOSOWE', 'FALUSY!!!', 128, 142, 7]]});
const s6 = (f) => {
  if (f >= Z.bum) return wybuch(f);
  const [a] = S[5], zb = Z.zboki, zn = Z.znika, ile = 44, tr = f >= zb && f < zn, dr = tr ? mi(f, zb, zn, 0, 5, (x) => x * x) : 0, g = lont(n, f, {x: 236, y: 1230, s: .74}), {p, p2} = g;
  const masa = !tr ? '' : Array.from({length: ile}, (_, i) => { const od = zb + (zn - zb - 6) * (i / ile) ** .72; if (f < od) return ''; const g = i < 12 ? 0 : 1, kol = (i * 5) % 8, x = g ? 130 + ((i * .618) % 1) * 820 : (i % 2 ? 720 + los(i) * 200 : 150 + los(i) * 200), y = g ? 230 + los(i + 40) * 1230 : 250 + (i / 12) * 1180, r = 42 + los(i + 7) * (g ? 48 : 22), ob = `position:absolute;left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;transform:translate(-50%,-50%) rotate(${((los(i + 3) - .5) * 20).toFixed(1)}deg) scale(${(.6 + .4 * skok(f, od, 14, 20)).toFixed(3)})`; return i % 4 === 3 ? `<div style="${ob}">${zalacznik(180 + los(i) * 90)}</div>` : `<div style="${ob};white-space:nowrap;font:800 ${r.toFixed(0)}px Rubik;color:#B9C8EE;background:${kol % 2 ? '#1B2A55' : '#24366B'};border:7px solid #0A1230;border-radius:44px;padding:16px 32px;box-shadow:8px 10px 0 rgba(3,6,20,.5)">${nb(ZLE[i % ZLE.length])}</div>`; }).join('');
  const st = f < Z.nonie ? {patrz: [0, -10], powieki: 'wysoko', brwi: [[0, 4, 0], [0, 6, 0]]} : !p ? {patrz: [0, -12], powieki: 'wysoko', brwi: [[0, 2, -10], [0, 14, 10]]}
    : g.mina;
  return kamera(tlo('#05081C', '#10204A', '#2B4C9A', 540, 820, .75) + g.tlo + host(f, st, g.gdzie) + winieta(.75)
    + dymek('Uważasz, że&nbsp;to w&nbsp;porządku?', {moje: true, y: 240, r: 60, maks: 700, x: 56, kr: .8, s: f >= Z.pytanie ? skok(f, Z.pytanie) : 0, a: 1 - p})
    + dymek('No&nbsp;nie.', {y: 490, r: 66, x: 56, kr: .8, s: f >= Z.nonie ? skok(f, Z.nonie) : 0}) + dymek('Ale jak miałam swoje zdjęcia, pisało tylu zboków, że&nbsp;aż usunęłam konto', {y: 660, r: 64, maks: 880, x: 56, kr: .8, s: f >= F('6b', 1) - 3 ? skok(f, F('6b', 1) - 3) : 0})
    + masa, {s: wejscie(f, a, .05, 14) + .1 * p2, x: tr ? (los(f) - .5) * dr : (los(f) - .5) * 14 * p2, y: (tr ? (los(f + 9) - .5) * dr : (los(f + 9) - .5) * 14 * p2) - 90 * p2, oy: 1300});
};

// ---------------------------------------------------------------- 7. Sandra
const s7 = (f) => {
  const [a, b] = S[6], q = mi(f, Z.oco - 4, Z.oco + 12, 0, 1, io), hx = -118 + 186 * q, hy = 910 - 330 * q, hs = .9 + .25 * q, w = mi(f, a + 2, a + 15, 0, 1), kr = Z.kreska, d1 = mi(f, kr, kr + 5, 0, 1), d2 = mi(f, kr + 6, kr + 11, 0, 1), im = mi(f, Z.sandra, Z.sandra + 11, 0, 1, io), mm = F('7c', 0);
  const st = f < Z.sandra ? {patrz: [25, 0], powieki: 'pol'} : f < mm ? {patrz: [25, -2], powieki: 'wysoko', brwi: [[0, -10, 0], [0, -14, 0]]} : f < F('7c', 1) ? {patrz: [22, 0]} : f < Z.oco ? {patrz: [4, 10], powieki: 'pol', brwi: [[0, 6, 0], [0, -20, 7]], glowa: [4, 4, 3]}
    : {powieki: f < F('7d', 0) - 2 ? 'zamkniete' : 'pol', patrz: [2, 12], brwi: [[0, 2, -10], [0, 18, 12]], glowa: [0, f < F('7d', 0) - 2 ? 16 : 8, 0]};
  return kamera(tlo('#1C1140', '#5C2A6E', '#FF8A5C', 600, 700) + `<div style="position:absolute;inset:-80px;background:#120A24;opacity:${(.62 * q).toFixed(3)}"></div>` + dymek('To jak mam się do&nbsp;ciebie zwracać?', {moje: true, y: 236, r: 58, maks: 700, x: 56, dy: -900 * q, s: f >= Z.jakmam ? skok(f, Z.jakmam) : 0})
    + `<div style="position:absolute;inset:0;transform:translateY(${(-900 * (1 - w) - 1250 * q).toFixed(0)}px) rotate(${(-5 + 14 * (1 - w) + 1.2 * Math.sin(f * .08)).toFixed(2)}deg);transform-origin:650px 300px">` + svg(`<g filter="url(#drga)"><rect x="346" y="540" width="640" height="520" rx="50" fill="#0A0314" opacity=".4"/><rect x="330" y="520" width="640" height="520" rx="50" fill="#FFF6EE" ${O(14)}/><path d="M330 690 V 570 C 330 540 350 520 380 520 H 920 C 950 520 970 540 970 570 V 690 Z" fill="#FD267A" ${O(14)}/></g>`)
    + `<div style="position:absolute;left:330px;top:566px;width:640px;text-align:center;font:400 64px 'Titan One';color:#fff">cześć, jestem</div><div style="position:absolute;left:330px;top:708px;width:640px;text-align:center;font:400 ${f < kr ? 92 : 86}px 'Titan One';color:${f < kr ? INK : '#B8A9B8'}">Kasia</div>`
    + svg(`<g fill="none" stroke="#FD267A" stroke-width="17" stroke-linecap="round" filter="url(#drga)"><path d="M508 772 L 792 752" stroke-dasharray="290" stroke-dashoffset="${290 * (1 - d1)}" opacity="${f >= kr ? 1 : 0}"/><path d="M516 748 L 796 780" stroke-dasharray="290" stroke-dashoffset="${290 * (1 - d2)}" opacity="${f >= kr + 6 ? 1 : 0}"/></g>`)
    + `<div style="position:absolute;left:330px;top:850px;width:640px;text-align:center;font:400 138px/1.15 'Titan One';color:${INK};clip-path:inset(-20px ${(100 * (1 - im)).toFixed(1)}% -20px 0)">Sandra</div></div>`
    + dymZGlowy(f, hx + 407 * hs, hy + 56 * hs, mi(f, a, b, .9, .35, (x) => x)) + host(f, {...st, sadza: .32}, {x: hx, y: hy, s: hs}) + podpisy(f, {pomin: ['7a', '7d']})
    + (f >= F('7d', 0) - 2 ? napis('O&nbsp;co&nbsp;wam', {y: 1290, r: 112, k: KREM, o: -1, s: .8 + .2 * skok(f, F('7d', 0) - 2)}) + napis(`<span style="color:${ZOL}">qrwa</span> chodzi?`, {y: 1414, r: 118, k: KREM, o: -1, s: f >= F('7d', 1) - 3 ? .8 + .2 * skok(f, F('7d', 1) - 3) : 0}) : ''), {s: wejscie(f, a) + mi(f, a, b, 0, .03, (x) => x)});
};

// ---------------------------------------------------------------- 8. pytanie i pętla
const s8 = (f) => scenaPytania(n, f, {id: '9', poczatek: s1(0),
  a: {tlo: '#1F9C94', napis: 'jej', rysunek: `<g filter="url(#drga)" transform="translate(-22 440) scale(1.05)">${sandra(150 + 8 * Math.sin(f * .6), f * .012)}</g>`},
  b: {tlo: '#E8487A', napis: 'mnie', rysunek: kartaProwadzacego(n, f)}});

export const klatka = n.film([s1, s2, s3, s4, s5, s6, s7, s8]);
export const okladka = () => { const f = 4; return tlo('#1C1140', '#4A1B5C', '#FF4F78', 620, 800) + `<div style="position:absolute;inset:0;transform-origin:0 0;transform:translate(330px,230px) rotate(3deg) scale(.66);clip-path:inset(430px 40px 390px 40px round 70px)">${lustro(190, .1)}<div style="position:absolute;left:40px;top:430px;width:1000px;height:1100px;border-radius:70px;border:20px solid ${INK}"></div></div>` + host(f, {powieki: 'pol', patrz: [22, 0], brwi: [[0, 6, 0], [0, -18, 6]]}, {x: -120, y: 860, s: 1}) + napis(`„Na&nbsp;Insta<br><span style="color:${ROZ}">jestem legit”</span>`, {y: 300, r: 122, k: KREM, o: -2}); };
