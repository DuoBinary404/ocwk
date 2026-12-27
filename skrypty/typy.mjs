// npm run typy – sprawdza src/ w całości, a w scenach i silniku nieznane nazwy i złe importy. Bez tego brak importu wychodzi dopiero na jednej klatce filmu.
import path from 'node:path'; import {uruchom} from './wspolne.mjs';
const r = uruchom(process.execPath, [path.join('node_modules', 'typescript', 'bin', 'tsc'), '--checkJs', '--pretty', 'false'], {cicho: true});
const zle = r.stdout.split(/\r?\n/).filter((l) => /^src|error TS(2304|2305|2307|2552|2614|2724|18004):|^error/.test(l));
console.log(zle.length ? zle.join('\n') : 'Nazwy i typy w porządku'); process.exitCode = zle.length ? 1 : 0;
