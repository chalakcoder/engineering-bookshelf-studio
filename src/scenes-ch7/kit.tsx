import React from 'react';
import {C, HEAD, MONO, Scene, sceneTiming} from '../common';

export {Label, Mono, rnd} from '../scenes-ch2/kit';

export const cues = (n: number) => sceneTiming(n, 7).cues;

export const S7: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={7} {...p} />;

/** Repeating 0→1 phase, for packets moving along paths. */
export const loop = (frame: number, period: number, offset = 0) => (((frame / period + offset) % 1) + 1) % 1;

/** Glow ring style for a spot() value s in [0,1]. */
export const glow = (s: number, color: string): React.CSSProperties =>
  s > 0 ? {boxShadow: `0 0 0 ${7 * s}px ${color}55, 0 0 ${44 * s}px ${color}88`} : {};

/** 1 until `next` is spoken, then dims to 0.5 so the new item stands out. */
export const dim = (frame: number, next?: number) => (next !== undefined && frame > next ? 0.5 : 1);

export const SHARD_COLORS = [C.blue, C.amber, C.good, '#7A4FD0', '#1F8FA6', C.bad];

/** A shard block: solid (leader / owned) or outlined (follower copy). */
export const Shard: React.FC<{label: string; color?: string; w?: number; h?: number; outline?: boolean; size?: number; style?: React.CSSProperties}> = ({
  label,
  color = C.blue,
  w = 90,
  h = 64,
  outline,
  size = 32,
  style,
}) => (
  <div
    style={{
      width: w,
      height: h,
      boxSizing: 'border-box',
      borderRadius: 12,
      backgroundColor: outline ? '#fff' : color,
      border: `4px ${outline ? 'dashed' : 'solid'} ${color}`,
      color: outline ? color : '#fff',
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      ...style,
    }}
  >
    {label}
  </div>
);

/** A server: dark label tab plus a white body for shards. */
export const NodeBox: React.FC<{name: string; w?: number; h?: number; color?: string; style?: React.CSSProperties; children?: React.ReactNode}> = ({
  name,
  w = 220,
  h,
  color = C.ink,
  style,
  children,
}) => (
  <div style={{width: w, height: h, boxSizing: 'border-box', backgroundColor: '#fff', border: `4px solid ${color}`, borderRadius: 20, overflow: 'hidden', ...style}}>
    <div style={{backgroundColor: color, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, padding: '6px 14px'}}>{name}</div>
    <div style={{padding: 12, display: 'flex', flexWrap: 'wrap', gap: 10}}>{children}</div>
  </div>
);

/** Card heading line in HEAD font. */
export const Head: React.FC<{size?: number; color?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({size = 44, color = C.ink, style, children}) => (
  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.15, ...style}}>{children}</div>
);

/** Absolutely-positioned packet dot. */
export const Packet: React.FC<{x: number; y: number; color?: string; r?: number; opacity?: number}> = ({x, y, color = C.amber, r = 13, opacity = 1}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, backgroundColor: color, opacity}} />
);

/** Full-frame SVG layer for arrows and lines. */
export const Lines: React.FC<{children: React.ReactNode; opacity?: number}> = ({children, opacity = 1}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity, pointerEvents: 'none'}}>
    <defs>
      {[
        ['ink', C.ink],
        ['muted', C.muted],
        ['blue', C.blue],
        ['bad', C.bad],
        ['good', C.good],
        ['amber', C.amber],
      ].map(([id, col]) => (
        <marker key={id} id={`ah7-${id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={col} />
        </marker>
      ))}
    </defs>
    {children}
  </svg>
);

export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; color?: string; head?: 'ink' | 'muted' | 'blue' | 'bad' | 'good' | 'amber'; dash?: boolean; w?: number; p?: number}> = ({
  x1,
  y1,
  x2,
  y2,
  color = C.muted,
  head = 'muted',
  dash,
  w = 5,
  p = 1,
}) => (
  <line
    x1={x1}
    y1={y1}
    x2={x1 + (x2 - x1) * p}
    y2={y1 + (y2 - y1) * p}
    stroke={color}
    strokeWidth={w}
    strokeDasharray={dash ? '14 10' : undefined}
    markerEnd={p > 0.05 ? `url(#ah7-${head})` : undefined}
    opacity={p > 0 ? 1 : 0}
  />
);

/** Point along a segment. */
export const lerpPt = (x1: number, y1: number, x2: number, y2: number, t: number) => ({x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t});
