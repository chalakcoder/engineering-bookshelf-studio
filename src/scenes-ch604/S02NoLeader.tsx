import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Crown, Layer, LoopPacket, Packet, Rep, S604, Wire, cues} from './kit';

const REPS = [
  {n: 'R1', y: 290},
  {n: 'R2', y: 470},
  {n: 'R3', y: 650},
];

export const S02NoLeader: React.FC = () => {
  const c = cues(2);
  const frame = useCurrentFrame();
  const coord = prog(frame, c.coord, 20);
  const recallOut = prog(frame, c.dynamo - 20, 20);
  const noneP = prog(frame, c.none, 18) * (1 - prog(frame, c.ddb - 10, 18));
  const ddb = prog(frame, c.ddb, 20);
  const arrived = (i: number) => frame >= c.parallel + 40 + i * 4;
  return (
    <S604 n={2} kicker="Leaderless · Dynamo-style" title="No leader at all">
      <Layer>
        {REPS.map((r, i) => (
          <Wire key={`d${r.n}`} x1={440} y1={555} x2={1076} y2={r.y + 75} p={prog(frame, c.parallel, 18)} color={C.blue} dots={0} opacity={1 - coord} />
        ))}
        <Wire x1={440} y1={555} x2={556} y2={555} p={coord} color={C.amber} dots={0} />
        {REPS.map((r) => (
          <Wire key={`c${r.n}`} x1={920} y1={555} x2={1076} y2={r.y + 75} p={coord} color={C.amber} dots={0} />
        ))}
      </Layer>
      <Box x={120} y={470} w={320} h={170} title="Client" sub="add to cart" color={C.ink} p={prog(frame, c.parallel - 30, 18)} bob={drift(frame, 0, 3)} titleSize={52} />
      <Box x={560} y={470} w={360} h={170} title="Coordinator" sub="no ordering" color={C.amber} p={coord} s={spot(frame, c.coord, 0.15)} bob={drift(frame, 1, 3)} titleSize={48} />
      {REPS.map((r, i) => (
        <Rep
          key={r.n}
          x={1080}
          y={r.y}
          w={380}
          h={150}
          name={r.n}
          status="replica"
          v={arrived(i) ? 7 : null}
          vs={spot(frame, c.parallel + 40 + i * 4, 0)}
          p={prog(frame, c.parallel - 20 + i * 8, 18)}
          s={spot(frame, c.parallel + 40, 0.1)}
          bob={drift(frame, i + 2, 3)}
        />
      ))}
      {REPS.map((r, i) => (
        <Packet key={r.n} x1={460} y1={555} x2={1060} y2={r.y + 75} at={c.parallel + 10} len={30} color={C.blue} label="v7" />
      ))}
      {frame > c.coord + 30 &&
        REPS.map((r, i) => <LoopPacket key={r.n} x1={930} y1={555} x2={1070} y2={r.y + 75} from={c.coord + 30} period={90} offset={i * 0.15} color={C.amber} label="v7" />)}
      <div style={{position: 'absolute', left: 120, top: 680, width: 800, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.blue, opacity: prog(frame, c.parallel + 60, 16) * (1 - coord)}}>
        same write → all 3 replicas, in parallel
      </div>

      {/* right column: no leader → DynamoDB twist */}
      <div style={{position: 'absolute', left: 1520, top: 300, width: 280, height: 500, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: noneP}}>
        <div style={{position: 'relative', width: 200, height: 140}}>
          <Crown x={100} y={70} p={1} />
          <svg width={200} height={140} style={{position: 'absolute', left: 0, top: 0}}>
            <circle cx={100} cy={70} r={62} fill="none" stroke={C.bad} strokeWidth={10} />
            <line x1={56} y1={114} x2={144} y2={26} stroke={C.bad} strokeWidth={10} strokeLinecap="round" />
          </svg>
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 52, color: C.bad, marginTop: 14, textAlign: 'center', lineHeight: 1.05}}>No leader</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 10, textAlign: 'center'}}>every replica takes writes</div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 1500,
          top: 290,
          width: 300,
          height: 510,
          boxSizing: 'border-box',
          padding: '24px 24px',
          borderRadius: 26,
          backgroundColor: C.ink,
          color: '#fff',
          opacity: ddb,
          transform: `translateY(${(1 - ddb) * 30 + drift(frame, 7, 3)}px) scale(${1 + 0.03 * spot(frame, c.ddb, 0)})`,
        }}
      >
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#FFB938'}}>TWIST</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, lineHeight: 1.05, marginTop: 10}}>DynamoDB</div>
        <div style={{position: 'relative', height: 90}}>
          <Crown x={60} y={50} p={prog(frame, c.ddb + 30, 16)} />
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.1, color: '#FFB938'}}>leader-based inside</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, lineHeight: 1.25, color: '#C8CCD8', marginTop: 16}}>
          similar name,
          <br />
          different design
        </div>
      </div>

      {/* bottom row: recall, then the family */}
      <div style={{position: 'absolute', left: 120, top: 850, display: 'flex', gap: 24, opacity: prog(frame, 10, 18) * (1 - recallOut)}}>
        {[
          {t: 'Part 1 · one leader', at: 10},
          {t: 'Part 3 · many leaders', at: 70},
        ].map((r) => (
          <div key={r.t} style={{opacity: prog(frame, r.at, 16) * (1 - 0.5 * prog(frame, c.none, 16)), position: 'relative'}}>
            <Chip color={C.amber} bg={C.amberSoft} size={40}>
              {r.t}
            </Chip>
            <div style={{position: 'absolute', left: 10, right: 10, top: '50%', height: 6, backgroundColor: C.bad, transform: `scaleX(${prog(frame, c.none, 18)})`, transformOrigin: 'left'}} />
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 120, top: 850, display: 'flex', alignItems: 'center', gap: 22}}>
        {['Amazon Dynamo', 'Riak', 'Cassandra', 'ScyllaDB'].map((t, i) => {
          const at = c.dynamo + 20 + i * 45;
          return (
            <div key={t} style={{opacity: prog(frame, at, 16), transform: `translateY(${(1 - prog(frame, at, 16)) * 20 + drift(frame, i, 2)}px) scale(${1 + 0.05 * spot(frame, at, 0)})`}}>
              <Chip color={i === 0 ? '#fff' : C.blue} bg={i === 0 ? C.blue : C.blueSoft} size={42}>
                {t}
              </Chip>
            </div>
          );
        })}
      </div>
    </S604>
  );
};
