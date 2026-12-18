import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, Scene, drift, prog, sceneTiming, spot} from '../common';
import {a} from '../scenes-ch8/kit';

export {Box, T, B, M, Overlay, Wire, Tag, pulse, a, lit} from '../scenes-ch8/kit';

export const cues = (n: number) => sceneTiming(n, 9).cues;

export const S9: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={9} {...p} />;

/** Round node (HTML) centred on (x,y), appears at `at`, glows at `hot`. */
export const Node: React.FC<{
  x: number;
  y: number;
  r?: number;
  at: number;
  hot?: number;
  color?: string;
  fill?: string;
  seed?: number;
  label: string;
  sub?: string;
  subColor?: string;
  dim?: number;
}> = ({x, y, r = 70, at, hot, color = C.blue, fill = C.card, seed = 0, label, sub, subColor, dim = 1}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 16);
  const s = hot !== undefined ? spot(f, hot, 0.25) : spot(f, at, 0.2);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - r,
        top: y - r + drift(f, seed, 4),
        width: r * 2,
        height: r * 2,
        borderRadius: '50%',
        border: `5px solid ${color}`,
        backgroundColor: fill,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: p * dim,
        transform: `scale(${(0.7 + 0.3 * p) * (1 + s * 0.08)})`,
        boxShadow: `0 0 0 ${10 * s}px ${a(color, 0.28)}, 0 12px 30px rgba(20,24,33,0.10)`,
      }}
    >
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: r > 60 ? 40 : 34, color}}>{label}</div>
      {sub && (
        <div style={{position: 'absolute', top: r * 2 + 8, left: -80, right: -80, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: subColor ?? C.muted, whiteSpace: 'nowrap'}}>
          {sub}
        </div>
      )}
    </div>
  );
};
