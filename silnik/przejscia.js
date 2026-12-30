// Przejścia między scenami.
import {io, los, zak} from './rysunki';

/** Przewijanie kasety: „Cofnijmy się”. od, koniec: klatki przejścia, cofa: od której klatki filmu się cofa, kadr: (klatka) => html cofanej sceny, napis: html na wierzchu. */
export const kaseta = (f, {od, koniec, cofa, kadr, napis = ''}) => {
  const p = zak((f - od) / (koniec - od), 0, 1), zr = Math.round(Math.max(0, cofa * (1 - io(p)))), j = (los(f) - .5) * 26;
  const pasy = Array.from({length: 5}, (_, i) => { const y = (los(i + Math.floor(f / 2) * 7) * 1920), h = 14 + los(i * 3 + f) * 60; return `<div style="position:absolute;left:0;right:0;top:${y.toFixed(0)}px;height:${h.toFixed(0)}px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.75) 0 ${(6 + los(i + f) * 30).toFixed(0)}px,rgba(255,255,255,.08) 0 ${(40 + los(i * 9 + f) * 90).toFixed(0)}px);opacity:.55"></div>`; }).join('');
  return `<div style="position:absolute;inset:0;filter:saturate(.55) contrast(1.12) brightness(1.1);transform:translateX(${j.toFixed(1)}px) skewX(${(j * .05).toFixed(2)}deg)">${kadr(zr)}</div><div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.28) 0 4px,transparent 4px 9px)"></div>${pasy}`
    + `<div style="position:absolute;left:70px;top:236px;display:flex;align-items:center;gap:22px;font:800 64px Rubik;color:#fff;opacity:${f % 14 < 10 ? 1 : .25}"><svg width="120" height="66" viewBox="0 0 120 66"><path d="M58 4 L4 33 L58 62 Z M114 4 L60 33 L114 62 Z" fill="#fff"/></svg>COFAM</div>` + napis;
};
