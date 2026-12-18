import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {Box, M, Overlay, S8, T, Tag, cues, pulse} from './kit';

const L0 = 380;
const L1 = 1320;
const X = (t: number) => L0 + (L1 - L0) * t;

export const S10SSI: React.FC = () => {
  const c = cues(10);
  const f = useCurrentFrame();
  const grow = interpolate(f, [c.opt, c.commit], [0, 0.85], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const g42 = Math.min(grow, 0.55);
  const aborted = f >= c.abort;
  const gateS = spot(f, c.commit, 0.3);
  const lanes = [
    {n: 'Txn 42', who: 'Alice off call', y: 520, len: g42, col: C.blue},
    {n: 'Txn 43', who: 'Bob off call', y: 690, len: grow, col: aborted ? C.bad : C.amber},
  ];
  const needle = f > c.cont ? Math.sin((f - c.cont) / 30) : -1;
  return (
    <S8 n={10} kicker="Serializable, way 3" title="Serializable snapshot isolation">
      <Box x={120} y={290} w={1680} h={110} at={c.ssi} next={c.opt} color={C.good} seed={0} style={{display: 'flex', alignItems: 'center', gap: 30, padding: '10px 28px'}}>
        <T color={C.good}>SSI</T>
        <M size={32}>PostgreSQL serializable · CockroachDB · FoundationDB</M>
      </Box>
      <div style={{position: 'absolute', left: 120, top: 430, opacity: prog(f, c.opt)}}>
        <M color={C.blue}>OPTIMISTIC · NOBODY BLOCKS, EVERYONE RUNS ON A SNAPSHOT</M>
      </div>
      {lanes.map((l, i) => (
        <div key={l.n} style={{position: 'absolute', left: 120, top: l.y, opacity: prog(f, c.opt + i * 10)}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: l.col}}>{l.n}</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 4}}>{l.who}</div>
        </div>
      ))}
      <Overlay>
        {lanes.map((l, i) => (
          <g key={i} opacity={prog(f, c.opt + i * 10)}>
            <line x1={L0} y1={l.y + 45} x2={L1} y2={l.y + 45} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
            <line x1={L0} y1={l.y + 45} x2={X(l.len)} y2={l.y + 45} stroke={l.col} strokeWidth={20} strokeLinecap="round" />
          </g>
        ))}
        <g opacity={prog(f, c.commit - 40)}>
          <rect x={X(0.55) - 6} y={505} width={12} height={90} fill={C.good} />
          <text x={X(0.55)} y={495} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good}>commit ✓</text>
        </g>
        <g opacity={prog(f, c.commit)}>
          <rect x={X(0.88)} y={490 - gateS * 6} width={130} height={300 + gateS * 12} rx={16} fill={C.goodSoft} stroke={C.good} strokeWidth={5} />
          <text x={X(0.88) + 65} y={650} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good}>check</text>
          <text x={X(0.88) + 65} y={690} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good}>at</text>
          <text x={X(0.88) + 65} y={730} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good}>commit</text>
        </g>
      </Overlay>
      <div style={{position: 'absolute', left: 380, top: 790, display: 'flex', gap: 16, alignItems: 'center'}}>
        <div style={{opacity: prog(f, c.stale)}}>
          <Tag color={C.amber} size={32}>43's read is stale: 42 changed it</Tag>
        </div>
        <div style={{opacity: prog(f, c.abort), transform: `scale(${1 + spot(f, c.abort, 0.1) * 0.15})`}}>
          <Tag color={C.bad} size={32}>abort ↺ retry</Tag>
        </div>
      </div>
      <Box x={1440} y={430} w={360} h={530} at={c.cont} color={C.ink} seed={1} style={{padding: '18px 20px'}}>
        <M>CONTENTION</M>
        <svg width={240} height={200} viewBox="0 0 240 200" style={{marginTop: 10, marginLeft: 30}}>
          <path d="M 20 160 A 100 100 0 0 1 220 160" fill="none" stroke={C.line} strokeWidth={18} />
          <path d="M 20 160 A 100 100 0 0 1 120 60" fill="none" stroke={C.good} strokeWidth={18} />
          <path d="M 120 60 A 100 100 0 0 1 220 160" fill="none" stroke={C.bad} strokeWidth={18} />
          <line x1={120} y1={160} x2={120 + 85 * Math.sin(needle * 1.3)} y2={160 - 85 * Math.cos(needle * 1.3)} stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
          <circle cx={120} cy={160} r={12} fill={C.ink} />
        </svg>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, opacity: needle < 0 ? 1 : 0.35}}>low → fast</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, marginTop: 10, opacity: needle >= 0 ? 0.6 + 0.4 * pulse(f, 6) : 0.35}}>high → aborts</div>
      </Box>
    </S8>
  );
};
