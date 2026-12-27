// npm run ujecia 01 6c "[screaming in rage]" "[furious]" – kilka wersji jednej kwestii do wyboru, bez ruszania obecnej.
// Każdy znacznik emocji daje dwa ujęcia: spokojniejsze i bardziej rozchwiane. Bez znaczników: trzy wersje obecnego tekstu.
import fs from 'node:fs'; import path from 'node:path';
import {folder, klucz, kwestie, nagraj, naraz, odcinek, stop, tekst} from './wspolne.mjs';
const [co, ktora, ...znaczniki] = process.argv.slice(2), UZ = 'Użycie: npm run ujecia 01 6c "[screaming in rage]"', id = odcinek(co, UZ), K = await kwestie(id), k = K.find((q) => q.id === ktora) ?? stop(`${UZ}\nKwestie: ${K.map((q) => q.id).join(', ')}`);
const U = path.join(folder(id), 'glos', 'ujecia'), goly = tekst(k).replace(/^(\[[^\]]*\]\s*)+/, ''); fs.mkdirSync(U, {recursive: true});
const wersje = znaczniki.length ? znaczniki.flatMap((z) => [[`${z.trim()} ${goly}`, {seed: 7, stability: 0}], [`${z.trim()} ${goly}`, {seed: 21, stability: .5}]]) : [11, 21, 31].map((seed) => [tekst(k), {seed}]);
const od = fs.readdirSync(U).map((p) => p.match(new RegExp(`^${k.id}-(\\d+)\\.mp3$`))?.[1]).filter(Boolean).reduce((a, b) => Math.max(a, Number(b)), 0) + 1, kl = klucz();
await naraz(wersje, 4, async ([t, u], i) => {
  const p = path.join(U, `${k.id}-${od + i}`);
  try { const {mp3, opis} = await nagraj(kl, k, t, u); fs.writeFileSync(p + '.mp3', mp3); fs.writeFileSync(p + '.json', JSON.stringify(opis)); console.log(`${od + i}: ${opis.t1.at(-1).toFixed(1)} s  ${t.slice(0, 60)}  → ${path.relative(process.cwd(), p)}.mp3`); }
  catch (e) { console.error(`${od + i}: ${e.message}`); process.exitCode = 1; }
});
console.log(`\nPosłuchaj i wybierz: npm run wybierz ${id.split('-')[0]} ${k.id} ${od}`);
