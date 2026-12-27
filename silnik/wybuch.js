// Znak rozpoznawczy kanału: prowadzący wybucha. Moduł do każdego odcinka.
// Etapy: lont (ciśnienie rośnie) → bum (biały kadr, fala, odłamki, grzyb z głowy) → wrzask → zgasl (cisza, popiół, dym).
// Czasy Z.lont, Z.bum i Z.zgasl liczy skrypty/uloz.py: w dzwiek.py odcinka wystarczy o.wybuch('id kwestii').
import {INK, O, cenzura} from './postac';
import {ROZ, ZOL, kamera, ku, los, mi, skok, svg, tlo, winieta, wstrzas, zak} from './rysunki';

/** Jęzory ognia: kilka warstw, każda klatka inna. Podstawa na osi y = 0, środek x = 0. */
export const plomien = (f, szer, wys, ziarno = 0) => [['#C81E1E', 1, INK], ['#FF5A1F', .8, ''], ['#FFB02E', .58, ''], ['#FFE98A', .34, '']].map(([k, q, obr], w) => {
  const n = szer < 500 ? 5 : 7, d = szer * q / n; let p = `M${(-szer * q / 2).toFixed(0)} 24`;
  for (let i = 0; i < n; i++) { const x = -szer * q / 2 + i * d, s = 1 - Math.abs((i + .5) / n - .5) * 1.25, h = wys * q * s * (.72 + .4 * los(Math.floor(f / 2) * 13 + i * 7 + w * 31 + ziarno)), b = (los(Math.floor(f / 2) + i * 3 + ziarno) - .5) * d * .9; p += ` C ${(x + d * .02).toFixed(0)} ${(-h * .35).toFixed(0)} ${(x + d * .2 + b).toFixed(0)} ${(-h * .7).toFixed(0)} ${(x + d * .5 + b).toFixed(0)} ${(-h).toFixed(0)} C ${(x + d * .72 + b * .4).toFixed(0)} ${(-h * .62).toFixed(0)} ${(x + d * .98).toFixed(0)} ${(-h * .4).toFixed(0)} ${(x + d).toFixed(0)} ${(i === n - 1 ? 24 : -h * .14).toFixed(0)}`; }
  return `<path d="${p} Z" fill="${k}" ${obr ? O(12) : ''}/>`;
}).join('');

/** Kłęby: najpierw wspólny kontur, potem cień, środek i światło. */
const kleby = (lista, [cien, srodek, swiatlo]) => lista.map(([x, y, r]) => `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(r + 9).toFixed(0)}" fill="${INK}"/>`).join('') + lista.map(([x, y, r]) => `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="${cien}"/>`).join('')
  + lista.map(([x, y, r]) => `<circle cx="${(x - r * .08).toFixed(0)}" cy="${(y - r * .14).toFixed(0)}" r="${(r * .8).toFixed(0)}" fill="${srodek}"/>`).join('') + lista.map(([x, y, r]) => `<circle cx="${(x - r * .2).toFixed(0)}" cy="${(y - r * .3).toFixed(0)}" r="${(r * .42).toFixed(0)}" fill="${swiatlo}"/>`).join('');

