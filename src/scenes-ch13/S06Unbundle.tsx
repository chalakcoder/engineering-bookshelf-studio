import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, prog} from '../common';
import {pulse, Box, LogStrip, M, Overlay, S13, SBox, T, Txt, Wire, cues} from './kit';

export const S06Unbundle: React.FC = () => {
  const c = cues(6);
  const f = useCurrentFrame();
  const steps = [
    {t: 'Snapshot the table', at: c.snap},
    {t: 'Build the index', at: c.snap + 45},
    {t: 'Catch up on changes', at: c.snap + 95},
    {t: 'Keep it updated', at: c.keep},
  ];
  const consumers = [
    {t: 'index', x: 1000, col: C.blue},
    {t: 'cache', x: 1275, col: C.good},
    {t: 'warehouse', x: 1550, col: C.amber},
  ];
  const slow = f >= c.loose;
  const readIdx = f >= c.same ? Math.floor(((f - c.same) / 25) % 5) : undefined;
  const lag = slow ? Math.min(240, Math.floor((f - c.loose) * 0.9)) : 0;
  return (
    <S13 n={6} kicker="Unbundling the database" title="Your dataflow is a database">
      <Box x={120} y={290} w={760} h={96} at={0} hot={c.index} color={C.ink} bg={C.ink} seed={0}>
        <M color="#fff" size={32} style={{marginTop: 8}}>
          CREATE INDEX ON products(price);
        </M>
      </Box>
      {steps.map((s, i) => (
        <Box key={s.t} x={120} y={410 + i * 105} w={760} h={92} at={s.at} hot={s.at} next={steps[i + 1]?.at ?? c.same} color={i === 3 ? C.good : C.blue} seed={i + 1} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px'}}>
          <div style={{width: 56, height: 56, borderRadius: 28, backgroundColor: i === 3 ? C.good : C.blue, color: '#fff', fontFamily: HEAD, fontWeight: 700, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
            {i === 3 ? '↻' : i + 1}
          </div>
          <T size={44}>{s.t}</T>
        </Box>
      ))}
      <Box x={120} y={845} w={760} h={145} at={c.same} hot={c.same} color={C.good} bg={C.goodSoft} seed={5}>
        <T color={C.good}>= exactly how CDC starts</T>
        <M color={C.ink} style={{marginTop: 8}}>(or how a new follower joins)</M>
      </Box>
      <Box x={960} y={290} w={840} h={540} at={c.same} hot={c.unbundle} color={C.ink} seed={6}>
        <T>{f >= c.unbundle ? 'One big database, unbundled' : 'Database → change log'}</T>
      </Box>
      <Overlay>
        {f >= c.same && (
          <g opacity={prog(f, c.same + 5)}>
            <SBox x={1000} y={400} w={180} h={100} label="DB" size={36} color={C.ink} />
            <Wire x1={1185} y1={450} x2={1218} y2={450} at={c.same + 10} color={C.ink} width={5} />
            <LogStrip x={1226} y={415} labels={['1', '2', '3', '4', '5']} times={[c.same + 15, c.same + 22, c.same + 29, c.same + 36, c.same + 43]} cell={74} read={readIdx} />
            <Txt x={1226} y={540} color={C.blue}>
              the log = the glue
            </Txt>
          </g>
        )}
        {consumers.map((k, i) => {
          const at = c.unbundle + 20 + i * 25;
          const isSlow = slow && i === 2;
          return (
            <g key={k.t} opacity={prog(f, at)}>
              <Wire x1={1415} y1={560} x2={k.x + 120} y2={638} at={at} color={isSlow ? C.amber : k.col} flow period={isSlow ? 160 : 40} />
              <SBox x={k.x} y={645} w={240} h={110} label={k.t} size={32} color={k.col} hot={isSlow ? c.loose : at} />
            </g>
          );
        })}
        {slow && (
          <g opacity={prog(f, c.loose + 10)}>
            <Txt x={1670} y={800} anchor="middle" color={C.amber} op={0.6 + 0.4 * pulse(f, 10)}>
              lag {lag}
            </Txt>
            <Txt x={1130} y={800} anchor="middle" color={C.good}>
              ✓ unaffected
            </Txt>
            <Txt x={1395} y={800} anchor="middle" color={C.good}>
              ✓
            </Txt>
          </g>
        )}
      </Overlay>
      <Box x={960} y={850} w={840} h={140} at={c.but} hot={c.but} color={C.bad} bg={C.badSoft} seed={7}>
        <T color={C.bad}>Every tool = new ops pain</T>
        <M color={C.ink} style={{marginTop: 6}}>add one only when you need it</M>
      </Box>
    </S13>
  );
};
