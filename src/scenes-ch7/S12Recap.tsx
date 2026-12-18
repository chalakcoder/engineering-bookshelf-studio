import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, drift, prog, spot, useP} from '../common';
import {S7, cues, glow} from './kit';

const rows = [
  {k: 'r1', w: 'Shard only at scale:', t: 'too much data or writes', c: C.blue, g: '▦'},
  {k: 'r2', w: 'Range = fast scans,', t: 'hash = even load', c: C.amber, g: '⇄'},
  {k: 'r3', w: 'Never hash mod N:', t: 'fixed shards or splits', c: C.bad, g: '✂'},
  {k: 'r4', w: 'Coordinator for routing,', t: 'local or global index', c: C.good, g: '⌖'},
] as const;

export const S12Recap: React.FC = () => {
  const c = cues(12);
  const frame = useCurrentFrame();
  const thanks = useP(c.thanks, 20);
  return (
    <S7 n={12} kicker="Recap" title="Split smart, stay even">
      <div style={{position: 'absolute', left: 120, top: 320, width: 1120}}>
        {rows.map((r, i) => {
          const next = rows[i + 1] ? c[rows[i + 1].k] : c.next;
          const s = spot(frame, c[r.k], 0.3);
          return (
            <Reveal key={r.k} at={c[r.k]} dx={-40} dy={0}>
              <div style={{display: 'flex', alignItems: 'center', gap: 28, height: 140, opacity: frame > next ? 0.6 : 1}}>
                <div style={{width: 84, height: 84, borderRadius: 20, backgroundColor: r.c, color: '#fff', fontSize: 50, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `translateY(${drift(frame, i, 3)}px) scale(${1 + s * 0.12})`, ...glow(s, r.c)}}>{r.g}</div>
                <div style={{fontFamily: HEAD, fontSize: 46, fontWeight: 700}}>
                  <span style={{color: r.c}}>{r.w} </span>
                  {r.t}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal at={c.next} dx={60} dy={0} style={{position: 'absolute', left: 1290, top: 340, width: 510}}>
        <Card style={{padding: 40, backgroundColor: C.ink, borderColor: C.ink, color: '#fff', transform: `translateY(${drift(frame, 5, 4)}px)`, ...glow(spot(frame, c.next), C.blue)}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: '#8FA8FF', fontWeight: 600}}>NEXT · CHAPTER 8</div>
          <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, lineHeight: 1.12, marginTop: 14}}>Transactions</div>
          <div style={{fontSize: 36, color: '#C8CCD8', marginTop: 18}}>When a write touches many shards and half of it fails</div>
          <div style={{display: 'flex', gap: 10, marginTop: 24}}>
            {[0, 1, 2].map((k) => (
              <div key={k} style={{width: 60, height: 44, borderRadius: 8, backgroundColor: k === 2 && Math.floor(frame / 20) % 2 ? C.bad : '#5FD39A', opacity: prog(frame, c.next + 30 + k * 10)}} />
            ))}
          </div>
        </Card>
        <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, marginTop: 40, opacity: thanks, color: C.blue}}>Thanks for watching</div>
      </Reveal>
      <div style={{position: 'absolute', left: 120, bottom: 36, fontFamily: MONO, fontSize: 30, color: C.muted, opacity: thanks}}>
        Based on DDIA 2nd ed. (Kleppmann &amp; Riccomini, O'Reilly)
      </div>
    </S7>
  );
};
