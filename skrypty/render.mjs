// Paczka Remotion i przeglądarka wspólne dla klatek i filmu.
import fs from 'node:fs'; import path from 'node:path';
import {bundle} from '@remotion/bundler'; import {ensureBrowser, openBrowser, selectComposition} from '@remotion/renderer';
import {P, ulozDzwiek} from './wspolne.mjs';
export const miks = (id) => path.join(P, 'public', 'miks', id + '.m4a');
export const przygotuj = async (id) => {
  if (!fs.existsSync(miks(id))) ulozDzwiek(id);
  await ensureBrowser(); const serveUrl = await bundle({entryPoint: path.join(P, 'src', 'index.ts')}), puppeteerInstance = await openBrowser('chrome');
  return {serveUrl, puppeteerInstance, kompozycja: (nazwa) => selectComposition({serveUrl, id: nazwa, puppeteerInstance}), koniec: () => { fs.rmSync(serveUrl, {recursive: true, force: true}); return puppeteerInstance.close({silent: true}); }};
};
