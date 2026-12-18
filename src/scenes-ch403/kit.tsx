import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, HEAD, MONO, Scene, drift, prog, sceneTiming, spot} from '../common';
// Read-only reuse of the Chapter 6 Part 1 primitives.
export {Bar, Box, Check, Chip, Cross, Layer, LoopPacket, Note, Packet, Slot, Wire, lit, pulse, tick} from '../scenes-ch601/kit';

export const PART = 403;
export const cues = (n: number) => sceneTiming(n, PART).cues;
export const frames = (n: number) => sceneTiming(n, PART).frames;

export const S403: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={PART} {...p} />;

/** The running example: our shop's orders table. */
export const ORDERS = [
  {id: 101, user: 7, amt: '₹520', date: 'Oct 03'},
  {id: 102, user: 3, amt: '₹90', date: 'Oct 02'},
  {id: 103, user: 7, amt: '₹1,240', date: 'Oct 05'},
  {id: 104, user: 3, amt: '₹310', date: 'Oct 06'},
];

/** Absolutely placed element that appears at `at`, glows when spoken and dims at `next`. */
export const Pop: React.FC<{x: number; y: number; at: number; next?: number; w?: number; h?: number; color?: string; seed?: number; amp?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  x,
  y,
  at,
  next,
  w,
  h,
  color = C.blue,
  seed = 0,
  amp = 0,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const s = spot(frame, at, 0);
  const p = prog(frame, at, 18);
  const dim = next === undefined ? 0 : prog(frame, next, 20);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        opacity: p * (1 - 0.4 * dim),
        transform: `translateY(${(1 - p) * 24 + (amp ? drift(frame, seed, amp) : 0)}px) scale(${1 + 0.035 * s})`,
        boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${color}44` : undefined,
        borderRadius: 20,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** One row of mono cells (a table row / index entry). */
export const TRow: React.FC<{cells: React.ReactNode[]; widths: number[]; color?: string; bg?: string; ink?: string; s?: number; p?: number; head?: boolean; size?: number; strike?: boolean; style?: React.CSSProperties}> = ({
  cells,
  widths,
  color = C.line,
  bg = C.card,
  ink = C.ink,
  s = 0,
  p = 1,
  head,
  size = 32,
  strike,
  style,
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: head ? 52 : 62,
      borderRadius: 12,
      backgroundColor: head ? 'transparent' : bg,
      border: head ? undefined : `3px solid ${s > 0.05 ? color : C.line}`,
      boxShadow: s > 0.02 ? `0 0 0 ${6 * s}px ${color}44` : undefined,
      opacity: p,
      transform: `translateX(${(1 - p) * -30}px) scale(${1 + 0.025 * s})`,
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: head ? 30 : size,
      color: head ? C.muted : ink,
      textDecoration: strike ? 'line-through' : undefined,
      ...style,
    }}
  >
    {cells.map((c, i) => (
      <div key={i} style={{width: widths[i], flexShrink: 0, paddingLeft: 18, boxSizing: 'border-box', whiteSpace: 'nowrap'}}>
        {c}
      </div>
    ))}
  </div>
);

/** A panel: white card with a small mono caption. */
export const Panel: React.FC<{x: number; y: number; w: number; h: number; cap?: React.ReactNode; color?: string; p?: number; s?: number; dim?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({
  x,
  y,
  w,
  h,
  cap,
  color = C.line,
  p = 1,
  s = 0,
  dim = 0,
  style,
  children,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      boxSizing: 'border-box',
      borderRadius: 24,
      backgroundColor: C.card,
      border: `4px solid ${s > 0.05 ? color : C.line}`,
      boxShadow: `0 14px 40px rgba(20,24,33,0.07)${s > 0.02 ? `, 0 0 0 ${8 * s}px ${color}44` : ''}`,
      opacity: p * (1 - 0.4 * dim),
      transform: `translateY(${(1 - p) * 24}px) scale(${1 + 0.02 * s})`,
      padding: '18px 24px',
      ...style,
    }}
  >
    {cap !== undefined && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: color === C.line ? C.muted : color, letterSpacing: 1, marginBottom: 12}}>{cap}</div>}
    {children}
  </div>
);

/** Big headline text in a coloured pill. */
export const Banner: React.FC<{color?: string; size?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({color = C.ink, size = 46, children, style}) => (
  <div style={{display: 'inline-block', fontFamily: HEAD, fontWeight: 700, fontSize: size, color: '#fff', backgroundColor: color, borderRadius: 20, padding: '10px 28px', whiteSpace: 'nowrap', ...style}}>{children}</div>
);

/** Plain text block. */
export const Txt: React.FC<{size?: number; color?: string; mono?: boolean; bold?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({size = 36, color = C.ink, mono, bold = true, style, children}) => (
  <div style={{fontFamily: mono ? MONO : BODY, fontWeight: bold ? (mono ? 600 : 700) : 400, fontSize: size, color, lineHeight: 1.2, ...style}}>{children}</div>
);

/** SVG arrow line drawn with progress p (inside a Layer). */
export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; color?: string; width?: number; dash?: boolean; opacity?: number; head?: boolean}> = ({
  x1,
  y1,
  x2,
  y2,
  p,
  color = C.blue,
  width = 5,
  dash,
  opacity = 1,
  head = true,
}) => {
  if (p <= 0) return null;
  const xe = x1 + (x2 - x1) * p;
  const ye = y1 + (y2 - y1) * p;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const ah = 20;
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={xe} y2={ye} stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash ? '12 10' : undefined} />
      {head && p > 0.97 && (
        <polygon points={`${x2},${y2} ${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)} ${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`} fill={color} />
      )}
    </g>
  );
};

export {BODY, C, HEAD, MONO, drift, prog, spot};
