import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, S404, cues, drift, prog, spot} from './kit';

export const S16Recap: React.FC = () => {
  const c = cues(16);
  const frame = useCurrentFrame();
  const rows = [
    {t: 'Few columns, many rows → column storage', col: C.blue, at: c.r1},
    {t: 'Bitmaps + run-length + sort order; filters = AND', col: C.good, at: c.r2},
    {t: 'LSM\u2011style writes; vectorised / compiled', col: C.amber, at: c.r3},
    {t: 'Cubes: precomputed, fast, but limited', col: C.bad, at: c.r4},
  ];
  const parts = [
    {n: 'PART 1', t: 'Logs, hash indexes & LSM\u2011trees', col: C.amber},
    {n: 'PART 2', t: 'B\u2011trees vs LSM\u2011trees', col: C.blue},
    {n: 'PART 3', t: 'Secondary, full\u2011text & vector', col: C.bad},
    {n: 'PART 4', t: 'Column storage for analytics', col: C.good},
  ];
  const nx = prog(frame, c.next, 22);
  // column files picture (until the teaser)
  const scan = Math.floor(frame / 12) % 8;
  // teaser: an object turning into bytes
  const bytes = ['0A', '04', '31', '30', '34', '32', '12', '04', '50', '75', '6E', '65'];
  const nb = frame < c.next ? 0 : Math.min(bytes.length, Math.floor((frame - c.next - 30) / 8));
  return (
    <S404 n={16} kicker="Recap · Part 4 · Chapter 4" title="Column storage, in one look">
      <div style={{position: 'absolute', left: 120, top: 285, width: 1060, display: 'flex', flexDirection: 'column', gap: 12}}>
        {rows.map((r, i) => {
          const p = prog(frame, r.at, 18);
          const s = spot(frame, r.at, 0.1);
          const next = rows[i + 1]?.at ?? c.look;
          const dim = prog(frame, next, 20) * 0.25;
          return (
            <div
              key={r.t}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                height: 96,
                boxSizing: 'border-box',
                padding: '0 22px',
                borderRadius: 20,
                backgroundColor: C.card,
                border: `4px ${p > 0 ? 'solid' : 'dashed'} ${s > 0.05 ? r.col : C.line}`,
                opacity: 0.3 + 0.7 * p * (1 - dim),
                transform: `translateX(${(1 - p) * -40 + drift(frame, i, 2)}px) scale(${1 + 0.03 * s})`,
                boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${r.col}44` : undefined,
              }}
            >
              <div style={{width: 56, height: 56, flexShrink: 0, borderRadius: 28, backgroundColor: r.col, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, textAlign: 'center', lineHeight: '56px', opacity: p}}>{i + 1}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, lineHeight: 1.1, opacity: p}}>{r.t}</div>
            </div>
          );
        })}
      </div>
      {/* running picture: column files, one being scanned */}
      <div style={{position: 'absolute', left: 1240, top: 290, width: 560, height: 420, opacity: prog(frame, 10, 20) * (1 - nx)}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>column files</div>
        <div style={{display: 'flex', gap: 18, marginTop: 14}}>
          {['date', 'city', 'stat', 'amt'].map((col, j) => (
            <div key={col} style={{transform: `translateY(${drift(frame, j, 3)}px)`}}>
              <div style={{display: 'flex', flexDirection: 'column', gap: 4, padding: 6, borderRadius: 12, border: `4px solid ${j === 1 ? C.good : C.line}`}}>
                {Array.from({length: 8}).map((_, i) => (
                  <div key={i} style={{width: 100, height: 30, borderRadius: 6, backgroundColor: j === 1 && i === scan ? C.good : [C.blue, C.good, C.amber, C.bad][j] + '33'}} />
                ))}
              </div>
              <div style={{textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: j === 1 ? C.good : C.muted, marginTop: 4}}>{col}</div>
            </div>
          ))}
        </div>
      </div>
      {/* chapter 4 strip */}
      <div style={{position: 'absolute', left: 120, top: 736, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.look, 16)}}>CHAPTER 4 · STORAGE &amp; RETRIEVAL · COMPLETE ✓</div>
      <div style={{position: 'absolute', left: 120, top: 786, width: 1680, display: 'flex', gap: 24}}>
        {parts.map((pt, i) => {
          const at = c.look + 40 + i * 60;
          const p = prog(frame, at, 16);
          const s = spot(frame, at, i === 3 ? 0.3 : 0.05);
          return (
            <div
              key={pt.n}
              style={{
                flex: 1,
                height: 196,
                boxSizing: 'border-box',
                padding: '12px 22px',
                borderRadius: 22,
                backgroundColor: i === 3 && p > 0.05 ? C.ink : C.card,
                color: i === 3 ? '#fff' : C.ink,
                border: `4px ${p > 0 ? 'solid' : 'dashed'} ${s > 0.05 ? pt.col : C.line}`,
                borderTop: `12px solid ${pt.col}`,
                opacity: 0.3 + 0.7 * p,
                transform: `translateY(${(1 - p) * 30 + drift(frame, i + 8, 2)}px) scale(${1 + 0.04 * s})`,
              }}
            >
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: pt.col, opacity: p}}>{pt.n}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, lineHeight: 1.1, marginTop: 4, opacity: p}}>{pt.t}</div>
            </div>
          );
        })}
      </div>
      {/* next chapter */}
      <div style={{position: 'absolute', left: 1240, top: 290, width: 560, height: 420, boxSizing: 'border-box', padding: '22px 28px', borderRadius: 28, backgroundColor: C.ink, color: '#fff', opacity: nx, transform: `translateY(${(1 - nx) * 40}px) scale(${1 + 0.03 * spot(frame, c.next, 0)})`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#8FA8FF', letterSpacing: 2}}>UP NEXT · CHAPTER 5</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 54, lineHeight: 1.05, marginTop: 8}}>Encoding &amp; Evolution</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#FFB938', marginTop: 16}}>{'{id: 1042, city: "Pune"}'}</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14}}>
          {bytes.map((b, i) => (
            <div key={i} style={{width: 56, height: 44, borderRadius: 8, backgroundColor: i < nb ? '#5FD39A' : '#262C3E', color: i < nb ? C.ink : '#5F6577', fontFamily: MONO, fontWeight: 600, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {i < nb ? b : ''}
            </div>
          ))}
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: '#8FA8FF', marginTop: 14, opacity: prog(frame, c.thanks, 18)}}>Thanks for watching</div>
      </div>
    </S404>
  );
};
