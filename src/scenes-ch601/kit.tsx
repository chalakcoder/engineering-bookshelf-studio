import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, HEAD, MONO, Scene, prog, sceneTiming, spot} from '../common';
// Read-only reuse of the Chapter 6 overview primitives (nodes, wires, packets, log cells).
export {At, Box, Cell, Check, Chip, Cross, Crown, Layer, LoopPacket, Mono, Packet, Seg, Wire, emph} from '../scenes-ch6/kit';

export const PART = 601;
export const cues = (n: number) => sceneTiming(n, PART).cues;
export const frames = (n: number) => sceneTiming(n, PART).frames;

export const S601: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={PART} {...p} />;

/** Emphasis helper: lights at `at`, dims after `next`. Returns style bits for any absolutely placed element. */
export const lit = (frame: number, at: number, next?: number, color: string = C.blue) => {
  const s = spot(frame, at, 0);
  const p = prog(frame, at, 18);
  const dim = next === undefined ? 0 : prog(frame, next, 20);
  return {
    p,
    s,
    dim,
    style: {
      opacity: p * (1 - 0.45 * dim),
      transform: `translateY(${(1 - p) * 24}px) scale(${1 + 0.04 * s})`,
      boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${color}44` : undefined,
      borderRadius: 18,
    } as React.CSSProperties,
  };
};

/** A plain card with a title and an optional mono line; absolutely placed. */
export const Note: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  title?: React.ReactNode;
  line?: React.ReactNode;
  color?: string;
  bg?: string;
  ink?: string;
  size?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({x, y, w, h, title, line, color = C.blue, bg = C.card, ink = C.ink, size = 40, style, children}) => (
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
      backgroundColor: bg,
      border: `4px solid ${color}`,
      fontFamily: BODY,
      color: ink,
      ...style,
    }}
  >
    {title !== undefined && <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.12}}>{title}</div>}
    {line !== undefined && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 6, lineHeight: 1.25}}>{line}</div>}
    {children}
  </div>
);

/** One slot of a replication log. `ghost` draws an empty dashed slot. */
export const Slot: React.FC<{t: string; color?: string; w?: number; p?: number; s?: number; ghost?: boolean; strike?: boolean; size?: number; sub?: string}> = ({
  t,
  color = C.blue,
  w = 150,
  p = 1,
  s = 0,
  ghost,
  strike,
  size = 30,
  sub,
}) => (
  <div
    style={{
      width: w,
      flexShrink: 0,
      boxSizing: 'border-box',
      textAlign: 'center',
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: size,
      lineHeight: 1.15,
      padding: '8px 6px',
      borderRadius: 12,
      color: ghost ? C.muted : '#fff',
      backgroundColor: ghost ? 'transparent' : color,
      border: ghost ? `3px dashed ${C.muted}` : `3px solid ${color}`,
      opacity: ghost ? 0.6 : p,
      transform: `translateY(${(1 - p) * -18}px) scale(${1 + 0.08 * s})`,
      textDecoration: strike ? 'line-through' : undefined,
      boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${color}55` : undefined,
    }}
  >
    {t}
    {sub && <div style={{fontSize: 30, fontWeight: 500, opacity: 0.92}}>{sub}</div>}
  </div>
);

/** Countdown / progress ring with a centred label. */
export const Ring: React.FC<{x: number; y: number; size?: number; v: number; color?: string; label: string; opacity?: number}> = ({x, y, size = 170, v, color = C.bad, label, opacity = 1}) => (
  <svg width={size} height={size} viewBox="0 0 150 150" style={{position: 'absolute', left: x, top: y, opacity}}>
    <circle cx={75} cy={75} r={60} fill="#fff" stroke={C.line} strokeWidth={14} />
    <circle cx={75} cy={75} r={60} fill="none" stroke={color} strokeWidth={14} strokeDasharray={`${377 * v} 377`} transform="rotate(-90 75 75)" strokeLinecap="round" />
    <text x={75} y={86} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={label.length > 3 ? 30 : 36} fill={C.ink}>
      {label}
    </text>
  </svg>
);

