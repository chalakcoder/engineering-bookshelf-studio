import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, HEAD, Scene, drift, prog, sceneTiming, spot} from '../common';
import {a} from '../scenes-ch8/kit';

export {Box, T, B, M, Overlay, Wire, Tag, pulse, a, lit} from '../scenes-ch8/kit';
export {In, SBox, Packet} from '../scenes-ch11/kit';

export const cues = (n: number) => sceneTiming(n, 12).cues;

export const S12: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={12} {...p} />;

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Dims to `to` once the narration has moved on to `next`. */
export const dimAfter = (f: number, next: number | undefined, to = 0.55) => (next === undefined || f < next ? 1 : f < next + 15 ? 1 - ((f - next) / 15) * (1 - to) : to);

/** Small event block (HTML), appears at `at`, glows at `hot`. */
export const Ev: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  at: number;
  hot?: number;
  color?: string;
  bg?: string;
  size?: number;
  seed?: number;
  op?: number;
  children: React.ReactNode;
}> = ({x, y, w = 84, h = 84, at, hot, color = C.blue, bg, size = 32, seed = 0, op = 1, children}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 12);
  const s = hot !== undefined ? spot(f, hot, 0) : spot(f, at, 0);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y + drift(f, seed, 2),
        width: w,
        height: h,
        boxSizing: 'border-box',
        borderRadius: 14,
        border: `4px solid ${color}`,
        backgroundColor: bg ?? '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: MONO,
        fontWeight: 600,
        fontSize: size,
        color,
        opacity: p * op,
        transform: `scale(${(0.6 + 0.4 * p) * (1 + s * 0.12)})`,
        boxShadow: `0 0 0 ${8 * s}px ${a(color, 0.3)}`,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </div>
  );
};

/** Absolute-positioned fade-in wrapper. */
export const At: React.FC<{x: number; y: number; at: number; op?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({x, y, at, op = 1, style, children}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 14);
  return <div style={{position: 'absolute', left: x, top: y, opacity: p * op, transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: 'left center', ...style}}>{children}</div>;
};

/** Big number/label used inside cards. */
export const Big: React.FC<{color?: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({color = C.ink, size = 64, style, children}) => (
  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.05, ...style}}>{children}</div>
);