/** Grzyb atomowy wyrastający z punktu (x, y). w: wzrost 0–1. */
export const grzyb = (f, x, y, w) => {
  if (w <= 0) return '';
  const h = 430 * w, cy = y - h, o = f * .035, cz = [];
  for (let i = 0; i < 15; i++) { const a = i / 15 * Math.PI * 2 + o; cz.push([x + Math.cos(a) * 330 * w, cy + Math.sin(a) * 105 * w, (96 + 26 * Math.sin(i * 2.3 + f * .16)) * w]); }
  for (let i = 0; i < 5; i++) cz.push([x + (i - 2) * 125 * w, cy - 88 * w + Math.abs(i - 2) * 34 * w, (112 + 14 * Math.sin(i + f * .2)) * w]);
  const trzon = Array.from({length: 9}, (_, i) => { const q = ((i / 9 + f * .02) % 1); return [x + Math.sin(i * 2.1 + f * .1) * 40 * w, y - q * h, (62 + 34 * Math.abs(q - .45) * 2) * w]; });
  const pier = Array.from({length: 10}, (_, i) => { const a = i / 10 * Math.PI * 2 - o; return [x + Math.cos(a) * 185 * w, y - h * .42 + Math.sin(a) * 34 * w, 44 * w]; });
  return kleby(trzon, ['#B5301A', '#FF7A24', '#FFD75E']) + kleby(pier, ['#8E2320', '#E8501E', '#FFB02E']) + kleby(cz.sort((a, b) => a[1] - b[1]), ['#8E2320', '#E8501E', '#FFC23E']);
};

/** Para pod ciśnieniem: z uszu, w obie strony. p: ciśnienie 0–1. */
export const para = (f, xl, xp, y, p) => { const c = []; for (let i = 0; i < 6; i++) { const q = ((f / 9 + i / 6) % 1), r = (16 + 46 * q) * (.4 + p); c.push([xl - 30 - q * 250 * p, y - q * 90 + Math.sin(i * 3) * 14, r], [xp + 30 + q * 250 * p, y - q * 90 + Math.cos(i * 3) * 14, r]); } return p < .12 ? '' : `<g opacity="${(.35 + .6 * p).toFixed(2)}">${kleby(c, ['#C9BEDD', '#EFE8FA', '#fff'])}</g>`; };

const gwiazda = (x, y, r, n, z, k, obr = '') => `<polygon points="${Array.from({length: n * 2}, (_, i) => { const a = i / n * Math.PI + z, q = i % 2 ? r * .56 : r * (.82 + .32 * los(i + z * 10)); return `${(x + Math.cos(a) * q).toFixed(0)},${(y + Math.sin(a) * q).toFixed(0)}`; }).join(' ')}" fill="${k}" ${obr}/>`;
/** Pierwsze klatki po wybuchu: kadr uderzenia, gwiazdy, fala, dym, odłamki dymków. k: klatki od wybuchu. */
export const eksplozja = (k, x, y) => {
  if (k < 0 || k > 46) return '';
  if (k === 0) return svg(`<rect x="-80" y="-80" width="1240" height="2080" fill="#FFE15A"/>${gwiazda(x, y, 1500, 13, .2, INK)}${gwiazda(x, y, 620, 11, .5, '#FFFDF2')}`);
  const r = 1750 * ku(zak(k / 13, 0, 1)), zn = zak(1 - (k - 7) / 12, 0, 1), biel = k < 3 ? 1 : Math.exp(-(k - 2) / 4);
  const dym = Array.from({length: 13}, (_, i) => { const a = i / 13 * Math.PI * 2 + los(i) * .5, v = 420 + los(i + 5) * 900, q = ku(zak(k / 40, 0, 1)), px = x + Math.cos(a) * v * q, py = y + Math.sin(a) * v * q - 60 * q, r = (46 + 60 * los(i + 9)) * (1 - zak((k - 9) / 24, 0, 1)) * (.5 + q); return Array.from({length: 6}, (_, m) => { const b = m / 6 * Math.PI * 2 + i; return [px + Math.cos(b) * r * .95, py + Math.sin(b) * r * .8, r * (.62 + .4 * los(i * 7 + m))]; }); }).flat().filter((q) => q[2] > 5);
  const odl = Array.from({length: 30}, (_, i) => { const a = los(i + 20) * Math.PI * 2, v = 26 + los(i + 60) * 46, px = x + Math.cos(a) * v * k * .9, py = y + Math.sin(a) * v * k * .9 + .95 * k * k, w = 40 + los(i) * 80, kol = ['#FFF6EE', '#FD267A', '#FFF6EE', '#24366B', '#FFE15A'][i % 5]; return `<g transform="translate(${px.toFixed(0)} ${py.toFixed(0)}) rotate(${(k * (12 + los(i) * 30) * (i % 2 ? 1 : -1)).toFixed(0)})"><path d="M${-w / 2} ${-w * .3} L ${w * .1} ${-w * .5} L ${w / 2} ${w * .05} L ${w * .12} ${w * .42} L ${-w * .38} ${w * .3} Z" fill="${kol}" ${O(8)}/></g>`; }).join('');
  return svg(`${zn > 0 ? `<g opacity="${zn.toFixed(2)}">${gwiazda(x, y, r, 17, .1, '#B5201A', O(16))}${gwiazda(x, y, r * .76, 15, .4 + k * .02, '#FF6A1F', O(12))}${gwiazda(x, y, r * .5, 13, .2 - k * .03, '#FFC23E')}${gwiazda(x, y, r * .28, 11, .6, '#FFFBE0')}</g>` : ''}${k < 16 ? `<circle cx="${x}" cy="${y}" r="${(1500 * ku(k / 16)).toFixed(0)}" fill="none" stroke="#fff" stroke-width="${(120 * (1 - k / 16)).toFixed(0)}" opacity=".8"/>` : ''}${kleby(dym, k < 9 ? ['#7A2418', '#D8481A', '#FFA02E'] : ['#3A1F33', '#6B2F35', '#A8482E'])}${odl}`)
    + `<div style="position:absolute;inset:-80px;background:#FFFDF2;opacity:${biel.toFixed(3)}"></div>`;
};