/** Phone frame with stacked notification rows. */
export const Phone: React.FC<{x: number; y: number; w?: number; h?: number; title?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({
  x,
  y,
  w = 330,
  h = 470,
  title,
  children,
  style,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      boxSizing: 'border-box',
      borderRadius: 44,
      border: `10px solid ${C.ink}`,
      backgroundColor: '#fff',
      padding: '34px 16px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      boxShadow: '0 20px 50px rgba(20,24,33,0.15)',
      ...style,
    }}
  >
    <div style={{position: 'absolute', top: 10, left: '50%', width: 90, height: 12, marginLeft: -45, borderRadius: 6, backgroundColor: C.ink}} />
    {title && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, textAlign: 'center'}}>{title}</div>}
    {children}
  </div>
);

/** A notification row inside Phone. */
export const Notif: React.FC<{p: number; color?: string; bg?: string; children: React.ReactNode; s?: number}> = ({p, color = C.good, bg = C.goodSoft, children, s = 0}) => (
  <div
    style={{
      opacity: p,
      transform: `translateX(${(1 - p) * 40}px) scale(${1 + 0.04 * s})`,
      backgroundColor: bg,
      borderLeft: `10px solid ${color}`,
      borderRadius: 14,
      padding: '10px 14px',
      fontFamily: BODY,
      fontWeight: 700,
      fontSize: 30,
      color: C.ink,
      lineHeight: 1.15,
    }}
  >
    {children}
  </div>
);

/** Horizontal bar used for log positions and progress. */
export const Bar: React.FC<{x: number; y: number; w: number; v: number; color?: string; h?: number; label?: string; opacity?: number}> = ({x, y, w, v, color = C.blue, h = 44, label, opacity = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: h / 2, backgroundColor: '#fff', border: `3px solid ${C.line}`, overflow: 'hidden', opacity}}>
    <div style={{width: `${Math.max(0, Math.min(1, v)) * 100}%`, height: '100%', backgroundColor: color, borderRadius: h / 2}} />
    {label && (
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', paddingLeft: 18, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink}}>{label}</div>
    )}
  </div>
);

/** Ticking integer between two frames (for log positions / counters). */
export const tick = (frame: number, at: number, len: number, from: number, to: number) => Math.round(from + (to - from) * prog(frame, at, len));

/** Small pulse 0..1 that repeats every `period` frames after `from`. */
export const pulse = (frame: number, from: number, period = 40) => (frame < from ? 0 : Math.max(0, 1 - ((frame - from) % period) / (period * 0.6)));

export const useF = () => useCurrentFrame();

/** Sequence-diagram message: an arrow that draws from (x1,y1) to (x2,y2) at `at`, with a label above its middle. */
export const Msg: React.FC<{x1: number; y1: number; x2: number; y2: number; at: number; len?: number; color?: string; label?: string; dash?: boolean; labelDy?: number}> = ({
  x1,
  y1,
  x2,
  y2,
  at,
  len = 22,
  color = C.blue,
  label,
  dash,
  labelDy = -50,
}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, at, len);
  if (frame < at) return null;
  const xe = x1 + (x2 - x1) * p;
  const ye = y1 + (y2 - y1) * p;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const ah = 22;
  const s = spot(frame, at, 0.15);
  return (
    <>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <line x1={x1} y1={y1} x2={xe} y2={ye} stroke={color} strokeWidth={6 + 3 * s} strokeLinecap="round" strokeDasharray={dash ? '14 12' : undefined} />
        {p > 0.97 && (
          <polygon points={`${x2},${y2} ${x2 - ah * Math.cos(ang - 0.45)},${y2 - ah * Math.sin(ang - 0.45)} ${x2 - ah * Math.cos(ang + 0.45)},${y2 - ah * Math.sin(ang + 0.45)}`} fill={color} />
        )}
      </svg>
      {label && (
        <div
          style={{
            position: 'absolute',
            left: (x1 + x2) / 2,
            top: (y1 + y2) / 2 + labelDy,
            transform: `translateX(-50%) scale(${1 + 0.06 * s})`,
            opacity: prog(frame, at + 6, 14),
            fontFamily: MONO,
            fontWeight: 600,
            fontSize: 30,
            color,
            backgroundColor: C.bg,
            padding: '0 8px',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </div>
      )}
    </>
  );
};
