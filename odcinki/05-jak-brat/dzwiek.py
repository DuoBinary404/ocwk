# Dźwięk odcinka 5. Wszystkie czasy w sekundach. Po zmianie: npm run dzwiek 05
TWARZE = ['ONA']                                          # Karolina mówi w kadrze

def zdarzenia(o):
    """Chwile, na które czekają obraz i dźwięk. W sceny.js te same nazwy są w Z, przeliczone na klatki."""
    L, F, sceny = o.L, o.F, o.sceny
    p = L['6']['frazy'][0]; w = p['do'] - p['od']           # „Paznokcie, fryzjer, taksówka”: trzy pozycje w jednej frazie
    return {
        'brat0': F('1a', 1) - .04, 'przelew': L['1b']['od'] - .04,
        'cofka': sceny[2][0], 'karta': F('2', 1) - .12, 'niezal': F('2', 2) - .04, 'biore': F('2', 3) - .1,
        'tatar': L['3a']['od'] + .4, 'stek': F('3a', 1) + .12, 'woda': L['3b']['od'] - .04, 'kran': F('3b', 1) - .04, 'szarl': L['3c']['od'] + .25, 'wynos': F('3c', 1) + .3, 'kol': F('3c', 2) - .04, 'suma': L['3c']['do'] + .08,
        'placi': L['4a']['od'] - .04, 'odprow': F('4a', 1) - .04, 'oczy': F('4a', 2) - .04, 'buziak': F('4a', 3) - .04, 'klep': L['4b']['od'] - .42, 'brat': L['4b']['od'] - .04,
        **o.wybuch('5', sceny[5][0] + .02),               # lont, bum, zgasl
        'rama': F('5', 1) - .05, 'peka': F('5', 3) - .05,
        'pazn': p['od'] - .02, 'fryz': p['od'] + w * .36, 'taxi': p['od'] + w * .66, 'winien': F('6', 1) - .04, 'wynik': F('6', 2) - .04, 'brak': L['6']['do'] + .35,
        'oco': L['7']['od'] - .1,
        **o.pytanie('8'),                                 # komu, a, b, masz, petla
    }

def efekty(o, Z):
    """(plik z dzwieki/, start, głośność dB, koniec albo None, narastanie, wyciszenie)"""
    S = o.sceny
    return [
        ('ping', 0, -7, None, .001, .1), ('serce', .1, -14, Z['przelew'], .01, .02), ('kasa', Z['przelew'], -6, None, .001, .1),
        ('cofka', Z['cofka'], -12, None, .005, .1), ('winda', Z['karta'] - .1, -21, S[3][0], .1, .3), ('swist', Z['karta'], -14, None, .01, .1), ('swist', Z['biore'], -12, None, .01, .1),
        ('kawiarnia', S[3][0], -21, S[3][1], .2, .1), *[('kasa', Z[k], -8, None, .001, .1) for k in ('tatar', 'stek', 'szarl', 'wynos')], ('widelec', Z['kran'], -10, None, .001, .1), ('uderzenie', Z['suma'], -9, None, .001, .2),
        ('swist', Z['placi'], -14, None, .01, .1), ('kasa', Z['placi'] + .1, -12, None, .001, .1), ('akord', Z['oczy'], -10, Z['klep'], .01, .04), ('klepie', Z['klep'], -3, None, .001, .05),
        *o.efekty_wybuchu('5', Z), ('swist', Z['rama'], -8, None, .01, .1), ('szklo', Z['peka'], -5, None, .001, .3),
        *[('kasa', Z[k], -10, None, .001, .1) for k in ('pazn', 'fryz', 'taxi')], ('uderzenie', Z['wynik'], -10, None, .001, .2), ('stuk', Z['brak'], -6, None, .001, .05), ('swierszcz', Z['brak'] + .15, -16, S[6][1], .05, .1),
        *o.efekty_pytania(Z),
    ]
