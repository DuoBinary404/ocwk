// npm run wybierz 01 6c 3 – bierze ujęcie 3 do filmu, poprawia znacznik emocji w kwestie.mjs i układa dźwięk od nowa.
import fs from 'node:fs'; import path from 'node:path';
import {folder, kwestie, odcinek, stop, tekst, ulozDzwiek} from './wspolne.mjs';
const [co, ktora, nr] = process.argv.slice(2), UZ = 'Użycie: npm run wybierz 01 6c 3', id = odcinek(co, UZ), k = (await kwestie(id)).find((q) => q.id === ktora) ?? stop(UZ);
const G = path.join(folder(id), 'glos'), u = path.join(G, 'ujecia', `${k.id}-${nr}`); if (!fs.existsSync(u + '.mp3')) stop(`Nie ma ujęcia ${nr} kwestii ${k.id}. ${UZ}`);
const znak = /^(\[[^\]]*\]\s*)*/, nowy = JSON.parse(fs.readFileSync(u + '.json', 'utf8')).znaki.join(''), stary = tekst(k);
if (nowy.replace(znak, '') !== stary.replace(znak, '')) stop('Tekst kwestii zmienił się po nagraniu tego ujęcia. Nagraj ujęcia jeszcze raz.');
if (nowy !== stary) {                                                      // napis i nagranie muszą mieć ten sam znacznik
  const plik = path.join(folder(id), 'kwestie.mjs'), s = fs.readFileSync(plik, 'utf8'), t = nowy.match(znak)[0] + k.t.replace(znak, ''); if (s.split(k.t).length !== 2) stop(`Zmień ręcznie tekst kwestii ${k.id} w kwestie.mjs na: ${t}`);
  fs.writeFileSync(plik, s.replace(k.t, () => t));
}
for (const e of ['.mp3', '.json']) fs.copyFileSync(u + e, path.join(G, k.id + e));
console.log(`${k.id}: ujęcie ${nr}`); ulozDzwiek(id);
