import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Bar, Box, Chip, Cross, Layer, LoopPacket, Packet, Panel, Rep, S604, Wire, cues, lit, tick} from './kit';

export const S04Repair: React.FC = () => {
  const c = cues(4);
  const frame = useCurrentFrame();
  const fixed = frame >= c.repair + 110;
  const r3Back = prog(frame, c.handoff, 14);
  const hintN = Math.min(2, Math.floor(Math.max(0, frame - (c.hint + 60)) / 70) + (frame >= c.hint + 60 ? 1 : 0));
  const handed = (k: number) => frame >= c.handoff + 40 + k * 40;
  const load = frame < c.cost ? 0.25 : 0.25 + 0.6 * prog(frame, c.cost, 40);
  const days = tick(frame, c.cold + 20, 120, 1, 41);
  return (
    <S604 n={4} kicker="Catching up · 1 and 2 of 3" title="Read repair and hinted handoff">
      <Panel x={120} y={300} w={820} h={690} label="1 · READ REPAIR" color={C.blue} p={prog(frame, 0, 18)} s={spot(frame, c.repair, 0.1)} dim={prog(frame, c.hint, 20)} />
      <Panel x={980} y={300} w={820} h={690} label="2 · HINTED HANDOFF" color={C.amber} p={prog(frame, c.hint - 20, 18)} s={spot(frame, c.hint, 0.1)} />
      <Layer>
        {[350, 490, 630].map((y, i) => (
          <Wire key={i} x1={456} y1={410} x2={556} y2={y + 55} p={prog(frame, 20, 16)} color={C.blue} dots={0} opacity={0.8} />
        ))}
        <Wire x1={1300} y1={410} x2={1456} y2={630} p={prog(frame, c.hint + 20, 16)} color={C.amber} dots={0} />
        <Wire x1={1300} y1={400} x2={1456} y2={400} p={prog(frame, c.hint, 16)} color={C.bad} dots={0} dash opacity={1 - r3Back} />
      </Layer>
      {/* read repair */}
      <Box x={160} y={340} w={296} h={140} title="Reader" sub="R3 is behind" color={C.amber} titleSize={48} p={prog(frame, 10, 18)} s={spot(frame, c.repair, 0.1)} bob={drift(frame, 0, 3)} />
      {[7, 7, 0].map((v, i) => (
        <Rep
          key={i}
          x={560}
          y={350 + i * 140}
          w={340}
          h={115}
          size={44}
          name={`R${i + 1}`}
          v={i === 2 ? (fixed ? 7 : 6) : 7}
          vs={i === 2 ? spot(frame, c.repair + 110, 0.1) : 0}
          status={i === 2 ? (fixed ? 'repaired' : 'stale') : undefined}
          statusColor={i === 2 ? (fixed ? C.good : C.bad) : C.muted}
          color={i === 2 ? (fixed ? C.good : C.bad) : C.blue}
          p={prog(frame, 14 + i * 6, 18)}
          s={i === 2 ? spot(frame, c.catch + 20, 0.1) : 0}
          bob={drift(frame, i + 1, 2)}
        />
      ))}
      <Packet x1={330} y1={500} x2={600} y2={690} at={c.repair + 60} len={46} color={C.good} label="write v7 back" />
      <div style={{position: 'absolute', left: 160, top: 790, display: 'flex', flexDirection: 'column', gap: 16}}>
        <div style={{...lit(frame, c.hot, c.cold, C.good).style}}>
          <Chip color={C.good} bg={C.goodSoft} size={36}>
            hot key · read often → fixed fast ✓
          </Chip>
        </div>
        <div style={{...lit(frame, c.cold, c.hint, C.bad).style}}>
          <Chip color={C.bad} bg={C.badSoft} size={36}>
            cold key · stale for {days} days ✕
          </Chip>
        </div>
      </div>
      {/* hinted handoff */}
      <Box x={1020} y={340} w={280} h={140} title="Writer" sub="cart v8" color={C.ink} titleSize={48} p={prog(frame, c.hint - 10, 18)} bob={drift(frame, 3, 3)} />
      <Rep
        x={1460}
        y={340}
        w={300}
        h={130}
        size={48}
        name="R3"
        status={r3Back > 0.5 ? (handed(1) ? 'caught up' : 'back') : 'down'}
        statusColor={r3Back > 0.5 ? C.good : C.bad}
        v={r3Back > 0.5 ? (handed(1) ? 8 : 6) : null}
        down={1 - r3Back}
        color={C.good}
        p={prog(frame, c.hint - 10, 18)}
        s={spot(frame, c.handoff + 120, 0.1)}
      />
      <Cross x={1745} y={350} size={70} p={prog(frame, c.hint, 12) * (1 - r3Back)} />
      <Rep x={1460} y={560} w={300} h={150} size={48} name="R4" status="neighbour" color={C.amber} p={prog(frame, c.hint + 10, 18)} s={spot(frame, c.hint + 60, 0.15)} bob={drift(frame, 6, 3)} />
      <Packet x1={1300} y1={410} x2={1450} y2={620} at={c.hint + 30} len={30} color={C.amber} label="v8" />
      <div style={{position: 'absolute', left: 1020, top: 540, width: 400, display: 'flex', flexDirection: 'column', gap: 10, opacity: prog(frame, c.hint + 50, 16)}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber}}>R4 keeps hints:</div>
        {['hint → R3: v7', 'hint → R3: v8'].map((h, k) => (
          <div
            key={h}
            style={{
              fontFamily: MONO,
              fontWeight: 600,
              fontSize: 32,
              color: handed(k) ? C.muted : C.ink,
              backgroundColor: handed(k) ? 'transparent' : C.amberSoft,
              border: `3px ${handed(k) ? 'dashed' : 'solid'} ${C.amber}`,
              borderRadius: 12,
              padding: '6px 14px',
              opacity: k < hintN ? 1 : 0,
              textDecoration: handed(k) ? 'line-through' : undefined,
            }}
          >
            {h}
          </div>
        ))}
      </div>
      {[0, 1].map((k) => (
        <Packet key={k} x1={1610} y1={556} x2={1610} y2={476} at={c.handoff + 10 + k * 40} len={30} color={C.good} label={`v${7 + k}`} />
      ))}
      {frame > c.handoff + 100 && <LoopPacket x1={1300} y1={400} x2={1456} y2={400} from={c.handoff + 100} period={90} color={C.blue} label="live" />}
      <div style={{position: 'absolute', left: 1020, top: 780, ...lit(frame, c.cost, undefined, C.bad).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.bad}}>cost: extra load during recovery</div>
      </div>
      <Bar x={1020} y={860} w={740} v={load} color={load > 0.6 ? C.bad : C.amber} h={54} label={`R4 load ${Math.round(load * 100)}%`} opacity={prog(frame, c.hint + 40, 16)} />
      <div style={{position: 'absolute', left: 1020, top: 930, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.cost + 30, 16)}}>
        new writes + replaying hints
      </div>
    </S604>
  );
};
