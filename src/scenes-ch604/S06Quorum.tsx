import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Rep, S604, Verdict, cues, lit} from './kit';

const NX = (i: number) => 160 + i * 330;

export const S06Quorum: React.FC = () => {
  const c = cues(6);
  const frame = useCurrentFrame();
  const wAt = c.trace + 60;
  const rAt = c.trace + 200;
  const wBand = prog(frame, wAt, 24);
  const rBand = prog(frame, rAt, 24);
  const ov = prog(frame, c.overlap, 18);
  const defs = [
    {k: 'n', t: 'replicas per value', at: 20, next: c.w, col: C.ink},
    {k: 'w', t: 'OKs per write', at: c.w, next: c.r, col: C.blue},
    {k: 'r', t: 'replies per read', at: c.r, next: c.rule, col: C.amber},
  ];
  return (
    <S604 n={6} kicker="Quorums · the math" title="Why w + r > n works">
      {defs.map((d, i) => {
        const l = lit(frame, d.at, d.next, d.col);
        return (
          <div key={d.k} style={{position: 'absolute', left: 120 + i * 410, top: 290, width: 380, height: 150, boxSizing: 'border-box', padding: '14px 24px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${l.s > 0.05 ? d.col : C.line}`, borderLeft: `12px solid ${d.col}`, display: 'flex', alignItems: 'center', gap: 22, ...l.style}}>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 84, color: d.col, lineHeight: 1}}>{d.k}</div>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, lineHeight: 1.1}}>{d.t}</div>
          </div>
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: 1360,
          top: 290,
          width: 440,
          height: 150,
          borderRadius: 24,
          backgroundColor: C.ink,
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: MONO,
          fontWeight: 600,
          fontSize: 72,
          opacity: prog(frame, c.rule, 18),
          transform: `scale(${1 + 0.06 * spot(frame, c.rule, 0.1)})`,
          boxShadow: `0 0 0 ${10 * spot(frame, c.rule, 0)}px ${C.good}55`,
        }}
      >
        w + r &gt; n
      </div>
      {/* trace */}
      <div style={{position: 'absolute', left: 120, top: 470, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, opacity: prog(frame, c.trace, 16)}}>
        n = 5 · w = 3 · r = 3
      </div>
      {/* overlap column */}
      <div style={{position: 'absolute', left: NX(2) - 16, top: 510, width: 312, height: 330, borderRadius: 26, backgroundColor: C.goodSoft, border: `5px solid ${C.good}`, opacity: ov, boxShadow: `0 0 0 ${10 * spot(frame, c.overlap, 0.2)}px ${C.good}44`}} />
      {[0, 1, 2, 3, 4].map((i) => {
        const inW = i <= 2 && frame >= wAt + 20;
        const readIt = i >= 2 && frame >= rAt + 20;
        return (
          <Rep
            key={i}
            x={NX(i)}
            y={526}
            w={280}
            h={150}
            name={`R${i + 1}`}
            v={frame < c.trace ? null : inW ? 8 : 7}
            vs={inW ? spot(frame, wAt + 20, 0) : 0}
            status={readIt && inW ? 'both' : readIt ? 'read' : inW ? 'written' : ' '}
            statusColor={readIt && inW ? C.good : readIt ? C.amber : C.blue}
            color={i === 2 && ov > 0.5 ? C.good : inW ? C.blue : readIt ? C.amber : C.ink}
            p={prog(frame, 40 + i * 8, 18)}
            s={i === 2 ? spot(frame, c.overlap, 0.3) : 0}
            bob={drift(frame, i, 3)}
          />
        );
      })}
      {/* bands */}
      <div style={{position: 'absolute', left: NX(0), top: 700, width: (NX(2) + 280 - NX(0)) * wBand, height: 56, borderRadius: 28, backgroundColor: C.blue, opacity: 0.9, overflow: 'hidden'}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', lineHeight: '56px', paddingLeft: 24, whiteSpace: 'nowrap'}}>write set · w = 3</div>
      </div>
      <div style={{position: 'absolute', left: NX(2), top: 770, width: (NX(4) + 280 - NX(2)) * rBand, height: 56, borderRadius: 28, backgroundColor: C.amber, opacity: 0.9, overflow: 'hidden'}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', lineHeight: '56px', paddingLeft: 340, whiteSpace: 'nowrap'}}>read set · r = 3</div>
      </div>
      <Verdict x={120} y={880} p={prog(frame, c.overlap + 80, 18)} color={C.good} size={40} s={spot(frame, c.overlap + 80, 0.1)}>
        3 + 3 = 6 &gt; 5 → ≥ 1 node in both
      </Verdict>
      <Verdict x={1000} y={880} p={prog(frame, c.fresh, 18)} color={C.ink} size={40} s={spot(frame, c.fresh, 0.1)}>
        read sees v8 → newest wins
      </Verdict>
    </S604>
  );
};
