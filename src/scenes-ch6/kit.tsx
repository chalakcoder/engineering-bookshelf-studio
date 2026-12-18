import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, HEAD, MONO, Scene, prog, sceneTiming, spot} from '../common';

export const cues = (n: number) => sceneTiming(n, 6).cues;

export const S6: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={6} {...p} />;

/** Emphasis for an element spoken at `at`; dims once the narration moves on to `next`. */
export const emph = (frame: number, at: number, next?: number) => ({
  s: spot(frame, at, 0.2),
  dim: next === undefined ? 0 : prog(frame, next, 20),
  p: prog(frame, at, 18),
});

/** Node / card placed absolutely. Lights up with `s` (0..1), dims with `dim` (0..1). */
export const Box: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  p?: number;
  s?: number;
  dim?: number;
  color?: string;
  bg?: string;
  title?: React.ReactNode;
  sub?: React.ReactNode;
  titleSize?: number;
  subColor?: string;
  center?: boolean;
  ink?: string;
  line?: string;
  bob?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({x, y, w, h, p = 1, s = 0, dim = 0, color = C.blue, bg = C.card, title, sub, titleSize = 44, subColor = C.muted, center, ink = C.ink, line = C.line, bob = 0, style, children}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      boxSizing: 'border-box',
      padding: '16px 24px',
      borderRadius: 24,
      backgroundColor: bg,
      border: `4px solid ${s > 0.05 ? color : line}`,
      borderLeft: `12px solid ${color}`,
      boxShadow: `0 14px 40px rgba(20,24,33,0.08)${s > 0 ? `, 0 0 0 ${8 * s}px ${color}44` : ''}`,
      opacity: p * (1 - 0.45 * dim),
      transform: `translateY(${(1 - p) * 24 + bob}px) scale(${1 + 0.04 * s})`,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: center ? 'center' : 'flex-start',
      textAlign: center ? 'center' : 'left',
      ...style,
    }}
  >
    {title !== undefined && <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: titleSize, lineHeight: 1.1, color: ink}}>{title}</div>}
    {sub !== undefined && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: subColor, marginTop: 6, lineHeight: 1.2}}>{sub}</div>}
    {children}
  </div>
);

/** Full-frame SVG layer for wires and packets (drawn under or over HTML depending on order). */
export const Layer: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', ...style}}>
    {children}
  </svg>
);

/** A wire that draws in with `p`; once drawn, `dots` packets loop along it every `period` frames. */
export const Wire: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  p: number;
  color?: string;
  dots?: number;
  period?: number;
  dash?: boolean;
  width?: number;
  r?: number;
  opacity?: number;
}> = ({x1, y1, x2, y2, p, color = C.blue, dots = 2, period = 70, dash, width = 6, r = 11, opacity = 1}) => {
  const frame = useCurrentFrame();
  const xe = x1 + (x2 - x1) * p;
  const ye = y1 + (y2 - y1) * p;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const ah = 22;
  return (
    <g opacity={opacity * (p > 0 ? 1 : 0)}>
      <line x1={x1} y1={y1} x2={xe} y2={ye} stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash ? '14 14' : undefined} opacity={0.55} />
      {p > 0.98 && (
        <polygon
          points={`${x2},${y2} ${x2 - ah * Math.cos(ang - 0.45)},${y2 - ah * Math.sin(ang - 0.45)} ${x2 - ah * Math.cos(ang + 0.45)},${y2 - ah * Math.sin(ang + 0.45)}`}
          fill={color}
          opacity={0.8}
        />
      )}
      {p > 0.98 &&
        Array.from({length: dots}).map((_, k) => {
          const t = ((frame / period + k / dots) % 1 + 1) % 1;
          return <circle key={k} cx={x1 + (x2 - x1) * t} cy={y1 + (y2 - y1) * t} r={r} fill={color} opacity={Math.sin(t * Math.PI) * 0.9 + 0.1} />;
        })}
    </g>
  );
};

/** A one-shot packet travelling from (x1,y1) to (x2,y2) starting at `at`, over `len` frames. HTML so labels stay crisp. */
export const Packet: React.FC<{x1: number; y1: number; x2: number; y2: number; at: number; len?: number; color?: string; label?: string; size?: number; stay?: boolean}> = ({
  x1,
  y1,
  x2,
  y2,
  at,
  len = 40,
  color = C.amber,
  label,
  size = 30,
  stay = false,
}) => {
  const frame = useCurrentFrame();
  const t = prog(frame, at, len);
  if (frame < at) return null;
  const done = t >= 1;
  const fade = stay ? 1 : done ? Math.max(0, 1 - (frame - at - len) / 12) : 1;
  return (
    <div
      style={{
        position: 'absolute',
        left: x1 + (x2 - x1) * t,
        top: y1 + (y2 - y1) * t,
        transform: 'translate(-50%, -50%)',
        backgroundColor: color,
        color: '#fff',
        fontFamily: MONO,
        fontWeight: 600,
        fontSize: size,
        padding: label ? '6px 16px' : 0,
        width: label ? undefined : 26,
        height: label ? undefined : 26,
        borderRadius: label ? 12 : 13,
        whiteSpace: 'nowrap',
        opacity: fade,
        boxShadow: '0 8px 20px rgba(20,24,33,0.18)',
      }}
    >
      {label}
    </div>
  );
};

