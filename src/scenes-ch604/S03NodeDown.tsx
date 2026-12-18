import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Check, Chip, Cross, Layer, Packet, Rep, S604, Ver, Verdict, Wire, cues, lit} from './kit';

const YS = [290, 490, 690];

export const S03NodeDown: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  const down = prog(frame, 20, 14) * (1 - prog(frame, c.back, 14));
  const isDown = frame >= 20 && frame < c.back;
  const got7 = (i: number) => i < 2 && frame >= c.write + 40;
  const readAt = (i: number) => c.read + 30 + i * 40;
  const win = prog(frame, c.newest, 18);
  return (
    <S604 n={3} kicker="Leaderless · writes" title="Writing while a node is down">
      <Layer>
        {YS.map((y, i) => (
          <Wire key={`w${i}`} x1={440} y1={370} x2={696} y2={y + 80} p={prog(frame, c.write - 10, 16)} color={i === 2 && isDown ? C.bad : C.blue} dots={0} dash={i === 2 && isDown} />
        ))}
        {YS.map((y, i) => (
          <Wire key={`r${i}`} x1={1140} y1={y + 80} x2={1476} y2={570} p={prog(frame, c.read, 16)} color={C.amber} dots={0} />
        ))}
      </Layer>
      <Box x={120} y={290} w={320} h={160} title="Writer" sub="cart v7" color={C.ink} titleSize={52} p={prog(frame, 0, 18)} s={spot(frame, c.write, 0.1)} bob={drift(frame, 0, 3)} />
      {YS.map((y, i) => {
        const r3 = i === 2;
        const v = got7(i) ? 7 : 6;
        const status = r3 ? (isDown ? 'rebooting…' : frame >= c.back ? 'back · stale' : 'replica') : got7(i) ? 'OK sent' : 'replica';
        return (
          <Rep
            key={i}
            x={700}
            y={y}
            w={440}
            h={160}
            name={`R${i + 1}`}
            v={r3 && isDown ? null : v}
            vs={r3 ? spot(frame, c.back + 20, 0.2) : spot(frame, c.write + 40, 0)}
            status={status}
            statusColor={r3 && (isDown || frame >= c.back) ? C.bad : got7(i) ? C.good : C.muted}
            down={r3 ? down : 0}
            p={prog(frame, 6 + i * 8, 18)}
            s={r3 ? spot(frame, c.back, 0.15) : spot(frame, c.acks, 0.1)}
            color={r3 && frame >= c.back ? C.amber : C.blue}
            bob={drift(frame, i + 1, 3)}
          />
        );
      })}
      <Cross x={1125} y={700} size={80} p={down} />
      {YS.map((y, i) => (
        <Packet key={i} x1={460} y1={370} x2={i === 2 ? 640 : 690} y2={i === 2 ? y + 60 : y + 80} at={c.write + 6} len={34} color={C.blue} label="v7" />
      ))}
      <div style={{position: 'absolute', left: 610, top: 760, fontFamily: HEAD, fontWeight: 700, fontSize: 60, color: C.bad, opacity: prog(frame, c.write + 40, 10) * (1 - prog(frame, c.back, 10))}}>✕</div>
      {[0, 1].map((i) => (
        <Packet key={`a${i}`} x1={690} y1={YS[i] + 110} x2={450} y2={420} at={c.acks + i * 20} len={30} color={C.good} label="OK" />
      ))}
      <Check x={1125} y={300} size={60} p={prog(frame, c.acks + 10, 12)} />
      <Check x={1125} y={500} size={60} p={prog(frame, c.acks + 30, 12)} />
      {/* verdicts on the writer side */}
      <Verdict x={120} y={490} p={prog(frame, c.acks + 60, 16)} s={spot(frame, c.acks + 60, 0.1)} size={40}>
        2 OKs ≥ w = 2 ✓
      </Verdict>
      <div style={{position: 'absolute', left: 120, top: 590, width: 520, ...lit(frame, c.acks + 90, c.back, C.good).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.good}}>write successful</div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 700, width: 540, ...lit(frame, c.leader, c.write, C.amber).style}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, textDecoration: 'line-through'}}>R3 was leader → failover</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.amber, marginTop: 6}}>here: nothing to do</div>
      </div>
      {/* reader */}
      <Box x={1480} y={490} w={320} h={160} title="Reader" sub="asks all 3" color={C.amber} titleSize={52} p={prog(frame, c.read - 10, 18)} s={spot(frame, c.newest, 0.15)} bob={drift(frame, 5, 3)} />
      {YS.map((y, i) => (
        <Packet key={`rd${i}`} x1={1150} y1={y + 80} x2={1470} y2={570} at={readAt(i)} len={30} color={i === 2 ? C.muted : C.blue} label={i === 2 ? 'v6' : 'v7'} />
      ))}
      <div style={{position: 'absolute', left: 1480, top: 690, width: 320, display: 'flex', flexDirection: 'column', gap: 12}}>
        {[7, 7, 6].map((v, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: prog(frame, readAt(i) + 30, 12) * (v === 6 ? 1 - 0.5 * win : 1)}}>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, width: 60}}>R{i + 1}</div>
            <Ver v={v} strike={v === 6 && win > 0.5} s={v === 7 ? spot(frame, c.newest, 0) : 0} />
          </div>
        ))}
      </div>
      <Verdict x={1480} y={900} p={win} color={C.blue} s={spot(frame, c.newest + 20, 0.1)} size={34}>
        newest: v7 wins
      </Verdict>
      <div style={{position: 'absolute', left: 700, top: 900, opacity: prog(frame, c.newest + 40, 16)}}>
        <Chip color={C.ink} bg={C.blueSoft} size={34}>
          every value carries a version
        </Chip>
      </div>
    </S604>
  );
};
