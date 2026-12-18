import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Chip, HEAD, MONO, Rec, S401, cues, drift, prog, spot} from './kit';

const KEYS = ['1042', '1017', '1060', '1033', '1051'];
const SORTED = [...KEYS].sort();

export const S09SoFar: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  const tile = (at: number, next: number | undefined, i: number, n: string, t: string, col: string, art: React.ReactNode, x: number, y: number, w: number, h: number) => {
    const p = prog(frame, at, 18);
    const s = spot(frame, at, 0.15);
    const dim = next === undefined ? 0 : prog(frame, next, 20) * 0.35;
    return (
      <div
        key={t}
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: w,
          height: h,
          boxSizing: 'border-box',
          padding: '18px 26px',
          borderRadius: 26,
          backgroundColor: C.card,
          border: `4px solid ${s > 0.05 ? col : C.line}`,
          borderTop: `14px solid ${col}`,
          opacity: 0.25 + 0.75 * p * (1 - dim),
          transform: `translateY(${(1 - p) * 30 + drift(frame, i, 3)}px) scale(${1 + 0.04 * s})`,
          boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${col}44` : '0 14px 40px rgba(20,24,33,0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: col}}>{n}</div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, lineHeight: 1.1}}>{t}</div>
        </div>
        <div style={{opacity: p}}>{art}</div>
      </div>
    );
  };
  const tw = prog(frame, c.twist + 30, 40);
  return (
    <S401 n={9} kicker="So far" title="Where we are">
      {tile(
        c.s1,
        c.s2,
        0,
        '1',
        'Append to a log',
        C.blue,
        <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
          <Rec k="1042" v="placed" color={C.amber} />
          <Rec k="1042" v="cooking" color={C.amber} />
          <Rec k="1042" v="picked" color={C.amber} s={spot(frame, c.s1 + 20, 0)} />
        </div>,
        120,
        290,
        540,
        320,
      )}
      {tile(
        c.s2,
        c.s3,
        1,
        '2',
        'Hash map in RAM',
        C.good,
        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          <Rec k="1042 → 24" color={C.good} size={36} />
          <Chip color="#fff" bg={C.good} size={34}>
            1 seek per read
          </Chip>
        </div>,
        690,
        290,
        540,
        320,
      )}
      {tile(
        c.s3,
        c.s4,
        2,
        '3',
        'Keep disk clean',
        C.amber,
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
          {['segments', 'compaction', 'tombstones'].map((t) => (
            <Chip key={t} color={C.ink} bg={C.amberSoft} size={32}>
              {t}
            </Chip>
          ))}
        </div>,
        1260,
        290,
        540,
        320,
      )}
      {tile(
        c.s4,
        c.twist,
        3,
        '?',
        'But…',
        C.bad,
        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, width: 200}}>RAM keys</div>
            <div style={{flex: 1, height: 40, borderRadius: 20, border: `3px solid ${C.line}`, overflow: 'hidden'}}>
              <div style={{width: `${60 + 40 * prog(frame, c.s4 + 20, 60)}%`, height: '100%', backgroundColor: C.bad}} />
            </div>
          </div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.bad}}>range 10000–20000 ?</div>
        </div>,
        120,
        650,
        760,
        310,
      )}
      {/* the twist: sort inside the segment */}
      <div
        style={{
          position: 'absolute',
          left: 920,
          top: 650,
          width: 880,
          height: 310,
          boxSizing: 'border-box',
          padding: '18px 26px',
          borderRadius: 26,
          backgroundColor: frame >= c.twist ? C.ink : 'transparent',
          border: frame >= c.twist ? `4px solid ${C.ink}` : `4px dashed ${C.muted}`,
          color: '#fff',
          opacity: frame >= c.twist ? prog(frame, c.twist, 18) : 0.35,
          transform: `scale(${1 + 0.04 * spot(frame, c.twist, 0)})`,
        }}
      >
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 50, color: '#FFB938', opacity: frame >= c.twist ? 1 : 0}}>Twist: sort each segment</div>
        <div style={{position: 'relative', height: 120, marginTop: 40}}>
          {KEYS.map((k, i) => {
            const j = SORTED.indexOf(k);
            const x = (i + (j - i) * tw) * 162;
            const lift = Math.sin(tw * Math.PI) * (i % 2 ? 40 : -40);
            return (
              <div key={k} style={{position: 'absolute', left: x, top: 20 + lift + drift(frame, i, 4), width: 146, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 36, padding: '10px 0', borderRadius: 12, backgroundColor: tw >= 1 ? '#5FD39A' : '#8FA8FF', color: C.ink, opacity: frame >= c.twist ? 1 : 0}}>
                {k}
              </div>
            );
          })}
        </div>
      </div>
    </S401>
  );
};
