import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, drift, prog, useP} from '../common';
import {S6, cues, emph} from './kit';

const rows = [
  {k: 'r1', n: 'r2', w: 'Single-leader:', t: 'simple, but failover is hard', c: C.blue},
  {k: 'r2', n: 'r3', w: 'Async:', t: 'fast, until something fails', c: C.amber},
  {k: 'r3', n: 'r4', w: 'Lag:', t: 'read-your-writes, monotonic reads', c: C.good},
  {k: 'r4', n: 'next', w: 'Conflicts:', t: 'plan how to resolve them', c: C.bad},
] as const;

export const S12Recap: React.FC = () => {
  const c = cues(12);
  const frame = useCurrentFrame();
  const thanks = useP(c.thanks, 20);
  const eN = emph(frame, c.next);
  const split = prog(frame, c.next + 30, 30);
  return (
    <S6 n={12} kicker="Recap" title="Copies that stay in sync">
      <div style={{position: 'absolute', left: 120, top: 320, width: 1120}}>
        {rows.map((r, i) => {
          const e = emph(frame, c[r.k], c[r.n]);
          return (
            <div key={r.k} style={{display: 'flex', alignItems: 'center', gap: 28, height: 150, opacity: e.p * (1 - e.dim * 0.35), transform: `translateX(${(1 - e.p) * -40}px) scale(${1 + e.s * 0.03})`, transformOrigin: 'left center'}}>
              <div style={{width: 88, height: 88, borderRadius: 22, backgroundColor: r.c, color: '#fff', fontSize: 56, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `translateY(${drift(frame, i, 4)}px)`, boxShadow: e.s > 0 ? `0 0 0 ${8 * e.s}px ${r.c}44` : undefined}}>✓</div>
              <div style={{fontFamily: HEAD, fontSize: 48, fontWeight: 700, lineHeight: 1.1}}>
                <span style={{color: r.c}}>{r.w} </span>
                {r.t}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 1290, top: 340, width: 510, opacity: eN.p, transform: `translateX(${(1 - eN.p) * 60}px) scale(${1 + eN.s * 0.03})`}}>
        <Card style={{padding: 40, backgroundColor: C.ink, borderColor: C.ink, color: '#fff'}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: '#8FA8FF', fontWeight: 600}}>NEXT · CHAPTER 7</div>
          <div style={{fontFamily: HEAD, fontSize: 60, fontWeight: 700, lineHeight: 1.12, marginTop: 14}}>Sharding</div>
          <div style={{fontSize: 36, color: '#C8CCD8', marginTop: 14}}>Data too big for one machine</div>
          <svg width={430} height={110} viewBox="0 0 430 110" style={{marginTop: 20}}>
            {[0, 1, 2].map((k) => (
              <rect key={k} x={10 + k * 136 + (k - 1) * 24 * split} y={20 + drift(frame, k, 6) * split} width={120} height={70} rx={12} fill={['#8FA8FF', '#FFB938', '#5FD39A'][k]} />
            ))}
          </svg>
        </Card>
        <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, marginTop: 40, opacity: thanks, color: C.blue}}>Thanks for watching</div>
      </div>
      <div style={{position: 'absolute', left: 120, bottom: 36, fontFamily: MONO, fontSize: 30, color: C.muted, opacity: thanks}}>
        Based on DDIA 2nd ed. (Kleppmann &amp; Riccomini, O'Reilly)
      </div>
    </S6>
  );
};
