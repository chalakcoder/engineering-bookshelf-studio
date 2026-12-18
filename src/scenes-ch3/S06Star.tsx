import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Pill, Reveal, prog} from '../common';
import {MiniTable, S3, cues} from './kit';

const DIMS = [
  {name: 'dim_customer', x: 120, y: 470, rows: [['who', 'Meera']]},
  {name: 'dim_date', x: 760, y: 295, rows: [['when', '2026-12-07']]},
  {name: 'dim_store', x: 760, y: 770, rows: [['where', 'Pune #4']]},
  {name: 'dim_product', x: 1400, y: 470, rows: [['what', 'Drill X2']]},
];

export const S06Star: React.FC = () => {
  const c = cues(6);
  const frame = useCurrentFrame();
  const snow = prog(frame, c.snow, 20);
  const centre = {x: 960, y: 590};
  return (
    <S3 n={6} kicker="Analytics schemas" title="Stars and snowflakes">
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {DIMS.map((d, i) => {
          const p = prog(frame, c.dims + i * 12, 20);
          const x = d.x + 200;
          const y = d.y + 50;
          return <line key={d.name} x1={centre.x} y1={centre.y} x2={centre.x + (x - centre.x) * p} y2={centre.y + (y - centre.y) * p} stroke={C.muted} strokeWidth={4} strokeDasharray="12 8" />;
        })}
        <line x1={1600} y1={570} x2={1600} y2={570 + 150 * snow} stroke={C.muted} strokeWidth={4} strokeDasharray="12 8" />
      </svg>
      <Reveal at={c.fact} style={{position: 'absolute', left: 700, top: 480}}>
        <MiniTable
          name="fact_sales · 1 row per item sold"
          color={C.ink}
          width={520}
          size={24}
          rows={[
            ['cust', 'date', 'store', 'prod', 'qty'],
            ['12', '1207', '4', '88', '1'],
            ['12', '1207', '4', '91', '2'],
            ['40', '1207', '9', '88', '1'],
          ]}
        />
      </Reveal>
      {DIMS.map((d, i) => (
        <div key={d.name} style={{position: 'absolute', left: d.x, top: d.y, opacity: prog(frame, c.dims + i * 12)}}>
          <MiniTable name={d.name} width={400} size={26} color={C.blue} rows={d.rows} />
        </div>
      ))}
      <div style={{position: 'absolute', left: 1400, top: 720, opacity: snow}}>
        <MiniTable name="dim_category" width={400} size={26} color={C.amber} rows={[['type', 'Power tools']]} />
        <div style={{fontSize: 30, fontWeight: 700, color: C.amber, marginTop: 8}}>split further = snowflake ❄</div>
      </div>
      <Reveal at={c.fine} style={{position: 'absolute', left: 120, top: 910}}>
        <Pill color={C.good} bg={C.goodSoft} style={{fontSize: 34}}>
          History doesn't change → denormalizing is fine here
        </Pill>
      </Reveal>
    </S3>
  );
};
