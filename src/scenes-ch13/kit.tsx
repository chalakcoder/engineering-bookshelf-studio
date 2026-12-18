import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, Scene, prog, sceneTiming, spot} from '../common';

export {Box, T, B, M, Overlay, Wire, Tag, pulse, a, lit, In, SBox, Packet} from '../scenes-ch11/kit';

export const cues = (n: number) => sceneTiming(n, 13).cues;

export const S13: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={13} {...p} />;

/** SVG text helper (mono by default, ≥ 30 px). */
export const Txt: React.FC<{
  x: number;
  y: number;
  size?: number;
  color?: string;
  anchor?: 'start' | 'middle' | 'end';
  font?: string;
  weight?: number;
  op?: number;
  children: React.ReactNode;
}> = ({x, y, size = 30, color = C.ink, anchor = 'start', font = MONO, weight = 600, op = 1, children}) => (
  <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor} fontFamily={font} fontWeight={weight} opacity={op}>
    {children}
  </text>
);

/**
 * Horizontal append-only log. Entry i appears at `times[i]`; the newest one pops.
 * `read` (optional) = index of the entry a consumer is reading (highlighted).
 */
export const LogStrip: React.FC<{
  x: number;
  y: number;
  labels: string[];
  times: number[];
  cell?: number;
  h?: number;
  color?: string;
  read?: number;
  size?: number;
  colors?: string[];
}> = ({x, y, labels, times, cell = 90, h = 70, color = C.blue, read, size = 30, colors}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {labels.map((l, i) => {
        const p = prog(f, times[i], 12);
        if (p <= 0) return null;
        const s = spot(f, times[i], 0, 24);
        const col = colors?.[i] ?? color;
        const hot = read === i;
        return (
          <g key={i} opacity={p} transform={`translate(${(1 - p) * 30} 0)`}>
            <rect
              x={x + i * (cell + 8) - s * 4}
              y={y - s * 4}
              width={cell + s * 8}
              height={h + s * 8}
              rx={12}
              fill={hot ? col : '#fff'}
              stroke={col}
              strokeWidth={4}
            />
            <text x={x + i * (cell + 8) + cell / 2} y={y + h / 2 + size * 0.36} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={size} fill={hot ? '#fff' : col}>
              {l}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** Simple phone outline (SVG) with a coloured screen. Children are drawn in phone-local coords (0..w, 0..h). */
export const Phone: React.FC<{x: number; y: number; w?: number; h?: number; screen?: string; stroke?: string; op?: number; children?: React.ReactNode}> = ({
  x,
  y,
  w = 200,
  h = 360,
  screen = '#fff',
  stroke = C.ink,
  op = 1,
  children,
}) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <rect x={0} y={0} width={w} height={h} rx={30} fill={C.ink} stroke={stroke} strokeWidth={4} />
    <rect x={12} y={34} width={w - 24} height={h - 68} rx={14} fill={screen} />
    <rect x={w / 2 - 30} y={14} width={60} height={8} rx={4} fill="#3A4152" />
    {children}
  </g>
);

/** Value at frame f along a straight segment between t0..t1 (clamped). */
export const along = (f: number, t0: number, t1: number, x1: number, y1: number, x2: number, y2: number) => {
  const k = Math.max(0, Math.min(1, (f - t0) / (t1 - t0)));
  return {x: x1 + (x2 - x1) * k, y: y1 + (y2 - y1) * k, k};
};

/** Coloured packet with a label. */
export const Chip: React.FC<{x: number; y: number; label: string; color: string; r?: number; op?: number}> = ({x, y, label, color, r = 30, op = 1}) => (
  <g opacity={op}>
    <circle cx={x} cy={y} r={r} fill={color} stroke="#fff" strokeWidth={4} />
    <text x={x} y={y + 11} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">
      {label}
    </text>
  </g>
);

export {C};
