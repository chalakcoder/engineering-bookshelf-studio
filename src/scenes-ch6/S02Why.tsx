import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog} from '../common';
import {Box, Cross, Layer, LoopPacket, Packet, S6, Wire, cues, emph} from './kit';

const COPIES = [
  {x: 140, city: 'Mumbai'},
  {x: 470, city: 'Frankfurt'},
  {x: 800, city: 'Virginia'},
];

/** Tiny node-graph glyph for each replication family. */
const Glyph: React.FC<{kind: 'single' | 'multi' | 'none'; frame: number}> = ({kind, frame}) => {
  const pulse = 0.6 + 0.4 * Math.sin(frame / 12);
  const dot = (x: number, y: number, col: string, r = 13) => <circle cx={x} cy={y} r={r} fill={col} />;
  return (
    <svg width={150} height={110} viewBox="0 0 150 110">
      {kind === 'single' && (
        <>
          {[20, 55, 90].map((y) => (
            <line key={y} x1={35} y1={55} x2={120} y2={y} stroke={C.blue} strokeWidth={4} opacity={0.5} />
          ))}
          {dot(35, 55, C.amber, 18 * pulse + 4)}
          {[20, 55, 90].map((y) => dot(120, y, C.blue))}
        </>
      )}
      {kind === 'multi' && (
        <>
          <line x1={35} y1={30} x2={115} y2={30} stroke={C.amber} strokeWidth={4} opacity={0.6} />
          <line x1={35} y1={30} x2={75} y2={90} stroke={C.amber} strokeWidth={4} opacity={0.6} />
          <line x1={115} y1={30} x2={75} y2={90} stroke={C.amber} strokeWidth={4} opacity={0.6} />
          {dot(35, 30, C.amber, 12 + 4 * pulse)}
          {dot(115, 30, C.amber, 12 + 4 * (1 - pulse))}
          {dot(75, 90, C.amber, 14)}
        </>
      )}
      {kind === 'none' && (
        <>
          {[20, 55, 90].map((y) => (
            <line key={y} x1={30} y1={55} x2={120} y2={y} stroke={C.good} strokeWidth={4} opacity={0.5} strokeDasharray="8 8" strokeDashoffset={-frame} />
          ))}
          <rect x={14} y={40} width={32} height={32} rx={8} fill={C.ink} />
          {[20, 55, 90].map((y) => dot(120, y, C.good))}
        </>
      )}
    </svg>
  );
};

export const S02Why: React.FC = () => {
  const c = cues(2);
  const frame = useCurrentFrame();
  const down = (i: number) => (i === 1 ? prog(frame, c.avail + 20, 12) * (1 - prog(frame, c.dur - 30, 15)) : i === 0 ? prog(frame, c.dur + 30, 12) * (1 - prog(frame, c.lat - 30, 15)) : 0);
  const deleted = prog(frame, c.backup + 70, 10);
  const purposes = [
    {k: 'avail', next: 'dur', t: 'Availability', s: 'survive a dead machine', col: C.blue},
    {k: 'dur', next: 'lat', t: 'Durability', s: 'survive a dead disk', col: C.good},
    {k: 'lat', next: 'scale', t: 'Low latency', s: 'data near users', col: C.amber},
    {k: 'scale', next: 'fam', t: 'Read scaling', s: 'spread the reads', col: C.blue},
  ] as const;
  const fams = [
    {t: 'Single-leader', s: 'one node takes writes', kind: 'single', col: C.blue},
    {t: 'Multi-leader', s: 'several take writes', kind: 'multi', col: C.amber},
    {t: 'Leaderless', s: 'client writes to many', kind: 'none', col: C.good},
  ] as const;
  return (
    <S6 n={2} kicker="Why replicate" title="Why keep copies?">
      {/* users above each copy */}
      <Layer>
        {COPIES.map((cp, i) => (
          <Wire key={i} x1={cp.x + 135} y1={370} x2={cp.x + 135} y2={455} p={prog(frame, c.lat + i * 10, 16)} color={C.amber} dots={1} period={50 + i * 7} />
        ))}
      </Layer>
      {COPIES.map((cp, i) => (
        <div key={cp.city} style={{position: 'absolute', left: cp.x + 60, top: 300, width: 150, textAlign: 'center', opacity: prog(frame, c.lat + i * 10, 16)}}>
          <svg width={60} height={60} viewBox="0 0 60 60">
            <circle cx={30} cy={18} r={14} fill={C.ink} />
            <path d="M6 58 Q30 22 54 58 Z" fill={C.ink} />
          </svg>
        </div>
      ))}
      {COPIES.map((cp, i) => {
        const d = down(i);
        const col = deleted > 0 ? C.bad : d > 0.5 ? C.bad : C.blue;
        return (
          <React.Fragment key={cp.city}>
            <Box
              x={cp.x}
              y={470}
              w={290}
              h={170}
              p={prog(frame, 10 + i * 12, 20)}
              color={col}
              s={Math.max(emph(frame, c.avail).s * (i === 1 ? 1 : 0.4), emph(frame, c.scale).s, deleted)}
              title={`Copy ${i + 1}`}
              sub={deleted > 0 ? 'orders: gone' : d > 0.5 ? 'down' : cp.city}
              subColor={deleted > 0 || d > 0.5 ? C.bad : C.muted}
              bob={drift(frame, i, 4)}
            />
            <Cross x={cp.x + 262} y={482} size={70} p={d} />
          </React.Fragment>
        );
      })}
      {/* read traffic fanning out */}
      {COPIES.map((cp, i) => (
        <LoopPacket key={i} x1={cp.x + 145} y1={760} x2={cp.x + 145} y2={650} from={c.scale + i * 15} period={60 + i * 9} color={C.blue} label="read" until={c.backup} />
      ))}
      <Packet x1={80} y1={555} x2={1090} y2={555} at={c.backup + 20} len={60} color={C.bad} label="DELETE FROM orders" />
      <div
        style={{
          position: 'absolute',
          left: 140,
          top: 680,
          width: 950,
          padding: '16px 26px',
          boxSizing: 'border-box',
          borderRadius: 20,
          backgroundColor: C.ink,
          color: '#fff',
          fontFamily: HEAD,
          fontWeight: 700,
          fontSize: 44,
          opacity: prog(frame, c.backup + 80, 18),
        }}
      >
        A replica is <span style={{color: '#FF8A80'}}>not</span> a backup
      </div>

      {/* the four purposes */}
      {purposes.map((pp, i) => {
        const e = emph(frame, c[pp.k], c[pp.next]);
        return <Box key={pp.k} x={1170} y={300 + i * 118} w={630} h={104} p={e.p} s={e.s} dim={e.dim} color={pp.col} title={pp.t} sub={pp.s} titleSize={44} style={{padding: '8px 24px'}} />;
      })}

      {/* three families */}
      {fams.map((f, i) => {
        const at = c.fam + i * 45;
        const e = emph(frame, at, c.backup);
        return (
          <Box key={f.t} x={120 + i * 570} y={800} w={540} h={170} p={e.p} s={e.s} dim={e.dim * 0.6} color={f.col} style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: '10px 20px'}}>
            <div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>{f.t}</div>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 6}}>{f.s}</div>
            </div>
            <Glyph kind={f.kind} frame={frame} />
          </Box>
        );
      })}
    </S6>
  );
};
