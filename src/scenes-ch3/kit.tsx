import React from 'react';
import {C, MONO, Scene, sceneTiming} from '../common';

export {Label, Mono, rnd} from '../scenes-ch2/kit';

export const cues = (n: number) => sceneTiming(n, 3).cues;

export const S3: React.FC<{n: number; kicker: string; title: string; children: React.ReactNode}> = (p) => <Scene ch={3} {...p} />;

/** Dark code block. */
export const Code: React.FC<{lines: string[]; size?: number; style?: React.CSSProperties}> = ({lines, size = 28, style}) => (
  <div style={{backgroundColor: C.ink, color: '#E9ECF5', borderRadius: 18, padding: '20px 26px', fontFamily: MONO, fontSize: size, lineHeight: 1.45, whiteSpace: 'pre', ...style}}>
    {lines.join('\n')}
  </div>
);

/** Small data table with a title bar. */
export const MiniTable: React.FC<{name: string; rows: string[][]; color?: string; width?: number; size?: number; highlight?: (r: number, c: number) => string | undefined; firstCol?: number}> = ({
  name,
  rows,
  color = C.blue,
  width = 320,
  size = 24,
  highlight,
  firstCol,
}) => (
  <div style={{width, backgroundColor: '#fff', border: `3px solid ${color}`, borderRadius: 14, overflow: 'hidden', fontFamily: MONO, fontSize: size}}>
    <div style={{backgroundColor: color, color: '#fff', fontWeight: 600, padding: '6px 12px'}}>{name}</div>
    {rows.map((r, i) => (
      <div key={i} style={{display: 'flex', borderTop: i ? `2px solid ${C.line}` : undefined}}>
        {r.map((cell, j) => (
          <div key={j} style={{flex: j === 0 && firstCol ? `0 0 ${firstCol}px` : 1, padding: '5px 12px', backgroundColor: highlight?.(i, j), whiteSpace: 'nowrap', overflow: 'hidden'}}>
            {cell}
          </div>
        ))}
      </div>
    ))}
  </div>
);
