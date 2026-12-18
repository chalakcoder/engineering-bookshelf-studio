import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, drift, spot, useP} from '../common';
import {S9, cues, pulse} from './kit';

const rows = [
  {k: 'r1', g: '?', w: 'Network:', t: 'measure, then set timeouts', c: C.blue},
  {k: 'r2', g: '⏱', w: 'Clocks:', t: 'monotonic & logical', c: C.amber},
  {k: 'r3', g: '⏸', w: 'Pauses:', t: 'fence every lease', c: C.bad},
  {k: 'r4', g: '3/5', w: 'Truth:', t: 'the majority decides', c: C.good},
] as const;

export const S12Recap: React.FC = () => {
  const c = cues(12);
  const f = useCurrentFrame();
  const thanks = useP(c.thanks, 20);
  const order = [c.r1, c.r2, c.r3, c.r4, c.next];
  return (
    <S9 n={12} kicker="Recap" title="Distributed trouble, in four lines">
      <div style={{position: 'absolute', left: 120, top: 320, width: 1120}}>
        {rows.map((r, i) => {
          const s = spot(f, c[r.k], 0.15);
          const dim = f > order[i + 1] ? 0.6 : 1;
          return (
            <Reveal key={r.k} at={c[r.k]} dx={-40} dy={0}>
              <div style={{display: 'flex', alignItems: 'center', gap: 28, height: 140, opacity: dim, transform: `translateX(${drift(f, i, 4)}px) scale(${1 + s * 0.04})`, transformOrigin: 'left center'}}>
                <div style={{width: 96, height: 96, borderRadius: 22, backgroundColor: r.c, color: '#fff', fontFamily: HEAD, fontSize: r.g.length > 1 ? 36 : 52, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `scale(${1 + 0.04 * pulse(f + i * 20, 16)})`}}>{r.g}</div>
                <div style={{fontFamily: HEAD, fontSize: 52, fontWeight: 700}}>
                  <span style={{color: r.c}}>{r.w} </span>
                  {r.t}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal at={c.next} dx={60} dy={0} style={{position: 'absolute', left: 1290, top: 340, width: 510}}>
        <Card style={{padding: 40, backgroundColor: C.ink, borderColor: C.ink, color: '#fff', transform: `translateY(${drift(f, 5, 5)}px)`}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: '#8FA8FF', fontWeight: 600}}>NEXT · CHAPTER 10</div>
          <div style={{fontFamily: HEAD, fontSize: 52, fontWeight: 700, lineHeight: 1.12, marginTop: 14}}>Consistency and Consensus</div>
          <div style={{fontSize: 36, color: '#C8CCD8', marginTop: 18}}>Linearizability, Raft and agreement</div>
        </Card>
        <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, marginTop: 40, opacity: thanks, color: C.blue}}>Thanks for watching</div>
      </Reveal>
      <div style={{position: 'absolute', left: 120, bottom: 36, fontFamily: MONO, fontSize: 30, color: C.muted, opacity: thanks}}>
        Based on DDIA 2nd ed. (Kleppmann &amp; Riccomini, O'Reilly)
      </div>
    </S9>
  );
};
