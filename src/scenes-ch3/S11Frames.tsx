import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, Reveal, prog} from '../common';
import {Label, MiniTable, Mono, S3, cues, rnd} from './kit';

const COLS = 14;
const ROWS = 7;

export const S11Frames: React.FC = () => {
  const c = cues(11);
  const frame = useCurrentFrame();
  return (
    <S3 n={11} kicker="DataFrames & matrices" title="From tables to matrices">
      <Reveal at={c.df} style={{position: 'absolute', left: 120, top: 300}}>
        <Mono>DATAFRAME · LONG FORMAT</Mono>
        <div style={{marginTop: 12}}>
          <MiniTable
            name="ratings"
            width={420}
            size={28}
            rows={[
              ['user', 'product', 'rating'],
              ['u1', 'drill', '5'],
              ['u1', 'saw', '3'],
              ['u2', 'drill', '4'],
              ['u3', 'lathe', '2'],
              ['u3', 'saw', '5'],
            ]}
            highlight={(r) => (r === 0 ? C.blueSoft : undefined)}
          />
        </div>
        <div style={{fontSize: 30, color: C.muted, marginTop: 14, width: 420}}>Transformed step by step, not with one big query</div>
      </Reveal>
      <Reveal at={c.matrix} style={{position: 'absolute', left: 590, top: 470, fontSize: 60, color: C.muted}}>
        →
      </Reveal>
      <Reveal at={c.grid} style={{position: 'absolute', left: 680, top: 300}}>
        <Mono>MATRIX · USERS × PRODUCTS (MOSTLY EMPTY)</Mono>
        <div style={{display: 'grid', gridTemplateColumns: `repeat(${COLS}, 44px)`, gap: 6, marginTop: 14}}>
          {Array.from({length: COLS * ROWS}, (_, i) => {
            const filled = rnd(i + 900) > 0.82;
            const p = prog(frame, c.grid + 10 + (i % COLS) * 1.5 + Math.floor(i / COLS) * 3, 10);
            return (
              <div key={i} style={{width: 44, height: 44, borderRadius: 6, backgroundColor: filled ? C.blue : '#ECE9E0', color: '#fff', fontFamily: MONO, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p}}>
                {filled ? 1 + Math.floor(rnd(i) * 5) : ''}
              </div>
            );
          })}
        </div>
        <div style={{fontSize: 30, color: C.muted, marginTop: 12}}>…and thousands more columns: sparse</div>
      </Reveal>
      <Reveal at={c.onehot} style={{position: 'absolute', left: 120, top: 800, display: 'flex', alignItems: 'center', gap: 30}}>
        <div>
          <Label size={38}>One-hot encoding</Label>
          <div style={{fontSize: 30, color: C.muted, width: 400}}>categories → columns of 1s and 0s</div>
        </div>
        <MiniTable
          name="parts"
          color={C.amber}
          width={1100}
          size={26}
          rows={[
            ['part', 'material', 'is_steel', 'is_aluminium', 'is_titanium'],
            ['P-1', 'steel', '1', '0', '0'],
            ['P-2', 'titanium', '0', '0', '1'],
          ]}
          highlight={(r, col) => (r > 0 && col > 1 ? C.amberSoft : undefined)}
        />
      </Reveal>
    </S3>
  );
};