/** Tło w czasie wrzasku: żar, promienie i ściana ognia na dole. */
export const pozar = (f) => { const o = f * .02; return `<div style="position:absolute;inset:-80px;background:radial-gradient(circle at 50% 38%,#FF9A2E 0,#E2401C 34%,#7A1016 70%,#33060E)"></div>` + svg(`<g opacity=".32">${Array.from({length: 16}, (_, i) => { const a = i / 16 * Math.PI * 2 + o; return `<path d="M540 760 L ${(540 + Math.cos(a) * 1900).toFixed(0)} ${(760 + Math.sin(a) * 1900).toFixed(0)} L ${(540 + Math.cos(a + .19) * 1900).toFixed(0)} ${(760 + Math.sin(a + .19) * 1900).toFixed(0)} Z" fill="#FFD763"/>`; }).join('')}</g><g transform="translate(120 1960)">${plomien(f, 760, 720, 3)}</g><g transform="translate(980 1960)">${plomien(f, 760, 760, 9)}</g>`); };
export const iskry = (f, n = 26) => svg(Array.from({length: n}, (_, i) => { const q = ((f * (.012 + los(i) * .016) + los(i + 30)) % 1), x = 40 + los(i + 80) * 1000 + Math.sin(f * .1 + i) * 40, r = 5 + los(i + 4) * 9; return `<circle cx="${x.toFixed(0)}" cy="${(1900 - q * 1900).toFixed(0)}" r="${(r * (1 - q * .6)).toFixed(1)}" fill="${i % 3 ? '#FFC23E' : '#FFF3C2'}" opacity="${(1 - q).toFixed(2)}"/>`; }).join(''));

