import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, drift, prog, spot} from '../common';
import {Box, Check, Cross, Msg, Note, S601, cues, frames, lit, pulse} from './kit';

const LANES = [
  {x: 260, t: 'Client', col: C.ink},
  {x: 700, t: 'Leader', col: C.amber},
  {x: 1120, t: 'Follower 1', col: C.blue},
];

export const S03Sync: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  const end = frames(3);
  const allSync = end - 330;
  const stalled = frame >= c.stall + 60;
  const waitSec = Math.max(0, (frame - (c.stall + 60)) / 30);
  const queued = Math.min(4, Math.floor(Math.max(0, frame - (c.stall + 90)) / 55));
  const q = lit(frame, c.ok, c.safe, C.blue);
  const k1 = lit(frame, c.safe, c.stall, C.good);
  const k2 = lit(frame, c.stall, c.stall + 200, C.bad);
  const k3 = lit(frame, c.stall + 200, allSync, C.bad);
  const k4 = lit(frame, allSync, undefined, C.amber);
  return (
    <S601 n={3} kicker="Sync vs async · 1 of 3" title="Synchronous: the leader waits">
      {/* lifelines */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {LANES.map((l, i) => (
          <line key={l.t} x1={l.x} y1={400} x2={l.x} y2={985} stroke={C.line} strokeWidth={5} strokeDasharray="12 12" opacity={prog(frame, 10 + i * 8, 18)} />
        ))}
      </svg>
      {LANES.map((l, i) => (
        <Box key={l.t} x={l.x - 170} y={300} w={340} h={100} title={l.t} titleSize={42} color={l.col} center p={prog(frame, 6 + i * 8, 18)} bob={drift(frame, i, 2)} s={i === 2 ? spot(frame, c.send + 20, 0.1) : 0} />
      ))}
      <Check x={845} y={300} p={prog(frame, c.safe, 14)} size={60} />
      <Check x={1265} y={300} p={prog(frame, c.safe + 10, 14)} size={60} />
      {/* the happy path */}
      <Msg x1={260} y1={440} x2={700} y2={470} at={c.sync} color={C.amber} label="write #1041" />
      <Msg x1={700} y1={500} x2={1120} y2={530} at={c.send} color={C.blue} label="replicate" />
      <Msg x1={1120} y1={570} x2={700} y2={600} at={c.ack} color={C.good} label="ack" />
      <Msg x1={700} y1={620} x2={260} y2={650} at={c.reply} color={C.good} label="OK: order placed" labelDy={10} />
      {/* client wait bracket */}
      <div style={{position: 'absolute', left: 200, top: 440, width: 18, height: 210, borderLeft: `6px solid ${C.amber}`, borderTop: `6px solid ${C.amber}`, borderBottom: `6px solid ${C.amber}`, opacity: prog(frame, c.reply + 20, 14)}} />
      <div style={{position: 'absolute', left: 60, top: 520, width: 130, textAlign: 'right', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: prog(frame, c.reply + 24, 14)}}>waits</div>
      {/* the stall */}
      <Msg x1={260} y1={775} x2={700} y2={800} at={c.stall} color={C.amber} label="write #1042" />
      <Msg x1={700} y1={830} x2={1100} y2={855} at={c.stall + 30} color={C.blue} dash />
      <div style={{position: 'absolute', left: 990, top: 885, ...lit(frame, c.stall + 50, undefined, C.bad).style}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: C.bad, padding: '8px 18px', borderRadius: 12}}>rebooting…</div>
      </div>
      <Cross x={1120} y={850} size={70} p={prog(frame, c.stall + 50, 12)} />
      {stalled && (
        <div style={{position: 'absolute', left: 330, top: 905, fontFamily: MONO, fontWeight: 600, fontSize: 34, color: C.bad, opacity: 0.6 + 0.4 * pulse(frame, c.stall + 60, 30)}}>
          leader waiting {waitSec.toFixed(1)} s
        </div>
      )}
      <div style={{position: 'absolute', left: 40, top: 700, width: 200, display: 'flex', flexWrap: 'wrap', gap: 8}}>
        {Array.from({length: queued}).map((_, i) => (
          <div key={i} style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: C.amber, borderRadius: 10, padding: '4px 12px', opacity: prog(frame, c.stall + 90 + i * 55, 10)}}>
            #{1043 + i}
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 40, top: 950, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: prog(frame, c.stall + 150, 14)}}>writes piling up</div>
      {/* takeaways */}
      <Note x={1330} y={300} w={470} title="When does the leader say OK?" size={36} color={C.blue} style={q.style} />
      <Note x={1330} y={445} w={470} title="OK ⇒ order is on 2 machines" size={36} color={C.good} bg={C.goodSoft} style={k1.style} />
      <Note x={1330} y={590} w={470} title="Every write waits for the follower" size={36} color={C.bad} bg={C.badSoft} style={k2.style} />
      <Note x={1330} y={735} w={470} title="One stalled follower blocks all" size={36} color={C.bad} bg={C.badSoft} style={k3.style} />
      <Note x={1330} y={880} w={470} title="All followers sync? Impractical" size={36} color={C.amber} bg={C.amberSoft} style={k4.style} />
    </S601>
  );
};
