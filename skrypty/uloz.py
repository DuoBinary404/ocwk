# Układa kwestie odcinka na osi czasu: skraca pauzy, przyspiesza, wkleja jęk w przekleństwo i miksuje efekty.
# Użycie: python skrypty/uloz.py odcinki/01-fejczur   (albo: npm run dzwiek 01)
# Czyta z folderu odcinka: kwestie.mjs, glos/*.mp3 i *.json, dzwiek.py. Zapisuje os.json (czasy w klatkach, kształt ust) i public/miks/<odcinek>.m4a.
# Obraz i dźwięk biorą czasy z tego samego miejsca, więc nie mogą się rozjechać.
import importlib.util, json, pathlib, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
SR, FPS = 44100, 30
P = pathlib.Path(__file__).resolve().parent.parent; OD = (P / sys.argv[1]).resolve(); SUR = OD / 'glos'; SFX = P / 'dzwieki'; MIKS = P / 'public' / 'miks' / f'{OD.name}.m4a'
TEMPO = {'JA': (1.22, 1.38), 'ONA': (1.12, 1.26), 'ON': (1.12, 1.26)}; ZNAKI = 17.5; PAUZA = .13                         # najdłuższa cisza wewnątrz kwestii, w sekundach nagrania
KW = json.loads(subprocess.run(['node', '--input-type=module', '-e', 'import(process.argv[1]).then((m) => process.stdout.write(JSON.stringify(m.KWESTIE)))', (OD / 'kwestie.mjs').as_uri()], capture_output=True, check=True).stdout.decode('utf8'))
TEL = ',highpass=f=350,lowpass=f=3200,acompressor=threshold=-22dB:ratio=4,volume=1.2'                 # styl 'telefon': głosówka
brak = [k['id'] for k in KW if not (SUR / f"{k['id']}.mp3").exists()]
if brak: sys.exit(f"Brak nagrań: {', '.join(brak)}. Uruchom: npm run glos {OD.name}")
for k in KW:
    t = k['t'].replace('|', '')
    if len(re.findall('kurw|chuj', t.lower())) > 1: sys.exit(f"{k['id']}: dwa przekleństwa w jednej kwestii. Podziel ją na dwie, bo jęk wchodzi raz na kwestię.")
    if ''.join(json.loads((SUR / f"{k['id']}.json").read_text('utf8'))['znaki']) != t: sys.exit(f"{k['id']}: nagranie ma inny tekst niż kwestie.mjs. Uruchom: npm run glos {OD.name}")
