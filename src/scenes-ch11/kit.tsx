import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, Scene, prog, sceneTiming, spot} from '../common';

export {Box, T, B, M, Overlay, Wire, Tag, pulse, a, lit} from '../scenes-ch8/kit';

export const cues = (n: number) => sceneTiming(n, 11).cues;

export const S11: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={11} {...p} />;

/** Content that fades in when spoken (`at`), positioned in normal flow. */
export const In: React.FC<{at: number; dy?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({at, dy = 16, style, children}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 16);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * dy}px)`, ...style}}>{children}</div>;
};

/** SVG rounded box with centred mono label; glows at `hot`. */
export const SBox: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  color?: string;
  fill?: string;
  text?: string;
  size?: number;
  hot?: number;
  op?: number;
  r?: number;
}> = ({x, y, w, h, label, color = C.ink, fill = '#fff', text, size = 30, hot, op = 1, r = 14}) => {
  const f = useCurrentFrame();
  const s = hot !== undefined ? spot(f, hot, 0) : 0;
  return (
    <g opacity={op}>
      {s > 0 && <rect x={x - 8 * s} y={y - 8 * s} width={w + 16 * s} height={h + 16 * s} rx={r + 6} fill={color} opacity={0.25 * s} />}
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={color} strokeWidth={4} />
      {label && (
        <text x={x + w / 2} y={y + h / 2 + size * 0.35} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={size} fill={text ?? color}>
          {label}
        </text>
      )}
    </g>
  );
};

/** Dot travelling a polyline, looping every `period` frames from `start`. */
export const Packet: React.FC<{pts: [number, number][]; start: number; period?: number; offset?: number; color?: string; r?: number}> = ({pts, start, period = 60, offset = 0, color = C.blue, r = 10}) => {
  const f = useCurrentFrame();
  if (f < start) return null;
  const t = (((f - start) / period + offset) % 1 + 1) % 1;
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const tot = lens.reduce((s, l) => s + l, 0);
  let d = t * tot;
  let i = 0;
  while (i < lens.length - 1 && d > lens[i]) {
    d -= lens[i];
    i++;
  }
  const k = lens[i] ? d / lens[i] : 0;
  const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k;
  const y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k;
  return <circle cx={x} cy={y} r={r} fill={color} stroke="#fff" strokeWidth={3} />;
};

export {C};
