import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Layer, LoopPacket, S602, Wire, cues} from './kit';

export const S16Recap: React.FC = () => {
  const c = cues(16);
  const frame = useCurrentFrame();
  const rows = [
    {t: 'Async followers scale reads, but lag', s: '“eventually” has no bound', col: C.blue, at: c.r1},
    {t: 'Read your writes', s: 'own data → leader · window · #position', col: C.good, at: c.r2},
    {t: 'Monotonic reads', s: 'hash each user to one replica', col: C.amber, at: c.r3},
    {t: 'Consistent prefix', s: 'related writes → same shard', col: C.bad, at: c.r4},
    {t: 'Ask the database for guarantees', s: 'transactions (Ch 8) · linearizability (Ch 10)', col: C.ink, at: c.r5},
  ];
  const nx = prog(frame, c.next, 22);
  const clash = frame >= c.next + 120 && ((frame - c.next) % 120) > 60;
  return (
    <S602 n={16} kicker="Recap · Part 2" title="Replication lag, in one look">
      <div style={{position: 'absolute', left: 120, top: 290, width: 1030, display: 'flex', flexDirection: 'column', gap: 16}}>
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
                padding: '12px 22px',
                borderRadius: 20,
                backgroundColor: C.card,
                border: `4px solid ${s > 0.05 ? r.col : C.line}`,
                opacity: p * (1 - dim),
                transform: `translateX(${(1 - p) * -40 + drift(frame, i, 2)}px) scale(${1 + 0.03 * s})`,
                boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${r.col}44` : undefined,
              }}
            >
              <div style={{width: 56, height: 56, flexShrink: 0, borderRadius: 28, backgroundColor: r.col, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, textAlign: 'center', lineHeight: '56px'}}>{i + 1}</div>
              <div>
                <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.1}}>{r.t}</div>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 2}}>{r.s}</div>
              </div>
            </div>
          );
        })}
      </div>
      {/* the running picture, until the teaser takes its place */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: prog(frame, 10, 20) * (1 - nx)}}>
        <Layer>
          <Wire x1={1500} y1={440} x2={1360} y2={600} p={1} color={C.blue} dots={0} />
          <Wire x1={1500} y1={440} x2={1660} y2={600} p={1} color={C.blue} dots={0} dash />
        </Layer>
        <Box x={1340} y={300} w={320} h={140} title="Leader" sub="#2005" color={C.amber} center bob={drift(frame, 5, 3)} />
        <Box x={1200} y={604} w={280} h={140} title="F1" sub="#2005" subColor={C.good} titleSize={44} color={C.good} center bob={drift(frame, 6, 3)} />
        <Box x={1520} y={604} w={280} h={140} title="F2" sub="#1999" subColor={C.bad} titleSize={44} color={C.bad} center bob={drift(frame, 7, 3)} />
        <LoopPacket x1={1500} y1={440} x2={1340} y2={600} from={0} period={70} color={C.blue} label="log" />
        <LoopPacket x1={1500} y1={440} x2={1660} y2={600} from={30} period={220} color={C.blue} label="log…" />
        <div style={{position: 'absolute', left: 1200, top: 790, width: 600, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.bad}}>lag = 6 writes</div>
      </div>
      {/* next part */}
      <div style={{position: 'absolute', left: 1200, top: 290, width: 600, height: 620, boxSizing: 'border-box', padding: '26px 30px', borderRadius: 28, backgroundColor: C.ink, color: '#fff', opacity: nx, transform: `translateY(${(1 - nx) * 40}px) scale(${1 + 0.03 * spot(frame, c.next, 0)})`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#8FA8FF', letterSpacing: 2}}>UP NEXT · PART 3</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 56, lineHeight: 1.08, marginTop: 12}}>Multi-leader replication</div>
        <div style={{position: 'relative', height: 330, marginTop: 26}}>
          {[
            {x: 0, n: 'Leader A', v: '12 MG Road'},
            {x: 290, n: 'Leader B', v: '9 Lake Rd'},
          ].map((l, i) => (
            <div key={l.n} style={{position: 'absolute', left: l.x, top: 10 + drift(frame, i, 3), width: 250, boxSizing: 'border-box', padding: '12px 16px', borderRadius: 16, border: '4px solid #FFB938', fontFamily: MONO, fontWeight: 600, fontSize: 30}}>
              {l.n}
              <div style={{color: clash ? '#FF8A80' : '#5FD39A'}}>{l.v}</div>
            </div>
          ))}
          {frame >= c.next + 30 && (
            <>
              <div style={{position: 'absolute', left: 60 + (((frame - c.next) % 120) / 120) * 300, top: 150, width: 26, height: 26, borderRadius: 13, backgroundColor: '#8FA8FF'}} />
              <div style={{position: 'absolute', left: 360 - (((frame - c.next) % 120) / 120) * 300, top: 190, width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFB938'}} />
            </>
          )}
          <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: '#FF8A80', opacity: clash ? 1 : 0.35}}>conflict!</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1200, width: 600, textAlign: 'center', top: 926, fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: C.blue, opacity: prog(frame, c.thanks, 18), transform: `translateY(${(1 - prog(frame, c.thanks, 18)) * 20}px)`}}>
        Thanks for watching
      </div>
    </S602>
  );
};
