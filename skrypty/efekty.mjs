// npm run efekty – nagrywa brakujące efekty z dzwieki/opisy.mjs. Żeby nagrać efekt od nowa, usuń jego plik mp3.
import fs from 'node:fs'; import path from 'node:path';
import {P, klucz, nagrajEfekt, naraz} from './wspolne.mjs'; import {OPISY} from '../dzwieki/opisy.mjs';
const plik = (n) => path.join(P, 'dzwieki', n + '.mp3'), brak = Object.entries(OPISY).filter(([n]) => !fs.existsSync(plik(n))); console.log(`efektów ${Object.keys(OPISY).length}, do nagrania ${brak.length}`);
if (brak.length) { const kl = klucz(); await naraz(brak, 4, async ([n, [t, s]]) => { try { fs.writeFileSync(plik(n), await nagrajEfekt(kl, t, s)); console.log('  ' + n); } catch (e) { console.error(`  ${n}: ${e.message}`); process.exitCode = 1; } }); }
