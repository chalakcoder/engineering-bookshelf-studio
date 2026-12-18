import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {clamp} from '../kit';
import {OUT, SW} from './Toon';

/** Full-frame sky gradients that crossfade at the given frames. */
export const Sky: React.FC<{scenes: {from: number; colors: string[]}[]}> = ({scenes}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {scenes.map((sc, i) => {
        const o = i === 0 ? 1 : interpolate(frame, [sc.from - 8, sc.from + 8], [0, 1], clamp);
        if (o <= 0) return null;
        return <AbsoluteFill key={i} style={{opacity: o, backgroundImage: `linear-gradient(180deg, ${sc.colors.join(', ')})`}} />;
      })}
    </>
  );
};

/** Drifting puffy clouds. */
export const Clouds: React.FC<{opacity?: number}> = ({opacity = 1}) => {
  const frame = useCurrentFrame();
  const cl = [
    {x: 120, y: 560, s: 1, v: 0.35},
    {x: 700, y: 470, s: 0.8, v: 0.25},
    {x: 420, y: 780, s: 0.6, v: 0.45},
  ];
  return (
    <AbsoluteFill style={{opacity}}>
      {cl.map((c, i) => {
        const x = ((c.x + frame * c.v) % 1400) - 200;
        return (
          <svg key={i} width={260 * c.s} height={120 * c.s} viewBox="0 0 260 120" style={{position: 'absolute', left: x, top: c.y}}>
            <path d="M40,100 Q8,100 14,74 Q20,50 52,56 Q60,18 104,22 Q140,4 166,36 Q206,24 220,60 Q254,66 244,94 Q238,104 220,100 Z" fill="rgba(255,255,255,0.75)" />
          </svg>
        );
      })}
    </AbsoluteFill>
  );
};

/** City skyline at dusk with twinkling windows, behind the characters. */
export const Skyline: React.FC<{opacity?: number; top?: number}> = ({opacity = 1, top = 1060}) => {
  const frame = useCurrentFrame();
  const B = [
    {x: -20, w: 170, h: 300, c: '#7C5FB8'},
    {x: 140, w: 130, h: 420, c: '#6A4FA6'},
    {x: 260, w: 190, h: 260, c: '#8E6CC9'},
    {x: 440, w: 150, h: 380, c: '#7457B0'},
    {x: 580, w: 200, h: 300, c: '#6A4FA6'},
    {x: 770, w: 140, h: 450, c: '#7C5FB8'},
    {x: 900, w: 200, h: 330, c: '#8E6CC9'},
  ];
  return (
    <AbsoluteFill style={{opacity}}>
      <svg width={1080} height={560} style={{position: 'absolute', left: 0, top}} viewBox="0 0 1080 560">
        {B.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={480 - b.h} width={b.w} height={b.h + 100} rx={14} fill={b.c} stroke={OUT} strokeWidth={SW} />
            {Array.from({length: Math.floor(b.h / 70)}).map((_, r) =>
              Array.from({length: Math.floor(b.w / 54)}).map((__, k) => {
                const lit = (r * 7 + k * 3 + i * 5 + Math.floor(frame / 45)) % 5 !== 0;
                return <rect key={`${r}-${k}`} x={b.x + 20 + k * 50} y={480 - b.h + 30 + r * 66} width={26} height={32} rx={5} fill={lit ? '#FFE27A' : '#5A438F'} />;
              }),
            )}
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

/** Sidewalk / ground band from y to the bottom. */
export const Ground: React.FC<{y?: number; color?: string; edge?: string}> = ({y = 1440, color = '#F3C892', edge = '#E3A96B'}) => (
  <div style={{position: 'absolute', left: -20, right: -20, top: y, bottom: -20, background: color, borderTop: `${SW}px solid ${OUT}`}}>
    <div style={{height: 26, background: edge, borderBottom: `${SW}px solid ${OUT}`}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 32, bottom: 0, backgroundImage: `repeating-linear-gradient(90deg, rgba(43,34,51,0.12) 0 5px, transparent 5px 180px), repeating-linear-gradient(0deg, rgba(43,34,51,0.12) 0 5px, transparent 5px 120px)`}} />
  </div>
);
