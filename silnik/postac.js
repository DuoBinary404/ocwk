// Prowadzący w ruchu, układ 820 × 1080: usta według głoski, powieki, źrenice, brwi, głowa osobno od tułowia.
export const INK = '#1B1026';
export const O = (w = 11) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const GLOWA = 'M242 330 C 236 210 300 140 408 140 C 520 140 578 214 572 330 C 570 420 556 492 510 540 C 474 576 436 588 404 588 C 366 588 326 574 294 538 C 256 494 244 420 242 330 Z';
const TULOW = 'M20 1080 C 24 900 60 760 160 704 C 230 668 300 652 330 640 L 486 640 C 540 654 610 672 672 712 C 764 772 786 900 796 1080 L 804 1300 L 12 1300 Z';
const SZNURKI = 'M352 760 C 348 820 356 850 350 890 M 462 758 C 468 812 458 840 466 872';
const ZAROST = Array.from({length: 74}, (_, i) => { const x = (258 + ((i * 137.5) % 300)).toFixed(0), y = 456 + ((i * 53) % 122); return `<rect x="${x}" y="${y}" width="4" height="11" rx="2" transform="rotate(${(i * 31) % 40 - 20} ${x} ${y})"/>`; }).join('');
const SKORA = '#E39C7B';
const POWIEKI = {
  pol: `<path d="M268 330 C 266 262 388 262 386 330 C 350 320 304 320 268 330 Z" fill="${SKORA}" ${O(9)}/><path d="M432 326 C 432 260 552 260 550 326 C 512 314 470 314 432 326 Z" fill="${SKORA}" ${O(9)}/>`,
  wysoko: `<path d="M270 312 C 272 262 384 264 386 326 C 352 304 306 298 270 312 Z" fill="${SKORA}" ${O(9)}/><path d="M432 326 C 434 264 546 262 548 312 C 512 298 466 304 432 326 Z" fill="${SKORA}" ${O(9)}/>`,
  gora: `<path d="M274 304 C 284 270 370 270 380 304 C 350 292 304 292 274 304 Z" fill="${SKORA}" ${O(8)}/><path d="M438 304 C 448 270 534 270 544 304 C 514 292 468 292 438 304 Z" fill="${SKORA}" ${O(8)}/>`,
  zamkniete: `<path d="M270 322 C 268 276 386 276 384 322 C 356 348 298 348 270 322 Z" fill="${SKORA}" ${O(9)}/><path d="M434 322 C 432 276 550 276 548 322 C 520 348 462 348 434 322 Z" fill="${SKORA}" ${O(9)}/>`,
};
export const oczy = (dx, dy, powieki, zr) => powieki === 'zamkniete' ? POWIEKI.zamkniete : `<ellipse cx="327" cy="326" rx="56" ry="45" fill="#FFF9F0" ${O(9)}/><ellipse cx="491" cy="326" rx="56" ry="45" fill="#FFF9F0" ${O(9)}/>
  <circle cx="${327 + dx}" cy="${326 + dy}" r="${zr}" fill="${INK}"/><circle cx="${491 + dx}" cy="${326 + dy}" r="${zr}" fill="${INK}"/><circle cx="${333 + dx}" cy="${320 + dy}" r="5" fill="#fff"/><circle cx="${497 + dx}" cy="${320 + dy}" r="5" fill="#fff"/>${POWIEKI[powieki]}`;
const BREW_L = 'M258 262 C 290 244 340 246 382 266 L 378 284 C 340 268 292 268 262 284 Z', BREW_P = 'M434 236 C 470 206 524 206 560 234 L 554 252 C 520 230 474 232 440 256 Z';

