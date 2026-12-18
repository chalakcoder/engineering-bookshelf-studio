import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Layer, LoopPacket, Packet, S601, Slot, Wire, cues, lit} from './kit';

const Step: React.FC<{t: string; color: string; p: number}> = ({t, color, p}) => (
  <div style={{opacity: p, transform: `scale(${0.8 + 0.2 * p})`, fontFamily: MONO, fontWeight: 600, fontSize: 36, color: '#fff', backgroundColor: color, borderRadius: 14, padding: '8px 18px'}}>{t}</div>
);
const Arrow: React.FC<{p: number}> = ({p}) => <div style={{opacity: p, fontFamily: MONO, fontSize: 36, color: C.muted}}>→</div>;

export const S02Leader: React.FC = () => {
  const c = cues(2);
  const frame = useCurrentFrame();
  const eLeader = lit(frame, c.leader, c.write, C.amber);
  const eLog = spot(frame, c.log, 0.2);
  const streamed = frame >= c.stream + 50;
  const order = lit(frame, c.order, c.who, C.bad);
  const rowA = (k: number) => prog(frame, c.order + 70 + k * 22, 14);
  const rowB = (k: number) => prog(frame, c.order + 170 + k * 22, 14);
  return (
    <S601 n={2} kicker="Single-leader · the write path" title="One leader, one order">
      <Layer>
        <Wire x1={420} y1={385} x2={556} y2={385} p={prog(frame, c.write, 16)} color={C.amber} dots={0} />
        <Wire x1={1000} y1={370} x2={1336} y2={370} p={prog(frame, c.stream, 18)} color={C.blue} dots={0} />
        <Wire x1={1000} y1={430} x2={1336} y2={585} p={prog(frame, c.stream + 6, 18)} color={C.blue} dots={0} />
        <Wire x1={1768} y1={830} x2={1768} y2={680} p={prog(frame, c.stream + 70, 16)} color={C.good} dots={0} />
      </Layer>
      <Box x={120} y={310} w={300} h={150} title="Food app" sub="new order" p={prog(frame, 0, 18)} color={C.ink} bob={drift(frame, 0, 3)} s={spot(frame, c.write, 0.1)} />
      <Box
        x={560}
        y={300}
        w={440}
        h={170}
        title="Leader"
        sub={frame >= c.log ? 'all writes · #1041' : 'all writes'}
        color={C.amber}
        p={eLeader.p}
        s={Math.max(eLeader.s, spot(frame, c.write + 30, 0.1))}
        bob={drift(frame, 1, 3)}
      />
      <Box x={1340} y={300} w={440} h={150} title="Follower 1" sub={streamed ? 'applied #1041' : 'applied #1040'} subColor={streamed ? C.good : C.muted} p={prog(frame, c.leader + 12, 18)} s={spot(frame, c.stream + 40, 0.1)} bob={drift(frame, 2, 3)} />
      <Box x={1340} y={520} w={440} h={150} title="Follower 2" sub={streamed ? 'applied #1041' : 'applied #1040'} subColor={streamed ? C.good : C.muted} p={prog(frame, c.leader + 24, 18)} s={spot(frame, c.stream + 46, 0.1)} bob={drift(frame, 3, 3)} />
      <Packet x1={300} y1={385} x2={640} y2={385} at={c.write} len={36} label="order" />
      {/* the replication log under the leader */}
      <div style={{position: 'absolute', left: 560, top: 500, opacity: prog(frame, c.write + 40, 18)}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginBottom: 8}}>replication log</div>
        <div style={{display: 'flex', gap: 10}}>
          <Slot t="#1039" w={140} color={C.muted} />
          <Slot t="#1040" w={140} color={C.muted} />
          {frame >= c.log ? <Slot t="#1041" w={140} color={C.amber} p={prog(frame, c.log, 16)} s={eLog} /> : <Slot t="…" w={140} ghost />}
        </div>
      </div>
      <LoopPacket x1={1000} y1={370} x2={1336} y2={370} from={c.stream} period={90} color={C.blue} label="#1041" />
      <LoopPacket x1={1000} y1={430} x2={1336} y2={585} from={c.stream + 10} period={90} color={C.blue} label="#1041" />
      {/* reads may go anywhere */}
      <LoopPacket x1={1768} y1={830} x2={1768} y2={690} from={c.stream + 90} period={70} color={C.good} label="read" />
      <div style={{position: 'absolute', left: 1340, top: 700, ...lit(frame, c.stream + 70).style, display: 'flex', gap: 10}}>
        <Chip color={C.good} bg={C.goodSoft} size={32}>reads: any copy</Chip>
      </div>
      <div style={{position: 'absolute', left: 1340, top: 770, opacity: prog(frame, c.stream + 110, 16)}}>
        <Chip color={C.bad} bg={C.badSoft} size={32}>writes: leader only</Chip>
      </div>
      {/* why order matters */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 700,
          width: 1120,
          height: 280,
          boxSizing: 'border-box',
          padding: '18px 28px',
          borderRadius: 24,
          backgroundColor: C.card,
          border: `4px solid ${order.s > 0.05 ? C.bad : C.line}`,
          ...order.style,
        }}
      >
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>Same changes, different order?</div>
        <div style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 16}}>
          <Step t="₹100" color={C.muted} p={rowA(0)} />
          <Arrow p={rowA(1)} />
          <Step t="+100" color={C.blue} p={rowA(1)} />
          <Arrow p={rowA(2)} />
          <Step t="×2" color={C.amber} p={rowA(2)} />
          <Arrow p={rowA(3)} />
          <Step t="₹400" color={C.good} p={rowA(3)} />
          <div style={{fontFamily: MONO, fontSize: 30, color: C.muted, opacity: rowA(3)}}>replica A</div>
        </div>
        <div style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 14}}>
          <Step t="₹100" color={C.muted} p={rowB(0)} />
          <Arrow p={rowB(1)} />
          <Step t="×2" color={C.amber} p={rowB(1)} />
          <Arrow p={rowB(2)} />
          <Step t="+100" color={C.blue} p={rowB(2)} />
          <Arrow p={rowB(3)} />
          <Step t="₹300" color={C.bad} p={rowB(3)} />
          <div style={{fontFamily: MONO, fontSize: 30, color: C.bad, opacity: rowB(3)}}>replica B ✗</div>
        </div>
      </div>
      {/* who uses it */}
      <div style={{position: 'absolute', left: 1300, top: 860, width: 520, display: 'flex', flexWrap: 'wrap', gap: 10}}>
        {['PostgreSQL', 'MySQL', 'MongoDB', 'Kafka'].map((n, i) => {
          const p = prog(frame, c.who + i * 14, 14);
          return (
            <div key={n} style={{opacity: p, transform: `translateY(${(1 - p) * 20 + drift(frame, i, 2)}px)`}}>
              <Chip color={C.ink} bg={C.blueSoft} size={32}>
                {n}
              </Chip>
            </div>
          );
        })}
      </div>
    </S601>
  );
};
