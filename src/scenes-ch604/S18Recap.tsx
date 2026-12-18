import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Layer, LoopPacket, Rep, S604, Wire, cues} from './kit';

export const S18Recap: React.FC = () => {
  const c = cues(18);
  const frame = useCurrentFrame();
  const rows = [
    {t: 'No leader · catch up by repair, hints, Merkle', col: C.blue, at: c.r1},
    {t: 'w + r > n overlaps, yet stale reads leak', col: C.bad, at: c.r2},
    {t: 'Concurrency: version vectors + tombstones', col: C.good, at: c.r3},
  ];
  const parts = [
    {n: 'PART 1', t: 'Leaders & failover', col: C.amber},
    {n: 'PART 2', t: 'Replication lag', col: C.blue},
    {n: 'PART 3', t: 'Multi-leader conflicts', col: C.bad},
    {n: 'PART 4', t: 'Leaderless quorums', col: C.good},
  ];
  const nx = prog(frame, c.next, 22);
  const split = prog(frame, c.next + 60, 40);
  return (
    <S604 n={18} kicker="Recap · Part 4 · Chapter 6" title="Leaderless & quorums, in one look">
      <div style={{position: 'absolute', left: 120, top: 290, width: 1080, display: 'flex', flexDirection: 'column', gap: 16}}>
        {rows.map((r, i) => {
          const p = prog(frame, r.at, 18);
          const s = spot(frame, r.at, 0.1);
          const next = rows[i + 1]?.at ?? c.look;
          const dim = prog(frame, next, 20) * 0.25;
          return (
            <div
              key={r.t}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                minHeight: 100,
                boxSizing: 'border-box',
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
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.12}}>{r.t}</div>
            </div>
          );
        })}
      </div>
      {/* running picture, until the teaser */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: prog(frame, 10, 20) * (1 - nx)}}>
        <Layer>
          {[300, 450, 600].map((y, i) => (
            <Wire key={i} x1={1320} y1={460} x2={1556} y2={y + 50} p={1} color={C.blue} dots={0} />
          ))}
        </Layer>
        <div style={{position: 'absolute', left: 1240, top: 400, width: 80, height: 120, borderRadius: 20, backgroundColor: C.ink, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>app</div>
        {[300, 450, 600].map((y, i) => (
          <Rep key={i} x={1560} y={y} w={240} h={110} size={44} name={`R${i + 1}`} v={i === 2 ? 6 : 7} bob={drift(frame, i + 4, 3)} />
        ))}
        {[300, 450, 600].map((y, i) => (
          <LoopPacket key={i} x1={1320} y1={460} x2={1556} y2={y + 50} from={0} period={90} offset={i * 0.2} color={i === 2 ? C.muted : C.blue} label={i === 2 ? 'v6' : 'v7'} />
        ))}
      </div>
      {/* chapter 6 strip */}
      <div style={{position: 'absolute', left: 120, top: 720, width: 1680, display: 'flex', gap: 24}}>
        {parts.map((pt, i) => {
          const at = c.look + 40 + i * 45;
          const p = prog(frame, at, 16);
          const s = spot(frame, at, i === 3 ? 0.3 : 0.05);
          return (
            <div
              key={pt.n}
              style={{
                flex: 1,
                height: 168,
                boxSizing: 'border-box',
                padding: '12px 22px',
                borderRadius: 22,
                backgroundColor: i === 3 ? C.ink : C.card,
                color: i === 3 ? '#fff' : C.ink,
                border: `4px solid ${s > 0.05 ? pt.col : C.line}`,
                borderTop: `12px solid ${pt.col}`,
                opacity: p,
                transform: `translateY(${(1 - p) * 30 + drift(frame, i + 8, 2)}px) scale(${1 + 0.04 * s})`,
              }}
            >
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: pt.col}}>{pt.n}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 36, lineHeight: 1.08, marginTop: 4}}>{pt.t}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 120, top: 676, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.look, 16)}}>CHAPTER 6 · REPLICATION · COMPLETE ✓</div>
      {/* next chapter */}
      <div style={{position: 'absolute', left: 1240, top: 290, width: 560, height: 370, boxSizing: 'border-box', padding: '24px 30px', borderRadius: 28, backgroundColor: C.ink, color: '#fff', opacity: nx, transform: `translateY(${(1 - nx) * 40}px) scale(${1 + 0.03 * spot(frame, c.next, 0)})`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#8FA8FF', letterSpacing: 2}}>UP NEXT · CHAPTER 7</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 64, lineHeight: 1.05, marginTop: 10}}>Sharding</div>
        <div style={{position: 'relative', height: 170, marginTop: 20}}>
          {['A–H', 'I–P', 'Q–Z'].map((t, i) => (
            <div
              key={t}
              style={{
                position: 'absolute',
                left: (1 - split) * 150 + split * i * 165,
                top: 20 + (1 - split) * i * 8,
                width: (1 - split) * 200 + split * 150,
                height: 120,
                boxSizing: 'border-box',
                borderRadius: 16,
                border: `4px solid ${['#FFB938', '#5FD39A', '#8FA8FF'][i]}`,
                backgroundColor: '#262C3E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: MONO,
                fontWeight: 600,
                fontSize: 32,
                transform: `translateY(${drift(frame, i, 3) * split}px)`,
              }}
            >
              {split > 0.5 ? t : i === 2 ? 'all data' : ''}
            </div>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 918, fontFamily: HEAD, fontWeight: 700, fontSize: 50, color: C.blue, opacity: prog(frame, c.thanks, 18), transform: `translateY(${(1 - prog(frame, c.thanks, 18)) * 20}px)`}}>
        Thanks for watching
      </div>
    </S604>
  );
};
