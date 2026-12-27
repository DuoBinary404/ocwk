// npm run dzwiek 01 – układa dźwięk od nowa po zmianie pauz (kwestie.mjs) albo efektów (dzwiek.py). Nic nie nagrywa.
import {odcinek, ulozDzwiek} from './wspolne.mjs';
ulozDzwiek(odcinek(process.argv[2], 'Użycie: npm run dzwiek 01'));
