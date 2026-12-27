// Stałe zakończenie odcinka: „Komu tu odwaliło?”, dwie karty A i B, zaproszenie do komentarzy i przejście w pierwszą klatkę (pętla).
import {INK, KREM, O, ROZ, io, kamera, mi, napis, skok, svg, tlo} from './rysunki';
import {prowadzacy} from './postac';

/** Prowadzący na karcie: patrzy na drugą kartę, potem na widza. */
export const kartaProwadzacego = (n, f) => {
  const m = f >= n.Z.masz, st = {glos: n.os.usta[f] ?? '-', powieki: n.mruga(f) ? 'zamkniete' : 'pol', patrz: m ? [2, 10] : [-22, 8], brwi: m ? [[0, 0, 0], [0, -18, 6]] : [[0, 6, 0], [0, 8, 0]], glowa: [0, Math.sin(f * .4) * 3, Math.sin(f * .17) * 1.5]};
  return `<g filter="url(#drga)" transform="translate(500 590) scale(.71)">${prowadzacy(st, 'n')}</g>`;
};

/**
 * Cała scena. Kwestia id ma pięć fraz: „Komu tu odwaliło:| jej| czy mnie?| Masz lepszą?| Dawaj w komentarzu.”
 * Czasy Z.komu, Z.a, Z.b, Z.masz i Z.petla liczy o.pytanie('id') w dzwiek.py.
 * a, b: {tlo: kolor karty, rysunek: SVG w układzie kadru (karta A: x 60–520, karta B: x 560–1020, y 520–1220), napis}. poczatek: html pierwszej klatki filmu.
 */
export const scenaPytania = (n, f, {id, a, b, poczatek}) => {
  const {Z, F, L, os} = n, od = n.S.find(([, k]) => L[id].od < k)[0], l = mi(f, od - 5, od + 7, 0, 1), m = f >= Z.masz, kt = f >= Z.a && f < Z.b ? 'A' : f >= Z.b && !m ? 'B' : '';
  const karta = (kto, x, {tlo: kolor, rysunek, napis: podpis}, start, dx) => {
    const s = f >= start ? 1 + .09 * Math.exp(-(f - start) / 6) : 1;
    return `<div style="position:absolute;inset:0;transform:translateX(${dx.toFixed(0)}px) scale(${s.toFixed(3)});transform-origin:${x + 230}px 870px;filter:${kt && kt !== kto ? 'brightness(.6)' : 'none'}">`
      + svg(`<g filter="url(#drga)"><rect x="${x + 14}" y="538" width="460" height="700" rx="50" fill="#0A0314" opacity=".45"/><rect x="${x}" y="520" width="460" height="700" rx="50" fill="${kolor}" ${O(14)}/></g><clipPath id="c${kto}"><rect x="${x + 7}" y="527" width="446" height="686" rx="44"/></clipPath><g clip-path="url(#c${kto})">${rysunek}</g>`)
      + `<div style="position:absolute;left:${x}px;width:460px;top:1140px;text-align:center;font:400 96px 'Titan One';color:#fff;-webkit-text-stroke:21px ${INK};paint-order:stroke fill;transform:scale(${f >= start ? skok(f, start).toFixed(3) : 0})">${kto}: ${podpis}</div></div>`;
  };
  const wpada = (start) => (f >= start ? .6 + .4 * skok(f, start) : 0);
  const kadr = kamera(tlo('#1C1140', '#4A1B5C', '#FF4F78', 540, 960) + karta('A', 60, a, Z.a, -620 * (1 - l)) + karta('B', 560, b, Z.b, 620 * (1 - l))
    + napis('Komu tu', {y: 210, r: 132, k: KREM, o: -2, s: wpada(Z.komu)}) + napis('odwaliło?', {y: 346, r: 132, k: ROZ, o: -2, s: wpada(Z.komu + 9)})
    + napis('Masz lepszą?', {y: 1320, r: 100, s: wpada(Z.masz)}) + napis('Dawaj w&nbsp;komentarzu', {y: 1432, r: 78, k: KREM, s: wpada(F(id, 4) - 2)}), {s: 1 + mi(f, od, os.klatek, 0, .03, (x) => x)});
  const p = mi(f, Z.petla, os.klatek - 2, 0, 1, io);
  return p <= 0 ? kadr : kadr + `<div style="position:absolute;inset:0;opacity:${p.toFixed(3)}">${poczatek}</div>`;
};
