import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, Scene, drift, prog, sceneTiming, spot} from '../common';

export {Box, T, B, M, Overlay, Wire, Tag, pulse, a, lit} from '../scenes-ch8/kit';
export {In, SBox, Packet} from '../scenes-ch11/kit';

export const cues = (n: number) => sceneTiming(n, 14).cues;

export const S14: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={14} {...p} />;

/** Simple person glyph (head + shoulders) for SVG. */
export const Person: React.FC<{x: number; y: number; s?: number; color?: string; op?: number}> = ({x, y, s = 1, color = C.ink, op = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <circle cx={0} cy={-22} r={16} fill={color} />
    <path d="M -28 26 Q -28 -2 0 -2 Q 28 -2 28 26 Z" fill={color} />
  </g>
);

/** A stamp (e.g. REJECTED) that slams in at `at`. */
export const Stamp: React.FC<{at: number; color?: string; size?: number; rot?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({at, color = C.bad, size = 56, rot = -8, style, children}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 10);
  const s = 1.6 - 0.6 * p;
  return (
    <div
      style={{
        position: 'absolute',
        opacity: p,
        transform: `rotate(${rot}deg) scale(${s})`,
        border: `6px solid ${color}`,
        color,
        borderRadius: 16,
        padding: '6px 22px',
        fontFamily: HEAD,
        fontWeight: 700,
        fontSize: size,
        letterSpacing: 3,
        backgroundColor: 'rgba(255,255,255,0.9)',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Pill-shaped chip that lights up when spoken and dims once `next` is spoken. */
export const Chip: React.FC<{at: number; next?: number; color?: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({at, next, color = C.blue, size = 34, style, children}) => {
  const f = useCurrentFrame();
  const s = spot(f, at, 0.15);
  const dim = next !== undefined && f > next ? 0.6 : 1;
  return (
    <div
      style={{
        display: 'inline-block',
        opacity: prog(f, at, 14) * dim,
        transform: `translateY(${drift(f, at % 7, 3)}px) scale(${1 + s * 0.06})`,
        border: `4px solid ${color}`,
        borderRadius: 999,
        padding: '8px 26px',
        fontFamily: MONO,
        fontWeight: 600,
        fontSize: size,
        color,
        backgroundColor: '#fff',
        boxShadow: s > 0 ? `0 0 0 ${8 * s}px ${color}44` : undefined,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export {C};
