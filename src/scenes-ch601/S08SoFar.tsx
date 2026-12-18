import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, Seesaw, drift, prog, spot} from '../common';
import {Cross, S601, Slot, cues, pulse} from './kit';

export const S08SoFar: React.FC = () => {
  const c = cues(8);
  const frame = useCurrentFrame();
  const dies = prog(frame, c.dies, 24);
  const tiles = [
    {
      at: c.s1,
      n: '1',
      t: 'One leader, one log',
      col: C.amber,
      art: (
        <div style={{display: 'flex', gap: 8, marginTop: 18}}>
          {['#1039', '#1040', '#1041'].map((x) => (
            <Slot key={x} t={x} w={104} color={C.amber} size={30} />
          ))}
        </div>
      ),
    },
    {
      at: c.s2,
      n: '2',
      t: 'Sync · semi · async',
      col: C.blue,
      art: (
        <div style={{display: 'flex', alignItems: 'center', gap: 6, marginTop: 4}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good}}>safe</div>
          <Seesaw tilt={Math.sin(frame / 30) * 10} size={170} />
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber}}>fast</div>
        </div>
      ),
    },
    {
      at: c.s3,
      n: '3',
      t: 'New follower',
      col: C.good,
      art: <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, marginTop: 18, lineHeight: 1.35}}>snapshot @ #5000<br />+ backlog → live</div>,
    },
    {
      at: c.s4,
      n: '4',
      t: 'Follower crash',
      col: C.blue,
      art: <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, marginTop: 18, lineHeight: 1.35}}>resume after #882</div>,
    },
  ];
  return (
    <S601 n={8} kicker="So far" title="Where we are">
      <div style={{position: 'absolute', left: 120, top: 310 - dies * 10, display: 'flex', gap: 33, transform: `scale(${1 - dies * 0.06})`, transformOrigin: 'top center'}}>
        {tiles.map((tl, i) => {
          const p = prog(frame, tl.at, 18);
          const s = spot(frame, tl.at, 0.15);
          const next = tiles[i + 1]?.at ?? c.dies;
          const dim = prog(frame, next, 20) * 0.35 + dies * 0.3;
          return (
            <div
              key={tl.t}
              style={{
                width: 390,
                height: 320,
                boxSizing: 'border-box',
                padding: '20px 24px',
                borderRadius: 26,
                backgroundColor: C.card,
                border: `4px solid ${s > 0.05 ? tl.col : C.line}`,
                borderTop: `14px solid ${tl.col}`,
                opacity: p * (1 - dim),
                transform: `translateY(${(1 - p) * 30 + drift(frame, i, 3)}px) scale(${1 + 0.04 * s})`,
                boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${tl.col}44` : '0 14px 40px rgba(20,24,33,0.08)',
              }}
            >
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: tl.col}}>{tl.n}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, lineHeight: 1.1}}>{tl.t}</div>
              {tl.art}
            </div>
          );
        })}
      </div>
      {/* roadmap of Part 1 */}
      <div style={{position: 'absolute', left: 150, top: 720, width: 1620, opacity: prog(frame, c.s1, 20) * (1 - dies)}}>
        <div style={{position: 'absolute', left: 120, right: 120, top: 22, height: 8, borderRadius: 4, backgroundColor: C.line}} />
        <div style={{position: 'absolute', left: 120, top: 22, height: 8, borderRadius: 4, backgroundColor: C.good, width: (prog(frame, c.s2, 30) + prog(frame, c.s3, 30) + prog(frame, c.s4, 30)) * 276}} />
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          {[
            {t: 'write path', at: c.s1},
            {t: 'sync / async', at: c.s2},
            {t: 'new follower', at: c.s3},
            {t: 'follower crash', at: c.s4},
            {t: 'failover', at: c.dies},
            {t: 'log formats', at: 99999},
          ].map((m, i) => {
            const done = frame >= m.at + 10;
            const pl = i === 4 ? pulse(frame, c.s4 + 40, 40) : 0;
            return (
              <div key={m.t} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 240}}>
                <div style={{width: 52, height: 52, borderRadius: 26, backgroundColor: done ? C.good : '#fff', border: `5px solid ${done ? C.good : i === 4 ? C.bad : C.line}`, boxSizing: 'border-box', boxShadow: pl > 0 ? `0 0 0 ${8 * pl}px ${C.bad}33` : undefined, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, textAlign: 'center', lineHeight: '42px'}}>{done ? '✓' : ''}</div>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: done ? C.ink : i === 4 ? C.bad : C.muted, marginTop: 10, whiteSpace: 'nowrap'}}>{m.t}</div>
              </div>
            );
          })}
        </div>
      </div>
      {/* the cliffhanger */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 50, opacity: dies, transform: `translateY(${(1 - dies) * 40}px)`}}>
        <div style={{position: 'relative', width: 380, height: 200, borderRadius: 28, backgroundColor: C.ink, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', boxShadow: `0 0 0 ${10 * pulse(frame, c.dies + 20, 45)}px ${C.bad}55`}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 60, color: '#fff'}}>Leader</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#FF8A80'}}>no heartbeat…</div>
          <Cross x={360} y={20} size={90} p={prog(frame, c.dies + 40, 14)} />
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 80, color: C.bad}}>What if the leader dies?</div>
      </div>
    </S601>
  );
};
