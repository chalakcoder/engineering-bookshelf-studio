import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Fact, MONO, Panel, S404, cues, drift, prog, spot} from './kit';

const HEAD_COLS = ['id', 'date', 'city', 'status', 'amount', '+95 more'];
const ROWS = [
  ['1042', 'Mon', 'Delhi', 'picked', '₹420', '…'],
  ['1043', 'Mon', 'Pune', 'placed', '₹180', '…'],
  ['1044', 'Tue', 'Mumbai', 'cancel', '₹650', '…'],
];
const RC = [C.blue, C.amber, C.good];
const SHORT = ['id', 'date', 'city', 'stat', 'amt'];

const Blk: React.FC<{t: string; col: string; w?: number; s?: number; p?: number; dim?: number}> = ({t, col, w = 100, s = 0, p = 1, dim = 0}) => (
  <div
    style={{
      width: w,
      height: 64,
      flexShrink: 0,
      borderRadius: 10,
      backgroundColor: col,
      color: '#fff',
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: 30,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: p * (1 - 0.6 * dim),
      transform: `translateY(${(1 - p) * -20}px) scale(${1 + 0.12 * s})`,
      boxShadow: s > 0.02 ? `0 0 0 ${6 * s}px ${col}66` : undefined,
    }}
  >
    {t}
  </div>
);

export const S04Layout: React.FC = () => {
  const c = cues(4);
  const frame = useCurrentFrame();
  const rowP = prog(frame, c.row, 18);
  const colP = (j: number) => prog(frame, c.col + 20 + j * 14, 16);
  const align = frame >= c.align;
  const alS = spot(frame, c.align, 0.35);
  // read head sweeping the row store (all columns), column store highlights one file at a time
  const sweep = ((frame - c.row) % 120) / 120;
  const fileOn = Math.floor(((frame - c.col) % 150) / 50) + 1; // date, city, status cycle
  const blockP = prog(frame, c.block, 18);
  return (
    <S404 n={4} kicker="Same table, two layouts" title="Row vs column layout">
      {/* the logical table */}
      <Panel x={120} y={280} w={1130} h={290} label="orders" sub="100 columns" color={C.ink} p={prog(frame, 0, 18)} s={spot(frame, 0, 0.05)} gap={6}>
        <div style={{display: 'flex', gap: 8}}>
          {HEAD_COLS.map((h) => (
            <div key={h} style={{width: 170, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>
              {h}
            </div>
          ))}
        </div>
        {ROWS.map((r, i) => (
          <div key={i} style={{display: 'flex', gap: 8, opacity: prog(frame, 10 + i * 8, 14)}}>
            {r.map((v, j) => (
              <div
                key={j}
                style={{
                  width: 170,
                  height: 46,
                  boxSizing: 'border-box',
                  borderRadius: 8,
                  borderLeft: `8px solid ${RC[i]}`,
                  backgroundColor: align && i === 1 ? C.amberSoft : '#F1EFE7',
                  fontFamily: MONO,
                  fontWeight: 600,
                  fontSize: 30,
                  paddingLeft: 10,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {v}
              </div>
            ))}
          </div>
        ))}
      </Panel>
      <Fact x={1290} y={280} w={510} h={135} at={c.block} next={c.wide} color={C.amber} title="Blocks" line="Parquet row groups" seed={1} />
      <Fact x={1290} y={435} w={510} h={135} at={c.wide} color={C.bad} title="≠ wide-column" line="Bigtable, HBase: rows" seed={2} />

      {/* row store on disk */}
      <div style={{position: 'absolute', left: 120, top: 598, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: frame >= c.row ? C.ink : C.muted}}>ROW STORE · one row after another</div>
      <div style={{position: 'absolute', left: 120, top: 648, display: 'flex', gap: 6, opacity: frame < c.row ? 0.25 : 1}}>
        {ROWS.map((_, i) => (
          <div key={i} style={{display: 'flex', gap: 6, marginRight: 14}}>
            {SHORT.map((h, j) => {
              const idx = i * 5 + j;
              const lit = frame >= c.row && frame < c.col && Math.floor(sweep * 15) === idx;
              return <Blk key={h} t={h} col={frame < c.row ? C.line : RC[i]} p={frame < c.row ? 1 : prog(frame, c.row + idx * 4, 10)} s={lit ? 0.8 : align && i === 1 ? alS : 0} dim={align && i !== 1 ? 0.6 : 0} />;
            })}
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 120, top: 730, width: 1600 * rowP, height: 6, borderRadius: 3, backgroundColor: C.blue, opacity: 0.35}} />

      {/* column store on disk */}
      <div style={{position: 'absolute', left: 120, top: 770, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: frame >= c.col ? C.ink : C.muted}}>COLUMN STORE · one file per column</div>
      <div style={{position: 'absolute', left: 1050, top: 770, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: prog(frame, c.align + 20, 16)}}>row 23 = 23rd entry in every file</div>
      <div
        style={{
          position: 'absolute',
          left: 104,
          top: 812,
          width: 1712,
          height: 172,
          boxSizing: 'border-box',
          borderRadius: 18,
          border: `4px dashed ${C.amber}`,
          opacity: blockP * (1 - 0.6 * prog(frame, c.wide, 20)),
        }}
      />
      <div style={{position: 'absolute', left: 120, top: 826, display: 'flex', gap: 30}}>
        {SHORT.map((h, j) => {
          const p = frame < c.col ? 0 : colP(j);
          const on = frame >= c.col + 120 && frame < c.align && fileOn === j;
          return (
            <div key={h} style={{position: 'relative', opacity: frame < c.col ? 0.25 : 1, transform: `translateY(${drift(frame, j, 2)}px)`}}>
              <div style={{display: 'flex', gap: 6, padding: 8, borderRadius: 14, border: `4px solid ${on ? C.ink : C.line}`, backgroundColor: on ? '#fff' : 'transparent'}}>
                {ROWS.map((_, i) => (
                  <Blk key={i} t={h} w={92} col={frame < c.col ? C.line : RC[i]} p={frame < c.col ? 1 : p} s={align && i === 1 ? alS : 0} dim={align && i !== 1 ? 0.6 : 0} />
                ))}
              </div>
              <div style={{textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 4, opacity: p}}>{h}.file</div>
            </div>
          );
        })}
      </div>
    </S404>
  );
};