/** Napis, który wali w ekran. */
export const cios = (t, f, od, {y, r = 118, k = '#fff', o = -3}) => { if (f < od) return ''; const n = f - od, s = 1 + 1.5 * (1 - ku(zak((n + 1) / 5, 0, 1))) + .05 * Math.sin(f * 1.7) * Math.exp(-n / 10); return `<div style="position:absolute;left:20px;right:20px;top:${y}px;text-align:center;font:400 ${r}px/1.02 'Titan One';color:${k};-webkit-text-stroke:${Math.round(r / 3.6)}px #5A0610;paint-order:stroke fill;transform:translate(${((los(f) - .5) * 9).toFixed(1)}px,${((los(f + 7) - .5) * 9).toFixed(1)}px) rotate(${o}deg) scale(${s.toFixed(3)});opacity:${n < 1 ? .6 : 1}">${t}</div>`; };
/** „ch♥j”: serce w miejscu litery, ten sam znak co na pasku cenzury. */
export const serduszko = (r) => `<svg width="${r * .74}" height="${r * .7}" viewBox="-40 -38 80 78" style="display:inline-block;vertical-align:-.04em;margin:0 -.02em;overflow:visible"><path d="M0 34 C -48 4 -44 -30 -20 -32 C -8 -33 -2 -26 0 -16 C 2 -26 8 -33 20 -32 C 44 -30 48 4 0 34 Z" fill="#5A0610" stroke="#5A0610" stroke-width="22" stroke-linejoin="round"/><path d="M0 34 C -48 4 -44 -30 -20 -32 C -8 -33 -2 -26 0 -16 C 2 -26 8 -33 20 -32 C 44 -30 48 4 0 34 Z" fill="${ROZ}"/></svg>`;
/** Załącznik ze zdjęciem, którego nikt nie chciał: widać tylko pasek cenzury. */
export const zalacznik = (w = 190, o = 0) => `<svg width="${w}" height="${w * .84}" viewBox="0 0 190 160" style="display:block;overflow:visible;transform:rotate(${o}deg)"><rect x="5" y="5" width="180" height="150" rx="26" fill="#6F7FB0" stroke="#0A1230" stroke-width="9"/><circle cx="60" cy="52" r="30" fill="#8D9BC8"/><circle cx="128" cy="96" r="42" fill="#5D6C9E"/>${cenzura(12, 48, 166, 66, -7)}</svg>`;
/** Dym z osmalonej głowy. */
export const dymZGlowy = (f, x, y, sila = 1) => svg(`<g opacity="${(.75 * sila).toFixed(2)}">${kleby(Array.from({length: 15}, (_, i) => { const q = ((f * .013 + i / 15) % 1); return [x + Math.sin(q * 6 + f * .03) * 60 * q + (los(i) - .5) * 60 * q, y - q * 470, (20 + 62 * q) * (1 - q * q) * sila]; }).filter((q) => q[2] > 2), ['#6B6078', '#8E839C', '#B4AABF'])}</g>`);

/** Etap „lont” wewnątrz zwykłej sceny. Zwraca ciśnienie p (0–1), p2 = p², minę, warstwę tła i położenie prowadzącego, który rośnie w kadrze. */
export const lont = (n, f, {x = 130, y = 1000, s = .9} = {}) => {
  const {Z} = n, p = f < Z.lont ? 0 : zak((f - Z.lont) / (Z.bum - Z.lont), 0, 1), p2 = p * p, tik = p > 0 && Math.floor(f / 2) % 2, gdzie = {x: x + (108 - x) * p2, y: y + (970 - y) * p2, s: s + (1.05 - s) * p2};
  const mina = {nastroj: p > .45 ? 'ryk' : 'zlosc', powieki: p > .6 ? 'gora' : tik ? 'pol' : 'wysoko', zr: 17 - 8 * p, patrz: [2, 6], brwi: [[6 * p, 26 * p, 20 * p], [-6 * p, 56 * p, -22 * p]], glowa: [(los(f) - .5) * 26 * p2, (los(f + 5) - .5) * 18 * p2 + 10 * p, (los(f + 8) - .5) * 5 * p2], zar: p};
  return {p, p2, mina, gdzie, tlo: !p ? '' : `<div style="position:absolute;inset:-80px;background:radial-gradient(circle at 50% 66%,#E2301C,#5A0A14 60%,#1C040A);opacity:${(p * .92).toFixed(2)}"></div>` + svg(para(f, gdzie.x + 190 * gdzie.s, gdzie.x + 625 * gdzie.s, gdzie.y + 360 * gdzie.s, p))};
};

