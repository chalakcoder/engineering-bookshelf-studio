import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, drift, prog, spot} from '../common';
import {Head, Mono, S7, Shard, cues, dim, glow, loop} from './kit';

const COL: Record<string, string> = {A: C.blue, B: C.amber, C: C.good};

type Cell = {s: string; f?: boolean};

const Rows: React.FC<{rows: Cell[][]; hi?: (r: number, k: number) => number; seed: number}> = ({rows, hi, seed}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 26}}>
      {rows.map((r, i) => (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, transform: `translateX(${drift(frame, seed + i, 3)}px)`}}>
          <div style={{width: 84, height: 72, borderRadius: 14, backgroundColor: C.ink, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>N{i + 1}</div>
          {r.map((cell, k) => (
            <Shard key={k} label={cell.s} color={COL[cell.s]} outline={cell.f} w={84} h={72} style={glow(hi?.(i, k) ?? 0, COL[cell.s])} />
          ))}
        </div>
      ))}
    </div>
  );
};

const NAMES = [
  ['partition', 'Kafka'],
  ['token range', 'Cassandra'],
  ['tablet', 'Bigtable'],
  ['region', 'HBase'],
];

export const S02Versus: React.FC = () => {
  const c = cues(2);
  const frame = useCurrentFrame();
  const sOne = spot(frame, c.one, 0.5);
  const sLead = spot(frame, c.lead, 0.5);
  const col = (x: number, at: number, nextAt: number | undefined, s: number, color: string, children: React.ReactNode) => (
    <Reveal at={at} style={{position: 'absolute', left: x, top: 300, opacity: dim(frame, nextAt)}}>
      <Card style={{width: 530, height: 540, boxSizing: 'border-box', padding: 30, borderTop: `10px solid ${color}`, ...glow(s, color)}}>{children}</Card>
    </Reveal>
  );
  // a replication packet travelling down the left edge of column 1
  const t = loop(frame, 50);
  return (
    <S7 n={2} kicker="The big picture" title="Sharding vs replication">
      {col(
        120,
        c.rep,
        c.shard,
        spot(frame, c.rep + 10),
        C.blue,
        <>
          <Head>Replication</Head>
          <Mono size={30}>SAME DATA, MANY COPIES</Mono>
          <Rows seed={0} rows={[0, 1, 2].map(() => ['A', 'B', 'C'].map((s) => ({s})))} />
          <div style={{position: 'absolute', left: 8, top: 160 + t * 230, width: 16, height: 16, borderRadius: 8, backgroundColor: C.blue, opacity: prog(frame, c.rep + 20)}} />
        </>,
      )}
      {col(
        695,
        c.shard,
        c.both,
        spot(frame, c.shard),
        C.amber,
        <>
          <Head>Sharding</Head>
          <Mono size={30}>ONE PIECE PER NODE</Mono>
          <Rows seed={3} rows={['A', 'B', 'C'].map((s) => [{s}])} hi={(r) => (r === 1 ? sOne : 0)} />
          <div style={{marginTop: 26, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.amber, opacity: prog(frame, c.one)}}>record #42 → only in B</div>
        </>,
      )}
      {col(
        1270,
        c.both,
        undefined,
        spot(frame, c.both),
        C.good,
        <>
          <Head>Both together</Head>
          <Mono size={30}>EACH SHARD, COPIED</Mono>
          <Rows
            seed={6}
            rows={[
              [{s: 'A'}, {s: 'B', f: true}],
              [{s: 'B'}, {s: 'C', f: true}],
              [{s: 'C'}, {s: 'A', f: true}],
            ]}
            hi={(r, k) => (r === 0 ? sLead * (k === 0 ? 1 : 0.7) : 0)}
          />
          <div style={{marginTop: 26, fontSize: 32, opacity: prog(frame, c.lead), lineHeight: 1.3}}>
            <b>solid</b> leader · <span style={{color: C.muted}}>dashed</span> follower
          </div>
        </>,
      )}
      <div style={{position: 'absolute', left: 120, top: 880, display: 'flex', gap: 18, alignItems: 'center'}}>
        <Reveal at={c.names}>
          <Mono size={30} color={C.ink}>A.K.A.</Mono>
        </Reveal>
        {NAMES.map(([n, db], i) => {
          const p = prog(frame, c.names + 12 + i * 14);
          return (
            <div key={n} style={{opacity: p, transform: `translateY(${(1 - p) * 20 + drift(frame, i, 3)}px)`, backgroundColor: '#fff', border: `3px solid ${C.line}`, borderRadius: 14, padding: '8px 16px', fontFamily: MONO, fontSize: 30, whiteSpace: 'nowrap'}}>
              <b style={{color: C.blue}}>{n}</b> <span style={{color: C.muted}}>{db}</span>
            </div>
          );
        })}
      </div>
    </S7>
  );
};
