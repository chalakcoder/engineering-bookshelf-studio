import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, prog, spot} from '../common';
import {Head, Mono, S7, cues, glow, loop, rnd} from './kit';

const HOT = 3;

export const S04Skew: React.FC = () => {
  const c = cues(4);
  const frame = useCurrentFrame();
  const grow = prog(frame, c.fair, 30);
  const sk = prog(frame, c.skew, 40);
  const hotS = spot(frame, c.hot, 0.45);
  const keyP = prog(frame, c.key, 20);
  const BASE = 540;
  const MAX = 340;
  const bx = (i: number) => 70 + i * 100;
  const cards = [
    {k: 'fair', at: c.fair, t: 'Fair split', s: '10 nodes ≈ 10× capacity', col: C.good},
    {k: 'skew', at: c.skew, t: 'Skew', s: 'an unfair split of load', col: C.amber},
    {k: 'hot', at: c.hot, t: 'Hot shard', s: 'far more load than the rest', col: C.bad},
    {k: 'key', at: c.key, t: 'Hot key', s: 'one key, huge load', col: C.bad},
  ];
  return (
    <S7 n={4} kicker="The goal" title="Skew and hot spots">
      <Reveal at={c.goal} style={{position: 'absolute', left: 120, top: 300}}>
        <Card style={{width: 1110, height: 660, position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 30, top: 22}}>
            <Mono>LOAD PER NODE · 10 NODES</Mono>
          </div>
          <svg width={1110} height={660} style={{position: 'absolute', left: 0, top: 0}}>
            {Array.from({length: 10}).map((_, i) => {
              const fairL = 0.55 + rnd(i) * 0.08;
              const skewL = i === HOT ? 1 : 0.08 + rnd(i + 9) * 0.1;
              const lvl = (fairL * (1 - sk) + skewL * sk) * grow + Math.sin(frame / 10 + i * 1.7) * 0.012;
              const isHot = i === HOT && sk > 0.5;
              const col = isHot ? C.bad : sk > 0.5 ? '#B9C3DD' : C.good;
              const h = MAX * lvl;
              return (
                <g key={i}>
                  <rect x={bx(i)} y={BASE - MAX} width={64} height={MAX} rx={10} fill={C.bg} />
                  <rect x={bx(i)} y={BASE - h} width={64} height={h} rx={10} fill={col} />
                  <text x={bx(i) + 32} y={BASE + 44} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={600} fill={C.muted}>
                    N{i}
                  </text>
                </g>
              );
            })}
            {/* hot shard ring */}
            <rect x={bx(HOT) - 10} y={BASE - MAX - 10} width={84} height={MAX + 20} rx={16} fill="none" stroke={C.bad} strokeWidth={4 + hotS * 6} opacity={prog(frame, c.hot)} />
            <text x={bx(HOT) + 32} y={BASE + 92} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={36} fill={C.bad} opacity={prog(frame, c.hot)}>
              HOT
            </text>
            <text x={760} y={BASE + 92} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted} opacity={prog(frame, c.hot + 40)}>
              the other nodes sit idle
            </text>
            {/* hot key traffic */}
            <g opacity={keyP}>
              <rect x={bx(HOT) + 32 + 80} y={70} width={330} height={60} rx={30} fill={C.badSoft} stroke={C.bad} strokeWidth={4} />
              <text x={bx(HOT) + 32 + 245} y={111} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad}>
                user:celebrity
              </text>
              {Array.from({length: 6}).map((_, k) => {
                const t = loop(frame, 30, k / 6);
                const x = bx(HOT) + 32 + 140 * (1 - t);
                const y = 130 + (BASE - MAX - 140) * t + 40;
                return <circle key={k} cx={x} cy={y} r={10} fill={C.bad} opacity={t < 0.85 ? 1 : (1 - t) * 6} />;
              })}
            </g>
          </svg>
        </Card>
      </Reveal>
      <div style={{position: 'absolute', left: 1290, top: 300, display: 'flex', flexDirection: 'column', gap: 20}}>
        {cards.map((r, i) => {
          const p = prog(frame, r.at);
          const next = cards[i + 1]?.at;
          return (
            <div key={r.k} style={{opacity: p * (next !== undefined && frame > next ? 0.5 : 1), transform: `translateX(${(1 - p) * 40}px)`}}>
              <Card style={{width: 510, height: 150, boxSizing: 'border-box', padding: '18px 26px', borderLeft: `10px solid ${r.col}`, ...glow(spot(frame, r.at), r.col)}}>
                <Head size={44} color={r.col}>
                  {r.t}
                </Head>
                <div style={{fontSize: 34, marginTop: 4}}>{r.s}</div>
              </Card>
            </div>
          );
        })}
      </div>
    </S7>
  );
};
