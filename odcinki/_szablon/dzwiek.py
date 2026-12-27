# Dźwięk odcinka. Wszystkie czasy w sekundach. Po zmianie: npm run dzwiek NN
#   o.L['1b']['od'], ['do']  początek i koniec kwestii      o.F('2', 1)  początek drugiej frazy kwestii 2
#   o.sceny[2]               [początek, koniec] sceny 2     o.razem      długość filmu

def zdarzenia(o):
    """Chwile, na które czekają obraz i dźwięk. W sceny.js te same nazwy są w Z, przeliczone na klatki."""
    L, F = o.L, o.F
    return {
        'pisze': L['1a']['do'] + .15, 'odp': L['1b']['od'] - .04,
        'karta': F('2', 1) - .12, 'pytam': F('2', 3) - .05,
        'zdjecia': L['3a']['od'] - .04, 'klikaja': F('3a', 1) - .04,
        **o.wybuch('3b'),                                # lont, bum, zgasl
        **o.pytanie('5'),                                # komu, a, b, masz, petla
    }

def efekty(o, Z):
    """(plik z dzwieki/, start, głośność dB, koniec albo None, narastanie, wyciszenie)"""
    return [
        ('serce', 0, -13, Z['odp'], .01, .02), ('pisze', Z['pisze'], -17, None, .01, .05), ('ping', Z['odp'], -7, None, .001, .1),
        ('cofka', o.sceny[2][0], -12, None, .005, .1), ('winda', Z['karta'] - .1, -21, o.sceny[2][1], .1, .4), ('swist', Z['karta'], -14, None, .01, .1), ('pop', Z['pytam'], -12, None, .001, .05),
        ('dron', o.sceny[3][0], -15, Z['lont'] + .3, .2, .3), ('ping', Z['zdjecia'], -10, None, .001, .1), ('ping', Z['klikaja'], -10, None, .001, .1),
        *o.efekty_wybuchu('3b', Z), *o.efekty_pytania(Z),
    ]
