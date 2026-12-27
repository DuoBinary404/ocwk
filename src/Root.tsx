import {Composition, Folder, Still} from 'remotion';
import {Film, Okladka} from './Film';
import {ODCINKI} from './odcinki';

export const Root = () => (
  <>
    {Object.entries(ODCINKI).map(([id, {os}]) => (
      <Folder key={id} name={id}>
        <Composition id={id} component={Film} defaultProps={{id}} durationInFrames={os.klatek} fps={os.fps} width={1080} height={1920} />
        <Still id={`${id}-okladka`} component={Okladka} defaultProps={{id}} width={1080} height={1920} />
      </Folder>
    ))}
  </>
);
