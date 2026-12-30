// Wspólne dla skryptów: szukanie odcinka po numerze, klucz ElevenLabs, głosy, uruchamianie Pythona i ffmpeg.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import {spawnSync} from 'node:child_process'; import {fileURLToPath, pathToFileURL} from 'node:url';

export const P = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const ODCINKI = path.join(P, 'odcinki');
export const stop = (t) => { console.error('\n' + t + '\n'); process.exit(1); };

/** Głosy ElevenLabs (model eleven_v4). Inny głos rozmówczyni: dopisz go tu i użyj nazwy w polu „glos” kwestii. */
export const GLOSY = {JA: 'fbNqWJ0FaV9a6IT2gr16', ONA: 'ykDBnRZutaXI5uM62p9r', ON: 'mr1ubFaLs5xVrh1EqWtc'};   // Jacek, Nikola, Kamil
export const glosKwestii = (k) => GLOSY[k.glos ?? k.kto] ?? stop(`${k.id}: nie ma głosu „${k.glos ?? k.kto}” w skrypty/wspolne.mjs`);

export const lista = () => fs.readdirSync(ODCINKI).filter((d) => /^\d+-[a-z0-9-]+$/.test(d)).sort();
/** „1”, „01” albo „01-fejczur” → pełna nazwa folderu. */
export const odcinek = (co, uzycie) => {
  const w = lista(), id = w.find((d) => d === co) ?? w.find((d) => /^\d+$/.test(co ?? '') && Number(d.split('-')[0]) === Number(co));
  return id ?? stop(`${uzycie}\nOdcinki: ${w.join(', ') || 'brak, zacznij od: npm run nowy nazwa'}`);
};
export const folder = (id) => path.join(ODCINKI, id);
export const kwestie = async (id) => (await import(pathToFileURL(path.join(folder(id), 'kwestie.mjs')).href + '?' + Date.now())).KWESTIE;
export const tekst = (k) => k.t.replace(/\|/g, '');                       // to idzie do lektora: ze znacznikami emocji, bez podziału na frazy

/** Klucz ze zmiennej ELEVENLABS_API_KEY albo z pliku spoza repo (ELEVENLABS_ENV, domyślnie ~/.guru/elevenlabs.env). */
export const klucz = () => {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY.trim();
  const plik = process.env.ELEVENLABS_ENV || path.join(os.homedir(), '.guru', 'elevenlabs.env');
  return (fs.existsSync(plik) && fs.readFileSync(plik, 'utf8').match(/ELEVENLABS_API_KEY\s*=\s*"?([^"\r\n]+)/)?.[1].trim()) || stop('Brak klucza ElevenLabs. Ustaw zmienną ELEVENLABS_API_KEY albo wskaż plik w ELEVENLABS_ENV.');
};
const API = 'https://api.elevenlabs.io';
const blad = async (r) => { throw new Error(`ElevenLabs ${r.status}: ${(await r.text()).slice(0, 200)}`); };
/** Nagrywa kwestię razem z czasem każdej litery. */
export const nagraj = async (kl, k, text, {seed = 7, stability} = {}) => {
  const r = await fetch(`${API}/v1/text-to-speech/${glosKwestii(k)}/with-timestamps?output_format=mp3_44100_128`, {method: 'POST', headers: {'xi-api-key': kl, 'Content-Type': 'application/json'},
    body: JSON.stringify({text, model_id: 'eleven_v4', language_code: 'pl', seed, ...(stability === undefined ? {} : {voice_settings: {stability}})})});
  if (!r.ok) await blad(r);
  const {audio_base64, alignment: a} = await r.json();
  return {mp3: Buffer.from(audio_base64, 'base64'), opis: {glos: glosKwestii(k), znaki: a.characters, t0: a.character_start_times_seconds, t1: a.character_end_times_seconds}};
};
export const nagrajEfekt = async (kl, text, duration_seconds) => {
  const r = await fetch(`${API}/v1/sound-generation?output_format=mp3_44100_128`, {method: 'POST', headers: {'xi-api-key': kl, 'Content-Type': 'application/json'}, body: JSON.stringify({text, duration_seconds, prompt_influence: .5})});
  if (!r.ok) await blad(r); return Buffer.from(await r.arrayBuffer());
};
export const przepisz = async (kl, plik) => {
  const f = new FormData(); f.append('model_id', 'scribe_v1'); f.append('language_code', 'pl'); f.append('file', new Blob([fs.readFileSync(plik)]), 'a.mp3');
  const r = await fetch(`${API}/v1/speech-to-text`, {method: 'POST', headers: {'xi-api-key': kl}, body: f}); if (!r.ok) await blad(r); return (await r.json()).text;
};
/** Kilka zadań naraz. ElevenLabs przyjmuje najwyżej pięć. Zwraca wyniki w kolejności listy. */
export const naraz = async (rzeczy, ile, zrob) => { const w = [], q = rzeczy.map((r, i) => [r, i]); await Promise.all(Array.from({length: ile}, async () => { while (q.length) { const [r, i] = q.shift(); w[i] = await zrob(r, i); } })); return w; };

export const uruchom = (cmd, args, {cicho = false} = {}) => { const r = spawnSync(cmd, args, {cwd: P, encoding: 'utf8', stdio: cicho ? 'pipe' : ['ignore', 'inherit', 'inherit'], maxBuffer: 1 << 28, env: {...process.env, PYTHONIOENCODING: 'utf-8'}}); if (r.error?.code === 'ENOENT') stop(`Nie ma programu ${cmd}. Zobacz „Czego potrzeba” w README.md.`); return r; };
export const ffmpeg = (...a) => { const r = uruchom('ffmpeg', ['-hide_banner', '-y', ...a], {cicho: true}); if (r.status) stop('ffmpeg: ' + r.stderr.slice(-600)); return r.stderr; };
/** Układa dźwięk odcinka: os.json i public/miks/<id>.m4a. */
export const ulozDzwiek = (id) => {
  const py = ['python', 'python3'].find((c) => spawnSync(c, ['-c', 'import numpy']).status === 0) ?? stop('Potrzebny jest Python 3 z biblioteką numpy: pip install numpy');
  if (uruchom(py, ['skrypty/uloz.py', path.join('odcinki', id)]).status) process.exit(1);
};
