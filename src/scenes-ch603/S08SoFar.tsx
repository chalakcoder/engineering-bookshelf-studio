import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, S603, cues, pulse} from './kit';

export const S08SoFar: React.FC = () => {
  const c = cues(8);
  const frame = useCurrentFrame();
  const conf = prog(frame, c.conf, 24);
  const tiles = [
    {
      at: c.s1,
      n: '1',
      t: 'A leader per region',
      col: C.amber,
      art: (
        <div style={{display: 'flex', gap: 10, marginTop: 18, alignItems: 'center'}}>
          <Chip color="#fff" bg={C.blue} size={32}>FRA</Chip>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted}}>⇄ async ⇄</div>
          <Chip color="#fff" bg={C.amber} size={32}>MUM</Chip>
        </div>
      ),
    },
    {
      at: c.s2,
      n: '2',
      t: 'Phones and docs too',
      col: C.blue,
      art: <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, marginTop: 18, lineHeight: 1.35}}>offline device = leader<br />open tab = replica</div>,
    },
    {
      at: c.s3,
      n: '3',
      t: 'Topologies',
      col: C.good,
      art: <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, marginTop: 18, lineHeight: 1.35}}>ring · star: fragile<br />all-to-all: overtaking</div>,
    },
  ];
  const sh = Math.sin(frame / 3) * 4 * pulse(frame, c.conf + 40, 60);
  return (
    <S603 n={8} kicker="So far" title="Where we are">
      <div style={{position: 'absolute', left: 120, top: 300, display: 'flex', gap: 36, transform: `scale(${1 - conf * 0.06})`, transformOrigin: 'top center'}}>
        {tiles.map((tl, i) => {
          const p = prog(frame, tl.at, 18);
          const s = spot(frame, tl.at, 0.15);
          const next = tiles[i + 1]?.at ?? c.conf;
          const dim = prog(frame, next, 20) * 0.35 + conf * 0.3;
          return (
            <div
              key={tl.t}
              style={{
                width: 536,
                height: 320,
                boxSizing: 'border-box',
                padding: '22px 28px',
                borderRadius: 26,
                backgroundColor: C.card,
                border: `4px solid ${s > 0.05 ? tl.col : C.line}`,
                borderTop: `14px solid ${tl.col}`,
                opacity: p * (1 - dim),
                transform: `translateY(${(1 - p) * 30 + drift(frame, i, 3)}px) scale(${1 + 0.04 * s})`,
                boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${tl.col}44` : '0 14px 40px rgba(20,24,33,0.08)',
              }}
            >
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: tl.col}}>{tl.n}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, lineHeight: 1.1}}>{tl.t}</div>
              {tl.art}
            </div>
          );
        })}
      </div>
      {/* roadmap of Part 3 */}
      <div style={{position: 'absolute', left: 150, top: 740, width: 1620, opacity: prog(frame, c.s1, 20) * (1 - conf)}}>
        <div style={{position: 'absolute', left: 160, right: 160, top: 22, height: 8, borderRadius: 4, backgroundColor: C.line}} />
        <div style={{position: 'absolute', left: 160, top: 22, height: 8, borderRadius: 4, backgroundColor: C.good, width: (prog(frame, c.s2, 30) + prog(frame, c.s3, 30)) * 325}} />
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          {[
            {t: 'why many leaders', at: c.s1},
            {t: 'phones & docs', at: c.s2},
            {t: 'topologies', at: c.s3},
            {t: 'conflicts', at: 99999},
            {t: 'CRDT / OT', at: 99999},
          ].map((m, i) => {
            const done = frame >= m.at + 10;
            const pl = i === 3 ? pulse(frame, c.s3 + 40, 40) : 0;
            return (
              <div key={m.t} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 320}}>
                <div style={{width: 52, height: 52, borderRadius: 26, backgroundColor: done ? C.good : '#fff', border: `5px solid ${done ? C.good : i === 3 ? C.bad : C.line}`, boxSizing: 'border-box', boxShadow: pl > 0 ? `0 0 0 ${8 * pl}px ${C.bad}33` : undefined, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, textAlign: 'center', lineHeight: '42px'}}>{done ? '✓' : ''}</div>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: done ? C.ink : i === 3 ? C.bad : C.muted, marginTop: 10, whiteSpace: 'nowrap'}}>{m.t}</div>
              </div>
            );
          })}
        </div>
      </div>
      {/* cliffhanger: one record, two leaders, two values */}
      <div style={{position: 'absolute', left: 120, top: 680, width: 1680, height: 300, opacity: conf, transform: `translateY(${(1 - conf) * 40}px)`}}>
        {[
          {x: 0, who: 'Leader A · Mumbai', v: 'Goa, Dec 20', col: C.amber},
          {x: 1100, who: 'Leader B · Frankfurt', v: 'Goa, Dec 27', col: C.blue},
        ].map((l, i) => (
          <div
            key={l.who}
            style={{
              position: 'absolute',
              left: l.x,
              top: 30,
              width: 580,
              height: 220,
              boxSizing: 'border-box',
              padding: '22px 28px',
              borderRadius: 26,
              backgroundColor: C.ink,
              color: '#fff',
              transform: `translateX(${i === 0 ? sh : -sh}px)`,
            }}
          >
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#9AA0B4'}}>{l.who}</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#9AA0B4', marginTop: 10}}>trip.title =</div>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 60, color: i === 0 ? '#FFB938' : '#8FA8FF'}}>"{l.v}"</div>
          </div>
        ))}
        <div style={{position: 'absolute', left: 600, top: 40, width: 480, textAlign: 'center'}}>
          <svg width={160} height={120} viewBox="0 0 160 120" style={{transform: `scale(${1 + 0.15 * pulse(frame, c.conf + 30, 45)})`}}>
            <polygon points="90,0 40,66 76,66 60,120 124,44 86,44 104,0" fill={C.bad} />
          </svg>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 52, color: C.bad, lineHeight: 1.05}}>Same record.<br />Who wins?</div>
        </div>
      </div>
    </S603>
  );
};
