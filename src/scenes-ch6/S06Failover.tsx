import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog} from '../common';
import {Box, Cell, Chip, Cross, Crown, Layer, LoopPacket, Mono, S6, Wire, cues, emph} from './kit';

export const S06Failover: React.FC = () => {
  const c = cues(6);
  const frame = useCurrentFrame();
  const dead = prog(frame, 20, 12) * (1 - prog(frame, c.split + 20, 15));
  const eDetect = emph(frame, c.detect, c.promote);
  const ePromote = emph(frame, c.promote, c.route);
  const eRoute = emph(frame, c.route, c.lost);
  const eLost = emph(frame, c.lost, c.github);
  const eGit = emph(frame, c.github, c.split);
  const eSplit = emph(frame, c.split);
  const timer = prog(frame, c.detect, 90);
  const promoted = frame >= c.promote + 10;
  const routed = prog(frame, c.route, 18);
  return (
    <S6 n={6} kicker="Single-leader" title="Failover: the leader dies">
      <Layer>
        <Wire x1={400} y1={375} x2={550} y2={375} p={prog(frame, 0, 18) * (1 - routed)} color={C.amber} dots={0} />
        <Wire x1={700} y1={465} x2={600} y2={600} p={prog(frame, 5, 18)} color={C.blue} dots={0} opacity={1 - prog(frame, 20, 12) * 0.8} />
        <Wire x1={880} y1={465} x2={990} y2={600} p={prog(frame, 5, 18)} color={C.blue} dots={0} opacity={1 - prog(frame, 20, 12) * 0.8} />
        <Wire x1={300} y1={455} x2={420} y2={595} p={routed} color={C.amber} dots={0} />
        <Wire x1={770} y1={680} x2={815} y2={680} p={prog(frame, c.route + 20, 12)} color={C.blue} dots={0} />
      </Layer>
      <Box x={120} y={300} w={280} h={150} color={C.ink} title="Client" sub="writes" p={prog(frame, 0, 18)} s={eRoute.s} />
      <Box
        x={560}
        y={290}
        w={440}
        h={170}
        p={prog(frame, 0, 18)}
        s={Math.max(spot2(frame, 20), eSplit.s)}
        color={dead > 0.5 || frame >= c.split ? C.bad : C.amber}
        title={frame >= c.split + 20 ? 'Old leader is back' : 'Leader'}
        sub={dead > 0.5 ? 'no reply…' : frame >= c.split ? 'thinks it leads' : 'log #1200'}
        subColor={dead > 0.5 || frame >= c.split ? C.bad : C.muted}
        titleSize={frame >= c.split + 20 ? 40 : 52}
        bob={drift(frame, 0, 3)}
      />
      <Cross x={975} y={300} size={80} p={dead} />
      <Crown x={780} y={262} p={frame >= c.split + 20 ? prog(frame, c.split + 20, 15) : 0} color={C.bad} />
      {/* timeout ring */}
      <div style={{position: 'absolute', left: 1030, top: 300, opacity: eDetect.p * (1 - eDetect.dim * 0.5)}}>
        <svg width={150} height={150} viewBox="0 0 150 150">
          <circle cx={75} cy={75} r={60} fill="none" stroke={C.line} strokeWidth={14} />
          <circle cx={75} cy={75} r={60} fill="none" stroke={C.bad} strokeWidth={14} strokeDasharray={`${377 * timer} 377`} transform="rotate(-90 75 75)" strokeLinecap="round" />
          <text x={75} y={88} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={38} fill={C.ink}>
            {Math.round(timer * 30)}s
          </text>
        </svg>
      </div>
      <Box
        x={340}
        y={600}
        w={430}
        h={160}
        p={prog(frame, 5, 18)}
        s={Math.max(ePromote.s, eSplit.s)}
        color={promoted ? (frame >= c.split ? C.bad : C.amber) : C.blue}
        title={promoted ? 'New leader' : 'Follower 1'}
        sub="log #1198"
        subColor={promoted ? C.amber : C.muted}
        bob={drift(frame, 1, 3)}
      />
      <Crown x={555} y={575} p={prog(frame, c.promote + 10, 15)} />
      <Box x={820} y={600} w={400} h={160} p={prog(frame, 5, 18)} dim={ePromote.p * 0.6} color={C.blue} title="Follower 2" sub="log #1150" bob={drift(frame, 2, 3)} />
      {/* traffic */}
      <LoopPacket x1={400} y1={375} x2={555} y2={375} from={0} period={70} color={C.amber} label="w" until={20} />
      <LoopPacket x1={300} y1={455} x2={420} y2={595} from={c.route + 15} period={70} color={C.amber} label="w" />
      <LoopPacket x1={770} y1={680} x2={815} y2={680} from={c.route + 30} period={50} color={C.blue} label="" until={c.split} />
      {/* lost writes */}
      <div style={{position: 'absolute', left: 560, top: 480, display: 'flex', gap: 12, alignItems: 'center', opacity: eLost.p}}>
        <Cell t="#1199" color={C.bad} strike s={eLost.s} />
        <Cell t="#1200" color={C.bad} strike s={eLost.s} />
        <Mono color={C.bad} size={30}>never copied → lost</Mono>
      </div>
      {/* steps */}
      <div style={{position: 'absolute', left: 1240, top: 470, display: 'flex', flexDirection: 'column', gap: 12, width: 560}}>
        {[
          {t: '1 · Detect (timeout)', at: c.detect, n: c.promote},
          {t: '2 · Promote most up to date', at: c.promote, n: c.route},
          {t: '3 · Reroute writes', at: c.route, n: c.lost},
        ].map((s) => {
          const e = emph(frame, s.at, s.n);
          return (
            <Chip key={s.t} color={C.ink} bg={C.blueSoft} size={34} style={{opacity: e.p * (1 - e.dim * 0.4), transform: `scale(${1 + e.s * 0.05})`, transformOrigin: 'left center', boxShadow: e.s > 0 ? `0 0 0 ${6 * e.s}px ${C.blue}55` : undefined}}>
              {s.t}
            </Chip>
          );
        })}
      </div>
      {/* GitHub incident */}
      <Box x={1240} y={720} w={560} h={240} p={eGit.p} s={eGit.s} dim={eGit.dim * 0.4} color={C.bad} bg={C.ink} ink="#fff" line={C.ink} title="GitHub incident" titleSize={44}>
        <div style={{fontSize: 36, color: '#D9DCE6', marginTop: 10, lineHeight: 1.25}}>Lagging follower promoted, reused old IDs, leaked private data</div>
      </Box>
      {/* split brain */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 820,
          width: 1080,
          boxSizing: 'border-box',
          padding: '20px 30px',
          borderRadius: 24,
          backgroundColor: C.badSoft,
          border: `4px solid ${C.bad}`,
          opacity: eSplit.p,
          transform: `scale(${1 + eSplit.s * 0.03})`,
        }}
      >
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: C.bad}}>Split brain</div>
        <div style={{fontSize: 36, marginTop: 4}}>Two leaders accept writes → corrupt data</div>
      </div>
    </S6>
  );
};

const spot2 = (frame: number, at: number) => (frame < at ? 0 : Math.max(0, 1 - (frame - at) / 40) * 0.8 + 0.2);
