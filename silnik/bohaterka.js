// Bohaterka: druga stała postać kanału. Układ 820 × 1080 i te same pola stanu co prowadzacy(), więc działa z nią host, lont i scenaWybuchu.
// Dodatkowo: okulary {dy, o, odblask 0–1, pek}, nastroj 'usmiech', piesek (filtr z psem). Usta, oczy i kolory skóry są wspólne z prowadzącym.
import {INK, O, POT, USTA, ZYLY, CIALO, barwa, cenzura, oczy} from './postac';

const GLOWA = 'M254 330 C 248 214 306 152 408 152 C 510 152 568 216 562 330 C 560 416 544 478 498 526 C 464 562 434 578 407 578 C 378 578 346 562 312 526 C 268 478 256 416 254 330 Z';
const TULOW = 'M66 1080 C 70 924 96 806 186 744 C 246 706 304 690 338 676 L 476 676 C 512 690 570 706 630 746 C 718 806 742 924 746 1080 L 752 1300 L 60 1300 Z';
const WLOSY = '#6E2440', BLASK = '#B0506C', SWETER = '#2A9D8F', CIEN = '#1C6B69';
const UBRANIE = [SWETER, CIEN, '#FF7A9A', '#FFC95C', WLOSY, BLASK];
const BREW_L = 'M266 268 C 292 248 338 246 376 264 L 373 278 C 338 266 296 268 270 284 Z', BREW_P = 'M438 252 C 470 230 520 230 552 252 L 547 268 C 518 250 474 252 442 268 Z';
const KOK = `<path d="M330 128 C 300 60 352 -14 424 -4 C 500 -16 548 58 510 126 C 470 168 372 170 330 128 Z" fill="${WLOSY}" ${O(12)}/><path d="M356 96 C 372 40 440 18 480 52 M 388 120 C 408 84 446 72 484 90" fill="none" stroke="${BLASK}" stroke-width="10" stroke-linecap="round"/><path d="M332 60 L 296 36 M 506 40 L 540 10 M 436 -4 L 446 -36" ${O(10)}/><path d="M336 122 C 378 152 462 152 504 122 L 500 152 C 460 176 380 176 340 152 Z" fill="#FF7A9A" ${O(9)}/>`;
const TYL = `<path d="M226 340 C 206 190 300 112 410 112 C 520 112 610 190 590 342 C 588 430 598 500 574 560 C 552 588 520 580 508 556 L 308 556 C 296 582 262 588 242 560 C 220 500 228 430 226 340 Z" fill="${WLOSY}" ${O(12)}/>`;
const GRZYWKA = `<path d="M246 372 C 214 246 262 132 408 130 C 552 132 604 248 570 372 C 566 318 546 270 516 238 C 486 246 446 232 418 196 C 392 240 330 262 296 250 C 268 280 252 322 246 372 Z" fill="${WLOSY}" ${O(12)}/><path d="M296 210 C 320 178 356 160 392 156 M 452 166 C 492 176 524 198 540 226" fill="none" stroke="${BLASK}" stroke-width="11" stroke-linecap="round"/><path d="M252 350 C 236 420 240 480 262 520 C 254 470 262 410 270 366 Z M 566 350 C 582 420 578 480 556 520 C 562 470 556 410 548 366 Z" fill="${WLOSY}" ${O(9)}/>`;
// po wybuchu: kok stoi dęba, wszystko zwęglone
const POPIOL = `<path d="M244 372 C 214 268 206 210 250 150 L 214 92 L 280 118 L 270 22 L 334 84 L 352 -30 L 398 62 L 440 -44 L 464 66 L 536 -6 L 528 92 L 606 58 L 572 146 C 612 210 604 280 572 372 C 566 318 546 270 516 238 C 486 246 446 232 418 196 C 392 240 330 262 296 250 C 268 280 252 322 246 372 Z" fill="#241A2C" ${O(12)}/>`;
// smugi na policzkach, nosie i brodzie, z dala od oczu, żeby nie wyglądały jak siniak
const SMUGI = `<g fill="#4B4357" opacity=".5"><path d="M270 456 C 290 446 326 452 334 468 C 318 474 322 486 304 486 C 288 494 272 480 270 456 Z M 488 466 C 508 454 538 450 546 462 C 542 484 526 498 508 494 C 502 486 484 484 488 466 Z M 392 392 C 404 384 424 386 426 398 C 418 408 398 406 392 392 Z M 378 552 C 398 540 430 542 440 554 C 424 566 394 568 378 552 Z"/></g>`;
const RZESY = `<path d="M274 312 L 246 296 M 284 292 L 262 270 M 544 312 L 572 296 M 534 292 L 556 270" ${O(9)}/>`;
const SPOKOJ = `<path d="M360 512 C 378 496 396 496 410 504 C 424 496 442 496 460 510 C 444 534 378 536 360 512 Z" fill="#C9445F" ${O(9)}/><path d="M362 512 C 390 518 430 518 458 511" fill="none" ${O(7)}/>`;
const USMIECH = `<path d="M336 474 C 372 494 446 494 484 472 C 480 532 444 556 410 556 C 374 556 342 530 336 474 Z" fill="#7A1B3C" ${O(10)}/><path d="M344 482 C 378 498 442 498 476 480 L 470 502 C 440 512 380 512 350 502 Z" fill="#FFF9F0"/><path d="M372 540 C 390 522 430 522 448 540 C 430 554 390 554 372 540 Z" fill="#E8607A"/>`;
const PIESEK = `<path d="M250 210 C 180 190 140 90 182 34 C 240 40 300 110 306 176 Z M 566 210 C 636 190 676 90 634 34 C 576 40 516 110 510 176 Z" fill="#9C5F38" ${O(12)}/><path d="M246 178 C 208 158 192 104 202 74 C 236 86 268 126 278 160 Z M 570 178 C 608 158 624 104 614 74 C 580 86 548 126 538 160 Z" fill="#F2B6A0"/><path d="M362 392 C 366 366 450 366 454 392 C 454 420 424 436 408 436 C 392 436 362 420 362 392 Z" fill="${INK}"/><ellipse cx="392" cy="388" rx="14" ry="7" fill="#fff" opacity=".7"/><path d="M382 540 C 378 600 386 640 412 640 C 438 640 444 600 438 540 Z" fill="#FF7A9A" ${O(9)}/><path d="M411 552 V 610" ${O(5)}/>`;

