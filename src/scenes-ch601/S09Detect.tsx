import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Layer, LoopPacket, Ring, S601, Wire, cues, lit, pulse} from './kit';

export const S09Detect: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  const timer = prog(frame, c.timeout, 110);
  const declared = frame >= c.timeout + 110;
  const doubt = frame >= c.maybe;
  const eNo = lit(frame, c.nosig, c.hb, C.bad);
  const reasons = [
    {t: 'Overloaded', s: 'replies late', at: c.maybe + 120},
    {t: 'GC pause', s: 'frozen for seconds', at: c.maybe + 200},
    {t: 'Network cut', s: 'alive, unreachable', at: c.maybe + 280},
  ];
  return (
    <S601 n={9} kicker="Failover · step 1" title="Is the leader dead?">
      <Layer>
        <Wire x1={290} y1={616} x2={540} y2={454} p={prog(frame, 10, 18)} color={C.line} dots={0} width={5} />
        <Wire x1={870} y1={616} x2={680} y2={454} p={prog(frame, 14, 18)} color={C.line} dots={0} width={5} />
      </Layer>
      <Box
        x={420}
        y={300}
        w={380}
        h={150}
        title="Leader"
        sub={doubt ? 'dead… or slow?' : declared ? 'declared dead' : frame >= c.hb ? 'silent' : 'last seen #1045'}
        subColor={declared || doubt ? C.bad : C.muted}
        color={declared ? C.bad : C.amber}
        p={prog(frame, 0, 18)}
        s={Math.max(spot(frame, c.dead, 0.1), spot(frame, c.timeout + 110, 0.2), spot(frame, c.maybe, 0.2))}
        bob={drift(frame, 0, 3)}
        style={{filter: declared && !doubt ? 'grayscale(0.6)' : undefined}}
      />
      <Box x={120} y={620} w={340} h={140} title="Follower 1" sub="#1042" color={C.blue} p={prog(frame, 6, 18)} bob={drift(frame, 1, 3)} />
      <Box x={700} y={620} w={340} h={140} title="Follower 2" sub="#1038" color={C.blue} p={prog(frame, 10, 18)} bob={drift(frame, 2, 3)} />
      {/* no goodbye */}
      <div style={{position: 'absolute', left: 830, top: 310, ...eNo.style, opacity: eNo.p * (1 - prog(frame, c.timeout - 20, 20))}}>
        <div style={{position: 'relative', fontFamily: HEAD, fontWeight: 700, fontSize: 38, padding: '12px 22px', borderRadius: 20, backgroundColor: C.badSoft, border: `4px dashed ${C.bad}`, color: C.bad}}>
          “bye, I'm dying”
          <div style={{position: 'absolute', left: 10, right: 10, top: '50%', height: 6, backgroundColor: C.bad, transform: 'rotate(-8deg)'}} />
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, marginTop: 8}}>never sent</div>
      </div>
      {/* heartbeats with no reply */}
      <LoopPacket x1={290} y1={616} x2={540} y2={454} from={c.hb} period={60} color={C.blue} label="ping" />
      <LoopPacket x1={870} y1={616} x2={680} y2={454} from={c.hb + 20} period={60} color={C.blue} label="ping" />
      <div style={{position: 'absolute', left: 470, top: 790, ...lit(frame, c.hb + 40, c.timeout, C.bad).style}}>
        <Chip color={C.bad} bg={C.badSoft} size={34}>
          no reply…
        </Chip>
      </div>
      <Ring x={1090} y={300} size={180} v={timer} label={`${Math.round(timer * 30)}s`} opacity={prog(frame, c.timeout, 14)} />
      <div style={{position: 'absolute', left: 1070, top: 495, width: 220, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: prog(frame, c.timeout + 110, 12)}}>
        timeout hit
      </div>
      {/* but is it really dead? */}
      <div style={{position: 'absolute', left: 1320, top: 300, width: 480, display: 'flex', flexDirection: 'column', gap: 18}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, opacity: prog(frame, c.maybe, 16)}}>No reply could be…</div>
        {reasons.map((r, i) => {
          const e = lit(frame, r.at, reasons[i + 1]?.at ?? c.ch9, C.amber);
          return (
            <div key={r.t} style={{boxSizing: 'border-box', padding: '14px 22px', borderRadius: 20, backgroundColor: C.card, border: `4px solid ${C.amber}`, borderLeft: `14px solid ${C.amber}`, ...e.style}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>{r.t}</div>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{r.s}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 120, top: 880, ...lit(frame, c.ch9, undefined, C.ink).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: '#fff', backgroundColor: C.ink, borderRadius: 20, padding: '14px 30px', boxShadow: `0 0 0 ${6 * pulse(frame, c.ch9 + 30, 70)}px ${C.ink}33`}}>
          Chapter 9: you can never be sure a node is dead
        </div>
      </div>
    </S601>
  );
};
