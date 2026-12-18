import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, MONO, prog, spot} from '../common';
import {Box, LogStrip, M, Overlay, S13, T, Txt, Wire, cues} from './kit';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const S05Reprocess: React.FC = () => {
  const c = cues(5);
  const f = useCurrentFrame();
  // trains loop along the track
  const trainX = (off: number, speed: number) => 160 + (((f - c.rail) * speed + off) % 1700);
  // share of users on v2
  const share =
    f < c.undo
      ? interpolate(f, [c.shift, c.shift + 60], [0, 0.35], clamp)
      : f < c.undo + 70
        ? interpolate(f, [c.undo, c.undo + 25], [0.35, 0.1], clamp)
        : interpolate(f, [c.undo + 70, c.undo + 200], [0.1, 0.9], clamp);
  const undoing = f >= c.undo && f < c.undo + 70;
  const replayK = ((f - c.view) / 90) % 1;
  return (
    <S13 n={5} kicker="Changing the schema" title="Reprocessing: the third rail">
      <Box x={120} y={290} w={1680} h={250} at={c.rail} hot={c.rail} color={C.ink} seed={0}>
        <div style={{display: 'flex', gap: 24, alignItems: 'baseline'}}>
          <T>The third rail</T>
          <M>1800s railways · two gauges, one track</M>
        </div>
      </Box>
      <Overlay>
        {f >= c.rail && (
          <g opacity={prog(f, c.rail + 10)}>
            {Array.from({length: 34}).map((_, i) => (
              <rect key={i} x={170 + i * 48} y={385} width={14} height={110} rx={4} fill={C.line} />
            ))}
            <line x1={150} y1={400} x2={1770} y2={400} stroke={C.ink} strokeWidth={7} />
            <line x1={150} y1={448} x2={1770} y2={448} stroke={C.amber} strokeWidth={7} />
            <line x1={150} y1={482} x2={1770} y2={482} stroke={C.blue} strokeWidth={7} />
            <g opacity={0.92}>
              <rect x={trainX(0, 4)} y={394} width={190} height={60} rx={14} fill={C.amber} />
              <text x={trainX(0, 4) + 95} y={435} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">
                narrow
              </text>
              <rect x={trainX(850, 4)} y={394} width={230} height={94} rx={14} fill={C.blue} />
              <text x={trainX(850, 4) + 115} y={452} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">
                broad
              </text>
            </g>
          </g>
        )}
      </Overlay>
      <Box x={120} y={590} w={500} h={370} at={0} hot={c.view} color={C.blue} seed={1}>
        <T color={C.blue}>Event log</T>
        <M style={{marginTop: 200}}>immutable · replayable</M>
      </Box>
      <Box x={760} y={590} w={460} h={170} at={0} next={c.view} color={C.muted} seed={2}>
        <T color={C.ink}>View v1</T>
        <M style={{marginTop: 8}}>old schema</M>
      </Box>
      <Box x={760} y={790} w={460} h={170} at={c.view} hot={c.view} color={C.good} seed={3}>
        <T color={C.good}>View v2</T>
        <M style={{marginTop: 8}}>built by replay</M>
      </Box>
      <Overlay>
        <LogStrip x={150} y={700} labels={['e1', 'e2', 'e3', 'e4']} times={[10, 30, 50, 70]} cell={100} read={f >= c.view ? Math.floor(replayK * 4) : undefined} />
        <Wire x1={625} y1={680} x2={752} y2={675} at={20} color={C.muted} flow period={45} />
        <Wire x1={625} y1={800} x2={752} y2={870} at={c.view} color={C.good} flow period={45} />
        {f >= c.view && (
          <Txt x={355} y={828} anchor="middle" color={C.good} op={prog(f, c.view + 10)}>
            ↻ replay from e1
          </Txt>
        )}
        <Wire x1={1225} y1={675} x2={1312} y2={700} at={c.shift} color={C.muted} />
        <Wire x1={1225} y1={875} x2={1312} y2={760} at={c.shift} color={C.good} />
      </Overlay>
      <Box x={1320} y={605} w={480} h={240} at={c.shift} hot={c.shift} color={undoing ? C.amber : C.ink} seed={4}>
        <T>Users</T>
        <div style={{marginTop: 18, height: 64, borderRadius: 14, overflow: 'hidden', display: 'flex', border: `4px solid ${C.ink}`}}>
          <div style={{width: `${(1 - share) * 100}%`, backgroundColor: C.line}} />
          <div style={{width: `${share * 100}%`, backgroundColor: C.good}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10}}>
          <M color={C.ink}>v1 {Math.round((1 - share) * 100)}%</M>
          <M color={C.good}>v2 {Math.round(share * 100)}%</M>
        </div>
      </Box>
      {f >= c.undo && (
        <div
          style={{
            position: 'absolute',
            left: 1360,
            top: 548,
            fontFamily: MONO,
            fontWeight: 600,
            fontSize: 34,
            color: '#fff',
            backgroundColor: C.amber,
            borderRadius: 12,
            padding: '6px 18px',
            whiteSpace: 'nowrap',
            opacity: prog(f, c.undo),
            transform: `scale(${1 + spot(f, c.undo, 0.1) * 0.1})`,
          }}
        >
          ↺ undo any step
        </div>
      )}
      <Box x={1320} y={860} w={480} h={140} at={c.kappa} hot={c.kappa} color={C.blue} bg={C.blueSoft} seed={5}>
        <T color={C.blue}>Kappa</T>
        <M color={C.ink}>one engine · one code</M>
      </Box>
    </S13>
  );
};
