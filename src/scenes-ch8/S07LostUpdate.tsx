import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {Box, M, Overlay, S8, T, Tag, Wire, cues} from './kit';

const FIXES = [
  {k: 'atomicw', n: '1', t: 'Atomic write', code: 'SET v = v + 1', col: C.good},
  {k: 'lock', n: '2', t: 'Explicit lock', code: 'FOR UPDATE', col: C.blue},
  {k: 'detect', n: '3', t: 'Auto-detect', code: 'DB aborts loser', col: C.amber},
  {k: 'cas', n: '4', t: 'Compare & set', code: 'WHERE ver = 7', col: C.bad},
] as const;

const Lane: React.FC<{x: number; name: string; col: string; at: number}> = ({x, name, col, at}) => {
  const f = useCurrentFrame();
  return (
    <Box x={x} y={300} w={560} h={290} at={at} color={col} seed={x}>
      <T color={col}>{name}</T>
      <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 18}}>
        <div style={{opacity: prog(f, at + 10)}}>
          <Tag color={C.ink} size={34}>read → 42</Tag>
        </div>
        <div style={{opacity: prog(f, at + 50)}}>
          <Tag color={C.muted} size={34}>app: 42 + 1</Tag>
        </div>
        <div style={{opacity: prog(f, at + 90)}}>
          <Tag color={col} size={34}>write 43</Tag>
        </div>
      </div>
    </Box>
  );
};

export const S07LostUpdate: React.FC = () => {
  const c = cues(7);
  const f = useCurrentFrame();
  const done = f >= c.both + 130;
  const bump = spot(f, c.both + 130, 0.2);
  const order = [c.atomicw, c.lock, c.detect, c.cas, 99999];
  return (
    <S8 n={7} kicker="Race 1" title="Lost updates">
      <Lane x={120} name="Txn A" col={C.blue} at={c.both} />
      <Lane x={1240} name="Txn B" col={C.amber} at={c.both + 25} />
      <Box x={760} y={320} w={400} h={250} at={c.lost} color={done ? C.bad : C.ink} seed={2} style={{textAlign: 'center'}}>
        <M>COUNTER</M>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 110, lineHeight: 1.1, color: done ? C.bad : C.ink, transform: `scale(${1 + bump * 0.15})`}}>{done ? 43 : 42}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.bad, opacity: prog(f, c.both + 150)}}>expected 44 ✗</div>
      </Box>
      <Overlay>
        <Wire x1={690} y1={445} x2={750} y2={445} at={c.both + 90} color={C.blue} flow period={30} />
        <Wire x1={1230} y1={445} x2={1170} y2={445} at={c.both + 115} color={C.amber} flow period={30} />
      </Overlay>
      <div style={{position: 'absolute', left: 120, top: 630, opacity: prog(f, c.atomicw)}}>
        <M color={C.good}>FIXES, BEST FIRST</M>
      </div>
      {FIXES.map((x, i) => (
        <Box key={x.k} x={120 + i * 425} y={685} w={400} h={270} at={c[x.k]} next={order[i + 1]} color={x.col} seed={i + 3}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{width: 60, height: 60, borderRadius: 16, backgroundColor: x.col, color: '#fff', fontFamily: HEAD, fontWeight: 700, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{x.n}</div>
          </div>
          <T size={44} style={{marginTop: 12}}>
            {x.t}
          </T>
          <div style={{marginTop: 16, backgroundColor: C.ink, color: '#E9ECF5', borderRadius: 12, padding: '10px 16px', fontFamily: MONO, fontWeight: 600, fontSize: 30, whiteSpace: 'nowrap'}}>{x.code}</div>
        </Box>
      ))}
    </S8>
  );
};
