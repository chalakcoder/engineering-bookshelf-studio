import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, prog, spot} from '../common';
import {Box, M, Overlay, S10, T, Tag, Tx, cues} from './kit';

type Ev = {lane: 0 | 1; x: number; l: string; at: number};

export const S07Clocks: React.FC = () => {
  const c = cues(7);
  const f = useCurrentFrame();
  const LY = [480, 640];
  const t = c.tick;
  const evs: Ev[] = [
    {lane: 0, x: 500, l: '(1,A)', at: t},
    {lane: 1, x: 600, l: '(1,B)', at: t + 12},
    {lane: 0, x: 760, l: '(2,A)', at: t + 24},
    {lane: 1, x: 880, l: '(2,B)', at: t + 36},
    {lane: 0, x: 1020, l: '(3,A)', at: t + 48},
    {lane: 1, x: 1340, l: '(4,B)', at: c.jump + 40},
  ];
  const sorted = ['(1,A)', '(1,B)', '(2,A)', '(2,B)', '(3,A)', '(4,B)'];
  const lanesP = prog(f, c.lamport, 18);
  const msgP = prog(f, c.jump, 30);
  const loop = ((f - c.jump) % 70) / 70;
  return (
    <S10 n={7} kicker="IDs and logical clocks" title="Ordering with logical clocks">
      <div style={{position: 'absolute', left: 120, top: 290, display: 'flex', alignItems: 'center', gap: 16, opacity: prog(f, c.ids, 16)}}>
        <M color={C.ink} size={34}>WANTED: IDs that are</M>
        {['unique', 'ordered', 'compact'].map((x, i) => (
          <span key={x} style={{opacity: prog(f, c.ids + 30 + i * 20), transform: `scale(${1 + spot(f, c.ids + 30 + i * 20, 0.1) * 0.1})`, display: 'inline-block'}}>
            <Tag color={[C.blue, C.amber, C.good][i]}>{x}</Tag>
          </span>
        ))}
      </div>
      <div style={{position: 'absolute', left: 1250, top: 286, opacity: lanesP, transform: `scale(${1 + spot(f, c.lamport, 0.1) * 0.08})`}}>
        <Tag color={C.ink} size={34}>Lamport = (counter, node)</Tag>
      </div>
      <Overlay>
        <g opacity={lanesP}>
          {['Aaliyah · A', 'Bryce · B'].map((n, i) => (
            <g key={n}>
              <text x={120} y={LY[i] + 14} fontFamily={HEAD} fontWeight={700} fontSize={40} fill={C.ink}>
                {n}
              </text>
              <line x1={420} y1={LY[i]} x2={1800} y2={LY[i]} stroke={C.muted} strokeWidth={4} />
            </g>
          ))}
        </g>
        {/* message carrying counter 3 */}
        {msgP > 0 && (
          <g>
            <line x1={1020} y1={LY[0]} x2={1020 + 320 * msgP} y2={LY[0] + 160 * msgP} stroke={C.blue} strokeWidth={5} strokeDasharray="10 8" />
            {f > c.jump + 30 && <circle cx={1020 + 320 * loop} cy={LY[0] + 160 * loop} r={11} fill={C.blue} stroke="#fff" strokeWidth={3} />}
            <Tx x={1210} y={LY[0] + 60} color={C.blue}>
              msg ts 3
            </Tx>
          </g>
        )}
        {evs.map((e, i) => {
          const p = prog(f, e.at, 14);
          const s = spot(f, e.at, 0.2);
          const y = LY[e.lane];
          const hot = i === 5;
          return (
            <g key={i} opacity={p}>
              <circle cx={e.x} cy={y} r={16 + 8 * s} fill={hot ? C.amber : e.lane ? C.good : C.blue} />
              <Tx x={e.x} y={e.lane ? y + 56 : y - 30} anchor="middle" color={hot ? C.amber : C.ink}>
                {e.l}
              </Tx>
            </g>
          );
        })}
        <g opacity={prog(f, c.jump + 50)}>
          <Tx x={1380} y={LY[1] - 30} color={C.amber}>
            B: 2 → max(2,3)+1 = 4
          </Tx>
        </g>
      </Overlay>
      {/* total order */}
      <div style={{position: 'absolute', left: 120, top: 730, display: 'flex', alignItems: 'center', gap: 14, opacity: prog(f, c.causal, 16)}}>
        <M color={C.good} size={32}>TOTAL ORDER:</M>
        {sorted.map((x, i) => {
          const at = c.causal + 15 + i * 12;
          const k = Math.floor((f - c.causal) / 25) % 6;
          return (
            <span key={x} style={{opacity: prog(f, at), display: 'inline-block', transform: `translateY(${k === i ? -6 : 0}px)`}}>
              <Tag color={k === i ? C.good : C.ink}>{x}</Tag>
            </span>
          );
        })}
        <span style={{opacity: prog(f, c.causal + 100)}}>
          <M color={C.muted}>· fits causality</M>
        </span>
      </div>
      <Box x={120} y={820} w={820} h={140} at={c.hlc} next={c.vector} color={C.blue} seed={1} style={{padding: '14px 24px'}}>
        <T size={44}>Hybrid logical clock</T>
        <M color={C.blue} style={{marginTop: 6}}>≈ wall-clock time, never goes back</M>
      </Box>
      <Box x={980} y={820} w={820} h={140} at={c.vector} color={C.good} seed={2} style={{padding: '14px 24px'}}>
        <T size={44}>Vector clock</T>
        <M color={C.good} style={{marginTop: 6}}>
          [A:3, B:1] → spots concurrent events
        </M>
      </Box>
    </S10>
  );
};
