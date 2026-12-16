import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing, Freeze} from 'remotion';
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as loadMont} from '@remotion/google-fonts/Montserrat';
import {C, BRAND, SAFE, TEXT, Lang} from './brand';

const playfair = loadPlayfair('italic', {weights: ['600'], subsets: ['latin']}).fontFamily;
const mont = loadMont('normal', {weights: ['600', '800'], subsets: ['latin']}).fontFamily;
const FPS = 30;
const f = (s: number) => Math.round(s * FPS);

// Word = [text, sourceStart, sourceEnd, highlight?]
type Cap = [string, number, number, boolean?];
type Seg = {from: number; to: number; zoom: [number, number]; origin: string; whip?: boolean; caps: Cap[]};

// Source-time cut list (seconds in IMG_0422)
const SEGS: Seg[] = [
  {from: 12.32, to: 14.88, zoom: [1.0, 1.1], origin: '45% 40%', caps: []}, // Hook A
  {from: 0.92, to: 5.64, zoom: [1.05, 1.15], origin: '44% 42%', caps: [
    ['Miren,', 0.92, 1.44], ['les hago un pequeño', 1.44, 2.18], ['CLOSE-UP', 2.18, 3.04, true],
    ['para que puedan ver', 3.04, 4.16], ['cómo se me ve', 4.16, 5.22], ['EL TONO', 5.22, 5.64, true]]},
  {from: 5.88, to: 9.26, zoom: [1.05, 1.09], origin: '50% 45%', whip: true, caps: [
    ['Este es', 5.88, 6.66], ['HIDRATANTE', 6.66, 7.46, true], ['MATE', 7.46, 7.84, true],
    ['en el tono', 7.84, 8.74], ['Nº 7', 8.74, 9.26, true]]},
  {from: 14.88, to: 16.38, zoom: [1.0, 1.06], origin: '48% 40%', caps: [
    ['y sobre todo', 14.88, 15.52], ['para mi MAQUILLAJE', 15.52, 16.38]]},
  {from: 17.3, to: 18.13, zoom: [1.03, 1.05], origin: '48% 40%', caps: [['Perfecto.', 17.54, 18.13]]},
];
const EN: Record<string, string> = {
  'Miren,': 'Look,', 'les hago un pequeño': "here's a quick", 'CLOSE-UP': 'CLOSE-UP',
  'para que puedan ver': 'so you can see', 'cómo se me ve': 'how it looks on me', 'EL TONO': 'THE SHADE',
  'Este es': 'This is the', 'HIDRATANTE': 'HYDRATING', 'MATE': 'MATTE', 'en el tono': 'in shade', 'Nº 7': 'NO. 7',
  'y sobre todo': 'and especially', 'para mi MAQUILLAJE': 'for my MAKEUP', 'Perfecto.': 'Perfect.',
};
const END = f(1.9);
const starts: number[] = [];
let acc = 0;
for (const s of SEGS) { starts.push(acc); acc += f(s.to - s.from); }
const VIDEO_LEN = acc;
export const TOTAL = VIDEO_LEN + END;