/** Okulary. odblask: 0–1, przy 1 szkła są całe białe jak w anime. pek: pęknięte szkło. */
const okular = (x, id, blask, pek) => { const r = `M${x - 78} 300 C ${x - 80} 262 ${x + 72} 256 ${x + 80} 296 C ${x + 88} 356 ${x + 50} 396 ${x} 396 C ${x - 48} 396 ${x - 78} 360 ${x - 78} 300 Z`;
  return `<clipPath id="${id}"><path d="${r}"/></clipPath><g clip-path="url(#${id})"><rect x="${x - 90}" y="250" width="180" height="160" fill="#D9F4FF" opacity="${(.16 + .84 * blask).toFixed(2)}"/><path d="M${x - 60} 400 L ${x + 10} 250 H ${x + 44} L ${x - 26} 400 Z M ${x + 6} 400 L ${x + 76} 250 H ${x + 88} L ${x + 18} 400 Z" fill="#fff" opacity="${(.3 + .7 * blask).toFixed(2)}"/></g>${pek ? `<path d="M${x + 10} 316 L ${x - 34} 284 M ${x + 10} 316 L ${x + 58} 288 M ${x + 10} 316 L ${x - 22} 366 M ${x + 10} 316 L ${x + 44} 364 M ${x + 10} 316 L ${x + 6} 268 M ${x - 12} 300 L ${x - 2} 288 M ${x + 28} 338 L ${x + 14} 346" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` : ''}<path d="${r}" fill="none" ${O(24)}/><path d="${r}" fill="none" stroke="#FFC95C" stroke-width="8"/>`; };
const okulary = ({dy = 0, o = 0, odblask = 0, pek = false}, id) => `<g transform="translate(0 ${dy.toFixed(1)}) rotate(${o.toFixed(2)} 408 326)"><path d="M250 300 L 226 310 M 570 298 L 592 308" ${O(20)}/><path d="M404 306 C 408 298 412 298 416 306" fill="none" ${O(22)}/><path d="M404 306 C 408 298 412 298 416 306" fill="none" stroke="#FFC95C" stroke-width="8"/>${okular(326, id + 'o1', odblask, false)}${okular(492, id + 'o2', odblask, pek)}</g>`;

