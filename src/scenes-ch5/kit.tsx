import React from 'react';
import {C, MONO, Scene, sceneTiming} from '../common';

export {Code, Label, MiniTable, Mono, rnd} from '../scenes-ch3/kit';

export const cues = (n: number) => sceneTiming(n, 5).cues;

export const S5: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={5} {...p} />;

/** A row of byte cells, each labelled; used for wire-format diagrams. */
export const Bytes: React.FC<{cells: {t: string; c: string; w?: number}[]; size?: number; show?: number}> = ({cells, size = 24, show = 1}) => (
  <div style={{display: 'flex', gap: 4, flexWrap: 'wrap'}}>
    {cells.map((b, i) => (
      <div
        key={i}
        style={{
          minWidth: (b.w ?? 1) * 44,
          height: 50,
          padding: '0 8px',
          boxSizing: 'border-box',
          borderRadius: 8,
          backgroundColor: b.c,
          color: '#fff',
          fontFamily: MONO,
          fontWeight: 600,
          fontSize: size,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: i / cells.length < show ? 1 : 0,
        }}
      >
        {b.t}
      </div>
    ))}
  </div>
);

/** Rounded status chip. */
export const Chip: React.FC<{color: string; bg: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({color, bg, size = 30, style, children}) => (
  <span style={{display: 'inline-block', fontSize: size, fontWeight: 600, color, backgroundColor: bg, borderRadius: 12, padding: '8px 18px', ...style}}>{children}</span>
);

export const V: React.FC<{v: 1 | 2; size?: number}> = ({v, size = 30}) => (
  <span style={{fontFamily: MONO, fontWeight: 600, fontSize: size, color: '#fff', backgroundColor: v === 1 ? C.blue : C.amber, borderRadius: 8, padding: '2px 12px'}}>v{v}</span>
);
