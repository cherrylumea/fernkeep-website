import {Composition} from 'remotion';
import {Reel, TOTAL} from './Reel';
const base = {component: Reel, durationInFrames: TOTAL, fps: 30, width: 1080, height: 1920} as const;
export const RemotionRoot = () => (
  <>
    <Composition id="Reel" {...base} defaultProps={{lang: 'es' as const, graded: true}} />
    <Composition id="ReelEN" {...base} defaultProps={{lang: 'en' as const, graded: false}} />
  </>
);
