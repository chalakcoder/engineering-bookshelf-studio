import React from 'react';
import {AbsoluteFill, Easing, getInputProps, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {loadFont as loadHead} from '@remotion/google-fonts/SpaceGrotesk';
import {loadFont as loadBody} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/IBMPlexMono';
import timing from './timing.json';
import timing2 from './timing-ch2.json';
import timing3 from './timing-ch3.json';
import timing4 from './timing-ch4.json';
import timing5 from './timing-ch5.json';
import hi1 from './timing-hi/ch1.json';
import hi2 from './timing-hi/ch2.json';
import hi3 from './timing-hi/ch3.json';
import hi4 from './timing-hi/ch4.json';
import hi5 from './timing-hi/ch5.json';
import hi6 from './timing-hi/ch6.json';
import hi7 from './timing-hi/ch7.json';
import hi8 from './timing-hi/ch8.json';
import hi9 from './timing-hi/ch9.json';
import hi10 from './timing-hi/ch10.json';
import hi11 from './timing-hi/ch11.json';
import hi12 from './timing-hi/ch12.json';
import hi13 from './timing-hi/ch13.json';
import hi14 from './timing-hi/ch14.json';
import hi601 from './timing-hi/ch601.json';
import hi602 from './timing-hi/ch602.json';
import hi603 from './timing-hi/ch603.json';
import hi604 from './timing-hi/ch604.json';
import hi401 from './timing-hi/ch401.json';
import hi402 from './timing-hi/ch402.json';
import hi403 from './timing-hi/ch403.json';
import hi404 from './timing-hi/ch404.json';

export const HEAD = loadHead('normal', {weights: ['500', '700'], subsets: ['latin']}).fontFamily;
export const BODY = loadBody('normal', {weights: ['400', '600', '700'], subsets: ['latin']}).fontFamily;
export const MONO = loadMono('normal', {weights: ['500', '600'], subsets: ['latin']}).fontFamily;

export const C = {
  bg: '#F5F3EC',
  card: '#FFFFFF',
  ink: '#151821',
  muted: '#5F6577',
  line: '#DEDACE',
  blue: '#2350D8',
  blueSoft: '#E3E9FB',
  amber: '#D98E0B',
  amberSoft: '#FBF0DA',
  good: '#178F57',
  goodSoft: '#DDF2E7',
  bad: '#D23F36',
  badSoft: '#FBE3E1',
};

export const FPS = timing.fps;
type SceneTiming = {n: number; audio: string; frames: number; cues: Record<string, number>};
type ChapterTiming = {fps: number; scenes: SceneTiming[]};
/** Narration language for this render: `--props='{"lang":"hi"}'` swaps in Hinglish audio and its timings. Visuals stay English. */
export const LANG: 'en' | 'hi' = (getInputProps() as {lang?: string}).lang === 'hi' ? 'hi' : 'en';
const T_EN = [timing, timing2, timing3, timing4, timing5];
const T_HI = [hi1, hi2, hi3, hi4, hi5];
export const TIMINGS: Record<number, ChapterTiming> = Object.fromEntries((LANG === 'hi' ? T_HI : T_EN).map((t, i) => [i + 1, t as unknown as ChapterTiming]));
// Chapters 6+ are Hinglish-only (the channel went Hinglish-first on 2026-12-07), so they always use Hinglish timings.
const T_HI_ONLY = [hi6, hi7, hi8, hi9, hi10, hi11, hi12, hi13, hi14];
T_HI_ONLY.forEach((t, i) => (TIMINGS[i + 6] = t as unknown as ChapterTiming));
// Deep-dive parts use ids chapter*100 + part (601 = Chapter 6, Part 1).
([[601, hi601], [602, hi602], [603, hi603], [604, hi604], [401, hi401], [402, hi402], [403, hi403], [404, hi404]] as const).forEach(([k, t]) => (TIMINGS[k] = t as unknown as ChapterTiming));
export const chLabel = (ch: number) => (ch >= 100 ? `Ch. ${Math.floor(ch / 100)} · Part ${ch % 100}` : `Ch. ${ch}`);
export const sceneTiming = (n: number, ch = 1): SceneTiming => TIMINGS[ch].scenes[n - 1];

export const ease = Easing.bezier(0.16, 1, 0.3, 1);

/** Pure version of useP for use inside loops. */
export const prog = (frame: number, at: number, len = 18) =>
  interpolate(frame, [at, at + len], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

/** 0→1 progress starting at frame `at` over `len` frames. */
export const useP = (at: number, len = 18) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [at, at + len], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });
};

/** Visible between `from` and `to` (fades in and out). */
export const useWindow = (from: number, to: number, len = 15) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [from, from + len, to - len, to], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

