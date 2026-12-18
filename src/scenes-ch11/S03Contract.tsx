import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {B, Box, M, Overlay, S11, T, Wire, cues} from './kit';

export const S03Contract: React.FC = () => {
  const c = cues(3);
  const f = useCurrentFrame();
  // output: rebuild cycle; during the "human" story it goes bad then good again
  const cyc = 120;
  const fill = f >= c.derived ? ((f - c.derived) % cyc) / (cyc * 0.75) : 0;
  const badPhase = f >= c.human && f < c.human + 140;
  const outCol = badPhase ? C.bad : f >= c.human + 140 ? C.good : C.blue;
  const ver = f < c.human ? 'v1' : badPhase ? 'v2 (bug)' : 'v1 rerun';
  const lockS = spot(f, c.immut, 0.2);
  return (
    <S11 n={3} kicker="The batch contract" title="Immutable in, derived out">
      <Box x={120} y={290} w={480} h={330} at={0} color={C.ink} seed={0} style={{transform: `scale(${1 + lockS * 0.03})`}}>
        <M>INPUT FILES</M>
        <T style={{marginTop: 4}}>read-only</T>
        <svg width={420} height={190} style={{marginTop: 6}}>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={20 + i * 95} y={30 + i * 8} width={110} height={140} rx={10} fill="#fff" stroke={C.ink} strokeWidth={4} />
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={36 + i * 95} y={56 + i * 8 + k * 24} width={70} height={10} rx={5} fill={C.line} />
              ))}
            </g>
          ))}
          <g transform="translate(360 95)">
            <rect x={-30} y={-10} width={60} height={50} rx={8} fill={C.ink} />
            <path d="M -18 -10 V -26 A 18 18 0 0 1 18 -26 V -10" fill="none" stroke={C.ink} strokeWidth={8} />
          </g>
        </svg>
      </Box>
      <Box x={720} y={340} w={340} h={230} at={c.immut + 20} color={C.amber} seed={1} style={{textAlign: 'center'}}>
        <T color={C.amber}>Batch job</T>
        <B color={C.muted} style={{marginTop: 10}}>no side effects</B>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, marginTop: 14, color: C.ink}}>code {ver.split(' ')[0]}</div>
      </Box>
      <Box x={1180} y={290} w={620} h={330} at={c.derived} hot={c.human} color={outCol} seed={2}>
        <M>OUTPUT · DERIVED</M>
        <T style={{marginTop: 4}} color={outCol}>
          rebuilt every run
        </T>
        <div style={{marginTop: 26, height: 70, borderRadius: 14, border: `4px solid ${outCol}`, overflow: 'hidden', position: 'relative'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.min(1, fill) * 100}%`, backgroundColor: outCol, opacity: 0.45}} />
          <div style={{position: 'absolute', left: 20, top: 12, fontFamily: MONO, fontWeight: 600, fontSize: 32}}>{ver}</div>
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, marginTop: 16, color: outCol, opacity: prog(f, c.human)}}>
          {badPhase ? '✗ bad rows — delete' : '✓ correct again'}
        </div>
      </Box>
      <Overlay>
        <Wire x1={605} y1={455} x2={712} y2={455} at={c.immut + 30} color={C.ink} flow period={40} />
        <Wire x1={1068} y1={455} x2={1172} y2={455} at={c.derived} color={outCol} flow period={40} />
      </Overlay>

      {[
        {k: c.human, t: 'Human fault tolerance', s: 'bad deploy? roll back, rerun', col: C.good, x: 120},
        {k: c.reuse, t: 'Reuse inputs', s: 'same files feed many jobs', col: C.blue, x: 690},
        {k: c.cost, t: 'The cost', s: '1 byte changed = full reprocess, hours late', col: C.bad, x: 1260},
      ].map((x, i, arr) => (
        <Box key={x.t} x={x.x} y={680} w={540} h={280} at={30 + i * 12} hot={x.k} next={arr[i + 1]?.k} color={x.col} seed={i + 3}>
          <T color={x.col}>{x.t}</T>
          <B style={{marginTop: 14, opacity: prog(f, x.k)}}>{x.s}</B>
          {i === 1 && (
            <svg width={480} height={110} style={{marginTop: 4, opacity: prog(f, x.k + 20)}}>
              <rect x={10} y={50} width={90} height={50} rx={10} fill={C.blueSoft} stroke={C.blue} strokeWidth={4} />
              {[0, 1, 2].map((j) => {
                const jx = 170 + j * 105;
                const p = prog(f, x.k + 30 + j * 15);
                const path = `M 55 50 Q ${(55 + jx + 40) / 2} ${-10 - j * 6} ${jx + 40} 52`;
                const d = ((f - x.k) / 45 + j / 3) % 1;
                const bx = (1 - d) * (1 - d) * 55 + 2 * (1 - d) * d * ((55 + jx + 40) / 2) + d * d * (jx + 40);
                const by = (1 - d) * (1 - d) * 50 + 2 * (1 - d) * d * (-10 - j * 6) + d * d * 52;
                return (
                  <g key={j} opacity={p}>
                    <path d={path} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="8 8" />
                    <rect x={jx} y={52} width={80} height={48} rx={10} fill="#fff" stroke={C.ink} strokeWidth={3} />
                    <text x={jx + 40} y={87} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.ink}>J{j + 1}</text>
                    {f > x.k + 40 && <circle cx={bx} cy={by} r={7} fill={C.blue} />}
                  </g>
                );
              })}
            </svg>
          )}
          {i === 0 && (
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.good, marginTop: 16, opacity: prog(f, x.k + 140)}}>v2 ✗ → v1 ✓</div>
          )}
          {i === 2 && (
            <div style={{marginTop: 16, height: 26, borderRadius: 13, backgroundColor: C.badSoft, overflow: 'hidden', opacity: prog(f, x.k + 20)}}>
              <div style={{height: '100%', width: `${(((f - x.k) / 150) % 1) * 100}%`, backgroundColor: C.bad, opacity: 0.6}} />
            </div>
          )}
        </Box>
      ))}
    </S11>
  );
};