const Caption: React.FC<{text: string; hl?: boolean}> = ({text, hl}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 14, stiffness: 220}});
  const words = text.split(' ');
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: SAFE.bottom + 60}}>
      <div style={{transform: `scale(${0.85 + 0.15 * s})`, opacity: s, fontFamily: mont, fontWeight: 800, fontSize: 74,
        textAlign: 'center', padding: `0 ${SAFE.side}px`, lineHeight: 1.1, letterSpacing: -0.5,
        textShadow: '0 3px 14px rgba(43,27,30,0.55)'}}>
        {words.map((w, i) => {
          const key = hl || /^[A-ZÁÉÍÓÚÑº0-9-]{2,}$/.test(w) && w === w.toUpperCase();
          return <span key={i} style={key
            ? {color: C.ivory, background: C.berry, padding: '2px 16px', borderRadius: 10, margin: '0 6px', display: 'inline-block'}
            : {color: '#FFFFFF', margin: '0 6px'}}>{w}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

const Shot: React.FC<{seg: Seg; len: number; lang: Lang; src: string}> = ({seg, len, lang, src}) => {
  const frame = useCurrentFrame();
  const z = interpolate(frame, [0, len], seg.zoom, {easing: Easing.inOut(Easing.cubic), extrapolateRight: 'clamp'});
  const snap = interpolate(frame, [0, 5], [1.04, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  const whipX = seg.whip ? interpolate(frame, [0, 6], [140, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}) : 0;
  const blur = seg.whip ? interpolate(frame, [0, 6], [14, 0], {extrapolateRight: 'clamp'}) : 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: C.cocoa}}>
      <AbsoluteFill style={{transform: `translateX(${whipX}px) scale(${z * snap})`, transformOrigin: seg.origin, filter: blur ? `blur(${blur}px)` : undefined}}>
        <OffthreadVideo src={staticFile(src)} startFrom={f(seg.from)} endAt={f(seg.to)} style={{width: '100%', height: '100%'}} />
      </AbsoluteFill>
      {seg.caps.map(([t, a, b, hl], i) => (
        <Sequence key={i} from={f(a - seg.from)} durationInFrames={Math.max(1, f(b - a))} layout="none">
          <Caption text={lang === 'en' ? EN[t] ?? t : t} hl={hl} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const Hook: React.FC<{lang: Lang}> = ({lang}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = spring({frame, fps, config: {damping: 16}});
  const b = spring({frame: frame - 8, fps, config: {damping: 12, stiffness: 180}});
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: SAFE.top + 40}}>
      <div style={{textAlign: 'center', textShadow: '0 4px 18px rgba(43,27,30,0.5)'}}>
        <div style={{fontFamily: playfair, fontStyle: 'italic', fontWeight: 600, fontSize: 92, color: C.ivory,
          opacity: a, transform: `translateY(${(1 - a) * 30}px)`}}>{TEXT[lang].hook1}</div>
        <div style={{fontFamily: mont, fontWeight: 800, fontSize: 120, letterSpacing: 2, marginTop: 8,
          transform: `scale(${0.6 + 0.4 * Math.max(0, b)})`, opacity: Math.max(0, b)}}>
          <span style={{background: C.berry, color: C.ivory, padding: '4px 28px', borderRadius: 14}}>{TEXT[lang].hook2}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC<{lang: Lang}> = ({lang}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const bg = interpolate(frame, [0, 8], [0, 0.9], {extrapolateRight: 'clamp'});
  const s = (d: number) => spring({frame: frame - d, fps, config: {damping: 16}});
  const line = interpolate(frame, [10, 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{backgroundColor: `rgba(247,241,236,${bg})`, justifyContent: 'center', alignItems: 'center', padding: SAFE.side}}>
      <Img src={staticFile('wordmark.png')} style={{width: 760, opacity: s(2), transform: `translateY(${(1 - s(2)) * 24}px)`}} alt={BRAND} />
      <div style={{width: 360 * line, height: 14, background: C.orange, marginTop: 26, alignSelf: 'center'}} />
      <div style={{fontFamily: playfair, fontStyle: 'italic', fontWeight: 600, fontSize: 64, color: C.cocoa, marginTop: 60, opacity: s(8), textAlign: 'center'}}>{TEXT[lang].product}</div>
      <div style={{fontFamily: mont, fontWeight: 800, fontSize: 56, color: C.berry, marginTop: 18, letterSpacing: 4, opacity: s(12)}}>{TEXT[lang].shade.toUpperCase()}</div>
      <div style={{fontFamily: mont, fontWeight: 600, fontSize: 40, color: C.ivory, background: C.cocoa, marginTop: 70, padding: '22px 44px', borderRadius: 999, opacity: s(18), transform: `scale(${0.9 + 0.1 * s(18)})`}}>{TEXT[lang].cta}</div>
    </AbsoluteFill>
  );
};

export type ReelProps = {lang: Lang; graded: boolean};
export const Reel: React.FC<ReelProps> = ({lang, graded}) => {
  const src = graded ? 'graded.mp4' : 'ungraded.mp4';
  return (
  <AbsoluteFill style={{backgroundColor: C.cocoa}}>
    {SEGS.map((seg, i) => {
      const len = f(seg.to - seg.from);
      return <Sequence key={i} from={starts[i]} durationInFrames={len}><Shot seg={seg} len={len} lang={lang} src={src} /></Sequence>;
    })}
    <Sequence from={0} durationInFrames={starts[1]}><Hook lang={lang} /></Sequence>
    <Sequence from={VIDEO_LEN} durationInFrames={END}>
      <Freeze frame={f(SEGS[4].to - SEGS[4].from) - 1}><Shot seg={{...SEGS[4], caps: []}} len={f(SEGS[4].to - SEGS[4].from)} lang={lang} src={src} /></Freeze>
      <EndCard lang={lang} />
    </Sequence>
  </AbsoluteFill>
);
};
