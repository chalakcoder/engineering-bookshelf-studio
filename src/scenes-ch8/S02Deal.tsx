import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, prog} from '../common';
import {B, Box, M, Overlay, S8, T, Tag, Wire, cues, lit} from './kit';

const LINES = [
  {t: 'BEGIN', c: C.blue},
  {t: 'INSERT email', c: C.ink},
  {t: 'UPDATE unread_count', c: C.ink},
  {t: 'COMMIT ?', c: C.amber},
];

const WRITES = ['email', 'unread +1', 'balance'];

export const S02Deal: React.FC = () => {
  const c = cues(2);
  const f = useCurrentFrame();
  const struck = prog(f, c.newsql + 10, 20);
  return (
    <S8 n={2} kicker="The deal" title="Commit everything, or nothing">
      <Box x={120} y={320} w={600} at={c.group} next={c.commit} color={C.blue} seed={0}>
        <M color={C.blue}>ONE TRANSACTION</M>
        <div style={{marginTop: 14, backgroundColor: C.ink, borderRadius: 16, padding: '16px 22px'}}>
          {LINES.map((l, i) => {
            const at = c.begin + i * 28;
            const {s} = lit(f, at);
            return (
              <div key={l.t} style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, lineHeight: 1.6, color: l.c === C.ink ? '#E9ECF5' : l.c === C.blue ? '#8FA8FF' : '#FFB938', opacity: prog(f, at, 12), transform: `translateX(${s * 10}px)`}}>
                {l.t}
              </div>
            );
          })}
        </div>
      </Box>
      <Overlay>
        <Wire x1={730} y1={520} x2={990} y2={410} at={c.commit} color={C.good} flow />
        <Wire x1={730} y1={540} x2={990} y2={650} at={c.abort} color={C.bad} flow />
      </Overlay>
      <Box x={1010} y={310} w={790} h={200} at={c.commit} next={c.abort} color={C.good} seed={1}>
        <T color={C.good}>✓ Commit</T>
        <div style={{display: 'flex', gap: 14, marginTop: 18}}>
          {WRITES.map((w, i) => (
            <Tag key={w} color={C.good} style={{opacity: prog(f, c.commit + 20 + i * 6)}}>
              {w} ✓
            </Tag>
          ))}
        </div>
        <B color={C.muted} size={36} style={{marginTop: 10}}>
          every write lands together
        </B>
      </Box>
      <Box x={1010} y={550} w={790} h={200} at={c.abort} next={c.nosql} color={C.bad} seed={2}>
        <T color={C.bad}>↺ Abort / rollback</T>
        <div style={{display: 'flex', gap: 14, marginTop: 18}}>
          {WRITES.map((w, i) => (
            <Tag key={w} color={C.muted} bg="#EEECE4" style={{textDecoration: 'line-through', opacity: prog(f, c.abort + 20 + i * 6)}}>
              {w}
            </Tag>
          ))}
        </div>
        <B color={C.muted} size={36} style={{marginTop: 10}}>
          nothing lands, so retry is safe
        </B>
      </Box>
      <Box x={120} y={800} w={760} h={170} at={c.nosql} color={C.amber} bg={C.amberSoft} seed={3}>
        <M color={C.amber}>LATE 2000s · NOSQL WAVE</M>
        <div style={{position: 'relative', display: 'inline-block', marginTop: 10}}>
          <T size={44}>"Transactions don't scale"</T>
          <div style={{position: 'absolute', left: 0, top: 26, height: 6, width: `${struck * 100}%`, backgroundColor: C.bad, borderRadius: 3}} />
        </div>
      </Box>
      <Overlay>
        <Wire x1={900} y1={885} x2={1000} y2={885} at={c.newsql} color={C.ink} flow />
      </Overlay>
      <Box x={1020} y={800} w={780} h={170} at={c.newsql} color={C.good} bg={C.goodSoft} seed={4}>
        <M color={C.good}>NEWSQL · SHARDING + CONSENSUS</M>
        <T size={44} style={{marginTop: 10}}>
          Spanner · CockroachDB · TiDB
        </T>
      </Box>
    </S8>
  );
};
