import React from 'react';
import {BODY, C, HEAD, MONO, Scene, drift, prog, sceneTiming, spot} from '../common';
// Read-only reuse of shared primitives from earlier parts.
export {At, Box, Check, Chip, Cross, Layer, LoopPacket, Mono, Packet, Wire} from '../scenes-ch6/kit';
export {Bar, Msg, Note, lit, pulse, tick} from '../scenes-ch601/kit';
export {Dot, Fact, Panel, Zone} from '../scenes-ch401/kit';

export const PART = 404;
export const cues = (n: number) => sceneTiming(n, PART).cues;
export const frames = (n: number) => sceneTiming(n, PART).frames;

export const S404: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={PART} {...p} />;

/** The running example: 12 food-delivery orders. City column, and the "cancelled" status bits. */
export const CITY = ['Delhi', 'Mumbai', 'Delhi', 'Pune', 'Delhi', 'Mumbai', 'Pune', 'Delhi', 'Delhi', 'Mumbai', 'Delhi', 'Pune'];
export const CANCELLED = [0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1];
export const bitsOf = (city: string) => CITY.map((c) => (c === city ? 1 : 0));
export const CITY_COL: Record<string, string> = {Delhi: C.blue, Mumbai: C.amber, Pune: C.good};

/** One bit cell. `p` appear progress, `s` spotlight, `hl` highlight colour (outline). */
export const Bit: React.FC<{v: number | string; on?: string; w?: number; h?: number; p?: number; s?: number; hl?: string; dim?: number; size?: number; ghost?: boolean}> = ({
  v,
  on = C.ink,
  w = 74,
  h = 74,
  p = 1,
  s = 0,
  hl,
  dim = 0,
  size = 38,
  ghost,
}) => {
  const one = v === 1 || v === '1';
  return (
    <div
      style={{
        width: w,
        height: h,
        flexShrink: 0,
        boxSizing: 'border-box',
        borderRadius: 12,
        border: ghost ? `3px dashed ${C.muted}` : `4px solid ${hl ?? (one ? on : C.line)}`,
        backgroundColor: ghost ? 'transparent' : one ? on : C.card,
        color: one ? '#fff' : C.muted,
        fontFamily: MONO,
        fontWeight: 600,
        fontSize: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: ghost ? 0.45 : p * (1 - 0.55 * dim),
        transform: `translateY(${(1 - p) * -14}px) scale(${1 + 0.12 * s})`,
        boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${(hl ?? on) + '55'}` : undefined,
      }}
    >
      {ghost ? '' : v}
    </div>
  );
};

/** Text cell for a column value (city / date / status). */
export const Val: React.FC<{t: string; color?: string; w?: number; h?: number; p?: number; s?: number; dim?: number; size?: number; soft?: boolean; style?: React.CSSProperties}> = ({
  t,
  color = C.blue,
  w = 200,
  h = 50,
  p = 1,
  s = 0,
  dim = 0,
  size = 30,
  soft,
  style,
}) => (
  <div
    style={{
      width: w,
      height: h,
      flexShrink: 0,
      boxSizing: 'border-box',
      borderRadius: 10,
      borderLeft: `8px solid ${color}`,
      backgroundColor: soft ? color + '22' : C.card,
      border: `3px solid ${s > 0.05 ? color : C.line}`,
      borderLeftWidth: 10,
      borderLeftColor: color,
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: size,
      color: C.ink,
      display: 'flex',
      alignItems: 'center',
      paddingLeft: 14,
      whiteSpace: 'nowrap',
      opacity: p * (1 - 0.55 * dim),
      transform: `scale(${1 + 0.06 * s})`,
      boxShadow: s > 0.02 ? `0 0 0 ${6 * s}px ${color}44` : undefined,
      ...style,
    }}
  >
    {t}
  </div>
);

/** Dark code card. */
export const Code: React.FC<{x: number; y: number; w: number; h?: number; title?: string; p?: number; s?: number; color?: string; children: React.ReactNode}> = ({x, y, w, h, title, p = 1, s = 0, color = '#8FA8FF', children}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      boxSizing: 'border-box',
      borderRadius: 22,
      backgroundColor: '#1C2130',
      border: `4px solid ${s > 0.05 ? color : '#39405A'}`,
      boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${color}44` : '0 14px 40px rgba(20,24,33,0.15)',
      overflow: 'hidden',
      opacity: p,
      transform: `translateY(${(1 - p) * 24}px) scale(${1 + 0.02 * s})`,
    }}
  >
    {title && <div style={{padding: '10px 22px', backgroundColor: '#262C3E', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#C8CCD8'}}>{title}</div>}
    <div style={{padding: '14px 24px', fontFamily: MONO, fontWeight: 600, fontSize: 32, lineHeight: 1.45, color: '#E6E8EF', whiteSpace: 'pre'}}>{children}</div>
  </div>
);

/** Curly-ish bracket under a run of cells with a label. */
export const Brace: React.FC<{x: number; y: number; w: number; label: string; color?: string; p?: number; s?: number; up?: boolean}> = ({x, y, w, label, color = C.amber, p = 1, s = 0, up}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `translateY(${(1 - p) * (up ? 12 : -12)}px) scale(${1 + 0.08 * s})`}}>
    {!up && <div style={{height: 16, borderLeft: `4px solid ${color}`, borderRight: `4px solid ${color}`, borderBottom: `4px solid ${color}`, borderRadius: '0 0 10px 10px'}} />}
    <div style={{textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 32, color, marginTop: 4, marginBottom: 4, whiteSpace: 'nowrap'}}>{label}</div>
    {up && <div style={{height: 16, borderLeft: `4px solid ${color}`, borderRight: `4px solid ${color}`, borderTop: `4px solid ${color}`, borderRadius: '10px 10px 0 0'}} />}
  </div>
);

/** Dashed placeholder box for things that appear later. */
export const Ghost: React.FC<{x: number; y: number; w: number; h: number; p: number; r?: number}> = ({x, y, w, h, p, r = 22}) =>
  p < 1 ? <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: r, border: `4px dashed ${C.muted}`, opacity: 0.35 * (1 - p)}} /> : null;

export {BODY, C, HEAD, MONO, drift, prog, spot};