const zeby = 'fill="#FFF9F0"', jezyk = 'fill="#E8607A"', wnetrze = 'fill="#5A1730"';
const mow = `<path d="M342 508 C 370 478 442 470 484 482 C 490 510 462 538 424 542 C 386 546 350 536 342 508 Z" ${wnetrze} ${O(10)}/><path d="M362 498 C 392 482 440 478 474 486 L 470 502 C 436 496 396 500 368 512 Z" ${zeby}/><path d="M384 536 C 400 520 432 518 446 532 C 430 544 404 544 384 536 Z" ${jezyk}/>`;
const krzyk = `<path d="M334 500 C 372 470 446 468 484 494 C 496 540 460 570 410 570 C 358 570 324 544 334 500 Z" ${wnetrze} ${O(10)}/><path d="M350 497 C 384 480 438 478 470 494 L 466 514 C 432 504 388 506 356 516 Z" ${zeby}/><path d="M368 554 C 390 530 432 530 452 552 C 430 566 392 566 368 554 Z" ${jezyk}/>`;
// ryk: szczęka opada poniżej brody, widać oba rzędy zębów
const ryk = (h) => `<path d="M286 470 C 280 ${560 + h * .5} 330 ${600 + h} 410 ${602 + h} C 490 ${600 + h} 540 ${560 + h * .5} 534 470 Z" fill="#8D5B5E" ${O(12)}/><path d="M314 474 C 360 446 464 446 508 472 C 526 ${540 + h * .5} 482 ${574 + h} 410 ${576 + h} C 338 ${574 + h} 296 ${540 + h * .5} 314 474 Z" ${wnetrze} ${O(11)}/><path d="M326 474 C 368 454 456 454 498 473 L 490 504 C 452 490 372 490 336 505 Z" ${zeby} ${O(5)}/><path d="M372 462 V 492 M 412 459 V 489 M 452 462 V 492" ${O(4)}/><path d="M346 ${552 + h} C 372 ${512 + h * .8} 450 ${512 + h * .8} 474 ${552 + h} C 452 ${566 + h} 372 ${566 + h} 346 ${552 + h} Z" ${jezyk} ${O(5)}/>`;
const sk = (x, sx, sy) => `<g transform="translate(412 506) scale(${sx} ${sy}) translate(-412 -506)">${x}</g>`;
export const USTA = {
  spokoj: {
    '-': `<path d="M348 516 C 384 498 434 498 476 506" fill="none" ${O(11)}/><path d="M392 536 C 406 531 424 531 436 535" fill="none" ${O(6)}/>`,
    a: sk(mow, .96, 1.38), e: mow, f: sk(mow, .92, .62),
    o: `<ellipse cx="414" cy="514" rx="37" ry="31" ${wnetrze} ${O(10)}/><path d="M392 530 C 402 520 426 520 436 530 C 424 540 404 540 392 530 Z" ${jezyk}/>`,
  },
  zlosc: {
    '-': `<path d="M344 526 C 376 498 446 496 478 522" fill="none" ${O(12)}/><path d="M392 544 C 406 538 424 538 436 543" fill="none" ${O(6)}/>`,
    a: krzyk, e: sk(krzyk, 1, .74), f: sk(krzyk, .98, .52), o: `<ellipse cx="410" cy="522" rx="50" ry="44" ${wnetrze} ${O(10)}/><path d="M380 546 C 394 530 428 530 442 546 C 426 560 396 560 380 546 Z" ${jezyk}/>`,
  },
  ryk: {
    '-': `<path d="M322 486 C 370 466 452 466 500 484 C 506 520 494 546 470 552 C 430 560 390 560 350 552 C 326 546 316 520 322 486 Z" fill="#FFF9F0" ${O(11)}/><path d="M324 520 C 380 510 442 510 498 519 M 362 474 V 554 M 412 470 V 558 M 460 474 V 554" ${O(5)} fill="none"/>`,
    a: ryk(66), e: ryk(30), f: ryk(4), o: ryk(48),
  },
  dziobek: {'-': `<path d="M404 478 C 374 466 366 492 388 500 C 362 508 370 542 402 532 C 432 528 446 516 436 504 C 446 492 432 478 404 478 Z" fill="#E8607A" ${O(9)}/><path d="M388 500 C 400 504 410 504 420 502" fill="none" ${O(6)}/>`},
  dol: {'-': `<path d="M352 530 C 380 498 440 498 470 528" fill="none" ${O(11)}/><path d="M388 546 C 402 540 422 540 434 545" fill="none" ${O(6)}/>`},
};
/** Pasek cenzury na ustach w czasie jęku. */
export const cenzura = (x, y, w, h, o = -5) => `<g transform="rotate(${o} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h * .2}" fill="${INK}" stroke="#FF5C7C" stroke-width="${h * .09}"/><path transform="translate(${x + w / 2} ${y + h * .52}) scale(${h / 110})" d="M0 34 C -48 4 -44 -30 -20 -32 C -8 -33 -2 -26 0 -16 C 2 -26 8 -33 20 -32 C 44 -30 48 4 0 34 Z" fill="#FF5C7C"/></g>`;
export const POT = `<path d="M600 182 C 618 208 624 226 616 240 C 607 254 588 250 586 232 C 585 218 594 202 600 182 Z" fill="#9FD8F2" ${O(8)}/>`;

