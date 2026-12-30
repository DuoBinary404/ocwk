# Dźwięk odcinka 8. Wszystkie czasy w sekundach. Po zmianie: npm run dzwiek 08
TWARZE = ['ONA']                                          # Magda mówi w kadrze

def zdarzenia(o):
    """Chwile, na które czekają obraz i dźwięk. W sceny.js te same nazwy są w Z, przeliczone na klatki."""
    L, F, sceny = o.L, o.F, o.sceny
    return {
        'napis': L['1b']['od'] - .04, 'cisza': L['1b']['do'] + .06,
        'cofka': sceny[2][0], 'karta': F('2', 1) - .12, 'bez': F('2', 2) - .04, 'wprost': F('2', 3) - .04, 'wreszcie': F('2', 5) - .1,
        'nic1': L['3a']['od'] - .06, 'nic2': L['3b']['od'] - .06, 'nic3': L['3c']['od'] - .06, 'nic4': L['3d']['od'] - .06, 'lista': L['3e']['od'] - .1, 'ptaszek': F('3e', 1) - .04,
        'prezent': L['4a']['od'] - .04, 'otwiera': L['4a']['do'] + .12, 'sweter': L['4b']['od'] - .06, 'twarz': F('4b', 1) - .04, 'usmiech': L['4b']['do'] + .16, 'nicsie': L['4c']['od'] - .04, 'nic5': L['4c']['do'] + .1,
        **o.wybuch('5', sceny[5][0] + .02),               # lont, bum, zgasl
        'plyty': L['5']['od'] + .1, 'peka': F('5', 2) + .3,
        'dobra': L['6a']['od'] - .04, 'mam': F('6a', 1) + .1, 'plyn': F('6a', 2) - .04, 'zimowy': F('6a', 3) - .04, 'auto': L['6b']['od'] - .04,
        'oco': L['7']['od'] - .1,
        **o.pytanie('8'),                                 # komu, a, b, masz, petla
    }

def efekty(o, Z):
    """(plik z dzwieki/, start, głośność dB, koniec albo None, narastanie, wyciszenie)"""
    S = o.sceny
    return [
        ('ping', 0, -9, None, .001, .1), ('akord', .05, -12, Z['napis'], .01, .03), ('swierszcz', Z['cisza'], -16, S[1][1], .02, .05),
        ('cofka', Z['cofka'], -12, None, .005, .1), ('winda', Z['karta'] - .1, -21, S[3][0], .1, .3), ('swist', Z['karta'], -14, None, .01, .1), ('swist', Z['wreszcie'], -12, None, .01, .1), ('pop', Z['wreszcie'] + .1, -11, None, .001, .05),
        *[('ping', Z[k], -7, None, .001, .1) for k in ('nic1', 'nic2', 'nic3', 'nic4')], *[('kartka', Z[k] - .12, -9, None, .001, .1) for k in ('nic2', 'nic3', 'nic4')], *[('stuk', Z[k] + .12, -7, None, .001, .05) for k in ('nic1', 'nic2', 'nic3', 'nic4')], ('swist', Z['lista'], -13, None, .01, .1), ('marker', Z['ptaszek'], -7, None, .001, .05),
        ('akord', Z['prezent'], -12, Z['otwiera'], .01, .04), ('papier', Z['otwiera'], -5, None, .001, .1), ('uderzenie', Z['twarz'], -8, None, .001, .2), ('zegar', Z['usmiech'], -10, S[4][1], .05, .05), ('stuk', Z['nic5'], -3, None, .001, .05),
        *o.efekty_wybuchu('5', Z), ('balony', Z['bum'] + .5, -5, None, .001, .1), *[('cegla', Z['plyty'] + .16 * i, -6, None, .001, .05) for i in range(4)], ('gruz', Z['peka'], -5, None, .001, .3),
        ('swierszcz', Z['zgasl'] + .75, -17, Z['dobra'], .05, .05), ('chlupie', Z['mam'], -4, None, .001, .1), ('stuk', Z['zimowy'], -8, None, .001, .05), ('swierszcz', o.L['6a']['do'] + .06, -15, Z['auto'], .02, .05), ('swierszcz', o.L['6b']['do'] + .1, -15, S[6][1], .02, .05),
        ('chlupie', Z['oco'] - .15, -12, None, .001, .1),
        *o.efekty_pytania(Z),
    ]
