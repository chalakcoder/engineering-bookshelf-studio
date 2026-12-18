import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Layer, LoopPacket, S601, Wire, cues} from './kit';

export const S18Recap: React.FC = () => {
  const c = cues(18);
  const frame = useCurrentFrame();
  const rows = [
    {t: 'One leader, one ordered log', col: C.amber, at: c.r1},
    {t: 'Sync: durable · Async: fast, may lose OKs', col: C.blue, at: c.r2},
    {t: 'New follower: snapshot + exact position', col: C.good, at: c.r3},
    {t: 'Failover: lost writes, reused IDs, split brain', col: C.bad, at: c.r4},
    {t: 'Logs: statement · WAL · logical → CDC', col: C.ink, at: c.r5},
  ];
  const nx = prog(frame, c.next, 22);
  const lagT = ((frame - c.next) % 150) / 150;
  const arrived = frame >= c.next && lagT > 0.7;
  return (
    <S601 n={18} kicker="Recap · Part 1" title="Leaders & followers, in one look">
      <div style={{position: 'absolute', left: 120, top: 300, width: 1020, display: 'flex', flexDirection: 'column', gap: 14}}>
        {rows.map((r, i) => {
          const p = prog(frame, r.at, 18);
          const s = spot(frame, r.at, 0.1);
          const next = rows[i + 1]?.at ?? c.next;
          const dim = prog(frame, next, 20) * 0.25;
          return (
            <div
              key={r.t}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                padding: '14px 22px',
                borderRadius: 20,
                backgroundColor: C.card,
                border: `4px solid ${s > 0.05 ? r.col : C.line}`,
                opacity: p * (1 - dim),
                transform: `translateX(${(1 - p) * -40 + drift(frame, i, 2)}px) scale(${1 + 0.03 * s})`,
                boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${r.col}44` : undefined,
              }}
            >
              <div style={{width: 56, height: 56, flexShrink: 0, borderRadius: 28, backgroundColor: r.col, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, textAlign: 'center', lineHeight: '56px'}}>{i + 1}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.1}}>{r.t}</div>
            </div>
          );
        })}
      </div>
      {/* the running picture, until the teaser takes its place */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: prog(frame, 10, 20) * (1 - nx)}}>
        <Layer>
          <Wire x1={1500} y1={440} x2={1340} y2={600} p={1} color={C.blue} dots={0} />
          <Wire x1={1500} y1={440} x2={1660} y2={600} p={1} color={C.blue} dots={0} />
        </Layer>
        <Box x={1340} y={300} w={320} h={140} title="Leader" sub="#1045" color={C.amber} center bob={drift(frame, 5, 3)} />
        <Box x={1200} y={604} w={280} h={130} title="F1" sub="#1042" titleSize={40} color={C.blue} center bob={drift(frame, 6, 3)} />
        <Box x={1520} y={604} w={280} h={130} title="F2" sub="#1038" titleSize={40} color={C.blue} center bob={drift(frame, 7, 3)} />
        <LoopPacket x1={1500} y1={440} x2={1340} y2={600} from={0} period={90} color={C.blue} label="log" />
        <LoopPacket x1={1500} y1={440} x2={1660} y2={600} from={30} period={90} color={C.blue} label="log" />
      </div>
      {/* next part */}
      <div style={{position: 'absolute', left: 1200, top: 300, width: 600, height: 560, boxSizing: 'border-box', padding: '26px 30px', borderRadius: 28, backgroundColor: C.ink, color: '#fff', opacity: nx, transform: `translateY(${(1 - nx) * 40}px) scale(${1 + 0.03 * spot(frame, c.next, 0)})`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#8FA8FF', letterSpacing: 2}}>UP NEXT · PART 2</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 54, lineHeight: 1.08, marginTop: 12}}>Replication lag &amp; its anomalies</div>
        <div style={{position: 'relative', height: 250, marginTop: 24}}>
          <div style={{position: 'absolute', left: 0, top: 10, width: 260, boxSizing: 'border-box', padding: '12px 16px', borderRadius: 16, border: '4px solid #FFB938', fontFamily: MONO, fontWeight: 600, fontSize: 30}}>
            Leader
            <div style={{color: '#5FD39A'}}>comments: 1</div>
          </div>
          <div style={{position: 'absolute', left: 280, top: 130, width: 260, boxSizing: 'border-box', padding: '12px 16px', borderRadius: 16, border: `4px solid ${arrived ? '#5FD39A' : '#FF8A80'}`, fontFamily: MONO, fontWeight: 600, fontSize: 30}}>
            Follower
            <div style={{color: arrived ? '#5FD39A' : '#FF8A80'}}>comments: {arrived ? 1 : 0}</div>
          </div>
          {frame >= c.next && !arrived && (
            <div style={{position: 'absolute', left: 200 + lagT * 120, top: 120 + lagT * 40, width: 24, height: 24, borderRadius: 12, backgroundColor: '#8FA8FF'}} />
          )}
        </div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 900, fontFamily: HEAD, fontWeight: 700, fontSize: 50, color: C.blue, opacity: prog(frame, c.thanks, 18), transform: `translateY(${(1 - prog(frame, c.thanks, 18)) * 20}px)`}}>
        Thanks for watching
      </div>
    </S601>
  );
};
