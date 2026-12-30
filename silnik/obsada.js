// Obsada: postacie poboczne w tym samym układzie 820 × 1080 co prowadzący. Oczy i usta są wspólne, różnią się włosami, ubraniem i dodatkami.
// osoba({...wygląd}) zwraca funkcję (stan, id) => SVG. Stan jak w prowadzacy(), do tego nastroj 'usmiech', wiatr 0–1 (podmuch wybuchu) i naGlowie.
import {INK, O, POT, USTA, oczy} from './postac';

const SKORA = '#F6B791';
const TWARZ = {
  waska: 'M254 330 C 248 214 306 152 408 152 C 510 152 568 216 562 330 C 560 416 544 478 498 526 C 464 562 434 578 407 578 C 378 578 346 562 312 526 C 268 478 256 416 254 330 Z',
  szeroka: 'M242 330 C 236 210 300 140 408 140 C 520 140 578 214 572 330 C 570 420 556 492 510 540 C 474 576 436 588 404 588 C 366 588 326 574 294 538 C 256 494 244 420 242 330 Z',
};
const BARKI = {
  waskie: 'M66 1080 C 70 924 96 806 186 744 C 246 706 304 690 338 676 L 476 676 C 512 690 570 706 630 746 C 718 806 742 924 746 1080 L 752 2000 L 60 2000 Z',
  szerokie: 'M20 1080 C 24 900 60 770 160 716 C 230 682 300 668 330 656 L 486 656 C 540 668 610 684 672 722 C 764 780 786 900 796 1080 L 804 2000 L 12 2000 Z',
};
const USMIECH = `<path d="M336 474 C 372 494 446 494 484 472 C 480 532 444 556 410 556 C 374 556 342 530 336 474 Z" fill="#7A1B3C" ${O(10)}/><path d="M344 482 C 378 498 442 498 476 480 L 470 502 C 440 512 380 512 350 502 Z" fill="#FFF9F0"/><path d="M372 540 C 390 522 430 522 448 540 C 430 554 390 554 372 540 Z" fill="#E8607A"/>`;
const LEKKI = `<path d="M350 506 C 378 528 442 528 470 502" fill="none" ${O(11)}/>`;
const usteczka = (k) => `<path d="M360 512 C 378 496 396 496 410 504 C 424 496 442 496 460 510 C 444 534 378 536 360 512 Z" fill="${k}" ${O(9)}/><path d="M362 512 C 390 518 430 518 458 511" fill="none" ${O(7)}/>`;
const RZESY = `<path d="M274 312 L 246 296 M 284 292 L 262 270 M 544 312 L 572 296 M 534 292 L 556 270" ${O(9)}/>`;
/** Loki: najpierw wspólny kontur, potem kolor i błyski. */
export const loki = (lista, k, b) => lista.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 7}" fill="${INK}"/>`).join('') + lista.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}"/>`).join('') + lista.filter((_, i) => i % 2 === 0).map(([x, y, r]) => `<path d="M${x - r * .5} ${y - r * .1} C ${x - r * .4} ${y - r * .6} ${x + r * .2} ${y - r * .7} ${x + r * .4} ${y - r * .3}" fill="none" stroke="${b}" stroke-width="9" stroke-linecap="round"/>`).join('');

export const osoba = ({twarz = 'waska', barki = 'waskie', tyl = '', przod = '', brew = INK, rzesy = false, szminka = '', broda = '', ubranie, wzor = '', dekolt = '', dodatki = '', bok = '#FF9DA6'}) => (st = {}, id = 'o') => {
  const {nastroj = 'spokoj', glos = '-', powieki = 'pol', patrz = [0, 6], zr = 17, brwi = [[0, 0, 0], [0, 0, 0]], glowa = [0, 0, 0], oddech = 0, wiatr = 0, pot = 0, naGlowie = ''} = st;
  const [l, p] = brwi, u = glos === '-' && nastroj === 'usmiech' ? USMIECH : glos === '-' && nastroj === 'lekki' ? LEKKI : glos === '-' && nastroj === 'spokoj' && szminka ? usteczka(szminka) : (USTA[nastroj] ?? USTA.spokoj)[glos] ?? USTA.spokoj[glos];
  const wiej = (x, sila) => (wiatr ? `<g transform="translate(408 300) skewX(${(-wiatr * sila).toFixed(1)}) translate(${(wiatr * sila * 2).toFixed(0)} 0) translate(-408 -300)">${x}</g>` : x), t = TWARZ[twarz], b = BARKI[barki];
  return `<g>${wiej(tyl, 20)}<path d="M336 520 L 330 690 C 358 748 452 748 482 690 L 476 520 Z" fill="#D99572" ${O(10)}/><path d="M340 584 C 380 626 440 624 472 582 L 476 636 C 436 670 372 670 336 636 Z" fill="#A5604F"/>
  <g transform="translate(406 1080) scale(${(1 + oddech * .006).toFixed(4)} ${(1 + oddech * .012).toFixed(4)}) translate(-406 -1080)"><path d="${b}" fill="${ubranie}" ${O(13)}/><clipPath id="${id}t"><path d="${b}"/></clipPath><g clip-path="url(#${id}t)">${wzor}<path d="M20 740 L 170 710 C 128 830 128 970 146 1090 L 150 2010 L 0 2010 Z" fill="url(#raster)" opacity=".45"/><path d="M800 1090 C 792 900 750 790 652 724 L 624 736 C 706 800 730 920 730 1090 L 734 2010 L 820 2010 Z" fill="${bok}" opacity=".75"/></g>${dekolt}</g>
  <g transform="translate(${glowa[0].toFixed(1)} ${glowa[1].toFixed(1)}) rotate(${glowa[2].toFixed(2)} 406 610)"><path d="M250 366 C 218 350 206 386 216 414 C 226 442 246 450 262 436 Z" fill="#EDAA84" ${O(10)}/><path d="M566 366 C 598 350 608 386 598 414 C 588 442 568 450 554 436 Z" fill="${SKORA}" ${O(10)}/>
  <path d="${t}" fill="${SKORA}" ${O(13)}/><clipPath id="${id}g"><path d="${t}"/></clipPath><g clip-path="url(#${id}g)"><path d="M230 200 C 268 330 268 474 334 610 L 200 610 L 200 200 Z" fill="#D98F72"/><ellipse cx="300" cy="438" rx="36" ry="21" fill="#FF7A6E" opacity=".42"/><ellipse cx="514" cy="438" rx="36" ry="21" fill="#FF7A6E" opacity=".42"/>${broda}</g>
  ${oczy(patrz[0], patrz[1], powieki, zr)}${rzesy ? RZESY : ''}<path d="M400 350 C 396 374 380 390 386 406 C 394 420 426 420 432 404" fill="#F2A07E" ${O(9)}/>
  <g transform="translate(${l[0]} ${l[1]}) rotate(${l[2]} 320 268)"><path d="M268 274 C 294 254 340 254 376 270" fill="none" stroke="${brew}" stroke-width="${rzesy ? 14 : 20}" stroke-linecap="round"/></g><g transform="translate(${p[0]} ${p[1]}) rotate(${p[2]} 497 260)"><path d="M442 266 C 474 246 520 246 550 266" fill="none" stroke="${brew}" stroke-width="${rzesy ? 14 : 20}" stroke-linecap="round"/></g>${u}
  ${wiej(przod, 7)}${dodatki}${naGlowie}${pot ? `<g transform="translate(0 ${(pot * 60).toFixed(0)})" opacity="${(1 - pot * .5).toFixed(2)}">${POT}</g>` : ''}</g></g>`;
};

// ---------------------------------------------------------------- dodatki
export const SZLAFMYCA = `<path d="M232 236 C 236 120 330 40 452 52 C 560 62 640 130 690 250 C 700 280 676 300 654 286 C 620 230 590 200 566 196 L 584 240 C 480 206 340 206 232 236 Z" fill="#5B7BD6" ${O(12)}/><path d="M330 92 L 316 214 M 440 54 L 432 206 M 540 90 L 530 212" stroke="#DCE6FF" stroke-width="16"/><path d="M226 244 C 330 204 486 204 590 246 L 584 282 C 480 244 336 244 232 280 Z" fill="#FFF6EE" ${O(11)}/><circle cx="672" cy="288" r="34" fill="#FFF6EE" ${O(11)}/>`;
export const CIEMNE = `<path d="M262 300 C 262 284 388 284 392 304 C 394 366 356 384 326 384 C 288 384 262 356 262 300 Z M 426 304 C 430 284 556 284 556 300 C 556 356 530 384 492 384 C 460 384 424 366 426 304 Z" fill="#181024" ${O(9)}/><path d="M390 306 C 402 298 416 298 428 306" fill="none" ${O(12)}/><path d="M290 310 L 330 350 M 454 310 L 494 350" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".55"/>`;
/** Opaska do spania podsunięta na czoło. */
export const OPASKA = `<path d="M240 210 L 296 176 M 576 206 L 520 176" ${O(18)}/><path d="M282 168 C 330 146 480 146 534 168 C 552 214 520 250 470 248 C 440 246 424 226 408 226 C 392 226 376 246 346 248 C 296 250 264 214 282 168 Z" fill="#3B4FA8" ${O(12)}/><path d="M318 200 C 334 216 362 216 378 200 M 438 200 C 454 216 482 216 498 200" fill="none" stroke="#DCE6FF" stroke-width="9" stroke-linecap="round"/>`;
/** Muszka na wyjście. */
export const MUSZKA = `<path d="M400 668 L 318 626 C 304 656 304 692 318 720 Z M 412 668 L 494 626 C 508 656 508 692 494 720 Z" fill="#E3213F" ${O(11)}/><rect x="384" y="648" width="44" height="46" rx="12" fill="#B0122C" ${O(10)}/>`;
const okulary = `<path d="M250 316 L 226 312 M 568 314 L 594 310" ${O(12)}/><circle cx="327" cy="330" r="74" fill="#D9F4FF" fill-opacity=".22" ${O(20)}/><circle cx="491" cy="330" r="74" fill="#D9F4FF" fill-opacity=".22" ${O(20)}/><circle cx="327" cy="330" r="74" fill="none" stroke="#E9B872" stroke-width="7"/><circle cx="491" cy="330" r="74" fill="none" stroke="#E9B872" stroke-width="7"/><path d="M400 322 C 406 314 412 314 418 322" fill="none" ${O(14)}/>`;
export const OKULARY_BABCI = okulary;

// ---------------------------------------------------------------- obsada
const RUDY = '#D9682B', RUDY_B = '#FFA45C';
/** Igor (odcinek 4): rude loki, piegi, zielona koszulka z księżycem. */
export const igor = osoba({twarz: 'szeroka', barki: 'szerokie', brew: '#A34A1A', ubranie: '#3E8E6B', bok: '#A6E3BE',
  tyl: loki([[250, 330, 46], [566, 330, 46], [236, 260, 50], [580, 260, 50]], RUDY, RUDY_B),
  przod: loki([[262, 214, 50], [554, 214, 50], [300, 152, 56], [516, 152, 56], [368, 116, 60], [448, 114, 60], [330, 186, 42], [408, 172, 46], [486, 186, 42]], RUDY, RUDY_B),
  broda: '<path d="M286 420 h3 M306 432 h3 M326 418 h3 M298 448 h3 M490 418 h3 M510 432 h3 M530 420 h3 M520 448 h3" stroke="#B05A33" stroke-width="10" stroke-linecap="round"/>',
  dekolt: `<path d="M318 668 C 332 742 480 742 498 668 L 478 654 C 462 706 356 706 338 654 Z" fill="#2B6B50" ${O(10)}/><path d="M440 836 C 398 826 366 860 372 902 C 380 944 426 960 460 934 C 424 928 410 878 440 836 Z" fill="#FFE15A" ${O(9)}/>`});

const BRAZ = '#4A2C1E', BRAZ_B = '#8A5A3C';
/** Damian (odcinek 6): kok, broda i hawajska koszula. */
export const damian = osoba({twarz: 'szeroka', barki: 'szerokie', brew: BRAZ, ubranie: '#F2A93B', bok: '#FFD9A0',
  tyl: `<path d="M352 118 C 330 60 366 20 412 22 C 460 20 492 62 466 118 Z" fill="${BRAZ}" ${O(12)}/><path d="M372 72 C 388 50 420 44 440 58" fill="none" stroke="${BRAZ_B}" stroke-width="9" stroke-linecap="round"/>`,
  przod: `<path d="M238 344 C 214 196 292 108 408 108 C 528 108 602 196 578 344 C 574 292 556 246 528 222 C 470 188 344 188 290 222 C 262 246 244 294 238 344 Z" fill="${BRAZ}" ${O(12)}/><path d="M300 190 C 330 152 372 136 408 134 M 452 140 C 490 148 520 170 540 200" fill="none" stroke="${BRAZ_B}" stroke-width="10" stroke-linecap="round"/><path d="M360 116 C 384 128 436 128 460 116" fill="none" stroke="#E8607A" stroke-width="16" stroke-linecap="round"/>`,
  broda: `<path d="M236 396 C 252 430 276 452 300 456 C 344 436 372 440 408 444 C 446 440 474 436 516 456 C 540 452 562 430 580 396 L 590 620 L 226 620 Z" fill="${BRAZ}" opacity=".92"/><path d="M336 476 C 370 458 450 458 484 476 C 492 520 470 552 410 554 C 352 552 328 520 336 476 Z" fill="${SKORA}"/>`,
  wzor: Array.from({length: 26}, (_, i) => { const x = 60 + (i % 5) * 160 + (Math.floor(i / 5) % 2) * 80, y = 760 + Math.floor(i / 5) * 118, o = (i * 67) % 180; return `<g transform="translate(${x} ${y}) rotate(${o})"><path d="M-44 0 C -20 -30 20 -30 44 0 C 20 30 -20 30 -44 0 Z" fill="${i % 3 ? '#1C8F7A' : '#E8486A'}"/><path d="M-36 0 H 36" stroke="#FFF1D0" stroke-width="5"/></g>`; }).join(''),
  dekolt: `<path d="M330 652 L 408 836 L 486 652 L 470 640 C 440 690 376 690 346 640 Z" fill="${SKORA}" ${O(10)}/><path d="M330 646 L 270 700 L 350 800 L 408 836 Z M 486 646 L 546 700 L 466 800 L 408 836 Z" fill="#F2A93B" ${O(10)}/><path d="M408 836 V 1990" ${O(7)}/><path d="M408 910 h2 M408 1010 h2" stroke="#FFF1D0" stroke-width="22" stroke-linecap="round"/>`});

const KRUK = '#2E2447', KRUK_B = '#7A68B8';
/** Karolina (odcinek 5): czarny bob, czerwona szminka, zielona sukienka, złoty naszyjnik. */
export const karolina = osoba({rzesy: true, szminka: '#D6263F', ubranie: '#157A6E', bok: '#7FE0C8', brew: KRUK,
  tyl: `<path d="M212 380 C 186 190 288 96 410 96 C 532 96 628 190 604 380 C 614 470 622 548 600 604 C 562 622 522 614 500 590 L 316 590 C 294 614 254 622 216 604 C 196 548 202 470 212 380 Z" fill="${KRUK}" ${O(12)}/>`,
  przod: `<path d="M236 372 C 214 190 296 112 408 112 C 522 112 604 190 580 372 C 572 320 566 270 556 236 C 470 214 346 214 260 236 C 250 270 244 322 236 372 Z" fill="${KRUK}" ${O(12)}/><path d="M236 366 C 222 430 220 520 236 580 C 262 560 264 500 256 440 Z M 580 366 C 594 430 596 520 580 580 C 554 560 552 500 560 440 Z" fill="${KRUK}" ${O(9)}/><path d="M296 176 C 326 146 366 134 404 132 M 462 140 C 500 150 526 172 540 200" fill="none" stroke="${KRUK_B}" stroke-width="11" stroke-linecap="round"/>`,
  dekolt: `<path d="M262 712 C 300 860 516 860 552 710 C 520 694 492 684 478 676 C 452 730 364 730 336 676 C 318 684 292 696 262 712 Z" fill="${SKORA}" ${O(11)}/><path d="M316 700 C 340 800 474 800 500 698" fill="none" ${O(13)}/><path d="M316 700 C 340 800 474 800 500 698" fill="none" stroke="#FFC95C" stroke-width="6"/><circle cx="408" cy="782" r="17" fill="#FFE15A" ${O(8)}/>`,
  dodatki: `<path d="M236 452 V 490 M 582 452 V 490" ${O(14)}/><path d="M236 452 V 490 M 582 452 V 490" stroke="#FFC95C" stroke-width="5"/><circle cx="236" cy="500" r="12" fill="#FFE15A" ${O(7)}/><circle cx="582" cy="500" r="12" fill="#FFE15A" ${O(7)}/>`});

const KASZTAN = '#A8683A', KASZTAN_B = '#DDA36A';
/** Mama Damiana (odcinek 6): trwała, niebieska bluzka, fartuch. */
export const mama = osoba({rzesy: true, szminka: '#C9445F', brew: '#6E3F1E', ubranie: '#3F73C4', bok: '#A9CBFF',
  tyl: loki([[238, 360, 48], [576, 360, 48], [226, 280, 52], [590, 280, 52], [250, 430, 40], [564, 430, 40]], KASZTAN, KASZTAN_B),
  przod: loki([[256, 214, 48], [560, 214, 48], [296, 152, 54], [518, 152, 54], [364, 116, 58], [450, 116, 58], [326, 190, 38], [404, 176, 42], [484, 190, 38]], KASZTAN, KASZTAN_B),
  dekolt: `<path d="M318 676 L 408 770 L 498 676 L 474 660 C 450 704 364 704 340 660 Z" fill="${SKORA}" ${O(10)}/><path d="M250 860 C 300 836 516 836 566 860 L 610 2000 L 206 2000 Z" fill="#FFF6EE" ${O(11)}/><path d="M256 866 L 320 690 M 560 866 L 496 690" ${O(24)}/><path d="M256 866 L 320 690 M 560 866 L 496 690" stroke="#FFF6EE" stroke-width="10"/><path d="M408 930 C 384 906 352 924 368 956 C 378 976 398 986 408 996 C 418 986 438 976 448 956 C 464 924 432 906 408 930 Z" fill="#E8486A" ${O(8)}/>`});

const SIWY = '#D8D3E4', SIWY_B = '#FFFFFF';
/** Babcia Damiana (odcinek 6): siwy kok, sweter z broszką. Okulary dokłada scena: naGlowie: OKULARY_BABCI. */
export const babcia = osoba({brew: '#9A93AE', szminka: '#C9657A', ubranie: '#8A4F9E', bok: '#D9A8EA',
  tyl: loki([[408, 62, 62], [240, 330, 42], [574, 330, 42], [236, 262, 46], [580, 262, 46]], SIWY, SIWY_B),
  przod: loki([[266, 204, 46], [550, 204, 46], [310, 152, 50], [506, 152, 50], [368, 124, 52], [448, 124, 52]], SIWY, SIWY_B),
  broda: `<path d="M282 398 C 290 406 304 410 316 408 M 534 398 C 526 406 512 410 500 408 M 330 462 C 322 480 322 496 330 508 M 490 462 C 498 480 498 496 490 508" fill="none" stroke="#B8715A" stroke-width="7" stroke-linecap="round"/>`,
  dekolt: `<path d="M318 676 C 340 740 476 740 498 676 L 474 660 C 450 704 364 704 340 660 Z" fill="#FFF6EE" ${O(10)}/><path d="M408 730 V 1990" ${O(8)}/><circle cx="408" cy="850" r="13" fill="#FFE15A" ${O(7)}/><circle cx="408" cy="960" r="13" fill="#FFE15A" ${O(7)}/><path d="M560 800 l 14 -26 14 26 26 6 -20 20 4 28 -24 -14 -24 14 4 -28 -20 -20 Z" fill="#FFC95C" ${O(8)}/>`});

const PIASEK = '#B98542', PIASEK_B = '#F0C98A';
/** Hubert (odcinek 7): przedziałek, wąs i granatowa marynarka na randkę. */
export const hubert = osoba({twarz: 'szeroka', barki: 'szerokie', brew: '#7A5228', ubranie: '#2F4A7C', bok: '#8FB0F0',
  tyl: `<path d="M226 372 C 206 250 260 150 408 150 C 556 150 610 250 590 372 C 596 420 580 440 562 430 L 252 430 C 236 440 220 420 226 372 Z" fill="${PIASEK}" ${O(12)}/>`,
  przod: `<path d="M236 348 C 208 206 270 96 416 92 C 548 90 616 196 580 348 C 576 300 562 262 540 236 C 462 250 376 226 326 160 C 306 210 252 244 236 348 Z" fill="${PIASEK}" ${O(12)}/><path d="M326 160 C 322 140 330 122 346 110" fill="none" ${O(8)}/><path d="M372 134 C 412 112 476 118 520 158 M 400 178 C 440 196 490 204 536 200" fill="none" stroke="${PIASEK_B}" stroke-width="10" stroke-linecap="round"/>`,
  broda: `<path d="M340 480 C 356 448 392 440 410 456 C 428 440 464 448 480 480 C 456 484 430 480 410 470 C 390 480 364 484 340 480 Z" fill="#8A5F2C" ${O(8)}/>`,
  dekolt: `<path d="M322 656 L 408 880 L 494 656 L 474 640 C 446 694 370 694 342 640 Z" fill="#FFF6EE" ${O(10)}/><path d="M326 650 L 236 706 L 268 790 L 232 806 L 408 1010 Z M 490 650 L 580 706 L 548 790 L 584 806 L 408 1010 Z" fill="#3E5F9C" ${O(10)}/><path d="M408 1010 V 1990" ${O(8)}/><circle cx="430" cy="1060" r="13" fill="#FFE15A" ${O(7)}/><path d="M590 900 L 660 890 L 664 926 L 594 936 Z" fill="#E8486A" ${O(8)}/>`});

const MIOD = '#E3A93C', MIOD_B = '#FFE7A0';
/** Była Huberta (odcinek 7): długie fale z przedziałkiem na środku. W kadrze zwykle jako duch: duch(byla(…)) w rysunkach odcinka. */
export const byla = osoba({rzesy: true, szminka: '#D6263F', ubranie: '#B8325A', bok: '#FFB3C8', brew: '#8A5A20',
  tyl: `<path d="M214 360 C 178 176 290 78 410 78 C 540 78 642 186 606 360 C 640 450 612 520 648 600 C 670 680 640 770 590 790 C 540 790 520 740 500 690 L 316 690 C 296 740 276 790 226 790 C 176 770 146 680 168 600 C 204 520 180 450 214 360 Z" fill="${MIOD}" ${O(12)}/><path d="M206 470 C 212 540 176 600 196 690 M 612 470 C 606 540 642 600 622 690 M 236 520 C 240 590 214 640 232 730 M 582 520 C 578 590 604 640 586 730" fill="none" stroke="${MIOD_B}" stroke-width="10" stroke-linecap="round"/>`,
  przod: `<path d="M236 384 C 206 200 300 98 408 100 C 520 98 612 200 580 384 C 572 300 510 250 408 154 C 306 250 246 300 236 384 Z" fill="${MIOD}" ${O(12)}/><path d="M300 190 C 326 158 356 140 384 132 M 440 134 C 476 146 506 170 524 200" fill="none" stroke="${MIOD_B}" stroke-width="10" stroke-linecap="round"/>`,
  dekolt: `<path d="M240 730 C 290 850 526 850 576 730 C 530 700 494 688 476 676 C 452 730 364 730 340 676 C 322 688 286 700 240 730 Z" fill="${SKORA}" ${O(11)}/>`});

/** Kelner (odcinek 7): ulizane włosy, wąsik, kamizelka i mucha. Nic go nie rusza. */
export const kelner = osoba({brew: '#1F1830', ubranie: '#2A2238', bok: '#8E7FC0',
  przod: `<path d="M242 330 C 222 190 300 118 408 118 C 520 118 596 190 574 330 C 566 270 540 226 500 206 C 440 196 376 196 316 206 C 276 226 250 270 242 330 Z" fill="#241A36" ${O(12)}/><path d="M318 176 C 350 152 392 146 420 148 M 452 152 C 484 158 510 174 528 196" fill="none" stroke="#8E7FC0" stroke-width="9" stroke-linecap="round"/>`,
  broda: `<path d="M350 474 C 372 456 398 458 408 466 C 420 458 446 456 468 474 C 442 474 424 476 408 474 C 394 476 372 474 350 474 Z" fill="#241A36" ${O(6)}/>`,
  dekolt: `<path d="M322 656 L 408 980 L 494 656 L 474 640 C 446 690 370 690 342 640 Z" fill="#FFF6EE" ${O(10)}/><path d="M408 760 h2 M408 840 h2 M408 920 h2" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M400 700 L 330 664 C 318 690 318 720 330 744 Z M 416 700 L 486 664 C 498 690 498 720 486 744 Z" fill="${INK}" ${O(8)}/><circle cx="408" cy="702" r="16" fill="${INK}"/>`});

