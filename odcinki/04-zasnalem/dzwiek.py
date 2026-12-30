# Dźwięk odcinka 4. Wszystkie czasy w sekundach. Po zmianie: npm run dzwiek 04
TWARZE = ['ONA', 'ON']                                    # bohaterka prowadzi, Igor rusza ustami na zdjęciu
TEMPO = {'ONA': (1.2, 1.36)}                              # prowadzi, więc mówi szybciej niż rozmówczynie

def zdarzenia(o):
    """Chwile, na które czekają obraz i dźwięk. W sceny.js te same nazwy są w Z, przeliczone na klatki."""
    L, F, sceny = o.L, o.F, o.sceny
    return {
        'data': L['1a']['do'] + .1, 'trzy': L['1b']['od'] - .04,
        'cofka': sceny[2][0], 'karta': F('2', 1) - .12, 'pisal': F('2', 2) - .04, 'dzien': F('2', 3) - .04, 'piatek': F('2', 4) - .04,
        'pt': L['3a']['od'] - .04, 'sob': F('3a', 1) - .04, 'szpital': L['3b']['od'] - .04, 'porwali': F('3b', 1) - .04, 'anie': L['3c']['od'] - .04, 'oglada': F('3c', 1) - .04, 'wszystkie': F('3c', 2) - .04,
        'lampa': sceny[4][0] + .06, 'polubil': F('4a', 1) - .04, 'lat': F('4a', 2) - .04, 'sen': L['4b']['od'] - .04, 'cisza': L['4b']['do'] + .05,
        **o.wybuch('5', sceny[5][0] + .02),               # lont, bum, zgasl
        'mis': F('5', 1) - .12, 'budzik': F('5', 3) - .05,
        'kontra': L['6']['od'] - .04, 'nieodcz': F('6', 1) - .04, 'zerka': L['6']['do'] + .15, 'pisze': L['6']['do'] + .55, 'wyslij': L['6']['do'] + 1.95,
        'oco': L['7']['od'] - .1,
        **o.pytanie('8'),                                 # komu, a, b, masz, petla
    }

def efekty(o, Z):
    """(plik z dzwieki/, start, głośność dB, koniec albo None, narastanie, wyciszenie)"""
    S = o.sceny
    return [
        ('ping', 0, -7, None, .001, .1), ('serce', .1, -13, Z['trzy'], .01, .02), ('swist', Z['data'], -13, None, .01, .1), ('uderzenie', Z['data'] + .3, -13, None, .001, .2),
        ('cofka', Z['cofka'], -12, None, .005, .1), ('winda', Z['karta'] - .1, -21, S[3][0], .1, .3), ('swist', Z['karta'], -14, None, .01, .1), *[('ping', Z['dzien'] + d, -10, None, .001, .1) for d in (0, .5, 1.05)], ('powiad', Z['dzien'] + 1.2, -19, Z['piatek'], .05, .1), ('marker', Z['piatek'] + .25, -11, None, .001, .05),
        ('dron', S[3][0], -15, Z['anie'], .1, .1), ('kartka', Z['pt'], -9, None, .001, .1), ('kartka', Z['sob'], -9, None, .001, .1), ('stuk', Z['szpital'], -6, None, .001, .05), ('stuk', Z['porwali'], -6, None, .001, .05), ('pop', Z['oglada'], -10, None, .001, .05), *[('stuk', Z['wszystkie'] + i * .1, -9, None, .001, .05) for i in range(6)],
        ('pstryk', Z['lampa'], -10, None, .001, .1), ('dron', Z['lampa'] + .2, -17, Z['sen'], .1, .05), ('pop', Z['polubil'], -10, None, .001, .05), ('kartka', Z['lat'], -11, None, .001, .1), ('chrapie', Z['cisza'], -15, S[4][1] + .1, .05, .1),
        *o.efekty_wybuchu('5', Z), ('budzik', Z['budzik'], -7, None, .001, .2),
        ('ping', Z['kontra'], -8, None, .001, .1), ('stuk', Z['nieodcz'], -6, None, .001, .05), ('klika', Z['pisze'], -8, Z['wyslij'], .01, .05), ('swist', Z['wyslij'], -10, None, .01, .1), ('swierszcz', Z['wyslij'] + .15, -17, S[6][1], .05, .1),
        ('chrapie', S[7][0], -15, S[7][1], .05, .2), *o.efekty_pytania(Z),
    ]
