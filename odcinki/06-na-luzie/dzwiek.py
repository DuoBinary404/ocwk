# Dźwięk odcinka 6. Wszystkie czasy w sekundach. Po zmianie: npm run dzwiek 06
TWARZE = ['ONA', 'ON']                                    # bohaterka prowadzi, Damian mówi przy stole
TEMPO = {'ONA': (1.2, 1.36)}                              # prowadzi, więc mówi szybciej niż rozmówczynie

def zdarzenia(o):
    """Chwile, na które czekają obraz i dźwięk. W sceny.js te same nazwy są w Z, przeliczone na klatki."""
    L, F, sceny = o.L, o.F, o.sceny
    return {
        'rosol': L['1b']['od'] - .04, 'lyzka': L['1b']['do'] + .12,
        'cofka': sceny[2][0], 'karta': F('2', 1) - .12, 'luz': F('2', 2) - .04, 'super': F('2', 3) - .04, 'jatez': F('2', 4) - .04, 'drga': L['2']['do'] + .05,
        'f1': L['3a']['od'] - .04, 'f2': F('3a', 1) - .04, 'f3': F('3a', 2) - .04, 'kim': F('3a', 3) - .04, 'poco': L['3b']['od'] - .04,
        'mamo': L['4']['od'] - .04, 'kolez': F('4', 1) - .04, 'stop': L['4']['do'] + .08, 'babcia': L['4']['do'] + .55, 'kalendarz': L['4']['do'] + 1.15,
        **o.wybuch('5', sceny[5][0] + .02),               # lont, bum, zgasl
        'dzwoni': sceny[6][0] + .06, 'sala': F('6a', 1) - .04, 'luzie': L['6b']['od'] - .04, 'osob': F('6b', 1) - .04, 'wpis': L['6b']['do'] + .3,
        'oco': L['7']['od'] - .1,
        **o.pytanie('8'),                                 # komu, a, b, masz, petla
    }

def efekty(o, Z):
    """(plik z dzwieki/, start, głośność dB, koniec albo None, narastanie, wyciszenie)"""
    S = o.sceny
    return [
        ('ping', 0, -7, None, .001, .1), ('serce', .1, -13, Z['rosol'], .01, .02), ('swist', Z['rosol'], -12, None, .01, .1), ('widelec', Z['lyzka'], -7, None, .001, .1),
        ('cofka', Z['cofka'], -12, None, .005, .1), ('winda', Z['karta'] - .1, -21, S[3][0], .1, .3), ('swist', Z['karta'], -14, None, .01, .1), ('pop', Z['super'], -11, None, .001, .05), ('blask', Z['drga'], -14, None, .001, .1),
        *[('migawka', Z[k], -6, None, .001, .05) for k in ('f1', 'f2', 'f3')], *[('stuk', Z[k] + .45, -4, None, .001, .05) for k in ('f1', 'f2', 'f3')], ('szczek', Z['f2'] + .7, -10, None, .001, .05), ('ping', Z['poco'], -9, None, .001, .1), ('swierszcz', L_(o, '3b') + .02, -16, S[3][1], .02, .05),
        ('zegar', Z['stop'], -9, S[4][1], .05, .05), ('widelec', Z['stop'], -6, None, .001, .1), ('swist', Z['babcia'], -13, None, .01, .1), ('stuk', Z['babcia'] + .2, -8, None, .001, .05), ('kartka', Z['kalendarz'], -8, None, .001, .1), ('stuk', Z['kalendarz'] + .55, -7, None, .001, .05),
        *o.efekty_wybuchu('5', Z), ('szklo', Z['bum'] + .1, -7, None, .001, .3),
        ('telefon', Z['dzwoni'], -10, Z['sala'], .01, .1), ('stuk', Z['sala'], -8, None, .001, .05), ('swierszcz', L_(o, '6a') + .05, -16, Z['luzie'], .02, .05), ('marker', Z['wpis'], -9, None, .001, .05), ('zegar', Z['wpis'] + .3, -15, S[6][1], .1, .1),
        *o.efekty_pytania(Z),
    ]

L_ = lambda o, id: o.L[id]['do']                          # koniec kwestii
