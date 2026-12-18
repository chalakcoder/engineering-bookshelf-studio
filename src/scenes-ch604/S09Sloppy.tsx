import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Layer, Packet, Rep, S604, Verdict, Wire, cues, lit, pulse} from './kit';

export const S09Sloppy: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  const cut = prog(frame, c.cut + 60, 40);
  const r4 = prog(frame, c.sloppy, 18);
  const wrote = frame >= c.sloppy + 90;
  const rd = (k: number) => c.broken + 30 + k * 30;
  return (
    <S604 n={9} kicker="Where quorums break · 1" title="Sloppy quorums">
      <Layer>
        <Wire x1={440} y1={375} x2={516} y2={375} p={prog(frame, 20, 16)} color={C.blue} dots={0} />
        <Wire x1={440} y1={400} x2={516} y2={600} p={r4} color={C.amber} dots={0} />
        <Wire x1={440} y1={360} x2={1036} y2={340} p={prog(frame, 20, 16)} color={cut > 0.5 ? C.bad : C.blue} dots={0} dash={cut > 0.5} opacity={1 - 0.6 * cut} />
        <Wire x1={1470} y1={480} x2={1384} y2={380} p={prog(frame, c.broken, 16)} color={C.amber} dots={0} />
        <Wire x1={1470} y1={540} x2={1384} y2={610} p={prog(frame, c.broken, 16)} color={C.amber} dots={0} />
        {/* the partition */}
        <polyline points="950,280 930,380 965,470 935,570 960,680 940,800" fill="none" stroke={C.bad} strokeWidth={10} strokeLinecap="round" strokeDasharray="700" strokeDashoffset={700 * (1 - cut)} />
      </Layer>
      <div style={{position: 'absolute', left: 985, top: 760, whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: cut}}>network cut</div>
      <Box x={120} y={300} w={320} h={150} title="Client" sub="cart v8" color={C.ink} titleSize={50} p={prog(frame, 0, 18)} s={spot(frame, c.choice, 0.1)} bob={drift(frame, 0, 3)} />
      <Rep x={520} y={300} w={340} h={150} name="R1" status="home" v={wrote ? 8 : 7} vs={spot(frame, c.sloppy + 90, 0)} p={prog(frame, 6, 18)} s={spot(frame, c.avail, 0.1)} bob={drift(frame, 1, 3)} />
      <Rep
        x={520}
        y={530}
        w={340}
        h={150}
        name="R4"
        status={wrote ? 'hint for R2' : 'not home'}
        statusColor={C.amber}
        v={wrote ? 8 : null}
        dashed
        color={C.amber}
        p={r4}
        s={spot(frame, c.sloppy + 30, 0.15)}
        bob={drift(frame, 2, 3)}
      />
      <Rep x={1040} y={300} w={340} h={150} name="R2" status={cut > 0.5 ? (frame >= c.broken ? 'cut off side' : 'unreachable') : 'home'} statusColor={cut > 0.5 ? C.bad : C.muted} v={7} p={prog(frame, 12, 18)} dim={cut * (1 - prog(frame, c.broken, 16))} s={spot(frame, c.broken + 40, 0.1)} bob={drift(frame, 3, 3)} />
      <Rep x={1040} y={530} w={340} h={150} name="R3" status={cut > 0.5 ? (frame >= c.broken ? 'cut off side' : 'unreachable') : 'home'} statusColor={cut > 0.5 ? C.bad : C.muted} v={7} p={prog(frame, 18, 18)} dim={cut * (1 - prog(frame, c.broken, 16))} s={spot(frame, c.broken + 40, 0.1)} bob={drift(frame, 4, 3)} />
      <Packet x1={450} y1={375} x2={510} y2={375} at={c.sloppy + 40} len={30} color={C.blue} label="v8" />
      <Packet x1={450} y1={420} x2={510} y2={600} at={c.sloppy + 50} len={30} color={C.amber} label="v8" />
      {/* choice */}
      <div style={{position: 'absolute', left: 120, top: 480, display: 'flex', flexDirection: 'column', gap: 14, opacity: prog(frame, c.choice, 16) * (1 - 0.6 * prog(frame, c.sloppy, 16))}}>
        <Chip color={C.bad} bg={C.badSoft} size={36}>
          error?
        </Chip>
        <Chip color={C.good} bg={C.goodSoft} size={36}>
          accept anyway?
        </Chip>
      </div>
      <div style={{position: 'absolute', left: 120, top: 330 + 290, width: 380, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.cut + 120, 16) * (1 - prog(frame, c.choice, 16))}}>
        only R1 reachable, w = 2
      </div>
      <Verdict x={120} y={730} p={prog(frame, c.avail, 16)} s={spot(frame, c.avail, 0.1)} size={40}>
        2 OKs → write accepted ✓
      </Verdict>
      {/* reader on the other side */}
      <Box x={1470} y={420} w={330} h={150} title="Reader" sub="r = 2: R2, R3" color={C.amber} titleSize={48} p={prog(frame, c.broken, 18)} bob={drift(frame, 6, 3)} />
      <Packet x1={1384} y1={375} x2={1470} y2={480} at={rd(0)} len={24} color={C.muted} label="v7" />
      <Packet x1={1384} y1={605} x2={1470} y2={540} at={rd(1)} len={24} color={C.muted} label="v7" />
      <Verdict x={1470} y={600} p={prog(frame, rd(1) + 40, 16)} color={C.bad} s={spot(frame, rd(1) + 40, 0.15)} size={34} style={{opacity: prog(frame, rd(1) + 40, 16) * (0.75 + 0.25 * pulse(frame, rd(1) + 60, 50))}}>
        stale: no overlap
      </Verdict>
      {/* takeaways */}
      <div style={{position: 'absolute', left: 120, top: 870, width: 860, ...lit(frame, c.durable, undefined, C.amber).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.ink, backgroundColor: C.amberSoft, borderRadius: 18, padding: '14px 24px', border: `4px solid ${C.amber}`}}>Durable, not fresh · until handoff</div>
      </div>
      <div style={{position: 'absolute', left: 1040, top: 870, width: 760, ...lit(frame, c.any, undefined, C.blue).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: '#fff', backgroundColor: C.blue, borderRadius: 18, padding: '14px 24px'}}>Cassandra: consistency level ANY</div>
      </div>
    </S604>
  );
};
