import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, S403, cues, drift, prog, spot} from './kit';

const QS = [
  {q: 'My orders', idx: 'secondary', col: C.blue},
  {q: 'Shops near me', idx: 'R-tree', col: C.good},
  {q: '"samsng"', idx: 'inverted + fuzzy', col: C.amber},
  {q: 'Keep tea warm', idx: 'vector (HNSW)', col: '#8B5CF6'},
];

export const S16Recap: React.FC = () => {
  const c = cues(16);
  const frame = useCurrentFrame();
  const rows = [
    {t: 'Secondary index · heap, clustered or covering', col: C.blue, at: c.r1},
    {t: 'In-memory: no encoding; log + snapshot', col: C.good, at: c.r2},
    {t: 'Concatenated: prefix only · maps: R-tree', col: C.amber, at: c.r3},
    {t: 'Words: inverted index · typos: edit distance', col: C.bad, at: c.r4},
    {t: 'Meaning: embeddings · Flat, IVF, HNSW', col: '#8B5CF6', at: c.r5},
  ];
  const nx = prog(frame, c.next, 22);
  return (
    <S403 n={16} kicker="Recap · Part 3" title="One question, one index">
      <div style={{position: 'absolute', left: 120, top: 290, width: 1030, display: 'flex', flexDirection: 'column', gap: 14}}>
        {rows.map((r, i) => {
          const p = prog(frame, r.at, 18);
          const s = spot(frame, r.at, 0.1);
          const next = rows[i + 1]?.at ?? c.next;
          const dim = prog(frame, next, 20) * 0.25;
          return (
            <div
              key={r.t}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                padding: '14px 22px',
                borderRadius: 20,
                backgroundColor: C.card,
                border: `4px solid ${s > 0.05 ? r.col : C.line}`,
                opacity: p * (1 - dim),
                transform: `translateX(${(1 - p) * -40 + drift(frame, i, 2)}px) scale(${1 + 0.03 * s})`,
                boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${r.col}44` : undefined,
              }}
            >
              <div style={{width: 56, height: 56, flexShrink: 0, borderRadius: 28, backgroundColor: r.col, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, textAlign: 'center', lineHeight: '56px'}}>{i + 1}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.1}}>{r.t}</div>
            </div>
          );
        })}
      </div>
      {/* the hook's four questions, now answered */}
      <div style={{position: 'absolute', left: 1210, top: 290, width: 590, opacity: prog(frame, 10, 20) * (1 - nx)}}>
        {QS.map((q, i) => {
          const lit = Math.floor(frame / 50) % 4 === i;
          return (
            <div key={q.q} style={{marginBottom: 18, borderRadius: 20, border: `4px solid ${lit ? q.col : C.line}`, backgroundColor: C.card, padding: '12px 22px', transform: `translateY(${drift(frame, i, 3)}px) scale(${lit ? 1.02 : 1})`}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42}}>{q.q}</div>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: q.col}}>→ {q.idx}</div>
            </div>
          );
        })}
      </div>
      {/* next part */}
      <div style={{position: 'absolute', left: 1210, top: 290, width: 590, height: 600, boxSizing: 'border-box', padding: '26px 30px', borderRadius: 28, backgroundColor: C.ink, color: '#fff', opacity: nx, transform: `translateY(${(1 - nx) * 40}px) scale(${1 + 0.03 * spot(frame, c.next, 0)})`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#8FA8FF', letterSpacing: 2}}>UP NEXT · PART 4</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 54, lineHeight: 1.08, marginTop: 12}}>Column storage for analytics</div>
        <div style={{display: 'flex', gap: 10, marginTop: 30, alignItems: 'flex-end', height: 250}}>
          {Array.from({length: 10}).map((_, i) => {
            const used = i === 1 || i === 4 || i === 7;
            const h = 160 + 70 * Math.abs(Math.sin(frame / 30 + i));
            return <div key={i} style={{width: 40, height: used ? h : 220, borderRadius: 8, backgroundColor: used ? '#FFB938' : '#39405A'}} />;
          })}
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#C8CCD8', marginTop: 14}}>read 3 columns, skip the rest</div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 905, fontFamily: HEAD, fontWeight: 700, fontSize: 50, color: C.blue, opacity: prog(frame, c.thanks, 18), transform: `translateY(${(1 - prog(frame, c.thanks, 18)) * 20}px)`}}>
        Thanks for watching
      </div>
    </S403>
  );
};