/** st jak w prowadzacy(), do tego okulary: {dy, o, odblask, pek} albo brak, piesek: filtr z psem na zdjęciu. */
export const bohaterka = (st = {}, id = 'b') => {
  const {nastroj = 'spokoj', glos = '-', powieki = 'pol', patrz = [25, 14], zr = 17, brwi = [[0, 0, 0], [0, 0, 0]], glowa = [0, 0, 0], oddech = 0, pot = 0, cenz = 0, zar = 0, sadza = 0, zaGlowa = '', naGlowie = '', okulary: ok = null, piesek = false} = st;
  const [l, p] = brwi, u = nastroj === 'usmiech' ? USMIECH : nastroj === 'spokoj' && glos === '-' ? SPOKOJ : (USTA[nastroj] ?? USTA.spokoj)[glos] ?? USTA.spokoj[glos];
  const rys = `<g>
  <path d="M346 520 L 342 700 C 366 744 446 744 470 700 L 466 520 Z" fill="#D99572" ${O(10)}/><path d="M348 580 C 382 616 438 614 464 578 L 466 632 C 432 664 380 664 346 632 Z" fill="#A5604F"/>
  <g transform="translate(406 1080) scale(${1 + oddech * .006} ${1 + oddech * .012}) translate(-406 -1080)"><path d="${TULOW}" fill="${SWETER}" ${O(13)}/><clipPath id="${id}t"><path d="${TULOW}"/></clipPath>
  <g clip-path="url(#${id}t)"><path d="M40 740 L 180 720 C 140 840 142 970 160 1090 L 164 1310 L 40 1310 Z" fill="url(#raster)" opacity=".5"/><path d="M746 1090 C 740 910 712 800 622 738 L 596 748 C 672 816 696 930 694 1090 L 698 1310 L 760 1310 Z" fill="#FF7A9A"/></g>
  <path d="M322 668 C 330 742 482 744 494 668 L 474 652 C 462 706 356 706 342 652 Z" fill="${CIEN}" ${O(11)}/><path d="M352 690 L 346 716 M 380 704 L 377 730 M 410 708 V 734 M 440 703 L 443 729 M 466 688 L 472 714" ${O(6)}/>
  <path d="M222 1300 L 220 1090 C 222 1000 212 950 198 906 M 596 1300 L 600 1090 C 596 1010 602 954 616 910" fill="none" ${O(9)}/></g>
  <g transform="translate(${glowa[0]} ${glowa[1]}) rotate(${glowa[2]} 406 610)">${zaGlowa}${sadza > .5 ? '' : KOK}${TYL}
  <path d="M250 372 C 222 356 212 388 222 414 C 230 440 248 448 262 436 Z" fill="#EDAA84" ${O(10)}/><path d="M566 372 C 594 356 604 388 594 414 C 586 440 568 448 554 436 Z" fill="#F6B791" ${O(10)}/><circle cx="236" cy="466" r="21" fill="none" ${O(15)}/><circle cx="236" cy="466" r="21" fill="none" stroke="#FFC95C" stroke-width="6"/><circle cx="582" cy="466" r="21" fill="none" ${O(15)}/><circle cx="582" cy="466" r="21" fill="none" stroke="#FFC95C" stroke-width="6"/>
  <path d="${GLOWA}" fill="#F6B791" ${O(13)}/><clipPath id="${id}g"><path d="${GLOWA}"/></clipPath>
  <g clip-path="url(#${id}g)"><path d="M240 200 C 272 330 272 470 336 600 L 210 600 L 210 200 Z" fill="#D98F72"/><path d="M576 220 C 546 330 556 440 506 560 L 600 560 Z" fill="#FF9DA6"/><ellipse cx="306" cy="440" rx="34" ry="19" fill="#FF7A6E" opacity=".45"/><ellipse cx="508" cy="440" rx="34" ry="19" fill="#FF7A6E" opacity=".45"/><path d="M288 428 h3 M308 436 h3 M326 426 h3 M488 428 h3 M508 436 h3 M526 426 h3" stroke="#8A4F3C" stroke-width="8" stroke-linecap="round"/></g>
  <path d="M276 356 C 288 392 362 394 378 360 C 362 376 294 376 276 356 Z M 440 360 C 456 394 530 392 542 356 C 524 376 456 376 440 360 Z" fill="#8A4F78" opacity=".75"/>
  ${oczy(patrz[0], patrz[1], powieki, zr)}${RZESY}
  <path d="M400 348 C 396 372 380 390 386 406 C 394 420 426 420 432 404" fill="#F2A07E" ${O(9)}/>
  <g transform="translate(${l[0]} ${l[1]}) rotate(${l[2]} 320 265)"><path d="${BREW_L}" fill="${INK}" ${O(5)}/></g><g transform="translate(${p[0]} ${p[1]}) rotate(${p[2]} 497 250)"><path d="${BREW_P}" fill="${INK}" ${O(5)}/></g>${sadza > .2 ? SMUGI : ''}${zar > .4 ? ZYLY : ''}${u}
  ${sadza > .5 ? POPIOL : GRZYWKA}${ok ? okulary(ok, id) : ''}${piesek ? PIESEK : ''}${naGlowie}
  ${pot ? `<g transform="translate(0 ${pot * 60})" opacity="${1 - pot * .5}">${POT}</g>` : ''}${cenz ? cenzura(296, 462, 232, 104) : ''}</g></g>`;
  const c = zar ? barwa(rys, CIALO, '#FF2412', zar * .72) : rys;
  return sadza ? barwa(barwa(c, CIALO, '#CFC8D6', sadza * .42), UBRANIE, '#8A8296', sadza * .4) : c;
};
