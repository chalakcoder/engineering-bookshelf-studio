import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, S603, cues, pulse} from './kit';

type Verdict = 'good' | 'bad' | 'meh';
const col = (v: Verdict) => (v === 'good' ? C.good : v === 'bad' ? C.bad : C.amber);
const soft = (v: Verdict) => (v === 'good' ? C.goodSoft : v === 'bad' ? C.badSoft : C.amberSoft);
const mark = (v: Verdict) => (v === 'good' ? '✓' : v === 'bad' ? '✗' : '~');

export const S03Tradeoff: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  const rows: {k: string; at: number; a: [string, Verdict]; b: [string, Verdict]}[] = [
    {k: 'Write latency', at: c.lat, a: ['far users cross the sea', 'bad'], b: ['written locally', 'good']},
    {k: 'Region outage', at: c.outage, a: ['fail over to another region', 'meh'], b: ['other regions carry on', 'good']},
    {k: 'Flaky link', at: c.net, a: ['writes stall', 'bad'], b: ['tolerant: syncs later', 'good']},
    {k: 'Consistency', at: c.cons, a: ['unique names, no negative balance', 'good'], b: ['leaders approve clashing writes', 'bad']},
  ];
  const head = prog(frame, 0, 18);
  const cell = (txt: string, v: Verdict, p: number, s: number, i: number) => (
    <div
      style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        padding: '0 22px',
        borderRadius: 18,
        backgroundColor: soft(v),
        border: `4px solid ${s > 0.05 ? col(v) : 'transparent'}`,
        opacity: p,
        transform: `translateX(${(1 - p) * 30}px) scale(${1 + 0.02 * s})`,
      }}
    >
      <div
        style={{
          width: 58,
          height: 58,
          flexShrink: 0,
          borderRadius: 29,
          backgroundColor: col(v),
          color: '#fff',
          fontFamily: MONO,
          fontWeight: 600,
          fontSize: 36,
          textAlign: 'center',
          lineHeight: '58px',
          transform: `scale(${1 + 0.12 * pulse(frame, rows[i].at + 20, 60) * (v === 'bad' ? 1 : 0.4)})`,
        }}
      >
        {mark(v)}
      </div>
      <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, lineHeight: 1.15, color: C.ink}}>{txt}</div>
    </div>
  );
  return (
    <S603 n={3} kicker="Why many leaders · the price" title="Single vs multi: the trade-off">
      <div style={{position: 'absolute', left: 120, top: 290, width: 1680, display: 'flex', flexDirection: 'column', gap: 12}}>
        <div style={{display: 'flex', gap: 16, opacity: head, height: 70, alignItems: 'center'}}>
          <div style={{width: 330}} />
          <div style={{flex: 1, fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: C.amber, paddingLeft: 22}}>Single-leader</div>
          <div style={{flex: 1, fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: C.blue, paddingLeft: 22}}>Multi-leader</div>
        </div>
        {rows.map((r, i) => {
          const p = prog(frame, r.at, 18);
          const s = spot(frame, r.at, 0.1);
          const next = rows[i + 1]?.at ?? c.retro;
          const dim = prog(frame, next, 20) * 0.3;
          return (
            <div key={r.k} style={{display: 'flex', gap: 16, height: 104, opacity: 1 - dim, transform: `translateY(${drift(frame, i, 1.5)}px)`}}>
              <div
                style={{
                  width: 330,
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  paddingLeft: 22,
                  boxSizing: 'border-box',
                  borderRadius: 18,
                  backgroundColor: C.card,
                  borderLeft: `12px solid ${s > 0.05 ? C.ink : C.line}`,
                  fontFamily: HEAD,
                  fontWeight: 700,
                  fontSize: 42,
                  opacity: p,
                }}
              >
                {r.k}
              </div>
              {cell(r.a[0], r.a[1], p, s, i)}
              {cell(r.b[0], r.b[1], prog(frame, r.at + 25, 18), spot(frame, r.at + 25, 0.1), i)}
            </div>
          );
        })}
      </div>
      {/* bolted-on warning */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 850,
          width: 1680,
          height: 120,
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          padding: '0 28px',
          borderRadius: 22,
          backgroundColor: C.ink,
          opacity: prog(frame, c.retro, 18),
          transform: `translateY(${(1 - prog(frame, c.retro, 18)) * 30}px) scale(${1 + 0.02 * spot(frame, c.retro, 0)})`,
        }}
      >
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42, color: '#FFB938', whiteSpace: 'nowrap'}}>Often bolted on:</div>
        {['auto-increment', 'triggers', 'constraints'].map((t, i) => (
          <div key={t} style={{opacity: prog(frame, c.retro + 60 + i * 30, 14), transform: `translateY(${drift(frame, i + 2, 2)}px)`}}>
            <Chip color="#fff" bg={C.bad} size={34}>
              {t}
            </Chip>
          </div>
        ))}
        <div style={{marginLeft: 'auto', fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: '#fff', whiteSpace: 'nowrap', opacity: prog(frame, c.retro + 250, 16)}}>Avoid unless needed</div>
      </div>
    </S603>
  );
};
