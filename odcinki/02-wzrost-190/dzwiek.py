# Dźwięk odcinka 2. Wszystkie czasy w sekundach. Po zmianie: npm run dzwiek 02
TWARZE = ['ONA']                                          # w tym odcinku usta rusza też bohaterka
TEMPO = {'ONA': (1.2, 1.36)}                              # prowadzi, więc mówi szybciej niż rozmówczynie

def zdarzenia(o):
    """Chwile, na które czekają obraz i dźwięk. W sceny.js te same nazwy są w Z, przeliczone na klatki."""
    L, F, sceny = o.L, o.F, o.sceny
    return {
        'pisze': L['1a']['do'] + .12, 'czym': L['1b']['od'] - .04,
        'cofka': sceny[2][0], 'karta': F('2', 1) - .12, 'wzrost': F('2', 2) - .04, 'szpilki': F('2', 3) + .25, 'biore': L['2']['do'] - .35,
        'niski': F('3a', 1) - .04, 'mam': L['3b']['od'] - .1, 'swieci': F('3b', 1) + .1, 'okulary': L['3b']['do'] + .08, 'odblask': L['3b']['do'] + .42,
        'metka': F('4a', 1) - .04, 'kreska': F('4a', 2) - .02, 'klosz': F('4a', 3) - .02, 'persp': L['4b']['od'] - .04, 'odjeta': L['4c']['od'] - .04, 'licz': L['4c']['do'] + .05, 'wynik': L['4d']['od'] - .04, 'wlosy': F('4d', 1) - .04,
        'zaokr': L['5a']['od'] - .04,
        **o.wybuch('5b', L['5a']['do'] + .2),             # lont, bum, zgasl
        'palce': F('5b', 1) - .1, 'cmok': F('5b', 3) - .05,
        'kontra': L['6']['od'] - .04, 'kalendarz': F('6', 2) - .04, 'cisza': L['6']['do'] + .1,
        'oco': L['7']['od'] - .1,
        **o.pytanie('8'),                                 # komu, a, b, masz, petla
    }

def efekty(o, Z):
    """(plik z dzwieki/, start, głośność dB, koniec albo None, narastanie, wyciszenie)"""
    return [
        ('serce', 0, -13, Z['czym'], .01, .02), ('pisze', Z['pisze'], -17, None, .01, .05), ('ping', Z['czym'], -7, None, .001, .1),
        ('cofka', Z['cofka'], -12, None, .005, .1), ('winda', Z['karta'] - .1, -21, Z['niski'], .1, .3), ('swist', Z['karta'], -14, None, .01, .1), ('stuk', Z['wzrost'], -8, None, .001, .05), ('pop', Z['szpilki'], -9, None, .001, .05), ('swist', Z['biore'], -12, None, .01, .1),
        ('dron', Z['niski'], -14, Z['kreska'], .05, .3), ('zarowka', Z['swieci'], -9, None, .001, .1), ('swist', Z['okulary'], -12, None, .01, .1), ('stuk', Z['okulary'] + .16, -7, None, .001, .05), ('blask', Z['odblask'], -10, None, .001, .1),
        ('liczy', o.sceny[4][0], -17, Z['wynik'], .1, .1), ('pop', Z['metka'], -11, None, .001, .05), ('kreda', Z['kreska'], -12, None, .001, .05), ('kreda', Z['klosz'], -12, None, .001, .05),
        ('ping', Z['persp'], -10, None, .001, .1), ('kreda', Z['odjeta'], -11, None, .001, .05), ('spada', Z['licz'], -12, Z['wynik'] + .05, .01, .03), ('uderzenie', Z['wynik'], -9, None, .001, .2), ('stuk', Z['wlosy'], -6, None, .001, .05),
        ('ping', Z['zaokr'], -9, None, .001, .1), *o.efekty_wybuchu('5b', Z), ('cmok', Z['cmok'] + .15, -6, None, .001, .05), ('cmok', Z['cmok'] + .6, -6, None, .001, .05),
        ('ping', Z['kontra'], -8, None, .001, .1), ('stuk', Z['kalendarz'], -7, None, .001, .05), ('swierszcz', Z['cisza'], -16, o.sceny[6][1], .05, .1),
        *o.efekty_pytania(Z),
    ]
