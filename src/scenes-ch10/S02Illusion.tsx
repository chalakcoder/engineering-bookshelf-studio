import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, drift, prog, spot} from '../common';
import {Box, M, Node, Overlay, S10, T, Tag, Tx, Wire, a, cues} from './kit';

const LANES = [
  {k: 'write', name: 'Writer', x: 520, w: 520, txt: 'write x = 1', col: C.blue},
  {k: 'read', name: 'Reader A', x: 840, w: 380, txt: 'read → 1', col: C.good},
  {k: 'after', name: 'Reader B', x: 1320, w: 380, txt: 'read → 1 ✓', col: C.good},
] as const;

export const S02Illusion: React.FC = () => {
  const c = cues(2);
  const f = useCurrentFrame();
  const reality = prog(f, 0, 20);
  const curtain = prog(f, c.lin, 24);
  const lagFix = f > c.lin ? 1 : 0;
  // replication packet towards the lagging follower
  const rp = (f % 90) / 90;
  const nowX = 380 + ((f % 300) / 300) * 1420;
  return (
    <S10 n={2} kicker="Linearizability" title="The illusion of one copy">
      {/* reality */}
      <div style={{position: 'absolute', left: 120, top: 290, width: 800, height: 350, boxSizing: 'border-box', border: `4px dashed ${C.muted}`, borderRadius: 28, opacity: reality * (1 - 0.45 * curtain)}}>
        <M style={{position: 'absolute', left: 28, top: 18}}>REALITY · MANY COPIES</M>
      </div>
      <Overlay>
        <g opacity={1 - 0.45 * curtain}>
          <line x1={330} y1={470} x2={500} y2={470} stroke={C.ink} strokeWidth={5} />
          <line x1={580} y1={470} x2={700} y2={470} stroke={C.amber} strokeWidth={5} strokeDasharray="10 10" />
          <circle cx={580 + 120 * rp} cy={470} r={9} fill={C.amber} />
          <Node x={260} y={470} at={0} label="x = 1" sub="leader" r={76} color={C.blue} seed={0} />
          <Node x={540} y={470} at={10} label="x = 1" sub="replica" r={76} color={C.blue} seed={1} />
          <Node x={770} y={470} at={20} hot={c.reps + 40} label="x = 0" sub="lag" r={76} color={C.amber} seed={2} />
        </g>
        <Wire x1={930} y1={465} x2={1040} y2={465} at={c.lin} color={C.blue} flow />
      </Overlay>
      <div style={{position: 'absolute', left: 150, top: 580, opacity: prog(f, c.ev, 16) * (1 - 0.4 * curtain), transform: `translateY(${drift(f, 3, 3)}px)`}}>
        <Tag color={C.amber}>eventual: the app copes with stale reads</Tag>
      </div>
      {/* what clients see */}
      <Box x={1060} y={290} w={740} h={350} at={c.lin} color={C.blue} bg={C.blueSoft} seed={4} style={{textAlign: 'center'}}>
        <M color={C.blue}>WHAT EVERY CLIENT SEES</M>
        <div style={{margin: '36px auto 0', width: 300, padding: '26px 0', borderRadius: 24, border: `5px solid ${C.blue}`, backgroundColor: '#fff', transform: `scale(${1 + 0.03 * Math.sin(f / 15)})`}}>
          <T size={64}>x = {lagFix ? 1 : 0}</T>
        </div>
        <M color={C.ink} style={{marginTop: 26}}>one copy · atomic ops</M>
      </Box>
      {/* timeline */}
      <Overlay>
        <g opacity={prog(f, c.write - 30, 20)}>
          <line x1={380} y1={980} x2={1800} y2={980} stroke={C.muted} strokeWidth={3} />
          <Tx x={380} y={1022} color={C.muted}>
            time →
          </Tx>
          <line x1={nowX} y1={690} x2={nowX} y2={975} stroke={a(C.blue, 0.25)} strokeWidth={4} />
          {LANES.map((l, i) => {
            const y = 700 + i * 92;
            const p = prog(f, c[l.k], 18);
            const s = spot(f, c[l.k], 0.2);
            return (
              <g key={l.k}>
                <Tx x={120} y={y + 50} color={C.muted}>
                  {l.name}
                </Tx>
                <line x1={380} y1={y + 70} x2={1800} y2={y + 70} stroke={C.line} strokeWidth={3} strokeDasharray="8 8" />
                <g opacity={p}>
                  <rect x={l.x} y={y + 6} width={l.w * p} height={64} rx={14} fill={i === 0 ? C.blueSoft : C.goodSoft} stroke={l.col} strokeWidth={4 + 4 * s} />
                  <Tx x={l.x + 24} y={y + 50} color={l.col} opacity={p}>
                    {l.txt}
                  </Tx>
                </g>
              </g>
            );
          })}
          {/* real-time edge: A finished, then B started */}
          <g opacity={prog(f, c.after, 18)}>
            <line x1={1220} y1={828} x2={1320} y2={898} stroke={C.bad} strokeWidth={5} strokeDasharray="8 8" />
            <Tx x={1235} y={720} color={C.bad}>
              B starts after A ends
            </Tx>
          </g>
        </g>
      </Overlay>
      <div style={{position: 'absolute', left: 120, top: 646, opacity: prog(f, c.recency, 16), transform: `scale(${1 + spot(f, c.recency, 0.15) * 0.1})`, transformOrigin: 'left'}}>
        <Tag color={C.ink} size={34}>recency guarantee</Tag>
      </div>
    </S10>
  );
};
