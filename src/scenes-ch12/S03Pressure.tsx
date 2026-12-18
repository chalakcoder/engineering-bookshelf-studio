import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, prog} from '../common';
import {B, Box, M, Overlay, Packet, S12, T, Tag, Wire, clamp, cues, pulse} from './kit';

export const S03Pressure: React.FC = () => {
  const c = cues(3);
  const f = useCurrentFrame();
  const mode = f >= c.broker ? 'broker' : f >= c.back ? 'back' : f >= c.buffer ? 'buffer' : f >= c.drop ? 'drop' : 'fast';
  const fill = interpolate(f, [20, c.drop, c.buffer, c.buffer + 90, c.back, c.back + 80], [0.15, 0.85, 0.85, 1.12, 1.12, 0.55], clamp);
  const over = fill > 1;
  const inPeriod = mode === 'back' || mode === 'broker' ? 70 : 16;
  const tankCol = mode === 'broker' ? C.good : over ? C.bad : C.amber;
  const cards = [
    {k: c.drop, next: c.buffer, t: 'Drop', s: 'fine for metrics, wrong counts', col: C.bad, bg: C.badSoft},
    {k: c.buffer, next: c.back, t: 'Buffer', s: 'queue outgrows memory?', col: C.amber, bg: C.amberSoft},
    {k: c.back, next: c.broker, t: 'Backpressure', s: 'block the sender, like TCP', col: C.good, bg: C.goodSoft},
  ];
  return (
    <S12 n={3} kicker="Producer faster than consumer" title="Drop, buffer or block">
      <Box x={120} y={310} w={360} h={230} at={c.fast} color={mode === 'back' ? C.good : C.ink} seed={0}>
        <T>Sale traffic</T>
        <M style={{marginTop: 8}}>producer · fast</M>
        <div style={{marginTop: 18}}>
          {mode === 'back' || mode === 'broker' ? (
            <Tag color={C.good} size={34} style={{opacity: 0.6 + 0.4 * pulse(f, 8)}}>✋ wait</Tag>
          ) : (
            <Tag color={C.bad} size={34} style={{opacity: 0.6 + 0.4 * pulse(f, 5)}}>🔥 flood</Tag>
          )}
        </div>
      </Box>
      <Box x={700} y={290} w={520} h={270} at={c.fast + 10} color={tankCol} bg={mode === 'broker' ? C.goodSoft : C.card} seed={1}>
        <T color={tankCol}>{mode === 'broker' ? 'Broker' : 'Queue'}</T>
        <div style={{position: 'relative', marginTop: 20, width: 460, height: 80, borderRadius: 12, border: `4px solid ${C.line}`, overflow: 'visible', boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.min(fill, 1.12) * 100}%`, borderRadius: 8, backgroundColor: tankCol, opacity: 0.85}} />
          <div style={{position: 'absolute', left: '90%', top: -14, bottom: -14, width: 4, backgroundColor: C.ink}} />
        </div>
        <M style={{marginTop: 12}} color={mode === 'broker' ? C.good : over ? C.bad : C.muted}>
          {mode === 'broker' ? '💾 durable, on disk' : over ? 'past memory limit!' : '| = memory limit'}
        </M>
      </Box>
      <Box x={1440} y={310} w={360} h={230} at={c.fast + 20} color={C.blue} seed={2}>
        <T color={C.blue}>Order service</T>
        <M style={{marginTop: 8}}>slow consumer 🐢</M>
      </Box>
      <Overlay>
        <Wire x1={486} y1={425} x2={692} y2={425} at={c.fast} color={C.ink} />
        {[0, 0.33, 0.66].map((o) => (
          <Packet key={o} pts={[[486, 425], [692, 425]]} start={c.fast + 20} period={inPeriod} offset={o} color={mode === 'broker' || mode === 'back' ? C.good : C.bad} />
        ))}
        <Wire x1={1226} y1={425} x2={1432} y2={425} at={c.fast + 20} color={C.blue} flow period={80} />
        {mode === 'drop' &&
          [0, 1, 2].map((i) => {
            const t = ((f - c.drop) / 40 + i / 3) % 1;
            return (
              <text key={i} x={920 + i * 60} y={580 + t * 80} fontSize={40} fill={C.bad} opacity={1 - t} textAnchor="middle">
                ✗
              </text>
            );
          })}
      </Overlay>
      {cards.map((x, i) => (
        <Box key={x.t} x={120 + i * 570} y={690} w={540} h={230} at={x.k} next={x.next} color={x.col} bg={x.bg} seed={3 + i}>
          <T color={x.col}>{x.t}</T>
          <B style={{marginTop: 14}}>{x.s}</B>
        </Box>
      ))}
      <div style={{position: 'absolute', left: 700, top: 590, opacity: prog(f, c.broker + 20)}}>
        <Tag color={C.good} size={34}>crash? nothing lost</Tag>
      </div>
    </S12>
  );
};
