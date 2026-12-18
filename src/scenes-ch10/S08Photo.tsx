import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, prog, spot} from '../common';
import {B, Box, M, Overlay, S10, T, Tag, Tx, cues, pulse} from './kit';

const X0 = 520;
const STEP = 400;
const tx = (ts: number) => X0 + (ts - 10) * STEP;
const LY = [430, 580];

export const S08Photo: React.FC = () => {
  const c = cues(8);
  const f = useCurrentFrame();
  const axisP = prog(f, 0, 20);
  const marker = (x: number, y: number, at: number, label: string, col: string, below = false) => {
    const p = prog(f, at, 16);
    const s = spot(f, at, 0.25);
    return (
      <g opacity={p}>
        <circle cx={x} cy={y} r={18 + 10 * s} fill={col} />
        <Tx x={x} y={below ? y + 62 : y - 34} anchor="middle" color={col} size={32}>
          {label}
        </Tx>
      </g>
    );
  };
  const snapP = prog(f, c.snap, 20);
  return (
    <S10 n={8} kicker="Causal is not linearizable" title="The private photo bug">
      <Overlay>
        <g opacity={axisP}>
          {[10, 11, 12, 13].map((t) => (
            <g key={t}>
              <line x1={tx(t)} y1={330} x2={tx(t)} y2={640} stroke={C.line} strokeWidth={3} />
              <Tx x={tx(t)} y={315} anchor="middle" color={C.muted}>
                ts {t}
              </Tx>
            </g>
          ))}
          {['Accounts DB', 'Photos DB'].map((n, i) => (
            <g key={n}>
              <text x={120} y={LY[i] + 14} fontFamily={HEAD} fontWeight={700} fontSize={40} fill={C.ink}>
                {n}
              </text>
              <line x1={X0 - 40} y1={LY[i]} x2={1800} y2={LY[i]} stroke={C.muted} strokeWidth={4} />
            </g>
          ))}
        </g>
        {marker(tx(12), LY[0], c.priv, 'set private', C.blue)}
        {marker(tx(11), LY[1], c.up, 'photo upload', C.amber, true)}
        {/* real-time order arrow: private happened first */}
        <g opacity={prog(f, c.up + 60)}>
          <path d={`M ${tx(12)} ${LY[0] + 24} C ${tx(12)} ${LY[0] + 90}, ${tx(11) + 120} ${LY[1] - 90}, ${tx(11) + 26} ${LY[1] - 14}`} fill="none" stroke={C.bad} strokeWidth={5} strokeDasharray="10 8" />
          <Tx x={tx(12) + 30} y={LY[0] + 80} color={C.bad}>
            came after, lower ts
          </Tx>
        </g>
        {/* snapshot line */}
        <g opacity={snapP}>
          <line x1={tx(11.5)} y1={340} x2={tx(11.5)} y2={650} stroke={C.ink} strokeWidth={6} strokeDasharray="14 10" opacity={0.6 + 0.4 * pulse(f, 10)} />
          <Tx x={tx(11.5)} y={680} anchor="middle" color={C.ink}>
            snapshot @ 11.5
          </Tx>
        </g>
      </Overlay>
      <Box x={120} y={720} w={540} h={240} at={c.snap + 20} next={c.oracle} color={C.bad} bg={C.badSoft} seed={0}>
        <T size={44}>A stranger sees</T>
        <div style={{display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14, alignItems: 'flex-start'}}>
          <Tag color={C.bad}>photo: visible</Tag>
          <Tag color={C.bad}>account: still public</Tag>
        </div>
      </Box>
      <Box x={700} y={720} w={540} h={240} at={c.oracle} next={c.wait} color={C.good} seed={1}>
        <M color={C.good}>FIX 1</M>
        <T size={44} style={{marginTop: 4}}>Timestamp oracle</T>
        <B style={{marginTop: 8}}>one linearizable ID source</B>
      </Box>
      <Box x={1280} y={720} w={520} h={240} at={c.wait} color={C.good} seed={2}>
        <M color={C.good}>FIX 2 · SPANNER</M>
        <T size={44} style={{marginTop: 4}}>Wait it out</T>
        <B style={{marginTop: 8}}>sit out the clock uncertainty</B>
      </Box>
    </S10>
  );
};
