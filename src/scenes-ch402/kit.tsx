import React from 'react';
import {BODY, C, HEAD, MONO, Scene, sceneTiming} from '../common';
// Read-only reuse of shared primitives.
export {At, Box, Cell, Check, Chip, Cross, Layer, LoopPacket, Mono, Packet, Wire} from '../scenes-ch6/kit';
export {Bar, Msg, Note, Ring, Slot, lit, pulse, tick} from '../scenes-ch601/kit';

export const PART = 402;
export const cues = (n: number) => sceneTiming(n, PART).cues;
export const frames = (n: number) => sceneTiming(n, PART).frames;

export const S402: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={PART} {...p} />;

export const CELL_GAP = 10;
/** Width of a B-tree page drawn with `n` key cells. */
export const pageW = (n: number, cellW = 110) => n * cellW + (n - 1) * CELL_GAP + 28;

/**
 * A fixed-size B-tree page: a row of key cells inside a bordered card.
 * `hl` highlights one cell (index), `hot` marks a set of cells in amber.
 */
export const KPage: React.FC<{
  x: number;
  y: number;
  keys: (string | number)[];
  cellW?: number;
  h?: number;
  color?: string;
  p?: number;
  s?: number;
  dim?: number;
  hl?: number;
  hlColor?: string;
  hot?: number[];
  label?: string;
  labelColor?: string;
  full?: boolean;
  ghost?: boolean;
  size?: number;
  bob?: number;
  bg?: string;
  cellBg?: string;
}> = ({x, y, keys, cellW = 110, h = 86, color = C.blue, p = 1, s = 0, dim = 0, hl, hlColor = C.amber, hot = [], label, labelColor = C.muted, full, ghost, size = 34, bob = 0, bg = C.card, cellBg = C.blueSoft}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: pageW(keys.length, cellW),
      height: h,
      boxSizing: 'border-box',
      padding: '0 14px',
      display: 'flex',
      alignItems: 'center',
      gap: CELL_GAP,
      borderRadius: 18,
      backgroundColor: ghost ? 'transparent' : bg,
      border: ghost ? `4px dashed ${C.muted}` : `4px solid ${full ? C.bad : s > 0.05 ? color : C.line}`,
      boxShadow: ghost ? undefined : `0 12px 30px rgba(20,24,33,0.08)${s > 0.02 ? `, 0 0 0 ${8 * s}px ${color}44` : ''}`,
      opacity: p * (1 - 0.5 * dim) * (ghost ? 0.55 : 1),
      transform: `translateY(${(1 - p) * 24 + bob}px) scale(${1 + 0.04 * s})`,
    }}
  >
    {label && (
      <div style={{position: 'absolute', left: 6, top: -42, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: labelColor, whiteSpace: 'nowrap'}}>{label}</div>
    )}
    {keys.map((k, i) => {
      const isHl = hl === i;
      const isHot = hot.includes(i);
      return (
        <div
          key={i}
          style={{
            width: cellW,
            height: h - 26,
            flexShrink: 0,
            borderRadius: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: MONO,
            fontWeight: 600,
            fontSize: size,
            color: isHl || isHot ? '#fff' : ghost ? C.muted : C.ink,
            backgroundColor: isHl ? hlColor : isHot ? C.amber : ghost ? 'transparent' : cellBg,
            transform: isHl ? 'scale(1.08)' : undefined,
          }}
        >
          {k}
        </div>
      );
    })}
  </div>
);

/** Absolutely placed panel with a title; children laid out inside. */
export const Panel: React.FC<{x: number; y: number; w: number; h: number; title?: React.ReactNode; color?: string; p?: number; s?: number; dim?: number; style?: React.CSSProperties; titleSize?: number; children?: React.ReactNode}> = ({
  x,
  y,
  w,
  h,
  title,
  color = C.blue,
  p = 1,
  s = 0,
  dim = 0,
  style,
  titleSize = 44,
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
      padding: '18px 26px',
      borderRadius: 26,
      backgroundColor: C.card,
      border: `4px solid ${s > 0.05 ? color : C.line}`,
      borderTop: `12px solid ${color}`,
      boxShadow: `0 14px 40px rgba(20,24,33,0.08)${s > 0.02 ? `, 0 0 0 ${8 * s}px ${color}44` : ''}`,
      opacity: p * (1 - 0.45 * dim),
      transform: `translateY(${(1 - p) * 26}px) scale(${1 + 0.025 * s})`,
      fontFamily: BODY,
      color: C.ink,
      ...style,
    }}
  >
    {title !== undefined && <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: titleSize, lineHeight: 1.1}}>{title}</div>}
    {children}
  </div>
);

/** Absolutely placed mono label. */
export const Lbl: React.FC<{x: number; y: number; p?: number; color?: string; size?: number; w?: number; center?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({
  x,
  y,
  p = 1,
  color = C.muted,
  size = 30,
  w,
  center,
  style,
  children,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      textAlign: center ? 'center' : undefined,
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: size,
      color,
      opacity: p,
      transform: `translateY(${(1 - p) * 16}px)`,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {children}
  </div>
);

/** Big headline text placed absolutely. */
export const Big: React.FC<{x: number; y: number; p?: number; color?: string; size?: number; w?: number; center?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({
  x,
  y,
  p = 1,
  color = C.ink,
  size = 56,
  w,
  center,
  style,
  children,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      textAlign: center ? 'center' : undefined,
      fontFamily: HEAD,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1.08,
      color,
      opacity: p,
      transform: `translateY(${(1 - p) * 22}px)`,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Dim dashed placeholder for a panel that appears later (so early frames never look half-empty). */
export const Ghost: React.FC<{x: number; y: number; w: number; h: number; p?: number; gone?: number; label?: string}> = ({x, y, w, h, p = 1, gone = 0, label}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      boxSizing: 'border-box',
      borderRadius: 26,
      border: `4px dashed ${C.line}`,
      opacity: p * (1 - gone),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: 30,
      color: C.line,
    }}
  >
    {label}
  </div>
);
