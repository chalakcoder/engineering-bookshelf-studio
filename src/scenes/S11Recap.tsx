import React from 'react';
import {C, Card, HEAD, MONO, Reveal, Scene, sceneTiming, useP} from '../common';

const rows = [
  {k: 'r1', t: 'Keep OLTP and analytics apart'},
  {k: 'r2', t: 'Cloud or self-host: depends on load shape & team'},
  {k: 'r3', t: 'Stay single-node until forced to distribute'},
  {k: 'r4', t: 'Collect only the data you truly need'},
] as const;

export const S11Recap: React.FC = () => {
  const c = sceneTiming(11).cues;
  const thanks = useP(c.thanks, 20);
  return (
    <Scene n={11} kicker="Recap" title="Four trade-offs, four rules of thumb">
      <div style={{position: 'absolute', left: 120, top: 320, width: 1120}}>
        {rows.map((r, i) => (
          <Reveal key={r.k} at={c[r.k]} dx={-40} dy={0}>
            <div style={{display: 'flex', alignItems: 'center', gap: 28, height: 140}}>
              <div style={{width: 84, height: 84, borderRadius: 20, backgroundColor: C.good, color: '#fff', fontSize: 56, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                ✓
              </div>
              <div style={{fontFamily: HEAD, fontSize: 50, fontWeight: 700, lineHeight: 1.15}}>
                <span style={{color: C.blue}}>{i + 1}. </span>
                {r.t}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal at={c.next} dx={60} dy={0} style={{position: 'absolute', left: 1290, top: 340, width: 510}}>
        <Card style={{padding: 40, backgroundColor: C.ink, borderColor: C.ink, color: '#fff'}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: '#8FA8FF', fontWeight: 600}}>NEXT · CHAPTER 2</div>
          <div style={{fontFamily: HEAD, fontSize: 50, fontWeight: 700, lineHeight: 1.12, marginTop: 14}}>Fast, reliable, scalable?</div>
          <div style={{fontSize: 36, color: '#C8CCD8', marginTop: 18}}>How to measure a system</div>
        </Card>
        <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, marginTop: 40, opacity: thanks, color: C.blue}}>Thanks for watching</div>
      </Reveal>
      <div style={{position: 'absolute', left: 120, bottom: 36, fontFamily: MONO, fontSize: 26, color: C.muted, opacity: thanks}}>
        Based on DDIA 2nd ed. (Kleppmann &amp; Riccomini, O'Reilly)
      </div>
    </Scene>
  );
};
