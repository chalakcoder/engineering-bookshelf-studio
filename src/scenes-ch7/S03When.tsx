import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, drift, prog, spot} from '../common';
import {Arrow, Head, Lines, Mono, S7, cues, dim, glow} from './kit';

const COSTS = [
  {k: 'cost', t: 'Partition key is hard to change later', col: C.amber},
  {k: 'cost2', t: 'Joins and secondary indexes hurt', col: C.amber},
  {k: 'cross', t: 'Cross-shard writes need distributed txns', col: C.bad},
] as const;

const CELLS = [
  {n: 'Cell A', t: ['Acme', 'Birla', 'Coda']},
  {n: 'Cell B', t: ['Delta', 'Elan']},
  {n: 'Cell C', t: ['Fyre']},
];

export const S03When: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  const at: Record<string, number> = {cost: c.cost, cost2: c.cost + 110, cross: c.cross};
  const fault = c.tenant + 90;
  const pf = prog(frame, fault, 20);
  return (
    <S7 n={3} kicker="The decision" title="Should you shard at all?">
      <Reveal at={c.ask} style={{position: 'absolute', left: 120, top: 300}}>
        <Card style={{width: 880, padding: '22px 30px', boxSizing: 'border-box', backgroundColor: C.ink, borderColor: C.ink, color: '#fff'}}>
          <Head size={38} color="#fff">
            Too much data or writes for one node?
          </Head>
        </Card>
      </Reveal>
      <Lines>
        <Arrow x1={340} y1={400} x2={340} y2={455} p={prog(frame, c.no)} head="blue" color={C.blue} />
        <Arrow x1={780} y1={400} x2={780} y2={455} p={prog(frame, c.yes)} head="amber" color={C.amber} />
      </Lines>
      <Reveal at={c.no} style={{position: 'absolute', left: 120, top: 465, opacity: dim(frame, c.yes)}}>
        <Card style={{width: 420, height: 150, boxSizing: 'border-box', padding: '16px 24px', borderLeft: `10px solid ${C.blue}`, ...glow(spot(frame, c.no), C.blue)}}>
          <Mono color={C.blue}>NO · READ-HEAVY</Mono>
          <Head size={44}>Read replicas</Head>
        </Card>
      </Reveal>
      <Reveal at={c.yes} style={{position: 'absolute', left: 580, top: 465}}>
        <Card style={{width: 420, height: 150, boxSizing: 'border-box', padding: '16px 24px', borderLeft: `10px solid ${C.amber}`, ...glow(spot(frame, c.yes), C.amber)}}>
          <Mono color={C.amber}>YES · SCALE OUT</Mono>
          <div style={{display: 'flex', gap: 12, marginTop: 10}}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} style={{width: 72, height: 54, borderRadius: 10, backgroundColor: C.amberSoft, border: `3px solid ${C.amber}`, position: 'relative', overflow: 'hidden'}}>
                <div style={{position: 'absolute', left: 0, bottom: 0, right: 0, height: `${45 + Math.sin(frame / 12 + i * 1.3) * 12}%`, backgroundColor: C.amber}} />
              </div>
            ))}
          </div>
        </Card>
      </Reveal>
      <Reveal at={c.cost} style={{position: 'absolute', left: 120, top: 660}}>
        <Mono color={C.ink}>THE PRICE</Mono>
      </Reveal>
      <div style={{position: 'absolute', left: 120, top: 710, display: 'flex', flexDirection: 'column', gap: 16}}>
        {COSTS.map((r, i) => {
          const p = prog(frame, at[r.k]);
          const s = spot(frame, at[r.k], 0.2);
          return (
            <div key={r.k} style={{opacity: p * (i < 2 && frame > at[COSTS[i + 1].k] ? 0.55 : 1), transform: `translateX(${(1 - p) * -30 + s * 10}px)`, display: 'flex', alignItems: 'center', gap: 18}}>
              <div style={{width: 22, height: 64, borderRadius: 6, backgroundColor: r.col}} />
              <div style={{fontSize: 38, fontWeight: 600}}>{r.t}</div>
            </div>
          );
        })}
      </div>
      <Reveal at={c.tenant} dx={40} dy={0} style={{position: 'absolute', left: 1090, top: 300}}>
        <Card style={{width: 710, height: 600, boxSizing: 'border-box', padding: 30, ...glow(spot(frame, c.tenant), C.good)}}>
          <Mono color={C.good}>SAAS · MULTITENANCY</Mono>
          <Head size={44}>Customers grouped into cells</Head>
          <div style={{display: 'flex', gap: 18, marginTop: 28}}>
            {CELLS.map((cell, i) => {
              const bad = i === 1 ? pf : 0;
              const col = bad > 0.5 ? C.bad : C.good;
              return (
                <div key={cell.n} style={{width: 200, height: 330, boxSizing: 'border-box', borderRadius: 18, border: `4px solid ${col}`, backgroundColor: bad > 0.5 ? C.badSoft : C.goodSoft, padding: 12, transform: `translateY(${drift(frame, i, 4)}px)`, ...glow(i === 1 ? spot(frame, fault, 0.5) : 0, C.bad)}}>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: col}}>{cell.n}</div>
                  <div style={{display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12}}>
                    {cell.t.map((tn) => (
                      <div key={tn} style={{backgroundColor: '#fff', borderRadius: 10, padding: '6px 10px', fontSize: 30, fontWeight: 600}}>
                        {tn}
                      </div>
                    ))}
                  </div>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: col, marginTop: 14, opacity: 0.6 + 0.4 * Math.abs(Math.sin(frame / 20 + i))}}>{bad > 0.5 ? '✗ fault' : '✓ ok'}</div>
                </div>
              );
            })}
          </div>
          <div style={{fontSize: 36, fontWeight: 600, marginTop: 26, opacity: pf}}>
            Cell B fails. <span style={{color: C.good}}>A and C keep working.</span>
          </div>
        </Card>
      </Reveal>
    </S7>
  );
};
