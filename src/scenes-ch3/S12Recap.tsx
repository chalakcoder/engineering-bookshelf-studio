import React from 'react';
import {C, Card, HEAD, MONO, Reveal, useP} from '../common';
import {S3, cues} from './kit';

const rows = [
  {k: 'r1', w: 'Documents', t: 'self-contained trees', c: C.amber},
  {k: 'r2', w: 'Relational', t: 'many-to-one & many-to-many', c: C.blue},
  {k: 'r3', w: 'Graphs', t: 'anything links to anything', c: C.good},
  {k: 'r4', w: 'Event logs', t: 'history + many views', c: C.bad},
  {k: 'r5', w: 'DataFrames', t: 'analysis & ML', c: '#7B4FD0'},
] as const;

export const S12Recap: React.FC = () => {
  const c = cues(12);
  const thanks = useP(c.thanks, 20);
  return (
    <S3 n={12} kicker="Recap" title="Pick the model that fits">
      <div style={{position: 'absolute', left: 120, top: 300, width: 1120}}>
        {rows.map((r) => (
          <Reveal key={r.k} at={c[r.k]} dx={-40} dy={0}>
            <div style={{display: 'flex', alignItems: 'center', gap: 28, height: 116}}>
              <div style={{width: 80, height: 80, borderRadius: 20, backgroundColor: r.c, color: '#fff', fontSize: 52, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>✓</div>
              <div style={{fontFamily: HEAD, fontSize: 50, fontWeight: 700}}>
                <span style={{color: r.c}}>{r.w}: </span>
                {r.t}
              </div>
            </div>
          </Reveal>
        ))}
        <Reveal at={c.mix}>
          <div style={{fontSize: 38, color: C.muted, marginTop: 6, marginLeft: 108}}>Most real systems mix several.</div>
        </Reveal>
      </div>
      <Reveal at={c.next} dx={60} dy={0} style={{position: 'absolute', left: 1290, top: 340, width: 510}}>
        <Card style={{padding: 40, backgroundColor: C.ink, borderColor: C.ink, color: '#fff'}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: '#8FA8FF', fontWeight: 600}}>NEXT · CHAPTER 4</div>
          <div style={{fontFamily: HEAD, fontSize: 50, fontWeight: 700, lineHeight: 1.12, marginTop: 14}}>Storage &amp; retrieval</div>
          <div style={{fontSize: 36, color: '#C8CCD8', marginTop: 18}}>How databases lay data out on disk</div>
        </Card>
        <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, marginTop: 40, opacity: thanks, color: C.blue}}>Thanks for watching</div>
      </Reveal>
      <div style={{position: 'absolute', left: 120, bottom: 36, fontFamily: MONO, fontSize: 26, color: C.muted, opacity: thanks}}>
        Based on DDIA 2nd ed. (Kleppmann &amp; Riccomini, O'Reilly)
      </div>
    </S3>
  );
};
