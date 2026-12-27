import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {loadFont as titan} from '@remotion/google-fonts/TitanOne';
import {loadFont as rubik} from '@remotion/google-fonts/Rubik';
import {definicje} from '../silnik/rysunki';
import {ODCINKI} from './odcinki';

titan('normal', {subsets: ['latin', 'latin-ext']});
rubik('normal', {weights: ['500', '600', '700', '800'], subsets: ['latin', 'latin-ext']});

// Rysunki są tekstem HTML i SVG. Każda klatka to czysta funkcja numeru klatki; definicje(f) niosą drganie kreski.
const Plansza = ({html, f}: {html: string; f: number}) => <AbsoluteFill style={{background: '#0B0620', overflow: 'hidden', fontFamily: 'Rubik'}} dangerouslySetInnerHTML={{__html: definicje(f) + html}} />;

export const Film = ({id}: {id: string}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Plansza html={ODCINKI[id].klatka(f)} f={f} />
      <Audio src={staticFile(`miks/${id}.m4a`)} />
    </AbsoluteFill>
  );
};
export const Okladka = ({id}: {id: string}) => <Plansza html={ODCINKI[id].okladka()} f={4} />;
