// Narzędzia sceny związane z osią czasu odcinka: prowadzący, który mówi i mruga, napisy z bieżącą frazą, dostęp do czasów.
import {prowadzacy} from './postac';
import {serduszko} from './wybuch';
import {ROZ, ku, los, nb, napis, skok, svg, zak} from './rysunki';

/** os: zawartość os.json odcinka. kto i postac: kto prowadzi (domyślnie JA i prowadzacy; dla ONA dodaj TWARZE = ['ONA'] w dzwiek.py). stale: (f) => cechy postaci w każdej scenie, np. okulary. zamiany: co w napisie wygląda inaczej niż w nagraniu, np. {'dwadzieścia siedem': '27'}. „kurwa” zmienia się na „qrwa”, a „chuj” na „ch♥j” zawsze. */
export const narzedzia = (os, {zamiany = {}, kto = 'JA', postac = prowadzacy, stale = () => ({})} = {}) => {
  const {z: Z, sceny: S, linie} = os;                                    // Z: zdarzenia, S: [[początek, koniec], …] kolejnych scen
  const L = Object.fromEntries(linie.map((l) => [l.id, l]));             // L['4b'].od, .do, .frazy, .jek
  const F = (id, n) => L[id].frazy[n].od;                                // początek n-tej frazy
  const JA = linie.filter((l) => l.kto === kto), usta = kto === 'JA' ? os.usta : os.twarze[kto];

  /** Prowadzący. st: mina (silnik/postac.js), drugi argument: położenie i skala. */
  const mruga = (f) => { const p = 92, n = Math.floor(f / p), k = f - n * p - Math.floor(los(n) * 60); return k >= 0 && k < 3; };
  const host = (f, st = {}, {x = -118, y = 968, s = .9, o = 0, id = 'h'} = {}) => {
    const l = JA.find((q) => f >= q.od && f <= q.do), glos = usta[f] ?? '-', mowi = Boolean(l), jek = l?.jek && f >= l.jek[0] - 1 && f <= l.jek[1] + 1;
    const ruch = mowi ? [Math.sin(f * .19) * 3, Math.sin(f * .5) * 5 - (glos === 'a' ? 5 : 0), Math.sin(f * .16) * 1.7] : [0, Math.sin(f * .07) * 2, Math.sin(f * .045) * .8];
    const g = st.glowa ?? [0, 0, 0], pow = st.powieki ?? 'pol';
    const stan = {...stale(f), ...st, glos, powieki: mruga(f) && pow !== 'zamkniete' ? 'zamkniete' : pow, glowa: ruch.map((r, i) => r + g[i]), oddech: Math.sin(f * .062), cenz: jek ? 1 : 0};
    return svg(`<g filter="url(#drga)" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${o} ${410 * s} ${1080 * s}) scale(${s.toFixed(4)})">${postac(stan, id)}</g>`);
  };
  const widac = (t) => Object.entries(zamiany).reduce((q, [a, b]) => q.replace(a, b), t);
  const tekst = (t, r = 82) => nb(widac(t).replace(/[.,:]$/, '')).replace(/kurw(\p{L}*)/giu, `<span style="color:${ROZ}">qrw$1</span>`).replace(/(c)(h)uj/giu, `$1$2${serduszko(r)}j`);

  /** Napis z bieżącą frazą prowadzącego. pomin: frazy, które widać już jako dymek albo tytuł, np. '2.1'. */
  const podpisy = (f, {dol = 1545, r = 82, pomin = [], lewy, prawy, k} = {}) => {
    for (const l of JA) for (let i = 0; i < l.frazy.length; i++) {
      const wys = Math.min(r, 975 / (widac(l.frazy[i].t).length * .575)), od = l.frazy[i].od - 2, do_ = l.frazy[i + 1] ? l.frazy[i + 1].od - 2 : l.do + 7;
      if (f >= od && f < do_) return pomin.includes(`${l.id}.${i}`) || pomin.includes(l.id) ? '' : napis(tekst(l.frazy[i].t, wys), {dol, r: wys, lewy, prawy, k, s: .72 + .28 * skok(f, od, 12, 20), o: [-1.6, 1.2, -.8, 1.6][i % 4]});
    }
    return '';
  };

  /** Lekkie najście kamery na początku sceny. */
  const wejscie = (f, od, sila = .07, dl = 9) => 1 + sila * (1 - ku(zak((f - od) / dl, 0, 1)));
  /** Wybiera scenę dla klatki f. sceny: funkcje w kolejności scen. */
  const film = (sceny) => (f) => { const i = S.findIndex(([, b]) => f < b); return sceny[i < 0 ? sceny.length - 1 : i](f); };
  return {os, Z, S, L, F, JA, usta, mruga, host, tekst, podpisy, wejscie, film};
};
