import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, drift, prog, spot} from '../common';
import {Arrow, Head, Lines, Mono, S7, cues, glow} from './kit';

const NODE_X = [120, 480, 840];
const NY = 480;
const NW = 260;
const NH = 250;

export const S09Rebalance: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  const slow = prog(frame, c.slow, 20);
  const dead = prog(frame, c.dead, 20);
  const move = prog(frame, c.move + 10, 50);
  const casc = prog(frame, c.cascade, 30);
  const steps = [
    {at: c.slow, t: 'A is overloaded, slow'},
    {at: c.dead, t: 'Others decide A is dead'},
    {at: c.move, t: "A's shards move to B, C"},
    {at: c.cascade, t: 'B and C slow down too'},
    {at: c.cascade + 60, t: 'Cascading failure'},
  ];
  const load = [
    interpolate(move, [0, 1], [0.95, 0.15]) * slow + 0.5 * (1 - slow),
    0.45 + move * 0.35 + casc * 0.15,
    0.45 + move * 0.35 + casc * 0.15,
  ];
  const state = (i: number) => (i === 0 ? (dead > 0.5 ? 'dead?' : slow > 0.5 ? 'slow…' : 'ok') : casc > 0.5 ? 'slow…' : 'ok');
  const colOf = (st: string) => (st === 'dead?' ? C.bad : st === 'slow…' ? C.amber : C.good);
  return (
    <S7 n={9} kicker="Rebalancing" title="Who rebalances?">
      <Reveal at={c.who} style={{position: 'absolute', left: 120, top: 300, display: 'flex', gap: 20, alignItems: 'center'}}>
        {[
          {t: 'Human', on: frame < c.auto || frame > c.human, col: C.good},
          {t: 'Automatic', on: frame >= c.auto && frame <= c.human, col: C.amber},
        ].map((m) => (
          <div key={m.t} style={{padding: '14px 30px', borderRadius: 999, border: `4px solid ${m.col}`, backgroundColor: m.on ? m.col : '#fff', color: m.on ? '#fff' : m.col, fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>
            {m.t}
          </div>
        ))}
        <div style={{fontFamily: MONO, fontSize: 30, color: C.muted, opacity: prog(frame, c.auto + 30) * (frame > c.slow ? 0 : 1), maxWidth: 420}}>DynamoDB: minutes, but unpredictable</div>
      </Reveal>

      {NODE_X.map((x, i) => {
        const st = state(i);
        const col = colOf(st);
        return (
          <Reveal key={i} at={c.who + 20 + i * 10} style={{position: 'absolute', left: x, top: NY}}>
            <div style={{width: NW, height: NH, boxSizing: 'border-box', borderRadius: 24, border: `5px solid ${col}`, backgroundColor: '#fff', padding: 18, transform: `translateX(${st === 'ok' ? 0 : Math.sin(frame / 2.5 + i) * 2}px)`, ...glow(i === 0 ? spot(frame, c.slow, 0.3) : spot(frame, c.cascade, 0.4), col)}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <Head size={56}>{'ABC'[i]}</Head>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: col}}>{st}</div>
              </div>
              <Mono size={30} style={{marginTop: 14}}>
                LOAD
              </Mono>
              <div style={{height: 34, borderRadius: 10, backgroundColor: C.bg, marginTop: 8, overflow: 'hidden'}}>
                <div style={{height: '100%', width: `${Math.min(100, load[i] * 100 + Math.sin(frame / 8 + i) * 3)}%`, backgroundColor: col}} />
              </div>
            </div>
          </Reveal>
        );
      })}
      {/* suspicion arrows */}
      <Lines opacity={dead * (1 - move * 0.6)}>
        <Arrow x1={610} y1={NY - 12} x2={290} y2={NY - 12} color={C.bad} head="bad" dash />
        <Arrow x1={970} y1={NY - 44} x2={310} y2={NY - 44} color={C.bad} head="bad" dash />
      </Lines>
      {/* shards flying from A to B and C */}
      {[0, 1, 2, 3].map((k) => {
        const p = prog(frame, c.move + 10 + k * 12, 34);
        const tx = k % 2 === 0 ? NODE_X[1] : NODE_X[2];
        const x = interpolate(p, [0, 1], [NODE_X[0] + 40 + k * 46, tx + 40 + Math.floor(k / 2) * 60]);
        const y = NY + NH + 20 - Math.sin(p * Math.PI) * 60;
        return <div key={k} style={{position: 'absolute', left: x, top: y, width: 50, height: 40, borderRadius: 8, backgroundColor: C.blue, opacity: prog(frame, c.move)}} />;
      })}

      <Reveal at={c.human} style={{position: 'absolute', left: 120, top: 820}}>
        <Card style={{width: 980, padding: '22px 30px', boxSizing: 'border-box', borderLeft: `10px solid ${C.good}`, ...glow(spot(frame, c.human), C.good)}}>
          <Head size={44}>
            Human in the loop: <span style={{color: C.good}}>slower, but safer</span>
          </Head>
        </Card>
      </Reveal>

      <div style={{position: 'absolute', left: 1180, top: 300, display: 'flex', flexDirection: 'column', gap: 18}}>
        {steps.map((s, i) => {
          const p = prog(frame, s.at);
          const active = frame >= s.at && (i === steps.length - 1 || frame < steps[i + 1].at);
          const last = i === steps.length - 1;
          return (
            <div key={i} style={{opacity: p * (active ? 1 : 0.55), transform: `translateX(${(1 - p) * 40}px)`}}>
              <Card style={{width: 620, height: 112, boxSizing: 'border-box', padding: '0 24px', display: 'flex', alignItems: 'center', gap: 20, backgroundColor: last ? C.badSoft : '#fff', borderColor: active ? (last ? C.bad : C.amber) : C.line}}>
                <div style={{width: 56, height: 56, borderRadius: 28, backgroundColor: last ? C.bad : C.amber, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `scale(${active ? 1 + 0.06 * Math.sin(frame / 8) : 1})`}}>{i + 1}</div>
                <div style={{fontSize: 36, fontWeight: 600, color: last ? C.bad : C.ink, transform: `translateY(${drift(frame, i, 1.5)}px)`}}>{s.t}</div>
              </Card>
            </div>
          );
        })}
      </div>
    </S7>
  );
};
