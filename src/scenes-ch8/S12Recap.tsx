import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, drift, spot, useP} from '../common';
import {S8, cues} from './kit';

const rows = [
  {k: 'r1', w: 'Atomicity:', t: 'all or nothing, safe retry', c: C.blue},
  {k: 'r2', w: 'Know your level,', t: 'not just its name', c: C.amber},
  {k: 'r3', w: 'Snapshots', t: 'still allow write skew', c: C.bad},
  {k: 'r4', w: 'Serializable,', t: 'ideally SSI', c: C.good},
] as const;

export const S12Recap: React.FC = () => {
  const c = cues(12);
  const f = useCurrentFrame();
  const thanks = useP(c.thanks, 20);
  const order = [c.r1, c.r2, c.r3, c.r4, c.next];
  return (
    <S8 n={12} kicker="Recap" title="Transactions, in four lines">
      <div style={{position: 'absolute', left: 120, top: 320, width: 1120}}>
        {rows.map((r, i) => {
          const s = spot(f, c[r.k], 0.15);
          const dim = f > order[i + 1] ? 0.6 : 1;
          return (
            <Reveal key={r.k} at={c[r.k]} dx={-40} dy={0}>
              <div style={{display: 'flex', alignItems: 'center', gap: 28, height: 140, opacity: dim, transform: `translateX(${drift(f, i, 4)}px) scale(${1 + s * 0.04})`, transformOrigin: 'left center'}}>
                <div style={{width: 84, height: 84, borderRadius: 20, backgroundColor: r.c, color: '#fff', fontSize: 56, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>✓</div>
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
          <div style={{fontFamily: MONO, fontSize: 30, color: '#8FA8FF', fontWeight: 600}}>NEXT · CHAPTER 9</div>
          <div style={{fontFamily: HEAD, fontSize: 52, fontWeight: 700, lineHeight: 1.12, marginTop: 14}}>The Trouble with Distributed Systems</div>
          <div style={{fontSize: 36, color: '#C8CCD8', marginTop: 18}}>Networks, clocks and pauses</div>
        </Card>
        <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, marginTop: 40, opacity: thanks, color: C.blue}}>Thanks for watching</div>
      </Reveal>
      <div style={{position: 'absolute', left: 120, bottom: 36, fontFamily: MONO, fontSize: 30, color: C.muted, opacity: thanks}}>
        Based on DDIA 2nd ed. (Kleppmann &amp; Riccomini, O'Reilly)
      </div>
    </S8>
  );
};