const GDZIE = {x: 68, y: 490, s: 1.15};                                // prowadzący w czasie wrzasku
const wielkosc = (t) => Math.min(128, 960 / (t.length * .75));
/**
 * Scena od wybuchu do ciszy, cały kadr. Używaj dla f >= Z.bum.
 * id: kwestia ze stylem 'wrzask'. napisy: na każdą frazę [góra, dół, wielkość góry, wielkość dołu, po ilu klatkach dół]; „♥” zmienia się w serce.
 * rekwizyty: (f, starty fraz) => html nad prowadzącym. koniec: ostatnia klatka sceny.
 */
export const scenaWybuchu = (n, f, {id, napisy, koniec, rekwizyty = () => ''}) => {
  const {Z, L, os, host} = n, G = GDZIE, b = Z.bum, k = f - b, l = L[id], fr = l.frazy.map((q) => q.od), g = os.usta[f] ?? '-', gx = 540, gy = G.y + 120;
  if (f >= Z.zgasl) {                                                    // cisza po wybuchu
    const m = f - Z.zgasl, mr = [9, 10, 14, 15].includes(m), st = {powieki: mr ? 'zamkniete' : 'gora', zr: 13, patrz: m < 20 ? [0, 4] : [4, 10], brwi: [[0, -8, -6], [0, -4, 6]], sadza: 1, glowa: [0, mi(f, Z.zgasl, Z.zgasl + 8, -20, 6), 0]};
    return kamera(tlo('#0B0714', '#2A1622', '#8A3A24', 540, 1250, .5) + dymZGlowy(f, 540, G.y + 110, mi(f, Z.zgasl, Z.zgasl + 7, .2, 1)) + host(f, st, {...G, id: 'w'}) + iskry(f, 9) + winieta(.7) + `<div style="position:absolute;inset:0;background:#EDE6F2;opacity:${(.75 * Math.exp(-m / 4)).toFixed(3)}"></div>`, {s: 1.1 - mi(f, Z.zgasl, koniec, 0, .1, (x) => x), oy: 1000});
  }
  const cs = [b, ...fr.slice(1), l.do - 1], ost = cs.filter((q) => f >= q).pop(), sila = ost === b ? 95 : 48, [wx, wy, wo] = wstrzas(f, ost, sila, ost === b ? 26 : 12), dr = g === 'a' ? 15 : 8, i = fr.filter((q) => f >= q - 2).length - 1;
  const st = {nastroj: 'ryk', powieki: 'gora', zr: 8, patrz: [(los(f) - .5) * 5, (los(f + 3) - .5) * 5], brwi: [[6, 26, 20], [-6, 56, -22]], glowa: [(los(f + 11) - .5) * dr, (los(f + 17) - .5) * dr, (los(f + 23) - .5) * 5], zar: 1,
    zaGlowa: `<g transform="translate(408 236)">${plomien(f, 430, 430, 1)}</g><g transform="translate(408 200)">${plomien(f + 1, 330, 330, 5)}</g>`};
  let slowa = '';
  if (i >= 0 && napisy[i]) { const [a, d = '', ra = wielkosc(a), rd = wielkosc(d), po = 6] = napisy[i]; slowa = cios(a.replace('♥', serduszko(ra)), f, fr[i] - 2, {y: 1262, r: ra, k: '#fff'}) + (d ? cios(d.replace('♥', serduszko(rd)), f, fr[i] + po, {y: 1388, r: rd, k: ZOL}) : ''); }
  return kamera(pozar(f) + svg(`<g filter="url(#drga)">${grzyb(f, gx, gy, zak(skok(f, b + 1, 5, 7), 0, 1.12))}</g>`) + host(f, st, {...G, id: 'w'}) + rekwizyty(f, fr) + iskry(f) + slowa + eksplozja(k, gx, gy + 60),
  {s: 1.02 + .14 * Math.exp(-(f - ost) / 6) + mi(f, b, Z.zgasl, 0, .07, (x) => x), x: wx, y: wy, o: wo, oy: 1000});
};