# dzwiek.py odcinka wczytany od razu: może mieć TWARZE = ['ONA'] (kto oprócz JA rusza ustami w kadrze) i TEMPO = {'ONA': (1.2, 1.36)}
sp = importlib.util.spec_from_file_location('dzwiek', OD / 'dzwiek.py'); sys.dont_write_bytecode = True; dz = importlib.util.module_from_spec(sp); sp.loader.exec_module(dz)
TWARZE = getattr(dz, 'TWARZE', []); TEMPO |= getattr(dz, 'TEMPO', {})
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12))
def ff(we=None, af='anull', wej=None):
    a = ['ffmpeg', '-v', 'error'] + (['-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-'] if wej is not None else ['-i', str(we)]) + ['-af', af, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(a, input=None if wej is None else wej.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32).copy()
def kraw(x, a, b):
    x = x.copy(); n, m = max(1, int(a * SR)), max(1, int(b * SR)); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x

jek0 = ff(SFX / 'jek.mp3')[int(.22 * SR):int(.56 * SR)]; jek0 = kraw(ff(af='atempo=1.3', wej=jek0), .012, .05)

def kwestia(k):
    x = ff(SUR / f"{k['id']}.mp3"); al = json.loads((SUR / f"{k['id']}.json").read_text('utf8'))
    # głośność co 10 ms, próg względem najgłośniejszych miejsc
    h = SR // 100; e = np.array([rms(x[i:i + h]) for i in range(0, len(x) - h, h)]); prog = np.percentile(e, 95) * .05
    glos = e > prog; gi = np.flatnonzero(glos); a, b = max(0, gi[0] - 3), min(len(e), gi[-1] + 5)
    # odcinki do zostawienia: cisze dłuższe niż PAUZA tracą środek
    kaw, i, st = [], a, a
    while i < b:
        if not glos[i]:
            j = i
            while j < b and not glos[j]: j += 1
            if j < b and (j - i) > PAUZA * 100:
                pol = int(PAUZA * 50); kaw.append((st, i + pol)); st = j - pol
            i = j
        else: i += 1
    kaw.append((st, b)); kaw = [(s * h, t * h) for s, t in kaw]; n = int(.006 * SR); czesci, mapa, poz = [], [], 0
    for s, t in kaw:
        czesci.append(kraw(x[s:t], .006, .006)); mapa.append((s / SR, t / SR, poz / SR)); poz += t - s
    y = np.concatenate(czesci); ile = len(re.sub(r'\[[^\]]*\]|\|', '', k['t']).strip()); tm = float(np.clip(ZNAKI / (ile / (len(y) / SR)), *TEMPO[k['kto']])) if ile > 8 else TEMPO[k['kto']][0]; y = ff(af=f"atempo={tm}" + (TEL if k.get('styl') == 'telefon' else ''), wej=y)
    def nowy(t):
        for s, u, p in mapa:
            if t <= u: return (p + max(0, t - s)) / tm
        return (mapa[-1][2] + mapa[-1][1] - mapa[-1][0]) / tm
    zn = al['znaki']; txt = ''.join(zn); t0 = [nowy(t) for t in al['t0']]; t1 = [nowy(t) for t in al['t1']]; jk = None
    if k.get('styl') == 'wrzask': y = np.tanh(y / rms(y[np.abs(y) > .01]) * .75) * .2   # wrzask: przester i więcej mocy
    y *= (.17 if k.get('styl') == 'wrzask' else .12) / rms(y[np.abs(y) > .01])          # poza wrzaskiem każda kwestia tak samo głośna
    klnie = [m.start() for m in re.finditer('kurw|chuj', txt.lower())]
    if klnie:
        w = int(.006 * SR); m = int(.012 * SR); q9 = int(.09 * SR)
        if txt[klnie[0]].lower() == 'k':                               # „ku-jęk-rwa”: najcichsze miejsce tuż przy „r”
            r = klnie[0] + 2; g = int(t0[r] * SR); c = min(range(g - int(.02 * SR), g + int(.012 * SR), w // 2), key=lambda q: rms(y[q:q + w]))
        else:                                            # „chu-jęk-uj”: środek samogłoski, więc słychać oba końce
            r = klnie[0] + 3; g = int((t0[r - 1] + t1[r - 1]) / 2 * SR); c = g
        wz = max(rms(y[max(0, c - q9):c]), rms(y[c:c + q9]))
        jj = jek0 * (1.1 * wz / rms(jek0)); A, B = y[:c].copy(), y[c:].copy(); A[-m:] *= np.linspace(1, 0, m); B[:m] *= np.linspace(0, 1, m)
        z = np.zeros(len(A) + len(jj) + len(B) - 2 * m, np.float32); z[:len(A)] += A; z[len(A) - m:len(A) - m + len(jj)] += jj; z[-len(B):] += B; dod = (len(jj) - 2 * m) / SR; jk = (c / SR, c / SR + len(jj) / SR)
        t0 = [t + (dod if i >= r else 0) for i, t in enumerate(t0)]; t1 = [t + (dod if i >= r else 0) for i, t in enumerate(t1)]; y = z
        print(f"  {k['id']}: cięcie {c / SR:.3f} s (cel {g / SR:.3f} s), jęk {len(jj) / SR:.2f} s")
    # frazy: położenie w tekście bez kresek; początek liczony od pierwszej litery
    fr, p, tag = [], 0, re.compile(r'\[[^\]]*\]')
    for cz in k['t'].split('|'):
        lit = [q for q in range(p, p + len(cz)) if txt[q].isalnum() and not any(m.start() + 0 <= q < m.end() for m in tag.finditer(txt))]; fr.append((tag.sub('', cz).strip(), t0[lit[0]], t1[lit[-1]])); p += len(cz)
    lit = [(txt[q].lower(), t0[q], t1[q]) for q in range(len(txt)) if txt[q].isalpha() and not any(m.start() <= q < m.end() for m in tag.finditer(txt))]
    return y, fr, lit, jk

t, sceny, linie, glosy, litery = 0., {}, [], [], {k: [] for k in ['JA', *TWARZE]}
with ThreadPoolExecutor(6) as w: gotowe = list(w.map(kwestia, KW))
for k, (y, fr, lit, jk) in zip(KW, gotowe):
    sceny.setdefault(k['s'], [t, 0]); od = t + k['przed']; do = od + len(y) / SR
    linie.append({'id': k['id'], 's': k['s'], 'kto': k['kto'], 'od': od, 'do': do, 'frazy': [{'t': a, 'od': od + b, 'do': od + c} for a, b, c in fr], 'jek': jk and [od + jk[0], od + jk[1]]})
    glosy.append((od, y)); litery.get(k['kto'], []).extend((c, od + a, od + b) for c, a, b in lit)
    t = do + k.get('po', 0); sceny[k['s']][1] = t
RAZEM = t; N = int(np.ceil(RAZEM * SR)); mowa = np.zeros(N + SR, np.float32)
for od, y in glosy: i = int(od * SR); mowa[i:i + len(y)] += y
L = {l['id']: l for l in linie}; F = lambda i, n: L[i]['frazy'][n]['od']

# ---------------------------------------------------------------- zdarzenia i efekty odcinka (dzwiek.py)
class Odcinek:
    """Czasy w sekundach. L[id]: od, do, frazy, jek. F(id, n): początek n-tej frazy. sceny[nr]: [początek, koniec]. razem: długość filmu."""
    L, sceny, razem = L, sceny, RAZEM
    F = staticmethod(F)
    def wybuch(self, id, lont=None):
        """Zdarzenia eksplozji. id: kwestia ze stylem 'wrzask' i przerwą „przed” ok. 1,3 s, w której rośnie ciśnienie."""
        if lont is None: lont = KW[[k['id'] for k in KW].index(id) - 1]['id']; lont = L[lont]['do'] + .12
        return {'lont': lont, 'bum': L[id]['od'] - .34, 'zgasl': L[id]['do'] + .06}
    def efekty_wybuchu(self, id, Z):
        return [('lont', Z['lont'], -9, Z['bum'], .1, .004), ('eksplozja', Z['bum'], 1, None, .001, 1.2), ('bum', Z['bum'], -1, None, .001, .2), ('ogien', Z['bum'] + .3, -15, Z['zgasl'], .3, .05),
                *[('bum', F(id, i) - .05, -5, None, .001, .2) for i in range(1, len(L[id]['frazy']))], ('bum', L[id]['do'] - .05, -4, None, .001, .2), ('zgasl', Z['zgasl'], -11, None, .005, .3)]
    def pytanie(self, id):
        """Zdarzenia sceny „Komu tu odwaliło?” (silnik/pytanie.js). Kwestia ma pięć fraz."""
        return {'komu': L[id]['od'] - .03, 'a': F(id, 1) - .03, 'b': F(id, 2) - .03, 'masz': F(id, 3) - .03, 'petla': RAZEM - .45}
    def efekty_pytania(self, Z):
        return [('swist', Z['komu'], -14, None, .01, .1), ('pop', Z['a'], -10, None, .001, .05), ('pop', Z['b'], -10, None, .001, .05), ('serce', Z['masz'], -14, RAZEM, .1, .02)]
o = Odcinek(); Z = dz.zdarzenia(o); E = dz.efekty(o, Z)          # efekt: (plik z dzwieki/, start, głośność dB, koniec albo None, wejście, wyjście)
zle = [k for k in Z if not 0 <= Z[k] <= RAZEM]
if zle: sys.exit(f'zdarzenia poza filmem: {zle}')
brak = sorted({e[0] for e in E if not (SFX / f'{e[0]}.mp3').exists()})
if brak: sys.exit(f"Nie ma efektów: {', '.join(brak)}. Dopisz je w dzwieki/opisy.mjs i uruchom: npm run efekty")
pliki = sorted({e[0] for e in E})
with ThreadPoolExecutor(6) as w: nagr = dict(zip(pliki, w.map(lambda n: ff(SFX / f'{n}.mp3'), pliki)))
sfx = np.zeros(N + SR * 12, np.float32)
for n, od, db, do, we, wy in E:
    x = nagr[n]; g = np.flatnonzero(np.abs(x) > np.max(np.abs(x)) * .03); x = x[max(0, g[0] - 200):]        # bez ciszy na początku pliku
    if do is not None: x = np.tile(x, int(np.ceil((do - od) * SR / len(x))))[:int((do - od) * SR)]
    x = kraw(x / np.max(np.abs(x)), we, min(wy, len(x) / SR / 2)) * 10 ** (db / 20); i = max(0, int(od * SR)); sfx[i:i + len(x)] += x
# pod głosem efekty schodzą o ok. 5 dB
M = int(.12 * SR); c = np.concatenate([[0.], np.cumsum(np.abs(mowa), dtype=np.float64)]); i = np.arange(len(mowa)) + (M - 1) // 2 + 1; ob = (c[np.minimum(i, len(mowa))] - c[np.maximum(i - M, 0)]) / M; ob = np.clip(ob / .05, 0, 1); miks = mowa[:N] + sfx[:N] * (1 - .44 * ob[:N])
# stałe wzmocnienie zamiast loudnorm: automat ściszałby film wokół eksplozji
MIKS.parent.mkdir(parents=True, exist_ok=True)
glosn = lambda x, af: float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', af + 'ebur128', '-f', 'null', '-'], input=x.astype(np.float32).tobytes(), capture_output=True).stderr.decode('utf8', 'ignore'))[-1])
LIM = 'alimiter=limit=0.82:attack=2:release=60:level=false,'; miks = miks / np.max(np.abs(miks)); wz = 0.
for _ in range(4): wz += -15 - glosn(miks, f'volume={wz}dB,' + LIM)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'volume={wz}dB,' + LIM[:-1], '-ar', '48000', '-ac', '2', '-c:a', 'aac', '-b:a', '256k', str(MIKS)], input=miks.astype(np.float32).tobytes(), check=True)
print(f'głośność {glosn(miks, f"volume={wz}dB," + LIM):.1f} LUFS')

# ---------------------------------------------------------------- kształt ust w każdej klatce, osobno dla każdej postaci
KL = int(round(RAZEM * FPS))
OTW = {**dict.fromkeys('aąeęiy', 'a'), **dict.fromkeys('oóu', 'o'), **dict.fromkeys('mbp', '-'), **dict.fromkeys('fw', 'f')}
def ksztalt(lit):
    usta = []
    for f in range(KL):
        c = (f + .5) / FPS; z = next((q for q in lit if q[1] - .02 <= c < q[2] + .02), None); i = int(c * SR); gl = rms(mowa[max(0, i - 700):i + 700])
        s = '-' if z is None or gl < .018 else OTW.get(z[0], 'e'); usta.append('e' if s == 'a' and gl < .06 else s)
    for i in range(1, KL - 1):                                          # bez jednoklatkowych mignięć
        if usta[i] != usta[i - 1] and usta[i] != usta[i + 1] and usta[i] != '-': usta[i] = usta[i - 1] if usta[i - 1] != '-' else usta[i + 1]
    return ''.join(usta)
kl = lambda s: int(round(s * FPS))
os_ = {'fps': FPS, 'klatek': KL, 'sceny': [[kl(a), kl(b)] for a, b in sceny.values()], 'z': {k: kl(v) for k, v in Z.items()}, 'usta': ksztalt(litery['JA']), **({'twarze': {k: ksztalt(litery[k]) for k in TWARZE}} if TWARZE else {}),
       'linie': [{**l, 'od': kl(l['od']), 'do': kl(l['do']), 'jek': l['jek'] and [kl(q) for q in l['jek']], 'frazy': [{'t': q['t'], 'od': kl(q['od']), 'do': kl(q['do'])} for q in l['frazy']]} for l in linie]}
(OD / 'os.json').write_text(json.dumps(os_, ensure_ascii=False, indent=1), 'utf8', newline='\n')
print(f'razem {RAZEM:.1f} s, {KL} klatek'); [print(f'  scena {n}: {a:5.1f}–{b:5.1f} ({b - a:.1f} s)') for n, (a, b) in sceny.items()]
