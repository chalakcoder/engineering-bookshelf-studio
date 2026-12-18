import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, drift, prog} from '../common';
import {Box, Chip, Layer, LoopPacket, S6, Wire, cues, emph} from './kit';

const ROWS = [
  {k: 'stmt', n: 'wal', t: 'Statement', s: 'ship the SQL', pay: 'NOW()', r: 'Values differ ✗', rs: 'NOW() runs again', col: C.bad},
  {k: 'wal', n: 'logical', t: 'WAL bytes', s: 'ship disk blocks', pay: 'blk 7731: 3f 9a 00', r: 'Same version only', rs: 'tied to disk format', col: C.amber},
  {k: 'logical', n: 'cdc', t: 'Logical rows', s: 'ship row changes', pay: 'id=42 login=10:04:11', r: 'Any version ✓', rs: 'zero-downtime upgrades', col: C.good},
] as const;

export const S07Logs: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  const eShip = emph(frame, c.ship, c.stmt);
  const eCdc = emph(frame, c.cdc);
  return (
    <S6 n={7} kicker="Single-leader" title="What goes in the log?">
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 280,
          width: 1680,
          boxSizing: 'border-box',
          backgroundColor: C.ink,
          color: '#E9ECF5',
          borderRadius: 18,
          padding: '16px 28px',
          fontFamily: MONO,
          fontSize: 36,
          opacity: eShip.p,
          boxShadow: eShip.s > 0 ? `0 0 0 ${8 * eShip.s}px ${C.blue}55` : undefined,
        }}
      >
        UPDATE users SET last_login = <span style={{color: '#FFB938'}}>NOW()</span> WHERE id = 42
      </div>
      <Layer>
        {ROWS.map((r, i) => (
          <Wire key={r.k} x1={560} y1={460 + i * 160} x2={1330} y2={460 + i * 160} p={prog(frame, c[r.k], 18)} color={r.col} dots={0} />
        ))}
        <Wire x1={1570} y1={880} x2={1570} y2={900} p={eCdc.p} color={C.good} dots={0} />
      </Layer>
      {ROWS.map((r, i) => {
        const e = emph(frame, c[r.k], c[r.n]);
        const y = 390 + i * 160;
        return (
          <React.Fragment key={r.k}>
            <Box x={120} y={y} w={440} h={140} p={e.p} s={e.s} dim={e.dim * 0.5} color={r.col} title={r.t} sub={r.s} style={{padding: '8px 24px'}} />
            <LoopPacket x1={580} y1={y + 70} x2={1310} y2={y + 70} from={c[r.k] + 15} period={110} offset={0.2} color={r.col} label={r.pay} />
            <Box x={1340} y={y} w={460} h={140} p={prog(frame, c[r.k] + 45, 18)} s={e.s} dim={e.dim * 0.5} color={r.col} title={r.r} sub={r.rs} titleSize={44} style={{padding: '8px 24px'}} bob={drift(frame, i, 2)} />
          </React.Fragment>
        );
      })}
      <Box x={1340} y={900} w={460} h={90} p={eCdc.p} s={eCdc.s} color={C.blue} title="→ Warehouse" titleSize={44} style={{padding: '6px 24px'}} />
      <div style={{position: 'absolute', left: 120, top: 905, opacity: eCdc.p}}>
        <Chip color={C.blue} bg={C.blueSoft} size={36}>
          Change data capture reads the logical log
        </Chip>
      </div>
    </S6>
  );
};
