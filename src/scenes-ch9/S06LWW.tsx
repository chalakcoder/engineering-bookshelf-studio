import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, drift, prog, spot} from '../common';
import {Box, M, Overlay, S9, T, Tag, Wire, cues, pulse} from './kit';

const LANES = [
  {n: 'Node 1', y: 360, col: C.blue},
  {n: 'Node 2', y: 540, col: C.ink},
  {n: 'Node 3', y: 720, col: C.amber},
];

export const S06LWW: React.FC = () => {
  const c = cues(6);
  const f = useCurrentFrame();
  const aP = prog(f, c.a, 16);
  const bP = prog(f, c.b, 16);
  const dropS = spot(f, c.drop, 0.3);
  const lanesP = prog(f, c.lww, 20);
  return (
    <S9 n={6} kicker="Hazard 2, continued" title="Last write wins, skewed clocks">
      {LANES.map((l, i) => (
        <React.Fragment key={l.n}>
          <div style={{position: 'absolute', left: 120, top: l.y - 34 + drift(f, i, 3), width: 230, opacity: lanesP, fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: l.col}}>{l.n}</div>
        </React.Fragment>
      ))}
      <Overlay>
        {LANES.map((l) => (
          <line key={l.n} x1={360} y1={l.y} x2={360 + 1420 * lanesP} y2={l.y} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
        ))}
        {/* real-time cursor keeps sweeping */}
        {lanesP > 0.9 && <line x1={360 + ((f % 240) / 240) * 1420} y1={320} x2={360 + ((f % 240) / 240) * 1420} y2={760} stroke={C.muted} strokeWidth={3} strokeDasharray="8 10" opacity={0.5} />}
        <Wire x1={580} y1={372} x2={890} y2={528} at={c.a + 40} color={C.blue} flow period={45} />
        <Wire x1={800} y1={708} x2={1090} y2={552} at={c.b + 60} color={C.amber} flow period={45} />
        <circle cx={580} cy={360} r={20 * aP} fill={C.blue} stroke="#fff" strokeWidth={4} />
        <circle cx={800} cy={720} r={20 * bP} fill={C.amber} stroke="#fff" strokeWidth={4} />
      </Overlay>
      <div style={{position: 'absolute', left: 440, top: 284, opacity: aP}}>
        <Tag color={C.blue} size={32}>
          A: x = 1 · ts 42.004
        </Tag>
      </div>
      <div style={{position: 'absolute', left: 440, top: 618, opacity: bP}}>
        <Tag color={C.amber} size={32}>
          B: x = 2 · ts 42.003
        </Tag>
      </div>
      <div style={{position: 'absolute', left: 1500, top: 284, opacity: prog(f, c.a + 20)}}>
        <M>real time →</M>
      </div>
      <div style={{position: 'absolute', left: 870, top: 744, opacity: prog(f, c.b + 120)}}>
        <Tag color={C.bad} size={32} style={{opacity: 0.6 + 0.4 * pulse(f, 8)}}>
          ⏱ node 3 clock is 3 ms behind
        </Tag>
      </div>

      <Box x={1130} y={430} w={650} h={220} at={c.drop} color={C.bad} seed={2} style={{transform: `scale(${1 + dropS * 0.04})`}}>
        <M>NODE 2 · LAST WRITE WINS</M>
        <div style={{display: 'flex', gap: 16, marginTop: 16, flexWrap: 'wrap'}}>
          <Tag color={C.good} size={36}>
            keeps x = 1
          </Tag>
          <Tag color={C.bad} size={36} style={{textDecoration: 'line-through'}}>
            x = 2
          </Tag>
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.bad, marginTop: 14}}>dropped, no error</div>
      </Box>

      <Box x={120} y={810} w={1680} h={150} at={c.logical} color={C.good} bg={C.goodSoft} seed={3} style={{display: 'flex', alignItems: 'center', gap: 26}}>
        <T color={C.good}>Logical clock</T>
        {['A: counter 1', 'B: counter 2', 'x = 2 wins ✓'].map((t, i) => (
          <React.Fragment key={t}>
            {i > 0 && <span style={{fontSize: 48, color: C.good, opacity: prog(f, c.logical + 20 + i * 30)}}>→</span>}
            <span style={{opacity: prog(f, c.logical + 20 + i * 30)}}>
              <Tag color={i === 2 ? C.good : C.ink} size={36}>
                {t}
              </Tag>
            </span>
          </React.Fragment>
        ))}
      </Box>
    </S9>
  );
};
