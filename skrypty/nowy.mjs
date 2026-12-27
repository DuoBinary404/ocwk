// npm run nowy "Pies kolegi" – zakłada odcinki/NN-pies-kolegi z działającego szablonu.
import fs from 'node:fs'; import path from 'node:path'; import {ODCINKI, folder, lista, stop, ulozDzwiek} from './wspolne.mjs';
const tytul = process.argv.slice(2).join(' ').trim(), nazwa = tytul.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
if (!nazwa) stop('Użycie: npm run nowy "Tytuł odcinka"');
const nr = String(Math.max(0, ...lista().map((d) => parseInt(d, 10))) + 1).padStart(2, '0'), id = `${nr}-${nazwa}`, D = folder(id);
fs.cpSync(path.join(ODCINKI, '_szablon'), D, {recursive: true, filter: (p) => !p.endsWith('ujecia')});
for (const p of ['STORYBOARD.md', 'OPIS.md']) { const q = path.join(D, p); fs.writeFileSync(q, fs.readFileSync(q, 'utf8').replaceAll('{{NR}}', String(Number(nr))).replaceAll('{{TYTUL}}', tytul)); }
ulozDzwiek(id);
console.log(`\nGotowe: odcinki/${id}. Na razie gra w nim przykład z szablonu.\n  1. Storyboard: odcinki/${id}/STORYBOARD.md\n  2. Tekst: kwestie.mjs, potem npm run glos ${nr}\n  3. Obraz: sceny.js, dźwięki: dzwiek.py, podgląd: npm run studio\n  4. Film: npm run film ${nr}`);