const miks = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('').toUpperCase();
export const CIALO = ['#F6B791', '#EDAA84', '#D98F72', '#E39C7B', '#D99572', '#A5604F', '#F2A07E', '#8D5B5E', '#FF9DA6'], UBRANIE = ['#6C62B0', '#4C4380', '#FF7A9A', '#FFF1E0', '#43264A', '#7D4A80'];
export const barwa = (s, lista, kol, t) => lista.reduce((q, c) => q.replaceAll(c, miks(c, kol, t)), s);
export const ZYLY = `<path d="M300 238 C 312 222 306 208 322 196 M 312 214 L 298 204 M 520 214 C 510 200 522 188 514 172 M 516 192 L 532 184" fill="none" stroke="#8E1020" stroke-width="9" stroke-linecap="round"/><path d="M278 330 L 298 326 M 282 344 L 300 336 M 374 340 L 358 334 M 442 340 L 460 334 M 540 330 L 520 326 M 536 344 L 518 336" stroke="#D9202E" stroke-width="5" stroke-linecap="round"/>`;
export const SADZA = `<g fill="#4B4357" opacity=".62"><path d="M262 404 C 284 396 316 408 326 424 C 312 430 316 442 296 440 C 278 452 262 432 254 420 Z M 500 400 C 522 398 548 388 560 398 C 556 424 540 446 520 444 C 512 436 494 430 500 400 Z M 392 398 C 404 390 426 392 428 404 C 420 416 400 416 392 398 Z M 300 520 C 322 516 340 536 330 552 C 316 560 300 544 300 520 Z M 474 540 C 490 526 512 520 516 534 C 508 552 484 566 474 540 Z"/></g>`;
const POPIOL = `<path d="M232 322 C 214 250 214 190 258 150 L 246 96 L 292 122 L 300 52 L 346 104 L 380 26 L 412 98 L 458 34 L 474 106 L 530 66 L 528 128 L 584 112 L 566 170 C 600 210 600 270 582 326 C 570 298 566 262 548 232 C 530 244 512 222 512 222 C 500 238 474 240 462 224 C 446 246 414 246 402 226 C 384 248 352 246 342 226 C 326 246 300 246 290 234 C 262 262 256 294 250 330 Z" fill="#241A2C" ${O(12)}/>`;

