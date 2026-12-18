import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Label, Mono, S4, cues} from './kit';

const COLS = ['date', 'product', 'qty', 'store', 'price', 'cust', '…'];
const NEED = new Set([0, 1, 2]);

const Grid: React.FC<{mode: 'row' | 'col'; at: number}> = ({mode, at}) => {
  const frame = useCurrentFrame();
  return (
    <div>
      <div style={{display: 'flex', gap: 4}}>
        {COLS.map((h, j) => (
          <div key={h} style={{width: 78, fontFamily: MONO, fontSize: 18, textAlign: 'center', color: NEED.has(j) ? C.ink : C.muted, fontWeight: NEED.has(j) ? 700 : 400}}>
            {h}
          </div>
        ))}
      </div>
      {Array.from({length: 6}, (_, r) => (
        <div key={r} style={{display: 'flex', gap: 4, marginTop: 4}}>
          {COLS.map((_, j) => {
            const read = mode === 'row' ? prog(frame, at + r * 8, 8) : NEED.has(j) ? prog(frame, at + j * 10, 10) : 0;
            const wasted = mode === 'row' && !NEED.has(j);
            return <div key={j} style={{width: 78, height: 34, borderRadius: 6, backgroundColor: read > 0.5 ? (wasted ? C.bad : C.good) : '#ECE9E0', opacity: read > 0.5 && wasted ? 0.55 : 1}} />;
          })}
        </div>
      ))}
    </div>
  );
};

const LAYERS = [
  ['Query engine', 'Trino · Spark · DataFusion'],
  ['Catalog', 'Unity · Polaris'],
  ['Table format', 'Iceberg · Delta'],
  ['File format', 'Parquet · ORC'],
];

export const S09Columns: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  return (
    <S4 n={9} kicker="Analytics storage" title="Rows vs columns">
      <Reveal at={c.q} style={{position: 'absolute', left: 120, top: 295}}>
        <Label size={36}>Query needs 3 columns of 100+, across a billion rows</Label>
      </Reveal>
      <div style={{position: 'absolute', left: 120, top: 370, display: 'flex', gap: 30}}>
        <Reveal at={c.row}>
          <Card style={{padding: 24}}>
            <Mono color={C.bad}>ROW STORE · READS EVERYTHING</Mono>
            <div style={{marginTop: 12}}>
              <Grid mode="row" at={c.row + 10} />
            </div>
          </Card>
        </Reveal>
        <Reveal at={c.col}>
          <Card style={{padding: 24}}>
            <Mono color={C.good}>COLUMN STORE · READS 3 COLUMNS</Mono>
            <div style={{marginTop: 12}}>
              <Grid mode="col" at={c.col + 10} />
            </div>
          </Card>
        </Reveal>
      </div>
      <Reveal at={c.who} style={{position: 'absolute', left: 120, top: 760, fontFamily: MONO, fontSize: 28, color: C.muted}}>
        Snowflake · BigQuery · DuckDB · Parquet · Arrow
      </Reveal>
      <Reveal at={c.lake} style={{position: 'absolute', left: 120, top: 820, display: 'flex', gap: 14}}>
        {LAYERS.map(([n, ex], i) => (
          <div key={n} style={{width: 405, border: `3px solid ${C.blue}`, borderRadius: 14, padding: '10px 16px', backgroundColor: '#fff', opacity: prog(frame, c.lake + i * 10)}}>
            <div style={{fontWeight: 700, fontSize: 30, color: C.blue}}>{n}</div>
            <div style={{fontFamily: MONO, fontSize: 22, color: C.muted}}>{ex}</div>
          </div>
        ))}
      </Reveal>
    </S4>
  );
};
