import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, prog} from '../common';
import {pulse, B, Box, M, Overlay, S13, T, Tag, Wire, cues} from './kit';

export const S02Tools: React.FC = () => {
  const c = cues(2);
  const f = useCurrentFrame();
  const tools = [
    {t: 'Search index', s: 'keyword queries', x: 120, y: 300, col: C.blue, w: [565, 430]},
    {t: 'Cache', s: 'fast reads', x: 1360, y: 300, col: C.amber, w: [1355, 430]},
    {t: 'Warehouse', s: 'analytics', x: 120, y: 740, col: C.good, w: [565, 850]},
    {t: 'Recommendations', s: 'ML ranking', x: 1360, y: 740, col: C.bad, w: [1355, 850]},
  ];
  const rec = f >= c.record;
  return (
    <S13 n={2} kicker="Data integration" title="Many tools, many copies">
      <Overlay>
        {tools.map((x, i) => (
          <Wire
            key={x.t}
            x1={x.w[0] < 960 ? 735 : 1185}
            y1={x.w[1] < 600 ? 520 : 680}
            x2={x.w[0]}
            y2={x.w[1]}
            at={c.tools + i * 30}
            color={f >= c.copies ? x.col : C.line}
            flow={f >= c.copies}
            period={55 + i * 6}
          />
        ))}
      </Overlay>
      <Box x={740} y={470} w={440} h={260} at={0} color={rec ? C.ink : C.muted} seed={0} style={{textAlign: 'center'}}>
        <T size={52}>Database</T>
        {!rec ? (
          <B color={C.bad} style={{marginTop: 18, opacity: prog(f, 20)}}>
            can&apos;t do everything
          </B>
        ) : (
          <div style={{marginTop: 22, opacity: prog(f, c.record)}}>
            <Tag color={C.ink}>SYSTEM OF RECORD</Tag>
          </div>
        )}
        <M style={{marginTop: 14, opacity: prog(f, c.copies)}}>#42 · ₹17,000</M>
      </Box>
      <div
        style={{
          position: 'absolute',
          left: 620,
          width: 680,
          top: 330,
          textAlign: 'center',
          fontFamily: HEAD,
          fontWeight: 700,
          fontSize: 50,
          color: C.ink,
          opacity: prog(f, c.copies),
        }}
      >
        1 product → <span style={{color: C.blue}}>5 copies</span>
      </div>
      {tools.map((x, i) => {
        const stale = i === 1 && f >= c.hard && f < c.record + 60;
        const col = stale ? C.bad : x.col;
        return (
          <Box key={x.t} x={x.x} y={x.y} w={440} h={240} at={c.tools + i * 30} hot={i === 1 ? c.hard : c.copies + i * 12} color={col} seed={i + 1}>
            <T color={col}>{x.t}</T>
            <M style={{marginTop: 6}}>{x.s}</M>
            <div style={{marginTop: 14, display: 'flex', gap: 12, alignItems: 'center', opacity: prog(f, c.copies + i * 12)}}>
              <Tag color={col} bg={stale ? C.badSoft : undefined}>
                #42 · {stale ? '₹20,000 ✗' : '₹17,000'}
              </Tag>
            </div>
            <M color={C.good} style={{marginTop: 12, opacity: prog(f, c.record + 20 + i * 10)}}>
              ↻ derived copy
            </M>
          </Box>
        );
      })}
      <Box x={620} y={790} w={680} h={170} at={c.hard} next={c.record} color={C.amber} bg={C.amberSoft} seed={6} style={{textAlign: 'center'}}>
        <T color={C.amber} style={{opacity: 0.75 + 0.25 * pulse(f)}}>The hard part</T>
        <B style={{marginTop: 10}}>keep every copy right</B>
      </Box>
    </S13>
  );
};
