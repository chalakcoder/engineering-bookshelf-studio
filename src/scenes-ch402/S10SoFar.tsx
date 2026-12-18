import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {KPage, S402, Slot, cues, pulse} from './kit';

export const S10SoFar: React.FC = () => {
  const c = cues(10);
  const frame = useCurrentFrame();
  const fight = prog(frame, c.fight, 24);
  const tiles = [
    {at: c.s1, n: '1', t: 'Pages, few hops', col: C.blue, art: <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, marginTop: 18, lineHeight: 1.35}}>root → leaf<br />4 hops ≈ 256 TB</div>},
    {
      at: c.s2,
      n: '2',
      t: 'Split, grow up',
      col: C.amber,
      art: (
        <div style={{position: 'relative', height: 120, marginTop: 14}}>
          <KPage x={0} y={0} keys={['333', '334']} cellW={70} size={30} h={64} hot={[1]} />
          <KPage x={150} y={50} keys={['337', '340']} cellW={70} size={30} h={64} color={C.good} cellBg={C.goodSoft} />
        </div>
      ),
    },
    {
      at: c.s3,
      n: '3',
      t: 'WAL or copy-on-write',
      col: C.good,
      art: (
        <div style={{display: 'flex', gap: 8, marginTop: 18}}>
          {['#902', '#903'].map((x) => (
            <Slot key={x} t={x} w={110} color={C.good} size={30} />
          ))}
        </div>
      ),
    },
    {at: c.s4, n: '4', t: 'Latches', col: C.bad, art: <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, marginTop: 18, lineHeight: 1.35}}>exclusive to write<br />shared to read</div>},
  ];
  const rounds = ['Speed', 'SSD writes', 'Write amp.', 'Disk space', 'Predictability'];
  return (
    <S402 n={10} kicker="So far" title="Where we are">
      <div style={{position: 'absolute', left: 120, top: 300 - fight * 10, display: 'flex', gap: 33, transform: `scale(${1 - fight * 0.06})`, transformOrigin: 'top center'}}>
        {tiles.map((tl, i) => {
          const p = prog(frame, tl.at, 18);
          const s = spot(frame, tl.at, 0.15);
          const next = tiles[i + 1]?.at ?? c.fight;
          const dim = prog(frame, next, 20) * 0.35 + fight * 0.3;
          return (
            <div
              key={tl.t}
              style={{
                width: 390,
                height: 330,
                boxSizing: 'border-box',
                padding: '20px 24px',
                borderRadius: 26,
                backgroundColor: C.card,
                border: `4px solid ${s > 0.05 ? tl.col : C.line}`,
                borderTop: `14px solid ${tl.col}`,
                opacity: Math.max(p, 0.25) * (1 - dim),
                transform: `translateY(${(1 - p) * 30 + drift(frame, i, 3)}px) scale(${1 + 0.04 * s})`,
                boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${tl.col}44` : '0 14px 40px rgba(20,24,33,0.08)',
              }}
            >
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: tl.col}}>{tl.n}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, lineHeight: 1.1, opacity: p}}>{tl.t}</div>
              <div style={{opacity: p}}>{tl.art}</div>
            </div>
          );
        })}
      </div>
      {/* the bout */}
      <div style={{position: 'absolute', left: 120, top: 690, width: 1680, height: 280, display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: Math.max(0.2, fight)}}>
        {[
          {t: 'B-tree', sub: 'update in place', col: C.blue},
          {t: 'LSM-tree', sub: 'append + compact', col: C.amber},
        ].map((f, i) => (
          <div
            key={f.t}
            style={{
              width: 520,
              height: 200,
              boxSizing: 'border-box',
              borderRadius: 28,
              backgroundColor: f.col,
              color: '#fff',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              order: i === 0 ? 0 : 2,
              transform: `translateX(${(1 - fight) * (i === 0 ? -80 : 80) + (fight >= 1 ? Math.sin(frame / 9 + i * 3) * 6 : 0)}px)`,
            }}
          >
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 72}}>{f.t}</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, opacity: 0.9}}>{f.sub}</div>
          </div>
        ))}
        <div style={{order: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 96, color: C.bad, transform: `scale(${1 + 0.15 * pulse(frame, c.fight + 20, 45)})`}}>VS</div>
          <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, width: 520}}>
            {rounds.map((r, k) => (
              <div key={r} style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink, backgroundColor: C.line, borderRadius: 10, padding: '4px 12px', opacity: prog(frame, c.fight + 60 + k * 12, 12)}}>
                {r}
              </div>
            ))}
          </div>
        </div>
      </div>
    </S402>
  );
};
