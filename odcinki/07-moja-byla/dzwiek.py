# Dźwięk odcinka 7. Wszystkie czasy w sekundach. Po zmianie: npm run dzwiek 07
TWARZE = ['ONA', 'ON']                                    # bohaterka prowadzi, Hubert mówi przy stole
TEMPO = {'ONA': (1.2, 1.36)}                              # prowadzi, więc mówi szybciej niż rozmówca

def zdarzenia(o):
    """Chwile, na które czekają obraz i dźwięk. W sceny.js te same nazwy są w Z, przeliczone na klatki."""
    L, F, sceny = o.L, o.F, o.sceny
    return {
        'randka': L['1b']['od'] - .04, 'widelec': L['1b']['do'] + .12,
        'cofka': sceny[2][0], 'karta': F('2', 1) - .12, 'dlon': F('2', 2) - .04, 'rozdzial': F('2', 3) - .04, 'sprawdz': F('2', 5) - .04,
        'duch1': L['3a']['do'] - .25, 'duch2': L['3b']['od'] + .3, 'duch3': L['3c']['od'] + .1, 'mama': L['3c']['od'] + .55, 'leje': L['3c']['do'] - .15,
        'fota': L['4a']['od'] - .04, 'fota2': L['4a']['do'] + .1, 'fota3': L['4a']['do'] + .36, 'krewetki': L['4b']['od'] - .04, 'talerz': L['4b']['do'] - .1, 'nie': L['4c']['od'] - .04, 'zawsze': L['4d']['od'] - .04, 'podbiera': L['4d']['od'] + .25,
        **o.wybuch('5', sceny[5][0] + .02),               # lont, bum, zgasl
        'wieje': F('5', 1) - .05,
        'imie': L['6a']['od'] - .04, 'jak': F('6a', 1) - .04, 'zgadlam': L['6b']['od'] - .04, 'sms': L['6b']['do'] + .45, 'odwraca': sceny[6][1] - .5,
        'oco': L['7']['od'] - .1,
        **o.pytanie('8'),                                 # komu, a, b, masz, petla
    }

def efekty(o, Z):
    """(plik z dzwieki/, start, głośność dB, koniec albo None, narastanie, wyciszenie)"""
    S = o.sceny
    return [
        ('ping', 0, -9, None, .001, .1), ('kawiarnia', .05, -20, S[1][1], .01, .1), ('swist', Z['randka'], -12, None, .01, .1), ('widelec', Z['widelec'], -6, None, .001, .1),
        ('cofka', Z['cofka'], -12, None, .005, .1), ('winda', Z['karta'] - .1, -21, S[3][0], .1, .3), ('swist', Z['karta'], -14, None, .01, .1), ('blask', Z['sprawdz'], -13, None, .001, .1),
        ('kawiarnia', S[3][0], -23, S[4][1], .2, .1), ('duch', Z['duch1'], -8, None, .001, .1), ('duch', Z['duch2'], -10, None, .001, .1), ('duch', Z['duch3'], -10, None, .001, .1), ('duch', Z['mama'], -7, None, .001, .1), ('leje', Z['leje'], -7, None, .01, .1),
        ('pop', Z['fota'], -11, None, .001, .05), ('swist', Z['fota2'], -12, None, .01, .1), ('swist', Z['fota3'], -12, None, .01, .1), ('talerz', Z['talerz'], -3, None, .001, .05), ('duch', Z['podbiera'], -13, None, .001, .1), ('pop', Z['podbiera'] + .3, -10, None, .001, .05),
        *o.efekty_wybuchu('5', Z), ('szklo', Z['bum'] + .1, -7, None, .001, .3), ('duch', Z['wieje'], -9, None, .001, .1),
        ('swierszcz', Z['zgasl'] + .75, -17, Z['imie'], .05, .05), ('swierszcz', o.L['6a']['do'] + .08, -15, Z['zgadlam'], .02, .05), ('telefon', Z['sms'], -9, Z['sms'] + .9, .001, .1), ('ping', Z['sms'] + .05, -8, None, .001, .1), ('zegar', Z['sms'] + .9, -13, Z['odwraca'], .1, .05), ('stuk', Z['odwraca'] + .16, -2, None, .001, .05),
        ('widelec', Z['oco'] - .1, -14, None, .001, .1),
        *o.efekty_pytania(Z),
    ]
