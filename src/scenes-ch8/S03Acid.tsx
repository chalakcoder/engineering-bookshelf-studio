import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, Seesaw, prog} from '../common';
import {B, Box, M, Overlay, S8, T, Tag, Wire, cues} from './kit';

const Mini: React.FC<{kind: string; at: number}> = ({kind, at}) => {
  const f = useCurrentFrame();
  const t = Math.max(0, f - at);
  if (kind === 'a') {
    const ph = (t % 100) / 100;
    return (
      <svg width={330} height={90}>
        {[0, 1, 2].map((i) => {
          const on = ph > 0.15 + i * 0.2 && ph < 0.75;
          const fail = i === 2 && ph > 0.55 && ph < 0.75;
          return <rect key={i} x={10 + i * 110} y={15} width={90} height={60} rx={12} fill={fail ? C.bad : on ? C.good : '#E9E6DC'} />;
        })}
      </svg>
    );
  }
  if (kind === 'c') return <Seesaw tilt={Math.sin(t / 22) * 6} size={150} />;
  if (kind === 'i') {
    const x1 = (t * 3) % 300;
    const x2 = (t * 2.2 + 120) % 300;
    return (
      <svg width={330} height={100}>
        <line x1={0} y1={50} x2={330} y2={50} stroke={C.muted} strokeWidth={4} strokeDasharray="10 8" />
        <rect x={x1} y={10} width={60} height={30} rx={8} fill={C.blue} />
        <rect x={x2} y={60} width={60} height={30} rx={8} fill={C.amber} />
      </svg>
    );
  }
  const g = 0.5 + 0.5 * Math.sin(t / 15);
  return (
    <svg width={330} height={100}>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <ellipse cx={80} cy={22 + i * 26} rx={60} ry={14} fill={C.blueSoft} stroke={C.blue} strokeWidth={4} />
        </g>
      ))}
      <text x={160} y={64} fontFamily={HEAD} fontWeight={700} fontSize={36} fill={C.good} opacity={0.5 + 0.5 * g}>
        ✓ saved
      </text>
    </svg>
  );
};

const TILES = [
  {k: 'a', n: 'd0', L: 'A', w: 'Atomicity', who: 'DATABASE', s: 'all or nothing: undo on a fault', col: C.blue},
  {k: 'c', n: 'd1', L: 'C', w: 'Consistency', who: 'YOUR APP', s: 'your invariants hold', col: C.amber},
  {k: 'i', n: 'd2', L: 'I', w: 'Isolation', who: 'DATABASE', s: "concurrent txns don't collide", col: C.good},
  {k: 'd', n: 'd3', L: 'D', w: 'Durability', who: 'DATABASE', s: 'committed means not forgotten', col: C.bad},
];

const LAYERS = ['fsync to disk', 'WAL + checksums', 'replicas', 'backups'];

export const S03Acid: React.FC = () => {
  const c = cues(3);
  const f = useCurrentFrame();
  const order = [c.a, c.c, c.i, c.d, c.layers];
  return (
    <S8 n={3} kicker="Four promises" title="ACID, decoded">
      {TILES.map((t, i) => (
        <Box key={t.k} x={120 + i * 425} y={290} w={400} h={460} at={c.acid + 15 + i * 12} hot={c[t.k]} next={order[i + 1]} color={t.col} seed={i}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 120, lineHeight: 1, color: t.col}}>{t.L}</div>
            <Tag color={t.who === 'YOUR APP' ? C.amber : C.muted} size={30}>
              {t.who}
            </Tag>
          </div>
          <T style={{marginTop: 8}}>{t.w}</T>
          <B color={C.muted} style={{marginTop: 8, height: 92}}>
            {t.s}
          </B>
          <div style={{marginTop: 8}}>
            <Mini kind={t.k} at={c[t.k]} />
          </div>
        </Box>
      ))}
      <div style={{position: 'absolute', left: 120, top: 790, opacity: prog(f, c.layers)}}>
        <M color={C.bad}>DURABILITY = LAYERS OF DEFENCE, NOT A GUARANTEE</M>
      </div>
      {LAYERS.map((l, i) => (
        <Box key={l} x={120 + i * 430} y={845} w={380} h={110} at={c.layers + 15 + i * 22} color={C.bad} bg={C.badSoft} seed={i + 4} dy={0} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 10}}>
          <T size={40} color={C.ink}>
            {l}
          </T>
        </Box>
      ))}
      <Overlay>
        {[0, 1, 2].map((i) => (
          <Wire key={i} x1={505 + i * 430} y1={900} x2={545 + i * 430} y2={900} at={c.layers + 30 + i * 22} color={C.bad} width={5} />
        ))}
      </Overlay>
    </S8>
  );
};
