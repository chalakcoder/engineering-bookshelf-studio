import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {B, Big, Box, M, S12, T, Tag, clamp, cues, pulse} from './kit';

const EV = [
  {v: 5000, t: 'salary'},
  {v: -350, t: 'Swiggy'},
  {v: -120, t: 'auto'},
  {v: 500, t: 'refund'},
  {v: -200, t: 'recharge'},
];
const BAL = EV.reduce<number[]>((acc, e) => [...acc, (acc[acc.length - 1] ?? 0) + e.v], []);

export const S07State: React.FC = () => {
  const c = cues(7);
  const f = useCurrentFrame();
  const rowAt = (i: number) => c.ledger + 20 + i * 22;
  const drawn = interpolate(f, [c.integral + 10, c.integral + 110], [0, EV.length], clamp);
  // step chart geometry (inside an SVG 500×250)
  const sx = (i: number) => 20 + i * 92;
  const sy = (v: number) => 230 - Math.max(0, (v - 4350) / 750) * 200;
  let d = `M ${sx(0)} ${sy(0)}`;
  for (let i = 0; i < EV.length; i++) {
    if (drawn <= i) break;
    const k = Math.min(1, drawn - i);
    d += ` L ${sx(i)} ${sy(BAL[i])} L ${sx(i) + 92 * k} ${sy(BAL[i])}`;
  }
  const lastI = Math.max(0, Math.min(EV.length - 1, Math.ceil(drawn) - 1));
  const sweep = ((f - c.source) / 60) % 1;
  const compacted = f >= c.compact + 60;
  return (
    <S12 n={7} kicker="Databases are streams too" title="State is the integral of events">
      <Box x={120} y={280} w={520} h={380} at={c.ledger} next={c.integral} color={C.blue} seed={0}>
        <T color={C.blue}>UPI passbook</T>
        {EV.map((e, i) => (
          <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 600, fontSize: 34, marginTop: 10, opacity: prog(f, rowAt(i)), transform: `scale(${1 + 0.08 * spot(f, rowAt(i), 0)})`, transformOrigin: 'left center'}}>
            <span style={{color: e.v > 0 ? C.good : C.bad}}>{e.v > 0 ? '+' : '−'}₹{Math.abs(e.v)}</span>
            <span style={{color: C.muted}}>{e.t}</span>
          </div>
        ))}
      </Box>
      <Box x={680} y={280} w={580} h={380} at={c.integral} next={c.two} color={C.amber} seed={1}>
        <T color={C.amber}>balance = ∫ events</T>
        <svg width={530} height={270} style={{marginTop: 10, overflow: 'visible'}}>
          <line x1={10} x2={520} y1={232} y2={232} stroke={C.line} strokeWidth={4} />
          <path d={d} fill="none" stroke={C.amber} strokeWidth={7} strokeLinejoin="round" />
          {drawn > 0 && <circle cx={sx(lastI) + 92 * Math.min(1, drawn - lastI)} cy={sy(BAL[lastI])} r={11 + 3 * pulse(f, 6)} fill={C.amber} />}
          {drawn > 0 && (
            <text x={Math.min(400, sx(lastI) + 20)} y={sy(BAL[lastI]) - 22} fontFamily={MONO} fontWeight={600} fontSize={32} fill={C.ink}>
              ₹{BAL[lastI]}
            </text>
          )}
        </svg>
      </Box>
      <Box x={1300} y={280} w={500} h={380} at={c.two} next={c.source} color={C.good} seed={2}>
        <T color={C.good}>Two views, one truth</T>
        <div style={{marginTop: 26, display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{textAlign: 'center'}}>
            <M>TABLE</M>
            <Big size={56}>₹4,830</Big>
          </div>
          <div style={{fontFamily: HEAD, fontSize: 60, fontWeight: 700, color: C.good, transform: `scale(${1 + 0.1 * pulse(f, 10)})`}}>⇄</div>
          <div style={{textAlign: 'center'}}>
            <M>LOG</M>
            <Big size={56}>5 ev.</Big>
          </div>
        </div>
        <B style={{marginTop: 26}}>table = cache of the log</B>
      </Box>
      <Box x={120} y={700} w={560} h={260} at={c.source} next={c.compact} color={C.blue} seed={3}>
        <T color={C.blue}>Log = source of truth</T>
        <B style={{marginTop: 10}}>bug? fix it, rebuild the views</B>
        <div style={{marginTop: 18, height: 30, borderRadius: 10, backgroundColor: C.line, overflow: 'hidden', opacity: prog(f, c.source + 30)}}>
          <div style={{width: `${sweep * 100}%`, height: '100%', backgroundColor: C.blue}} />
        </div>
      </Box>
      <Box x={720} y={700} w={640} h={260} at={c.compact} next={c.gdpr} color={C.amber} seed={4}>
        <T color={C.amber}>Log compaction</T>
        <M style={{marginTop: 6}}>latest value per key only</M>
        <div style={{display: 'flex', gap: 10, marginTop: 22}}>
          {[
            {k: 'u1:A', old: true},
            {k: 'u2:B', old: false},
            {k: 'u1:C', old: false},
          ].map((x) => (
            <Tag key={x.k} color={x.old && compacted ? C.muted : C.amber} size={32} style={{opacity: x.old && compacted ? 0.35 : 1, textDecoration: x.old && compacted ? 'line-through' : 'none'}}>
              {x.k}
            </Tag>
          ))}
          <span style={{opacity: prog(f, c.compact + 60)}}>
            <Tag color={C.good} size={32}>✓ smaller</Tag>
          </span>
        </div>
      </Box>
      <Box x={1400} y={700} w={400} h={260} at={c.gdpr} color={C.bad} bg={C.badSoft} seed={5}>
        <T color={C.bad}>GDPR: delete!</T>
        <B style={{marginTop: 10}}>immutable logs have limits</B>
        <div style={{marginTop: 14, opacity: prog(f, c.gdpr + 40)}}>
          <Tag color={C.ink} size={30}>🔑 crypto-shred</Tag>
        </div>
      </Box>
    </S12>
  );
};
