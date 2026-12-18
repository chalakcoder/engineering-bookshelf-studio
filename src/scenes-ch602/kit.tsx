import React from 'react';
import {BODY, C, HEAD, MONO, Scene, prog, sceneTiming, spot} from '../common';
// Read-only reuse of the Part 1 / Chapter 6 primitives.
export {At, Bar, Box, Cell, Check, Chip, Cross, Crown, Layer, LoopPacket, Mono, Msg, Note, Notif, Packet, Phone, Seg, Slot, Wire, lit, pulse, tick} from '../scenes-ch601/kit';

export const PART = 602;
export const cues = (n: number) => sceneTiming(n, PART).cues;
export const frames = (n: number) => sceneTiming(n, PART).frames;

export const S602: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={PART} {...p} />;

/** Running example values. */
export const NEW_ADDR = '12 MG Road';
export const OLD_ADDR = '4 Park St';

/** A labelled "screen" row (address field, review, chat bubble). */
export const Row: React.FC<{p?: number; s?: number; color?: string; bg?: string; size?: number; mono?: boolean; strike?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({
  p = 1,
  s = 0,
  color = C.blue,
  bg = C.blueSoft,
  size = 34,
  mono,
  strike,
  style,
  children,
}) => (
  <div
    style={{
      opacity: p,
      transform: `translateY(${(1 - p) * 20}px) scale(${1 + 0.04 * s})`,
      backgroundColor: bg,
      borderLeft: `10px solid ${color}`,
      borderRadius: 14,
      padding: '10px 16px',
      fontFamily: mono ? MONO : BODY,
      fontWeight: 700,
      fontSize: size,
      color: C.ink,
      lineHeight: 1.18,
      textDecoration: strike ? 'line-through' : undefined,
      boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${color}44` : undefined,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Big tile with a coloured top band; absolutely placed. */
export const Tile: React.FC<{x: number; y: number; w: number; h: number; at: number; frame: number; next?: number; color?: string; n?: string; title: React.ReactNode; children?: React.ReactNode; bob?: number}> = ({
  x,
  y,
  w,
  h,
  at,
  frame,
  next,
  color = C.blue,
  n,
  title,
  children,
  bob = 0,
}) => {
  const p = prog(frame, at, 18);
  const s = spot(frame, at, 0.12);
  const dim = next === undefined ? 0 : prog(frame, next, 20) * 0.3;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        boxSizing: 'border-box',
        padding: '20px 26px',
        borderRadius: 26,
        backgroundColor: C.card,
        border: `4px solid ${s > 0.05 ? color : C.line}`,
        borderTop: `14px solid ${color}`,
        opacity: p * (1 - dim),
        transform: `translateY(${(1 - p) * 30 + bob}px) scale(${1 + 0.035 * s})`,
        boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${color}44` : '0 14px 40px rgba(20,24,33,0.08)',
      }}
    >
      {n && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color}}>{n}</div>}
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, lineHeight: 1.1}}>{title}</div>
      {children}
    </div>
  );
};

/** Position badge like "@ #1998". */
export const Pos: React.FC<{v: number | string; color?: string; size?: number}> = ({v, color = C.blue, size = 32}) => (
  <span style={{fontFamily: MONO, fontWeight: 600, fontSize: size, color: '#fff', backgroundColor: color, borderRadius: 10, padding: '2px 12px', whiteSpace: 'nowrap'}}>
    @ #{v}
  </span>
);
