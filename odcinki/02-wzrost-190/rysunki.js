// Rysunki tylko do tego odcinka: lampa, jego zdjęcie, jej stare zdjęcie, szpilka.
// Skala jest prawdziwa: 1 cm = CM px, lampa ma 176 cm, Norbert 169 cm. Kto zmierzy kadr linijką, dostanie ten sam wynik co ona.
import {INK, KREM, O, los} from '../../silnik/rysunki';
import {bohaterka} from '../../silnik/bohaterka';
import {CM, ON, norbert} from '../../silnik/norbert';
export {CM, ON, norbert};

export const LAMPA = 176;
export const ZDJ = {podloga: 748, lampaX: 118, onX: 304};          // gdzie co stoi na zdjęciu 500 × 810

/** Lampa stojąca z kloszem do góry. Podstawa w punkcie (0, 0), wysokość h px. */
export const lampa = (h, {swieci = 1, duch = false, gr = 1} = {}) => {
  const k = h / (LAMPA * CM), w = (n) => O(n * gr);
  return `<g${duch ? ' opacity=".62"' : ''}>${swieci && !duch ? `<ellipse cx="0" cy="${-h - 20 * k}" rx="${170 * k}" ry="${150 * k}" fill="#FFE15A" opacity=".22"/><ellipse cx="0" cy="${-h - 8 * k}" rx="${100 * k}" ry="${82 * k}" fill="#FFF3A8" opacity=".4"/>` : ''}
  <path d="M${-46 * k} 0 C ${-46 * k} ${-20 * k} ${46 * k} ${-20 * k} ${46 * k} 0 Z" fill="#B9B6D0" ${w(8)}/><path d="M0 ${-12 * k} V ${-h + 50 * k}" stroke="${INK}" stroke-width="${17 * k * Math.min(1.15, gr)}"/><path d="M0 ${-14 * k} V ${-h + 50 * k}" stroke="#D9D6EC" stroke-width="${7 * k}"/>
  <path d="M${-50 * k} ${-h} C ${-46 * k} ${-h + 40 * k} ${-24 * k} ${-h + 58 * k} 0 ${-h + 58 * k} C ${24 * k} ${-h + 58 * k} ${46 * k} ${-h + 40 * k} ${50 * k} ${-h} Z" fill="${swieci ? '#FFE9A0' : '#EDEAF7'}" ${w(8)}/></g>`;
};

/** Pokój ze zdjęcia, bez Norberta i lampy. */
const pokoj = `<rect width="500" height="810" fill="#A9B7E3"/><path d="M0 0 H500 V120 H0 Z" fill="#8E9DD0" opacity=".4"/><rect x="-10" y="700" width="520" height="130" fill="#B98456" ${O(8)}/><path d="M-10 760 H510 M90 700 L60 810 M250 700 V810 M410 700 L440 810" stroke="#8E6240" stroke-width="5"/>
  <g transform="rotate(3 418 250)"><rect x="372" y="176" width="100" height="140" fill="#FFF1C9" ${O(7)}/><circle cx="422" cy="230" r="26" fill="#FF8A3D" ${O(5)}/><path d="M396 230 H448 M422 204 V256 M404 212 C 414 222 414 240 404 250 M440 212 C 430 222 430 240 440 250" ${O(3)}/><rect x="388" y="276" width="68" height="16" rx="4" fill="${INK}"/></g>
  <g transform="translate(430 706)"><rect x="-26" y="-10" width="52" height="12" rx="4" fill="#B9B6D0" ${O(5)}/><rect x="-40" y="-24" width="16" height="40" rx="5" fill="#4A4570" ${O(6)}/><rect x="24" y="-24" width="16" height="40" rx="5" fill="#4A4570" ${O(6)}/></g>`;
/** Zdjęcie profilowe Norberta, 500 × 810. */
export const zdjecieNorberta = (st = {}) => `<g>${pokoj}<ellipse cx="${ZDJ.onX}" cy="${ZDJ.podloga + 4}" rx="120" ry="12" fill="${INK}" opacity=".3"/><g transform="translate(${ZDJ.lampaX} ${ZDJ.podloga})">${lampa(LAMPA * CM)}</g><g transform="translate(${ZDJ.onX} ${ZDJ.podloga})">${norbert(st)}</g></g>`;

/** Jej zdjęcie sprzed dziesięciu lat: filtr z psem i kalendarz na ścianie, 500 × 560. */
export const jejZdjecie = `<g><rect width="500" height="560" fill="#F2B6C6"/><path d="${Array.from({length: 7}, (_, i) => `M${i * 84} 0 V560`).join(' ')}" stroke="#E79DB2" stroke-width="16"/>
  <g transform="translate(20 6) scale(.52)">${bohaterka({nastroj: 'usmiech', powieki: 'gora', patrz: [6, -4], zr: 21, brwi: [[0, -14, 0], [0, -14, 0]], piesek: true, glowa: [0, 0, -5]}, 'k')}</g>
  <g transform="rotate(4 400 150)"><rect x="326" y="50" width="150" height="196" fill="#fff" ${O(8)}/><rect x="326" y="50" width="150" height="66" fill="#FD267A" ${O(8)}/><path d="M362 40 V62 M440 40 V62" ${O(9)}/><text x="401" y="101" text-anchor="middle" font-family="Titan One" font-size="50" fill="#fff">2016</text>${Array.from({length: 20}, (_, i) => `<rect x="${338 + (i % 5) * 26}" y="${130 + Math.floor(i / 5) * 27}" width="18" height="18" rx="3" fill="${i === 12 ? '#FD267A' : '#D9D6EC'}"/>`).join('')}</g></g>`;

/** Czerwona szpilka, ok. 260 × 220, środek w (0, 0). */
export const szpilka = `<g><path d="M-118 -92 C -96 -40 -52 -6 -6 22 C 40 50 96 56 128 60 C 142 66 142 82 124 84 L 20 84 C -30 80 -62 40 -84 14 L -92 92 L -108 92 L -116 -10 C -130 -34 -134 -70 -118 -92 Z" fill="#E3163F" ${O(11)}/><path d="M-104 -66 C -84 -20 -40 14 6 40" fill="none" stroke="#FF8FA3" stroke-width="10" stroke-linecap="round"/></g>`;
export const gwiazdki = (f, x, y, r) => Array.from({length: 7}, (_, i) => { const a = i / 7 * Math.PI * 2 + f * .03, q = r * (.85 + .25 * los(i)), s = 12 + 10 * Math.abs(Math.sin(f * .2 + i * 1.7)); return `<path transform="translate(${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q * .8).toFixed(1)}) scale(${(s / 20).toFixed(2)})" d="M0 -24 C 3 -6 6 -3 24 0 C 6 3 3 6 0 24 C -3 6 -6 3 -24 0 C -6 -3 -3 -6 0 -24 Z" fill="#FFE15A" ${O(6)}/>`; }).join('');
/** Metka z nazwą lampy: nazwa zmyślona, bez logo. */
export const metka = (x, y, s, t, d) => s <= 0 ? '' : `<div style="position:absolute;filter:url(#drgal);left:${x}px;top:${y}px;padding:12px 24px 14px;background:${KREM};border:9px solid ${INK};border-radius:12px;font:800 50px/1.05 Rubik;color:${INK};transform:rotate(-4deg) scale(${s.toFixed(3)});transform-origin:100% 50%;box-shadow:8px 10px 0 rgba(10,3,20,.45)">${t}<div style="font:700 40px/1.1 Rubik;color:#C81E5A">${d}</div></div>`;
