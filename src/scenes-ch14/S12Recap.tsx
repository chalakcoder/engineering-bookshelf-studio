import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, drift, prog, spot, useP} from '../common';
import {S14, cues, pulse} from './kit';

const rows = [
  {k: 'r1', w: 'Decisions about people:', t: 'explain + appeal', c: C.blue, icon: '⚖'},
  {k: 'r2', w: 'Bias hides in proxies', t: 'and feedback loops', c: C.amber, icon: '↻'},
  {k: 'r3', w: 'Privacy = choice.', t: 'Data = uranium.', c: C.good, icon: '☢'},
] as const;

const chapters = ['Trade-offs', 'Reliability', 'Data models', 'Storage', 'Encoding', 'Replication', 'Sharding', 'Transactions', 'Faults', 'Consensus', 'Batch', 'Streams', 'Philosophy', 'People'];

export const S12Recap: React.FC = () => {
  const c = cues(12);
  const f = useCurrentFrame();
  const thanks = useP(c.thanks, 20);
  const order = [c.r1, c.r2, c.r3, c.journey];
  const x0 = 235;
  const dx = 114;
  const ly = 880;
  const dotAt = (i: number) => c.journey + 20 + i * 28;
  return (
    <S14 n={12} kicker="Recap · the end of the book" title="Doing the right thing">
      <div style={{position: 'absolute', left: 120, top: 300, width: 1140}}>
        {rows.map((r, i) => {
          const s = spot(f, c[r.k], 0.15);
          const dim = f > order[i + 1] ? 0.55 : 1;
          return (
            <Reveal key={r.k} at={c[r.k]} dx={-40} dy={0}>
              <div style={{display: 'flex', alignItems: 'center', gap: 28, height: 128, opacity: dim, transform: `translateX(${drift(f, i, 4)}px) scale(${1 + s * 0.04})`, transformOrigin: 'left center'}}>
                <div style={{width: 84, height: 84, borderRadius: 20, backgroundColor: r.c, color: '#fff', fontSize: 50, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{r.icon}</div>
                <div style={{fontFamily: HEAD, fontSize: 50, fontWeight: 700, lineHeight: 1.1}}>
                  <span style={{color: r.c}}>{r.w} </span>
                  {r.t}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* the whole book */}
      <div style={{position: 'absolute', left: 120, top: 750, width: 1680, height: 240, boxSizing: 'border-box', borderRadius: 28, border: `3px solid ${C.line}`, backgroundColor: C.card, opacity: prog(f, c.journey, 16)}}>
        <div style={{position: 'absolute', left: 28, top: 14, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue}}>THE JOURNEY · 14 CHAPTERS</div>
      </div>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <g opacity={prog(f, c.journey, 16)}>
          <line x1={x0} y1={ly} x2={x0 + dx * 13} y2={ly} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
          <line x1={x0} y1={ly} x2={x0 + dx * 13 * prog(f, c.journey + 20, 13 * 28)} y2={ly} stroke={C.blue} strokeWidth={8} strokeLinecap="round" />
          {chapters.map((t, i) => {
            const at = dotAt(i);
            const on = f >= at;
            const last = i === 13;
            const s = spot(f, at, 0.2, 30);
            const col = last ? C.bad : C.blue;
            const x = x0 + i * dx;
            const above = i % 2 === 0;
            return (
              <g key={t}>
                <circle cx={x} cy={ly} r={(last ? 22 : 16) + s * 8} fill={on ? col : '#fff'} stroke={on ? col : C.line} strokeWidth={4} />
                <text x={x} y={above ? ly - 34 : ly + 62} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={last ? C.bad : C.ink} opacity={prog(f, at, 12) * (f > c.next && !last && i !== 0 ? 0.6 : 1)}>
                  {t}
                </text>
              </g>
            );
          })}
          {/* start again: a packet loops from ch14 back to ch1 */}
          {f >= c.next + 60 &&
            (() => {
              const t = ((f - c.next - 60) % 120) / 120;
              const xa = x0 + dx * 13;
              const x = xa + (x0 - xa) * t;
              return (
                <g>
                  <circle cx={x} cy={ly} r={20} fill={C.good} opacity={0.3} />
                  <circle cx={x} cy={ly} r={12} fill={C.good} stroke="#fff" strokeWidth={3} />
                </g>
              );
            })()}
        </g>
      </svg>

      {/* closing card */}
      <Reveal at={c.next} dx={60} dy={0} style={{position: 'absolute', left: 1290, top: 300, width: 510}}>
        <Card style={{padding: '30px 36px', backgroundColor: C.ink, borderColor: C.ink, color: '#fff', transform: `translateY(${drift(f, 5, 4)}px)`}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: '#8FA8FF', fontWeight: 600}}>THE END · 14 / 14</div>
          <div style={{fontFamily: HEAD, fontSize: 54, fontWeight: 700, lineHeight: 1.1, marginTop: 10}}>Thank you!</div>
          <div style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 20}}>
            <div style={{backgroundColor: '#E5302A', borderRadius: 12, padding: '8px 22px', fontFamily: HEAD, fontWeight: 700, fontSize: 38, transform: `scale(${1 + 0.04 * pulse(f, 9) * prog(f, c.next + 60)})`, opacity: prog(f, c.next + 60)}}>Subscribe</div>
          </div>
          <div style={{fontSize: 36, color: '#5FD39A', marginTop: 20, fontWeight: 700, opacity: prog(f, c.next + 140)}}>Start again: Chapter 1 →</div>
        </Card>
        <div style={{fontFamily: HEAD, fontSize: 46, fontWeight: 700, marginTop: 22, opacity: thanks, color: C.blue}}>Thanks for watching</div>
      </Reveal>
      <div style={{position: 'absolute', left: 120, bottom: 36, fontFamily: MONO, fontSize: 30, color: C.muted, opacity: thanks}}>
        Based on DDIA 2nd ed. (Kleppmann &amp; Riccomini, O'Reilly)
      </div>
    </S14>
  );
};
