import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, prog} from '../common';
import {Box, M, Overlay, S8, T, Tag, Wire, cues, pulse} from './kit';

const PX = [120, 470, 820];

export const S11TwoPC: React.FC = () => {
  const c = cues(11);
  const f = useCurrentFrame();
  const phase = f < c.twopc ? 0 : f < c.yes ? 1 : f < c.decide ? 2 : f < c.crash ? 3 : 4;
  const crashed = phase === 4;
  const status = (i: number) => {
    if (phase === 0) return i === 2 ? {t: 'abort ✗', col: C.bad} : {t: 'commit', col: C.good};
    if (phase === 1) return {t: 'prepare?', col: C.blue};
    if (phase === 2) return {t: 'YES · prepared', col: C.good};
    if (phase === 3) return {t: 'commit ✓', col: C.good};
    return {t: 'in doubt, locked', col: C.amber};
  };
  const label = [
    'Naive: send commit to each node, some abort',
    'Phase 1: coordinator asks everyone to prepare',
    'Each "yes" gives up the right to abort',
    'Phase 2: decision written to log, then commit',
    'Coordinator dies: participants stuck holding locks',
  ][phase];
  const down = phase === 0 || phase === 1 || phase === 3;
  const wcol = phase === 0 ? C.ink : phase === 1 ? C.blue : C.good;
  const startAt = [c.nodes + 20, c.twopc, c.yes, c.decide, c.crash][phase];
  return (
    <S8 n={11} kicker="Across many nodes" title="Two-phase commit">
      <Box x={470} y={290} w={330} h={130} at={c.nodes} hot={phase >= 3 ? c.decide : undefined} color={crashed ? C.bad : C.ink} bg={crashed ? C.badSoft : C.card} seed={0} style={{textAlign: 'center', padding: '12px 10px'}}>
        <T size={44}>Coordinator</T>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: crashed ? C.bad : C.good, marginTop: 6, opacity: phase >= 3 ? 1 : 0}}>{crashed ? '✗ crashed' : 'log: COMMIT'}</div>
      </Box>
      <Overlay>
        {phase < 4 &&
          PX.map((x, i) => (
            <Wire key={`${phase}-${i}`} x1={down ? 635 : x + 165} y1={down ? 430 : 610} x2={down ? x + 165 : 635} y2={down ? 610 : 430} at={startAt + i * 6} color={wcol} flow period={40} />
          ))}
        {phase === 4 &&
          PX.map((x, i) => <line key={i} x1={635} y1={430} x2={x + 165} y2={610} stroke={C.bad} strokeWidth={5} strokeDasharray="10 12" opacity={0.6} />)}
      </Overlay>
      {PX.map((x, i) => {
        const s = status(i);
        return (
          <Box key={i} x={x} y={620} w={330} h={160} at={c.nodes + 10 + i * 8} color={s.col} seed={i + 1} style={{textAlign: 'center', padding: '14px 10px'}}>
            <T size={44}>Node {String.fromCharCode(65 + i)}</T>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: s.col, marginTop: 8, opacity: phase === 4 ? 0.55 + 0.45 * pulse(f, 7) : 1}}>{s.t}</div>
          </Box>
        );
      })}
      <div key={phase} style={{position: 'absolute', left: 120, top: 810, width: 1030, height: 150, boxSizing: 'border-box', borderRadius: 24, backgroundColor: C.ink, color: '#fff', padding: '18px 28px', opacity: prog(f, startAt - (phase === 0 ? 20 : 0), 14)}}>
        <M color="#8FA8FF">{['ATOMIC COMMIT PROBLEM', 'PREPARE', 'VOTE', 'COMMIT POINT', 'THE WEAK SPOT'][phase]}</M>
        <div style={{fontSize: 38, fontWeight: 700, marginTop: 8}}>{label}</div>
      </div>

      <Box x={1210} y={290} w={590} h={670} at={c.idem} color={C.good} seed={5}>
        <M color={C.good}>OFTEN BETTER</M>
        <T style={{marginTop: 6}}>Idempotence</T>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 22}}>
          {['message id 7f3 arrives', 'seen in processed_ids?', 'insert id + writes: one txn', 'commit, then ack'].map((s, i) => (
            <div key={s} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: prog(f, c.idem + 15 + i * 25)}}>
              <div style={{width: 50, height: 50, borderRadius: 25, backgroundColor: C.good, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div>
              <div style={{fontSize: 36}}>{s}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop: 26, opacity: prog(f, c.idem + 120)}}>
          <Tag color={C.good} size={30}>retry = no duplicate effect</Tag>
        </div>
      </Box>
    </S8>
  );
};
