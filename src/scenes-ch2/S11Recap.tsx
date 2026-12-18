import React from 'react';
import {C, Card, HEAD, MONO, Reveal, useP} from '../common';
import {S2, cues} from './kit';

const rows = [
  {k: 'r1', w: 'Performance', t: 'percentiles, not averages', c: C.blue},
  {k: 'r2', w: 'Reliability', t: 'tolerate faults', c: C.good},
  {k: 'r3', w: 'Scalability', t: 'describe the load first', c: C.amber},
  {k: 'r4', w: 'Maintainability', t: 'plan for change', c: C.bad},
] as const;

export const S11Recap: React.FC = () => {
  const c = cues(11);
  const thanks = useP(c.thanks, 20);
  return (
    <S2 n={11} kicker="Recap" title="Four words, four habits">
      <div style={{position: 'absolute', left: 120, top: 320, width: 1120}}>
        {rows.map((r) => (
          <Reveal key={r.k} at={c[r.k]} dx={-40} dy={0}>
            <div style={{display: 'flex', alignItems: 'center', gap: 28, height: 140}}>
              <div style={{width: 84, height: 84, borderRadius: 20, backgroundColor: r.c, color: '#fff', fontSize: 56, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>✓</div>
              <div style={{fontFamily: HEAD, fontSize: 50, fontWeight: 700, lineHeight: 1.15}}>
                <span style={{color: r.c}}>{r.w}: </span>
                {r.t}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal at={c.next} dx={60} dy={0} style={{position: 'absolute', left: 1290, top: 340, width: 510}}>
        <Card style={{padding: 40, backgroundColor: C.ink, borderColor: C.ink, color: '#fff'}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: '#8FA8FF', fontWeight: 600}}>NEXT · CHAPTER 3</div>
          <div style={{fontFamily: HEAD, fontSize: 50, fontWeight: 700, lineHeight: 1.12, marginTop: 14}}>Data models &amp; query languages</div>
          <div style={{fontSize: 36, color: '#C8CCD8', marginTop: 18}}>Relational, document, graph</div>
        </Card>
        <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, marginTop: 40, opacity: thanks, color: C.blue}}>Thanks for watching</div>
      </Reveal>
      <div style={{position: 'absolute', left: 120, bottom: 36, fontFamily: MONO, fontSize: 26, color: C.muted, opacity: thanks}}>
        Based on DDIA 2nd ed. (Kleppmann &amp; Riccomini, O'Reilly)
      </div>
    </S2>
  );
};
