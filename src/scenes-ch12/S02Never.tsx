import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {B, Box, M, Overlay, S12, T, Tag, Wire, cues, pulse} from './kit';

const KINDS = ['placed', 'assigned', 'picked up', 'delivered', 'rated', 'placed', 'paid'];
const KCOL = [C.blue, C.amber, C.amber, C.good, C.blue, C.blue, C.good];

export const S02Never: React.FC = () => {
  const c = cues(2);
  const f = useCurrentFrame();
  const tapeP = prog(f, c.unbounded, 20);
  const tapeS = spot(f, c.unbounded, 0.2);
  const N = KINDS.length;
  const span = N * 200;
  const move = Math.max(0, f - c.unbounded) * 2.2;
  const cellsIn = Math.min(6, Math.floor(Math.max(0, f - c.topic) / 14));
  return (
    <S12 n={2} kicker="Unbounded data" title="Data that never ends">
      {/* bounded batch file */}
      <Box x={120} y={290} w={520} h={230} at={c.bounded} next={c.unbounded} color={C.muted} seed={0}>
        <T>Batch input</T>
        <div style={{display: 'flex', gap: 8, marginTop: 22, alignItems: 'center'}}>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} style={{width: 52, height: 60, borderRadius: 8, backgroundColor: C.line}} />
          ))}
          <Tag color={C.bad} size={30}>END ■</Tag>
        </div>
      </Box>
      {/* unbounded tape */}
      <div
        style={{
          position: 'absolute',
          left: 700,
          top: 290,
          width: 1100,
          height: 230,
          boxSizing: 'border-box',
          borderRadius: 24,
          border: `4px solid ${C.blue}`,
          backgroundColor: C.blueSoft,
          overflow: 'hidden',
          opacity: tapeP,
          boxShadow: `0 0 0 ${8 * tapeS}px ${C.blue}44`,
        }}
      >
        <div style={{position: 'absolute', left: 24, top: 14, fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.blue}}>Food app · live events</div>
        <div style={{position: 'absolute', right: 26, top: 10, fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: C.blue, opacity: 0.6 + 0.4 * pulse(f, 10)}}>∞</div>
        {KINDS.map((k, i) => {
          const x = ((i * 200 + move) % span) - 200;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: x,
                top: 110,
                width: 188,
                height: 80,
                boxSizing: 'border-box',
                borderRadius: 14,
                border: `4px solid ${KCOL[i]}`,
                backgroundColor: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: MONO,
                fontWeight: 600,
                fontSize: 30,
                color: KCOL[i],
              }}
            >
              {k}
            </div>
          );
        })}
      </div>
      {/* one event up close */}
      <Box x={120} y={580} w={520} h={380} at={c.event} next={c.topic} color={C.amber} seed={1}>
        <M color={C.amber}>ONE EVENT</M>
        <T style={{marginTop: 8}}>Order #4521</T>
        <B style={{marginTop: 18}}>
          type: <b>placed</b>
        </B>
        <B style={{marginTop: 8}}>
          at: <b>21:02:14</b>
        </B>
        <div style={{marginTop: 22}}>
          <Tag color={C.ink} size={32}>🔒 immutable fact</Tag>
        </div>
      </Box>
      {/* producer → topic → consumers */}
      <Box x={700} y={690} w={300} h={150} at={c.topic} color={C.ink} seed={2} style={{display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
        <T>Food app</T>
        <M>producer</M>
      </Box>
      <Box x={1060} y={680} w={360} h={170} at={c.topic + 10} hot={c.topic + 10} color={C.blue} seed={3}>
        <M color={C.blue}>TOPIC</M>
        <T color={C.blue}>orders</T>
        <div style={{display: 'flex', gap: 6, marginTop: 10}}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{width: 46, height: 30, borderRadius: 6, backgroundColor: i < cellsIn ? C.blue : C.line, opacity: i === cellsIn - 1 ? 0.6 + 0.4 * pulse(f, 5) : 1}} />
          ))}
        </div>
      </Box>
      {['Kitchen', 'Rider', 'Analytics'].map((n, i) => (
        <Box key={n} x={1500} y={580 + i * 135} w={300} h={110} at={c.push + i * 10} hot={c.push + 20 + i * 10} color={C.good} seed={4 + i} style={{display: 'flex', alignItems: 'center'}}>
          <T color={C.good}>{n}</T>
        </Box>
      ))}
      <Overlay>
        <Wire x1={1006} y1={765} x2={1052} y2={765} at={c.topic + 10} color={C.ink} flow period={30} />
        {[0, 1, 2].map((i) => (
          <Wire key={i} x1={1426} y1={765} x2={1494} y2={635 + i * 135} at={c.push + i * 10} color={C.good} flow period={34 + i * 4} />
        ))}
      </Overlay>
    </S12>
  );
};
