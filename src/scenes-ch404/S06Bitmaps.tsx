import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Bit, C, CITY, CITY_COL, Fact, HEAD, MONO, Panel, S404, Val, bitsOf, cues, prog, spot} from './kit';

const BX = (j: number) => 720 + j * 90;
const MAPS = [
  {city: 'Delhi', y: 360, k: 'delhi'},
  {city: 'Mumbai', y: 480, k: 'mumbai'},
  {city: 'Pune', y: 600, k: 'pune'},
];

export const S06Bitmaps: React.FC = () => {
  const c = cues(6);
  const frame = useCurrentFrame();
  // each bitmap fills bit by bit from its cue
  const fill = (k: string, j: number) => frame >= c[k] + 10 + j * 4;
  const builtAll = c.pune + 10 + 12 * 4;
  const cursor = frame >= builtAll + 20 ? Math.floor((frame - builtAll - 20) / 22) % 12 : -1;
  const building = MAPS.map((m) => (frame >= c[m.k] && frame < c[m.k] + 10 + 12 * 4 ? Math.floor((frame - c[m.k] - 10) / 4) : -1));
  const activeRow = building.find((b) => b >= 0 && b < 12) ?? cursor;
  return (
    <S404 n={6} kicker="Column compression" title="Bitmap encoding">
      {/* the city column file */}
      <div style={{position: 'absolute', left: 120, top: 280, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink}}>city.file</div>
      <div style={{position: 'absolute', left: 120, top: 326, display: 'flex', flexDirection: 'column', gap: 5}}>
        {CITY.map((ct, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <div style={{width: 44, textAlign: 'right', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{i}</div>
            <Val t={ct} color={CITY_COL[ct]} w={210} h={48} p={prog(frame, 4 + i * 3, 12)} s={activeRow === i ? 0.9 : spot(frame, c.col, 0) * 0.3} soft={activeRow === i} />
          </div>
        ))}
      </div>
      {/* bit index header */}
      <div style={{position: 'absolute', left: 0, top: 300, opacity: prog(frame, c.idea, 16)}}>
        {Array.from({length: 12}).map((_, j) => (
          <div key={j} style={{position: 'absolute', left: BX(j), width: 80, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: activeRow === j ? C.ink : C.muted}}>
            {j}
          </div>
        ))}
      </div>
      {MAPS.map((m) => {
        const bits = bitsOf(m.city);
        const p = prog(frame, c[m.k], 16);
        const s = spot(frame, c[m.k], 0.1);
        const col = CITY_COL[m.city];
        return (
          <React.Fragment key={m.city}>
            <div
              style={{
                position: 'absolute',
                left: 450,
                top: m.y,
                width: 240,
                height: 80,
                boxSizing: 'border-box',
                borderRadius: 14,
                backgroundColor: frame >= c[m.k] ? col : 'transparent',
                border: frame >= c[m.k] ? `4px solid ${col}` : `3px dashed ${C.muted}`,
                color: '#fff',
                fontFamily: HEAD,
                fontWeight: 700,
                fontSize: 44,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: frame >= c[m.k] ? p : 0.4,
                transform: `scale(${1 + 0.05 * s})`,
                boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${col}44` : undefined,
              }}
            >
              {frame >= c[m.k] ? m.city : ''}
            </div>
            {bits.map((b, j) => (
              <div key={j} style={{position: 'absolute', left: BX(j), top: m.y}}>
                <Bit v={b} on={col} w={80} h={80} ghost={!fill(m.k, j)} s={activeRow === j && fill(m.k, j) && b === 1 ? 0.7 : 0} hl={activeRow === j && fill(m.k, j) ? C.ink : undefined} />
              </div>
            ))}
          </React.Fragment>
        );
      })}
      <Fact x={450} y={730} w={640} h={260} at={c.few} next={c.many} color={C.good} title="Few distinct values" line={'3 cities → 3 bitmaps\nmillions of orders,\na few hundred cities'} seed={1} />
      <Panel x={1130} y={730} w={670} h={260} label="Many values?" sub="1 of 12" color={C.bad} p={frame < c.many ? 0.35 : prog(frame, c.many, 16)} dashed={frame < c.many} s={spot(frame, c.many, 0.1)}>
        <div style={{display: 'flex', gap: 6, marginTop: 6}}>
          {Array.from({length: 12}).map((_, j) => (
            <Bit key={j} v={j === 7 ? 1 : 0} on={C.bad} w={46} h={72} size={32} p={frame < c.many ? 0 : prog(frame, c.many + 10 + j * 3, 10)} />
          ))}
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: prog(frame, c.many + 60, 14)}}>almost all zeros</div>
      </Panel>
    </S404>
  );
};
