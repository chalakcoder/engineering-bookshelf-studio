import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Bar, Box, Chip, Cross, Crown, Layer, LoopPacket, S601, Wire, cues, lit} from './kit';

export const S10Choose: React.FC = () => {
  const c = cues(10);
  const frame = useCurrentFrame();
  const crowned = prog(frame, c.best + 70, 16);
  const rerouted = prog(frame, c.reconf + 10, 20);
  const back = frame >= c.old;
  const eBest = lit(frame, c.best, c.how, C.good);
  const eHow = lit(frame, c.how, c.consensus, C.blue);
  const eCons = lit(frame, c.consensus, c.reconf, C.ink);
  const step = (t: string, at: number, next?: number) => {
    const e = lit(frame, at, next, C.blue);
    return (
      <div style={{...e.style, transformOrigin: 'left center'}}>
        <Chip color="#fff" bg={C.blue} size={34}>
          {t}
        </Chip>
      </div>
    );
  };
  return (
    <S601 n={10} kicker="Failover · steps 2 and 3" title="Choose a new leader, rewire">
      <Layer>
        <Wire x1={380} y1={365} x2={556} y2={365} p={prog(frame, 0, 16) * (1 - rerouted)} color={C.amber} dots={0} />
        <Wire x1={300} y1={432} x2={600} y2={616} p={rerouted} color={C.amber} dots={0} />
        <Wire x1={960} y1={695} x2={1056} y2={695} p={prog(frame, c.reconf + 50, 16)} color={C.blue} dots={0} />
        <Wire x1={760} y1={616} x2={760} y2={446} p={prog(frame, c.old + 40, 16)} color={C.blue} dots={0} />
      </Layer>
      <Box x={120} y={300} w={260} h={130} title="Client" sub="writes" color={C.ink} p={prog(frame, 0, 18)} s={spot(frame, c.reconf, 0.1)} bob={drift(frame, 0, 3)} />
      <div style={{position: 'absolute', left: 120, top: 830, display: 'flex', flexDirection: 'column', gap: 14}}>
        {step('Step 2 · choose', c.choose, c.reconf)}
        {step('Step 3 · reconfigure', c.reconf)}
      </div>
      <Box
        x={560}
        y={300}
        w={440}
        h={140}
        title={back ? 'Old leader' : 'Leader'}
        sub={back ? 'back: now a follower' : 'dead at #1045'}
        subColor={back ? C.blue : C.bad}
        color={back ? C.blue : C.bad}
        p={prog(frame, 0, 18)}
        s={spot(frame, c.old, 0.2)}
        bob={drift(frame, 1, 3)}
        style={{filter: back ? undefined : 'grayscale(0.5)'}}
      />
      <Cross x={940} y={305} size={76} p={prog(frame, 4, 12) * (1 - prog(frame, c.old, 15))} />
      <Box
        x={560}
        y={620}
        w={400}
        h={150}
        title={crowned > 0.5 ? 'New leader' : 'Follower 1'}
        sub="log #1042"
        subColor={crowned > 0.5 ? C.good : C.muted}
        color={crowned > 0.5 ? C.amber : C.blue}
        p={prog(frame, 6, 18)}
        s={Math.max(eBest.s, spot(frame, c.best + 70, 0.2))}
        bob={drift(frame, 2, 3)}
      />
      <Crown x={760} y={606} p={crowned} />
      <Box x={1060} y={620} w={360} h={150} title="Follower 2" sub={frame >= c.reconf + 50 ? '→ new leader' : 'log #1038'} titleSize={40} color={C.blue} p={prog(frame, 10, 18)} bob={drift(frame, 3, 3)} />
      <LoopPacket x1={300} y1={432} x2={600} y2={616} from={c.reconf + 30} period={80} color={C.amber} label="write" />
      <LoopPacket x1={960} y1={695} x2={1056} y2={695} from={c.reconf + 70} period={70} color={C.blue} label="#1043" />
      <LoopPacket x1={760} y1={616} x2={760} y2={450} from={c.old + 60} period={80} color={C.blue} label="log" />
      {/* best candidate: furthest log position */}
      <div style={{position: 'absolute', left: 1060, top: 300, width: 740, ...eBest.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>Most up-to-date wins</div>
        <div style={{position: 'relative', height: 130, marginTop: 10}}>
          <Bar x={0} y={0} w={740} v={(1042 - 1000) / 46} color={C.good} label="Follower 1 · #1042" />
          <Bar x={0} y={62} w={740} v={(1038 - 1000) / 46} color={C.blue} label="Follower 2 · #1038" />
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>least data lost</div>
      </div>
      {/* how the choice is made */}
      <div style={{position: 'absolute', left: 1060, top: 820, display: 'flex', gap: 14, ...eHow.style, opacity: eHow.style.opacity as number * (1 - prog(frame, c.real - 20, 16))}}>
        <Chip color={C.ink} bg={C.blueSoft} size={34}>
          vote: majority
        </Chip>
        <Chip color={C.ink} bg={C.blueSoft} size={34}>
          or a controller picks
        </Chip>
      </div>
      <div style={{position: 'absolute', left: 1060, top: 900, ...eCons.style, opacity: eCons.style.opacity as number * (1 - prog(frame, c.real - 20, 16))}}>
        <Chip color="#fff" bg={C.ink} size={34}>
          agreeing on one = consensus · Ch 10
        </Chip>
      </div>
      {/* real systems */}
      <div style={{position: 'absolute', left: 1060, top: 830, display: 'flex', flexDirection: 'column', gap: 12}}>
        {['MongoDB: built-in election', 'PostgreSQL: e.g. Patroni'].map((t, i) => (
          <div key={t} style={{opacity: prog(frame, c.real + i * 30, 14), transform: `translateX(${drift(frame, i, 3)}px)`}}>
            <Chip color={C.ink} bg={C.amberSoft} size={32}>
              {t}
            </Chip>
          </div>
        ))}
      </div>
    </S601>
  );
};
