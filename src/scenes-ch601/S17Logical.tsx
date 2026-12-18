import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Layer, LoopPacket, S601, Wire, cues, lit} from './kit';

export const S17Logical: React.FC = () => {
  const c = cues(17);
  const frame = useCurrentFrame();
  const recs = [
    {op: 'INSERT', body: 'id=1043 dish=dosa qty=2', col: C.good, at: c.ins},
    {op: 'UPDATE', body: 'key=1043 · qty=3', col: C.blue, at: c.del + 95},
    {op: 'DELETE', body: 'key=1041', col: C.bad, at: c.del},
    {op: 'COMMIT', body: 'tx 77', col: C.ink, at: c.del + 190},
  ];
  const eDec = lit(frame, c.decouple, c.cdc, C.blue);
  const cons = [
    {t: 'Follower', s: 'different version OK', at: c.decouple + 30, y: 300, col: C.blue},
    {t: 'Debezium → warehouse', s: 'reads MySQL binlog · PG', at: c.cdc + 60, y: 470, col: C.amber},
    {t: 'Search · cache', s: 'kept in sync', at: c.cdc + 140, y: 640, col: C.good},
  ];
  const trig = ['orders', 'trigger', 'changes table', 'external process'];
  const eTrig = lit(frame, c.trigger, undefined, C.amber);
  return (
    <S601 n={17} kicker="Replication logs · 3 of 3" title="Logical (row-based) logs">
      <div style={{position: 'absolute', left: 120, top: 292, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, 10, 16)}}>
        one transaction, as rows
      </div>
      {recs.map((r, i) => {
        const p = prog(frame, r.at, 16);
        const s = spot(frame, r.at, 0.1);
        return (
          <div
            key={r.op}
            style={{
              position: 'absolute',
              left: 120,
              top: 340 + i * 92,
              width: 860,
              height: 78,
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              padding: '0 18px',
              borderRadius: 16,
              backgroundColor: C.card,
              border: `4px solid ${s > 0.05 ? r.col : C.line}`,
              opacity: p,
              transform: `translateX(${(1 - p) * -30}px) scale(${1 + 0.03 * s})`,
              boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${r.col}44` : undefined,
            }}
          >
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: r.col, borderRadius: 10, padding: '4px 12px', width: 150, textAlign: 'center'}}>{r.op}</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.ink}}>{r.body}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 120, top: 712, ...eDec.style}}>
        <Chip color={C.blue} bg={C.blueSoft} size={34}>
          no disk blocks: independent of storage
        </Chip>
      </div>
      <Layer>
        {cons.map((k) => (
          <Wire key={k.t} x1={990} y1={500} x2={1196} y2={k.y + 65} p={prog(frame, k.at, 18)} color={k.col} dots={0} width={5} />
        ))}
      </Layer>
      {cons.map((k, i) => (
        <React.Fragment key={k.t}>
          <Box x={1200} y={k.y} w={600} h={130} title={k.t} sub={k.s} titleSize={40} color={k.col} p={prog(frame, k.at, 18)} s={spot(frame, k.at, 0.1)} bob={drift(frame, i, 3)} />
          <LoopPacket x1={990} y1={500} x2={1196} y2={k.y + 65} from={k.at + 20} period={80 + i * 10} color={k.col} label="row" />
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: 1200, top: 790, opacity: prog(frame, c.cdc + 10, 14) * (1 - prog(frame, c.trigger, 20) * 0.5)}}>
        <Chip color="#fff" bg={C.amber} size={32}>
          = change data capture
        </Chip>
      </div>
      {/* trigger-based */}
      <div style={{position: 'absolute', left: 120, top: 800, width: 1060, boxSizing: 'border-box', padding: '14px 22px', borderRadius: 24, backgroundColor: C.amberSoft, border: `4px solid ${C.amber}`, ...eTrig.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38}}>Trigger-based: replication in the app layer</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 10}}>
          {trig.map((t, i) => {
            const at = c.trigger + 60 + i * 40;
            return (
              <React.Fragment key={t}>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: i === 1 ? C.amber : C.muted, borderRadius: 10, padding: '6px 12px', whiteSpace: 'nowrap', opacity: prog(frame, at, 12), transform: `scale(${1 + 0.06 * spot(frame, at, 0)})`}}>{t}</div>
                {i < trig.length - 1 && <div style={{fontFamily: MONO, fontSize: 30, color: C.muted, opacity: prog(frame, at + 20, 12)}}>→</div>}
              </React.Fragment>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', left: 1200, top: 880, display: 'flex', gap: 12, flexWrap: 'wrap', width: 600, opacity: prog(frame, c.trigger + 260, 14)}}>
        <Chip color={C.good} bg={C.goodSoft} size={32}>
          flexible
        </Chip>
        <Chip color={C.bad} bg={C.badSoft} size={32}>
          slower, bug-prone
        </Chip>
      </div>
    </S601>
  );
};
