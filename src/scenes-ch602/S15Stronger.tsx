import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Note, Row, S602, cues, lit} from './kit';

export const S15Stronger: React.FC = () => {
  const c = cues(15);
  const frame = useCurrentFrame();
  const merge = prog(frame, c.lin + 60, 60);
  const lad = prog(frame, c.ladder, 24);
  const base = prog(frame, 20, 30) * 0.3;
  const tiers = [
    {t: 'Linearizable', sub: 'one-copy illusion · Ch 10', col: C.ink, y: 290, h: 200, w: 520, on: Math.max(lad, prog(frame, c.lin, 20))},
    {t: 'Today’s three', sub: '', col: C.good, y: 510, h: 250, w: 700, on: lad},
    {t: 'Eventual', sub: 'they catch up… some time', col: C.muted, y: 780, h: 200, w: 840, on: lad},
  ];
  return (
    <S602 n={15} kicker="Stronger guarantees" title="Let the database promise more">
      <Note x={120} y={280} w={800} h={170} title="Transactions → Ch 8" line="the DB handles subtle issues for you" color={C.blue} size={46} style={lit(frame, 0, c.gaveup, C.blue).style} />
      <div style={{position: 'absolute', left: 120, top: 480, width: 800, height: 230, boxSizing: 'border-box', padding: '18px 26px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${C.line}`, ...lit(frame, c.gaveup, c.lin, C.amber).style}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
          <Row color={C.good} bg={C.goodSoft} size={32} p={prog(frame, c.gaveup + 10, 14)}>
            single node: transactions for decades ✓
          </Row>
          <Row color={C.bad} bg={C.badSoft} size={32} p={prog(frame, c.gaveup + 120, 14)}>
            distributed: many dropped them — “eventual is inevitable”
          </Row>
        </div>
        <div
          style={{
            position: 'absolute',
            right: 20,
            bottom: -12,
            opacity: prog(frame, c.nuance, 12),
            transform: `rotate(-6deg) scale(${1.25 - 0.25 * prog(frame, c.nuance, 12) + 0.06 * spot(frame, c.nuance, 0)})`,
          }}
        >
          <Chip color="#fff" bg={C.amber} size={36}>
            more nuanced than that
          </Chip>
        </div>
      </div>
      {/* linearizability: many copies look like one */}
      <div style={{position: 'absolute', left: 120, top: 745, width: 800, height: 240, boxSizing: 'border-box', padding: '18px 26px', borderRadius: 24, backgroundColor: C.ink, color: '#fff', ...lit(frame, c.lin, c.ladder, C.blue).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>Linearizability → Ch 10</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#9AA0B4', marginTop: 4}}>every read sees the latest write</div>
        <div style={{position: 'relative', height: 100, marginTop: 10}}>
          {[0, 1, 2].map((k) => (
            <div
              key={k}
              style={{
                position: 'absolute',
                left: 120 + (k - 1) * 130 * (1 - merge),
                top: 10 + drift(frame, k, 3),
                width: 150,
                height: 80,
                borderRadius: 16,
                border: '4px solid #8FA8FF',
                backgroundColor: '#262C3E',
                opacity: k === 1 ? 1 : 1 - merge * 0.85,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: MONO,
                fontWeight: 600,
                fontSize: 30,
              }}
            >
              #2005
            </div>
          ))}
          <div style={{position: 'absolute', left: 420, top: 30, fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: '#5FD39A', opacity: merge}}>= one copy</div>
        </div>
      </div>
      {/* the ladder */}
      <div style={{position: 'absolute', left: 970, top: 290, width: 10, height: 690, borderRadius: 5, backgroundColor: C.line, opacity: base + lad}} />
      <div style={{position: 'absolute', left: 940, top: 260, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: lad}}>▲</div>
      {tiers.map((t, i) => {
        const on = Math.max(base, t.on);
        const s = i === 0 ? Math.max(spot(frame, c.lin, 0), spot(frame, c.ladder + 120, 0)) : spot(frame, c.ladder + (2 - i) * 50, 0);
        return (
          <div
            key={t.t}
            style={{
              position: 'absolute',
              left: 1800 - t.w,
              top: t.y,
              width: t.w,
              height: t.h,
              boxSizing: 'border-box',
              padding: '18px 26px',
              borderRadius: 24,
              backgroundColor: i === 0 ? C.ink : C.card,
              color: i === 0 ? '#fff' : C.ink,
              border: `5px solid ${t.col}`,
              opacity: on,
              transform: `translateY(${drift(frame, i, 2)}px) scale(${1 + 0.03 * s})`,
              boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${t.col}44` : undefined,
            }}
          >
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46}}>{t.t}</div>
            {t.sub && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: i === 0 ? '#9AA0B4' : C.muted, marginTop: 6}}>{t.sub}</div>}
            {i === 1 && (
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14}}>
                {['read your writes', 'monotonic reads', 'consistent prefix'].map((g, k) => (
                  <div key={g} style={{opacity: prog(frame, c.ladder + 40 + k * 20, 12)}}>
                    <Chip color="#fff" bg={C.good} size={30}>
                      {g}
                    </Chip>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </S602>
  );
};
