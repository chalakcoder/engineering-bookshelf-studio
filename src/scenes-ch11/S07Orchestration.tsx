import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog} from '../common';
import {Box, M, Packet, S11, SBox, Tag, a, cues, pulse} from './kit';

const DAG = [
  {id: 'eo', l: 'extract orders', x: 20, y: 10},
  {id: 'eu', l: 'extract users', x: 20, y: 140},
  {id: 'cl', l: 'clean', x: 380, y: 10},
  {id: 'dd', l: 'dedupe', x: 380, y: 140},
  {id: 'jn', l: 'join', x: 700, y: 75},
  {id: 'bi', l: 'BI mart', x: 1010, y: 10},
  {id: 'ml', l: 'ML features', x: 1010, y: 140},
];
const EDGES: [string, string][] = [['eo', 'cl'], ['eu', 'dd'], ['cl', 'jn'], ['dd', 'jn'], ['jn', 'bi'], ['jn', 'ml']];
const NW = 290;
const NH = 80;

const STRATS = [
  {t: 'fair share', a: 80, b: 80, note: 'both slow'},
  {t: 'first come', a: 100, b: 0, note: '60 cores idle'},
  {t: 'preemption', a: 60, b: 100, note: 'A’s work wasted'},
];

export const S07Orchestration: React.FC = () => {
  const c = cues(7);
  const f = useCurrentFrame();
  const si = f < c.dilemma ? 0 : Math.floor((f - c.dilemma - 40) / 75 + 1) % 3;
  const st = f < c.dilemma + 40 ? {t: 'A wants 100 · B wants 100', a: 0, b: 0, note: ''} : STRATS[si];
  const byId = Object.fromEntries(DAG.map((d) => [d.id, d]));
  const ddState = f < c.fault ? 'ok' : f < c.retry + 40 ? 'dead' : f < c.retry + 110 ? 'retry' : 'ok';
  return (
    <S11 n={7} kicker="Who runs what, where" title="Scheduling and workflows">
      <Box x={120} y={290} w={760} h={330} at={0} next={c.dilemma} color={C.blue} seed={0}>
        <M color={C.blue}>ORCHESTRATOR · K8S · YARN</M>
        <svg width={710} height={250} style={{marginTop: 4}}>
          <SBox x={235} y={10} w={240} h={70} label="scheduler" color={C.blue} fill={C.blueSoft} hot={10} />
          {[0, 1, 2].map((n) => {
            const x = 20 + n * 235;
            return (
              <g key={n} opacity={prog(f, 20 + n * 10)}>
                <line x1={355} y1={82} x2={x + 100} y2={140} stroke={C.line} strokeWidth={4} />
                <Packet pts={[[355, 82], [x + 100, 140]]} start={40 + n * 12} period={45} color={C.blue} r={8} />
                <rect x={x} y={140} width={200} height={100} rx={14} fill="#fff" stroke={C.ink} strokeWidth={4} />
                {[0, 1, 2].map((k) => {
                  const on = ((Math.floor(f / 40) + n + k) % 4) !== 0;
                  return <rect key={k} x={x + 18 + k * 60} y={160} width={46} height={46} rx={8} fill={k % 2 ? C.amber : C.blue} opacity={on ? 0.85 : 0.15} />;
                })}
                <text x={x + 100} y={232} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted} opacity={0}>.</text>
              </g>
            );
          })}
        </svg>
      </Box>
      <Box x={920} y={290} w={880} h={330} at={12} hot={c.dilemma} next={c.dag} color={C.amber} seed={1}>
        <M color={C.amber}>160 CORES · TWO JOBS</M>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, marginTop: 4, height: 54}}>{f < c.dilemma ? 'Who gets the cores?' : st.t}</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(32, 22px)', gap: 4, marginTop: 14}}>
          {Array.from({length: 160}).map((_, i) => {
            const col = i < st.a ? C.blue : i >= 160 - st.b && st.b > 0 ? C.amber : C.line;
            return <div key={i} style={{width: 22, height: 22, borderRadius: 4, backgroundColor: col}} />;
          })}
        </div>
        <div style={{display: 'flex', gap: 14, marginTop: 14, alignItems: 'center', opacity: prog(f, c.dilemma + 40)}}>
          <Tag color={C.blue} size={30}>A</Tag>
          <Tag color={C.amber} size={30}>B</Tag>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad}}>{st.note}</div>
        </div>
      </Box>
      <Box x={120} y={660} w={1680} h={300} at={24} hot={c.dag} color={C.good} seed={2}>
        <M color={C.good}>WORKFLOW = DAG OF JOBS · AIRFLOW</M>
        <svg width={1620} height={230} style={{position: 'absolute', left: 24, top: 62}}>
          {EDGES.map(([s, t], i) => {
            const A = byId[s];
            const B = byId[t];
            const p = prog(f, c.dag + 10 + i * 8);
            const pts: [number, number][] = [[A.x + NW, A.y + NH / 2], [B.x, B.y + NH / 2]];
            const blocked = ddState !== 'ok' && (s === 'dd' || (s === 'jn' && f < c.retry + 110));
            return (
              <g key={i} opacity={p}>
                <line x1={pts[0][0]} y1={pts[0][1]} x2={pts[1][0]} y2={pts[1][1]} stroke={blocked ? a(C.bad, 0.4) : C.ink} strokeWidth={4} strokeDasharray={blocked ? '10 10' : undefined} />
                {!blocked && f > c.dag + 40 && <Packet pts={pts} start={c.dag + 40} period={55} offset={i * 0.17} color={C.good} r={9} />}
              </g>
            );
          })}
          {DAG.map((d, i) => {
            const isDD = d.id === 'dd';
            const col = isDD && ddState === 'dead' ? C.bad : isDD && ddState === 'retry' ? C.amber : C.ink;
            const fill = isDD && ddState === 'dead' ? C.badSoft : isDD && ddState === 'retry' ? C.amberSoft : '#fff';
            const lab = isDD && ddState === 'dead' ? 'dedupe ✗' : isDD && ddState === 'retry' ? 'retry → node 7' : d.l;
            return (
              <g key={d.id} opacity={0.35 + 0.65 * prog(f, c.dag + i * 8)}>
                <SBox x={d.x} y={d.y} w={NW} h={NH} label={lab} color={col} fill={fill} hot={isDD ? (ddState === 'dead' ? c.fault : ddState === 'retry' ? c.retry + 40 : undefined) : undefined} />
              </g>
            );
          })}
        </svg>
        <div style={{position: 'absolute', right: 28, top: 80, width: 320, textAlign: 'right', opacity: prog(f, c.retry + 60)}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>partial output → trash</div>
          <div style={{marginTop: 14, opacity: 0.7 + 0.3 * pulse(f, 9)}}>
            <Tag color={C.good} size={32}>spot VMs ✓</Tag>
          </div>
        </div>
      </Box>
    </S11>
  );
};
