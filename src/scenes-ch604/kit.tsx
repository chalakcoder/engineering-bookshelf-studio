import React from 'react';
import {BODY, C, HEAD, MONO, Scene, prog, sceneTiming, spot} from '../common';
// Read-only reuse of the Part 1 / Chapter 6 overview primitives.
export {At, Box, Cell, Check, Chip, Cross, Crown, Layer, LoopPacket, Mono, Packet, Seg, Wire, emph} from '../scenes-ch6/kit';
export {Bar, Msg, Note, Ring, Slot, lit, pulse, tick} from '../scenes-ch601/kit';

export const PART = 604;
export const cues = (n: number) => sceneTiming(n, PART).cues;
export const frames = (n: number) => sceneTiming(n, PART).frames;

export const S604: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={PART} {...p} />;

/** Colour for a cart version: v6 old, v7 current, v8 newest. */
export const verCol = (v: number) => (v <= 6 ? C.muted : v === 7 ? C.blue : C.good);

/** Version badge such as "v7". */
export const Ver: React.FC<{v: number | string; color?: string; size?: number; strike?: boolean; s?: number; style?: React.CSSProperties}> = ({v, color, size = 34, strike, s = 0, style}) => {
  const col = color ?? (typeof v === 'number' ? verCol(v) : C.blue);
  return (
    <span
      style={{
        display: 'inline-block',
        fontFamily: MONO,
        fontWeight: 600,
        fontSize: size,
        color: '#fff',
        backgroundColor: col,
        borderRadius: 12,
        padding: '4px 14px',
        textDecoration: strike ? 'line-through' : undefined,
        transform: `scale(${1 + 0.1 * s})`,
        boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${col}55` : undefined,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {typeof v === 'number' ? `v${v}` : v}
    </span>
  );
};

/** A replica node card: big name, a status line and an optional version badge. */
export const Rep: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  name: string;
  v?: number | string | null;
  vStrike?: boolean;
  status?: React.ReactNode;
  statusColor?: string;
  color?: string;
  p?: number;
  s?: number;
  dim?: number;
  down?: number;
  dashed?: boolean;
  bob?: number;
  vs?: number;
  size?: number;
}> = ({x, y, w = 300, h = 150, name, v, vStrike, status, statusColor = C.muted, color = C.blue, p = 1, s = 0, dim = 0, down = 0, dashed, bob = 0, vs = 0, size = 52}) => {
  const border = down > 0.5 ? C.bad : s > 0.05 ? color : C.line;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        boxSizing: 'border-box',
        padding: '14px 22px',
        borderRadius: 24,
        backgroundColor: down > 0.5 ? '#F1EFEA' : C.card,
        border: `4px ${dashed ? 'dashed' : 'solid'} ${border}`,
        borderLeft: `12px ${dashed ? 'dashed' : 'solid'} ${down > 0.5 ? C.bad : color}`,
        boxShadow: `0 14px 40px rgba(20,24,33,0.08)${s > 0 ? `, 0 0 0 ${8 * s}px ${color}44` : ''}`,
        opacity: p * (1 - 0.5 * dim),
        transform: `translateY(${(1 - p) * 24 + bob}px) scale(${1 + 0.04 * s})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}
    >
      <div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.05, color: down > 0.5 ? C.muted : C.ink}}>{name}</div>
        {status !== undefined && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: statusColor, marginTop: 4, whiteSpace: 'nowrap'}}>{status}</div>}
      </div>
      {v !== undefined && v !== null && <Ver v={v} strike={vStrike} s={vs} size={38} />}
    </div>
  );
};

/** Pill banner with a strong colour (for verdicts like "2 OKs ≥ w"). */
export const Verdict: React.FC<{x: number; y: number; p: number; color?: string; size?: number; s?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({
  x,
  y,
  p,
  color = C.good,
  size = 40,
  s = 0,
  children,
  style,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      opacity: p,
      transform: `translateY(${(1 - p) * 20}px) scale(${1 + 0.04 * s})`,
      fontFamily: HEAD,
      fontWeight: 700,
      fontSize: size,
      color: '#fff',
      backgroundColor: color,
      borderRadius: 18,
      padding: '10px 26px',
      whiteSpace: 'nowrap',
      boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${color}44` : '0 10px 30px rgba(20,24,33,0.12)',
      ...style,
    }}
  >
    {children}
  </div>
);

/** Panel frame with a mono caption on top. */
export const Panel: React.FC<{x: number; y: number; w: number; h: number; label?: string; color?: string; p?: number; s?: number; dim?: number; children?: React.ReactNode; bg?: string}> = ({
  x,
  y,
  w,
  h,
  label,
  color = C.blue,
  p = 1,
  s = 0,
  dim = 0,
  children,
  bg = 'rgba(255,255,255,0.55)',
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      boxSizing: 'border-box',
      borderRadius: 28,
      border: `4px solid ${s > 0.05 ? color : C.line}`,
      backgroundColor: bg,
      opacity: p * (1 - 0.4 * dim),
      boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${color}33` : undefined,
    }}
  >
    {label && (
      <div style={{position: 'absolute', left: 26, top: -24, backgroundColor: C.bg, padding: '0 12px', fontFamily: MONO, fontWeight: 600, fontSize: 32, color, letterSpacing: 1}}>{label}</div>
    )}
    {children}
  </div>
);

/** Item chip for the shopping cart. */
export const Item: React.FC<{t: string; color?: string; strike?: boolean; ghost?: boolean; size?: number; p?: number; s?: number}> = ({t, color = C.ink, strike, ghost, size = 32, p = 1, s = 0}) => (
  <span
    style={{
      display: 'inline-block',
      fontFamily: BODY,
      fontWeight: 700,
      fontSize: size,
      color: ghost ? C.muted : color,
      backgroundColor: ghost ? 'transparent' : '#fff',
      border: `3px ${ghost ? 'dashed' : 'solid'} ${strike ? C.bad : color === C.ink ? C.line : color}`,
      borderRadius: 14,
      padding: '4px 16px',
      textDecoration: strike ? 'line-through' : undefined,
      opacity: p,
      transform: `scale(${1 + 0.08 * s})`,
      whiteSpace: 'nowrap',
    }}
  >
    {t}
  </span>
);

export const fade = (frame: number, at: number, len = 18) => prog(frame, at, len);
export const glow = (frame: number, at: number, rest = 0.15) => spot(frame, at, rest);
