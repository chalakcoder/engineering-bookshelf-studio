import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, Scene, Takeaway, sceneTiming, useP} from '../common';

const cols = ['order_id', 'date', 'store', 'product', 'revenue'];
const rows = [
  ['8809', '03-02', 'Pune', 'Kettle', '42'],
  ['8810', '03-02', 'Delhi', 'Lamp', '18'],
  ['8811', '03-02', 'Pune', 'Desk', '160'],
  ['8812', '03-03', 'Mumbai', 'Chair', '75'],
  ['8813', '03-03', 'Delhi', 'Mug', '9'],
  ['8814', '03-03', 'Mumbai', 'Rug', '64'],
  ['8815', '03-04', 'Pune', 'Lamp', '18'],
];
const colW = [190, 150, 180, 180, 160];

export const S03OltpOlap: React.FC = () => {
  const c = sceneTiming(3).cues;
  const frame = useCurrentFrame();
  const oltpOn = frame >= c.oneRow && frame < c.ask2;
  const olapCols = useP(c.cols, 20);
  const sweeping = frame >= c.sweep;
  const sweepY = ((frame - c.sweep) % 60) / 60;
  const rowH = 66;
  return (
    <Scene n={3} kicker="OLTP vs OLAP" title="Same data, two shapes of work">
      {/* Table */}
      <Reveal at={c.table} style={{position: 'absolute', left: 120, top: 330}}>
        <Card style={{padding: 20, overflow: 'hidden', position: 'relative'}}>
          <div style={{display: 'flex', fontFamily: MONO, fontSize: 32, fontWeight: 600, color: C.muted, height: rowH, alignItems: 'center'}}>
            {cols.map((h, j) => {
              const hot = j === 2 || j === 4;
              return (
                <div key={h} style={{width: colW[j], paddingLeft: 14, color: hot && olapCols > 0.5 ? C.amber : C.muted}}>
                  {h}
                </div>
              );
            })}
          </div>
          {rows.map((r) => {
            const isTarget = r[0] === '8812';
            const bg = oltpOn && isTarget ? C.blue : 'transparent';
            return (
              <div
                key={r[0]}
                style={{display: 'flex', fontFamily: MONO, fontSize: 36, height: rowH, alignItems: 'center', backgroundColor: bg, borderRadius: 12, color: oltpOn && isTarget ? '#fff' : C.ink, borderTop: `2px solid ${C.line}`}}
              >
                {r.map((v, j) => {
                  const hot = j === 2 || j === 4;
                  const dim = 1 - olapCols * (hot ? 0 : 0.7);
                  return (
                    <div
                      key={j}
                      style={{
                        width: colW[j],
                        paddingLeft: 14,
                        opacity: oltpOn ? 1 : dim,
                        backgroundColor: hot && !oltpOn ? `rgba(217,142,11,${olapCols * 0.18})` : 'transparent',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      {v}
                    </div>
                  );
                })}
              </div>
            );
          })}
          <div style={{fontFamily: MONO, fontSize: 32, color: C.muted, paddingLeft: 14, paddingTop: 12}}>… millions more rows</div>
          {sweeping && frame < c.same ? (
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 20 + rowH + sweepY * rowH * 7.5,
                height: 26,
                background: `linear-gradient(180deg, rgba(217,142,11,0), rgba(217,142,11,0.55))`,
              }}
            />
          ) : null}
        </Card>
      </Reveal>

      {/* OLTP card */}
      <Reveal at={c.ask1} dx={60} dy={0} style={{position: 'absolute', left: 1120, top: 330, width: 680}}>
        <Card style={{padding: 28, borderColor: C.blue}}>
          <div style={{fontFamily: MONO, fontSize: 36, color: C.blue}}>"Show me order 8812"</div>
          <Reveal at={c.oltp}>
            <div style={{fontFamily: HEAD, fontSize: 64, fontWeight: 700, marginTop: 6}}>OLTP</div>
            <div style={{fontSize: 38, color: C.muted}}>1 row by key · ms · 1000s/sec</div>
          </Reveal>
        </Card>
      </Reveal>

      {/* OLAP card */}
      <Reveal at={c.ask2} dx={60} dy={0} style={{position: 'absolute', left: 1120, top: 600, width: 680}}>
        <Card style={{padding: 28, borderColor: C.amber}}>
          <div style={{fontFamily: MONO, fontSize: 36, color: C.amber}}>"Revenue per store?"</div>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 28, height: 90, marginTop: 10}}>
            {[
              ['Pune', 0.9],
              ['Delhi', 0.35],
              ['Mumbai', 0.6],
            ].map(([s, v], i) => {
              const g = interpolate(frame, [c.perStore + i * 6, c.perStore + i * 6 + 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
              return (
                <div key={s as string} style={{display: 'flex', alignItems: 'flex-end', gap: 10}}>
                  <div style={{width: 46, height: (v as number) * 85 * g, backgroundColor: C.amber, borderRadius: 6}} />
                  <div style={{fontFamily: MONO, fontSize: 28, opacity: g}}>{s}</div>
                </div>
              );
            })}
          </div>
          <Reveal at={c.olap}>
            <div style={{fontFamily: HEAD, fontSize: 64, fontWeight: 700, marginTop: 6}}>OLAP</div>
            <div style={{fontSize: 38, color: C.muted}}>millions of rows · few columns</div>
          </Reveal>
        </Card>
      </Reveal>

      <Takeaway at={c.same}>Same data · needle (OLTP) vs sweep (OLAP)</Takeaway>
    </Scene>
  );
};
