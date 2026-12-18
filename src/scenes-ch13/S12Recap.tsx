import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, Seesaw, drift, spot, useP} from '../common';
import {S13, cues} from './kit';

const rows = [
  {k: 'r1', w: 'One ordered log:', t: 'derive the rest', c: C.blue, icon: '≡'},
  {k: 'r2', w: 'New schema:', t: 'replay, run side by side', c: C.amber, icon: '↻'},
  {k: 'r3', w: 'Duplicates:', t: 'request IDs, end to end', c: C.good, icon: '#'},
  {k: 'r4', w: 'Integrity', t: 'over timeliness', c: C.bad, icon: '✓'},
] as const;

export const S12Recap: React.FC = () => {
  const c = cues(12);
  const f = useCurrentFrame();
  const thanks = useP(c.thanks, 20);
  const order = [c.r1, c.r2, c.r3, c.r4, c.next];
  return (
    <S13 n={12} kicker="Recap" title="Streaming, in four lines">
      <div style={{position: 'absolute', left: 120, top: 320, width: 1120}}>
        {rows.map((r, i) => {
          const s = spot(f, c[r.k], 0.15);
          const dim = f > order[i + 1] ? 0.6 : 1;
          return (
            <Reveal key={r.k} at={c[r.k]} dx={-40} dy={0}>
              <div style={{display: 'flex', alignItems: 'center', gap: 28, height: 140, opacity: dim, transform: `translateX(${drift(f, i, 4)}px) scale(${1 + s * 0.04})`, transformOrigin: 'left center'}}>
                <div style={{width: 84, height: 84, borderRadius: 20, backgroundColor: r.c, color: '#fff', fontSize: 52, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{r.icon}</div>
                <div style={{fontFamily: HEAD, fontSize: 50, fontWeight: 700}}>
                  <span style={{color: r.c}}>{r.w} </span>
                  {r.t}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal at={c.next} dx={60} dy={0} style={{position: 'absolute', left: 1290, top: 320, width: 510}}>
        <Card style={{padding: 40, backgroundColor: C.ink, borderColor: C.ink, color: '#fff', transform: `translateY(${drift(f, 5, 5)}px)`}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: '#8FA8FF', fontWeight: 600}}>NEXT · CHAPTER 14</div>
          <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, lineHeight: 1.12, marginTop: 14}}>Doing the right thing</div>
          <div style={{fontSize: 36, color: '#C8CCD8', marginTop: 18}}>Data, people and ethics</div>
          <div style={{marginTop: 18, display: 'flex', justifyContent: 'center'}}>
            <Seesaw tilt={Math.sin(f / 30) * 8} size={240} color="#C8CCD8" />
          </div>
        </Card>
        <div style={{fontFamily: HEAD, fontSize: 48, fontWeight: 700, marginTop: 40, opacity: thanks, color: C.blue}}>Thanks for watching</div>
      </Reveal>
      <div style={{position: 'absolute', left: 120, bottom: 36, fontFamily: MONO, fontSize: 30, color: C.muted, opacity: thanks}}>
        Based on DDIA 2nd ed. (Kleppmann &amp; Riccomini, O&apos;Reilly)
      </div>
    </S13>
  );
};
