import React from 'react';
import {C, Card, HEAD, MONO, Reveal, useP} from '../common';
import {S5, cues} from './kit';

const rows = [
  {k: 'r1', w: 'Both directions', t: 'old and new code overlap', c: C.blue},
  {k: 'r2', w: 'Skip pickle & co.', t: 'language-locked, unsafe', c: C.bad},
  {k: 'r3', w: 'JSON outside,', t: 'schemas inside', c: C.amber},
  {k: 'r4', w: 'New tags + defaults,', t: 'never reuse a tag', c: C.good},
] as const;

export const S12Recap: React.FC = () => {
  const c = cues(12);
  const thanks = useP(c.thanks, 20);
  return (
    <S5 n={12} kicker="Recap" title="Keep old and new talking">
      <div style={{position: 'absolute', left: 120, top: 320, width: 1120}}>
        {rows.map((r) => (
          <Reveal key={r.k} at={c[r.k]} dx={-40} dy={0}>
            <div style={{display: 'flex', alignItems: 'center', gap: 28, height: 140}}>
              <div style={{width: 84, height: 84, borderRadius: 20, backgroundColor: r.c, color: '#fff', fontSize: 56, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>✓</div>
              <div style={{fontFamily: HEAD, fontSize: 48, fontWeight: 700}}>
                <span style={{color: r.c}}>{r.w} </span>
                {r.t}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal at={c.next} dx={60} dy={0} style={{position: 'absolute', left: 1290, top: 340, width: 510}}>
        <Card style={{padding: 40, backgroundColor: C.ink, borderColor: C.ink, color: '#fff'}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: '#8FA8FF', fontWeight: 600}}>NEXT · CHAPTER 6</div>
          <div style={{fontFamily: HEAD, fontSize: 50, fontWeight: 700, lineHeight: 1.12, marginTop: 14}}>Replication</div>
          <div style={{fontSize: 36, color: '#C8CCD8', marginTop: 18}}>Copies of your data on many machines</div>
        </Card>
        <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, marginTop: 40, opacity: thanks, color: C.blue}}>Thanks for watching</div>
      </Reveal>
      <div style={{position: 'absolute', left: 120, bottom: 36, fontFamily: MONO, fontSize: 26, color: C.muted, opacity: thanks}}>
        Based on DDIA 2nd ed. (Kleppmann &amp; Riccomini, O'Reilly)
      </div>
    </S5>
  );
};
