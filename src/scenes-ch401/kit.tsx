import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, HEAD, MONO, Scene, drift, prog, sceneTiming, spot} from '../common';
// Read-only reuse of shared primitives (nodes, wires, packets, chips) from the Chapter 6 kits.
export {At, Box, Check, Chip, Cross, Layer, LoopPacket, Mono, Packet, Wire} from '../scenes-ch6/kit';
export {Bar, Msg, Note, Ring, lit, pulse, tick} from '../scenes-ch601/kit';

export const PART = 401;
export const cues = (n: number) => sceneTiming(n, PART).cues;
export const frames = (n: number) => sceneTiming(n, PART).frames;

export const S401: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={PART} {...p} />;

/** One record of a log / segment file: optional byte offset, then "key,value". */
export const Rec: React.FC<{
  k: string;
  v?: string;
  off?: string | number;
  color?: string;
  p?: number;
  s?: number;
  strike?: number;
  dim?: number;
  tomb?: boolean;
  size?: number;
  hl?: string;
}> = ({k, v, off, color = C.blue, p = 1, s = 0, strike = 0, dim = 0, tomb, size = 32, hl}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      opacity: p * (1 - 0.6 * Math.max(dim, strike * 0.9)),
      transform: `translateY(${(1 - p) * -16}px) scale(${1 + 0.05 * s})`,
      transformOrigin: 'left center',
    }}
  >
    {off !== undefined && <div style={{width: 70, flexShrink: 0, textAlign: 'right', fontFamily: MONO, fontWeight: 500, fontSize: 30, color: C.muted}}>{off}</div>}
    <div
      style={{
        position: 'relative',
        flex: 1,
        fontFamily: MONO,
        fontWeight: 600,
        fontSize: size,
        padding: '6px 14px',
        borderRadius: 10,
        whiteSpace: 'nowrap',
        color: tomb ? '#fff' : C.ink,
        backgroundColor: tomb ? C.bad : hl ?? '#F1EFE7',
        borderLeft: `8px solid ${tomb ? C.bad : color}`,
        boxShadow: s > 0.03 ? `0 0 0 ${6 * s}px ${(tomb ? C.bad : color) + '55'}` : undefined,
      }}
    >
      <span style={{fontWeight: 700}}>{k}</span>
      {v !== undefined && <span style={{color: tomb ? '#fff' : C.muted}}>,</span>}
      {v}
      {strike > 0 && <div style={{position: 'absolute', left: 8, top: '50%', height: 5, width: `${strike * 94}%`, backgroundColor: C.bad, borderRadius: 3}} />}
    </div>
  </div>
);

/** A file / memory panel with a mono label on top and a column of rows. */
export const Panel: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  label: React.ReactNode;
  sub?: React.ReactNode;
  color?: string;
  p?: number;
  s?: number;
  dim?: number;
  dashed?: boolean;
  dark?: boolean;
  gap?: number;
  bob?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({x, y, w, h, label, sub, color = C.blue, p = 1, s = 0, dim = 0, dashed, dark, gap = 10, bob = 0, style, children}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      boxSizing: 'border-box',
      padding: '14px 20px 18px',
      borderRadius: 22,
      backgroundColor: dark ? C.ink : C.card,
      color: dark ? '#fff' : C.ink,
      border: `4px ${dashed ? 'dashed' : 'solid'} ${s > 0.05 ? color : dashed ? C.muted : C.line}`,
      borderTop: dashed ? undefined : `12px solid ${color}`,
      boxShadow: `0 14px 40px rgba(20,24,33,0.08)${s > 0.02 ? `, 0 0 0 ${8 * s}px ${color}44` : ''}`,
      opacity: p * (1 - 0.45 * dim),
      transform: `translateY(${(1 - p) * 24 + bob}px) scale(${1 + 0.03 * s})`,
      display: 'flex',
      flexDirection: 'column',
      gap,
      ...style,
    }}
  >
    <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, lineHeight: 1.05, whiteSpace: 'nowrap'}}>{label}</div>
      {sub !== undefined && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: dark ? '#B9BFD0' : C.muted, whiteSpace: 'nowrap'}}>{sub}</div>}
    </div>
    {children}
  </div>
);

/** Card with a coloured left rail, a title and an optional mono line. Fades in at `at`, dims at `next`. */
export const Fact: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  at: number;
  next?: number;
  color?: string;
  title: React.ReactNode;
  line?: React.ReactNode;
  icon?: React.ReactNode;
  size?: number;
  seed?: number;
  ghost?: boolean;
}> = ({x, y, w, h, at, next, color = C.blue, title, line, icon, size = 44, seed = 0, ghost = true}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, at, 18);
  const s = spot(frame, at, 0.12);
  const dim = next === undefined ? 0 : prog(frame, next, 20);
  return (
    <>
    {ghost && p < 1 && (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 22, border: `4px dashed ${C.muted}`, opacity: 0.4 * (1 - p)}} />
    )}
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        boxSizing: 'border-box',
        padding: '16px 24px',
        borderRadius: 22,
        backgroundColor: C.card,
        border: `4px solid ${s > 0.05 ? color : C.line}`,
        borderLeft: `14px solid ${color}`,
        boxShadow: `0 14px 40px rgba(20,24,33,0.07)${s > 0.02 ? `, 0 0 0 ${8 * s}px ${color}44` : ''}`,
        opacity: p * (1 - 0.35 * dim),
        transform: `translateY(${(1 - p) * 26 + (p >= 1 ? drift(frame, seed, 2.5) : 0)}px) scale(${1 + 0.035 * s})`,
        display: 'flex',
        alignItems: 'center',
        gap: 18,
      }}
    >
      {icon}
      <div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.1}}>{title}</div>
        {line !== undefined && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 6, lineHeight: 1.25, whiteSpace: 'pre-line'}}>{line}</div>}
      </div>
    </div>
    </>
  );
};

/** Small round number / symbol badge. */
export const Dot: React.FC<{t: React.ReactNode; color?: string; size?: number}> = ({t, color = C.blue, size = 60}) => (
  <div
    style={{
      width: size,
      height: size,
      flexShrink: 0,
      borderRadius: size / 2,
      backgroundColor: color,
      color: '#fff',
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: 30,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    {t}
  </div>
);

/** Zone label like "RAM" / "DISK" drawn as a dashed region. */
export const Zone: React.FC<{x: number; y: number; w: number; h: number; label: string; color?: string; p?: number}> = ({x, y, w, h, label, color = C.muted, p = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', border: `3px dashed ${color}`, borderRadius: 26, opacity: p * 0.9}}>
    <div style={{position: 'absolute', left: 22, top: -22, padding: '0 12px', backgroundColor: C.bg, fontFamily: MONO, fontWeight: 600, fontSize: 30, color, letterSpacing: 2}}>{label}</div>
  </div>
);

export {BODY, C, HEAD, MONO, drift, prog, spot};
