import React from 'react';
import {BODY, C, HEAD, MONO, Scene, sceneTiming} from '../common';
// Read-only reuse of the Chapter 6 overview primitives and the Part 1 helpers.
export {At, Box, Cell, Check, Chip, Cross, Crown, Layer, LoopPacket, Mono, Packet, Seg, Wire, emph} from '../scenes-ch6/kit';
export {Bar, Msg, Note, Notif, Phone, Ring, Slot, lit, pulse, tick} from '../scenes-ch601/kit';

export const PART = 603;
export const cues = (n: number) => sceneTiming(n, PART).cues;
export const frames = (n: number) => sceneTiming(n, PART).frames;

export const S603: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={PART} {...p} />;

/** A labelled region / datacenter outline (dashed), absolutely placed. */
export const Region: React.FC<{x: number; y: number; w: number; h: number; label: string; color?: string; p?: number; s?: number; dead?: boolean}> = ({
  x,
  y,
  w,
  h,
  label,
  color = C.blue,
  p = 1,
  s = 0,
  dead,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      boxSizing: 'border-box',
      borderRadius: 30,
      border: `4px dashed ${dead ? C.bad : color}`,
      backgroundColor: dead ? '#FBE3E199' : `${color}0D`,
      opacity: p,
      boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${color}33` : undefined,
    }}
  >
    <div
      style={{
        position: 'absolute',
        left: 26,
        top: -24,
        padding: '2px 16px',
        backgroundColor: C.bg,
        fontFamily: MONO,
        fontWeight: 600,
        fontSize: 32,
        color: dead ? C.bad : color,
        letterSpacing: 2,
      }}
    >
      {label}
    </div>
  </div>
);

/** One character cell of a text document, with an optional index / id label below. */
export const Ch: React.FC<{c: string; sub?: string; color?: string; bg?: string; p?: number; s?: number; w?: number}> = ({c, sub, color = C.ink, bg = C.card, p = 1, s = 0, w = 72}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: p, transform: `translateY(${(1 - p) * -20}px) scale(${1 + 0.08 * s})`}}>
    <div
      style={{
        width: w,
        height: 84,
        boxSizing: 'border-box',
        borderRadius: 12,
        border: `4px solid ${color}`,
        backgroundColor: bg,
        fontFamily: MONO,
        fontWeight: 600,
        fontSize: 46,
        color: C.ink,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${color}44` : undefined,
      }}
    >
      {c === ' ' ? '␣' : c}
    </div>
    {sub !== undefined && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 4}}>{sub}</div>}
  </div>
);

/** Rounded tag with a title line (used for ops like "insert ! @3"). */
export const Op: React.FC<{color: string; children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({color, children, size = 34, style}) => (
  <div
    style={{
      display: 'inline-block',
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: size,
      color: '#fff',
      backgroundColor: color,
      borderRadius: 14,
      padding: '8px 20px',
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {children}
  </div>
);

/** Big headline text block. */
export const Big: React.FC<{size?: number; color?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({size = 52, color = C.ink, style, children}) => (
  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.1, color, ...style}}>{children}</div>
);

export const Body: React.FC<{size?: number; color?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({size = 36, color = C.ink, style, children}) => (
  <div style={{fontFamily: BODY, fontWeight: 600, fontSize: size, lineHeight: 1.25, color, ...style}}>{children}</div>
);
