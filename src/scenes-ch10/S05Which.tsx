import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, prog} from '../common';
import {Box, M, Node, Overlay, S10, T, Tag, Wire, cues, pulse} from './kit';

const ROWS = [
  {k: 'single', name: 'Single-leader', v: 'yes, if reads hit the real leader', col: C.good},
  {k: 'cons', name: 'Consensus (Raft)', v: 'yes', col: C.good},
  {k: 'multi', name: 'Multi-leader', v: 'no', col: C.bad},
  {k: 'quorum', name: 'Leaderless quorum', v: 'usually no', col: C.bad},
] as const;

const RX = [1010, 1340, 1670];

export const S05Which: React.FC = () => {
  const c = cues(5);
  const f = useCurrentFrame();
  const order = [c.single, c.cons, c.multi, c.quorum, c.race];
  const w0 = c.race;
  const arrived = f > w0 + 30;
  const half = (i: number) => {
    // packets towards R2/R3 stall halfway and wobble
    const p = interpolate(f, [w0, w0 + 30], [0, 0.5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return p + (f > w0 + 30 ? 0.03 * Math.sin(f / 6 + i) : 0);
  };
  const wx = 1500;
  const wy = 400;
  return (
    <S10 n={5} kicker="Who can be linearizable?" title="Which systems provide it">
      {ROWS.map((r, i) => (
        <Box key={r.k} x={120} y={290 + i * 165} w={700} h={145} at={order[i]} next={order[i + 1]} color={r.col} seed={i} style={{padding: '14px 24px'}}>
          <T size={44}>{r.name}</T>
          <div style={{marginTop: 10}}>
            <Tag color={r.col}>{r.v}</Tag>
          </div>
        </Box>
      ))}
      <div style={{position: 'absolute', left: 890, top: 296, opacity: prog(f, c.quorum + 20)}}>
        <M color={C.bad}>w + r &gt; n, STILL STALE</M>
        <div style={{marginTop: 10}}>
          <Tag color={C.ink}>n = 3 · w = 3 · r = 2</Tag>
        </div>
      </div>
      <Box x={1320} y={290} w={360} h={110} at={c.quorum + 30} hot={w0} color={C.blue} seed={4} style={{padding: '12px 22px'}}>
        <T size={44}>Writer</T>
        <M color={C.blue}>x = 1 → all 3</M>
      </Box>
      <Overlay>
        {f > w0 &&
          RX.map((x, i) => {
            const p = i === 0 ? prog(f, w0, 30) : half(i);
            return (
              <g key={i}>
                <line x1={wx} y1={wy} x2={x} y2={480} stroke={i === 0 ? C.blue : C.amber} strokeWidth={4} strokeDasharray="10 10" opacity={0.5} />
                {!(i === 0 && arrived) && <circle cx={wx + (x - wx) * p} cy={wy + (480 - wy) * p} r={11} fill={i === 0 ? C.blue : C.amber} stroke="#fff" strokeWidth={3} opacity={i === 0 ? 1 : 0.5 + 0.5 * pulse(f, 5)} />}
              </g>
            );
          })}
        {RX.map((x, i) => (
          <Node key={i} x={x} y={560} r={80} at={c.quorum + 40 + i * 8} hot={i === 0 ? w0 + 30 : undefined} label={`R${i + 1}`} sub={i === 0 && arrived ? 'x = 1' : 'x = 0'} color={i === 0 && arrived ? C.blue : C.muted} seed={i + 5} />
        ))}
        {/* reader A reads R1 + R2, reader B reads R2 + R3 */}
        <Wire x1={1060} y1={770} x2={RX[0]} y2={650} at={c.race + 90} color={C.good} flow period={40} />
        <Wire x1={1120} y1={770} x2={RX[1] - 30} y2={650} at={c.race + 100} color={C.good} flow period={40} />
        <Wire x1={1540} y1={770} x2={RX[1] + 30} y2={650} at={c.b} color={C.bad} flow period={40} />
        <Wire x1={1620} y1={770} x2={RX[2]} y2={650} at={c.b + 10} color={C.bad} flow period={40} />
      </Overlay>
      <Box x={890} y={780} w={420} h={130} at={c.race + 90} next={c.b} color={C.good} seed={8} style={{padding: '12px 22px'}}>
        <T size={44}>Reader A</T>
        <M color={C.good}>R1 + R2 → 1 ✓</M>
      </Box>
      <Box x={1380} y={780} w={420} h={130} at={c.b} hot={c.b + 40} color={C.bad} bg={C.badSoft} seed={9} style={{padding: '12px 22px'}}>
        <T size={44}>Reader B</T>
        <M color={C.bad}>R2 + R3 → 0 ✗</M>
      </Box>
      <div style={{position: 'absolute', left: 890, top: 930, opacity: prog(f, c.b + 30)}}>
        <M>B started after A finished: a violation</M>
      </div>
    </S10>
  );
};
