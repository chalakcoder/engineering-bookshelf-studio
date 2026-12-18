import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {Box, M, S11, T, a, cues, pulse} from './kit';

const MAP = [
  {k: 'dfs', l: 'filesystem', r: 'HDFS · S3', col: C.blue},
  {k: 'dos2', l: 'OS scheduler', r: 'K8s · YARN', col: C.amber},
  {k: 'dos3', l: 'pipes', r: 'shuffle · DAGs', col: C.good},
  {k: 'rename', l: 'rename', r: 'copy + delete ✗', col: C.bad},
] as const;

export const S06Storage: React.FC = () => {
  const c = {...cues(6)};
  const f = useCurrentFrame();
  const at: Record<string, number> = {dfs: c.dfs, dos2: 50, dos3: 80, rename: c.rename};
  const nodes = [0, 1, 2, 3];
  const rep: string[][] = [['A', 'B'], ['A', 'C'], ['B', 'C'], ['A', 'B', 'C']];
  const deadNode = f >= c.rep + 90 && f < c.ec ? 1 : -1;
  const ecLost = f >= c.ec + 90;
  const rebuilt = f >= c.ec + 150;
  return (
    <S11 n={6} kicker="A cluster is a distributed OS" title="Distributed storage">
      <Box x={120} y={290} w={760} h={330} at={0} color={C.ink} seed={0}>
        <M>ONE MACHINE → CLUSTER</M>
        <div style={{marginTop: 10}}>
          {MAP.map((m, i) => {
            const t = at[m.k];
            const s = spot(f, t, 0.15);
            const o = m.k === 'rename' ? prog(f, t) * (f > t + 40 ? 0.7 + 0.3 * pulse(f, 8) : 1) : 0.35 + 0.65 * prog(f, t);
            return (
              <div key={m.k} style={{display: 'flex', alignItems: 'center', height: 60, fontFamily: MONO, fontWeight: 600, fontSize: 32, opacity: o, transform: `scale(${1 + s * 0.04})`, transformOrigin: 'left center'}}>
                <span style={{width: 250, color: C.muted}}>{m.l}</span>
                <span style={{width: 60, color: C.ink}}>→</span>
                <span style={{color: m.col, backgroundColor: a(m.col, 0.1), borderRadius: 10, padding: '2px 12px'}}>{m.r}</span>
              </div>
            );
          })}
        </div>
      </Box>
      <Box x={920} y={290} w={880} h={330} at={10} hot={c.blocks} color={C.blue} seed={1}>
        <M color={C.blue}>900 MB FILE → 128 MB BLOCKS</M>
        <svg width={830} height={230} style={{marginTop: 6}}>
          <g opacity={0.5 * prog(f, c.blocks + 80)}>
            <rect x={4} y={20} width={790} height={70} rx={10} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="10 8" />
            <text x={400} y={66} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.blue}>data.parquet · 900 MB = 7 × 128 + 4</text>
          </g>
          {Array.from({length: 8}).map((_, i) => {
            const split = prog(f, c.blocks + 20, 40);
            const w = i === 7 ? 30 : 96;
            const x = i * 98 * (1 + split * 0.04) + 4;
            const land = prog(f, c.blocks + 70 + i * 8, 20);
            const node = i % 4;
            const tx = 30 + node * 205 + (i >= 4 ? 90 : 0) - x;
            return (
              <g key={i} transform={`translate(${tx * land} ${land * 105})`}>
                <rect x={x} y={20} width={w * (1 - land * 0.45)} height={70 * (1 - land * 0.45)} rx={8} fill={i === 7 ? C.amber : C.blue} opacity={0.85} />
                {i < 7 && land < 0.5 && (
                  <text x={x + w / 2} y={66} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">128</text>
                )}
              </g>
            );
          })}
          {nodes.map((n) => (
            <g key={n} opacity={prog(f, c.blocks + 60)}>
              <rect x={20 + n * 205} y={112} width={180} height={110} rx={14} fill="none" stroke={C.ink} strokeWidth={4} />
              <text x={110 + n * 205} y={210} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>node {n + 1}</text>
            </g>
          ))}
        </svg>
      </Box>
      <Box x={120} y={660} w={820} h={300} at={20} hot={c.rep} next={c.ec} color={C.good} seed={2}>
        <M color={C.good}>REPLICATION</M>
        <T style={{marginTop: 2}}>3 full copies</T>
        <div style={{display: 'flex', gap: 18, marginTop: 18, opacity: prog(f, c.rep + 10)}}>
          {nodes.map((n) => (
            <div key={n} style={{width: 175, height: 100, borderRadius: 14, border: `4px solid ${deadNode === n ? C.bad : C.ink}`, backgroundColor: deadNode === n ? C.badSoft : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, position: 'relative'}}>
              {rep[n].map((b, k) => (
                <div key={b} style={{width: 44, height: 44, borderRadius: 8, backgroundColor: [C.blue, C.amber, C.good][b.charCodeAt(0) - 65], color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: deadNode === n ? 0.3 : prog(f, c.rep + 20 + n * 10 + k * 8)}}>
                  {b}
                </div>
              ))}
              {deadNode === n && <div style={{position: 'absolute', fontFamily: HEAD, fontWeight: 700, fontSize: 60, color: C.bad}}>✗</div>}
            </div>
          ))}
        </div>
      </Box>
      <Box x={980} y={660} w={820} h={300} at={30} hot={c.ec} next={c.rename} color={C.amber} seed={3}>
        <M color={C.amber}>ERASURE CODING</M>
        <T style={{marginTop: 2}}>data + parity</T>
        <div style={{display: 'flex', gap: 14, marginTop: 18, opacity: prog(f, c.ec + 10)}}>
          {['d1', 'd2', 'd3', 'd4', 'p1', 'p2'].map((d, i) => {
            const lost = i === 2 && ecLost && !rebuilt;
            const isP = d[0] === 'p';
            const glow = i === 2 && rebuilt ? spot(f, c.ec + 150, 0.2) : 0;
            return (
              <div key={d} style={{width: 110, height: 100, borderRadius: 12, border: `4px ${lost ? 'dashed' : 'solid'} ${lost ? C.bad : isP ? C.amber : C.blue}`, backgroundColor: lost ? C.badSoft : isP ? C.amberSoft : C.blueSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 32, color: lost ? C.bad : C.ink, opacity: prog(f, c.ec + 15 + i * 8), transform: `scale(${1 + glow * 0.12})`}}>
                {lost ? '?' : d}
              </div>
            );
          })}
        </div>
      </Box>
    </S11>
  );
};
