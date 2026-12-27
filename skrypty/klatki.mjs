// npm run klatki 01 [10 95 120 …] – klatki kontrolne i arkusz w out/klatki/<odcinek>/. Bez numerów: 20 klatek z całego filmu i okładka.
import fs from 'node:fs'; import path from 'node:path'; import {renderStill} from '@remotion/renderer';
import {P, ffmpeg, naraz, odcinek} from './wspolne.mjs'; import {przygotuj} from './render.mjs';
const [co, ...nr] = process.argv.slice(2), id = odcinek(co, 'Użycie: npm run klatki 01 10 95 120'), D = path.join(P, 'out', 'klatki', id); fs.rmSync(D, {recursive: true, force: true}); fs.mkdirSync(D, {recursive: true});
const r = await przygotuj(id), film = await r.kompozycja(id), N = film.durationInFrames, K = nr.length ? nr.map(Number) : Array.from({length: 20}, (_, i) => Math.round(i * (N - 1) / 19));
const st = (composition, frame, output) => renderStill({composition, serveUrl: r.serveUrl, output, frame, imageFormat: 'jpeg', jpegQuality: 90, puppeteerInstance: r.puppeteerInstance});
await naraz(K, 5, (f, i) => st(film, f, path.join(D, `f${String(f).padStart(4, '0')}.jpg`)).then(() => fs.copyFileSync(path.join(D, `f${String(f).padStart(4, '0')}.jpg`), path.join(D, `s${String(i).padStart(3, '0')}.jpg`))));
if (!nr.length) await st(await r.kompozycja(id + '-okladka'), 0, path.join(D, 'okladka.jpg'));
await r.koniec(); ffmpeg('-i', path.join(D, 's%03d.jpg'), '-vf', `scale=432:-1,tile=5x${Math.min(2, Math.ceil(K.length / 5))}:padding=8:color=white`, path.join(D, 'arkusz%d.jpg')); for (const p of fs.readdirSync(D)) if (/^s\d/.test(p)) fs.rmSync(path.join(D, p));
console.log(`${K.length} klatek z ${N}: ${path.relative(process.cwd(), D)}`);
