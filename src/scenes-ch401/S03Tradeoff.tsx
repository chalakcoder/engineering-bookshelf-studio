import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Seesaw} from '../common';
import {C, Fact, HEAD, Layer, MONO, Packet, Panel, Rec, S401, cues, prog, spot} from './kit';

const ROWS = [
  {k: '1017', v: 'placed'},
  {k: '1042', v: 'placed'},
  {k: '1033', v: 'placed'},
  {k: '1042', v: 'cooking'},
  {k: '1017', v: 'cooking'},
  {k: '1042', v: 'picked'},
];
const rowY = (i: number) => 396 + 60 * i;

export const S03Tradeoff: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  // during "derived": the index blinks off and on, the data stays put
  const blink = frame >= c.derived + 30 && frame < c.read - 10 ? (Math.floor((frame - c.derived - 30) / 45) % 2 === 0 ? 0.15 : 1) : 1;
  const idxP = prog(frame, 20, 18) * blink;
  const wrote = frame >= c.write + 20;
  const idx = [
    {t: '1017 → row 4', row: 4},
    {t: '1033 → row 2', row: 2},
    {t: '1042 → row 5', row: 5},
    ...(wrote ? [{t: '1051 → row 6', row: 6}] : []),
  ];
  const tilt = frame < c.read ? 0 : frame < c.write ? -12 * prog(frame, c.read, 20) : -12 + 24 * prog(frame, c.write, 30);
  const sway = frame >= c.choose ? Math.sin(frame / 25) * 6 : 0;
  return (
    <S401 n={3} kicker="Indexes" title="The index trade-off">
      <Panel x={120} y={290} w={660} h={500} label="orders.db" sub="primary data" color={C.blue} p={prog(frame, 0, 18)} gap={8}>
        {ROWS.map((r, i) => (
          <Rec key={i} k={r.k} v={r.v} off={i} color={r.k === '1042' ? C.amber : C.blue} s={i === 5 ? spot(frame, c.read + 40, 0) : 0} hl={i === 5 && frame >= c.read + 40 ? C.goodSoft : undefined} />
        ))}
        <Rec k="1051" v="placed" off={6} color={C.amber} p={prog(frame, c.write, 14)} s={spot(frame, c.write, 0)} />
      </Panel>
      <Layer>
        {idx.map((e, j) => (
          <line key={e.t} x1={905} y1={rowY(j)} x2={790} y2={rowY(e.row)} stroke={C.good} strokeWidth={4} opacity={0.6 * idxP * prog(frame, 40 + j * 10, 16)} />
        ))}
      </Layer>
      <Panel x={900} y={290} w={420} h={500} label="Index" sub="signpost" color={C.good} p={idxP} s={spot(frame, c.what + 20, 0.1)} gap={8}>
        {idx.map((e, j) => (
          <Rec key={e.t} k={e.t} color={C.good} p={j === 3 ? prog(frame, c.write + 20, 14) : prog(frame, 40 + j * 10, 14)} s={j === 3 ? spot(frame, c.write + 20, 0) : j === 2 ? spot(frame, c.read, 0) : 0} />
        ))}
        <div style={{marginTop: 'auto', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: prog(frame, c.write + 30, 14)}}>1 write = 2 updates</div>
      </Panel>
      <Packet x1={1120} y1={rowY(2)} x2={600} y2={rowY(5)} at={c.read + 10} len={30} color={C.good} label="get 1042" />
      {/* seesaw */}
      <div style={{position: 'absolute', left: 1390, top: 300, width: 410, opacity: prog(frame, c.read - 10, 18)}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>
          <span style={{color: C.blue}}>reads</span>
          <span style={{color: C.amber}}>writes</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 10}}>
          <Seesaw tilt={tilt + sway} size={380} />
        </div>
      </div>
      <Fact x={1390} y={600} w={410} h={190} at={c.derived} next={c.read} color={C.good} title="Derived data" line={'drop it: same data,\nonly speed changes'} size={44} seed={1} />
      {/* bottom row */}
      <Fact x={120} y={830} w={540} h={140} at={c.read} next={c.write} color={C.good} title="Reads: jump" line="no full scan" seed={2} />
      <Fact x={690} y={830} w={540} h={140} at={c.write} next={c.choose} color={C.amber} title="Writes: slower" line="also update the index" seed={3} />
      <Fact x={1260} y={830} w={540} h={140} at={c.choose} color={C.blue} title="You choose" line="index what you query" seed={4} />
    </S401>
  );
};
