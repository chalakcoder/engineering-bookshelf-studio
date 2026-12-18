import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, prog, spot} from '../common';
import {B, Box, M, Node, Overlay, S10, T, Tag, cues} from './kit';

const NX = [300, 630, 960, 1290, 1620];
const NY = 480;

export const S10Raft: React.FC = () => {
  const c = cues(10);
  const f = useCurrentFrame();
  const elected = f > c.elect + 40;
  const v1 = f > c.elect + 60; // vote 1 ring on N1..N3
  const v2 = f > c.append + 40; // vote 2 ring on N1, N3, N4
  const IN1 = [0, 1, 2];
  const IN2 = [0, 2, 3];
  const hb = ((f % 45) / 45);
  const state = (i: number) => {
    if (!elected) return i === 4 ? (f > c.elect ? 'silent' : 'leader') : 'e7';
    if (i === 4) return 'down';
    return i === 0 ? 'leader' : 'e8';
  };
  return (
    <S10 n={10} kicker="Raft · Paxos · Zab" title="How consensus agrees">
      <div style={{position: 'absolute', left: 1460, top: 290, opacity: prog(f, 10)}}>
        <Tag color={elected ? C.blue : C.ink} size={36} style={{transform: `scale(${1 + spot(f, c.elect + 40, 0.1) * 0.12})`}}>
          epoch {elected ? 8 : 7}
        </Tag>
      </div>
      <div style={{position: 'absolute', left: 120, top: 300, opacity: prog(f, c.elect + 40)}}>
        <M color={C.blue} size={32}>VOTE 1 · elect N1, epoch 8 (Raft: term)</M>
      </div>
      <Overlay>
        {/* heartbeats from old leader N5 */}
        {f < c.elect &&
          [0, 1, 2, 3].map((i) => <circle key={i} cx={NX[4] + (NX[i] - NX[4]) * hb} cy={NY} r={9} fill={C.ink} opacity={prog(f, 40)} />)}
        {NX.map((x, i) => {
          const r1 = v1 && IN1.includes(i);
          const r2 = v2 && IN2.includes(i);
          const both = f > c.overlap && i === 2;
          return (
            <g key={i}>
              {r1 && <circle cx={x} cy={NY} r={104} fill="none" stroke={C.blue} strokeWidth={6} opacity={f > c.append ? 0.5 : 1} />}
              {r2 && <circle cx={x} cy={NY} r={118} fill="none" stroke={C.amber} strokeWidth={6} strokeDasharray="14 8" strokeDashoffset={-f} />}
              {both && <circle cx={x} cy={NY} r={135 + 6 * Math.sin(f / 8)} fill="none" stroke={C.good} strokeWidth={5} />}
              <Node x={x} y={NY} r={84} at={i * 8} hot={i === 0 ? c.elect + 40 : both ? c.overlap : undefined} label={`N${i + 1}`} sub={state(i)} color={i === 4 && f > c.elect ? C.muted : i === 0 && elected ? C.blue : C.ink} dim={i === 4 && elected} seed={i} />
              {/* vote badges */}
              {[
                {on: IN1.includes(i), at: c.elect + 50 + i * 12, dy: -78, col: C.blue},
                {on: IN2.includes(i), at: c.append + 30 + i * 12, dy: 78, col: C.amber},
              ].map((b, k) =>
                b.on ? (
                  <g key={k} opacity={prog(f, b.at, 12)} transform={`translate(${x + 66} ${NY + b.dy})`}>
                    <circle r={26 + 6 * spot(f, b.at, 0)} fill={b.col} />
                    <text y={11} textAnchor="middle" fontSize={32} fontWeight={700} fill="#fff">
                      ✓
                    </text>
                  </g>
                ) : null,
              )}
            </g>
          );
        })}
      </Overlay>
      <div style={{position: 'absolute', left: 120, top: 625, opacity: prog(f, c.append + 30)}}>
        <M color={C.amber} size={32}>VOTE 2 · append entry #42 (N1, N3, N4)</M>
      </div>
      <div style={{position: 'absolute', left: 1090, top: 625, opacity: prog(f, c.overlap + 20)}}>
        <Tag color={C.good}>N3 is in both: knows the latest epoch</Tag>
      </div>
      <Box x={120} y={700} w={820} h={260} at={c.append} next={c.vs2pc} color={C.amber} seed={5}>
        <M color={C.amber}>LEADER'S LOG · MAJORITY = 3 OF 5</M>
        <div style={{display: 'flex', gap: 14, marginTop: 18}}>
          {['#40', '#41', '#42'].map((e, i) => {
            const last = i === 2;
            const ok = !last || f > c.append + 80;
            return (
              <div key={e} style={{fontFamily: 'inherit', fontWeight: 700, fontSize: 40, padding: '14px 26px', borderRadius: 16, border: `4px solid ${ok ? C.good : C.amber}`, backgroundColor: ok ? C.goodSoft : C.amberSoft, opacity: last ? prog(f, c.append + 20) : 1}}>
                {e}
              </div>
            );
          })}
        </div>
        <B color={C.muted} style={{marginTop: 16}}>
          {f > c.append + 80 ? 'on a quorum → client gets OK' : 'waiting for a quorum…'}
        </B>
      </Box>
      <Box x={980} y={700} w={820} h={260} at={c.vs2pc} hot={c.vs2pc} color={C.ink} seed={6}>
        <T size={44}>Looks like 2PC, isn't</T>
        <div style={{display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12}}>
          <div style={{display: 'flex', gap: 14, alignItems: 'center', opacity: prog(f, c.vs2pc + 20)}}>
            <Tag color={C.good}>consensus</Tag>
            <B>a majority is enough</B>
          </div>
          <div style={{display: 'flex', gap: 14, alignItems: 'center', opacity: prog(f, c.vs2pc + 60)}}>
            <Tag color={C.bad}>2PC</Tag>
            <B>every participant must say yes</B>
          </div>
          <div style={{display: 'flex', gap: 14, alignItems: 'center', opacity: prog(f, c.vs2pc + 100)}}>
            <Tag color={C.bad}>2PC</Tag>
            <B>coordinator crash blocks everyone</B>
          </div>
        </div>
      </Box>
    </S10>
  );
};