const LEN = '#F5CE5A', LEN_B = '#FFF3B8';
/** Magda (odcinek 8): wysoki kucyk, grzywka, różowy sweter z białym kołnierzykiem. */
export const magda = osoba({rzesy: true, szminka: '#E8486A', ubranie: '#F27A9E', bok: '#FFD6E2', brew: '#B07A1E',
  tyl: `<path d="M470 96 C 560 20 690 60 706 190 C 722 300 690 380 716 470 C 660 470 610 430 604 360 C 596 270 560 190 470 170 Z" fill="${LEN}" ${O(12)}/><path d="M560 110 C 640 120 660 220 654 320 C 650 370 664 410 676 436" fill="none" stroke="${LEN_B}" stroke-width="11" stroke-linecap="round"/><path d="M230 380 C 208 230 290 120 410 120 C 530 120 606 230 586 380 L 560 470 L 256 470 Z" fill="${LEN}" ${O(12)}/>`,
  przod: `<path d="M241 247 C 263 160 327 108 408 108 C 489 108 553 160 575 247 C 570 240 563 232 556 226 C 520 234 494 222 470 206 C 440 228 400 230 372 210 C 344 230 300 238 262 226 C 254 232 247 240 241 247 Z" fill="${LEN}" ${O(12)}/><path d="M300 168 C 330 142 366 132 402 130 M 452 136 C 486 144 514 162 532 188" fill="none" stroke="${LEN_B}" stroke-width="10" stroke-linecap="round"/><path d="M448 128 C 436 104 456 84 478 92 C 500 84 522 104 510 128 C 498 150 460 150 448 128 Z" fill="#E3213F" ${O(9)}/>`,
  dekolt: `<path d="M322 672 L 408 770 L 494 672 L 474 656 C 450 704 366 704 342 656 Z" fill="${SKORA}" ${O(10)}/><path d="M328 664 L 262 712 L 322 800 L 408 770 Z M 488 664 L 554 712 L 494 800 L 408 770 Z" fill="#FFF6EE" ${O(10)}/><path d="M408 960 C 384 934 350 954 368 988 C 378 1008 398 1020 408 1030 C 418 1020 438 1008 448 988 C 466 954 432 934 408 960 Z" fill="#FFF6EE" ${O(8)}/>`,
  dodatki: `<circle cx="238" cy="462" r="13" fill="#FFF6EE" ${O(7)}/><circle cx="578" cy="462" r="13" fill="#FFF6EE" ${O(7)}/>`});

