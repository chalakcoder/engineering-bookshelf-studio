import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {Box, M, Overlay, S11, Tag, Wire, a, cues, pulse} from './kit';

const PC = [C.blue, C.amber, C.good];
const MAPS = [
  [['a', 'd'], ['b'], ['c', 'f']],
  [['a'], ['b', 'e'], ['f']],
  [['d'], ['b'], ['c', 'c']],
];
const REDS = [['a', 'a', 'd', 'd'], ['b', 'b', 'b', 'e'], ['c', 'c', 'c', 'f', 'f']];
const Y = [290, 490, 690];
const BH = 170;

const Key: React.FC<{k: string; col: string; glow: number; o?: number}> = ({k, col, glow, o = 1}) => (
  <span style={{display: 'inline-flex', width: 40, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 8, backgroundColor: glow > 0.3 ? C.ink : '#fff', color: glow > 0.3 ? '#fff' : col, fontFamily: MONO, fontWeight: 600, fontSize: 30, opacity: o, transform: `scale(${1 + glow * 0.2})`}}>{k}</span>
);

export const S09Shuffle: React.FC = () => {
  const c = cues(9);
  const f = useCurrentFrame();
  const bGlow = f >= c.meet && f < c.notrand ? 0.5 + 0.5 * pulse(f, 6) : 0;
  return (
    <S11 n={9} kicker="The heart of batch" title="The shuffle">
      {MAPS.map((parts, m) => (
        <Box key={m} x={120} y={Y[m]} w={440} h={BH} at={6 + m * 8} hot={c.mappers} next={c.fetch} color={C.ink} seed={m}>
          <M color={C.ink}>MAPPER {m + 1}</M>
          <div style={{display: 'flex', gap: 12, marginTop: 14}}>
            {parts.map((ks, r) => (
              <div key={r} style={{width: 120, height: 64, boxSizing: 'border-box', borderRadius: 12, backgroundColor: a(PC[r], 0.15), border: `4px solid ${PC[r]}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, opacity: prog(f, c.mappers + 30 + r * 20 + m * 10)}}>
                {ks.map((k, i) => (
                  <Key key={i} k={k} col={PC[r]} glow={k === 'b' ? bGlow : 0} />
                ))}
              </div>
            ))}
          </div>
        </Box>
      ))}
      {REDS.map((ks, r) => (
        <Box key={r} x={1360} y={Y[r]} w={440} h={BH} at={14 + r * 8} hot={c.fetch + r * 12} color={PC[r]} seed={r + 3}>
          <M color={PC[r]}>REDUCER {r + 1}</M>
          <div style={{display: 'flex', gap: 6, marginTop: 14, height: 64, alignItems: 'center', padding: '0 10px', borderRadius: 12, backgroundColor: a(PC[r], 0.12)}}>
            {ks.map((k, i) => (
              <Key key={i} k={k} col={PC[r]} glow={r === 1 && k === 'b' ? bGlow : 0} o={prog(f, c.mergek + 10 + i * 10)} />
            ))}
            <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: PC[r], marginLeft: 'auto', opacity: prog(f, c.mergek + 60)}}>sorted</span>
          </div>
        </Box>
      ))}
      <Overlay>
        {[0, 1, 2].map((m) =>
          [0, 1, 2].map((r) => (
            <Wire key={`${m}${r}`} x1={568} y1={Y[m] + 112} x2={1352} y2={Y[r] + 112} at={c.fetch + r * 12 + m * 5} color={PC[r]} width={4} flow period={55 + m * 6} opacity={0.75} />
          )),
        )}
      </Overlay>
      <div style={{position: 'absolute', left: 760, top: 285, width: 400, textAlign: 'center', opacity: prog(f, c.mappers + 10), transform: `scale(${1 + spot(f, c.mappers + 10, 0) * 0.08})`}}>
        <div style={{display: 'inline-block', fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#fff', backgroundColor: C.ink, borderRadius: 12, padding: '8px 18px'}}>hash(key) mod 3</div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 885, width: 1680, height: 80, boxSizing: 'border-box', borderRadius: 20, backgroundColor: f >= c.notrand ? C.ink : a(C.ink, 0.06), display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', opacity: 0.4 + 0.6 * prog(f, c.meet)}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: f >= c.notrand ? '#fff' : C.ink}}>
          {f >= c.notrand ? 'Not random: a distributed sort' : 'Equal keys meet at one reducer'}
        </div>
        <div style={{marginLeft: 'auto', display: 'flex', gap: 12, opacity: prog(f, c.notrand + 30)}}>
          <Tag color={C.amber} size={30}>GROUP BY</Tag>
          <Tag color={C.good} size={30}>JOIN</Tag>
        </div>
      </div>
    </S11>
  );
};