export const Reveal: React.FC<{
  at: number;
  dy?: number;
  dx?: number;
  len?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({at, dy = 30, dx = 0, len = 18, style, children}) => {
  const p = useP(at, len);
  return (
    <div style={{...style, opacity: p, transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px)`}}>
      {children}
    </div>
  );
};

export const Scene: React.FC<{
  n: number;
  kicker: string;
  title: string;
  ch?: number;
  children: React.ReactNode;
}> = ({n, kicker, title, ch = 1, children}) => {
  const t = sceneTiming(n, ch);
  const total = TIMINGS[ch].scenes.length;
  const frame = useCurrentFrame();
  const p = interpolate(frame, [4, 26], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const bar = interpolate(frame, [0, t.frames], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: C.bg, fontFamily: BODY, color: C.ink}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${C.line} 1.6px, transparent 1.6px)`,
          backgroundSize: '44px 44px',
          opacity: 0.55,
        }}
      />
      <div style={{position: 'absolute', left: 120, top: 84, right: 120, opacity: p, transform: `translateY(${(1 - p) * -20}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 600, color: C.blue, letterSpacing: 3}}>
          {String(n).padStart(2, '0')} / {total} · {kicker.toUpperCase()}
        </div>
        <div style={{fontFamily: HEAD, fontSize: 92, fontWeight: 700, lineHeight: 1.05, marginTop: 10, letterSpacing: -1.5}}>
          {title}
        </div>
      </div>
      {children}
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 10, width: `${bar * 100}%`, backgroundColor: C.blue, opacity: 0.85}} />
      <div style={{position: 'absolute', right: 120, bottom: 36, fontFamily: MONO, fontSize: 26, color: C.muted}}>
        The Engineering Bookshelf · DDIA {chLabel(ch)}
      </div>
    </AbsoluteFill>
  );
};

export const Card: React.FC<{style?: React.CSSProperties; children: React.ReactNode}> = ({style, children}) => (
  <div
    style={{
      backgroundColor: C.card,
      borderRadius: 28,
      border: `3px solid ${C.line}`,
      boxShadow: '0 14px 40px rgba(20,24,33,0.08)',
      ...style,
    }}
  >
    {children}
  </div>
);

export const Pill: React.FC<{color: string; bg: string; style?: React.CSSProperties; children: React.ReactNode}> = ({
  color,
  bg,
  style,
  children,
}) => (
  <span
    style={{
      display: 'inline-block',
      padding: '10px 26px',
      borderRadius: 999,
      backgroundColor: bg,
      color,
      fontWeight: 700,
      fontSize: 40,
      ...style,
    }}
  >
    {children}
  </span>
);

/** Small balance-beam glyph used for trade-offs. */
export const Seesaw: React.FC<{tilt: number; size?: number; color?: string}> = ({tilt, size = 220, color = C.ink}) => (
  <svg width={size} height={size * 0.7} viewBox="0 0 200 140">
    <polygon points="100,70 80,130 120,130" fill={color} />
    <g transform={`rotate(${tilt} 100 70)`}>
      <rect x={10} y={62} width={180} height={10} rx={5} fill={color} />
      <circle cx={30} cy={44} r={18} fill={C.blue} />
      <rect x={152} y={26} width={36} height={36} rx={6} fill={C.amber} />
    </g>
  </svg>
);

/** Full-width takeaway banner that slides up near the end of a scene. */
export const Takeaway: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const p = useP(at, 20);
  return (
    <AbsoluteFill style={{opacity: p}}>
      <AbsoluteFill style={{backgroundColor: 'rgba(245,243,236,0.72)'}} />
      <div
        style={{
          position: 'absolute',
          left: 160,
          right: 160,
          top: 430 + (1 - p) * 60,
          padding: '50px 60px',
          borderRadius: 32,
          backgroundColor: C.ink,
          color: '#fff',
          fontFamily: HEAD,
          fontSize: 76,
          fontWeight: 700,
          lineHeight: 1.15,
          textAlign: 'center',
          boxShadow: '0 30px 80px rgba(20,24,33,0.3)',
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Narration-synced emphasis: 0 before `at`, a quick bump to 1 when the line is spoken, then settles to `rest`.
 * Use it to light up the element being talked about (border colour, glow, scale) so slides never go static.
 */
export const spot = (frame: number, at: number, rest = 0.35, len = 40) =>
  frame < at ? 0 : interpolate(frame, [at, at + 8, at + len], [0, 1, rest], {extrapolateRight: 'clamp'});

/** Gentle idle motion (px) so finished slides keep breathing. Different `seed` values drift out of phase. */
export const drift = (frame: number, seed = 0, amp = 6) => Math.sin(frame / 38 + seed * 1.7) * amp;

/** Wraps content and lifts/glows it when the narration reaches `at` (see spot). */
export const Spot: React.FC<{at: number; color?: string; rest?: number; radius?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  at,
  color = C.blue,
  rest = 0,
  radius = 28,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const s = spot(frame, at, rest);
  return (
    <div style={{borderRadius: radius, transform: `scale(${1 + s * 0.035})`, boxShadow: s > 0 ? `0 0 0 ${6 * s}px ${color}55, 0 18px 50px ${color}${Math.round(s * 60).toString(16).padStart(2, '0')}` : undefined, ...style}}>
      {children}
    </div>
  );
};
