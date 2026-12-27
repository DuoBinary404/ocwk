// npm run film 01 – układa dźwięk, renderuje film i okładkę do folderu odcinka i sprawdza wynik.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import {renderMedia, renderStill} from '@remotion/renderer';
import {P, ffmpeg, folder, odcinek, ulozDzwiek, uruchom} from './wspolne.mjs'; import {miks, przygotuj} from './render.mjs';
const id = odcinek(process.argv[2], 'Użycie: npm run film 01'), D = folder(id), nazwa = id.replace(/^\d+-/, ''), cel = path.join(D, nazwa + '.mp4'), obraz = path.join(P, 'out', id + '-obraz.mp4'); fs.mkdirSync(path.join(P, 'out'), {recursive: true});
ulozDzwiek(id); const r = await przygotuj(id), film = await r.kompozycja(id); let pr = -10;
await renderMedia({composition: film, serveUrl: r.serveUrl, outputLocation: obraz, codec: 'h264', crf: 18, pixelFormat: 'yuv420p', colorSpace: 'bt709', imageFormat: 'jpeg', jpegQuality: 95, muted: true, overwrite: true, concurrency: Math.max(1, Math.min(10, os.cpus().length - 4)), puppeteerInstance: r.puppeteerInstance,
  onProgress: ({progress}) => { const p = Math.floor(progress * 10) * 10; if (p > pr) { pr = p; process.stdout.write(`${p}% `); } }});
await renderStill({composition: await r.kompozycja(id + '-okladka'), serveUrl: r.serveUrl, output: path.join(D, 'okladka.png'), puppeteerInstance: r.puppeteerInstance}); await r.koniec();
ffmpeg('-i', obraz, '-i', miks(id), '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', cel); fs.rmSync(obraz);   // miks bez ponownego kodowania: Remotion dodaje do dźwięku 43 ms opóźnienia

const [v, a] = ['v:0', 'a:0'].map((s) => JSON.parse(uruchom('ffprobe', ['-v', 'error', '-select_streams', s, '-show_entries', 'stream=width,height,pix_fmt,color_space,start_time,duration,nb_frames', '-of', 'json', cel], {cicho: true}).stdout).streams[0]);
const g = ffmpeg('-i', cel, '-af', 'ebur128=peak=sample', '-f', 'null', '-'), lufs = Number(g.match(/I:\s+(-?[\d.]+) LUFS/g).at(-1).match(/-?[\d.]+/)[0]), szczyt = Number(g.match(/Peak:\s+(-?[\d.]+) dBFS/)[1]);
const spr = [['wymiary 1080 × 1920', v.width === 1080 && v.height === 1920], ['kolory yuv420p, bt709', v.pix_fmt === 'yuv420p' && v.color_space === 'bt709'], [`klatek ${v.nb_frames}`, Number(v.nb_frames) === film.durationInFrames], [`głośność ${lufs} LUFS`, Math.abs(lufs + 15) < .6], [`szczyt ${szczyt} dBFS`, szczyt < -1], [`obraz ${Number(v.duration).toFixed(2)} s, dźwięk ${Number(a.duration).toFixed(2)} s`, Math.abs(v.duration - a.duration) < .1 && Math.abs(v.start_time - a.start_time) < .03]];
console.log(`\n${path.relative(process.cwd(), cel)}  ${(fs.statSync(cel).size / 1e6).toFixed(0)} MB, ${Number(v.duration).toFixed(1)} s`); for (const [t, ok] of spr) console.log(`  ${ok ? '✓' : 'BŁĄD'} ${t}`); if (spr.some(([, ok]) => !ok)) process.exitCode = 1;
