// npm run mowa 01 [id …] – zamienia nagrania z powrotem na tekst i pokazuje różnice: złą wymowę albo znacznik przeczytany na głos.
import path from 'node:path';
import {folder, klucz, kwestie, naraz, odcinek, przepisz, tekst} from './wspolne.mjs';
const [co, ...ktore] = process.argv.slice(2), id = odcinek(co, 'Użycie: npm run mowa 01'), K = (await kwestie(id)).filter((k) => !ktore.length || ktore.includes(k.id)), kl = klucz();
const slowa = (t) => t.toLowerCase().replace(/\[[^\]]*\]|\([^)]*\)/g, ' ').match(/[\p{L}\d]+/gu) ?? [];
await naraz(K, 4, async (k) => {
  try { const jest = await przepisz(kl, path.join(folder(id), 'glos', k.id + '.mp3')), a = slowa(tekst(k)), b = slowa(jest), brak = a.filter((s) => !b.includes(s)), nad = b.filter((s) => !a.includes(s)); console.log(brak.length || nad.length ? `? ${k.id}: ma być „${a.join(' ')}”, słychać „${b.join(' ')}”` : `✓ ${k.id}`); }
  catch (e) { console.error(`${k.id}: ${e.message}`); process.exitCode = 1; }
});
