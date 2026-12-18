import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, M, S9, T, Tag, a, cues, pulse} from './kit';

const NODES = [
  {n: 'A', st: 'ok', col: C.good},
  {n: 'B', st: 'slow', col: C.amber},
  {n: 'C', st: 'ok', col: C.good},
  {n: 'D', st: 'down', col: C.bad},
  {n: 'E', st: '???', col: C.muted},
  {n: 'F', st: 'ok', col: C.good},
];

export const S02Partial: React.FC = () => {
  const c = cues(2);
  const f = useCurrentFrame();
  // the single computer flips between two clean states
  const works = Math.floor(f / 75) % 2 === 0;
  // a request into the cluster gives a different answer each time
  const tick = Math.floor((f - c.partial) / 50);
  const ok = f > c.partial && tick % 3 !== 1;
  const reqD = f > c.partial ? ((f - c.partial) % 50) / 50 : 0;
  const unk = f >= c.unknown;
  return (
    <S9 n={2} kicker="Foundation" title="Partial failure">
      {/* one computer */}
      <Box x={120} y={300} w={600} h={420} at={c.one} next={c.many} color={works ? C.good : C.bad} seed={0}>
        <T>One computer</T>
        <M style={{marginTop: 6}}>designed all-or-nothing</M>
        <div style={{display: 'flex', gap: 22, marginTop: 40}}>
          {[
            {t: 'works ✓', on: works, col: C.good},
            {t: 'crashed ✗', on: !works, col: C.bad},
          ].map((x) => (
            <div
              key={x.t}
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '28px 0',
                borderRadius: 18,
                border: `4px solid ${x.col}`,
                backgroundColor: x.on ? x.col : 'transparent',
                color: x.on ? '#fff' : x.col,
                fontFamily: HEAD,
                fontWeight: 700,
                fontSize: 44,
                opacity: x.on ? 1 : 0.45,
              }}
            >
              {x.t}
            </div>
          ))}
        </div>
        <M style={{marginTop: 34}} color={C.ink}>
          never half-broken
        </M>
      </Box>

      {/* cluster */}
      <div style={{position: 'absolute', left: 800, top: 300, opacity: prog(f, c.many)}}>
        <M color={C.blue}>A CLUSTER</M>
      </div>
      {NODES.map((nd, i) => {
        const x = 800 + (i % 3) * 340;
        const y = 350 + Math.floor(i / 3) * 190;
        const at = c.many + i * 14;
        const p = prog(f, at, 16);
        const s = spot(f, at, 0.15);
        const blink = nd.st === 'down' ? 0.5 + 0.5 * pulse(f, 6) : nd.st === '???' ? 0.6 + 0.4 * pulse(f, 14) : 1;
        return (
          <div
            key={nd.n}
            style={{
              position: 'absolute',
              left: x,
              top: y + drift(f, i, 4),
              width: 310,
              height: 160,
              boxSizing: 'border-box',
              borderRadius: 22,
              border: `4px solid ${nd.col}`,
              backgroundColor: nd.st === 'down' ? C.badSoft : C.card,
              opacity: p,
              transform: `scale(${1 + s * 0.05})`,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              padding: '0 26px',
            }}
          >
            <div style={{width: 80, height: 80, borderRadius: '50%', backgroundColor: a(nd.col, 0.18 + 0.4 * (1 - blink)), border: `4px solid ${nd.col}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: nd.col}}>
              {nd.n}
            </div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 38, color: nd.col, opacity: blink}}>{nd.st}</div>
          </div>
        );
      })}

      {/* nondeterministic request */}
      <Box x={800} y={740} w={1000} h={220} at={c.partial} hot={c.partial} next={c.scale} color={unk ? C.amber : C.blue} seed={4}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <Tag color={C.ink} size={34}>same op</Tag>
          <svg width={330} height={40}>
            <line x1={0} y1={20} x2={320} y2={20} stroke={C.line} strokeWidth={6} />
            <circle cx={10 + reqD * 300} cy={20} r={12} fill={C.blue} />
          </svg>
          {unk ? (
            <Tag color={C.amber} size={40} style={{opacity: 0.6 + 0.4 * pulse(f, 8)}}>
              succeeded ???
            </Tag>
          ) : (
            <Tag color={ok ? C.good : C.bad} size={40}>
              {ok ? '✓ ok' : '✗ fail'}
            </Tag>
          )}
        </div>
        <T size={44} style={{marginTop: 26}} color={unk ? C.amber : C.blue}>
          {unk ? 'You may not even know' : 'Nondeterministic'}
        </T>
      </Box>

      {/* scale */}
      <Box x={120} y={750} w={600} h={210} at={c.scale} color={C.bad} bg={C.badSoft} seed={5}>
        <M color={C.bad}>AT SCALE</M>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 10}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: C.ink}}>1 in 10⁶</div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.bad}}>= daily</div>
        </div>
      </Box>
    </S9>
  );
};
