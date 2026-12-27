// npm run glos 01 – nagrywa kwestie, których brakuje albo w których zmienił się tekst, a potem układa dźwięk.
// Kwestia bez zmian nie jest wysyłana drugi raz. Nowe nagranie tego samego tekstu: npm run ujecia.
import fs from 'node:fs'; import path from 'node:path';
import {folder, glosKwestii, klucz, kwestie, nagraj, naraz, odcinek, stop, tekst, ulozDzwiek} from './wspolne.mjs';
const id = odcinek(process.argv[2], 'Użycie: npm run glos 01'), G = path.join(folder(id), 'glos'); fs.mkdirSync(G, {recursive: true});
const K = await kwestie(id), aktualne = (k) => {
  const p = path.join(G, k.id); if (!fs.existsSync(p + '.mp3') || !fs.existsSync(p + '.json')) return false;
  const o = JSON.parse(fs.readFileSync(p + '.json', 'utf8')); return o.znaki.join('') === tekst(k) && (!o.glos || o.glos === glosKwestii(k));
};
const nowe = K.filter((k) => !aktualne(k)); console.log(`${id}: kwestii ${K.length}, do nagrania ${nowe.length}`);
if (nowe.length) {
  const kl = klucz(), w = await naraz(nowe, 4, async (k) => {
    try { const {mp3, opis} = await nagraj(kl, k, tekst(k)); fs.writeFileSync(path.join(G, k.id + '.mp3'), mp3); fs.writeFileSync(path.join(G, k.id + '.json'), JSON.stringify(opis)); console.log(`  ${k.id}: ${opis.t1.at(-1).toFixed(1)} s`); return true; }
    catch (e) { console.error(`  ${k.id}: ${e.message}`); return false; }
  });
  if (w.includes(false)) stop('Nie wszystko się nagrało. Uruchom polecenie jeszcze raz, gotowe kwestie zostaną.');
}
ulozDzwiek(id);
