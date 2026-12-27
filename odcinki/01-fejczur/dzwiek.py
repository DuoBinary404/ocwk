# Dźwięk odcinka 1. Zdarzenia Z widzą też sceny (sceny.js), w klatkach. Wszystkie czasy tutaj w sekundach.
def zdarzenia(o):
    L, F, sceny, Z = o.L, o.F, o.sceny, {}
    Z['kropki1'] = L['1a']['do'] + .1; Z['kropki1x'] = Z['kropki1'] + .45; Z['kropki2'] = Z['kropki1x'] + .2; Z['kropki2x'] = L['1b']['od'] - .3; Z['nie'] = L['1b']['od'] - .04
    Z['cofka'] = sceny[2][0]; Z['karta'] = F('2', 1) - .12; Z['przesun'] = F('2', 2) + .55; Z['para'] = Z['przesun'] + .3; Z['pstryk'] = F('2', 4) + .1
    Z['znalazl'] = F('3a', 1) - .05; Z['pisze1'] = L['3a']['do'] + .15; Z['pisze1x'] = Z['pisze1'] + .4; Z['pisze2'] = Z['pisze1x'] + .15; Z['fejczur'] = L['3b']['od'] - .04
    Z['jakoja'] = L['4a']['od'] - .04; Z['x1'] = L['4b']['frazy'][1]['do'] - .12; Z['x2'] = L['4b']['frazy'][2]['do'] - .12; Z['v3'] = L['4b']['frazy'][3]['do'] - .3
    Z['legit'] = L['5a']['od'] - .04; Z['laduj'] = F('5b', 1) - .1; Z['blysk'] = F('5c', 0) + .16; Z['zarowka'] = F('5d', 1) + .05; Z['kasiawraca'] = F('5d', 3)
    Z['pytanie'] = L['6a']['od'] - .04; Z['nonie'] = L['6b']['od'] - .04; Z['zboki'] = F('6b', 1) + .35; Z['znika'] = L['6b']['do'] - .05
    Z.update(o.wybuch('6c'))
    Z['jakmam'] = L['7a']['od'] - .04; Z['kreska'] = L['7a']['do'] + .05; Z['sandra'] = L['7b']['od'] - .02; Z['oco'] = L['7d']['od'] - .1
    Z.update(o.pytanie('9'))
    return Z

# (plik z dzwieki/, start, głośność dB, koniec albo None, wejście, wyjście)
def efekty(o, Z):
    L, F, sceny = o.L, o.F, o.sceny
    return [('serce', 0, -13, Z['nie'], .01, .02), ('pisze', Z['kropki1'], -17, None, .01, .05), ('pisze', Z['kropki2'], -17, None, .01, .05), ('ping', Z['nie'], -7, None, .001, .1), ('serce', Z['nie'] + .6, -15, Z['cofka'], .05, .05),
         ('cofka', Z['cofka'], -12, None, .005, .1), ('winda', Z['karta'] - .1, -21, F('3a', 0) + 1.0, .1, .5), ('swist', Z['karta'], -14, None, .01, .1), ('swist', Z['przesun'], -12, None, .01, .1), ('zarowka', Z['para'], -16, None, .01, .1), ('pstryk', Z['pstryk'], -9, None, .001, .1),
         ('dron', Z['znalazl'], -13, sceny[4][0] + .1, .02, .25), ('uderzenie', Z['znalazl'], -15, None, .001, .2), ('pisze', Z['pisze1'], -14, None, .01, .05), ('pisze', Z['pisze2'], -12, None, .01, .05), ('ping', Z['fejczur'], -9, None, .001, .1),
         ('ping', Z['jakoja'], -13, None, .001, .1), ('stuk', Z['x1'], -7, None, .001, .05), ('stuk', Z['x2'], -7, None, .001, .05), ('stuk', Z['v3'], -4, None, .001, .05),
         ('ping', Z['legit'], -13, None, .001, .1), ('ladowanie', Z['blysk'] - 1.5, -15, Z['blysk'], .15, .01), ('blysk', Z['blysk'], -5, None, .001, .3), ('zarowka', Z['zarowka'], -10, None, .001, .1), ('pop', Z['kasiawraca'], -10, None, .001, .05),
         ('pop', Z['pytanie'], -12, None, .001, .05), ('ping', Z['nonie'], -16, None, .001, .1), ('smutek', sceny[6][0], -21, Z['lont'] + .3, .8, .3),
         *o.efekty_wybuchu('6c', Z), ('powiad', Z['zboki'], -13, Z['znika'], .5, .015),
         ('pop', Z['jakmam'], -12, None, .001, .05), ('marker', Z['kreska'], -9, None, .005, .05), ('akord', Z['sandra'], -13, None, .005, .4),
         *o.efekty_pytania(Z)]
