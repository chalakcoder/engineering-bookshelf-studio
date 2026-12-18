import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, drift, spot, useP} from '../common';
import {S11, cues} from './kit';

const rows = [
  {k: 'r1', w: 'Immutable in,', t: 'derived out: rerun', c: C.blue, icon: '↻'},
  {k: 'r2', w: 'Cluster =', t: 'a distributed OS', c: C.amber, icon: '▦'},
  {k: 'r3', w: 'Shuffle =', t: 'a distributed sort', c: C.good, icon: '⇄'},
  {k: 'r4', w: 'Usability won:', t: 'MR → dataflow → SQL', c: C.bad, icon: '★'},
] as const;

export const S12Recap: React.FC = () => {
  const c = cues(12);
  const f = useCurrentFrame();
  const thanks = useP(c.thanks, 20);
  const order = [c.r1, c.r2, c.r3, c.r4, c.next];
  return (
    <S11 n={12} kicker="Recap" title="Batch, in four lines">
      <div style={{position: 'absolute', left: 120, top: 320, width: 1120}}>
        {rows.map((r, i) => {
          const s = spot(f, c[r.k], 0.15);
          const dim = f > order[i + 1] ? 0.6 : 1;
          return (
            <Reveal key={r.k} at={c[r.k]} dx={-40} dy={0}>
              <div style={{display: 'flex', alignItems: 'center', gap: 28, height: 140, opacity: dim, transform: `translateX(${drift(f, i, 4)}px) scale(${1 + s * 0.04})`, transformOrigin: 'left center'}}>
                <div style={{width: 84, height: 84, borderRadius: 20, backgroundColor: r.c, color: '#fff', fontSize: 52, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{r.icon}</div>
                <div style={{fontFamily: HEAD, fontSize: 52, fontWeight: 700}}>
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
          <div style={{fontFamily: MONO, fontSize: 30, color: '#8FA8FF', fontWeight: 600}}>NEXT · CHAPTER 12</div>
          <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, lineHeight: 1.12, marginTop: 14}}>Stream Processing</div>
          <div style={{fontSize: 36, color: '#C8CCD8', marginTop: 18}}>Input that never ends</div>
          <svg width={430} height={60} style={{marginTop: 22}}>
            <line x1={0} y1={30} x2={430} y2={30} stroke="#3A4152" strokeWidth={6} />
            {Array.from({length: 8}).map((_, i) => {
              const x = ((f * 2.4 + i * 58) % 464) - 17;
              return <circle key={i} cx={x} cy={30} r={13} fill={['#8FA8FF', '#FFB938', '#5FD39A'][i % 3]} />;
            })}
          </svg>
        </Card>
        <div style={{fontFamily: HEAD, fontSize: 48, fontWeight: 700, marginTop: 40, opacity: thanks, color: C.blue}}>Thanks for watching</div>
      </Reveal>
      <div style={{position: 'absolute', left: 120, bottom: 36, fontFamily: MONO, fontSize: 30, color: C.muted, opacity: thanks}}>
        Based on DDIA 2nd ed. (Kleppmann &amp; Riccomini, O'Reilly)
      </div>
    </S11>
  );
};
