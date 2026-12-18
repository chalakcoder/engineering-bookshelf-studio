import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Layer, LoopPacket, S603, Wire, cues} from './kit';

export const S16Recap: React.FC = () => {
  const c = cues(16);
  const frame = useCurrentFrame();
  const rows = [
    {t: 'Writes go local: region, device or tab', col: C.amber, at: c.r1},
    {t: 'Wins: latency, outages, offline', col: C.good, at: c.r2},
    {t: 'All-to-all is robust, but messages overtake', col: C.blue, at: c.r3},
    {t: 'Conflicts: home leader · LWW · siblings', col: C.bad, at: c.r4},
    {t: 'Best default for collaboration: CRDTs & OT', col: C.ink, at: c.r5},
  ];
  const nx = prog(frame, c.next, 22);
  const cyc = ((frame - c.next) % 120) / 120;
  return (
    <S603 n={16} kicker="Recap · Part 3" title="Multi-leader, in one look">
      <div style={{position: 'absolute', left: 120, top: 300, width: 1040, display: 'flex', flexDirection: 'column', gap: 16}}>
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
                padding: '16px 22px',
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
      {/* the running picture: two leaders syncing, until the teaser takes its place */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: prog(frame, 10, 20) * (1 - nx)}}>
        <Layer>
          <Wire x1={1500} y1={440} x2={1500} y2={640} p={1} color={C.ink} dots={0} dash />
        </Layer>
        <Box x={1240} y={300} w={520} h={140} title="Leader A" sub="Mumbai · Dec 20" color={C.amber} center bob={drift(frame, 5, 3)} />
        <Box x={1240} y={640} w={520} h={140} title="Leader B" sub="Frankfurt · Dec 27" color={C.blue} center bob={drift(frame, 6, 3)} />
        <LoopPacket x1={1440} y1={445} x2={1440} y2={635} from={0} period={100} color={C.amber} label="sync" />
        <LoopPacket x1={1560} y1={635} x2={1560} y2={445} from={50} period={100} color={C.blue} label="sync" />
        <div style={{position: 'absolute', left: 1240, top: 820, width: 520, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.good}}>CRDT merge → same answer</div>
      </div>
      {/* next part */}
      <div style={{position: 'absolute', left: 1220, top: 300, width: 580, height: 520, boxSizing: 'border-box', padding: '26px 30px', borderRadius: 28, backgroundColor: C.ink, color: '#fff', opacity: nx, transform: `translateY(${(1 - nx) * 40}px) scale(${1 + 0.03 * spot(frame, c.next, 0)})`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#8FA8FF', letterSpacing: 2}}>UP NEXT · PART 4</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, lineHeight: 1.08, marginTop: 12}}>Leaderless replication &amp; quorums</div>
        <div style={{position: 'relative', height: 280, marginTop: 24}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 150, padding: '10px 0', textAlign: 'center', borderRadius: 16, border: '4px solid #FFB938', fontFamily: MONO, fontWeight: 600, fontSize: 30}}>client</div>
          {[0, 1, 2].map((k) => {
            const ok = k < 2;
            const got = frame >= c.next && cyc > 0.55 && ok;
            return (
              <div key={k} style={{position: 'absolute', left: 300, top: k * 90, width: 200, padding: '10px 0', textAlign: 'center', borderRadius: 16, border: `4px solid ${ok ? (got ? '#5FD39A' : '#8FA8FF') : '#FF8A80'}`, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: ok ? '#fff' : '#FF8A80'}}>
                {ok ? (got ? `R${k + 1} ✓ v7` : `R${k + 1}`) : `R3 down`}
              </div>
            );
          })}
          {frame >= c.next &&
            [0, 1].map((k) => (
              <div key={k} style={{position: 'absolute', left: 160 + cyc * 120 * (cyc < 0.55 ? 1 : 0), top: 20 + k * 90 * Math.min(1, cyc * 1.8), width: 22, height: 22, borderRadius: 11, backgroundColor: '#FFB938', opacity: cyc < 0.55 ? 1 : 0}} />
            ))}
          <div style={{position: 'absolute', left: 0, top: 110, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#5FD39A', lineHeight: 1.4, opacity: prog(frame, c.next + 60, 14)}}>n = 3<br />w = 2 · r = 2</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 900, fontFamily: HEAD, fontWeight: 700, fontSize: 50, color: C.blue, opacity: prog(frame, c.thanks, 18), transform: `translateY(${(1 - prog(frame, c.thanks, 18)) * 20}px)`}}>
        Thanks for watching
      </div>
    </S603>
  );
};