/** st: {nastroj, glos, powieki, patrz:[x,y], zr, brwi:[[x,y,obrot],[x,y,obrot]], glowa:[x,y,obrot], oddech, pot, cenz} */
export const prowadzacy = (st = {}, id = 'p') => {
  const {nastroj = 'spokoj', glos = '-', powieki = 'pol', patrz = [25, 14], zr = 17, brwi = [[0, 0, 0], [0, 0, 0]], glowa = [0, 0, 0], oddech = 0, pot = 0, cenz = 0, zar = 0, sadza = 0, zaGlowa = '', naGlowie = ''} = st;
  const [l, p] = brwi, u = (USTA[nastroj] ?? USTA.spokoj)[glos] ?? USTA.spokoj[glos];
  const rys = `<g>
  <path d="M150 730 C 130 620 230 560 300 566 L 520 566 C 600 560 690 620 668 730 C 600 800 220 800 150 730 Z" fill="#4C4380" ${O(12)}/>
  <path d="M322 520 L 318 690 C 350 748 456 748 490 690 L 486 520 Z" fill="#D99572" ${O(10)}/><path d="M326 590 C 372 634 446 632 484 588 L 486 640 C 440 676 366 676 322 640 Z" fill="#A5604F"/>
  <g transform="translate(406 1080) scale(${1 + oddech * .006} ${1 + oddech * .012}) translate(-406 -1080)"><path d="${TULOW}" fill="#6C62B0" ${O(13)}/><clipPath id="${id}t"><path d="${TULOW}"/></clipPath>
  <g clip-path="url(#${id}t)"><path d="M0 700 L 150 690 C 110 820 110 960 130 1090 L 134 1310 L 0 1310 Z" fill="url(#raster)" opacity=".5"/><path d="M796 1090 C 790 900 760 770 660 706 L 632 716 C 716 790 742 920 740 1090 L 744 1310 L 810 1310 Z" fill="#FF7A9A"/></g>
  <path d="M318 642 C 330 742 392 790 408 800 C 430 786 482 740 492 642 C 470 690 440 708 406 708 C 368 708 338 690 318 642 Z" fill="#4C4380" ${O(10)}/>
  <path d="${SZNURKI}" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="${SZNURKI}" fill="none" stroke="#FFF1E0" stroke-width="8" stroke-linecap="round"/>
  <path d="M198 1300 L 196 1080 C 200 990 188 930 172 880 M 636 1300 L 640 1080 C 634 1000 640 940 654 890" fill="none" ${O(9)}/></g>
  <g transform="translate(${glowa[0]} ${glowa[1]}) rotate(${glowa[2]} 406 610)">${zaGlowa}
  <path d="M250 318 C 204 296 184 340 196 384 C 206 424 236 436 258 418 Z" fill="#EDAA84" ${O(11)}/><path d="M232 346 C 216 352 216 384 234 396" fill="none" ${O(7)}/>
  <path d="M566 318 C 610 296 630 340 618 384 C 608 424 580 436 558 418 Z" fill="#F6B791" ${O(11)}/><path d="M584 346 C 600 352 600 384 582 396" fill="none" ${O(7)}/>
  <path d="${GLOWA}" fill="#F6B791" ${O(13)}/><clipPath id="${id}g"><path d="${GLOWA}"/></clipPath>
  <g clip-path="url(#${id}g)"><path d="M230 200 C 262 330 262 470 330 600 L 200 600 L 200 200 Z" fill="#D98F72"/><path d="M585 220 C 556 330 566 440 512 560 L 600 560 Z" fill="#FF9DA6"/>
    <path d="M236 408 C 270 470 312 462 340 446 C 380 428 446 428 480 446 C 512 462 548 466 580 404 L 580 600 L 236 600 Z" fill="#8D5B5E" opacity=".55"/><g fill="${INK}" opacity=".62">${ZAROST}</g></g>
  <path d="M272 352 C 282 402 362 406 380 358 C 364 384 292 386 272 352 Z M 436 358 C 452 408 532 404 546 352 C 526 386 454 386 436 358 Z" fill="#8A4F78" ${O(6)}/>
  ${oczy(patrz[0], patrz[1], powieki, zr)}
  <path d="M396 318 C 392 354 366 392 372 412 C 380 434 432 434 440 410 C 444 396 430 384 424 372" fill="#F2A07E" ${O(10)}/>
  <g transform="translate(${l[0]} ${l[1]}) rotate(${l[2]} 320 265)"><path d="${BREW_L}" fill="${INK}" ${O(6)}/></g><g transform="translate(${p[0]} ${p[1]}) rotate(${p[2]} 497 230)"><path d="${BREW_P}" fill="${INK}" ${O(6)}/></g>${sadza > .2 ? SADZA : ''}${zar > .4 ? ZYLY : ''}${u}
  ${sadza > .5 ? POPIOL : `<path d="M232 322 C 214 250 214 176 268 128 C 262 112 270 96 286 92 C 300 104 312 104 324 98 C 334 76 360 62 384 66 C 392 80 408 84 422 76 C 452 60 492 70 508 92 C 528 88 552 100 556 120 C 604 160 606 250 582 326 C 570 298 566 262 548 232 C 536 240 520 236 512 222 C 500 238 474 240 462 224 C 446 246 414 246 402 226 C 384 248 352 246 342 226 C 326 246 300 246 290 234 C 262 262 256 294 250 330 Z" fill="#43264A" ${O(12)}/>
  <path d="M300 150 C 330 118 380 104 420 112 M 470 116 C 504 122 530 142 544 170" fill="none" stroke="#7D4A80" stroke-width="11" stroke-linecap="round"/>`}${naGlowie}
  ${pot ? `<g transform="translate(0 ${pot * 60})" opacity="${1 - pot * .5}">${POT}</g>` : ''}${cenz ? cenzura(296, 462, 232, 104) : ''}</g></g>`;
  const c = zar ? barwa(rys, CIALO, '#FF2412', zar * .72) : rys;
  return sadza ? barwa(barwa(c, CIALO, '#CFC8D6', sadza * .42), UBRANIE, '#8A8296', sadza * .4) : c;
};
