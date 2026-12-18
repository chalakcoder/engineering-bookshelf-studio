import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, Scene, drift, prog, sceneTiming, spot} from '../common';

export {Label, Mono} from '../scenes-ch2/kit';
export {Chip} from '../scenes-ch5/kit';

export const cues = (n: number) => sceneTiming(n, 8).cues;

export const S8: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={8} {...p} />;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Fade-in at `at`, emphasis bump when spoken, dims a little once the narration moves on at `next`. */
export const lit = (frame: number, at: number, next?: number, hot?: number) => {
  const h = hot ?? at;
  const s = spot(frame, h, 0.2);
  const pre = hot !== undefined ? interpolate(frame, [h, h + 10], [0.45, 1], clamp) : 1;
  const d = next !== undefined ? interpolate(frame, [next, next + 15], [1, 0.6], clamp) : 1;
  return {s, o: prog(frame, at, 16) * d * pre, p: prog(frame, at, 18)};
};

/** Alpha hex helper. */
export const a = (col: string, v: number) => col + Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0');

/** Absolutely positioned card that appears at `at`, glows when spoken and keeps breathing. */
export const Box: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  at: number;
  next?: number;
  hot?: number;
  color?: string;
  bg?: string;
  seed?: number;
  dy?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({x, y, w, h, at, next, hot, color = C.blue, bg = C.card, seed = 0, dy = 30, style, children}) => {
  const frame = useCurrentFrame();
  const {s, o, p} = lit(frame, at, next, hot);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        boxSizing: 'border-box',
        backgroundColor: bg,
        borderRadius: 24,
        border: `4px solid ${color}`,
        padding: '18px 24px',
        opacity: o,
        transform: `translateY(${(1 - p) * dy + drift(frame, seed, 4)}px) scale(${1 + s * 0.04})`,
        boxShadow: `0 0 0 ${8 * s}px ${a(color, 0.3)}, 0 14px 40px rgba(20,24,33,0.08)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Card title (≥ 44 px). */
export const T: React.FC<{color?: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({color = C.ink, size = 44, style, children}) => (
  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.1, ...style}}>{children}</div>
);

/** Body line (≥ 36 px). */
export const B: React.FC<{color?: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({color = C.ink, size = 36, style, children}) => (
  <div style={{fontSize: size, color, lineHeight: 1.25, ...style}}>{children}</div>
);

/** Mono line (≥ 30 px). */
export const M: React.FC<{color?: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({color = C.muted, size = 30, style, children}) => (
  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: size, color, letterSpacing: 0.5, ...style}}>{children}</div>
);

/** Full-frame SVG overlay for arrows and packets. */
export const Overlay: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
    {children}
  </svg>
);

/** Arrow drawn from (x1,y1) to (x2,y2) starting at `at`; with `flow`, packets keep travelling along it. */
export const Wire: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  at: number;
  color?: string;
  flow?: boolean;
  dashed?: boolean;
  width?: number;
  head?: boolean;
  period?: number;
  stop?: number;
  opacity?: number;
}> = ({x1, y1, x2, y2, at, color = C.ink, flow = false, dashed = false, width = 6, head = true, period = 50, stop = 1, opacity = 1}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, at, 20) * stop;
  if (p <= 0) return null;
  const ex = x1 + (x2 - x1) * p;
  const ey = y1 + (y2 - y1) * p;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hs = 20;
  const pts = [
    [ex, ey],
    [ex - hs * Math.cos(ang - 0.45), ey - hs * Math.sin(ang - 0.45)],
    [ex - hs * Math.cos(ang + 0.45), ey - hs * Math.sin(ang + 0.45)],
  ]
    .map((q) => q.join(','))
    .join(' ');
  const dots = flow && p >= 0.99 ? [0, 0.5].map((k) => ((frame - at) / period + k) % 1) : [];
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dashed ? '14 12' : undefined} />
      {head && <polygon points={pts} fill={color} />}
      {dots.map((d, i) => (
        <circle key={i} cx={x1 + (x2 - x1) * d} cy={y1 + (y2 - y1) * d} r={10} fill={color} stroke="#fff" strokeWidth={3} />
      ))}
    </g>
  );
};

/** Small round-cornered tag. */
export const Tag: React.FC<{color: string; bg?: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({color, bg, size = 30, style, children}) => (
  <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 600, fontSize: size, color: bg ? color : '#fff', backgroundColor: bg ?? color, borderRadius: 10, padding: '4px 14px', whiteSpace: 'nowrap', ...style}}>
    {children}
  </span>
);

/** Pulsing value 0..1 for "alive" indicators. */
export const pulse = (frame: number, speed = 18) => 0.5 + 0.5 * Math.sin(frame / speed);
