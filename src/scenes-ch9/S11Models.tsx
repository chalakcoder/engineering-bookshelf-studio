import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, prog} from '../common';
import {B, Box, M, S9, T, Tag, cues, pulse} from './kit';

const ROWS = [
  {k: 'TIMING', cells: ['Synchronous', 'Partial sync', 'Asynchronous'], pick: 1},
  {k: 'NODES', cells: ['Crash-stop', 'Crash-recovery', 'Byzantine'], pick: 1},
];

export const S11Models: React.FC = () => {
  const c = cues(11);
  const f = useCurrentFrame();
  const settle = c.model + 120;
  return (
    <S9 n={11} kicker="Coping, part 3" title="Lies, models and testing">
      <Box x={120} y={300} w={540} h={200} at={c.honest} next={c.model} color={C.good} seed={0}>
        <T color={C.good}>Honest nodes</T>
        <B style={{marginTop: 10}}>slow or silent, never lying</B>
      </Box>
      <Box x={120} y={520} w={540} h={200} at={c.byz} next={c.model} color={C.bad} bg={C.badSoft} seed={1}>
        <T color={C.bad} style={{opacity: 0.75 + 0.25 * pulse(f, 7)}}>
          Byzantine nodes
        </T>
        <div style={{marginTop: 18, opacity: prog(f, c.byz + 60)}}>
          <Tag color={C.bad} size={32}>
            blockchains · aerospace
          </Tag>
        </div>
      </Box>

      <Box x={700} y={300} w={1100} h={420} at={c.model} next={c.safety} color={C.blue} seed={2}>
        <M color={C.blue}>SYSTEM MODEL · WHAT WE ASSUME</M>
        {ROWS.map((r, ri) => (
          <div key={r.k} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 44, opacity: prog(f, c.model + 20 + ri * 20)}}>
            <div style={{width: 140, fontFamily: 'inherit'}}>
              <M>{r.k}</M>
            </div>
            {r.cells.map((cell, ci) => {
              // a cursor scans the options, then settles on the realistic choice
              const scanning = f < settle;
              const cur = scanning ? Math.floor((f - c.model) / 22 + ri) % 3 : r.pick;
              const on = cur === ci;
              const chosen = !scanning && on;
              const col = chosen ? C.good : on ? C.blue : C.line;
              return (
                <div
                  key={cell}
                  style={{
                    width: 285,
                    height: 120,
                    boxSizing: 'border-box',
                    borderRadius: 18,
                    border: `4px solid ${col}`,
                    backgroundColor: chosen ? C.goodSoft : on ? C.blueSoft : C.card,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: HEAD,
                    fontWeight: 700,
                    fontSize: 34,
                    color: chosen ? C.good : on ? C.blue : C.muted,
                    transform: `scale(${chosen ? 1 + 0.03 * pulse(f, 14) : 1})`,
                  }}
                >
                  {cell}
                </div>
              );
            })}
          </div>
        ))}
      </Box>

      <Box x={120} y={760} w={540} h={200} at={c.safety} next={c.liveness} color={C.good} seed={3}>
        <T color={C.good}>Safety</T>
        <B style={{marginTop: 10}}>nothing bad, ever</B>
      </Box>
      <Box x={690} y={760} w={540} h={200} at={c.liveness} next={c.dst} color={C.blue} seed={4}>
        <T color={C.blue}>Liveness</T>
        <B style={{marginTop: 10}}>something good, eventually</B>
      </Box>
      <Box x={1260} y={760} w={540} h={200} at={c.dst} color={C.amber} bg={C.amberSoft} seed={5}>
        <T color={C.amber}>Test it</T>
        <div style={{display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10, alignItems: 'flex-start'}}>
          <span style={{opacity: prog(f, c.dst + 20)}}>
            <Tag color={C.ink}>fault injection</Tag>
          </span>
          <span style={{opacity: prog(f, c.dst + 60)}}>
            <Tag color={C.ink}>deterministic simulation</Tag>
          </span>
        </div>
      </Box>
    </S9>
  );
};
