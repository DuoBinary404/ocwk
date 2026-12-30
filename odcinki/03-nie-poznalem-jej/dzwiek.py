# Dźwięk odcinka 3. Wszystkie czasy w sekundach. Po zmianie: npm run dzwiek 03
TWARZE = ['ONA']                                          # Wiola rusza ustami, gdy siedzi przy barze

def zdarzenia(o):
    """Chwile, na które czekają obraz i dźwięk. W sceny.js te same nazwy są w Z, przeliczone na klatki."""
    L, F, sceny = o.L, o.F, o.sceny
    c1 = F('5', 1)
    return {
        'pisze': L['1a']['do'] + .1, 'obok': L['1b']['od'] - .04, 'widelec': L['1b']['do'] + .12,
        'cofka': sceny[2][0], 'karta': F('2', 1) - .12, 'biore': L['2']['do'] - .2, 'jego': L['2']['do'] + .02,
        'sernik': F('3a', 1) - .04, 'jestem': L['3b']['do'] - .4, 'ping1': L['3b']['do'] + .12, 'halo': L['3d']['do'] - .35, 'ping2': L['3d']['do'] + .14, 'cisza': L['3e']['do'] + .05,
        'wychyla': sceny[4][0], 'fryzura': L['4b']['od'] - .04, 'kiedy': L['4c']['od'] - .04, 'kilo': L['4d']['od'] + .25, 'pepek': F('4d', 1) - .04, 'troche': L['4e']['od'] - .04,
        **o.wybuch('5', sceny[5][0] + .02),               # lont, bum, zgasl
        'c1': c1, 'c2': c1 + .38, 'c3': F('5', 2), 'c4': F('5', 3), 'wali': F('5', 4) - .02,
        'auto': L['6a']['od'] - .04, 'foto': L['6a']['od'] + .45, 'kolegi': L['6b']['od'] - .04, 'bus': L['6b']['do'] + .3,
        'oco': L['7']['od'] - .1, 'talerz': F('7', 1) + .1,
        **o.pytanie('8'),                                 # komu, a, b, masz, petla
    }

def efekty(o, Z):
    """(plik z dzwieki/, start, głośność dB, koniec albo None, narastanie, wyciszenie)"""
    S = o.sceny
    return [
        ('serce', 0, -13, Z['obok'], .01, .02), ('pisze', Z['pisze'], -17, None, .01, .05), ('ping', Z['obok'], -6, None, .001, .1), ('widelec', Z['widelec'] + .25, -10, None, .001, .1),
        ('cofka', Z['cofka'], -12, None, .005, .1), ('winda', Z['karta'] - .1, -21, S[3][0], .1, .3), ('swist', Z['karta'], -14, None, .01, .1), ('swist', Z['biore'], -12, None, .01, .1), ('zarowka', Z['jego'], -14, None, .01, .1),
        ('kawiarnia', S[3][0], -19, Z['ping2'], .2, .05), ('widelec', Z['sernik'] + .5, -12, None, .001, .1), ('pop', Z['jestem'], -11, None, .001, .05), ('ping', Z['ping1'], -7, None, .001, .1), ('pop', Z['halo'], -11, None, .001, .05), ('ping', Z['ping2'], -4, None, .001, .1), ('dron', Z['ping2'] + .1, -15, Z['wychyla'] + .1, .1, .1),
        ('uderzenie', Z['wychyla'] + .05, -11, None, .001, .2), ('kawiarnia', Z['fryzura'], -22, S[4][1], .4, .1), ('swist', Z['kiedy'], -13, None, .01, .1), ('stuk', Z['kilo'], -5, None, .001, .05), ('widelec', Z['pepek'] + .2, -12, None, .001, .1),
        *o.efekty_wybuchu('5', Z), ('cegla', Z['c1'], -9, None, .001, .05), ('cegla', Z['c2'], -9, None, .001, .05), ('cegla', Z['c3'], -9, None, .001, .05), ('cegla', Z['c4'], -9, None, .001, .05), ('gruz', Z['wali'], -6, None, .001, .3),
        ('swist', Z['foto'], -12, None, .01, .1), ('swist', Z['kolegi'], -12, None, .01, .1), ('swierszcz', Z['kolegi'] + .35, -17, S[6][1], .05, .1), ('autobus', Z['bus'], -9, S[6][1] + .3, .1, .3),
        ('widelec', Z['talerz'] + .15, -11, None, .001, .1), *o.efekty_pytania(Z),
    ]
