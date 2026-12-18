import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Crown, Layer, LoopPacket, Packet, Region, S603, Wire, cues, lit} from './kit';

export const S02Regions: React.FC = () => {
  const c = cues(2);
  const frame = useCurrentFrame();
  const multi = prog(frame, c.multi, 20);
  const isMulti = frame >= c.multi;
  const fol = spot(frame, c.followers, 0.15);
  // repeated far write in the single-leader phase
  const farLoop = c.far + 20;
  return (
    <S603 n={2} kicker="Why many leaders · 1 of 3" title="A leader in every region">
      <Region x={120} y={300} w={700} h={680} label="FRANKFURT" color={C.blue} p={prog(frame, 0, 18)} />
      <Region x={1100} y={300} w={700} h={680} label="MUMBAI" color={C.amber} p={prog(frame, 4, 18)} />
      <Layer>
        {/* in-region replication */}
        <Wire x1={470} y1={470} x2={310} y2={560} p={prog(frame, 20, 16)} color={C.blue} dots={isMulti ? 1 : 0} period={60} opacity={0.4 + 0.6 * fol} />
        <Wire x1={470} y1={470} x2={630} y2={560} p={prog(frame, 24, 16)} color={C.blue} dots={isMulti ? 1 : 0} period={60} opacity={0.4 + 0.6 * fol} />
        <Wire x1={1450} y1={470} x2={1290} y2={560} p={prog(frame, 20, 16)} color={C.amber} dots={1} period={60} opacity={0.4 + 0.6 * fol} />
        <Wire x1={1450} y1={470} x2={1610} y2={560} p={prog(frame, 24, 16)} color={C.amber} dots={1} period={60} opacity={0.4 + 0.6 * fol} />
        {/* single-leader: the long haul from Frankfurt to Mumbai */}
        <Wire x1={470} y1={800} x2={1150} y2={420} p={prog(frame, c.far, 22)} color={C.bad} dots={0} dash opacity={1 - multi} />
        {/* multi-leader: local write + async link between leaders */}
        <Wire x1={470} y1={800} x2={470} y2={475} p={prog(frame, c.local, 16)} color={C.good} dots={0} />
        <Wire x1={770} y1={385} x2={1150} y2={385} p={prog(frame, c.sync, 20)} color={C.ink} dots={0} dash />
        <Wire x1={1150} y1={435} x2={770} y2={435} p={prog(frame, c.sync + 10, 20)} color={C.ink} dots={0} dash />
      </Layer>
      <Box
        x={170}
        y={330}
        w={600}
        h={140}
        title={isMulti ? 'Leader B' : 'Follower'}
        sub={isMulti ? 'accepts writes' : 'read-only'}
        color={isMulti ? C.blue : C.muted}
        titleSize={52}
        s={spot(frame, c.multi, 0.2)}
        p={prog(frame, 8, 18)}
        bob={drift(frame, 1, 3)}
      />
      <Crown x={720} y={330} p={multi} color={C.blue} />
      <Box x={1150} y={330} w={600} h={140} title={isMulti ? 'Leader A' : 'The leader'} sub="accepts writes" color={C.amber} titleSize={52} s={spot(frame, c.single, 0.2)} p={prog(frame, 8, 18)} bob={drift(frame, 2, 3)} />
      <Crown x={1700} y={330} p={prog(frame, 10, 18)} />
      {[170, 490].map((x, i) => (
        <Box key={x} x={x} y={560} w={280} h={110} title={`Follower`} titleSize={40} color={C.blue} center s={fol} p={prog(frame, 30 + i * 6, 18)} bob={drift(frame, 3 + i, 2)} />
      ))}
      {[1150, 1470].map((x, i) => (
        <Box key={x} x={x} y={560} w={280} h={110} title={`Follower`} titleSize={40} color={C.amber} center s={fol} p={prog(frame, 30 + i * 6, 18)} bob={drift(frame, 5 + i, 2)} />
      ))}
      <Box x={170} y={800} w={600} h={130} title="Kabir" sub="edits the trip" color={C.ink} titleSize={48} p={prog(frame, 40, 18)} s={spot(frame, c.far, 0.15)} />
      <Box x={1150} y={800} w={600} h={130} title="Riya" sub="edits the trip" color={C.ink} titleSize={48} p={prog(frame, 46, 18)} />
      {/* single-leader phase: Kabir's write crosses the sea, and back */}
      {!isMulti &&
        [0, 1].map((k) => (
          <React.Fragment key={k}>
            <Packet x1={470} y1={800} x2={1150} y2={420} at={farLoop + k * 130} len={55} color={C.bad} label="write" />
            <Packet x1={1150} y1={450} x2={470} y2={830} at={farLoop + k * 130 + 60} len={55} color={C.muted} label="OK" />
          </React.Fragment>
        ))}
      <div style={{position: 'absolute', left: 830, top: 640, width: 260, textAlign: 'center', ...lit(frame, c.far + 40, c.multi, C.bad).style, opacity: prog(frame, c.far + 40, 16) * (1 - multi)}}>
        <Chip color="#fff" bg={C.bad} size={32}>
          &gt; 100 ms
        </Chip>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, marginTop: 8}}>every write</div>
      </div>
      {/* multi-leader phase */}
      {isMulti && (
        <>
          <Packet x1={470} y1={800} x2={470} y2={480} at={c.local} len={22} color={C.good} label="write" />
          <Packet x1={530} y1={480} x2={530} y2={800} at={c.local + 30} len={22} color={C.good} label="OK" />
          <LoopPacket x1={770} y1={385} x2={1150} y2={385} from={c.sync + 20} period={110} color={C.blue} label="Dec 27" />
          <LoopPacket x1={1150} y1={435} x2={770} y2={435} from={c.sync + 70} period={110} color={C.amber} label="Dec 20" />
        </>
      )}
      <div style={{position: 'absolute', left: 840, top: 470, width: 240, textAlign: 'center', ...lit(frame, c.sync, undefined, C.ink).style}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.ink}}>async</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>B ⇄ A</div>
      </div>
      <div style={{position: 'absolute', left: 830, top: 700, width: 260, textAlign: 'center', ...lit(frame, c.local + 20, c.sync, C.good).style}}>
        <Chip color="#fff" bg={C.good} size={32}>
          local OK
        </Chip>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, marginTop: 8}}>no sea crossing</div>
      </div>
    </S603>
  );
};
