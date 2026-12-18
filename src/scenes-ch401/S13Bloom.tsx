import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Fact, HEAD, Layer, MONO, Panel, S401, cues, drift, prog, spot} from './kit';

const BX = (i: number) => 120 + i * 105;
const BW = 95;
const BY = 470;

export const S13Bloom: React.FC = () => {
  const c = cues(13);
  const frame = useCurrentFrame();
  const keys = [
    {k: '1250', bits: [2, 4, 9], at: c.add1, until: c.add2, cx: 300, col: C.blue, add: true},
    {k: '1500', bits: [1, 9, 13], at: c.add2, until: c.query, cx: 700, col: C.amber, add: true},
    {k: '1337 ?', bits: [2, 6, 11], at: c.query, until: c.fp, cx: 1100, col: C.bad, add: false},
    {k: '1466 ?', bits: [1, 4, 13], at: c.fp, until: 99999, cx: 1500, col: C.good, add: false},
  ];
  const isSet = (b: number) => keys.some((k) => k.add && k.bits.includes(b) && frame >= k.at + 40);
  const setAt = (b: number) => Math.min(...keys.filter((k) => k.add && k.bits.includes(b)).map((k) => k.at + 40));
  const probing = keys.find((k) => !k.add && frame >= k.at && frame < k.until);
  return (
    <S401 n={13} kicker="LSM-tree · skipping files" title="Bloom filters">
      <div style={{position: 'absolute', left: 120, top: 268, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.bloom, 16)}}>
        one per SSTable · 16 bits · 3 hashes per key
      </div>
      {keys.map((k, i) => {
        const p = prog(frame, k.at, 16);
        const active = frame >= k.at && frame < k.until;
        return (
          <div
            key={k.k}
            style={{
              position: 'absolute',
              left: k.cx - 150,
              top: 320,
              width: 300,
              textAlign: 'center',
              fontFamily: MONO,
              fontWeight: 600,
              fontSize: 40,
              padding: '10px 0',
              borderRadius: 16,
              color: '#fff',
              backgroundColor: k.col,
              opacity: frame < k.at ? 0.2 : p * (active ? 1 : 0.55),
              border: frame < k.at ? `3px dashed ${C.muted}` : undefined,
              transform: `translateY(${(1 - p) * 20 + drift(frame, i, 3)}px) scale(${1 + 0.05 * spot(frame, k.at, 0)})`,
            }}
          >
            {frame < k.at ? '' : (k.add ? 'add ' : 'check ') + k.k}
          </div>
        );
      })}
      <Layer>
        {keys.map((k) =>
          k.bits.map((b) => {
            const active = frame >= k.at && frame < k.until;
            const p = prog(frame, k.at + 10, 24);
            const x2 = BX(b) + BW / 2;
            return active ? <line key={k.k + b} x1={k.cx} y1={385} x2={k.cx + (x2 - k.cx) * p} y2={385 + (BY - 385) * p} stroke={k.col} strokeWidth={5} opacity={0.75} /> : null;
          }),
        )}
      </Layer>
      {Array.from({length: 16}).map((_, b) => {
        const on = isSet(b);
        const probed = probing && probing.bits.includes(b) && frame >= probing.at + 34;
        const zeroHit = probed && !on;
        const s = on ? spot(frame, setAt(b), 0) : 0;
        const ps = probed ? spot(frame, probing!.at + 34, 0.3) : 0;
        return (
          <React.Fragment key={b}>
            <div
              style={{
                position: 'absolute',
                left: BX(b),
                top: BY,
                width: BW,
                height: 110,
                boxSizing: 'border-box',
                borderRadius: 14,
                border: `4px solid ${zeroHit ? C.bad : probed ? C.good : on ? C.ink : C.line}`,
                backgroundColor: zeroHit ? C.badSoft : on ? C.ink : C.card,
                color: on ? '#fff' : C.muted,
                fontFamily: MONO,
                fontWeight: 600,
                fontSize: 52,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: prog(frame, 6 + b * 2, 12),
                transform: `scale(${1 + 0.12 * Math.max(s, ps)})`,
                boxShadow: probed ? `0 0 0 ${8 * ps}px ${(zeroHit ? C.bad : C.good) + '55'}` : undefined,
              }}
            >
              {on ? 1 : 0}
            </div>
            <div style={{position: 'absolute', left: BX(b), top: BY + 118, width: BW, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, 6 + b * 2, 12)}}>{b}</div>
          </React.Fragment>
        );
      })}
      <Fact x={120} y={690} w={900} h={130} at={c.zero} next={c.fp} color={C.bad} title="1337: bit 6 is 0" line="definitely not here → skip file" size={42} seed={1} />
      <Fact x={120} y={840} w={900} h={130} at={c.fp} next={c.rule} color={C.good} title="1466: all three are 1" line="probably here (or a false positive)" size={42} seed={2} />
      <Panel x={1060} y={690} w={740} h={280} label="Rule of thumb" sub="bits / key" color={C.amber} p={frame < c.rule ? 0.35 : prog(frame, c.rule, 16)} dashed={frame < c.rule} s={spot(frame, c.rule, 0.1)} gap={6}>
        {[
          {b: '10 bits', fp: '≈ 1%'},
          {b: '15 bits', fp: '≈ 0.1%'},
          {b: '20 bits', fp: '≈ 0.01%'},
        ].map((r, i) => (
          <div key={r.b} style={{display: 'flex', justifyContent: 'space-between', fontFamily: HEAD, fontWeight: 700, fontSize: 42, opacity: prog(frame, c.rule + 20 + i * 40, 14), transform: `scale(${1 + 0.05 * spot(frame, c.rule + 20 + i * 40, 0)})`, transformOrigin: 'left'}}>
            <span>{r.b}</span>
            <span style={{color: C.bad}}>{r.fp} false +</span>
          </div>
        ))}
      </Panel>
    </S401>
  );
};