/** Pies Damiana i bohaterki: siedzi przodem, stopy na y = 0, wysokość ok. 420, środek x = 0. zaslania: łapa na oczach, patrz: [x, y]. */
export const pies = ({patrz = [0, 0], zaslania = false, jezyk = false, ogon = 0} = {}) => `<g><path d="M96 -60 C 150 -70 ${(186 + ogon).toFixed(0)} -120 ${(176 + ogon).toFixed(0)} -168 C 150 -160 120 -120 88 -110 Z" fill="#B9763F" ${O(10)}/><path d="M-96 0 C -120 -120 -90 -230 0 -236 C 90 -230 120 -120 96 0 Z" fill="#B9763F" ${O(11)}/><path d="M-46 -10 C -60 -110 -40 -190 0 -190 C 40 -190 60 -110 46 -10 Z" fill="#FFF1DE"/><path d="M-100 0 C -104 -40 -36 -40 -34 0 Z M 100 0 C 104 -40 36 -40 34 0 Z" fill="#FFF1DE" ${O(9)}/>
  <path d="M-96 -196 C -30 -168 30 -168 96 -196 L 88 -160 C 40 -138 -40 -138 -88 -160 Z" fill="#E3213F" ${O(9)}/><path d="M-112 -330 C -108 -420 -50 -444 0 -444 C 50 -444 108 -420 112 -330 C 114 -250 66 -196 0 -196 C -66 -196 -114 -250 -112 -330 Z" fill="#B9763F" ${O(11)}/><path d="M-36 -440 C -20 -380 -40 -320 -58 -280 C -50 -220 50 -220 58 -280 C 40 -320 20 -380 36 -440 Z" fill="#FFF1DE"/>
  <path d="M-92 -412 C -150 -420 -186 -350 -168 -270 C -140 -262 -110 -300 -104 -350 Z M 92 -412 C 150 -420 186 -350 168 -270 C 140 -262 110 -300 104 -350 Z" fill="#7A4524" ${O(11)}/><ellipse cx="-46" cy="-334" rx="25" ry="28" fill="#FFF9F0" ${O(8)}/><ellipse cx="46" cy="-334" rx="25" ry="28" fill="#FFF9F0" ${O(8)}/><circle cx="${-46 + patrz[0]}" cy="${-332 + patrz[1]}" r="13" fill="${INK}"/><circle cx="${46 + patrz[0]}" cy="${-332 + patrz[1]}" r="13" fill="${INK}"/>
  <path d="M-26 -292 C -24 -308 24 -308 26 -292 C 24 -272 8 -264 0 -264 C -8 -264 -24 -272 -26 -292 Z" fill="${INK}"/><path d="M0 -264 V -248 C -10 -232 -34 -234 -40 -248 M 0 -248 C 10 -232 34 -234 40 -248" fill="none" ${O(8)}/>${jezyk ? `<path d="M-14 -240 C -16 -206 16 -206 14 -240 Z" fill="#FF7A9A" ${O(7)}/>` : ''}
  ${zaslania ? `<path d="M-140 -120 C -150 -230 -110 -330 -30 -350 C 20 -362 70 -350 74 -326 C 76 -300 20 -296 -20 -290 C -60 -270 -70 -190 -72 -110 Z" fill="#B9763F" ${O(11)}/><path d="M44 -350 V -308 M 18 -356 V -306" ${O(6)}/>` : ''}</g>`;
