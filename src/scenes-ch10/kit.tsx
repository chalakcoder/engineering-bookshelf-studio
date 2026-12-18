import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, Scene, drift, prog, sceneTiming, spot} from '../common';

export {lit, a, Box, T, B, M, Overlay, Wire, Tag, pulse} from '../scenes-ch8/kit';

export const cues = (n: number) => sceneTiming(n, 10).cues;

export const S10: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={10} {...p} />;

/** SVG node bubble: appears at `at`, glows when `hot` fires, keeps bobbing. */
export const Node: React.FC<{
  x: number;
  y: number;
  r?: number;
  at: number;
  hot?: number;
  label: string;
  sub?: string;
  color?: string;
  fill?: string;
  seed?: number;
  dim?: boolean;
}> = ({x, y, r = 70, at, hot, label, sub, color = C.blue, fill = '#fff', seed = 0, dim = false}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 16);
  const s = hot !== undefined ? spot(f, hot, 0.25) : 0;
  const dy = drift(f, seed, 4);
  return (
    <g opacity={p * (dim ? 0.4 : 1)} transform={`translate(${x} ${y + dy + (1 - p) * 20}) scale(${1 + s * 0.08})`}>
      {s > 0 && <circle r={r + 14 * s} fill={color} opacity={0.25 * s} />}
      <circle r={r} fill={fill} stroke={color} strokeWidth={5} />
      <text y={sub ? -4 : 12} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={sub ? 38 : 40} fill={C.ink}>
        {label}
      </text>
      {sub && (
        <text y={34} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={color}>
          {sub}
        </text>
      )}
    </g>
  );
};

/** SVG text helper with sane defaults (mono, ≥30px). */
export const Tx: React.FC<{x: number; y: number; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'; head?: boolean; opacity?: number; children: React.ReactNode}> = ({
  x,
  y,
  size = 30,
  color = C.ink,
  anchor = 'start',
  head = false,
  opacity = 1,
  children,
}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={head ? HEAD : MONO} fontWeight={head ? 700 : 600} fontSize={size} fill={color} opacity={opacity}>
    {children}
  </text>
);