/** Looping labelled packet (HTML) — continuous motion with a readable label. */
export const LoopPacket: React.FC<{x1: number; y1: number; x2: number; y2: number; from: number; period?: number; offset?: number; color?: string; label: string; size?: number; until?: number}> = ({
  x1,
  y1,
  x2,
  y2,
  from,
  period = 90,
  offset = 0,
  color = C.amber,
  label,
  size = 30,
  until = Infinity,
}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > until) return null;
  const t = (((frame - from) / period + offset) % 1 + 1) % 1;
  const e = Math.min(1, t * 1.25);
  return (
    <div
      style={{
        position: 'absolute',
        left: x1 + (x2 - x1) * e,
        top: y1 + (y2 - y1) * e,
        transform: 'translate(-50%, -50%)',
        backgroundColor: color,
        color: '#fff',
        fontFamily: MONO,
        fontWeight: 600,
        fontSize: size,
        padding: '6px 16px',
        borderRadius: 12,
        whiteSpace: 'nowrap',
        opacity: Math.min(1, Math.sin(Math.min(1, t * 1.1) * Math.PI) * 3) * prog(frame, from, 12),
        boxShadow: '0 8px 20px rgba(20,24,33,0.18)',
      }}
    >
      {label}
    </div>
  );
};

export const Mono: React.FC<{color?: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({color = C.muted, size = 30, style, children}) => (
  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: size, color, letterSpacing: 1, ...style}}>{children}</div>
);

export const Chip: React.FC<{color: string; bg: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({color, bg, size = 32, style, children}) => (
  <span style={{display: 'inline-block', fontFamily: BODY, fontSize: size, fontWeight: 700, color, backgroundColor: bg, borderRadius: 14, padding: '8px 20px', whiteSpace: 'nowrap', ...style}}>
    {children}
  </span>
);

/** Absolutely-placed text that fades/slides in. */
export const At: React.FC<{x: number; y: number; at: number; w?: number; dx?: number; dy?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({x, y, at, w, dx = 0, dy = 20, style, children}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, at, 18);
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px)`, ...style}}>{children}</div>;
};

/** Log cell like "#1042 UPDATE". */
export const Cell: React.FC<{t: string; color?: string; p?: number; s?: number; w?: number; size?: number; strike?: boolean}> = ({t, color = C.blue, p = 1, s = 0, w, size = 30, strike}) => (
  <div
    style={{
      width: w,
      boxSizing: 'border-box',
      textAlign: 'center',
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: size,
      padding: '8px 12px',
      borderRadius: 10,
      color: '#fff',
      backgroundColor: color,
      opacity: p,
      transform: `translateY(${(1 - p) * -16}px) scale(${1 + 0.08 * s})`,
      textDecoration: strike ? 'line-through' : undefined,
      whiteSpace: 'nowrap',
      flexShrink: 0,
    }}
  >
    {t}
  </div>
);

/** Big red cross overlay for failed nodes. */
export const Cross: React.FC<{x: number; y: number; size?: number; p: number}> = ({x, y, size = 90, p}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{position: 'absolute', left: x - size / 2, top: y - size / 2, opacity: p, transform: `scale(${0.6 + 0.4 * p})`}}>
    <circle cx={50} cy={50} r={46} fill={C.bad} />
    <path d="M30 30 L70 70 M70 30 L30 70" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
  </svg>
);

/** Green check badge. */
export const Check: React.FC<{x: number; y: number; size?: number; p: number; color?: string}> = ({x, y, size = 70, p, color = C.good}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{position: 'absolute', left: x - size / 2, top: y - size / 2, opacity: p, transform: `scale(${0.6 + 0.4 * p})`}}>
    <circle cx={50} cy={50} r={46} fill={color} />
    <path d="M28 52 L44 68 L73 35" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Small crown above a promoted leader. */
export const Crown: React.FC<{x: number; y: number; p: number; color?: string}> = ({x, y, p, color = C.amber}) => (
  <svg width={80} height={56} viewBox="0 0 80 56" style={{position: 'absolute', left: x - 40, top: y - 28, opacity: p, transform: `translateY(${(1 - p) * -30}px)`}}>
    <path d="M6 50 L10 14 L26 32 L40 6 L54 32 L70 14 L74 50 Z" fill={color} stroke="#fff" strokeWidth={3} />
  </svg>
);

/** Packet visible only during [a,b] fraction of a repeating cycle — for request/ack choreography. */
export const Seg: React.FC<{x1: number; y1: number; x2: number; y2: number; from: number; until?: number; period: number; a: number; b: number; color?: string; label: string}> = ({
  x1,
  y1,
  x2,
  y2,
  from,
  until = Infinity,
  period,
  a,
  b,
  color = C.amber,
  label,
}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= until) return null;
  const t = ((frame - from) % period) / period;
  if (t < a || t > b) return null;
  const e = (t - a) / (b - a);
  return (
    <div
      style={{
        position: 'absolute',
        left: x1 + (x2 - x1) * e,
        top: y1 + (y2 - y1) * e,
        transform: 'translate(-50%, -50%)',
        backgroundColor: color,
        color: '#fff',
        fontFamily: MONO,
        fontWeight: 600,
        fontSize: 30,
        padding: '6px 16px',
        borderRadius: 12,
        whiteSpace: 'nowrap',
        boxShadow: '0 8px 20px rgba(20,24,33,0.18)',
      }}
    >
      {label}
    </div>
  );
};
