import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Bar, Box, Chip, Cross, Layer, LoopPacket, Packet, S601, Wire, cues, lit} from './kit';

export const S06NewFollower: React.FC = () => {
  const c = cues(6);
  const frame = useCurrentFrame();
  const naiveOut = prog(frame, c.snap - 20, 20);
  // leader keeps taking writes the whole time
  const leaderPos = Math.round(interpolate(frame, [0, c.pos, c.catch, c.catch + 600], [4940, 5000, 5300, 5330], {extrapolateRight: 'clamp'}));
  const folPos = frame < c.catch + 40 ? (frame >= c.snap + 170 ? 5000 : 0) : Math.round(5000 + 300 * prog(frame, c.catch + 40, c.live - c.catch - 40));
  const isLive = frame >= c.live;
  const shownFol = isLive ? leaderPos : folPos;
  const scale = (v: number) => Math.max(0, (v - 4900) / 440);
  const steps = [
    {t: '1 · Snapshot', at: c.snap, col: C.blue},
    {t: '2 · Note position', at: c.pos, col: C.amber},
    {t: '3 · Fetch backlog', at: c.catch, col: C.blue},
    {t: '4 · Live', at: c.live, col: C.good},
  ];
  return (
    <S601 n={6} kicker="Setting up a follower" title="Adding a follower, no downtime">
      {/* naive ideas, crossed out */}
      <div style={{position: 'absolute', left: 120, top: 300, display: 'flex', gap: 24, opacity: 1 - naiveOut}}>
        {[
          {t: 'Copy the files?', s: 'they change mid-copy', at: c.naive},
          {t: 'Lock the database?', s: 'the app goes down', at: c.naive + 190},
        ].map((n) => {
          const e = lit(frame, n.at, undefined, C.bad);
          return (
            <div key={n.t} style={{position: 'relative', width: 640, boxSizing: 'border-box', padding: '14px 24px', borderRadius: 22, backgroundColor: C.badSoft, border: `4px solid ${C.bad}`, ...e.style}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42}}>{n.t}</div>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad}}>{n.s}</div>
              <Cross x={600} y={20} size={64} p={prog(frame, n.at + 40, 12)} />
            </div>
          );
        })}
      </div>
      {/* the right way: 4 steps */}
      <div style={{position: 'absolute', left: 120, top: 310, display: 'flex', gap: 18, opacity: naiveOut}}>
        {steps.map((s, i) => {
          const p = prog(frame, s.at, 16);
          const sp = spot(frame, s.at, 0.15);
          const next = steps[i + 1]?.at;
          const dim = next ? prog(frame, next, 20) : 0;
          return (
            <div key={s.t} style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, padding: '14px 24px', borderRadius: 18, backgroundColor: p > 0.5 ? s.col : '#fff', color: p > 0.5 ? '#fff' : C.muted, border: `4px solid ${p > 0.5 ? s.col : C.line}`, opacity: 0.5 + 0.5 * p - 0.25 * dim, transform: `scale(${1 + 0.05 * sp})`, boxShadow: sp > 0.02 ? `0 0 0 ${8 * sp}px ${s.col}44` : undefined}}>
              {s.t}
            </div>
          );
        })}
      </div>
      <Layer>
        <Wire x1={540} y1={535} x2={1356} y2={535} p={prog(frame, c.snap + 20, 20)} color={C.blue} dots={0} dash={!isLive} />
      </Layer>
      <Box x={120} y={450} w={420} h={170} title="Leader" sub={`at #${leaderPos}`} color={C.amber} p={prog(frame, 0, 18)} s={spot(frame, c.pos, 0.15)} bob={drift(frame, 0, 3)} />
      <Box
        x={1360}
        y={450}
        w={420}
        h={170}
        title="Follower 3 (new)"
        titleSize={40}
        sub={shownFol === 0 ? 'empty' : isLive ? `live · #${shownFol}` : `at #${shownFol}`}
        subColor={isLive ? C.good : C.muted}
        color={isLive ? C.good : C.blue}
        p={prog(frame, 20, 18)}
        s={Math.max(spot(frame, c.live, 0.2), spot(frame, c.snap + 170, 0.1))}
        bob={drift(frame, 1, 3)}
      />
      {/* snapshot travels, then the backlog streams */}
      <Packet x1={330} y1={535} x2={1570} y2={535} at={c.snap + 20} len={150} color={C.blue} label="snapshot @ #5000" />
      <div style={{position: 'absolute', left: 560, top: 568, ...lit(frame, c.pos, c.catch, C.amber).style}}>
        <Chip color={C.amber} bg={C.amberSoft} size={32}>
          snapshot = state at log #5000
        </Chip>
      </div>
      <LoopPacket x1={560} y1={535} x2={1340} y2={535} from={c.catch + 20} until={c.live} period={60} color={C.amber} label="#5001…#5300" />
      <LoopPacket x1={560} y1={535} x2={1340} y2={535} from={c.live + 10} period={90} color={C.good} label="live" />
      {/* catch-up race */}
      <div style={{position: 'absolute', left: 120, top: 680, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.pos + 20, 16)}}>
        leader vs new follower (log position)
      </div>
      <Bar x={120} y={730} w={1660} v={scale(leaderPos)} color={C.amber} label={`leader #${leaderPos}`} opacity={prog(frame, c.pos + 20, 16)} />
      <Bar x={120} y={790} w={1660} v={scale(shownFol)} color={isLive ? C.good : C.blue} label={`follower #${shownFol || '—'}`} opacity={prog(frame, c.pos + 20, 16)} />
      {/* the trap and the names */}
      <div style={{position: 'absolute', left: 120, top: 870, width: 840, boxSizing: 'border-box', padding: '12px 22px', borderRadius: 18, backgroundColor: C.badSoft, border: `4px solid ${C.bad}`, ...lit(frame, c.pos + 175, c.catch, C.bad).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: C.bad}}>Wrong position ⇒ changes missed or doubled</div>
      </div>
      <div style={{position: 'absolute', left: 980, top: 870, display: 'flex', flexDirection: 'column', gap: 10}}>
        {['PostgreSQL: LSN', 'MySQL: binlog coords · GTID'].map((t, i) => (
          <div key={t} style={{opacity: prog(frame, c.names + i * 30, 14), transform: `translateX(${drift(frame, i, 3)}px)`}}>
            <Chip color={C.ink} bg={C.blueSoft} size={32}>
              {t}
            </Chip>
          </div>
        ))}
      </div>
    </S601>
  );
};
