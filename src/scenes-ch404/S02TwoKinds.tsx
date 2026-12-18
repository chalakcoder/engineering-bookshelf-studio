import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Chip, Fact, HEAD, Layer, LoopPacket, MONO, Panel, S404, Wire, cues, drift, prog, spot} from './kit';

const COLS = ['id', 'date', 'city', 'stat', 'amt', '…'];
const ROWS = 5;
const CW = 112;
const CH = 50;

/** Small table grid; `hlRow` lights one row, `hlCols` lights whole columns (sweeping down with `sweep`). */
const Grid: React.FC<{x: number; y: number; hlRow?: number; hlCols?: number[]; color: string; sweep?: number; p: number}> = ({x, y, hlRow, hlCols = [], color, sweep = 1, p}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: p}}>
    <div style={{display: 'flex', gap: 6}}>
      {COLS.map((h, j) => (
        <div key={h} style={{width: CW, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: hlCols.includes(j) ? color : C.muted}}>
          {h}
        </div>
      ))}
    </div>
    {Array.from({length: ROWS}).map((_, i) => (
      <div key={i} style={{display: 'flex', gap: 6, marginTop: 6}}>
        {COLS.map((h, j) => {
          const on = hlRow === i || (hlCols.includes(j) && i / ROWS <= sweep);
          return <div key={h} style={{width: CW, height: CH, borderRadius: 8, backgroundColor: on ? color : '#ECE9E0', opacity: on ? 0.95 : 1}} />;
        })}
      </div>
    ))}
  </div>
);

export const S02TwoKinds: React.FC = () => {
  const c = cues(2);
  const frame = useCurrentFrame();
  const sweep = frame < c.olap + 40 ? 0 : ((frame - c.olap - 40) % 75) / 60;
  const whP = prog(frame, c.wh, 18);
  const starP = prog(frame, c.star, 18);
  const dims = [
    {t: 'date', x: 1040, y: 760},
    {t: 'city', x: 1040, y: 900},
    {t: 'restaurant', x: 1540, y: 760},
    {t: 'customer', x: 1540, y: 900},
  ];
  return (
    <S404 n={2} kicker="OLTP vs OLAP" title="Two kinds of queries">
      <Panel x={120} y={280} w={820} h={430} label="App · OLTP" sub={frame >= c.engine ? '' : 'get order 1042'} color={C.blue} p={prog(frame, 0, 18)} s={spot(frame, 0, 0.1)} dim={prog(frame, c.olap, 20) * (1 - prog(frame, c.engine, 20))}>
        <div />
      </Panel>
      <Grid x={150} y={370} hlRow={frame >= 30 ? 2 : undefined} color={C.blue} p={prog(frame, 10, 18)} />
      <Panel x={980} y={280} w={820} h={430} label="Dashboard · OLAP" sub={frame >= c.olap && frame < c.engine + 40 ? 'count by city' : ''} color={C.amber} p={frame < c.olap ? 0.35 : prog(frame, c.olap, 18)} dashed={frame < c.olap} s={spot(frame, c.olap, 0.1)}>
        <div />
      </Panel>
      {frame >= c.olap && <Grid x={1010} y={370} hlCols={[1, 2]} sweep={sweep} color={C.amber} p={prog(frame, c.olap + 10, 18)} />}
      {/* engine tags */}
      <div style={{position: 'absolute', left: 690, top: 300, opacity: prog(frame, c.engine, 16), transform: `scale(${1 + 0.06 * spot(frame, c.engine, 0)})`}}>
        <Chip color="#fff" bg={C.blue} size={30}>
          LSM · B-tree
        </Chip>
      </div>
      <div style={{position: 'absolute', left: 1545, top: 300, opacity: prog(frame, c.engine + 50, 16), transform: `scale(${1 + 0.06 * spot(frame, c.engine + 50, 0)})`}}>
        <Chip color="#fff" bg={C.amber} size={30}>
          new engine?
        </Chip>
      </div>

      {/* bottom-left: clash on one DB, then the warehouse pipeline */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - whP}}>
        <Fact x={120} y={750} w={820} h={230} at={c.clash} color={C.bad} title="One DB for both?" line={'heavy scan blocks\nsmall checkout reads'} seed={1} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: whP, pointerEvents: 'none'}}>
        {[
          {t: 'Orders DB', x: 120, col: C.blue},
          {t: 'Warehouse', x: 620, col: C.amber},
        ].map((b, i) => (
          <div
            key={b.t}
            style={{
              position: 'absolute',
              left: b.x,
              top: 770 + drift(frame, i, 3),
              width: 320,
              height: 190,
              boxSizing: 'border-box',
              borderRadius: 22,
              backgroundColor: C.card,
              border: `4px solid ${C.line}`,
              borderTop: `12px solid ${b.col}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: HEAD,
              fontWeight: 700,
              fontSize: 44,
              transform: `scale(${1 + 0.03 * spot(frame, c.wh + i * 30, 0)})`,
            }}
          >
            {b.t}
          </div>
        ))}
        <Layer>
          <Wire x1={450} y1={865} x2={610} y2={865} p={whP} color={C.amber} dots={0} />
        </Layer>
        <div style={{position: 'absolute', left: 485, top: 800, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber}}>ETL</div>
        <LoopPacket x1={455} y1={865} x2={600} y2={865} from={c.wh + 20} period={60} color={C.amber} label="" />
      </div>
      {/* bottom-right: star schema */}
      <Panel x={980} y={735} w={820} h={250} label="" color={C.good} p={frame < c.star ? 0.35 : starP} dashed={frame < c.star} s={spot(frame, c.star, 0.05)}>
        <div />
      </Panel>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: starP}}>
        <Layer>
          {dims.map((d) => (
            <line key={d.t} x1={1390} y1={868} x2={d.x + 120} y2={d.y + 30} stroke={C.good} strokeWidth={5} opacity={0.5} />
          ))}
        </Layer>
        {dims.map((d, i) => (
          <div
            key={d.t}
            style={{
              position: 'absolute',
              left: d.x - (d.x > 1300 ? 0 : 20),
              top: d.y - 10 + drift(frame, i + 3, 2),
              width: 230,
              height: 62,
              borderRadius: 14,
              backgroundColor: C.goodSoft,
              border: `3px solid ${C.good}`,
              fontFamily: MONO,
              fontWeight: 600,
              fontSize: 30,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: prog(frame, c.star + 60 + i * 12, 14),
            }}
          >
            {d.t}
          </div>
        ))}
        <div style={{position: 'absolute', left: 1280, top: 820, width: 220, height: 96, borderRadius: 16, backgroundColor: C.good, color: '#fff', fontFamily: HEAD, fontWeight: 700, fontSize: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', lineHeight: 1}}>
          orders
          <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 500}}>fact</span>
        </div>
      </div>
    </S404>
  );
};
