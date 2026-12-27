// npm run studio – podgląd odcinków w przeglądarce, z dźwiękiem.
import fs from 'node:fs'; import path from 'node:path'; import {P, lista, ulozDzwiek, uruchom} from './wspolne.mjs';
for (const id of lista()) if (!fs.existsSync(path.join(P, 'public', 'miks', id + '.m4a'))) ulozDzwiek(id);
uruchom(process.execPath, [path.join('node_modules', '@remotion', 'cli', 'remotion-cli.js'), 'studio', 'src/index.ts']);
