import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Panel, S604, cues, lit, pulse} from './kit';

export const S07Choose: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  const rows = [
    {cfg: 'n=3 · w=2 · r=2', n: 3, at: 10, downAt: c.tol1, downs: [2], res: '1 down: reads ✓ writes ✓', col: C.good, next: c.five},
    {cfg: 'n=5 · w=3 · r=3', n: 5, at: c.five, downAt: c.five + 80, downs: [3, 4], res: '2 down: still ✓', col: C.good, next: c.tradeoff},
    {cfg: 'n=3 · w=3 · r=1', n: 3, at: c.tradeoff, downAt: c.tradeoff + 170, downs: [1], res: 'fast reads · 1 down: writes ✕', col: C.bad, next: c.fewer},
  ];
  const lat = [
    {n: 'R1', ms: 4, v: 0.04},
    {n: 'R2', ms: 5, v: 0.05},
    {n: 'R3', ms: 900, v: 1},
  ];
  const grow = (k: number) => prog(frame, c.slow + 20, k === 2 ? 160 : 14);
  return (
    <S604 n={7} kicker="Quorums · choosing" title="Choosing n, w and r">
      {rows.map((r, i) => {
        const l = lit(frame, r.at, r.next, r.col === C.bad ? C.bad : C.blue);
        const downP = prog(frame, r.downAt, 14);
        return (
          <div key={r.cfg} style={{position: 'absolute', left: 120, top: 290 + i * 140, width: 1680, height: 120, ...l.style}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 420, height: 120, boxSizing: 'border-box', borderRadius: 22, backgroundColor: C.ink, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 40}}>{r.cfg}</div>
            <div style={{position: 'absolute', left: 450, top: 15, display: 'flex', gap: 16}}>
              {Array.from({length: r.n}).map((_, k) => {
                const dn = r.downs.includes(k) && downP > 0.5;
                return (
                  <div key={k} style={{width: 90, height: 90, borderRadius: 45, boxSizing: 'border-box', border: `6px solid ${dn ? C.bad : C.blue}`, backgroundColor: dn ? C.badSoft : C.blueSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 32, color: dn ? C.bad : C.blue, transform: `translateY(${drift(frame, k + i, 2)}px)`}}>
                    {dn ? '✕' : `R${k + 1}`}
                  </div>
                );
              })}
            </div>
            <div style={{position: 'absolute', left: 1030, top: 22, opacity: prog(frame, r.downAt + 20, 16), transform: `scale(${1 + 0.05 * spot(frame, r.downAt + 20, 0)})`}}>
              <Chip color={r.col} bg={r.col === C.bad ? C.badSoft : C.goodSoft} size={40}>
                {r.res}
              </Chip>
            </div>
          </div>
        );
      })}
      {/* slow, not dead */}
      <Panel x={120} y={730} w={980} h={260} label="SLOW, NOT DEAD · w = 2" color={C.amber} p={prog(frame, c.slow, 18)} s={spot(frame, c.slow, 0.1)} />
      <div style={{position: 'absolute', left: 160, top: 770, width: 900, display: 'flex', flexDirection: 'column', gap: 14, opacity: prog(frame, c.slow, 18)}}>
        {lat.map((l, k) => {
          const ignored = k === 2 && frame > c.slow + 60;
          return (
            <div key={l.n} style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{width: 60, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.ink}}>{l.n}</div>
              <div style={{width: 560, height: 44, borderRadius: 22, backgroundColor: '#fff', border: `3px solid ${C.line}`, overflow: 'hidden'}}>
                <div style={{width: `${Math.max(0.06, l.v * grow(k)) * 100}%`, height: '100%', backgroundColor: k === 2 ? C.bad : C.good, borderRadius: 22}} />
              </div>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: k === 2 ? C.bad : C.good, whiteSpace: 'nowrap', opacity: k === 2 ? 0.6 + 0.4 * pulse(frame, c.slow + 60, 40) : 1}}>
                {k === 2 ? (ignored ? 'slow · ignored' : '…') : `${l.ms} ms ✓`}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 1140, top: 740, width: 660, ...lit(frame, c.fewer, c.slow, C.bad).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.bad, backgroundColor: C.badSoft, borderRadius: 18, padding: '14px 24px'}}>Too few nodes → clear error</div>
      </div>
      <div style={{position: 'absolute', left: 1140, top: 850, width: 660, ...lit(frame, c.slow + 120, c.big, C.good).style, opacity: prog(frame, c.slow + 120, 18) * (1 - prog(frame, c.big - 10, 14))}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.good, backgroundColor: C.goodSoft, borderRadius: 18, padding: '14px 24px'}}>Quorum done at 5 ms</div>
      </div>
      <div style={{position: 'absolute', left: 1140, top: 850, width: 660, ...lit(frame, c.big, undefined, C.amber).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, color: '#fff', backgroundColor: C.amber, borderRadius: 18, padding: '14px 24px'}}>Bigger quorum → more likely to wait on a slow node</div>
      </div>
    </S604>
  );
};
