import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {pulse, B, Box, Chip, LogStrip, M, Overlay, S13, T, Txt, Wire, along, cues} from './kit';

export const S10Tatkal: React.FC = () => {
  const c = cues(10);
  const f = useCurrentFrame();
  const r = along(f, c.shard, c.shard + 30, 440, 370, 785, 563);
  const p = along(f, c.shard + 18, c.shard + 52, 440, 530, 883, 563);
  const readIdx = f >= c.second ? 1 : f >= c.first ? 0 : undefined;
  const rowY = (i: number) => 350 + i * 90;
  const multiK = (k: number) => ((f - c.multi) / 70 + k) % 1;
  return (
    <S13 n={10} kicker="Constraints through a log" title="Tatkal: who gets the last seat?">
      {[
        {n: 'Rahul', y: 300, col: C.blue},
        {n: 'Priya', y: 460, col: C.amber},
      ].map((u, i) => (
        <Box key={u.n} x={120} y={u.y} w={320} h={140} at={i * 10} hot={0} color={i === 0 && f >= c.first ? C.good : i === 1 && f >= c.second ? C.bad : u.col} seed={i}>
          <T color={u.col}>{u.n}</T>
          <M style={{marginTop: 6}}>book S4-72</M>
        </Box>
      ))}
      <Box x={120} y={620} w={320} h={110} at={c.nolock} hot={c.nolock} color={C.amber} bg={C.amberSoft} seed={2} style={{textAlign: 'center'}}>
        <T color={C.amber}>No locks?</T>
      </Box>
      <Overlay>
        {f >= c.shard && (
          <g opacity={prog(f, c.shard)}>
            <Txt x={560} y={325} color={C.blue}>
              hash(seat) → shard
            </Txt>
            {[0, 1, 2, 3].map((i) => {
              const mine = i === 2;
              return (
                <g key={i} opacity={mine ? 1 : 0.45}>
                  <Txt x={560} y={rowY(i) + 46} color={mine ? C.ink : C.muted}>
                    shard {i + 1}
                  </Txt>
                  {!mine && (
                    <LogStrip x={740} y={rowY(i)} labels={['·', '·']} times={[c.shard, c.shard]} cell={90} color={C.muted} h={66} />
                  )}
                  {mine && <rect x={732} y={rowY(i) - 8} width={300} height={82} rx={14} fill="none" stroke={C.blue} strokeWidth={4} opacity={0.4 + 0.6 * pulse(f, 12)} />}
                </g>
              );
            })}
            <LogStrip x={740} y={rowY(2)} labels={['R', 'P']} times={[c.shard + 30, c.shard + 52]} cell={90} h={66} colors={[C.blue, C.amber]} read={readIdx} />
          </g>
        )}
        {r.k > 0 && r.k < 1 && <Chip x={r.x} y={r.y} label="R" color={C.blue} r={24} />}
        {p.k > 0 && p.k < 1 && <Chip x={p.x} y={p.y} label="P" color={C.amber} r={24} />}
        <Wire x1={1040} y1={563} x2={1172} y2={563} at={c.single} color={C.ink} flow period={45} />
      </Overlay>
      <Box x={1180} y={300} w={620} h={420} at={c.single} hot={c.single} color={C.ink} seed={3}>
        <T>Shard-3 processor</T>
        <M style={{marginTop: 6}}>one thread · strictly in order</M>
        <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 16}}>
          {[
            {at: c.first, who: 'R', txt: 'Rahul: confirmed', ok: true},
            {at: c.second, who: 'P', txt: 'Priya: seat taken', ok: false},
          ].map((x) => {
            const s = spot(f, x.at, 0.15);
            return (
              <div
                key={x.who}
                style={{
                  opacity: prog(f, x.at),
                  transform: `scale(${1 + s * 0.04})`,
                  transformOrigin: 'left center',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  padding: '12px 20px',
                  borderRadius: 16,
                  backgroundColor: x.ok ? C.goodSoft : C.badSoft,
                  border: `4px solid ${x.ok ? C.good : C.bad}`,
                }}
              >
                <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: x.ok ? C.good : C.bad}}>{x.ok ? '✓' : '✗'}</div>
                <B>{x.txt}</B>
              </div>
            );
          })}
        </div>
      </Box>
      <Box x={120} y={760} w={1680} h={230} at={c.multi} hot={c.multi} color={C.blue} bg={C.blueSoft} seed={4}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 24}}>
          <T color={C.blue}>Payment across shards</T>
          <M color={C.ink}>request ID · no two-phase commit</M>
        </div>
        <svg width={1620} height={130} style={{marginTop: 6, overflow: "visible", opacity: prog(f, c.multi + 10)}}>
          {[
            {x: 20, l: 'req 9b1'},
            {x: 420, l: 'source'},
            {x: 900, l: 'destination'},
            {x: 1300, l: 'fees'},
          ].map((n, i) => (
            <g key={n.l}>
              <rect x={n.x} y={50} width={260} height={64} rx={16} fill="#fff" stroke={i === 0 ? C.ink : C.blue} strokeWidth={4} />
              <text x={n.x + 130} y={93} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={32} fill={C.ink}>
                {n.l}
              </text>
            </g>
          ))}
          <line x1={285} y1={82} x2={415} y2={82} stroke={C.ink} strokeWidth={4} />
          <line x1={685} y1={82} x2={895} y2={82} stroke={C.blue} strokeWidth={4} />
          <path d="M 685 82 C 900 -20, 1150 -20, 1295 82" fill="none" stroke={C.blue} strokeWidth={4} />
          {f > c.multi + 10 &&
            [0, 0.5].map((k) => {
              const d = multiK(k);
              const bx = (1 - d) ** 3 * 685 + 3 * (1 - d) ** 2 * d * 900 + 3 * (1 - d) * d ** 2 * 1150 + d ** 3 * 1295;
              const by = (1 - d) ** 3 * 82 + 3 * (1 - d) ** 2 * d * -20 + 3 * (1 - d) * d ** 2 * -20 + d ** 3 * 82;
              return (
                <g key={k}>
                  <circle cx={285 + 130 * d} cy={82} r={9} fill={C.ink} />
                  <circle cx={685 + 210 * d} cy={82} r={9} fill={C.blue} />
                  <circle cx={bx} cy={by} r={9} fill={C.blue} />
                </g>
              );
            })}
        </svg>
      </Box>
    </S13>
  );
};
