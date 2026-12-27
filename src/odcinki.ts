// Znajduje odcinki po folderach odcinki/NN-nazwa/sceny.js. Nowy folder pojawia się sam, bez dopisywania go tutaj.
export type Odcinek = {klatka: (f: number) => string; okladka: () => string; os: {klatek: number; fps: number}};
type Kontekst = {keys(): string[]; (k: string): Odcinek};

const sceny = (require as unknown as {context(d: string, w: boolean, r: RegExp): Kontekst}).context('../odcinki', true, /^\.\/\d+-[a-z0-9-]+\/sceny\.js$/);
export const ODCINKI: Record<string, Odcinek> = Object.fromEntries(sceny.keys().sort().map((k) => [k.split('/')[1], sceny(k)]));
